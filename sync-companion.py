"""
sync-companion.py
Pure Python 3.12 stdlib extractor for Aniimo Companion (Overwolf).
Reads ONLY non-credential local game data:
  - ac:funplusRaw (profile, robEgg, pets.list)
  - ac:gepPets (party.slots, storage.pages)
Never reads, prints, saves, or exports auth tokens, creds, or cookies.

Outputs:
  - vilefox-roster.json
  - vilefox-roster.csv
  - data/vilefox-box.js (appends synced pets to ANIIMO_DB.roster with group="vilefox-box")
"""

import argparse
import csv
import json
import math
import pathlib
import struct
import sys
import urllib.request
from datetime import datetime, timezone

ROOT = pathlib.Path(__file__).resolve().parent
DEFAULT_LEVELDB_DIR = pathlib.Path(
    r"C:\Users\fox_t\AppData\Local\Overwolf\CefBrowserCache\Default\Local Storage\leveldb"
)
DEFAULT_SCRATCH_CREATURES = pathlib.Path(
    r"C:\Users\fox_t\.gemini\antigravity\brain\ea2076c5-930b-4e31-b1f4-a0f961312507\scratch\aniimo-companion\creatures.json"
)
COMPANION_API_BASE = "https://aniimo.pazstudios.net"

REGEN_SCALERS = {"Somniwing", "Flamerion"}
SUPPORT_ATK_EXCEPTIONS = {"Tromber", "Luminelle", "Eklue", "Melloblum", "Panpiota"}
# Confirmed clockwise order of both prop_info and acquired_property in FunPlus API
STAT_KEYS = ("hp", "atk", "pdef", "regen", "mdef", "break")
# Exact statValue params from aniimotools.dev / Aniimo Companion mechanics-model.js
STAT_PARAMS = {
    "hp": (20, 120, 20, True),
    "atk": (0, 120, 1, True),
    "pdef": (0, 80, 0.5, True),
    "regen": (0, 90, 0.5, False),
    "mdef": (0, 80, 0.5, True),
    "break": (0, 100, 1, False),
}
CREATURE_STAT_KEY_MAP = {
    "hp": "hp",
    "atk": "atk",
    "pdef": "phys_def",
    "regen": "regen",
    "mdef": "magic_def",
    "break": "break",
}


def snappy_decompress(src: bytes):
    out = bytearray()
    i, n = 0, len(src)
    ulen, shift = 0, 0
    while i < n:
        b = src[i]
        i += 1
        ulen |= (b & 0x7F) << shift
        if not (b & 0x80):
            break
        shift += 7
    while i < n:
        tag = src[i]
        i += 1
        ttype = tag & 3
        if ttype == 0:
            length = tag >> 2
            if length < 60:
                length += 1
            else:
                nb = length - 59
                length = int.from_bytes(src[i : i + nb], "little") + 1
                i += nb
            out.extend(src[i : i + length])
            i += length
        else:
            if ttype == 1:
                length = ((tag >> 2) & 7) + 4
                off = ((tag & 0xE0) << 3) | src[i]
                i += 1
            elif ttype == 2:
                length = (tag >> 2) + 1
                off = int.from_bytes(src[i : i + 2], "little")
                i += 2
            else:
                length = (tag >> 2) + 1
                off = int.from_bytes(src[i : i + 4], "little")
                i += 4
            if off == 0 or off > len(out):
                return None
            for _ in range(length):
                out.append(out[-off])
    return bytes(out) if len(out) == ulen else None


def get_varint(buf: bytes, pos: int):
    val, shift = 0, 0
    while pos < len(buf):
        b = buf[pos]
        pos += 1
        val |= (b & 0x7F) << shift
        if not (b & 0x80):
            return val, pos
        shift += 7
    return val, pos


