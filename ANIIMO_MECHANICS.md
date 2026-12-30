# Aniimo Mechanics, Secret Buffs & Hidden Terms Compendium

> Local companion reference for [index.html](file:///c:/Users/fox_t/Desktop/New%20folder%20(3)/aniimo/index.html) and [Aniimo-Mechanics-Lab-Portable.html](file:///c:/Users/fox_t/Desktop/New%20folder%20(3)/aniimo/Aniimo-Mechanics-Lab-Portable.html) (**Aniimo Mechanics Lab**).

---

## 1. RO-Style Hidden Terms & Role Scaling Exceptions (20 Tracked)

Tooltips in *Aniimo* frequently omit or obscure the true calculation rules:

| Hidden Term | Tooltip Trap | Actual Engine Rule | Affected Units |
| :--- | :--- | :--- | :--- |
| **Secret Level Scaling on Supports** | Stat screen shows ATK, implying ATK gear helps Support/Heal damage | Most Support, Heal, and REGEN Aniimo compute Effective ATK as **`7 × min(Level,60) + 0.3 × ATK`, or ATK if higher** (unconfirmed in game).* | Most Support, Heal, and REGEN Aniimo |
| **Hidden REGEN Scalers** | Tooltips do not mention REGEN driving damage | Follow **`7 × min(Level,60) + 0.3 × ATK`, or ATK if higher** (unconfirmed in game).* | **Somniwing**, **Flamerion** |
| **Unlisted Support ATK Exceptions** | Nothing on the stat screen warns you | Scale off **`ATK`** directly when it exceeds `7 × min(Level,60) + 0.3 × ATK` (unconfirmed in game).* | **Tromber**, **Luminelle**, **Eklue**, **Melloblum**, **Panpiota** |
| **Break Effective ATK & Live `ATK → BREAK` Proof** | Training UI only gives thumbs-up to BREAK & REGEN on Breakers | **Live Raid Proof (`2026-12-20`):** Triple-Crown Lv.70 `Blazen` (`617 ATK [20]` / `962 BREAK [20]` / `395 REGEN [20]`, `CP 3856`) hit **`1,384,400` BREAK Value** (`#1 Best Strike`) + **`12,718` Avg DPS** alongside 2P `Prismana Malevsera` (`14,090` DPS / `963,371` BREAK Value), proving ATK directly drives Break output & Breaker DPS. Modeled Effective ATK = **`ATK + 0.42 × (BREAK − ATK/2)`**, BREAK counted up to **`2.2 × ATK`** (unconfirmed in game).* | All Break-role Aniimo |
| **Unlisted STAB (+10%)** | Not displayed on skill cards | Casting a skill matching the Aniimo's own element grants a hidden **`1.1×` (+10%)** Same-Type Attack Bonus. | All matching-element skills |
| **Hidden Multiplier Buckets** | Generic "Damage Up" / "RES Down" phrasing | **Resistance shred** folds directly into the **Elemental Type multiplier**, while **Trait & Skill boosts** sit in their own **separate Final Damage bucket** rather than diluting Additive Damage Amp. | All combat skills & traits |
| **Non-Linear Debuff Decay & Terrain Sabotage** | Assumes steady tick-down & isolated elements | Higher debuff counts decay faster; `>5` Ice unlocks Biting Wind Crit; natural water ticks Water Debuff and can disrupt Ice setups. | **Glynsera**, **Infergon**, **Magmarex**, **Sherro** |
| **Basic-Attack Tag Inheritance & Clone Cancel** | Active skills look unaffected by Basic items | `Bubble Barrage` (**Gachapus** — **verified live** `2026-12-11`: `Fission Needles` `2×` procs `620→1240/1860`, `1416→2832` & EP climb `4→7`; `Rigged Draw` locked out mid-channel) and `[Overcharged]` `Thunder Rush Claw` (**Jaguaraun**, unverified live) count as **Basic Attack Damage**. Conversely, casting actives too fast deletes **Stellarys** clones. | **Gachapus**, **Popapus**, **Jaguaraun**, **Stellarys** |
| **Out-of-Battle Bait/Sleep/Backstab Catch** | Assumes HP chipping is always required | Outside battle uses `Backstab × Status` (eating bait, sleeping, Nurture Tumbler up to `6×`); Sparkling Cube guarantees `100%` catch + Perfect Potential. | All wild catches |
| **Inheritable Swaps, Off-Field Turrets & Switch Taxes** | Buffs look self-only until swapped | **Sugartini**'s `[Sugarfish Wave]` is inheritable (`+2 Ice Debuff / 2s`, max `6` fish); **Royalby**'s `Queen's Domain` hits on Wind swap (`0.5s` ICD) & `Puff Lightshot` drains `10 EP` on enemy switch; **Gracewing** auto-cleanses off-field. | **Sugartini**, **Royalby**, **Gracewing** |
| **Self-Debuff Eating, Ally Ricochet & Distance Inversion** | Cleanses self-debuffs / assumes melee = close | **Dewlop/Dewple** `Current Jet` eats `2` stacks of the **caster's own** `[Water Debuff]` (`+50% Might`); **Rookey** `Bouncy Sling` ricochets off **allies**; **Ekrim** `Shadow Avatar` (`0%–30%` Crit) & **Flamerion** `Trick Fire Ring` (`+50%` DMG) scale *higher* the farther away the target is. | **Dewlop**, **Dewple**, **Rookey**, **Ekrim**, **Sparki**, **Flamerion** |
| **0.2s–0.5s ICD Hit-Spam & Multi-Bounce Heals** | Low single-hit Might hides rapid triggers | `Ballistic Guard` & `Thunder Field` fire every `0.2s`; **Hypnyto**'s 3-feather web ticks `0.3s` (`8s`) and can teleport; **Panpanta** `Splash Shield` echoes every skill hit (`0.5s`); **Melloblum** `Thorny Blessing` (`0.5s`); **Mesmerowl/Hypnowl** `Wind Bomb Therapy` bounces up to `5×` (`5` separate `5%` team heals). | **Helmut**, **Rookey**, **Fenmane**, **Hypnyto**, **Panpanta**, **Melloblum**, **Hypnowl**, **Mesmerowl** |
| **Anti-Shield Stacking & Level-Scaled BREAK** | Shielded bosses look tanky | **Sparkelf** `Leaping Sparks` adds `+100%` DMG while shielded; **Waleetle** deals `+400%` (`5×`) to shields; **Glameep** steals `80%` shields; **Hexxin** cuts future shields `-78%`. `Holy Storm` & `Lunar Eclipse` scale BREAK off **Level**. | **Sparkelf**, **Waleetle**, **Glameep**, **Hexxin**, **Helion**, **Lunara** |
| **Cross-Element Puddle Stealing & Turf Upgrades** | Puddles look Water-only | Wind **Leaf Tornado** (**Chirpi/Tromber/Cornet/Tubster**) absorbs water puddles for **`+100%` extra DMG**; **Piopiota** `Surge` absorbs up to `4` puddles doubling heal each time; **Sherro +15 Pact** prevents puddle consumption; **Leafy** upgrades Turf alongside `Seeds of Spring`. | **Chirpi**, **Tromber**, **Cornet**, **Tubster**, **Piopiota**, **Sherro**, **Leafy** |
| **Tooltip Mismatches, 200-Ult & 150% BREAK** | Healing names & basic ATKs don't match | **Wind of Regeneration** (**Gracewing/Flutternym**) grants a **`12%` HP Shield**, not regen/heal. `Hypnotic Spores` Sleep does **0** to Grass Aniimo. Breaker basics deal **`150% BREAK`** (incl. ranged **Tubster**), and `200`-Ult nukes exist (`Rock Smash 260`, `Florae Descent 240`, `Ironclad Armament 220`). | **Gracewing**, **Flutternym**, **Somniwing**, **Tubster**, **Grizbo**, **Irisalis**, **Pawney** |
| **Move + Cast Dual-Tax & Pull Rupture** | Two Whirlbite skills punish opposite actions | `Bone-Splitting Bite` (`12.5 Might`/cast) + `Serrated Bite` (`12.5 Might` every `5m` moved) punish both fighting and kiting. | **Whirlbite**, pulls (**Hexxin**, **Ekrim**) |
| **Chaos EP Prison & 0-EP Dodge Counters** | Dummies hide Chaos swap & EP lockouts | `Rapids Dewdrop` (`-60 EP`), `All Shall Bow` (`-8–12 EP/s × 5` + `3s` stun), `Puff Lightshot` (`-10 EP`/switch), `Wind Blade` (`-36%` EP regen), & `Scorchhowl` 0-EP Kicks (`8s` Lockdown / `5s` Paralysis). | **Dewple**, **Royalby**, **Mesmerowl**, **Scorchhowl** |
| **Anti-Jump Zones, 7 Pickups & 1v1 Heal** | Pickups & jump locks look like fluff | **Sugarslime** `Sugary Gravity` blocks jumping (`2s`); **Sugartini** `Soft Pudding` halves Phys DMG (`-50%` `8s`); **Turbo** drops `7` healing collectibles (`Marching Flask` procs); `Withering Bloom` doubles heal (`5% → 10%`) vs `1` target. | **Sugarslime**, **Sugartini**, **Turbo**, **Fragrancier**, **Dewy** |
| **Egg Heist 1-Main + 3 Core-Skill Partner Rule** | Assumes Slots 2–4 cast `100-Ult` buffs | Slot 1 is your ONLY Twined fighter; Slots 2–4 fire **only their Gold-Border Core Skill** (blocking `Pudding Storm`/`Electric Dance Frenzy`/`Rose Garden` Ults). `Spirited Feather +15` (`20% CDR`) shines on Partners, while `Auspicious Bell` on `15s–20s` CDs expires before stacking. | All Egg Heist & Interlink Partners |
| **BINI #9 `0-Durability`, S2 Core Gear & Crystal Mine** | Wastes durability, attacks immune Malevsera, or manually hatches Ruins Eggs | Purple (`Lv.3 Amp / -70% DR / 100 Dur`) & Gold (`Lv.4 Amp / -90% DR / 120 Dur`) lose `0` durability on Basics/Clones/Ults; S2 Epic/Legendary gear rolls **`DPS` / `BREAK` / `Heal` Core Attributes** + `Skill/DPS/Survival` chips; Ruins Eggs instant-sell for **Prismana Shell Shards**; *Crystal Mine Cavern* starts flooded (drain w/ **Tidal Pearls**); **Umbral Malevsera** guard is damage-immune (halts while kept in line-of-sight). | Operation: Egg Heist S2 |
| **Mid-Dec 2026 Patches (`4168523` / `4192295` / Dec 18)** | Assumes Tempestra `Cue the Waves` 2nd shot still homes | `v1.2.4168523` (`Dec 12`): fixed `Malevsera` immunity logic & `Omega Stromp` attempt cap, buffed *Ocean Resonance* values. `v1.2.4192295` (`Dec 17`): changed `Tempestra` `Cue the Waves` 2nd projectile from **homing → free-flight**, shrank `Frostwingel` (`2.0m/1.0m → 1.8m/0.4m`) & `Malevsera` hitboxes, updated Pathfinder `Plushie Pummel`. `Dec 18`: Tempestra Rift live (`99` *Echoes of the Sea*), *Starfrost Wishes* (`Shining Conchkid Egg`), & Egg Heist AMA roadmap. | **Tempestra**, **Frostwingel**, **Malevsera**, **Stromp**, Egg Heist |

---

## 2. Core Caps & Breakpoints Breakdown (33 Tracked in Lab)

| Source / System | Hard Cap / Max Value | Bucket / Type | Condition / Limit |
| :--- | :--- | :--- | :--- |
| **RV Park (Combined)** | +7% ATK & +7% RES (all 9 elements) | Elemental Buff | 1 Regular (+2%) + 1 Pure (+5%) per element; 18/18 Essences max per platform (90 regular + 90 pure gems) |
| **RV Park Timer & Orders** | 3 hr duration / 5 free refreshes/day (`RV 25` S2 cap) | Utility | 10s sit to claim; sitting on another chair overwrites (no cross-player stacking); 0.7% orange-order gem rate at RV 7; S2 expands RV cap to `23–25` |
| **Held Item Enhancement** | +15 max (+20% Legendary base) | Global Cap | Rare caps +5; Epic caps +10 (+2 Potential on stat items); Legendary caps +15 (Tier 2 + Family Pact) |
| **Potential Doubling** | **> 15 Potential** (strictly above 15) | Breakpoint | Doubles +15 Tier 2 bonus on Fang, Feather, Horn, Shell, and **Marching Flask** (`14 base + 2 at +10 = 16` clears it) |
| **ChillBeanz Tea Party** | +4 Permanent +1 Potentials Max | Hidden Term | `2%` chance per same-element companion interaction (`18:00–02:00` server), max `5` checks/day, `1` hit/day — can push `15 → 16` natively |
| **Break-Role Scaling** | ATK + 0.42 × (BREAK − ATK/2), BREAK up to 2.2×ATK | Role Rule | Break Effective ATK = ATK + 0.42 × (BREAK − ATK/2), BREAK counted up to 2.2×ATK (unconfirmed in game).* |
| **Global Crit DMG Cap** | **300% (3.0×)** | Combat Cap | Base 10% Crit Rate / 150% Crit DMG; clamped by `min(3.0, critMult)` |
| **Defense Mitigation Floor** | **90% Max Mitigation (10% Floor)** | Combat Cap | `max(0.1 * EffATK, EffATK - DEF)` |
| **Break Stun Vulnerability** | **250% (2.5×)** | Combat Rule | Broken targets take 2.5× damage (Alphas auto-crit); -10 lvls = 50% toughness, -20+ lvls = 10% toughness |
| **Party Energy & REGEN Cap** | **5× Max Recovery Speed** | Energy Rule | Shared party EP; **only the active on-field Aniimo's REGEN contributes** |
| **Panpanta Splash Shield** | +1 Extra Skill Hit / 0.5s ICD | Hidden Kit Quirk | While 11% Max HP Water Shield is active (15s), every skill hit deals 1 additional skill-damage instance |
| **Sparkelf Leaping Sparks** | +100% DMG vs Shielded Targets | Anti-Shield | Affected targets take +100% increased DMG while shielded for 20s |
| **Owl Wind Bomb Therapy** | 5 Bounces = 25% Team Heal | Heal / Proc Loop | Bounces up to `5×` between target & caster (`5%` team HP per return bounce = `5` heal ticks) |
| **Range-Inverted Bonuses** | +50% DMG / +30% Crit | Hidden Kit Quirk | `Trick Fire Ring` up to +50% DMG by distance; `Shadow Avatar` `0%–30%` Crit Rate by distance |
| **Breaker Basic ATK Ratio** | **150% BREAK** vs 100% | Hidden Term | Breaker-tagged 0.3s `ATK` basics deal `150%` BREAK (including Wind Magical Ranged **Tubster**) |

*(Full 33-row searchable table lives in Tab 6 of [index.html](file:///c:/Users/fox_t/Desktop/New%20folder%20(3)/aniimo/index.html).)*

---

## 3. All 29 Tracked Held Items Reference (Incl. Season 2 Alpha Drops)

- **Explosive Gloves (Additive):** Base +20% at +15 | Core: +5% Amp per 10 EP | **+10:** 7.5% Amp per 10 EP (~95% total at 100 EP) | **+15:** 10% chance to consume 0 EP on cast.
- **Supreme Elixir (Multiplicative):** Core: +50% Final DMG, Max HP = 1, excludes Supports | **+10:** +1% Final DMG per 500 HP lost (max +15%) | **+15:** +1% Final DMG per 25 P.DEF/M.DEF (max +15%, total +80%).
- **Finisher Bell (Multiplicative):** Core: +30% Final DMG <30% HP | **+10:** +5% per 5% HP lost (max +20%) | **+15:** Instant execute non-Omega <10% HP; guaranteed Crit vs Omega <10% HP.
- **Vanguard's Whistle (Multiplicative):** Core: +25% Final DMG >70% HP | **+10:** Lowers threshold to >60% HP | **+15:** >90% HP grants +30% Final DMG + guaranteed Crit.
- **Ferocious Fang (Additive):** Core: +0.7 ATK/lvl | **+10:** +2 ATK Potential | **+15:** +10% Amp (doubles to +20% if `ATK Potential > 15`; +40% total with base).
- **Heartseeker Pendant (Crit):** Core: 50% chance on crit for 10-Might hit | **+10:** 100% guaranteed proc | **+15:** +10% Crit Rate per non-crit (infinite pity) + 5% Crit DMG per consecutive crit (max 6 = +30%).
- **Floral Rainbow Feather (Clone/Summon — Natively *Irisalis Bonded Held Item*):** Core: +30% Clone DMG | **+10:** +5 EP & +5 Ult on clone summon | **+15:** +8% Amp & +8% Crit Rate per active clone (max 3 = +24%).
- **Spirited Feather (CDR):** Core: +0.7 REGEN/lvl | **+10:** +2 REGEN Potential | **+15:** 10% CDR (doubles to 20% if `REGEN Potential > 15`). *Benched REGEN does 0% for party EP.*
- **Gargantuan Horn (Break):** Core: +0.7 BREAK/lvl | **+10:** +2 BREAK Potential | **+15:** +10% BREAK (doubles to +20% if `BREAK Potential > 15`).
- **Giant Tortoise Shell (Defensive):** Core: +0.7 P.DEF & M.DEF/lvl | **+10:** +2 P.DEF & +2 M.DEF Potential | **+15:** +10% All DR + 5% Phys DR (`P.DEF > 15`) + 5% Mag DR (`M.DEF > 15`).
- **Auspicious Bell (Energy/Utility):** Core: 20% on skill cast for +5 EP | **+10:** 5-cast pity guarantee | **+15:** +5 extra EP (10 total) + Team Luck (+2% Crit Rate, max 5 stacks = +10%, 20s).
- **Omenbone Flute (Elemental / RV Park):** +10% All-Round Elemental Boost per stack (`max 3 → 5` at `+10` = **+50%**) + **+15:** +1.5% bonus DMG per target debuff stack (up to **+30%** at 20 stacks).
- **Breathbinder Sash (Crit):** +33% Crit Rate per Momentum stack at `+15` (**+99%** total across 3 stacks; interval drops `5s → 3s` at `+10`), converting Crit Rate `>100%` into Crit DMG (capped at 300%).
- **Destiny's Dice (Multiplicative):** 70%–150% variance roll | **+10:** low-roll (<100%) forces next roll >100% | **+15:** every 6th hit guaranteed **150%** (~1.22x avg).
- **Fission Needles (Additive / Basic):** `50%` chance for **2× Basic Attack** damage + **+1 EP** (`+10`) + **+30% Basic Amp** at full EP (`+15`). **Verified live (`2026-12-11`):** works on every tick of **Gachapus** `Bubble Barrage` (`2×` spikes + EP climb during channel); `[Overcharged]` `Jaguaraun` remains unverified live.
- **Riftbreaker Goggles (Break):** Base `+20%` BREAK at `+15` | Core: Crit restores `25%` of BREAK damage dealt (or `+25%` bonus BREAK DMG if bar is full, verified live `+15` tooltip) | **+10:** `[BREAK]`-role gains `+20%` Crit Rate | **+15:** Break-state Final DMG boost.
- **Marching Flask (Energy / Utility — 5th `>15` Doubler):** Restores `1.4% Max HP / 10m moved`; `+10`: **`+2 REGEN Pot`**; `+15`: `20%` chance for **`+10 EP`** on ANY HP recovery trigger (**doubles to `40%` if `REGEN > 15`**).
- **Echoing Grimoire (Additive):** Base `+20%` Amp at `+15` | `+5%` DMG per consecutive same-skill cast (max 5 = `+25%`) + `+15%` Amp at 3+ casts (`+10`) + **`+30%` Crit Rate** at max stacks (`+15`, verified live tooltip). Casting any other skill resets stacks.
- **Avenging Gear (Break):** Described effect (`+15` live tooltip): Base `+20%` BREAK; taking damage grants Counter Mark (`+30%` next BREAK DMG); **`+10`: `BREAK +2`**; **`+15`: `50%` chance for `+10 EP`** when using Counter Mark. Calculator implementation: applies +30% BREAK stat before the Break-role formula; does not simulate hit triggering, mark consumption/reset, or EP gain. Actual game behavior unverified.
- **Capacitous Battery (Energy / Utility):** `+30%` Ultimate DMG + `10%` Ult refund (`+10`) + `+30%` UP gain efficiency for `10s` (`+15`).
- **Miraculous Fleece (Defensive / Heal):** `+6%` Healing + transfers excess overhealing to lowest-HP teammate (can trigger teammate `Marching Flask` rolls).
- **Rekindling Feather (Defensive):** Auto-revives once with up to `20%` Max HP + restores EP/Ult (`+15`) — Chaos Egg Heist anti-wipe insurance.
- **Heritage Amulet (Defensive):** Base `+20%` HP at `+15` | Grants `4%` Max HP `5s` shield after taking `10` hits (`+10`: `6%` Max HP); `+15`: converts `100%` of unbroken shield into team heal (`0.06 HP` trap with `Supreme Elixir`).
- **Lightning Needle (Defensive):** Base `+20%` HP at `+15` | `2%` Max HP passive Lightning aura within `3m`; `+10`: `HP +2`; `+15`: `10%` DR (`5s`) + `10m` taunt after skill cast (breaks with `Supreme Elixir` `1` HP).
- **Nature's Breath (Defensive):** Standing still `3s` grants **`25% Damage Reduction`** + periodic HP recovery on skill casts; breaks on move/dash (built for **Bailite** / **Tuckin**).
- **Seeds of Spring (Utility):** Restores `0.5% Max HP/s` while standing on Turf (`Leafy` Turf trigger → continuous `Marching Flask` EP rolls).
- **[S2] Ring of Tidal Surge (Support/REGEN — Alpha `Stashix`, Sunset Shoals):** Base `+3% / +5% / +10%` REGEN | Core: deployed Support/REGEN wearer gains **`+10% ATK`** | **`+10`:** wearer gains **`+2` to ALL 6 Potential stats** | **`+15`:** grants the **ACTIVE on-field Aniimo `+2 ATK Potential` & `+2 BREAK Potential`** (non-stacking; farms alongside **`Vanguard's Whistle`** at Alpha Stashix!) (unconfirmed in game).
- **[S2] Ocean's Call (Multiplicative / Water Crit — `30 Echoes of the Sea` Shop & Alpha `Jartillary`):** Base `+20%` Crit DMG | Core: guaranteed-crit Water skill makes your **next skill also guaranteed to crit** (no infinite chain) | **`+10`:** `+10 EP` on trigger | **`+15`:** **`+20%` Final DMG** on guaranteed-crit skills + `-3s` Core Skill CD (Tempestra BiS) (unconfirmed in game).
- **[S2] Waveguard Shield (Ice Elemental — Alpha `Jartillary`, Tidehaze Isle):** Base `+2% / +4% / +8%` Ice Boost | Core: while shielded, `15%` (`1s` ICD) on hit/taken for `20`-Might Ice Spike + `-30%` Move/ATK Speed (`10s`) | **`+10`:** `30%` proc rate | **`+15`:** stacks up to `3` extra Ice Elemental Boosts (Frostwingel / Malevsera / Wavwal / Conchkid) (unconfirmed in game).

---

## 4. Bonded Held Items (+15 Pacts / Contracts)

- **Unlock:** Legendary Held Item at **+15** + **10 × Marks of the Strong** (binds to 1 of **49 Aniimo families**). Raw stats work on anyone; the **Pact effect only activates on the bonded family**.
- **My Squad Highlights:**
  - **Glynsera:** *Frost Tail Strike* (Might 60, EP 15, CD 1s) reduces Ice Debuff stacks consumed from **10 → 5** for +85% bonus damage, preserving stacks for *Biting Wind* Crit Rate.
  - **Sherro / Thunderstorm Sherro:** Absorbing water **no longer consumes Puddles**, sustaining *Tidal Heart*, *Flowing Water Slash*, *Leaf Tornado*, and *Piopiota Surge* chains.
- **Other DPS Pacts (15):** Irisalis (summons +1 clone on clone attack), Fulmintis (+20% slash frequency), Grizbo (retains 50% Claw Mark), Celestis (3→5 stars, 15%→20% cap), Pawney (interruption resist + move while spinning), Thornblade (+1 Sword Dance 15s, skips to 3rd basic), Ignitis (HP threshold 50%→70%), Helion (+4% HP, 75% chance keep Solar Halo), Lunara (pull + 10%→20% area DMG), Cornet (-8% EP cost per active Symphony), Irisal (+5 Dance Power after cast), Fenmane (+2 Thunderbond from Thunder Field), Waleetle (10→8 EP/s drain), Infergon (Sweeping Breath + Fire stack cap 8→12), Scorchhowl (+6m dash).
- **Break Pacts (6):** Magmarex (keeps Fire Debuff on target), Minespine (extra shock wave when hit during Seismic Wave, 1s ICD), Helgon (move & cast other skills while active), Blazen (-3 EP cost while Overcharged), Pomawk (0.5s stun + earlier perfect release), Shrubclaw (faster charge time).

---

## 5. My Nova Umbrals Breakpoint Audit

1. **Umbral Glynsera** (Nova, Ice, DPS, `18 ATK` / `15 REGEN`):
   - `18 ATK` natively clears `>15` (`20` with Ferocious Fang +10).
   - `15 REGEN + 2 = 17` with Spirited Feather +10 — **clears `>15` for 20% CDR**!
2. **Umbral Thunderstorm Sherro** (Nova, Water L3 + Electric L2, DPS, `15 ATK` / `18 REGEN`, form-locked):
   - `18 REGEN` natively clears `>15` (`20` with Spirited Feather +10).
   - `15 ATK + 2 = 17` with Ferocious Fang +10 — **clears `>15` for +40% total Damage Amp**!

---

## 6. All 18 Saved Anti-Meta Squads (Team Builder Tab)

1. **My Nova Umbrals Squad:** Umbral Glynsera (`Omenbone Flute`) + Umbral Thunderstorm Sherro (`Ferocious Fang`) + Sugartini (`Auspicious Bell`, `+56%` Ice Boost + inheritable `Sugarfish Wave`) + Erlath (`Spirited Feather`).
2. **Basic-Attack Tag Hijack:** Jaguaraun (`Fission Needles`) + Gachapus (`Fission Needles`) + Luminelle (`Spirited Feather`, `+49%` Basic Lightning) + Eklue (`Vanguard's Whistle`, `-21%` Crit RES).
3. **3-Movement Wind & Crit-Overcap:** Cornet (`Breathbinder Sash`) + Tromber (`Ferocious Fang`, ATK exception) + Chirpi (`Auspicious Bell`) + Royalby (`Spirited Feather`).
4. **Clone + Sleep + REGEN-DPS:** Stellarys (`Supreme Elixir`) + Irisalis (`Floral Rainbow Feather`) + Somniwing (`Spirited Feather`, REGEN scaler) + Fragrancier (`Auspicious Bell`).
5. **Grass Crit-Thorn & Shield-Steal:** Crocobask (`Supreme Elixir`) + Melloblum (`Ferocious Fang`, `+84%` Grass Crit DMG + ATK exception) + Glameep (`Auspicious Bell`) + Leafy (`Spirited Feather`).
6. **Fire Stack Bank & Overflowing Orb:** Infergon (`Omenbone Flute`, 12 stacks) + Magmarex (`Gargantuan Horn`, keeps Fire stacks w/ Pact) + Flamerion (`Spirited Feather`, REGEN scaler) + Sparkelf (`Auspicious Bell`).
7. **400% Shield-Break & Anti-Heal:** Waleetle (`Explosive Gloves`, `+400%` Shield DMG) + Hexxin (`Gargantuan Horn`, `-78%` heal/shield) + Jeburst (`Riftbreaker Goggles`, `-70%` heal) + Ekrim (`Vanguard's Whistle`).
8. **0.2s Thunder Field & Banked Nuke:** Fenmane (`Breathbinder Sash`, 8s bank) + Dazmand (`Heartseeker Pendant`, 12-hit Storm) + Besauce (`Auspicious Bell`, `-42%` Lightning RES) + Luminelle (`Spirited Feather`).
9. **Earthquake Claw-Mark & Coral EP:** Grizbo (`Ferocious Fang`, 50% Claw retain) + Coraliz (`Auspicious Bell`, 36 EP Earth loop) + Minespine (`Gargantuan Horn`, 1s Earth pulses) + Bouldus (`Supreme Elixir`).
10. **Dual-Transform + Off-Field Cleanse:** Helion (`Supreme Elixir`) + Lunara (`Vanguard's Whistle`) + Turbo (`Auspicious Bell`, `+30%` Team DMG/BRK) + Gracewing (`Spirited Feather`, bench auto-cleanse).
11. **Turf Seeds + Marching Flask EP Battery:** Leafy (`Seeds of Spring`) + Glameep active (`Marching Flask`, `40%` `+10 EP` at `REGEN > 15`) + Melloblum (`Ferocious Fang`) + Gachapus (`Fission Needles`).
12. **Stationary Cannon & Counter Fortress:** Bailite (`Nature's Breath`, `Cannon Mode`) + Tuckin (`Nature's Breath`, rooted `Draw Nourishment`) + Minespine (`Avenging Gear`) + Coraliz (`Auspicious Bell`).
13. **Infinite Puddle Wind & 0.5s Splash:** Panpanta (`Ferocious Fang`, `0.5s` Splash Shield echoes + ATK exception) + Umbral Thunderstorm Sherro (`Explosive Gloves`, infinite puddles) + Cornet (`Breathbinder Sash`, `+100%` `Leaf Tornado` puddle absorb) + Piopiota (`Miraculous Fleece`, `4×` puddle `Surge` heal).
14. **5-Bounce Owl Heal → Marching Flask EP:** Mesmerowl active (`Marching Flask`, `5×` bounce heals rolling `40%` `+10 EP`) + Gachapus (`Fission Needles`) + Eklue (`Ferocious Fang`) + Sparkelf (`Auspicious Bell`, `+100%` vs shields).
15. **Self-Debuff Flood & Shield Melt:** Dewple (`Omenbone Flute`, `Current Jet` eats *caster's own* `[Water Debuff]`) + Sparkelf (`Auspicious Bell`, `+100%` DMG vs shields) + Waleetle (`Explosive Gloves`, `5×` vs shields) + Piopiota (`Miraculous Fleece`, 4 wet puddles).
16. **Ally-Bounce, 0.2s Counter & 0.3s Web:** Rookey (`Avenging Gear`, `Bouncy Sling` bounces off **allies** + `0.2s` `Ballistic Guard`) + Hypnyto (`Breathbinder Sash`, `0.3s` teleportable feather laser web) + Ekrim (`Vanguard's Whistle`, distance-scaled Crit + BREAK steal) + Gracewing (`Auspicious Bell`, bench auto-cleanse).
17. **Chaos EP-Drain & No-Escape Prison:** Royalby (`Rekindling Feather`, `-10 EP`/switch + `5×` Crown siphon) + Dewple (`Omenbone Flute`, `-60 EP Rapids Dewdrop`) + Mesmerowl (`Auspicious Bell`, `-36%` EP recovery) + Scorchhowl (`Explosive Gloves`, `0-EP` Kick counters & `6m` dash).
18. **Move-Tax Rupture & 7-Pickup Turbo:** Turbo active (`Marching Flask`, `7` healing collectibles rolling `40%` `+10 EP` + `+36%` Dark + `+30%` Team DMG/BRK) + Whirlbite (`Vanguard's Whistle`, move + cast tax) + Hexxin (`Gargantuan Horn`, `Black Hole Domain` pull + `-78%` heal/shield) + Gracewing (`Auspicious Bell`, off-field cleanse + `20 EP` Phantomflies).
19. **[S2] Tempestra Break-Pause & Tidal Echo EP:** Tempestra (`Omenbone Flute`, `Tidal Rhythm` fixed `20%` Crit Rate, `Hold the Note` `2s` Time Stop & Break-timer pause, `On the Record` `35%` True DMG) + Tempelody (`Marching Flask`, `Tidal Echo` `+43.2 EP`/cast off Water crits + `Breaking Wave` puddles) + Gachapus (`Fission Needles`) + Eklue (`Vanguard's Whistle`).
20. **[S2] Self-Harm Shielded-Ice:** Malevsera (`Gargantuan Horn`, `Unmasked` `10%` self-HP drain >50% HP feeding `Vicious Streak` `+50%` BREAK & `Conchkid` `Victory Cry`) + Conchkid (`Ferocious Fang`, `+35%` Team Amp + `+42%` shielded Ice) + Wavwal (`Spirited Feather`, `15%` team shield + `Cold Current` `+36%` EP Regen) + Frostwingel (`Omenbone Flute`).
21. **[S2] Alternating-Skill Earth & 3-Minion Factory:** Jargoyle (`Ferocious Fang`, `Shard by Shard` `+54.6%` Earth Boost) + Jartillary (`Omenbone Flute`, `+25%` form-switch Amp + `-15%` Earth RES) + Stashix (`Gargantuan Horn`, `Gold Rush` `+40%` BREAK + `3` Tressix minions) + Coraliz (`Auspicious Bell`, `36 EP`).
22. **[S2] 20-Stack Steam Furnace Fire DoT Loop:** Streap (`Omenbone Flute`, `Steam Furnace` `20` stacks → `+44.8%` party Fire DoT) + Infergon (`Ferocious Fang`, `12` Fire stacks) + Flamerion (`Spirited Feather`, `12` Fire Ult) + Sparkelf (`Auspicious Bell`).

---

## 7. In-Game "To Test" Dummy & Combat Checklist

*(Interactive version with checkboxes & Log export lives in Tab 6 of [index.html](file:///c:/Users/fox_t/Desktop/New%20folder%20(3)/aniimo/index.html) and [Aniimo-Mechanics-Lab-Portable.html](file:///c:/Users/fox_t/Desktop/New%20folder%20(3)/aniimo/Aniimo-Mechanics-Lab-Portable.html).)*

- [ ] **Rookey `Bouncy Sling` vs `Irisalis` Clones:** Test `Irisalis Shadow` + `Florae Descent` (`+15 Pact` clones) next to a lone dummy and fire `Bouncy Sling`. Check whether Iris Clones count as allied bounce bumpers, whether Rookey bounces back to the boss for multi-hits, and what the missing `"up to [?] times"` cap actually is.
- [ ] **Rookey `Bouncy Sling` vs `Tuckin` `Hummin` Swarm:** Teleport HP-bearing Hummins onto a single target (`Noisy Strikes` / `Haunting Choir`), cast `Bouncy Sling`, and check bounce count + whether allies take damage.
- [ ] **Rookey Ally-Ricochet Friendly Fire Proc:** Bounce `Bouncy Sling` off a teammate wearing `Avenging Gear` or `Minespine` (`+15 Pact Seismic Wave`) to see if allied ricochets trigger Counter Mark (`+30% BREAK` / `50%` `+10 EP`) or `1s` hit shockwaves.
- [ ] **`Floral Rainbow Feather` on `Inferlupa` & `Luminelle` Clones:** Compare EP/Ult gain on `Blazing Wolf Assault` (wolves w/ `[Super Armor]`) and `Swift Retreat` (jellyfish clone) to verify if they trigger Feather `+10` (`+5 EP / +5 Ult`) & `+15` (`+8%` Amp/Crit).
- [ ] **Wind `Leaf Tornado` vs `Sherro +15 Pact` Puddle Lock:** Drop `Hydro Roll` puddles w/ `Sherro +15 Pact` and cast `Leaf Tornado` (`Cornet` / `Tromber`). Verify `+100%` extra damage AND whether puddles remain on the floor when Wind absorbs them.
- [ ] **5-Bounce `Wind Bomb Therapy` & `Seeds of Spring` vs `Marching Flask`:** Test `Mesmerowl`/`Hypnowl` w/ `Marching Flask +15` (`REGEN > 15` = `40%` for `+10 EP`) across 5 return bounces (`5%` team heal each), plus `Leafy` Turf + `Seeds of Spring` (`0.5% HP/s`).
- [ ] **`Piopiota` `Surge` 4-Puddle Heal Math:** Cast `Surf` (`4` puddles) → `Surge` on damaged allies to see if absorbing `4` puddles heals exponentially (`4% × 2⁴ = 64% Max HP`) or linearly (`16%–20%`).
- [ ] **Water Puddles vs `Umbral Glynsera` Ice Stacks:** Spam `Frost Tail Strike` (`1s` CD) w/ `Sugartini` (`Sugarfish Wave`) while standing in `Hydro Roll` / `Surf` puddles to check real-time `[Ice Debuff]` overwrite speed.
- [ ] **`Panpanta` `Splash Shield` `0.5s` Echo & `300%` Crit Cap:** Verify `Panpanta`'s `0.5s` bonus skill hit uses full ATK scaling (`Ferocious Fang` vs empty) and verify `3.00×` (`300%`) Crit DMG clamping with `Melloblum` (`+84%`) + `Heartseeker`.
- [ ] **`Whirlbite` `Serrated Bite` vs Forced Pulls (`Black Hole` / `Guilty Hook`):** Drag a debuffed target `5m` using `Hexxin`'s `Black Hole Domain` or `Ekrim`'s `Guilty Hook` to verify if forced movement triggers the `12.5 Might / 5m` Rupture proc.
- [ ] **`Turbo` `7` Collectibles & `Gracewing` `Phantomfly` vs `Marching Flask`:** Collect `Turbo`'s `7` collectibles (`6% HP` each) while wearing `Marching Flask +15` (`REGEN > 15`) to count independent `+10 EP` procs (`40%` per pickup).
- [ ] **Chaos EP Starvation Stack & `Soft Pudding` (`-50%` Phys):** Test `-60 EP` (`Dewple`) + `-36%` EP regen (`Mesmerowl`) + `-10 EP` switch tax (`Royalby`) + `Soft Pudding` (`-50%` enemy Physical DMG) on live targets.
- [ ] **[S2] `Tempestra` Fixed `20%` Crit Rate vs `Breathbinder` / `Eklue`:** Verify whether `Tidal Rhythm` hard-locks Crit Rate at `20%` (ignoring `+99%` Sash / `+10%` Bell) and whether `Hold the Note`'s Break-timer pause extends teammates' `2.5×` Break window.
- [ ] **[S2] `Malevsera` Self-Drain → `Conchkid` `Victory Cry`:** Confirm whether `Unmasked`'s `10%` self-HP/shield drain per cast counts toward `Conchkid`'s `10`-HP-loss `Victory Cry` trigger.
- [ ] **[S2] `Gachapus` `Bubble Barrage` Crits → `Tempelody` `Tidal Echo`:** Confirm whether rapid Water crits cap `Tempelody`'s `6` Wavenotes for `+43.2 EP` refunds per skill cast.

---

## 8. PvE Chaos Egg Heist Mode Rules & 6 Dedicated Presets

1. **1 Twined Main + 3 Gold-Border Core Assists:** Slot 1 gets its full kit; Slots 2–4 only pop in to cast their fixed **Gold-Border Core Skill** (never Ultimates or Sub-skills).
2. **Feather vs. Bell Reversal on Partners:** `Spirited Feather +15` (`REGEN > 15` = **`20% CDR`**) cuts Partner Core cooldowns deterministically (`20s → 16s`, `15s → 12s`), whereas `Auspicious Bell` on `15s–30s` Partner CDs takes `90s–180s` per 6-cast pity so `20s` Team Luck expires before stacking.
3. **BINI #9 Gear, `0-Durability` Loophole & Season 2 Overhaul (`Crystal Mine Cavern` + Dec 18 AMA):**
   - Purple Epic (`Lv.3 Amp / -70% DR / 100 Dur`) vs. Gold Legendary (`Lv.4 Amp / -90% DR / 120 Dur`); **Basic Attacks, Clones & Ultimates drain `0` Amplifier durability**, Lv. 60 normalization disables flat Held Item stats while scaling unique passives to Legendary, and RV Park `+7% ATK/RES` carries in.
   - **Season 2 Gear & Chips:** S2 Epic/Legendary drops roll a random **Core Attribute (`DPS`, `BREAK`, or `Heal`)** while chips consolidate into **`Skill`, `DPS`, and `Survival`** (S1 gear/chips remain compatible). **Ruins Aniimo Eggs** can now be instant-sold from inventory for **Prismana Shell Shards**.
   - **Crystal Mine Cavern & S2 Umbral Guards:** Runs start flooded; water recedes over time or faster by offering **Tidal Pearls** at Tide Pearl Altars and defeating guards. **Umbral Malevsera** is completely damage-immune and only halts while kept on-screen / in line-of-sight; **Umbral Turbo** (`<50% HP`) summons slowing Nimbi.
   - **Dec 18 Polaris Institute Egg Heist AMA Roadmap:** Confirmed upcoming **shared boss drops**, **weekly loot rescue/recovery**, crystal-wall removal in newer Sanctums, Luck drop-rate clarifications, and **no solo self-revives** (preserving co-op extraction risk).
4. **Untwined Digging (`Command Mode`):** Digging eggs untwines you while your Aniimo guards you in **Attack (Kill)**, **Catch**, or **Defensive/Passive Follow** stance (with manual skill/switch commands still accessible).
5. **Dedicated Egg Heist Presets (`EH-1` to `EH-8` in Team Builder):**
   - **EH-1:** Irisalis (`Floral Rainbow Feather`) + Leafy / Glacy (`Miraculous Fleece`) / Tromber (`Spirited Feather` 20% CDR)
   - **EH-2:** Umbral Glynsera (`Omenbone Flute`) + Sugartini (inheritable `Sugarfish Wave` Core) + Somniwing + Gracewing
   - **EH-3:** Hexxin (`Rekindling Feather` wipe insurance) + Panpanta (`0.5s` `Splash Shield` Core) + Tromber + Leafy
   - **EH-4:** Gachapus (`Fission Needles`) + Luminelle (`+49%` Basic Core) + Eklue (`-21%` Crit RES Core) + Glacy
   - **EH-5:** Umbral Thunderstorm Sherro (`Explosive Gloves`) + Dewple (`+14%` Water Core) + Erlath (`Bubbles` Core) + Gracewing
   - **EH-6:** Lunara (`Vanguard's Whistle` ranged kiter) + Turbo (`+30%` DMG Core) + Somniwing + Glacy
   - **EH-7 [S2]:** Tempestra (`Omenbone Flute` Break-Pause + `35%` True DMG) + Conchkid (`0-EP` `+35%` Amp/`+28%` Ice Core) + Tempelody (`Call and Response` Core) + Eklue (`-21%` Crit RES Core)
   - **EH-8 [S2]:** Malevsera (`Omenbone Flute` HP-drain Ice/Execute) + Conchkid (`Sound the Charge` Core) + Wavwal (`Cold Current` `+36%` Ice EP Core) + Glacy (`Miraculous Fleece`)
   - **EH-9 [My Box]:** `eepyKITTEH` (`Prismana Hypnyto`, `Explosive Gloves` / `Spirited Feather` `20%` CDR) + `Prismana Eklue` (`-21%` Crit RES Core) + `Panpanta` (`Splash Shield` `0.5s` echo Core) + `Somniwing` (`Ethereal Light Wave` Core)

---

## 9. Personal Box Reference & `eepyKITTEH` Audit

- **Portrait & Held Item Bag Lookup:** [ANIIDEX_ICON_GUIDE.md](file:///c:/Users/fox_t/Desktop/New%20folder%20(3)/aniimo/ANIIDEX_ICON_GUIDE.md) indexes all **139** [https://aniidex.com/aniimo/](https://aniidex.com/aniimo/) `UI_PetHead_*.webp` portraits plus Storage 1–5 visual ID notes (including `Prismana Scorchhowl` `4019` vs `Basic Scorchhowl` `1509`, `Prismana Ekrim` `3264`, `Prismana Sparkling Inferlupa` `1099`, `Prismana Malevsera` `2468`, `Prismana Frostwingel` `2814`, `Prismana Sparkelf` `2776`, `Snowfield Umbral Waleetle` `1607`, `Jaguaraun` `1527`, `Grizbo` `1744`, `Prismana Pouchwisp` `2278`, `Prismana Hexxin` `2274`, `Prismana Luminelle` `1630`, `Prismana Scrubbit` `1630`, `Prismana Squashel` `1641`, `Sailor Eko/Eklue`, `Wavwal`) and the **`+15` Held Item Bag Pact Badge Decoder**.
- **Named Top Box Carries:**
  - **`Asmodeus`** (`Prismana + Sparkling Scorchhowl ♀`, Lv.70 `Perfect` `ESTP`, `CP 4019`, `Fire L4`): **3-Crown** `ATK 902 [20]` / `P.DEF 494 [20]` / `REGEN 395 [20]`, `HP 16,756 [19]`, `M.DEF 406 [14]`, `BREAK 372 [14]`, `Ferocious Fang +15` (`Scorchhowl` Pact).
  - **`Leonidis`** (renamed `Helion`, Lv.70 `Perfect` `ENFP`, `CP 3933`, `Light L3`): `ATK 858 [20]` / `REGEN 392 [20]` Crowns, `BREAK 474 [18]`, `HP 17,117 [17]`, `P.DEF 392 [13]`, `M.DEF 390 [10]`, `Ferocious Fang +15` (`Helion` Pact).
  - **`eepyKITTEH ♂`** (`Prismana + Sparkling Hypnyto`, Lv.70 `Perfect` `ISTP`, `CP 3735` w/ bonded `Explosive Gloves +15`, `Wind L4 + Light L3`): `ATK 846 [20]` *(raw without Fang; `933` w/ Fang)* / `REGEN 414 [20]` Crowns, `HP 13,939 [10]`, `BREAK 316 [9]`, `P.DEF 303 [7]`, `M.DEF 274 [5]`.
- **`eepyKITTEH` (`Prismana Hypnyto`, Lv.70 `Perfect` `ISTP`, `933 ATK` / `414 REGEN` Crowns) `calc.js` Ranking (`75` Might `Dazzling Prismglare`, `Eklue` `-35%` Wind RES / `-21%` Crit RES + `3` Feathers = `54%` Crit):**
  - **Explosive Gloves +15:** `3445.2` (`100 EP`) / `3204.9` (`80 EP`) — #1 reliable pick because all 4 skills cost only `20 EP`.
  - **Omenbone Flute +15:** `3701.6` *(only if teammates stack 10+ `[Elemental Debuff]`s)*. **Supreme Elixir +15:** `3461.3` *(`1` Max HP glass cannon)*.
  - **Vanguard's Whistle +15:** `3444.6` `>90% HP` (guaranteed crit), drops `<60% HP` — better worn by `Eklue` on opener swap.
  - **Destiny's Dice +15:** `2737.0` (consistent at any HP%; `0.3s` beam ticks churn 6-hit `150%` ceiling rolls) ≈ **Ferocious Fang +15:** `2735.3` (`982` Eff ATK, needs `>80% HP`).
  - **Breathbinder Sash +15:** `2407.4` (`3149.3` w/ `Tromber +49% Crit DMG`) — trails Dice/Fang because `Hypnyto + Eklue` already starts at `54%` Crit Rate.
- **Box Presets Added:** Team `#23` (`eepyKITTEH Laser Cage`), Team `#24` (`Prismana Stellarys + Irisalis` Double-Clone Loop), and Egg Heist `EH-9` (`eepyKITTEH` Carry). *(Break/Support Effective ATK role formulas remain `(unconfirmed in game)`.)*
- **User Breeding & Variant Plan:**
  - **No Sparkling on Prismanas:** Prismana cannot be imbued and visually hides the Sparkling glow, so Prismanas are slow-farmed natively on good stats without wasting Sparkling imbues.
  - **Umbral & Sparkling Pipeline:** Evolving small Umbrals strips their coat permanently (while keeping `Perfect` stats), so extra low-stage Umbrals serve as stat-inheritance fuel onto target carries—saving **Sparkling imbues** strictly for clean evolved non-Prismana flexes where the shimmer shows clearly.
- **Break-Role ATK vs. BREAK Ratio Quick-Reference (`(unconfirmed in game)`):**
  - **Base formula:** `Effective ATK = ATK + 0.42 × max(0, min(BREAK, 2.2 × ATK) − 0.5 × ATK)`.
  - **Inside the active window (`0.5 × ATK < BREAK < 2.2 × ATK`):** Simplifies to **`0.79 × ATK + 0.42 × BREAK`**. Every `+1` **ATK** gives `+0.79` Effective ATK vs. `+0.42` per `+1` **BREAK** (**`1.88 : 1`** favoring **ATK**).
  - **At/above the `2.2 × ATK` BREAK cap:** Extra `BREAK` adds `0` Effective ATK (toughness bar shred only), while raising **ATK** scales at **`1.714 × ATK`** because it lifts the `2.2×` ceiling.
  - **Practical rule (e.g., `Jaguaraun`):** Keep **`BREAK` around or just under `2.2 × ATK`** (`362 ATK / 527 BREAK` = `507.3` Eff ATK; `2.2×` cap = `796.4`). Push **`ATK` to `16–20` first**, then **`BREAK` to `16–20`** alongside it.
  - **Live Raid Proof (`2026-12-20` — Vilefox's Triple-Crown `Blazen ♂`, `CP 3856`, `Gargantuan Horn +15` w/ `Bolty` Pact):**
    - **Stat Sheet:** Lv. 70 `Perfect` `ESFP` `Prismana + Sparkling` (`Lightning L4 + Dark L3`) with **Triple `20/20` Crowns** in **`BREAK 962`**, **`ATK 617`** *(deliberately crowned despite zero UI thumbs-up on ATK)*, and **`REGEN 395`** (`HP 16,150 [12]`, `P.DEF 404 [18]`, `M.DEF 378 [10]`).
    - **4-Player Raid Scoreboard:** `3P Vilefox` (`Blazen`, `BREAK`) won **Best Strike** with **`1,384,400` BREAK Value** AND **`12,718` Average DPS** (`15,341` Heal), right behind `2P Neon.xxx` (`Prismana Malevsera`, `BREAK`, **Best DPS** at **`14,090` Avg DPS** + **`963,371` BREAK Value**), ahead of `4P Kaoruuu` (`Prismana Frostwingel`, `10,767` DPS / `205,652` BREAK) and `1P Daurei` (`Helion`, `6,724` DPS / `244,971` BREAK).
    - **Takeaway:** Confirms in live raid combat that **investing ATK on a Breaker boosts Break Value (`1.384M`) AND DPS (`12.7k`) simultaneously**. In `calc.js` *(exact formula coefficients unconfirmed in game)*, `617 ATK / 962 BREAK` reaches **`891.5` Effective ATK** (`2.2 × ATK` ceiling = `1,357.4`, so `0` BREAK is clipped even with `Gargantuan Horn +15`), whereas a low-ATK `380 ATK / 962 BREAK` build drops to **`651.3` Effective ATK** (`+61.4%` more post-`260`-DEF hit damage from crowning ATK).

---

## 10. December 2026 Patch & Live Rollout Changelog

- **Season 2 Launch (`2026-12-10` — *Echoes of the Singing Sea Part I*):** Whisperwake Isles (`Sunset Shoals`, `Tidehaze Isle`, `Icewind Coast`, `Frostbound Reaches`), **69 new Aniimo** (`6` species, `10` evolutions, `42` regional/special forms, `10` new Prismanas: `Squashel`, `Eklue`, `Wavwal`, `Streap`, `Scrubbit`, `Jartillary`, `Stashix`, `Stromp`, `Malevsera`, `Frostwingel`), *Crystal Mine Cavern* Sanctum, and RV cap expansion (`23–25`).
- **Patch `v1.2.4168523` (`2026-12-12`):** Fixed **Malevsera** damage-immunity logic, enforced **Omega Stromp** attempt limits, fixed Holo-Battle Sim difficulty unlocks & *Blessed Dewlop* / *Tuckin* maze blockers, optimized *Frostbound Reaches* frame pacing & iOS shaders, and buffed ***Ocean Resonance*** collectible values.
- **Patch `v1.2.4192295` (`2026-12-17`):**
  - **Tempestra (`Cue the Waves`) Balance/Blueprint Change:** Fixed floating mid-air projectile bug and changed the **2nd projectile from homing to free-flying**.
  - **Collision Hitbox Reductions:** Reduced **Frostwingel** (`2.0m/1.0m → 1.8m/0.4m`, plus larger captured visual scale) and **Malevsera** (all 3 forms + Alpha/Smirking/Slumbering/Egg Heist Umbral) collision bodies to stop terrain clipping.
  - **Other Fixes:** Updated Pathfinder *Plushie Pummel* internal blueprint values, fixed unintended Legendary drops in specific Held Item pools, and fixed thawed *Frostbound Reaches* chest despawns & Prismana Egg hatch models.
- **December 18 Live Unlocks & Egg Heist AMA (`2026-12-18`):**
  - **Tempestra Rift Realm Live (`Dec 18, 2026 – Mar 4, 2027`):** Student I+ players gather *Echoes of the Sea* (weekly cap; `99` crafts *Legendary Aniipod: Tempestra*) for Perfect/Sparkling rift catches.
  - **Starfrost Wishes (`Dec 18 – Jan 20, 2027`):** *Starfrost Flowers* shop + *Shining Conchkid Egg*.
  - **Polaris Institute Egg Heist AMA:** Confirmed upcoming **shared boss drops**, **weekly loot recovery**, and **crystal-wall removal** in newer Sanctums (no solo self-revives).
- **December 24 Update Notes (`2026-12-24`, Maintenance Compensation: Glimmer x500):**
  - **Maintenance Window:** Americas `02:00 to 07:00 UTC-4`, Europe `06:00 to 11:00 UTC+0`, APAC `14:00 to 19:00 UTC+8`.
  - **Crystal Cavern Limited-Time Event:** Significantly increased **Legendary chest** spawns inside the Crystal Cavern Sanctum, plus crystal walls adjusted to be less restrictive to player movement during runs/extractions.
  - **Starfrost Invitation & QoL:** 9 Pathfinder spar stages across Astra (clearing all 9 on Advanced unlocks the Starfrost Festival Profile), daily Astra Central Plaza *Guess That Aniimo* mini-game, reduced NPC call interruptions in combat, and cleaner Homeland/RV UI displays.
- **Aniimo Companion Sync (`2026-12-23`, `sync-companion.py`):**
  - Exported **91** detailed FunPlus pets (`vilefox-roster.json`, `vilefox-roster.csv`, `data/vilefox-box.js`) + **4** GEP party slots + **252** GEP storage pets. Confirmed FunPlus `prop_info` and `acquired_property` clockwise order: `[HP, ATK, P.DEF, REGEN, M.DEF, BREAK]`.
  - Verified live in-game `acquired_property` matches Scorchhowl Lv.70 (`CP 4040`): `HP 17409, ATK 902, P.DEF 494, M.DEF 409 (Pot 15), REGEN 395, BREAK 375`. Added missing held items (`Ambusher's Cloak`, `Pearl of the Sea`) and `Irisalis` skills (`Florae Descent`, `Irisalis Shadow`, `Whirling Blossom Rain`).
  - **Stat Growth Reference (`aniimotools.dev`):** `Stat = (floor((base + add) * (1 + 0.008 * Pot) / div * (6 * Lv + 35 + 1.8 * levelBonus) * mult) + flat) * (1 + 0.04 * floor(Pot / 4) + pct)` where `levelBonus(Lv) = a * (3 * a + 20) / 50`, `a = min(max(Lv - 60, 0), 10)` on HP/ATK/P.DEF/M.DEF (`0` on BREAK/REGEN). All role-scaling formulas remain **(unconfirmed in game)**.

---

## 11. Damage Squeeze Cheat Sheet (`calc.js` model — unconfirmed in game)*

**Rule:** Damage multiplies across *separate* buckets, but everything inside the **Additive Amp** bucket just adds up. Fang (`×1.40`) / Gloves (`×1.80` @ 80 EP) already fill Additive, so extra Team Amp is diluted — spread into the other buckets instead.

| Lever (Asmodeus, Fang +15, 1.6× target, 260 DEF) | Gain |
| :--- | :--- |
| Target in Break state (`2.5×`) | **+150%** |
| Crit Rate `+31%` **and** Crit DMG `+49%` | **+33.9%** |
| Trait/Skill bucket `+25%` (e.g. *Scorching Flames* vs countered) | +25.0% |
| Team Amp `+35%` (diluted: only `+19.4%` on eepyKITTEH, full `+35%` on Blazen) | +25.0% |
| Crit Rate `+31%` alone (Eklue `-21%` Crit RES + Bell `+10%`) | +14.8% |
| RES shred `+20%` (folds into element mult) | +12.5% |
| Crit DMG `+49%` alone (Tromber) | +4.7% |
| RV Park OFF | −6.5% |
| Neutral `1.0×` target instead of `1.6×` | **−37.5%** |

| Carry | `Ferocious Fang +15` (Now) | `Explosive Gloves +15` (`80 EP`) | `Omenbone Flute +15` (w/ Debuffs) |
| :--- | :--- | :--- | :--- |
| **`Asmodeus` (`CP 4019`)** | `1,148` | **`1,371` (`+19.5%`)** | **`1,508` (`+31.0%`)** |
| **`Leonidis` (`CP 3933`)** | `1,075` | **`1,277` (`+18.8%`)** | **`1,405` (`+30.7%`)** |

- **Fang is the weakest DPS item** on Asmodeus (`1,148`) and Leonidis (`1,075`) vs Explosive Gloves (`1,371` / `1,277`) or Omenbone Flute (`1,508` / `1,405`, needs teammate debuff stacks). Keep Fang only for its Pact utility.
- **`Blazen` (`CP 3856`): Keep `Gargantuan Horn +15` in Overworld & Raids:** Horn ranks low for Blazen's personal hit damage (`874` vs. `1,483` for `Omenbone Flute` in `calc.js`, unconfirmed in game), **but its job is filling the Break bar faster** (`+20%` BREAK at `BREAK > 15` + `Bolty` Pact `-3 EP` while Overcharged). Opening the **`2.5×` (`+150%`) Break window** for the entire team is worth far more than Blazen's solo hits — backed by your `2026-12-20` raid (`1,384,400` BREAK Value `#1 Best Strike` + `12,718` Avg DPS). *(In PvE Egg Heist `EH-11`, swap `Riftbreaker Goggles +15` onto Blazen for `+20%` `[BREAK]` Crit Rate + `25%` Break crit-refunds against inflated Sanctum Break RES.)*
- **Riftbreaker Goggles' `+20%` Crit Rate only works on `[BREAK]` Aniimo** — wasted on DPS Prismana Stellarys; move it to Blazen / Malevsera.
- **NEW Season 2 Alpha Boss Damage Squeeze (`Alpha Stashix` in Sunset Shoals = 2-for-1 Farm!):**
  - **Alpha Stashix (`Sunset Shoals Coast`, 30/Claim)** drops BOTH **`Vanguard's Whistle`** (`+25% → +30%` **Final DMG** + guaranteed Crit `>90% HP` at `+15` — an untouched multiplicative bucket missing from your `+15` bag!) AND **`Ring of Tidal Surge`** (`+10% ATK` on a Support/REGEN partner + `+2` all 6 Potentials at `+10` + **`+2 ATK & +2 BREAK Potential` fed directly to your active carry at `+15`** — great on `Prismana Sparkelf` / `Prismana Eklue` / `Conchkid` / `Somniwing`, works off-field in both Overworld and Egg Heist; unconfirmed in game).
  - **Alpha Jartillary (`Tidehaze Isle`)** drops **`Waveguard Shield`** (`+8%` Ice Boost + `3` extra Ice Boost stacks while shielded at `+15` for `Prismana Frostwingel` / `Prismana Malevsera`) & **`Ocean's Call`** (`+20%` Crit DMG + chains guaranteed Water crits + `+20%` Final DMG at `+15`, also sold for `30 Echoes of the Sea` in Conch Companionship Shop) (unconfirmed in game).

---

## 12. Season 2 Operation: Egg Heist — PvE Rules & Builds

### 12.1 What's different from Overworld

| Rule | What it means for builds |
| :--- | :--- |
| **Lv. 60 normalization** | Flat Held Item stats (Fang `+0.7 ATK/lvl`, Horn `+0.7 BREAK/lvl`) are dropped — Amp/Final/Crit passives win even harder. |
| **Slot 1 = only piloted fighter** | Slots 2–4 pop in, cast only their **Gold-Border Core Skill**, and leave. Pick partners by Core Skill alone. Held items still work off-field. |
| **Partner CDR > Bell** | `Spirited Feather +15` (`20%` CDR at `REGEN > 15`) beats `Auspicious Bell` on partners (Bell pity takes too long on `15s–30s` CDs). |
| **S2 gear Core Attributes** | Epic/Legendary S2 gear rolls **DPS / BREAK / Heal** — match the core to Slot 1's job. S1 gear still works (no core). |
| **Chips (Skill / DPS / Survival)** | DPS: **Damage Chip** `+5/10/15%` Amp, Armor-Piercing `+10%`. Survival: **Protection** `+5/10/15%` DR, Capacity `+2/3/4` Load, Fortitude. Skill: Blink (10m, `90–120s`), Heal (`7.5%`/0.6s ×6s, breaks on hit), **Weaken** (`-10/20/30%` enemy DMG aura), **Berserk** (3m lifesteal `5–10%`), All-Out Brawl, Boost, Lighting. |
| **0-durability loophole** | Basics, clones & Ultimates drain `0` Amplifier durability. |
| **Faint = lose backpack (Chaos)** | **Never run Supreme Elixir** (1 Max HP) even though the model ranks it #2. |
| **Inflated Sanctum Break resistance** | Breakers need crit-refund (Riftbreaker) + team BRK buffs (Turbo) to open the `2.5×` window. |

### 12.2 Crystal Mine Cavern & S2 Guards

- **Tide:** Starts flooded. Offer **Tidal Pearls** at altars + kill guards to drain faster and open routes/relics.
- **Umbral Malevsera:** Your attacks do **0** damage. Keep her **on screen** (she halts in line-of-sight), stay **> 5m** from her HP-burn pulse, and kite her into **traps or other Umbral guards** — the only things that hurt her. Ranged mains are safer.
- **Umbral Turbo:** Below **50% HP** it summons **slowing Nimbi** — save burst for the 50% mark; bring **Blink/Boost** chips or mobile mains.

### 12.3 Vilefox Box Builds (Slot 1 + 3 Core-Skill Partners)

*(All damage figures: `calc.js` Lv.60 model with Turbo `+30%` + Legendary Damage Chip `+15%` + Eklue `-21%` Crit RES — unconfirmed in game.)* Verify each partner's Gold-Border Core Skill in the Aniilog before committing.

1. **EH-10 · Asmodeus Fire Burst (boss DPS)**
   - **Slot 1:** `Asmodeus` (Prismana Sparkling Scorchhowl) — **Explosive Gloves +15** (`1,885`) or **Omenbone Flute +15** (`2,281` if partners keep debuffs up). Fang drops to `1,550` in EH.
   - **Partners:** `Prismana Sparkelf` (`2776`, `Fire L4`, `HP [20]` / `ATK 674 [20]` Double-Crown, adding `+48%` Fire Boost & `+100%` DMG vs shielded targets), `Prismana Eklue` (`-21%` Crit RES), `Turbo` (`+30%` Team DMG/BRK).
   - **Gear:** DPS-core Attack Amplifier, Legendary Damage Chip, **Berserk Chip** (melee 3m lifesteal), Protection Chip.
2. **EH-11 · Blazen Break Window (stagger carry)**
   - **Slot 1:** `Blazen` — move **Riftbreaker Goggles +15** off Stellarys: `+20%` Crit on `[BREAK]` + Break refund on crit → `1,548` vs Horn `1,348`, with more Break uptime against inflated Sanctum resistance.
   - **Partners:** `Turbo` (`+30%` DMG/BRK), `Prismana Eklue` (crit feeds Riftbreaker refunds), `Somniwing` (EP + heal, keeps bonded Spirited Feather `20%` CDR).
   - **Gear:** BREAK-core Amplifier, Damage Chip, Protection Chip, Weaken Chip.
3. **EH-12 · Prismana Hexxin Control (S-tier S2 main)**
   - **Slot 1:** `Prismana Hexxin` (2274, Dark + Grass) — *Black Hole Domain* CC/zoning; `-78%` enemy shields/heal.
   - **Partners:** `Somniwing` (EP/heal), `Prismana Glameep` (Heritage Amulet shield → team heal), `Prismana Eklue`.
   - **Gear:** Skill chips (Weaken / Heal / Blink) + Protection Chip; Heal or DPS core.
4. **EH-13 · eepyKITTEH Cavern Runner (Malevsera/Turbo-safe ranged)**
   - **Slot 1:** `eepyKITTEH` (Prismana Hypnyto, Wind + Light) — **Explosive Gloves +15** (`1,976`; Omenbone `2,391` with debuffs). Ranged 0.3s feather web keeps you out of Malevsera's 5m pulse.
   - **Partners:** `Prismana Eklue` (`-35%` Wind RES + `-21%` Crit RES — doubles up on Wind), `Turbo`, `Somniwing`.
   - **Gear:** DPS-core Amplifier, Damage Chip, **Boost/Blink Chip** vs Nimbi slows, Protection Chip.
5. **Already in Team Builder:** `EH-1` Irisalis clone loop (S-tier S2 main per community lists) and `EH-9` eepyKITTEH laser cage.
