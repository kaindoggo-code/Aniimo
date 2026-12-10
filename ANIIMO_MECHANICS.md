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
| **Break Effective ATK** | Players assume BREAK replaces ATK | Break Effective ATK = **`ATK + 0.42 × (BREAK − ATK/2)`**, BREAK counted up to **`2.2 × ATK`** (unconfirmed in game).* | All Break-role Aniimo |
| **Unlisted STAB (+10%)** | Not displayed on skill cards | Casting a skill matching the Aniimo's own element grants a hidden **`1.1×` (+10%)** Same-Type Attack Bonus. | All matching-element skills |
| **Hidden Multiplier Buckets** | Generic "Damage Up" / "RES Down" phrasing | **Resistance shred** folds directly into the **Elemental Type multiplier**, while **Trait & Skill boosts** sit in their own **separate Final Damage bucket** rather than diluting Additive Damage Amp. | All combat skills & traits |
| **Non-Linear Debuff Decay & Terrain Sabotage** | Assumes steady tick-down & isolated elements | Higher debuff counts decay faster; `>5` Ice unlocks Biting Wind Crit; natural water ticks Water Debuff and can disrupt Ice setups. | **Glynsera**, **Infergon**, **Magmarex**, **Sherro** |
| **Basic-Attack Tag Inheritance & Clone Cancel** | Active skills look unaffected by Basic items | `Bubble Barrage` (**Gachapus**) and `[Overcharged]` `Thunder Rush Claw` (**Jaguaraun**) count as **Basic Attack Damage**. Conversely, casting actives too fast deletes **Stellarys** clones. | **Gachapus**, **Popapus**, **Jaguaraun**, **Stellarys** |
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
| **BINI #9 `0-Durability`, Lv.60 Norm & 3 Dig Modes** | Wastes durability & stacks flat stats/Break | Purple (`Lv.3 Amp / -70% DR / 100 Dur`) & Gold (`Lv.4 Amp / -90% DR / 120 Dur`) lose `0` Amplifier durability on Basics/Clones/Ults; Lv.60 disables flat Held Item stats while scaling passives to Legendary; untwined digging uses Command Mode (`Attack/Kill`, `Catch`, `Passive Follow`). | Operation: Egg Heist |

---

## 2. Core Caps & Breakpoints Breakdown (33 Tracked in Lab)

| Source / System | Hard Cap / Max Value | Bucket / Type | Condition / Limit |
| :--- | :--- | :--- | :--- |
| **RV Park (Combined)** | +7% ATK & +7% RES (all 9 elements) | Elemental Buff | 1 Regular (+2%) + 1 Pure (+5%) per element; 18/18 Essences max per platform (90 regular + 90 pure gems) |
| **RV Park Timer & Orders** | 3 hr duration / 5 free refreshes/day | Utility | 10s sit to claim; sitting on another chair overwrites (no cross-player stacking); 0.7% orange-order gem rate at RV 7 |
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