def iter_ldb_entries(path: pathlib.Path):
    raw = path.read_bytes()
    if len(raw) < 48 or raw[-8:] != b"\x57\xfb\x80\x8b\x24\x75\x47\xdb":
        return

    def read_block(off: int, size: int) -> bytes:
        bdata = raw[off : off + size]
        ctype = raw[off + size]
        if ctype == 1:
            dec = snappy_decompress(bdata)
            return dec if dec is not None else b""
        return bdata

    fpos = len(raw) - 48
    _, fpos = get_varint(raw, fpos)
    _, fpos = get_varint(raw, fpos)
    idx_off, fpos = get_varint(raw, fpos)
    idx_sz, fpos = get_varint(raw, fpos)
    idx = read_block(idx_off, idx_sz)
    if len(idx) < 4:
        return
    num_restarts = struct.unpack_from("<I", idx, len(idx) - 4)[0]
    limit = len(idx) - 4 - num_restarts * 4
    pos, key = 0, b""
    while pos < limit:
        sh, pos = get_varint(idx, pos)
        nsh, pos = get_varint(idx, pos)
        vl, pos = get_varint(idx, pos)
        key = key[:sh] + idx[pos : pos + nsh]
        pos += nsh
        val = idx[pos : pos + vl]
        pos += vl
        boff, vp = get_varint(val, 0)
        bsz, vp = get_varint(val, vp)
        blk = read_block(boff, bsz)
        if not blk or len(blk) < 4:
            continue
        nr2 = struct.unpack_from("<I", blk, len(blk) - 4)[0]
        blim = len(blk) - 4 - nr2 * 4
        bp, bk = 0, b""
        while bp < blim:
            s2, bp = get_varint(blk, bp)
            ns2, bp = get_varint(blk, bp)
            vl2, bp = get_varint(blk, bp)
            bk = bk[:s2] + blk[bp : bp + ns2]
            bp += ns2
            bv = blk[bp : bp + vl2]
            bp += vl2
            yield bk, bv


