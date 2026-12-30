/**
 * build-busted-pdf.js
 * Generates an 11-page print-ready HTML guide (Cover + 10 Busted Builds & Battle-Flow Schemas)
 * populated with live owned stats from vilefox-roster.json.
 * Zero external dependencies. Zero em dashes.
 */
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const ROSTER_PATH = path.join(ROOT, "vilefox-roster.json");
const SCRATCH_DIR =
  "C:\\Users\\fox_t\\.gemini\\antigravity\\brain\\ea2076c5-930b-4e31-b1f4-a0f961312507\\scratch";
const HTML_OUT = path.join(SCRATCH_DIR, "busted-builds-print.html");

const roster = JSON.parse(fs.readFileSync(ROSTER_PATH, "utf8"));
const detailedPets = roster.detailedPets || [];
const storagePets = roster.storagePets || [];

function esc(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function findOwned(speciesName) {
  const target = speciesName.toLowerCase();
  const detMatches = detailedPets
    .filter((p) => (p.name || "").toLowerCase() === target)
    .sort((a, b) => (b.cp || 0) - (a.cp || 0));
  if (detMatches.length) {
    const p = detMatches[0];
    const st = p.stats || {};
    const pm = p.potentials || {};
    const tags = [];
    if (p.prismana) tags.push("Pris");
    if (p.sparkling) tags.push("Spark");
    return {
      status: "OWNED",
      tier: "detailed",
      line: `Lv.${p.level} | CP ${p.cp}${tags.length ? " | " + tags.join("+") : ""}`,
      statsLine: `ATK ${st.atk} [${pm.atk}] | BRK ${st.break} [${pm.break}] | RGN ${st.regen} [${pm.regen}] | HP ${st.hp}`,
      trait: p.trait || "",
    };
  }
  const stMatches = storagePets
    .filter((p) => (p.name || "").toLowerCase() === target)
    .sort((a, b) => (b.cp || 0) - (a.cp || 0));
  if (stMatches.length) {
    const p = stMatches[0];
    return {
      status: "IN STORAGE",
      tier: "storage",
      line: `Lv.${p.level || "?"} | CP ${p.cp || "?"} (Box)`,
      statsLine: "Sync FunPlus pets tab to inspect exact stats",
      trait: "",
    };
  }
  return {
    status: "NOT FOUND",
    tier: "missing",
    line: "Check box / target farm",
    statsLine: "Substitute or farm in Whisperwake / overworld",
    trait: "",
  };
}

const BUILDS = [
  {
    num: 1,
    title: "The Time-Stopped True-Damage Symphony",
    archetype: "True DMG & Time-Stop",
    modes: ["Overworld", "Boss Raid"],
    accent: "#38bdf8",
    why: [
      "Bypasses Tempestra's fixed 20% Crit Rate cap (Tidal Rhythm) by chaining guaranteed crits: Slow the Tempo (4 Notes) forces a crit, triggering Ocean's Call +15 so the next Water skill also crits with +20% Final DMG and -3s Core CD.",
      "Hold the Note (200 Ult, 180 Might) freezes targets for 2s, pauses the 2.5x Break-state timer once per Break, extends On the Record from 6s to 8s, and lands as a guaranteed crit.",
      "When On the Record expires, every target takes 35% of all recorded skill and Ultimate damage again as True Damage (post-Break, post-Final-DMG loop; unconfirmed exact recording order in game)."
    ],
    slots: [
      {
        slot: "Slot 1 (Carry)",
        species: "Tempestra",
        label: "Tempestra",
        item: "Ocean's Call +15 (30 Echoes shop / Alpha Jartillary)",
        skills: "Cue the Waves (70M, 30EP), A Solo to Remember (60M, 12s), Hold the Note (180M, 200 Ult)",
        role: "Builds 4 Notes -> chains guaranteed crits -> freezes Break window & detonates 35% True DMG."
      },
      {
        slot: "Slot 2 (Breaker)",
        species: "Blazen",
        label: "Blazen",
        item: "Gargantuan Horn +15 (Bolty Pact)",
        skills: "Electrified Impact, Lightning Claw / Flash",
        role: "Shreds Break bar to open the 2.5x window right before Hold the Note pauses it."
      },
      {
        slot: "Slot 3 (Puddles)",
        species: "Panpanta",
        label: "Panpanta",
        item: "Pearl of the Sea +15",
        skills: "Water Cannonade (40M, 20EP, puddle + 5 Water Debuff)",
        role: "Feeds Water terrain for Pearl (-20% Water RES, +15% Water DMG) and Erlath Bubble bonus."
      },
      {
        slot: "Slot 4 (EP Battery)",
        species: "Erlath",
        label: "Erlath",
        item: "Spirited Feather +15 (20% CDR)",
        skills: "Bubbles (20s CD: up to 6 bubbles, +4-7 EP each, +10 EP w/ puddle)",
        role: "Refills Tempestra's EP and accelerates the 200-Ult Hold the Note cycle."
      }
    ],
    flow: [
      { step: "1. Setup & Field", color: "#0284c7", title: "Puddle + Bubbles", detail: "Panpanta drops puddle + Erlath opens Bubbles field (up to 6 bubbles)." },
      { step: "2. Break & Record", color: "#d97706", title: "Open 2.5x Break", detail: "Blazen cracks Break bar. Tempestra casts A Solo to Remember (6s record)." },
      { step: "3. Guaranteed Crit", color: "#7c3aed", title: "4-Note -> Ocean's Call", detail: "Cue the Waves (2 Notes) + 2 basics -> Slow the Tempo crit -> chained crit." },
      { step: "4. Freeze & Detonate", color: "#e11d48", title: "Hold the Note + Echo", detail: "200 Ult pauses Break 2s, extends Record to 8s -> 35% True DMG burst." }
    ],
    steps: [
      "Open with Panpanta's Water Cannonade to drop a puddle and 5 Water Debuff stacks, then swap to Erlath to cast Bubbles around the boss.",
      "Swap to Blazen to fill the Break bar fast with Gargantuan Horn +15. While building Break, pre-charge 2 Notes on Tempestra using Cue the Waves.",
      "The moment Break hits (2.5x), cast A Solo to Remember to start On the Record (6s) and fire Slow the Tempo (guaranteed crit) to arm Ocean's Call +15 (+20% Final DMG on the next skill).",
      "Cast Hold the Note (200 Ult) inside the Break window: stops time 2s, pauses the Break timer once, extends On the Record to 8s, and triggers a massive guaranteed crit.",
      "Detonate Erlath's Bubbles (+10 EP bonus with puddle) to refill energy and start rebuilding Notes for the next Break rotation."
    ],
    trap: "Tempestra's Tidal Rhythm fixes Crit Rate at 20% (+40% Crit DMG). Do NOT waste Auspicious Bell or Breathbinder Sash Crit Rate rolls on her. Only guaranteed-crit triggers (Slow the Tempo, Hold the Note, Ocean's Call) bypass the lock. Also note Dec 17 patch v1.2.4192295 changed Cue the Waves' 2nd projectile to free-flight (aim manually)."
  },
  {
    num: 2,
    title: "The 5-Second Bubble Slot-Machine Laser",
    archetype: "Hidden Basic-Tag Abuse",
    modes: ["Overworld", "Egg Heist"],
    accent: "#a855f7",
    why: [
      "Bubble Barrage (140 Might, 40 EP, 5s moving beam) carries a hidden script tag: all ticks count as Basic Attack Damage.",
      "Stacks Rigged Draw (5 EP: next basic fires +200% DMG in 1.5x area) + Super Jackpot (100 Ult: +30% Basic Attack DMG for 15s) + Fission Needles +15 (+30% Basic Amp and 50% double-proc; unconfirmed whether every beam tick rolls double-proc).",
      "In Egg Heist, Basic Attack Damage drains 0 Amplifier durability (BINI #9 loophole), giving you a cheap, high-output cavern shredder."
    ],
    slots: [
      {
        slot: "Slot 1 (Carry)",
        species: "Gachapus",
        label: "Gachapus",
        item: "Fission Needles +15",
        skills: "Bubble Barrage (140M, 40EP), Rigged Draw (5EP), Super Jackpot (165M, 100 Ult)",
        role: "Fires a 5s Basic-tagged bubble barrage stacked with +200% Rigged Draw & +30% Ult buff."
      },
      {
        slot: "Slot 2 (EP Engine)",
        species: "Somniwing",
        label: "Somniwing",
        item: "Spirited Feather +15 (20% CDR)",
        skills: "EP restore + heal Core Skill",
        role: "Keeps Gachapus fed through 40-EP Bubble Barrage casts and 5-EP Rigged Draws."
      },
      {
        slot: "Slot 3 (Crit Shred)",
        species: "Eklue",
        label: "Eklue",
        item: "Ring of Tidal Surge +15 (+2 ATK/BRK Pot to Slot 1)",
        skills: "Detect Weakness (15s CD: -12% to -21% Crit RES for 20s)",
        role: "Shreds boss Crit RES so rapid multi-hit barrage ticks crit reliably."
      },
      {
        slot: "Slot 4 (Team Amp)",
        species: "Turbo",
        label: "Turbo",
        item: "Spirited Feather +15",
        skills: "Team DMG/BRK Amp (+30%)",
        role: "Adds clean Additive Team Amp and BREAK help while staying off-field in Egg Heist."
      }
    ],
    flow: [
      { step: "1. Shred & Buff", color: "#6366f1", title: "Weakness + Turbo", detail: "Eklue applies -21% Crit RES (20s). Turbo activates +30% Team Amp." },
      { step: "2. Jackpot Ult", color: "#9333ea", title: "Super Jackpot (100 Ult)", detail: "165 Might rainbow blast + activates +30% Basic Attack DMG for 15s." },
      { step: "3. Rig the Odds", color: "#0891b2", title: "Rigged Draw (5 EP)", detail: "Consumes smallest bubble stack -> arms +200% DMG, 1.5x area next Basic." },
      { step: "4. Laser Beam", color: "#db2777", title: "Bubble Barrage (5s)", detail: "140M moving Basic-tagged beam -> Fission Needles 50% double-proc rolls." }
    ],
    steps: [
      "Open with Eklue's Detect Weakness (hold center 0.8s for -21% Crit RES for 20s) and pop Turbo's +30% Team Amp.",
      "Swap to Gachapus and drop Super Jackpot (100 Ult) to arm the 15s +30% Basic Attack Damage window.",
      "Tap Rigged Draw (5 EP, 1s CD) so your next Basic-tagged attack loads the +200% damage / 1.5x AoE bubble color.",
      "Channel Bubble Barrage for 5 full seconds while strafing mechanics. Refresh EP via Somniwing and repeat inside Super Jackpot's 15s window."
    ],
    trap: "Bubble Barrage lowers Movement Speed during its 5s channel. In Crystal Mine Cavern (Egg Heist), keep Umbral Malevsera on screen (>5m away) before committing to the 5s channel, or pack a Blink Chip to cancel out of danger. Note: Fission Needles double-proc rate per tick is unconfirmed in game."
  },
  {
    num: 3,
    title: "Asmodeus 5-Bucket Nuclear Melt",
    archetype: "Multi-Bucket Hypercarry",
    modes: ["Overworld", "Boss Raid", "Egg Heist EH-10"],
    accent: "#f97316",
    why: [
      "Built around Vilefox's highest-CP maxed carry: Scorchhowl Lv.70 (CP 4040, Triple-Crown ATK 902 [20], HP 17,409 [20], RGN 395 [20]).",
      "Spreads multipliers across 5 separate buckets instead of over-stacking Additive Amp: 2.5x Break + Omenbone Flute / Explosive Gloves + Sparkelf Fire Boost (+48% & +100% vs shields) + Eklue Crit RES shred (-21%) + Scorching Flames Trait (+25% vs countered).",
      "calc.js model (unconfirmed in game) shows Ferocious Fang +15 is the weakest option here (~1,148 vs 1,371 for Explosive Gloves @ 80 EP and 1,508 for Omenbone Flute w/ debuffs)."
    ],
    slots: [
      {
        slot: "Slot 1 (Carry)",
        species: "Scorchhowl",
        label: "Scorchhowl (Asmodeus)",
        item: "Omenbone Flute +15 (debuff team) / Explosive Gloves +15 (solo & EH)",
        skills: "Burn Breaker (Pact), Falling Star (170M Ult)",
        role: "Main hypercarry multiplying across Break, Item, Elemental, Crit, and Trait buckets."
      },
      {
        slot: "Slot 2 (Fire Amp)",
        species: "sparkelf",
        label: "Sparkelf",
        item: "Ring of Tidal Surge +15 (feeds +2 ATK/BRK Pot)",
        skills: "Reliable Fire Companion (+48% Fire Boost, +100% DMG vs shielded)",
        role: "Supplies a massive separate Elemental Boost bucket without diluting Additive Amp."
      },
      {
        slot: "Slot 3 (Breaker)",
        species: "Blazen",
        label: "Blazen",
        item: "Gargantuan Horn +15 (Raid) / Riftbreaker Goggles +15 (Egg Heist)",
        skills: "Electrified Impact, Bolty Pact (-3 EP Overcharged)",
        role: "Opens the 2.5x (+150%) Break window; swap to Riftbreaker in EH for crit-refund BREAK."
      },
      {
        slot: "Slot 4 (Crit Shred)",
        species: "Eklue",
        label: "Eklue",
        item: "Spirited Feather +15 (20% CDR)",
        skills: "Detect Weakness (-21% Crit RES for 20s)",
        role: "Unlocks high crit uptime and feeds debuff stacks for Omenbone Flute."
      }
    ],
    flow: [
      { step: "1. Debuff & Fire", color: "#ea580c", title: "Weakness + Sparkelf", detail: "Eklue (-21% Crit RES) + Sparkelf (+48% Fire Boost) prime separate buckets." },
      { step: "2. Break Phase", color: "#d97706", title: "Blazen Cracks Bar", detail: "Gargantuan Horn +15 opens the 2.5x (+150%) team Break window." },
      { step: "3. EP & Burst", color: "#dc2626", title: "Falling Star (170M)", detail: "Keep Asmodeus near 80-100 EP (Gloves) or max debuffs (Omenbone)." },
      { step: "4. Shield Shred", color: "#9333ea", title: "Burn Breaker Loop", detail: "Abuse Sparkelf's +100% vs shields; refresh Eklue before 20s expires." }
    ],
    steps: [
      "Equip Omenbone Flute +15 when running with debuff-heavy raid teammates, or Explosive Gloves +15 in solo/Egg Heist EH-10 (hold near 80 to 100 EP).",
      "Before engaging, pop Eklue's Detect Weakness (-21% Crit RES, 20s) and Sparkelf's Fire Boost (+48% Fire elemental bucket).",
      "Send Blazen in with Gargantuan Horn +15 (Riftbreaker Goggles +15 in EH-11/sanctums) to fill the Break gauge.",
      "Swap to Asmodeus the second Break triggers and dump Falling Star (170 Might Ult) + Burn Breaker across all 5 active buckets.",
      "In Egg Heist EH-10, run a DPS-core Amplifier with Damage Chip (+15%), Berserk Chip (melee lifesteal), and Protection Chip; never run Supreme Elixir."
    ],
    trap: "Do not keep Ferocious Fang +15 on Asmodeus purely out of habit: Fang sits in the saturated Additive Amp bucket and loses ~19% to ~31% hit damage versus Explosive Gloves or Omenbone Flute (calc.js model, unconfirmed in game). Keep Fang only if you specifically need its Pact utility."
  },
  {
    num: 4,
    title: "Twin-Clone Grass Beam Firing Squad",
    archetype: "Clone Army & 0-Durability",
    modes: ["Egg Heist EH-1", "Boss Raid", "Overworld"],
    accent: "#22c55e",
    why: [
      "Irisalis Lv.70 (CP 3732, ATK 846 [20], REGEN 418 [17]) can run TWO coexisting 30s clones at once: one from Irisalis Shadow (90 Might, 40 EP) and a second from Florae Descent (240 Might, 200 Ult).",
      "Every cast of Whirling Blossom Rain (60 Might, 20 EP, 1s CD) triggers ALL active Iris clones to fire Floral Gleam Beams together.",
      "In Egg Heist, clone attacks drain 0 Amplifier durability (BINI #9 loophole), making Irisalis an S-tier Season 2 cavern main."
    ],
    slots: [
      {
        slot: "Slot 1 (Carry)",
        species: "Irisalis",
        label: "Irisalis",
        item: "Explosive Gloves +15 (or Omenbone Flute +15)",
        skills: "Irisalis Shadow (90M, 40EP), Florae Descent (240M, 200 Ult), Whirling Blossom Rain (60M, 1s CD)",
        role: "Maintains 2 coexisting 30s clones and fires volley beams every 1s."
      },
      {
        slot: "Slot 2 (Grass Shred)",
        species: "Glameep",
        label: "Glameep",
        item: "Heritage Amulet +15 (shield -> team heal)",
        skills: "Baa-Baa Leaf Shot (-8% to -14% Grass RES for 20s), Baa-bble Wave (7% Max HP shield)",
        role: "Shreds Grass RES while converting shields into team sustain with HP 18,287 [20]."
      },
      {
        slot: "Slot 3 (EP Battery)",
        species: "Somniwing",
        label: "Somniwing",
        item: "Spirited Feather +15 (20% CDR)",
        skills: "Energy Full Core Skill (EP + heal)",
        role: "Fuels 40-EP Shadow summons and 20-EP Rain triggers without stalling."
      },
      {
        slot: "Slot 4 (Team Amp)",
        species: "Turbo",
        label: "Turbo",
        item: "Spirited Feather +15 (20% CDR)",
        skills: "Team DMG/BRK Amp (+30%)",
        role: "Boosts every clone volley and helps crack Break bars off-field."
      }
    ],
    flow: [
      { step: "1. Shred & Shield", color: "#15803d", title: "Glameep Leaf Shot", detail: "Applies -14% Grass RES (20s) + Baa-bble Wave shield (7% of 18,287 HP)." },
      { step: "2. Clone #1", color: "#059669", title: "Irisalis Shadow (40 EP)", detail: "90M hit spawns Iris Clone #1 (30s) + immediate Floral Gleam Beam." },
      { step: "3. Clone #2", color: "#0d9488", title: "Florae Descent (200 Ult)", detail: "240M slam spawns coexisting Iris Clone #2 (30s)." },
      { step: "4. Beam Volley", color: "#65a30d", title: "Blossom Rain (1s CD)", detail: "Homings + BOTH clones fire Floral Gleam Beams on every cast (0 dur in EH)." }
    ],
    steps: [
      "Open with Glameep's Baa-Baa Leaf Shot (-14% Grass RES for 20s) and Baa-bble Wave for a thick shield backed by 18,287 HP.",
      "Swap to Turbo for +30% Team Amp, then bring Irisalis on field and land Irisalis Shadow (40 EP) to spawn Clone #1 (30s).",
      "Cast Florae Descent (200 Ult, 240 Might) to drop Clone #2 (coexists with Clone #1 for 30s).",
      "Dash-spam Whirling Blossom Rain (1s CD, 20 EP) to fire homing bolts AND trigger both clones simultaneously while staying mobile.",
      "Refill EP with Somniwing and refresh Shadow / Descent before the 30s timers expire."
    ],
    trap: "Recasting Irisalis Shadow resets Clone #1 (and recasting Florae Descent resets Clone #2). Avoid panic-spamming Shadow back-to-back or you waste 40 EP without adding a third clone. Let each clone fire multiple Blossom Rain volleys first."
  },
  {
    num: 5,
    title: "The Blood-Shield Masochist Loop",
    archetype: "Self-Harm Shield Engine",
    modes: ["Overworld", "Ice Raid", "Egg Heist"],
    accent: "#60a5fa",
    why: [
      "Malevsera's Unmasked (55 Might, 20 EP) grants +20% Ice Elemental Boost and drains 10% current HP per cast when above 50% HP, consuming active shields FIRST (feeding Vicious Streak +50% BREAK and ally HP-loss traits like Conchkid's Victory Cry).",
      "Canceling Unmasked detonates AoE damage and spawns a 7% Max HP shield (15s), keeping Waveguard Shield +15 (+8% base Ice Boost, 30% Ice Spike slow proc, +3 Ice Boost stacks) active constantly.",
      "Fiend's Verdict (155 Might, 100 Ult) executes non-Alpha/non-Omega targets below 10% HP."
    ],
    slots: [
      {
        slot: "Slot 1 (Carry/BRK)",
        species: "Malevsera",
        label: "Malevsera",
        item: "Waveguard Shield +15 (Raid) / Riftbreaker Goggles +15 (Egg Heist)",
        skills: "Unmasked (55M, 10s), Fiend's Verdict (155M, 100 Ult), Halo Hustle (-50% heal)",
        role: "Cycles Umbral mode (+20% Ice Boost, shield drain) and executes <10% trash mobs."
      },
      {
        slot: "Slot 2 (Ice DPS)",
        species: "Frostwingel",
        label: "Frostwingel",
        item: "Explosive Gloves +15 (or Waveguard Shield +15)",
        skills: "Biting Squall (170M Ult, -50% MS), Glacial Ward (30 Frostmark + 10% ATK shield)",
        role: "Applies Freeze/Frostmark stacks and drops a 10% ATK shield to feed Waveguard."
      },
      {
        slot: "Slot 3 (Shields)",
        species: "Wavwal",
        label: "Wavwal (or Conchkid)",
        item: "Spirited Feather +15 (20% CDR)",
        skills: "15% team shield (target Conchkid later for Victory Cry +20-35% Team Amp)",
        role: "Feeds Malevsera's shield-first drain so HP stays safe while procs trigger."
      },
      {
        slot: "Slot 4 (Healer)",
        species: "Glacy",
        label: "Glacy",
        item: "Spirited Feather +15 (20% CDR)",
        skills: "Water Spirit sustain heal Core Skill",
        role: "Tops off any real HP bleed whenever Unmasked consumes past shields."
      }
    ],
    flow: [
      { step: "1. Shield Up", color: "#2563eb", title: "Wavwal / Frostwingel", detail: "Stack 15% team shield + Glacial Ward (10% ATK shield) to arm Waveguard." },
      { step: "2. Enter Umbral", color: "#7c3aed", title: "Unmasked ON (+20% Ice)", detail: "Skill casts burn 10% HP/shield first -> Waveguard fires 30% Ice Spikes." },
      { step: "3. Freeze & Break", color: "#0284c7", title: "Biting Squall + Streak", detail: "Frostmark Freeze + Vicious Streak (+50% BREAK) smash the Break bar." },
      { step: "4. Cancel & Exec", color: "#e11d48", title: "7% Shield -> Verdict", detail: "End Unmasked for 7% Max HP shield; Fiend's Verdict executes <10% HP." }
    ],
    steps: [
      "Pre-shield with Wavwal (15% team shield) or Frostwingel's Glacial Ward so Waveguard Shield +15 is online from second zero.",
      "Activate Malevsera's Unmasked to enter Umbral (+20% Ice Elemental Boost). Fire skills to burn shield ticks and trigger Waveguard Ice Spikes (-30% Move/Attack Speed + up to 3 Ice Boost stacks).",
      "Dump Frostwingel's Biting Squall (170 Might, up to 30 Frostmark stacks + 2.5s Freeze) to lock targets inside the Ice burst window.",
      "Toggle Unmasked OFF to detonate nearby enemies and gain a fresh 7% Max HP shield, then finish sub-10% non-Omega targets with Fiend's Verdict."
    ],
    trap: "Alpha and Omega bosses are immune to Fiend's Verdict's 10% HP execute, and Dec 12 patch v1.2.4168523 fixed Malevsera's damage-immunity bug. Dec 17 patch v1.2.4192295 also shrank Frostwingel and Malevsera hitboxes so terrain clipping is much cleaner now. Note: Conchkid is not yet in your box (use Wavwal until you pull one)."
  },
  {
    num: 6,
    title: "Overcharge Lightning Chainsaw",
    archetype: "Dual Basic-Tag Exploit",
    modes: ["Overworld", "Boss Raid"],
    accent: "#eab308",
    why: [
      "Second hidden Basic-tag exploit in the DB: while [Overcharged], Jaguaraun's Thunder Rush Claw (70 Might, 12s CD, cast twice in a row, +8 Thunderstorm stacks) is treated as Basic Attack Damage.",
      "Stacks directly with Luminelle's Lightning Surge (18s CD: +28% to +49% Lightning Basic Attack DMG and +16% to +28% BREAK Efficiency for 20s) plus Fission Needles +15 (+30% Basic Amp and 50% double-proc).",
      "Also leverages Blazen's triple-crown Breaker pressure (BREAK 962 [20]) and Eklue's Crit RES shred."
    ],
    slots: [
      {
        slot: "Slot 1 (Carry)",
        species: "Jaguaraun",
        label: "Jaguaraun",
        item: "Fission Needles +15",
        skills: "Thunder Rush Claw (70M, x2 cast, +8 Thunderstorm), Thundercloud Surge (35M, 5s)",
        role: "Casts double Basic-tagged Thunder Rush Claws while [Overcharged]."
      },
      {
        slot: "Slot 2 (Volt Buffer)",
        species: "Luminelle",
        label: "Luminelle",
        item: "Spirited Feather +15 (20% CDR)",
        skills: "Lightning Surge (18s CD: +28-49% Lightning Basic DMG, +16-28% BREAK Eff, 20s)",
        role: "Core multiplier engine for Overcharged Lightning Basic chains."
      },
      {
        slot: "Slot 3 (Breaker)",
        species: "Blazen",
        label: "Blazen",
        item: "Gargantuan Horn +15 (Bolty Pact)",
        skills: "Electrified Impact, Power Sustain",
        role: "Cracks Break bar faster with Luminelle's +28% BREAK Efficiency buff."
      },
      {
        slot: "Slot 4 (Crit Shred)",
        species: "Eklue",
        label: "Eklue",
        item: "Ring of Tidal Surge +15 (+2 ATK/BRK Pot)",
        skills: "Detect Weakness (-21% Crit RES for 20s)",
        role: "Feeds crits onto Jaguaraun's doubled claw hits and boosts Slot 1 Potentials."
      }
    ],
    flow: [
      { step: "1. Prime Buffs", color: "#ca8a04", title: "Lightning Surge + Eklue", detail: "Luminelle grants +28-49% Volt Basic DMG & +16-28% BRK. Eklue -21% Crit RES." },
      { step: "2. Crack Bar", color: "#d97706", title: "Blazen Horn +15", detail: "Luminelle's BRK buff + Bolty Pact open the 2.5x Break window rapidly." },
      { step: "3. Overcharge", color: "#0284c7", title: "Thundercloud Surge", detail: "Activates +1 Thunderstorm per Basic for 10s to lock Overcharged state." },
      { step: "4. Double Claw", color: "#9333ea", title: "Rush Claw x2 (Basic Tag)", detail: "70M x2 counts as Basic DMG -> Fission Needles 50% double-proc rolls." }
    ],
    steps: [
      "Open with Eklue's Detect Weakness (-21% Crit RES) and Luminelle's Lightning Surge (20s window: up to +49% Lightning Basic DMG and +28% BREAK Eff).",
      "Use Blazen (Gargantuan Horn +15) to open Break while benefiting from Luminelle's BREAK Efficiency buff.",
      "Swap to Jaguaraun, cast Thundercloud Surge to guarantee Overcharge uptime, then fire BOTH charges of Thunder Rush Claw inside the 2.5x Break window.",
      "Optional upgrade: train your Sparkling Jaguaraun's ATK Potential to 16-20 first, then BREAK up to 2.2x ATK so she scales even harder."
    ],
    trap: "If you cast Thunder Rush Claw while NOT [Overcharged], it loses its hidden Basic Attack tag and forfeits BOTH Luminelle's +49% Basic DMG and Fission Needles' +30% Basic Amp / double-proc. Always verify the Overcharge indicator before double-clawing."
  },
  {
    num: 7,
    title: "Dark-Basic Assassin Ambush (+50% / +40% / +30%)",
    archetype: "Stealth / Back-Attack Stack",
    modes: ["Overworld", "Boss Raid"],
    accent: "#a78bfa",
    why: [
      "Abuses one of the most overlooked debuffs in Aniimo: Fragrancier's Secret Fragrance Mark (0 EP, 18s CD) gives +50% extra damage to Dark-type Basic Attacks for 20s.",
      "Stacks with Ignitis's Dark Dash (+40% Basic Attack DMG for 10s) and the newly synced Ambusher's Cloak +15 (+25% back-attack Amp, +15% Crit Rate, +30% Crit DMG for 5s).",
      "Ekrim Lv.69 (CP 3434, BREAK 751 [20]) brings Honor Among Thieves (steals 20% BREAK Eff for 20s) + Shadow Wing Slash (+35% Crit Rate for 20s) to crack bars while flanking."
    ],
    slots: [
      {
        slot: "Slot 1 (Assassin)",
        species: "Ignitis",
        label: "Ignitis (or Pawney)",
        item: "Ambusher's Cloak +15 (or Fission Needles +15)",
        skills: "Dark Dash (25M, 10EP, +40% Basic DMG 10s), Dimension Rupture (170M Ult)",
        role: "Flanks behind Break targets to stack +50% Mark + +40% Dash + +25% Cloak."
      },
      {
        slot: "Slot 2 (Mark Bot)",
        species: "Fragrancier",
        label: "Fragrancier",
        item: "Spirited Feather +15 (20% CDR)",
        skills: "Secret Fragrance Mark (30M, 0EP, 18s CD: +50% Dark Basic DMG for 20s)",
        role: "Zero-EP mark enabler giving full 20s uptime on Dark Basic amplification."
      },
      {
        slot: "Slot 3 (Thief BRK)",
        species: "Ekrim",
        label: "Ekrim",
        item: "Riftbreaker Goggles +15 (+20% Crit on BREAK)",
        skills: "Honor Among Thieves (130M Ult, steals 20% BRK Eff), Shadow Wing Slash (+35% Crit Rate)",
        role: "Blinks behind the boss to steal BREAK Efficiency and open Break windows."
      },
      {
        slot: "Slot 4 (EP Engine)",
        species: "Somniwing",
        label: "Somniwing",
        item: "Spirited Feather +15 (20% CDR)",
        skills: "Energy Full Core Skill (EP + heal)",
        role: "Sustains fast swaps and funds Ignitis / Pawney Ult rotations."
      }
    ],
    flow: [
      { step: "1. Zero-EP Mark", color: "#6d28d9", title: "Secret Fragrance (20s)", detail: "Fragrancier applies +50% Dark Basic DMG mark for 0 EP." },
      { step: "2. Steal & Break", color: "#4c1d95", title: "Ekrim Behind Boss", detail: "Honor Among Thieves steals 20% BRK Eff; Wing Slash grants +35% Crit Rate." },
      { step: "3. Dash Flank", color: "#db2777", title: "Dark Dash (+40% Basic)", detail: "Reposition behind target -> activates Ambusher's Cloak +25% & +15% Crit." },
      { step: "4. Shred / Ult", color: "#be123c", title: "Basic Chain -> 170M Ult", detail: "Back-attack crits keep Cloak's +30% Crit DMG refreshed for Dimension Rupture." }
    ],
    steps: [
      "Open with Fragrancier's Secret Fragrance Mark (0 EP) right in the boss's face to start the 20s +50% Dark Basic DMG timer.",
      "Swap to Ekrim, cast Shadow Wing Slash (+35% Crit Rate) and Honor Among Thieves (blinks behind boss, steals 20% BREAK Eff for 20s) to crack the Break bar.",
      "Swap to Ignitis (or Pawney if you want the 220-Might Ironclad Armament Break execute!), use Dark Dash (+40% Basic DMG, 10s) to get behind the boss.",
      "Spam Dark Basic Attacks from behind to keep Ambusher's Cloak +15's +30% Crit DMG buff refreshed, then close with Dimension Rupture (170 Might Ult)."
    ],
    trap: "Ambusher's Cloak +15 requires attacks from stealth or from behind, and global Crit DMG is hard-capped at 300% (3.0x). In solo overworld where bosses turn constantly, rely on Ekrim's Break window to hold the boss facing away while you flank."
  },
  {
    num: 8,
    title: "eepyKITTEH Feather-Web Cavern Runner",
    archetype: "Double-Shred Ranged Kite",
    modes: ["Egg Heist EH-13", "Overworld", "Boss Raid"],
    accent: "#14b8a6",
    why: [
      "Hypnyto Lv.70 (CP 3735, ATK 846 [20], REGEN 414 [20]) double-dips Eklue's kit: Eklue shreds BOTH Wind RES (-35%) and Crit RES (-21%), multiplying cleanly with eepyKITTEH's Wind/Light feather output.",
      "0.3s ranged feathers keep you completely outside Umbral Malevsera's 5m HP-burn pulse in Crystal Mine Cavern while keeping her safely on-screen in line-of-sight so she halts.",
      "Bewinged Kaleido-Eye (165 Might, 15s CD) vacuums trash packs 8m in front of you and applies 3s Confused."
    ],
    slots: [
      {
        slot: "Slot 1 (Carry)",
        species: "Hypnyto",
        label: "Hypnyto (eepyKITTEH)",
        item: "Explosive Gloves +15 (or Heartseeker Pendant +15)",
        skills: "Bewinged Kaleido-Eye (165M Ult, 8m pull + 3s Confused), 0.3s Feather Basics",
        role: "Safe ranged carry exploiting double Eklue shred and keeping Malevsera halted."
      },
      {
        slot: "Slot 2 (Double Shred)",
        species: "Eklue",
        label: "Eklue",
        item: "Ring of Tidal Surge +15 (+2 ATK/BRK Pot)",
        skills: "Detect Weakness (-21% Crit RES) + Wind RES shred (-35%)",
        role: "Double-dips Wind and Crit RES shreds for massive EH-13 scaling."
      },
      {
        slot: "Slot 3 (Team Amp)",
        species: "Turbo",
        label: "Turbo",
        item: "Spirited Feather +15 (20% CDR)",
        skills: "Team DMG/BRK Amp (+30%)",
        role: "Clean off-field Team Amp and extra Break help against Nimbi / bosses."
      },
      {
        slot: "Slot 4 (EP Battery)",
        species: "Somniwing",
        label: "Somniwing",
        item: "Spirited Feather +15 (20% CDR)",
        skills: "Energy Full Core Skill (EP + heal)",
        role: "Keeps Hypnyto above 80 EP for Explosive Gloves +15 max scaling."
      }
    ],
    flow: [
      { step: "1. Safe Range", color: "#0f766e", title: "Hold >5m Line-of-Sight", detail: "Keep Umbral Malevsera on screen (halts her) outside her 5m burn pulse." },
      { step: "2. Double Shred", color: "#0d9488", title: "Eklue (-35% Wind / -21% Crit)", detail: "Detect Weakness + Wind shred stack two separate debuffs on target." },
      { step: "3. Group & Stun", color: "#0284c7", title: "Kaleido-Eye (165M Ult)", detail: "Pulls enemies 8m ahead, detonates after 1s, applies 3s Confused." },
      { step: "4. High-EP Kite", color: "#7c3aed", title: "0.3s Feather Web", detail: "Explosive Gloves +15 hits full Amp at 80-100 EP (0 dur basics in EH)." }
    ],
    steps: [
      "Equip DPS-core Amplifier, Legendary Damage Chip (+15%), Boost or Blink Chip (countering Umbral Turbo's slowing Nimbi below 50% HP), and Protection Chip.",
      "Open with Eklue's Detect Weakness (-21% Crit RES) and Wind shred (-35%), then pop Turbo (+30% Team Amp).",
      "Keep distance >5m from Umbral Malevsera (never attack her directly; she takes 0 player DMG and must be kited into traps or other guards while kept in view).",
      "Vacuum adds with Bewinged Kaleido-Eye (165 Might + 3s Confused) and melt targets at range while hovering near 80-100 EP for Explosive Gloves +15."
    ],
    trap: "If you swap to Omenbone Flute +15 in Egg Heist (calc.js model ~2,391 vs 1,976 for Explosive Gloves), make sure partners actually keep debuffs active. Never let eepyKITTEH dip below 60 EP when running Gloves, or you lose a huge chunk of Additive Amp."
  },
  {
    num: 9,
    title: "260-Might Rage-Meteor Alpha Delete",
    archetype: "One-Shot Opener Nuke",
    modes: ["Overworld", "Boss Opener"],
    accent: "#ef4444",
    why: [
      "Grizbo's Rock Smash (200 Ult, 8s CD) has the highest raw Might number in the entire 460-skill Aniimo Companion database: 260 Might, plus instant 100 Rage and [Enraged]!",
      "Vanguard's Whistle +15 grants +30% Multiplicative Final DMG AND a guaranteed Critical Hit against targets above 90% HP (perfect first-hit delete).",
      "Pairs with Tromber's +49% Crit DMG and Jargoyle's Earth boost to push one single delayed meteor right up toward the 300% Crit DMG cap."
    ],
    slots: [
      {
        slot: "Slot 1 (Nuker)",
        species: "Grizbo",
        label: "Grizbo",
        item: "Vanguard's Whistle +15 (or Supreme Elixir +15 OVERWORLD ONLY)",
        skills: "Rock Smash (260M, 200 Ult, instant 100 Rage + Enraged)",
        role: "Drops the single largest Might multiplier in the game as a guaranteed opener crit."
      },
      {
        slot: "Slot 2 (Earth Amp)",
        species: "Jargoyle",
        label: "Jargoyle",
        item: "Spirited Feather +15 (20% CDR)",
        skills: "Earth Boost (+0.45% / 100 ATK per shard, up to +54.6%)",
        role: "Supplies a massive separate Earth Elemental Boost bucket."
      },
      {
        slot: "Slot 3 (Team Amp)",
        species: "Turbo",
        label: "Turbo",
        item: "Spirited Feather +15 (20% CDR)",
        skills: "Team DMG/BRK Amp (+30%)",
        role: "Stacks clean Additive Amp without competing with Vanguard's Final DMG bucket."
      },
      {
        slot: "Slot 4 (Crit DMG)",
        species: "Tromber",
        label: "Tromber",
        item: "Ring of Tidal Surge +15 (+2 ATK/BRK Pot)",
        skills: "Crit DMG buff (+49% Crit DMG)",
        role: "Pushes the guaranteed Whistle crit toward the hard 300% (3.0x) Crit DMG cap."
      }
    ],
    flow: [
      { step: "1. Pre-Charge", color: "#b91c1c", title: "200 Ult Before Pull", detail: "Charge Grizbo's Ult bar on camp mobs so target stays >90% HP." },
      { step: "2. Stack Buckets", color: "#d97706", title: "Jargoyle + Turbo + Tromber", detail: "Earth Boost + 30% Amp + 49% Crit DMG all before touching the boss." },
      { step: "3. Opener Lock", color: "#7c3aed", title: "Whistle >90% HP", detail: "Vanguard's Whistle +15 arms +30% Final DMG & Guaranteed Crit." },
      { step: "4. Meteor Drop", color: "#dc2626", title: "Rock Smash (260M)", detail: "Instant 100 Rage [Enraged] + delayed 260-Might nuke deletes openers." }
    ],
    steps: [
      "Pre-charge Grizbo's 200 Ult before engaging the Alpha or target so the boss starts strictly above 90% HP.",
      "Trigger Jargoyle's Earth Boost, Turbo's +30% Team Amp, and Tromber's +49% Crit DMG without chipping the target below 90% HP.",
      "Swap to Grizbo and slam Rock Smash (260 Might, instant 100 Rage + Enraged) with Vanguard's Whistle +15 active for a guaranteed 300%-capped-ready crit multiplied by +30% Final DMG.",
      "Optional Overworld glass-cannon variant: swap Supreme Elixir +15 (+50% to +80% Final DMG, 1 Max HP) ONLY in safe Overworld fights with shields/dodges."
    ],
    trap: "NEVER equip Supreme Elixir in Chaos Egg Heist (fainting = losing your backpack, and 1 Max HP is suicide). Also remember Vanguard's Whistle drops its guaranteed crit the moment the boss dips below 90% HP, and drops its +25% Final DMG below 60% HP (+10 tier)."
  },
  {
    num: 10,
    title: "Pinball Chaos & Puddle-Vortex Meme Lab",
    archetype: "Experimental Comedy",
    modes: ["Experimental", "Overworld Fun"],
    accent: "#ec4899",
    why: [
      "TWO experimental fun schemas (unconfirmed in game) built to turn serious boss fights into pure screen-filling chaos.",
      "Variant 10A (Ally Ricochet Pinball): Rookey's Bouncy Sling (55 Might, +15% BREAK dmg taken) explicitly says 'It can also ricochet to allies.' Pair with Tuckin's HP-bar Hummins + Irisalis's 2 clones + Inferlupa's 3 wolf clones & 7x ricocheting Unbroken Flameruff Spirit.",
      "Variant 10B (Puddle Vortex): Tromber/Cornet's Leaf Tornado absorbs nearby puddles for +100% EXTRA damage per absorb, while Sherro's Torrent Slam adds +30% Might & +15% Amp and Erlath's Bubbles grants +10 EP per puddle."
    ],
    slots: [
      {
        slot: "10A Lead (Pinball)",
        species: "Rookey",
        label: "Rookey (10A)",
        item: "Riftbreaker Goggles +15",
        skills: "Bouncy Sling (55M, +15% BREAK dmg taken, ally ricochet), Heavy Slam (196M Ult)",
        role: "Bounces off allied Hummins & clones around a single boss (experimental)."
      },
      {
        slot: "10A Swarm / 10B",
        species: "Tuckin",
        label: "Tuckin (10A) / Panpanta (10B)",
        item: "Spirited Feather +15",
        skills: "Draw Nourishment (+20% BRK Eff) / Water Cannonade (puddle + 5 Water Debuff)",
        role: "10A: spawns HP-bar Hummin bumpers. 10B: floods arena with puddles."
      },
      {
        slot: "10A Clone / 10B",
        species: "Inferlupa",
        label: "Inferlupa (10A) / Sherro (10B)",
        item: "Gargantuan Horn +15 (10A) / Pearl of the Sea +15 (10B)",
        skills: "Unbroken Flameruff Spirit (5x/7x bounce, +30% BRK) / Torrent Slam (+30%M, +15% Amp)",
        role: "10A: 7x spirit ricochets + 3 clones. 10B: turns puddles into -20% RES amps."
      },
      {
        slot: "10A+10B Flex",
        species: "Irisalis",
        label: "Irisalis (10A) / Cornet (10B)",
        item: "Explosive Gloves +15 (10A) / Spirited Feather +15 (10B)",
        skills: "2 coexisting clones (10A) / Leaf Tornado (+100% DMG per puddle absorbed, 10B)",
        role: "10A: adds 2 static clone bumpers. 10B: detonates every puddle inside a vortex."
      }
    ],
    flow: [
      { step: "1. Flood Arena", color: "#db2777", title: "10A Bodies / 10B Puddles", detail: "10A: spawn Hummins + Iris/Wolf clones. 10B: Panpanta + Sherro spam puddles." },
      { step: "2. Debuff Field", color: "#9333ea", title: "Mark / Pearl (-20% RES)", detail: "10A: Inferlupa 7x bounce (+30% BRK). 10B: Pearl shreds -20% Water RES." },
      { step: "3. Chaos Trigger", color: "#0284c7", title: "Sling / Leaf Tornado", detail: "10A: Rookey ricochets off bodies. 10B: Tornado eats puddles (+100% DMG)." },
      { step: "4. Laugh & Repeat", color: "#16a34a", title: "Roar / Bubble Refill", detail: "10A: Breaking Roar resets Hummins. 10B: Erlath Bubbles refunds +10 EP/puddle." }
    ],
    steps: [
      "For 10A (Pinball): stack Tuckin's Hummins, Irisalis's 2 clones, and Inferlupa's Full Energy wolf clones right around the boss. Fire Unbroken Flameruff Spirit (7 bounces, +30% BREAK Eff) then launch Rookey's Bouncy Sling to test multi-body ricochets.",
      "For 10B (Puddle Vortex): drop puddles everywhere with Panpanta (Water Cannonade) and Sherro (Hydro Roll / Torrent Slam), then drop Tromber/Cornet's Leaf Tornado straight onto the puddle pile for +100% bonus damage per puddle absorbed.",
      "Check whether Rookey's Bouncy Sling actually rebounds back onto a single boss off clones/Hummins and watch for any undocumented bounce cap (this is directly on your Lab's To-Test Checklist!)."
    ],
    trap: "Experimental, unconfirmed in game! We do not yet have verified live caps for Rookey's ally-ricochet count, whether Irisalis clones/Hummins count as valid bounce targets, or whether allied units take friendly-fire hits. Test on non-lethal overworld targets first."
  }
];

function renderFlowSvg(flow, accent) {
  const width = 720;
  const height = 96;
  const boxW = 160;
  const boxH = 78;
  const gap = 26;
  const startX = 1;
  const y = 9;

  let parts = [
    `<svg class="flow-svg" viewBox="0 0 ${width} ${height}" width="100%" height="${height}" xmlns="http://www.w3.org/2000/svg">`
  ];

  flow.forEach((n, idx) => {
    const x = startX + idx * (boxW + gap);
    parts.push(
      `<rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="8" fill="#131926" stroke="${n.color}" stroke-width="1.8"/>`,
      `<rect x="${x}" y="${y}" width="${boxW}" height="17" rx="6" fill="${n.color}"/>`,
      `<rect x="${x}" y="${y + 10}" width="${boxW}" height="7" fill="${n.color}"/>`,
      `<text x="${x + 8}" y="${y + 12.5}" font-family="Segoe UI, Arial, sans-serif" font-size="8.6" font-weight="700" fill="#ffffff">${esc(n.step)}</text>`,
      `<text x="${x + 8}" y="${y + 30.5}" font-family="Segoe UI, Arial, sans-serif" font-size="8.7" font-weight="700" fill="#f8fafc">${esc(n.title)}</text>`
    );
    // Word-wrap detail cleanly into up to 3 lines of ~31 chars with zero ellipsis clipping
    const words = n.detail.split(/\s+/);
    const lines = [];
    let cur = "";
    for (const w of words) {
      if (!cur) cur = w;
      else if ((cur + " " + w).length <= 32) cur += " " + w;
      else {
        lines.push(cur);
        cur = w;
      }
    }
    if (cur) lines.push(cur);
    lines.slice(0, 3).forEach((ln, li) => {
      parts.push(
        `<text x="${x + 8}" y="${y + 44 + li * 11}" font-family="Segoe UI, Arial, sans-serif" font-size="7.6" fill="#cbd5e1">${esc(ln)}</text>`
      );
    });
    if (idx < flow.length - 1) {
      const ax1 = x + boxW + 2;
      const ax2 = x + boxW + gap - 4;
      const ay = y + boxH / 2;
      parts.push(
        `<line x1="${ax1}" y1="${ay}" x2="${ax2}" y2="${ay}" stroke="${accent}" stroke-width="2"/>`,
        `<polygon points="${ax2 - 1},${ay - 4.5} ${ax2 + 4},${ay} ${ax2 - 1},${ay + 4.5}" fill="${accent}"/>`
      );
    }
  });
  parts.push("</svg>");
  return parts.join("");
}

function renderSummaryRows() {
  return BUILDS.map((b) => {
    const ownedCount = b.slots.filter((s) => findOwned(s.species).tier !== "missing").length;
    const carry = b.slots[0];
    return `
      <tr>
        <td class="fw-700 acc-${b.num}">#${b.num}</td>
        <td><strong>${esc(b.title)}</strong><div class="sub">${esc(b.archetype)}</div></td>
        <td>${esc(carry.label)}</td>
        <td>${b.modes.map((m) => `<span class="pill">${esc(m)}</span>`).join(" ")}</td>
        <td class="tc fw-700 ${ownedCount === 4 ? "c-ok" : "c-warn"}">${ownedCount}/4</td>
      </tr>`;
  }).join("");
}

function renderBuildPage(b) {
  const ownedCount = b.slots.filter((s) => findOwned(s.species).tier !== "missing").length;
  const rowsHtml = b.slots
    .map((s) => {
      const info = findOwned(s.species);
      const badgeCls =
        info.tier === "detailed"
          ? "st-owned"
          : info.tier === "storage"
          ? "st-storage"
          : "st-missing";
      return `
        <tr>
          <td>
            <div class="slot-lbl">${esc(s.slot)}</div>
            <div class="unit-name">${esc(s.label)}</div>
            <span class="status ${badgeCls}">${esc(info.status)}</span>
          </td>
          <td>
            <div class="stat-top">${esc(info.line)}</div>
            <div class="stat-sub">${esc(info.statsLine)}</div>
            ${info.trait ? `<div class="stat-trait">Trait: ${esc(info.trait)}</div>` : ""}
          </td>
          <td class="cell-item">${esc(s.item)}</td>
          <td class="cell-skill">
            <div>${esc(s.skills)}</div>
            <div class="role-note">${esc(s.role)}</div>
          </td>
        </tr>`;
    })
    .join("");

  const whyHtml = b.why.map((w) => `<li>${esc(w)}</li>`).join("");
  const stepsHtml = b.steps.map((s) => `<li>${esc(s)}</li>`).join("");

  return `
    <section class="page build-page">
      <div class="build-header acc-b-${b.num}">
        <div>
          <div class="eyebrow acc-${b.num}">BUILD #${b.num} &bull; ${esc(b.archetype)}</div>
          <h2>${esc(b.title)}</h2>
        </div>
        <div class="header-right">
          <div class="mode-row">${b.modes.map((m) => `<span class="pill">${esc(m)}</span>`).join("")}</div>
          <div class="ready-badge ${ownedCount === 4 ? "c-ok" : "c-warn"}">Box Ready: ${ownedCount}/4</div>
        </div>
      </div>

      <div class="why-box">
        <div class="section-tag">WHY IT IS BUSTED</div>
        <ul>${whyHtml}</ul>
      </div>

      <div class="section-block">
        <div class="section-tag">RECREATION SCHEMA (LIVE STATS FROM VILEFOX-ROSTER.JSON)</div>
        <table class="schema-table">
          <thead>
            <tr>
              <th class="w-18">Slot / Unit</th>
              <th class="w-27">Vilefox Synced Stats</th>
              <th class="w-21">Held Item (+15)</th>
              <th class="w-34">Required Skills &amp; Role</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>

      <div class="section-block">
        <div class="section-tag">VISUAL BATTLE-FLOW SCHEMA</div>
        <div class="flow-wrap">${renderFlowSvg(b.flow, b.accent)}</div>
      </div>

      <div class="section-block">
        <div class="section-tag">STEP-BY-STEP BATTLE FLOW</div>
        <ol class="steps-list">${stepsHtml}</ol>
      </div>

      <div class="trap-box">
        <div class="trap-title">TRAP / FAIL-SAFE CHECK</div>
        <p>${esc(b.trap)}</p>
      </div>

      <div class="page-footer">
        <span>Aniimo: 10 Busted Builds &amp; Battle-Flow Schemas &bull; Vilefox Edition</span>
        <span>Page ${b.num + 1} of ${BUILDS.length + 1} &bull; Formulas marked unconfirmed in game</span>
      </div>
    </section>`;
}

const accentCss = BUILDS.map(
  (b) => `.acc-${b.num} { color: ${b.accent}; }\n  .acc-b-${b.num} { border-left: 5px solid ${b.accent}; }`
).join("\n  ");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Aniimo: 10 Busted Builds &amp; Battle-Flow Schemas</title>
<style>
  @page { size: Letter; margin: 0.36in; }
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: #0b0f19;
    color: #e2e8f0;
    font-family: "Segoe UI", Arial, sans-serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page {
    width: 100%;
    height: 10.22in;
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 10px;
    break-after: page;
    page-break-after: always;
    overflow: hidden;
  }
  .page:last-child { break-after: auto; page-break-after: auto; }

  /* Cover */
  .cover-banner {
    background: linear-gradient(135deg, #172033 0%, #0f172a 65%, #1e1b4b 100%);
    border: 1px solid #334155;
    border-top: 4px solid #38bdf8;
    border-radius: 12px;
    padding: 20px 22px;
  }
  .cover-banner .eyebrow {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: #38bdf8;
    text-transform: uppercase;
    margin-bottom: 6px;
  }
  .cover-banner h1 {
    font-size: 27px;
    line-height: 1.15;
    margin: 0 0 6px;
    color: #f8fafc;
  }
  .cover-banner p {
    margin: 0;
    font-size: 11px;
    color: #94a3b8;
    line-height: 1.45;
  }
  .kpi-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
  }
  .kpi-card {
    background: #131926;
    border: 1px solid #263147;
    border-radius: 8px;
    padding: 10px 12px;
  }
  .kpi-val { font-size: 18px; font-weight: 800; color: #f8fafc; }
  .kpi-lbl { font-size: 9px; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.06em; margin-top: 2px; }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 9.2px;
  }
  th {
    background: #1e293b;
    color: #93c5fd;
    font-size: 8.3px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    text-align: left;
    padding: 6px 7px;
    border-bottom: 1px solid #334155;
  }
  td {
    padding: 6px 7px;
    border-bottom: 1px solid #1e293b;
    vertical-align: top;
    line-height: 1.32;
  }
  .index-table td { padding: 8px 7px; font-size: 9.5px; }
  .index-table .sub { font-size: 8px; color: #94a3b8; margin-top: 1px; }

  .legend-box {
    background: #111827;
    border: 1px solid #263147;
    border-radius: 8px;
    padding: 10px 12px;
    font-size: 9.1px;
    color: #cbd5e1;
    line-height: 1.42;
  }
  .legend-box strong { color: #f8fafc; }

  /* Build Pages */
  .build-header {
    background: #131926;
    border: 1px solid #263147;
    border-radius: 10px;
    padding: 11px 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }
  .build-header .eyebrow {
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-bottom: 2px;
  }
  .build-header h2 {
    margin: 0;
    font-size: 18px;
    color: #f8fafc;
    line-height: 1.15;
  }
  .header-right { text-align: right; flex-shrink: 0; }
  .mode-row { display: flex; gap: 4px; justify-content: flex-end; flex-wrap: wrap; margin-bottom: 4px; }
  .pill {
    display: inline-block;
    font-size: 7.7px;
    font-weight: 700;
    padding: 2px 6px;
    border-radius: 99px;
    background: #1e293b;
    color: #cbd5e1;
    border: 1px solid #334155;
  }
  .ready-badge { font-size: 9.5px; font-weight: 700; }

  .section-tag {
    font-size: 8.3px;
    font-weight: 800;
    letter-spacing: 0.1em;
    color: #94a3b8;
    text-transform: uppercase;
    margin-bottom: 5px;
  }
  .why-box {
    background: #111827;
    border: 1px solid #263147;
    border-radius: 8px;
    padding: 9px 12px;
  }
  .why-box ul { margin: 0; padding-left: 16px; font-size: 9.3px; line-height: 1.42; color: #e2e8f0; }
  .why-box li { margin-bottom: 4px; }
  .why-box li:last-child { margin-bottom: 0; }

  .schema-table {
    background: #0f172a;
    border: 1px solid #263147;
    border-radius: 8px;
    overflow: hidden;
  }
  .slot-lbl { font-size: 7.6px; text-transform: uppercase; color: #94a3b8; font-weight: 700; }
  .unit-name { font-size: 10.6px; font-weight: 700; color: #f8fafc; margin: 1px 0 3px; }
  .status {
    display: inline-block;
    font-size: 7.2px;
    font-weight: 800;
    padding: 1.5px 5px;
    border-radius: 4px;
    letter-spacing: 0.04em;
  }
  .st-owned { background: rgba(34, 197, 94, 0.16); color: #4ade80; border: 1px solid rgba(74, 222, 128, 0.35); }
  .st-storage { background: rgba(56, 189, 248, 0.16); color: #7dd3fc; border: 1px solid rgba(125, 211, 252, 0.35); }
  .st-missing { background: rgba(251, 191, 36, 0.16); color: #fcd34d; border: 1px solid rgba(252, 211, 77, 0.35); }
  .stat-top { font-size: 8.8px; font-weight: 700; color: #f8fafc; }
  .stat-sub { font-size: 8px; color: #cbd5e1; margin-top: 2px; }
  .stat-trait { font-size: 7.8px; color: #93c5fd; margin-top: 2px; }
  .cell-item { font-size: 8.7px; color: #fde68a; font-weight: 600; }
  .cell-skill { font-size: 8.4px; color: #e2e8f0; }
  .role-note { font-size: 7.8px; color: #94a3b8; margin-top: 3px; }

  .flow-wrap {
    background: #0f172a;
    border: 1px solid #263147;
    border-radius: 8px;
    padding: 8px 10px;
  }
  .flow-svg { display: block; }
  .fw-700 { font-weight: 700; }
  .tc { text-align: center; }
  .c-ok { color: #4ade80; }
  .c-warn { color: #fbbf24; }
  .w-6 { width: 6%; }
  .w-10 { width: 10%; }
  .w-18 { width: 18%; }
  .w-20 { width: 20%; }
  .w-21 { width: 21%; }
  .w-23 { width: 23%; }
  .w-27 { width: 27%; }
  .w-34 { width: 34%; }
  .w-41 { width: 41%; }
  ${accentCss}

  .steps-list {
    margin: 0;
    padding: 9px 12px 9px 28px;
    background: #111827;
    border: 1px solid #263147;
    border-radius: 8px;
    font-size: 9.2px;
    line-height: 1.44;
    color: #e2e8f0;
  }
  .steps-list li { margin-bottom: 4px; }
  .steps-list li:last-child { margin-bottom: 0; }

  .trap-box {
    background: rgba(153, 27, 27, 0.18);
    border: 1px solid rgba(248, 113, 113, 0.45);
    border-left: 4px solid #f87171;
    border-radius: 8px;
    padding: 8px 12px;
  }
  .trap-title { font-size: 8.2px; font-weight: 800; letter-spacing: 0.08em; color: #fca5a5; margin-bottom: 3px; }
  .trap-box p { margin: 0; font-size: 8.7px; line-height: 1.4; color: #fecaca; }

  .page-footer {
    margin-top: auto;
    padding-top: 5px;
    border-top: 1px solid #1e293b;
    display: flex;
    justify-content: space-between;
    font-size: 7.8px;
    color: #64748b;
  }
</style>
</head>
<body>
  <section class="page cover-page">
    <div class="cover-banner">
      <div class="eyebrow">Vilefox Theorycraft Field Manual &bull; Synced Dec 23, 2026</div>
      <h1>Aniimo: 10 Busted Builds &amp; Battle-Flow Schemas</h1>
      <p>Recreation schemas, visual 4-step combat flowcharts, and execution notes mined from 460 Aniimo Companion skills, 31 held items, and your live synced box (vilefox-roster.json). Includes Overworld, Raid, Egg Heist S2, and Experimental Meme comps.</p>
    </div>

    <div class="kpi-row">
      <div class="kpi-card">
        <div class="kpi-val">${detailedPets.length}</div>
        <div class="kpi-lbl">FunPlus Detailed Pets</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val">${storagePets.length}</div>
        <div class="kpi-lbl">GEP Storage Pets</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val">${esc((roster.profile && roster.profile.rainbowCount) || 38)}</div>
        <div class="kpi-lbl">Prismanas Logged</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-val">${esc((roster.profile && roster.profile.eggHeist && roster.profile.eggHeist.evacuateCount) || 493)}</div>
        <div class="kpi-lbl">EH Evacs (${roster.profile && roster.profile.eggHeist && roster.profile.eggHeist.successRate ? (Number(roster.profile.eggHeist.successRate) * 100).toFixed(1) + "%" : "85.1%"})</div>
      </div>
    </div>

    <div class="section-block">
      <div class="section-tag">10-BUILD QUICK INDEX MATRIX</div>
      <table class="schema-table index-table">
        <thead>
          <tr>
            <th class="w-6">#</th>
            <th class="w-41">Build &amp; Archetype</th>
            <th class="w-20">Lead Carry</th>
            <th class="w-23">Best Modes</th>
            <th class="w-10 tc">Owned</th>
          </tr>
        </thead>
        <tbody>${renderSummaryRows()}</tbody>
      </table>
    </div>

    <div class="legend-box">
      <strong>Status Legend &amp; Core Guardrails:</strong><br/>
      <span class="status st-owned">OWNED</span> Detailed FunPlus pet synced with exact live in-game stats (<code>acquired_property</code>: HP/ATK/P.DEF/REGEN/M.DEF/BREAK + Potentials).<br/>
      <span class="status st-storage">IN STORAGE</span> Verified in your 252-pet Overwolf GEP storage dump (re-sync FunPlus pets tab to inspect exact stats).<br/>
      <strong>Global Caps &amp; Disclosures:</strong> Crit DMG is hard-capped at <strong>300% (3.0x)</strong>. Additive Amp saturates quickly; spread multipliers into Break (2.5x), Final DMG, Elemental Boost, Crit, and Trait buckets. Egg Heist normalizes to Lv.60 (flat item stats disabled; never equip Supreme Elixir). Damage comparisons and role-scaling math from <code>calc.js</code> are marked <strong>(unconfirmed in game)</strong>.
    </div>

    <div class="legend-box">
      <strong>Quick Re-Sync Command:</strong> Run <code>python sync-companion.py</code> followed by <code>node build-portable.js</code> and <code>node build-busted-pdf.js</code> anytime you level, train, or catch new Aniimo in Aniimo Companion.
    </div>

    <div class="page-footer">
      <span>Aniimo Mechanics Lab &bull; Generated by build-busted-pdf.js</span>
      <span>Page 1 of ${BUILDS.length + 1}</span>
    </div>
  </section>

  ${BUILDS.map(renderBuildPage).join("\n")}
</body>
</html>`;

if (html.includes("\u2014")) {
  throw new Error("Aborting: found forbidden em dash in generated HTML!");
}

fs.mkdirSync(SCRATCH_DIR, { recursive: true });
fs.writeFileSync(HTML_OUT, html, "utf8");
console.log(
  `Wrote ${HTML_OUT} (${(Buffer.byteLength(html, "utf8") / 1024).toFixed(1)} KB, ${BUILDS.length + 1} pages)`
);