## 3. All 26 Held Items Reference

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
- **Fission Needles (Additive / Basic):** `50%` chance for **2× Basic Attack** damage + **+1 EP** (`+10`) + **+30% Basic Amp** at full EP (`+15`). Hijacked by skills tagged Basic Attack Damage!
- **Riftbreaker Goggles (Break):** Crit restores `30% BREAK` (or `+30%` BREAK DMG if bar full); `[BREAK]`-role at `+15` gains `+20%` Crit Rate + Break-state Final DMG boost.
- **Marching Flask (Energy / Utility — 5th `>15` Doubler):** Restores `1.4% Max HP / 10m moved`; `+10`: **`+2 REGEN Pot`**; `+15`: `20%` chance for **`+10 EP`** on ANY HP recovery trigger (**doubles to `40%` if `REGEN > 15`**).
- **Echoing Grimoire (Additive):** `+5%` DMG per consecutive same-skill cast (max 5 = `+25%`) + `+15%` at 3+ casts (`+10`) + Crit Rate (`+15`). Casting any other skill resets stacks.
- **Avenging Gear (Break):** Described effect: Counter Mark increases next BREAK damage by +30% (`+15`: `50%` chance for `+10 EP`). Calculator implementation: applies +30% BREAK stat before the Break-role formula; does not simulate hit triggering, mark consumption/reset, or EP gain. Actual game behavior unverified.
- **Capacitous Battery (Energy / Utility):** `+30%` Ultimate DMG + `10%` Ult refund (`+10`) + `+30%` UP gain efficiency for `10s` (`+15`).
- **Miraculous Fleece (Defensive / Heal):** `+6%` Healing + transfers excess overhealing to lowest-HP teammate (can trigger teammate `Marching Flask` rolls).
- **Rekindling Feather (Defensive):** Auto-revives once with up to `20%` Max HP + restores EP/Ult (`+15`) — Chaos Egg Heist anti-wipe insurance.
- **Heritage Amulet (Defensive):** Grants `4%–6%` Max HP shield after hits; unbroken shield converts into team heal (`0.06 HP` trap with `Supreme Elixir`).
- **Lightning Needle (Defensive):** `2%` Max HP passive Lightning aura within `3m` + DR/taunt (`+15`) — melee `3m` range, breaks with `Supreme Elixir` `1` HP.
- **Nature's Breath (Defensive):** Standing still `3s` grants **`25% Damage Reduction`** + periodic HP recovery on skill casts; breaks on move/dash (built for **Bailite** / **Tuckin**).
- **Seeds of Spring (Utility):** Restores `0.5% Max HP/s` while standing on Turf (`Leafy` Turf trigger → continuous `Marching Flask` EP rolls).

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

---

## 8. PvE Chaos Egg Heist Mode Rules & 6 Dedicated Presets

1. **1 Twined Main + 3 Gold-Border Core Assists:** Slot 1 gets its full kit; Slots 2–4 only pop in to cast their fixed **Gold-Border Core Skill** (never Ultimates or Sub-skills).
2. **Feather vs. Bell Reversal on Partners:** `Spirited Feather +15` (`REGEN > 15` = **`20% CDR`**) cuts Partner Core cooldowns deterministically (`20s → 16s`, `15s → 12s`), whereas `Auspicious Bell` on `15s–30s` Partner CDs takes `90s–180s` per 6-cast pity so `20s` Team Luck expires before stacking.
3. **BINI #9 Gear & `0-Durability` Loophole:** Purple Epic (`Lv.3 Amp / -70% DR / 100 Dur`) vs. Gold Legendary (`Lv.4 Amp / -90% DR / 120 Dur`); **Basic Attacks, Clones & Ultimates drain `0` Amplifier durability**, Lv. 60 normalization disables flat Held Item stats while scaling unique passives to Legendary, Break resistance is heavily inflated, and RV Park `+7% ATK/RES` carries in.
4. **Untwined Digging (`Command Mode`):** Digging eggs untwines you while your Aniimo guards you in **Attack (Kill)**, **Catch**, or **Defensive/Passive Follow** stance (with manual skill/switch commands still accessible).
5. **Dedicated Egg Heist Presets (`EH-1` to `EH-6` in Team Builder):**
   - **EH-1:** Irisalis (`Floral Rainbow Feather`) + Leafy / Glacy (`Miraculous Fleece`) / Tromber (`Spirited Feather` 20% CDR)
   - **EH-2:** Umbral Glynsera (`Omenbone Flute`) + Sugartini (inheritable `Sugarfish Wave` Core) + Somniwing + Gracewing
   - **EH-3:** Hexxin (`Rekindling Feather` wipe insurance) + Panpanta (`0.5s` `Splash Shield` Core) + Tromber + Leafy
   - **EH-4:** Gachapus (`Fission Needles`) + Luminelle (`+49%` Basic Core) + Eklue (`-21%` Crit RES Core) + Glacy
   - **EH-5:** Umbral Thunderstorm Sherro (`Explosive Gloves`) + Dewple (`+14%` Water Core) + Erlath (`Bubbles` Core) + Gracewing
   - **EH-6:** Lunara (`Vanguard's Whistle` ranged kiter) + Turbo (`+30%` DMG Core) + Somniwing + Glacy