def iter_log_entries(path: pathlib.Path):
    """Best-effort scan of LevelDB write-ahead .log records (32KB blocks)."""
    raw = path.read_bytes()
    block_size = 32768
    assembled = bytearray()
    pos = 0
    while pos < len(raw):
        block_end = min(len(raw), (pos // block_size + 1) * block_size)
        if block_end - pos < 7:
            pos = block_end
            continue
        length = struct.unpack_from("<H", raw, pos + 4)[0]
        rtype = raw[pos + 6]
        pos += 7
        if rtype == 0 or pos + length > block_end:
            pos = block_end
            continue
        frag = raw[pos : pos + length]
        pos += length
        if rtype == 1:  # FULL
            payload = frag
        elif rtype == 2:  # FIRST
            assembled = bytearray(frag)
            continue
        elif rtype == 3:  # MIDDLE
            assembled.extend(frag)
            continue
        elif rtype == 4:  # LAST
            assembled.extend(frag)
            payload = bytes(assembled)
            assembled = bytearray()
        else:
            continue
        # Parse WriteBatch header (8B seq + 4B count)
        if len(payload) < 12:
            continue
        count = struct.unpack_from("<I", payload, 8)[0]
        wp = 12
        for _ in range(count):
            if wp >= len(payload):
                break
            op = payload[wp]
            wp += 1
            klen, wp = get_varint(payload, wp)
            k = payload[wp : wp + klen]
            wp += klen
            if op == 1:  # Put
                vlen, wp = get_varint(payload, wp)
                v = payload[wp : wp + vlen]
                wp += vlen
                yield k, v


def decode_ls_value(val: bytes) -> str:
    if not val:
        return ""
    if val[0] == 0:
        return val[1:].decode("utf-16le", errors="ignore")
    return val[1:].decode("utf-8", errors="ignore")


def extract_target_keys(leveldb_dir: pathlib.Path):
    """Extract only ac:funplusRaw and ac:gepPets, keeping the newest sequence entry."""
    # Never extract ac:funplusProfile or anything containing credentials
    targets = (b"ac:funplusRaw", b"ac:gepPets")
    found = {}  # target_name -> (seq, json_obj)

    def handle_entry(k: bytes, v: bytes, fallback_seq: int):
        for t in targets:
            if t in k and b"funplusProfile" not in k and b"creds" not in k:
                # Internal key trailer is 8 bytes: (seq << 8) | type
                seq = fallback_seq
                vtype = 1
                if len(k) >= 8 and k.endswith((b"\x01\x00\x00\x00\x00\x00\x00\x00",)):
                    pass
                # Parse LevelDB internal key sequence when reading from .ldb
                txt = decode_ls_value(v)
                if not txt or txt[0] not in "{[":
                    continue
                try:
                    obj = json.loads(txt)
                except Exception:
                    continue
                name = t.decode("ascii")
                prev = found.get(name)
                if prev is None or seq >= prev[0]:
                    found[name] = (seq, obj)

    # Read .ldb files oldest->newest by mtime; track internal seq if present
    ldbs = sorted(
        (f for f in leveldb_dir.glob("*.ldb") if f.stat().st_mtime >= 1767225600),
        key=lambda f: f.stat().st_mtime,
    )
    seq_counter = 0
    for ldb in ldbs:
        for k, v in iter_ldb_entries(ldb):
            # Internal key ends with 8-byte tag
            seq = seq_counter
            if len(k) >= 8:
                tag = struct.unpack_from("<Q", k, len(k) - 8)[0]
                if (tag & 0xFF) == 1:
                    seq = tag >> 8
            seq_counter += 1
            handle_entry(k, v, seq)

    # Read .log files last so newer uncompacted writes win
    logs = sorted(leveldb_dir.glob("*.log"), key=lambda f: f.stat().st_mtime)
    for logf in logs:
        for k, v in iter_log_entries(logf):
            seq_counter += 1
            handle_entry(k, v, 10**15 + seq_counter)

    return {k: v[1] for k, v in found.items()}


def fetch_creatures_json(dest: pathlib.Path):
    req = urllib.request.Request(
        f"{COMPANION_API_BASE}/v1/manifest", headers={"User-Agent": "Mozilla/5.0"}
    )
    with urllib.request.urlopen(req, timeout=20) as r:
        manifest = json.loads(r.read().decode("utf-8"))
    entry = manifest["datasets"]["creatures"]
    req2 = urllib.request.Request(
        f"{COMPANION_API_BASE}{entry['url']}", headers={"User-Agent": "Mozilla/5.0"}
    )
    with urllib.request.urlopen(req2, timeout=30) as r2:
        data = json.loads(r2.read().decode("utf-8"))
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    return data


def load_creatures(path: pathlib.Path, do_fetch: bool):
    if do_fetch or not path.exists():
        return fetch_creatures_json(path)
    return json.loads(path.read_text(encoding="utf-8"))


def level_bonus(level: int) -> float:
    a = min(max(level - 60, 0), 10)
    return a * (3 * a + 20) / 50.0


def calc_base_stats(creature_stats: dict, pots: list, level: int):
    if not creature_stats or not pots or len(pots) != 6:
        return None
    lb = level_bonus(level)
    out = {}
    for idx, sk in enumerate(STAT_KEYS):
        ck = CREATURE_STAT_KEY_MAP[sk]
        base = creature_stats.get(ck)
        if base is None:
            return None
        add, div, mult, use_lb = STAT_PARAMS[sk]
        pot = pots[idx]
        bon = lb if use_lb else 0.0
        raw = math.floor(
            (base + add) * (1 + 0.008 * pot) / div * (6 * level + 35 + 1.8 * bon) * mult
        )
        val = raw * (1 + 4 * math.floor(pot / 4) / 100.0)
        out[sk] = round(val)
    return out


def parse_int_list(raw):
    if isinstance(raw, list):
        return [int(x) for x in raw]
    if isinstance(raw, str):
        try:
            arr = json.loads(raw)
            if isinstance(arr, list):
                return [int(x) for x in arr]
        except Exception:
            pass
    return []


def map_calc_role(name: str, position: str) -> str:
    if name in REGEN_SCALERS:
        return "RegenScaler"
    if name in SUPPORT_ATK_EXCEPTIONS:
        return "SupportAtk"
    pos = (position or "").upper()
    if pos == "BREAK":
        return "Break"
    if pos in ("HEAL", "ENERGY", "SUP", "SUPPORT", "REGEN"):
        return "Support"
    return "DPS"


def default_item_for_role(role: str) -> str:
    if role == "Break":
        return "gargantuan-horn"
    if role in ("Support", "RegenScaler"):
        return "spirited-feather"
    return "ferocious-fang"


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--fetch", action="store_true", help="Refresh creatures.json from API")
    parser.add_argument("--leveldb", type=pathlib.Path, default=DEFAULT_LEVELDB_DIR)
    parser.add_argument("--creatures", type=pathlib.Path, default=DEFAULT_SCRATCH_CREATURES)
    args = parser.parse_args()

    if not args.leveldb.exists():
        print(f"ERROR: LevelDB directory not found: {args.leveldb}", file=sys.stderr)
        sys.exit(1)

    print(f"Reading local Overwolf cache: {args.leveldb}")
    extracted = extract_target_keys(args.leveldb)
    funplus_raw = extracted.get("ac:funplusRaw") or {}
    gep_pets = extracted.get("ac:gepPets") or {}

    if not funplus_raw:
        print("ERROR: ac:funplusRaw not found in LevelDB.", file=sys.stderr)
        sys.exit(1)

    creatures = load_creatures(args.creatures, args.fetch)
    by_art = {}
    by_name = {}
    for c in creatures:
        art = (c.get("meta") or {}).get("pmdata_art_id")
        if art:
            by_art[str(art)] = c
        nm = (c.get("profile") or {}).get("name")
        if nm:
            by_name[nm.lower()] = c

    # Sanitize profile (zero credentials)
    prof_root = (funplus_raw.get("profile") or {})
    prof_info = prof_root.get("profile") or {}
    prof_stats = prof_root.get("stats") or {}
    rob_egg = funplus_raw.get("robEgg") or {}
    profile_summary = {
        "name": prof_info.get("name"),
        "level": prof_info.get("level"),
        "adventureDays": prof_stats.get("adventure_days"),
        "petValue": prof_stats.get("pet_value"),
        "fashionValue": prof_stats.get("fashion_value"),
        "rainbowCount": prof_stats.get("rainbow_count"),
        "shineCount": prof_stats.get("shine_count"),
        "campLevel": prof_stats.get("camp_level"),
        "badgeCount": prof_stats.get("badge_count"),
        "eggHeist": {
            "gradeId": rob_egg.get("grade_id"),
            "evacuateCount": rob_egg.get("evacuate_count"),
            "successRate": rob_egg.get("success_rate"),
            "robEggCount": rob_egg.get("rob_egg_cnt"),
        },
        "syncedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
    }

    # Build detailed FunPlus pets list
    raw_pets = (funplus_raw.get("pets") or {}).get("list") or (funplus_raw.get("pets") or {}).get("items") or []
    detailed_pets = []
    for p in raw_pets:
        pet_id = p.get("pet_id")
        art_id = str(int(pet_id) // 100) if pet_id is not None and str(pet_id).isdigit() else None
        name = p.get("name") or "Unknown"
        creature = (by_art.get(art_id) if art_id else None) or by_name.get(name.lower())
        c_stats = ((creature or {}).get("stats") or {}).get("details") or {}
        lv = int(p.get("pet_lv_after") or p.get("level") or 1)
        cp = int(p.get("cp") or 0)
        rating = int(p.get("overall_rating") or 0)
        pots = parse_int_list(p.get("prop_info"))
        acq = parse_int_list(p.get("acquired_property"))
        calc_base = calc_base_stats(c_stats, pots, lv)

        # Prefer actual in-game acquired_property when present (6 ints)
        stats_source = "acquired_property" if len(acq) == 6 else "calculated_base"
        final_stats = (
            dict(zip(STAT_KEYS, acq)) if len(acq) == 6 else (calc_base or dict.fromkeys(STAT_KEYS, 0))
        )
        pot_map = dict(zip(STAT_KEYS, pots)) if len(pots) == 6 else dict.fromkeys(STAT_KEYS, 0)

        pos = p.get("position") or "DPS"
        calc_role = map_calc_role(name, pos)
        shine = str(p.get("is_shine")) == "1"
        rainbow = str(p.get("is_rainbow")) == "1"
        uid = str(p.get("pet_uid") or f"{name}-{cp}-{lv}")
        elements = [x for x in [p.get("item1"), p.get("item2")] if x]
        if not elements and creature:
            elements = [e.get("name") for e in (creature.get("elements") or []) if isinstance(e, dict) and e.get("name")]

        detailed_pets.append(
            {
                "uid": uid,
                "artId": art_id,
                "name": name,
                "level": lv,
                "cp": cp,
                "rating": rating,
                "position": pos,
                "calcRole": calc_role,
                "elements": elements,
                "sparkling": shine,
                "prismana": rainbow,
                "leader": str(p.get("is_leader")) == "1",
                "stage": p.get("stage_after"),
                "stageLv": p.get("stagelv_after"),
                "gender": str(p.get("gender")) if p.get("gender") is not None else None,
                "trait": p.get("tx_name") or "",
                "traitEffect": p.get("tx_effect") or "",
                "potentials": pot_map,
                "stats": final_stats,
                "statsSource": stats_source,
                "calcBaseStats": calc_base,
                "speciesBaseStats": c_stats or None,
                "acquiredAt": p.get("acquired_time") or "",
            }
        )

    detailed_pets.sort(key=lambda x: (x["cp"], x["rating"], x["level"]), reverse=True)

    # Active party and storage from GEP
    party_slots = (gep_pets.get("party") or {}).get("slots") or []
    storage_pages = (gep_pets.get("storage") or {}).get("pages") or []
    storage_pets = []
    for pg in storage_pages:
        for sp in pg.get("pets") or []:
            storage_pets.append(
                {
                    "page": pg.get("page"),
                    "pageName": pg.get("name") or "",
                    "slot": sp.get("slot"),
                    "speciesId": sp.get("speciesId"),
                    "name": sp.get("name") or "",
                    "customName": sp.get("customName") or "",
                    "level": sp.get("level"),
                    "cp": sp.get("cp"),
                    "stage": sp.get("stage"),
                }
            )

    # 1. Write vilefox-roster.json
    roster_json = {
        "profile": profile_summary,
        "counts": {
            "detailedFunplusPets": len(detailed_pets),
            "gepPartySlots": len(party_slots),
            "gepStoragePages": len(storage_pages),
            "gepStoragePets": len(storage_pets),
        },
        "party": party_slots,
        "detailedPets": detailed_pets,
        "storagePets": storage_pets,
    }
    json_path = ROOT / "vilefox-roster.json"
    json_path.write_text(json.dumps(roster_json, ensure_ascii=False, indent=2), encoding="utf-8")

    # 2. Write vilefox-roster.csv
    csv_path = ROOT / "vilefox-roster.csv"
    with csv_path.open("w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow([
            "UID", "Name", "Lv", "CP", "Rating", "Position", "CalcRole",
            "Elements", "Sparkling", "Prismana", "Stage", "Trait",
            "HP_Pot", "ATK_Pot", "PDEF_Pot", "REGEN_Pot", "MDEF_Pot", "BREAK_Pot",
            "HP", "ATK", "PDEF", "REGEN", "MDEF", "BREAK",
            "StatsSource", "AcquiredTime",
        ])
        for pet in detailed_pets:
            pm = pet["potentials"]
            st = pet["stats"]
            w.writerow([
                pet["uid"], pet["name"], pet["level"], pet["cp"], pet["rating"],
                pet["position"], pet["calcRole"], "/".join(pet["elements"]),
                "Yes" if pet["sparkling"] else "No",
                "Yes" if pet["prismana"] else "No",
                pet["stage"] if pet["stage"] is not None else "",
                pet["trait"],
                pm["hp"], pm["atk"], pm["pdef"], pm["regen"], pm["mdef"], pm["break"],
                st["hp"], st["atk"], st["pdef"], st["regen"], st["mdef"], st["break"],
                pet["statsSource"], pet["acquiredAt"],
            ])

    # 3. Write data/vilefox-box.js
    js_box = []
    js_roster_entries = []
    for pet in detailed_pets:
        tags = []
        if pet["prismana"]:
            tags.append("Pris")
        if pet["sparkling"]:
            tags.append("Spark")
        tag_str = "+".join(tags) if tags else "Std"
        elem_str = " / ".join(pet["elements"]) if pet["elements"] else "Unknown"
        role = pet["calcRole"]
        item_id = default_item_for_role(role)
        pm = pet["potentials"]
        st = pet["stats"]
        variant_label = (
            "Prismana + Sparkling" if (pet["prismana"] and pet["sparkling"])
            else "Prismana" if pet["prismana"]
            else "Sparkling" if pet["sparkling"]
            else "Standard"
        )
        notes_parts = [
            f"Synced from Aniimo Companion ({pet['statsSource']}).",
            f"CP {pet['cp']}, Stage {pet['stage'] if pet['stage'] is not None else 'n/a'}.",
            f"Potentials [HP/ATK/PDEF/REGEN/MDEF/BREAK]: {pm['hp']}/{pm['atk']}/{pm['pdef']}/{pm['regen']}/{pm['mdef']}/{pm['break']}.",
        ]
        if pet["trait"]:
            notes_parts.append(f"Trait: {pet['trait']}.")
        if role == "Break":
            notes_parts.append("Uses Break formula (unconfirmed in game).*")
        elif role in ("Support", "RegenScaler", "SupportAtk"):
            notes_parts.append("Uses Support formula (unconfirmed in game).*")

        entry = {
            "id": f"vf-{pet['uid']}",
            "group": "vilefox-box",
            "name": f"{pet['name']} Lv.{pet['level']} (CP {pet['cp']} | {tag_str})",
            "stage": f"Stage {pet['stage']}" if pet["stage"] is not None else "Caught",
            "variant": variant_label,
            "element": elem_str,
            "role": role,
            "level": pet["level"],
            "cp": pet["cp"],
            "atkPot": pm["atk"],
            "regenPot": pm["regen"],
            "breakPot": pm["break"],
            "pdefPot": pm["pdef"],
            "mdefPot": pm["mdef"],
            "baseAtk": st["atk"],
            "baseBreak": st["break"],
            "baseRegen": st["regen"],
            "defaultItemId": item_id,
            "notes": " ".join(notes_parts),
        }
        js_roster_entries.append(entry)
        js_box.append({
            "id": f"vf-{pet['uid']}",
            "uid": pet["uid"],
            "name": pet["name"],
            "level": pet["level"],
            "cp": pet["cp"],
            "rating": pet["rating"],
            "position": pet["position"],
            "role": role,
            "elements": pet["elements"],
            "sparkling": pet["sparkling"],
            "prismana": pet["prismana"],
            "trait": pet["trait"],
            "potentials": pm,
            "stats": st,
            "statsSource": pet["statsSource"],
        })

    js_lines = [
        "(function (global) {",
        "  const DB = (global.ANIIMO_DB = global.ANIIMO_DB || {});",
        "  DB.roster = DB.roster || [];",
        "",
        f"  DB.vilefoxProfile = {json.dumps(profile_summary, ensure_ascii=False, indent=2)};",
        "",
        f"  DB.vilefoxBox = {json.dumps(js_box, ensure_ascii=False, indent=2)};",
        "",
        f"  const SYNCED_ROSTER = {json.dumps(js_roster_entries, ensure_ascii=False, indent=2)};",
        "",
        "  const existingIds = new Set(DB.roster.map((r) => r.id));",
        "  for (const entry of SYNCED_ROSTER) {",
        "    if (!existingIds.has(entry.id)) {",
        "      DB.roster.push(entry);",
        "      existingIds.add(entry.id);",
        "    }",
        "  }",
        "})(typeof window !== 'undefined' ? window : globalThis);",
        "",
    ]
    box_js_path = ROOT / "data" / "vilefox-box.js"
    box_js_path.write_text("\n".join(js_lines), encoding="utf-8")

    # Summary & stat formula verification print
    print(f"Wrote {json_path.name} ({json_path.stat().st_size} bytes)")
    print(f"Wrote {csv_path.name} ({csv_path.stat().st_size} bytes)")
    print(f"Wrote data/{box_js_path.name} ({box_js_path.stat().st_size} bytes)")
    print(
        f"Synced: {len(detailed_pets)} FunPlus pets, "
        f"{len(party_slots)} GEP party slots, {len(storage_pets)} GEP storage pets."
    )
    print("\nTop 8 synced pets (real acquired_property vs base formula calc):")
    for pet in detailed_pets[:8]:
        st = pet["stats"]
        cb = pet["calcBaseStats"]
        cb_str = (
            f"HP={cb['hp']} ATK={cb['atk']} BRK={cb['break']}"
            if cb
            else "n/a"
        )
        print(
            f"  {pet['name']:12s} Lv{pet['level']} CP={pet['cp']} [{pet['calcRole']:11s}] "
            f"acq(HP={st['hp']}, ATK={st['atk']}, BRK={st['break']}, PDEF={st['pdef']}, MDEF={st['mdef']}, RGN={st['regen']}) "
            f"| base_formula({cb_str})"
        )


if __name__ == "__main__":
    main()
