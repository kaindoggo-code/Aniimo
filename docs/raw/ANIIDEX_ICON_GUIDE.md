# Aniimo Visual Portrait & Aniidex Icon Guide

Source: [https://aniidex.com/aniimo/](https://aniidex.com/aniimo/) (139 hexagonal in-game `UI_PetHead_*.webp` portrait entries) cross-referenced with [https://aniimotools.dev/creatures/](https://aniimotools.dev/creatures/) element & form tables (updated 2026-12-20 with Storage 1–5 + Held Item Bag verification).

Use this file to identify Aniimo in collection/box screenshots by portrait silhouette, `UI_PetHead` family ID (`10<family><variant>`), Role, Stage, and Element badges without re-scraping the web.

---

## 1. Visually Verified Box Portrait Traits (Quick-ID)

These descriptions come directly from inspecting `aniidex.com/aniimo/` portrait screenshots alongside the user's box screenshot:

| Species | Form / Variant | Elements Seen | Role | Icon ID | Visual Portrait Traits |
| --- | --- | --- | --- | --- | --- |
| **Helion (`Leonidis`)** | Basic (`Lumin`, `CP 3933`) | Light (`L3`) | DPS | `UI_PetHead_10361` | Fluffy yellow-gold lion cub with tuft on head (`Soleon` `#10363` is the dark-maned adult lion); renamed **`Leonidis`** (`858 ATK [20] / 392 REGEN [20] / 17,117 HP [17]`) |
| **Irisalis** | Prismana (`S1`) | Grass | DPS | `UI_PetHead_10213` | Pink-haired flower fairy (`Legendary`) |
| **Hypnyto** | Prismana (`S1`) | Wind + Light | DPS | `UI_PetHead_10574` | White/lavender cat with 4-point forehead star (`eepyKITTEH`, S1 badge) |
| **Glynsera** | Basic / Nighttime (`#044`) | Ice / Ice+Dark | DPS | `UI_PetHead_10133` | Cyan/blue wolf holding an ice blade in its mouth |
| **Blazen** | Basic / Sparkling (`#046`) | Lightning / Lightning+Dark | BREAK | `UI_PetHead_10222` | Brown/dark wolf face with spiky yellow-gold mane (Prismana/Sparkling also shows cyan-yellow electric spikes) |
| **Glameep** | Prismana (`#092`) | Grass + Dark | Heal | `UI_PetHead_10583` | Long-eared sheep/deer wearing a yellow-white flower crown |
| **Somniwing** | Prismana (`#030`) | Wind + Grass | REGEN | `UI_PetHead_10233` | Bright green hair, forehead gem, white fluffy collar (`Legendary`) |
| **Gracewing** | Basic / Flowerfield (`#029`) | Wind (+ Grass) | Heal | `UI_PetHead_10232` | White feathered bird/griffin with pastel accents |
| **Besauce** | Basic (`#082`) | Lightning | REGEN | `UI_PetHead_10122` | Black robot helmet with small red horns & orange/yellow striped collar |
| **Jartillary** | Basic (`#120`) | Earth (+ Dark) | DPS | `UI_PetHead_10664` | Dark brown & gold armored jar with gold ring/lid & glowing red eyes *(distinct from `#076 Bailite`, which is a light-tan stone castle tower with tiny arms)* |
| **Bailite** | Basic (`#076`) | Earth | Support | `UI_PetHead_10433` | Light-tan stone castle turret with glowing eyes and small raised arms |
| **Fulmintis** | Basic (`S1`) | Lightning | DPS | `UI_PetHead_10033` | White/gold sleek armored mecha-griffin with V-crest & amber eyes |
| **Jeburst** | Basic (`#110`) | Water | BREAK | `UI_PetHead_10693` | Pale blue lizard/dragon with two orange-tipped horns & sharp white teeth |
| **Eklue** | Basic / Prismana / Coraldune (`#032`) | Wind + Dark (`Prismana`) / Wind + Water (`Sailor`) | Support | `UI_PetHead_10443` | Hooded cat/lynx peeking out of a wide scarf (`Prismana` blue/gold hood `2533`; `Coraldune/Bay` wears a white **sailor captain cap** `1498`, matching baby `Eko` `1200`) |
| **Ekrim** | Prismana (`#111`) | Dark + Fire | BREAK | `UI_PetHead_10444` | White-browed dark masked wolf-lynx with glowing amber eyes & blazing orange flame ruff (`3264`, distinct from mono-Fire `Prismana Scorchhowl` `4019`) |
| **Ignitis** | Basic / Highland (`#041`) | Dark + Fire / Dark + Grass | DPS | `UI_PetHead_10032` | Sleek spiky-crested dark/purple (`Basic`) or crimson-and-black sickle-horned (`Highland` `1978`) assassin fox-bird |
| **Mesmerowl** | Basic (`#086`) | Wind | REGEN | `UI_PetHead_10573` | Pale blue & white fluffy horned owl with large round eyes |
| **Panpanta** | Basic (`#052`) | Water | BREAK | `UI_PetHead_10174` | Puffy smiling pale-blue & white bear/panda |
| **Dewple** | Basic (`#088`) | Water (+ Ice/Dark) | Support | `UI_PetHead_10653` | Translucent blue water-droplet with small gold crown/gem inside |
| **Luminelle** | Basic / Prismana (`#079`) | Lightning / Lightning + Light (`Prismana`) | Support | `UI_PetHead_10143` | Glowing jellyfish/mushroom-cap fairy (`Basic` golden-yellow `1578`; `Prismana` glowing violet-magenta cap with star sigil `1630`) |
| **Gachapus** | Basic (`#094`) | Water | DPS | `UI_PetHead_10623` | Reddish-pink octopus under a rainbow gacha-capsule dome |
| **Crocobask** | Basic (`#101`) | Grass + Water | Support | `UI_PetHead_10603` | Moss-green crocodile head |
| **Tressix / Stashix** | Basic (`#124` / `#125`) | Earth (+ Dark / Fire) | BREAK | `UI_PetHead_10681` / `10683` | Mimic chest crab (`Tressix` `1177` = brown wooden treasure-chest lid w/ eyes underneath; `Stashix` `1894` = rocky stone boulder chest w/ gold coin emblem) |
| **Minespine / Magmarex** | Basic (`#074` / `#072`) | Earth (+ Fire) | BREAK | `UI_PetHead_10285` / `10283` | Armored spiky drake (`Minespine` = gold/tan; `Magmarex` = dark volcanic) |
| **Hoptail** | Sparkling Alpha (`S1`, `CP 1894`) | Wind + Lightning (`Wind L3 / Lightning L2`) | DPS | `UI_PetHead_10223` | Pale blue rabbit/hare with yellow spark ears & cheek tufts (`1894`, Lv.65 `Perfect` `ESTJ`) |
| **Turbo** | Basic / Prismana (`#018`) | Wind / Wind + Dark (`Prismana` `2005`) | Support | `UI_PetHead_10262` | `Basic`: cream wool sleepy sheep w/ gold-brown horns; `Prismana` (`2005`): glowing blue-violet swirl cloud sheep (`Wind + Dark`) |
| **Stellarys** | Basic / Prismana (`#006`) | Dark / Dark+Ice | DPS | `UI_PetHead_10012` | Black cat-like face with yellow glowing eyes wearing a wide-brimmed pointed witch hat |
| **Scorchhowl (`Asmodeus`)** | Basic / Prismana + Sparkling (`#003`) | Fire (`L4`) | DPS | `UI_PetHead_10053` | `Basic` (`1509`): charcoal-black wolf w/ white chest X & orange shoulder flames; `Prismana + Sparkling` (`4019`, **`Asmodeus`** 3-Crown `902 ATK / 494 P.DEF / 395 REGEN / 16,756 HP [19]`): white/brown wolf w/ twin crossing orange flame streams (`Ferocious Fang +15` `Scorchhowl` Pact) |
| **Inferlupa** | Prismana + Sparkling (`#004`) | Dark + Fire (`Dark L4 / Fire L3`) | BREAK | `UI_PetHead_10055` | Sleek charcoal-black wolf profile facing left with glowing red-orange muzzle & cheeks (`1099`, directly labeled on `Inferlupa ♂` stat card) |
| **Malevsera** | Prismana (`#113`, S2 Tier 12) | Ice + Light | BREAK | `UI_PetHead_10423` | Serene closed-eye angelic cherub face shrouded in a pastel iridescent halo/dome glow (`2468`, also `2P Neon.xxx` `14,090` DPS / `963k` Break in raid scoreboard) |
| **Frostwingel** | Prismana (`S2` Handbook Lv.20) | Ice + Light | DPS | `UI_PetHead_10424` | Sleek winged ice-angel/dragon head split between contrasting bright-white and dark-blue halves w/ cyan crystal plumes (`2814`, also `4P Kaoruuu` & `Ferocious Fang +15` Pact) |
| **Sparkelf** | Prismana (`S1`, `CP 2776`) | Fire (`L4`) | Support | `UI_PetHead_69993` | Round glowing orange-pink fireball spirit with cute `:)` smile (`2776`, Lv.66 `Perfect` `ISTJ`, Double-Crown `14,891 HP [20]` & `674 ATK [20]`) |
| **Pouchwisp** | Prismana (`#090`) | Dark | REGEN | `UI_PetHead_10633` | Giant beaming pink-cream springy coin-pouch monarch wearing an ornate golden crown & starry eyes (`2278`) |
| **Hexxin** | Prismana (`#021`) | Dark + Grass | REGEN | `UI_PetHead_10203` | Sleepy pale goth doll sprite under a drooping green-and-violet leaf/petal hood (`2274` / `1495`, evolves from flat-capped white `Hummin` `1171`) |
| **Scrubbit** | Prismana (`#099`, S2 Carnival) | Water + Light | BREAK | `UI_PetHead_10543` | Smiling golden-haired amphibian/boy face with bright amber eyes & red collar (`1630`) |
| **Squashel** | Prismana (`#048`, S2 Sunset Shoals) | Fire | BREAK | `UI_PetHead_10512` | Grey-brown squirrel with fierce orange eyes & blazing fiery tail (`1641`) |
| **Infergon / Helgon** | Basic / Prismana (`#067` / `#066`) | Fire / Fire + Dark (`Prismana`) | DPS / BREAK | `UI_PetHead_10025` / `10023` | Horned armored dragon head (`Basic` `1480` = black steel horns; `Prismana` `1697` = white/silver armor w/ crimson horns) |
| **Jeburst** | Prismana (`#110`) | Water + Dark | BREAK | `UI_PetHead_10693` | Violet-and-cyan horned lizard with sharp white grin (`1471`, vs pale-blue orange-horned `Basic` `2078`) |
| **Royalby** | Prismana (`#104`) | Wind + Light | REGEN | `UI_PetHead_10614` | Regal white-and-violet crowned bee-queen sprite (`1171` in Storage 5) |
| **Wavwal** | Basic (`#115`, S2) | Ice | REGEN | `UI_PetHead_10463` | Chubby pink walrus/seal with a tiny woven shell basket hat perched on top (`1467` / `1182`) |
| **Leafy** | Basic (`#016`) | Grass + Water | REGEN | `UI_PetHead_10045` | Teal/cyan long-necked creature wearing a wide turquoise leaf/blossom hat |
| **Sherro** | Basic / Prismana / Thunderstorm (`#055`) | Water (+ Light / Lightning) | DPS | `UI_PetHead_10194` | Frilly-gilled axolotl (`Basic` pink/red; `Prismana` white/gold `2885`) or spiky electric/crystal-browed form (`Thunderstorm` blue/yellow `2586`) |
| **Tuckin** | Basic (`#022`) | Earth + Grass | BREAK | `UI_PetHead_10207` | Brown spotted mushroom/acorn-capped stump creature with leafy sprout on top |
| **Jaguaraun** | Basic / Sparkling (`S1`) | Lightning (`L3`) | BREAK | `UI_PetHead_10713` | Fierce dark-charcoal/black panther head with glowing lavender eyes (`1655`, `1527` Sparkling `Perfect` `ENTJ`, `1462`, `1390`) |
| **Waleetle** | Snowfield Umbral + Sparkling (`#057`) | Earth + Ice (`Earth L3 / Ice L2`) | DPS | `UI_PetHead_10453` | Cyan-blue ice-armored rhino beetle with white snow crest (`1607`, Lv.60 `Perfect` `ESTP`, Snowfield + Sparkling + Umbral) |
| **Grizbo** | Sparkling Alpha (`#069`) | Earth (`L3`) | DPS | `UI_PetHead_10503` | Sleepy cream-and-tan plush bear face with droopy half-closed eyes (`1744`, Lv.65 `Perfect` `ESFP`) |

---

## 1B. Held Item Bag Visual & Pact Badge Decoder (`+15` Inventory)

In the Held Item inventory grid, each Legendary `+15` card displays two portrait badges:

- **Bottom-left purple pill (`[Portrait] ∞`)** = **Bonded Family Pact** (shows the base/family icon that activates the `+15` Pact).
- **Top-right circle** = **Currently Equipped Aniimo** from your box.

| Held Item | Visual Art in Bag | Verified Box Pact / Equipped Pairing Seen |
| --- | --- | --- |
| **Gargantuan Horn** | Curved glowing cyan-blue beast horn w/ silver ring | Bonded to `Bolty / Blazen` family, equipped on `3856` **Prismana Sparkling Blazen** |
| **Ferocious Fang** | Purple crystal fang pendant on gold cord + small heart charm | `4× +15` copies: (1) `Wisptis/Fulmintis` Pact (previously on `eepyKITTEH`, freeing `eepyKITTEH` for bonded `Explosive Gloves +15`), (2) `Scorchhowl` Pact on `4019` **`Asmodeus`** (`Prismana Scorchhowl`), (3) `Helion` Pact on `3933` **`Leonidis`** (`Helion`), (4) `Frostwingel` Pact on `2814` **Prismana Frostwingel** |
| **Giant Tortoise Shell** | Deep purple hexagonal tortoise carapace | `+15` unbonded copy in Row 1 Col 7 |
| **Spirited Feather** | Glowing blue-white wing feather | `+15` bonded & equipped on `3046` **Prismana Somniwing** (plus `+3` Rare copy on `Leafy`) |
| **Capacitous Battery** | Silver-and-magenta glowing energy cell cylinder | `+15` bonded to `Dazmand / Pomawk` family |
| **Explosive Gloves** | White-and-purple futuristic armored gauntlet | `+15` bonded to `Hypnowl / Hypnyto` family & equipped on `3735` **`eepyKITTEH ♂`** (`+20%` Amp, `7.5%` / `10 EP` at `+10`, `10%` `0-EP` cast at `+15`) |
| **Avenging Gear** | Brass-and-iron mechanical clockwork cog shield | `+15` equipped on `2808` **Besauce** (`+20%` BREAK, `+30%` Counter Mark, `+10: BREAK +2`, `+15: 50% +10 EP`) |
| **Echoing Grimoire** | Open spellbook erupting with purple-pink galaxy stars | `+15` copy + two `+0` copies (`+5% × 5` same-skill, `+10: +15% Amp` at 3 casts, `+15: +30% Crit Rate` at max stacks) |
| **Fission Needles** | Cluster of silver metallic crystal needles | `+15` bonded to `Glynsera` family + `+9` copy |
| **Auspicious Bell** | Golden lucky-cat (`maneki-neko`) charm pouch | `+15` currently bonded & equipped on `3379` **Prismana Ekrim** (previously worn by `Prismana Eklue`) |
| **Miraculous Fleece / Scarf** | Soft pink-and-gold knit scarf w/ puff charm | `+15` bonded to `Glacy` family, equipped on `2885` **Prismana Sherro** |
| **Lightning Needle** | Glowing purple lightning-crystal shard | `+15` unbonded copy (`+20%` HP, `2%` Max HP Lightning aura `3m`, `+10: HP +2`, `+15: 10% DR 5s + 10m taunt` on cast) |
| **Heritage Amulet** | Teal-and-silver wave-crescent pendant | `+15` equipped on `3052` **Prismana Glameep** (`+20%` HP, `4% → 6%` Max HP `5s` shield after `10` hits, `+15: 100%` unbroken shield → team heal) |
| **Floral Rainbow Feather** | Iridescent pastel blossom-winged crest | `+15` bonded & equipped on `3732` **Prismana Irisalis** |
| **Breathbinder Sash** | Deep blue starry ribbon sash w/ crescent moon buckle | `+15` equipped on `3264` **Prismana Ekrim** |
| **Riftbreaker Goggles** | Purple-lensed crystal-winged aviator goggles | `+15` equipped on `2996` **Prismana Stellarys** (`+20%` BREAK, `25%` BREAK restore/bonus on Crit, `+10: +20% Crit Rate` on `[BREAK]`) |
| **Vanguard's Whistle *(Alpha Stashix drop)*** | White-and-iridescent cylinder whistle w/ rainbow tassel | Farms at **Alpha Stashix** (*Sunset Shoals Coast*, `Trailblazer III` 30/Claim pool; `+10%` Base Amp, `+25% → +30%` Final DMG + auto-crit `>90% HP` at `+15`) |
| **Ring of Tidal Surge *(S2 Alpha Stashix drop)*** | Pearlescent white-and-blue seashell band ring | Farms alongside `Vanguard's Whistle` at **Alpha Stashix** (*Sunset Shoals*; Support/REGEN wearer `+10% ATK`, `+10: +2` all 6 Potentials, `+15: +2 ATK & BREAK Potential` to active Aniimo) |

---

## 2. Full Aniidex Directory (All 139 Entries & Icon IDs)

| # / Tag | Name | Role | Stage | Icon Filename | Aniidex URL |
| --- | --- | --- | --- | --- | --- |
| `#001` | Emberpup | DPS | Lumin Stage | `UI_PetHead_10051.webp` | <https://aniidex.com/aniimo/emberpup/> |
| `#002` | Flameruff | DPS | Gamma Stage | `UI_PetHead_10052.webp` | <https://aniidex.com/aniimo/flameruff/> |
| `#003` | Scorchhowl | DPS | Nova Stage | `UI_PetHead_10053.webp` | <https://aniidex.com/aniimo/scorchhowl/> |
| `#004` | Inferlupa | BREAK | Nova Stage | `UI_PetHead_10055.webp` | <https://aniidex.com/aniimo/inferlupa/> |
| `#005` | Celestis | DPS | Lumin Stage | `UI_PetHead_10011.webp` | <https://aniidex.com/aniimo/celestis/> |
| `#006` | Stellarys | DPS | Nova Stage | `UI_PetHead_10012.webp` | <https://aniidex.com/aniimo/stellarys/> |
| `#007` | Chirpi | Support | Lumin Stage | `UI_PetHead_10181.webp` | <https://aniidex.com/aniimo/chirpi/> |
| `#008` | Tromber | Support | Nova Stage | `UI_PetHead_10184.webp` | <https://aniidex.com/aniimo/tromber/> |
| `#009` | Cornet | DPS | Nova Stage | `UI_PetHead_10185.webp` | <https://aniidex.com/aniimo/cornet/> |
| `#010` | Tubster | BREAK | Nova Stage | `UI_PetHead_10187.webp` | <https://aniidex.com/aniimo/tubster/> |
| `#011` | Iris | DPS | Lumin Stage | `UI_PetHead_10211.webp` | <https://aniidex.com/aniimo/iris/> |
| `#012` | Irisal | DPS | Nova Stage | `UI_PetHead_10212.webp` | <https://aniidex.com/aniimo/irisal/> |
| `#013` | Skippy | Heal | Lumin Stage | `UI_PetHead_10041.webp` | <https://aniidex.com/aniimo/skippy/> |
| `#014` | Pranky | Heal | Gamma Stage | `UI_PetHead_10042.webp` | <https://aniidex.com/aniimo/pranky/> |
| `#015` | Glacy | Heal | Nova Stage | `UI_PetHead_10043.webp` | <https://aniidex.com/aniimo/glacy/> |
| `#016` | Leafy | REGEN | Nova Stage | `UI_PetHead_10045.webp` | <https://aniidex.com/aniimo/leafy/> |
| `#017` | Nimbi | Support | Lumin Stage | `UI_PetHead_10261.webp` | <https://aniidex.com/aniimo/nimbi/> |
| `#018` | Turbo | Support | Nova Stage | `UI_PetHead_10262.webp` | <https://aniidex.com/aniimo/turbo/> |
| `#019` | Dreaple | Support | Nova Stage | `UI_PetHead_10263.webp` | <https://aniidex.com/aniimo/dreaple/> |
| `#020` | Hummin | BREAK | Lumin Stage | `UI_PetHead_10201.webp` | <https://aniidex.com/aniimo/hummin/> |
| `#021` | Hexxin | REGEN | Nova Stage | `UI_PetHead_10203.webp` | <https://aniidex.com/aniimo/hexxin/> |
| `#022` | Tuckin | BREAK | Nova Stage | `UI_PetHead_10207.webp` | <https://aniidex.com/aniimo/tuckin/> |
| `#023` | Budclaw | BREAK | Lumin Stage | `UI_PetHead_10161.webp` | <https://aniidex.com/aniimo/budclaw/> |
| `#024` | Shrubclaw | BREAK | Nova Stage | `UI_PetHead_10162.webp` | <https://aniidex.com/aniimo/shrubclaw/> |
| `#025` | Geoclaw | BREAK | Nova Stage | `UI_PetHead_10163.webp` | <https://aniidex.com/aniimo/geoclaw/> |
| `#026` | Sparki | REGEN | Lumin Stage | `UI_PetHead_10331.webp` | <https://aniidex.com/aniimo/sparki/> |
| `#027` | Flamerion | REGEN | Nova Stage | `UI_PetHead_10333.webp` | <https://aniidex.com/aniimo/flamerion/> |
| `#028` | Flutternym | Heal | Lumin Stage | `UI_PetHead_10231.webp` | <https://aniidex.com/aniimo/flutternym/> |
| `#029` | Gracewing | Heal | Nova Stage | `UI_PetHead_10232.webp` | <https://aniidex.com/aniimo/gracewing/> |
| `#030` | Somniwing | REGEN | Legendary | `UI_PetHead_10233.webp` | <https://aniidex.com/aniimo/somniwing/> |
| `#031` | Eko | Support | Lumin Stage | `UI_PetHead_10441.webp` | <https://aniidex.com/aniimo/eko/> |
| `#032` | Eklue | Support | Nova Stage | `UI_PetHead_10443.webp` | <https://aniidex.com/aniimo/eklue/> |
| `#033` | Budsquire | DPS | Lumin Stage | `UI_PetHead_10321.webp` | <https://aniidex.com/aniimo/budsquire/> |
| `#034` | Thornblade | DPS | Nova Stage | `UI_PetHead_10323.webp` | <https://aniidex.com/aniimo/thornblade/> |
| `#035` | Melloblum | Support | Nova Stage | `UI_PetHead_10324.webp` | <https://aniidex.com/aniimo/melloblum/> |
| `#036` | Pomegg | BREAK | Lumin Stage | `UI_PetHead_10471.webp` | <https://aniidex.com/aniimo/pomegg/> |
| `#037` | Pomawk | BREAK | Nova Stage | `UI_PetHead_10475.webp` | <https://aniidex.com/aniimo/pomawk/> |
| `#038` | Dewy | Support | Lumin Stage | `UI_PetHead_10351.webp` | <https://aniidex.com/aniimo/dewy/> |
| `#039` | Fragrancier | Support | Nova Stage | `UI_PetHead_10352.webp` | <https://aniidex.com/aniimo/fragrancier/> |
| `#040` | Wisptis | DPS | Lumin Stage | `UI_PetHead_10031.webp` | <https://aniidex.com/aniimo/wisptis/> |
| `#041` | Ignitis | DPS | Nova Stage | `UI_PetHead_10032.webp` | <https://aniidex.com/aniimo/ignitis/> |
| `#042` | Bonesky | DPS | Lumin Stage | `UI_PetHead_10131.webp` | <https://aniidex.com/aniimo/bonesky/> |
| `#043` | Fenrier | DPS | Gamma Stage | `UI_PetHead_10132.webp` | <https://aniidex.com/aniimo/fenrier/> |
| `#044` | Glynsera | DPS | Nova Stage | `UI_PetHead_10133.webp` | <https://aniidex.com/aniimo/glynsera/> |
| `#045` | Bolty | BREAK | Lumin Stage | `UI_PetHead_10221.webp` | <https://aniidex.com/aniimo/bolty/> |
| `#046` | Blazen | BREAK | Nova Stage | `UI_PetHead_10222.webp` | <https://aniidex.com/aniimo/blazen/> |
| `#047` | Squarrel | BREAK | Lumin Stage | `UI_PetHead_10511.webp` | <https://aniidex.com/aniimo/squarrel/> |
| `#048` | Squashel | BREAK | Nova Stage | `UI_PetHead_10512.webp` | <https://aniidex.com/aniimo/squashel/> |
| `#049` | Susuta | BREAK | Lumin Stage | `UI_PetHead_10171.webp` | <https://aniidex.com/aniimo/susuta/> |
| `#050` | Popota | BREAK | Gamma Stage | `UI_PetHead_10172.webp` | <https://aniidex.com/aniimo/popota/> |
| `#051` | Piopiota | Support | Nova Stage | `UI_PetHead_10173.webp` | <https://aniidex.com/aniimo/piopiota/> |
| `#052` | Panpanta | BREAK | Nova Stage | `UI_PetHead_10174.webp` | <https://aniidex.com/aniimo/panpanta/> |
| `#053` | Shelly | DPS | Lumin Stage | `UI_PetHead_10191.webp` | <https://aniidex.com/aniimo/shelly/> |
| `#054` | Sheldon | DPS | Gamma Stage | `UI_PetHead_10192.webp` | <https://aniidex.com/aniimo/sheldon/> |
| `#055` | Sherro | DPS | Nova Stage | `UI_PetHead_10194.webp` | <https://aniidex.com/aniimo/sherro/> |
| `#056` | Baleetle | DPS | Lumin Stage | `UI_PetHead_10451.webp` | <https://aniidex.com/aniimo/baleetle/> |
| `#057` | Waleetle | DPS | Nova Stage | `UI_PetHead_10453.webp` | <https://aniidex.com/aniimo/waleetle/> |
| `#058` | Bouldus | Support | Nova Stage | `UI_PetHead_10454.webp` | <https://aniidex.com/aniimo/bouldus/> |
| `#059` | Fentuft | DPS | Lumin Stage | `UI_PetHead_10291.webp` | <https://aniidex.com/aniimo/fentuft/> |
| `#060` | Fenmane | DPS | Nova Stage | `UI_PetHead_10293.webp` | <https://aniidex.com/aniimo/fenmane/> |
| `#061` | Helmut | BREAK | Lumin Stage | `UI_PetHead_10021.webp` | <https://aniidex.com/aniimo/helmut/> |
| `#062` | Pawney | DPS | Nova Stage | `UI_PetHead_10026.webp` | <https://aniidex.com/aniimo/pawney/> |
| `#063` | Rookey | BREAK | Nova Stage | `UI_PetHead_10027.webp` | <https://aniidex.com/aniimo/rookey/> |
| `#064` | Jawling | BREAK | Lumin Stage | `UI_PetHead_10024.webp` | <https://aniidex.com/aniimo/jawling/> |
| `#065` | Helmwhelp | BREAK | Gamma Stage | `UI_PetHead_10022.webp` | <https://aniidex.com/aniimo/helmwhelp/> |
| `#066` | Helgon | BREAK | Nova Stage | `UI_PetHead_10023.webp` | <https://aniidex.com/aniimo/helgon/> |
| `#067` | Infergon | DPS | Nova Stage | `UI_PetHead_10025.webp` | <https://aniidex.com/aniimo/infergon/> |
| `#068` | Cubbo | DPS | Lumin Stage | `UI_PetHead_10501.webp` | <https://aniidex.com/aniimo/cubbo/> |
| `#069` | Grizbo | DPS | Nova Stage | `UI_PetHead_10503.webp` | <https://aniidex.com/aniimo/grizbo/> |
| `#070` | Pebbling | BREAK | Lumin Stage | `UI_PetHead_10281.webp` | <https://aniidex.com/aniimo/pebbling/> |
| `#071` | Lavazar | BREAK | Gamma Stage | `UI_PetHead_10282.webp` | <https://aniidex.com/aniimo/lavazar/> |
| `#072` | Magmarex | BREAK | Nova Stage | `UI_PetHead_10283.webp` | <https://aniidex.com/aniimo/magmarex/> |
| `#073` | Geodeback | BREAK | Gamma Stage | `UI_PetHead_10284.webp` | <https://aniidex.com/aniimo/geodeback/> |
| `#074` | Minespine | BREAK | Nova Stage | `UI_PetHead_10285.webp` | <https://aniidex.com/aniimo/minespine/> |
| `#075` | Cozite | Support | Lumin Stage | `UI_PetHead_10431.webp` | <https://aniidex.com/aniimo/cozite/> |
| `#076` | Bailite | Support | Nova Stage | `UI_PetHead_10433.webp` | <https://aniidex.com/aniimo/bailite/> |
| `#077` | Bulbly | Support | Lumin Stage | `UI_PetHead_10141.webp` | <https://aniidex.com/aniimo/bulbly/> |
| `#078` | Veilfloat | Support | Gamma Stage | `UI_PetHead_10142.webp` | <https://aniidex.com/aniimo/veilfloat/> |
| `#079` | Luminelle | Support | Nova Stage | `UI_PetHead_10143.webp` | <https://aniidex.com/aniimo/luminelle/> |
| `#080` | Fahloo | REGEN | Lumin Stage | `UI_PetHead_10481.webp` | <https://aniidex.com/aniimo/fahloo/> |
| `#081` | Erlath | REGEN | Nova Stage | `UI_PetHead_10483.webp` | <https://aniidex.com/aniimo/erlath/> |
| `#082` | Besauce | REGEN | Nova Stage | `UI_PetHead_10122.webp` | <https://aniidex.com/aniimo/besauce/> |
| ` - ` | Fennelun | DPS | Nova Stage | `UI_PetHead_10373.webp` | <https://aniidex.com/aniimo/fennelun/> |
| ` - ` | Lunara | DPS | Lumin Stage | `UI_PetHead_10371.webp` | <https://aniidex.com/aniimo/lunara/> |
| ` - ` | Soleon | DPS | Nova Stage | `UI_PetHead_10363.webp` | <https://aniidex.com/aniimo/soleon/> |
| ` - ` | Helion | DPS | Lumin Stage | `UI_PetHead_10361.webp` | <https://aniidex.com/aniimo/helion/> |
| `#083` | Reefish | REGEN | Lumin Stage | `UI_PetHead_10381.webp` | <https://aniidex.com/aniimo/reefish/> |
| `#084` | Coraliz | REGEN | Nova Stage | `UI_PetHead_10383.webp` | <https://aniidex.com/aniimo/coraliz/> |
| `#085` | Hypnowl | REGEN | Lumin Stage | `UI_PetHead_10571.webp` | <https://aniidex.com/aniimo/hypnowl/> |
| `#086` | Mesmerowl | REGEN | Nova Stage | `UI_PetHead_10573.webp` | <https://aniidex.com/aniimo/mesmerowl/> |
| `#087` | Dewlop | Support | Lumin Stage | `UI_PetHead_10651.webp` | <https://aniidex.com/aniimo/dewlop/> |
| `#088` | Dewple | Support | Nova Stage | `UI_PetHead_10653.webp` | <https://aniidex.com/aniimo/dewple/> |
| `#089` | Coinwisp | REGEN | Lumin Stage | `UI_PetHead_10631.webp` | <https://aniidex.com/aniimo/coinwisp/> |
| `#090` | Pouchwisp | REGEN | Nova Stage | `UI_PetHead_10633.webp` | <https://aniidex.com/aniimo/pouchwisp/> |
| `#091` | Bubbeep | Heal | Lumin Stage | `UI_PetHead_10581.webp` | <https://aniidex.com/aniimo/bubbeep/> |
| `#092` | Glameep | Heal | Nova Stage | `UI_PetHead_10583.webp` | <https://aniidex.com/aniimo/glameep/> |
| `#093` | Popapus | DPS | Lumin Stage | `UI_PetHead_10621.webp` | <https://aniidex.com/aniimo/popapus/> |
| `#094` | Gachapus | DPS | Nova Stage | `UI_PetHead_10623.webp` | <https://aniidex.com/aniimo/gachapus/> |
| `#095` | Sugarfish | REGEN | Lumin Stage | `UI_PetHead_10591.webp` | <https://aniidex.com/aniimo/sugarfish/> |
| `#096` | Sugarslime | REGEN | Nova Stage | `UI_PetHead_10593.webp` | <https://aniidex.com/aniimo/sugarslime/> |
| `#097` | Sugartini | Support | Nova Stage | `UI_PetHead_10594.webp` | <https://aniidex.com/aniimo/sugartini/> |
| `#098` | Lilipole | BREAK | Lumin Stage | `UI_PetHead_10541.webp` | <https://aniidex.com/aniimo/lilipole/> |
| `#099` | Scrubbit | BREAK | Nova Stage | `UI_PetHead_10543.webp` | <https://aniidex.com/aniimo/scrubbit/> |
| `#100` | Salabask | Support | Lumin Stage | `UI_PetHead_10601.webp` | <https://aniidex.com/aniimo/salabask/> |
| `#101` | Crocobask | Support | Nova Stage | `UI_PetHead_10603.webp` | <https://aniidex.com/aniimo/crocobask/> |
| `#102` | Puffby | BREAK | Lumin Stage | `UI_PetHead_10611.webp` | <https://aniidex.com/aniimo/puffby/> |
| `#103` | Buffby | BREAK | Nova Stage | `UI_PetHead_10613.webp` | <https://aniidex.com/aniimo/buffby/> |
| `#104` | Royalby | REGEN | Nova Stage | `UI_PetHead_10614.webp` | <https://aniidex.com/aniimo/royalby/> |
| `#105` | Saws | DPS | Lumin Stage | `UI_PetHead_10391.webp` | <https://aniidex.com/aniimo/saws/> |
| `#106` | Whirlbite | DPS | Nova Stage | `UI_PetHead_10393.webp` | <https://aniidex.com/aniimo/whirlbite/> |
| `#107` | Prawnch | BREAK | Lumin Stage | `UI_PetHead_10401.webp` | <https://aniidex.com/aniimo/prawnch/> |
| `#108` | Jabster | BREAK | Nova Stage | `UI_PetHead_10403.webp` | <https://aniidex.com/aniimo/jabster/> |
| `#109` | Jeglid | BREAK | Lumin Stage | `UI_PetHead_10691.webp` | <https://aniidex.com/aniimo/jeglid/> |
| `#110` | Jeburst | BREAK | Nova Stage | `UI_PetHead_10693.webp` | <https://aniidex.com/aniimo/jeburst/> |
| `#111` | Ekrim | BREAK | Nova Stage | `UI_PetHead_10444.webp` | <https://aniidex.com/aniimo/ekrim/> |
| `#112` | Malangel | BREAK | Lumin Stage | `UI_PetHead_10421.webp` | <https://aniidex.com/aniimo/malangel/> |
| `#113` | Malevsera | BREAK | Nova Stage | `UI_PetHead_10423.webp` | <https://aniidex.com/aniimo/malevsera/> |
| `#114` | Cheekie | REGEN | Lumin Stage | `UI_PetHead_10461.webp` | <https://aniidex.com/aniimo/cheekie/> |
| `#115` | Wavwal | REGEN | Nova Stage | `UI_PetHead_10463.webp` | <https://aniidex.com/aniimo/wavwal/> |
| `#116` | Tempecho | REGEN | Lumin Stage | `UI_PetHead_10641.webp` | <https://aniidex.com/aniimo/tempecho/> |
| `#117` | Tempelody | REGEN | Nova Stage | `UI_PetHead_10643.webp` | <https://aniidex.com/aniimo/tempelody/> |
| `#118` | Jarley | Support | Lumin Stage | `UI_PetHead_10661.webp` | <https://aniidex.com/aniimo/jarley/> |
| `#119` | Jargoyle | Support | Nova Stage | `UI_PetHead_10663.webp` | <https://aniidex.com/aniimo/jargoyle/> |
| `#120` | Jartillary | DPS | Nova Stage | `UI_PetHead_10664.webp` | <https://aniidex.com/aniimo/jartillary/> |
| `#121` | Stroop | Support | Lumin Stage | `UI_PetHead_10671.webp` | <https://aniidex.com/aniimo/stroop/> |
| `#122` | Streap | Support | Nova Stage | `UI_PetHead_10673.webp` | <https://aniidex.com/aniimo/streap/> |
| `#123` | Stromp | BREAK | Nova Stage | `UI_PetHead_10674.webp` | <https://aniidex.com/aniimo/stromp/> |
| `#124` | Tressix | BREAK | Lumin Stage | `UI_PetHead_10681.webp` | <https://aniidex.com/aniimo/tressix/> |
| `#125` | Stashix | BREAK | Nova Stage | `UI_PetHead_10683.webp` | <https://aniidex.com/aniimo/stashix/> |
| `S1` | Irisalis | DPS | Legendary | `UI_PetHead_10213.webp` | <https://aniidex.com/aniimo/irisalis/> |
| `S1` | Dazmand | Support | Nova Stage | `UI_PetHead_10474.webp` | <https://aniidex.com/aniimo/dazmand/> |
| `S1` | Fulmintis | DPS | Nova Stage | `UI_PetHead_10033.webp` | <https://aniidex.com/aniimo/fulmintis/> |
| `S1` | Hoptail | DPS | Nova Stage | `UI_PetHead_10223.webp` | <https://aniidex.com/aniimo/hoptail/> |
| `S1` | Hypnyto | DPS | Nova Stage | `UI_PetHead_10574.webp` | <https://aniidex.com/aniimo/hypnyto/> |
| `S1` | Jaguaraun | BREAK | Nova Stage | `UI_PetHead_10713.webp` | <https://aniidex.com/aniimo/jaguaraun/> |
| `S1` | Sparkelf | Support | Nova Stage | `UI_PetHead_69993.webp` | <https://aniidex.com/aniimo/sparkelf/> |
| `S2` | Frostwingel | DPS | Nova Stage | `UI_PetHead_10424.webp` | <https://aniidex.com/aniimo/frostwingel/> |
| `S2` | Conchkid | Support | Nova Stage | `UI_PetHead_10464.webp` | <https://aniidex.com/aniimo/conchkid/> |
| `S2` | Tempestra | DPS | Legendary | `UI_PetHead_10644.webp` | <https://aniidex.com/aniimo/tempestra/> |
