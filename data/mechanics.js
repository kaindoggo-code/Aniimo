(function (global) {
  const DB = (global.ANIIMO_DB = global.ANIIMO_DB || {});

  DB.capsTable = [
    {
      source: "RV Park (Combined)",
      hardCap: "+7% ATK & +7% RES (all 9 elements)",
      bucket: "Elemental Buff",
      condition: "1 Regular (+2%) + 1 Pure (+5%) per element; 18/18 Essences max per platform (90 regular + 90 pure gems)."
    },
    {
      source: "RV Park Timer & Orders",
      hardCap: "3 hr duration / 5 free refreshes/day (RV Cap 25 in S2)",
      bucket: "Utility",
      condition: "Requires 10s sit to claim; sitting on another chair overwrites (no cross-player stacking). 0.7% orange-order gem rate at RV 7; Season 2 expands RV levels to 23-25 ahead of Starfrost Ode."
    },
    {
      source: "Held Item Enhancement",
      hardCap: "+15 max level (+20% Legendary base)",
      bucket: "Global Cap",
      condition: "Rare caps +5; Epic caps +10 (Tier 1 + +2 Potential on stat items); Legendary caps +15 (Tier 2 + Family Pact w/ 10 Marks of the Strong)."
    },
    {
      source: "Potential Doubling",
      hardCap: "> 15 Potential (strictly above 15)",
      bucket: "Breakpoint",
      condition: "Doubles +15 Tier 2 bonus on Fang, Feather, Horn, and Shell (14 base + 2 at +10 = 16 clears it)."
    },
    {
      source: "Explosive Gloves",
      hardCap: "~95% Total Damage Amp",
      bucket: "Additive",
      condition: "+20% base (+15 Legendary) + 7.5% per 10 EP at +10 (5% base); +15 gives 10% chance for 0 EP cost."
    },
    {
      source: "Supreme Elixir",
      hardCap: "+50% Core / +80% Max Final DMG",
      bucket: "Multiplicative",
      condition: "Caps Max HP at 1; excludes Support Aniimo. +10 gives +1% per 500 HP lost (max +15%); +15 gives +1% per 25 DEF (max +15%)."
    },
    {
      source: "Ferocious Fang",
      hardCap: "+40% Total Damage Amp",
      bucket: "Additive",
      condition: "+20% base + 20% Tier 2 (ATK Potential > 15); +0.7 ATK/lvl."
    },
    {
      source: "Finisher Bell",
      hardCap: "+30% Core / +50% Max Final DMG",
      bucket: "Multiplicative",
      condition: "Target below 30% HP; +10 adds +5% per 5% HP lost (max +20%); +15 executes non-Omega <10% HP or guarantees Crit vs Omega."
    },
    {
      source: "Vanguard's Whistle",
      hardCap: "+25% Core / +30% (>90% HP) Final DMG",
      bucket: "Multiplicative",
      condition: "Target above 70% HP (60% at +10); +15 grants +30% Final DMG & guaranteed Crit above 90% HP."
    },
    {
      source: "Heartseeker Pendant",
      hardCap: "+30% Crit DMG / 100% proc / Inf Crit pity",
      bucket: "Crit Scaling",
      condition: "+10 guarantees 10-Might crit proc (50%->100%); +15 adds +5% Crit DMG/crit (max 6 stacks) & +10% Crit Rate/non-crit (uncapped)."
    },
    {
      source: "Floral Rainbow Feather",
      hardCap: "+30% Clone DMG + 24% Amp/Crit",
      bucket: "Summon / Clone",
      condition: "+10 gains +5 EP & +5 Ult per clone summon; +15 grants +8% Amp & +8% Crit Rate per active clone (max 3)."
    },
    {
      source: "Spirited Feather",
      hardCap: "+20% Cooldown Reduction",
      bucket: "CDR",
      condition: "REGEN Potential > 15; +0.7 REGEN/lvl. Only active on-field REGEN generates party EP."
    },
    {
      source: "Gargantuan Horn",
      hardCap: "+20% BREAK",
      bucket: "Break",
      condition: "BREAK Potential > 15; +0.7 BREAK/lvl."
    },
    {
      source: "Giant Tortoise Shell",
      hardCap: "+15% DMG Reduction per type",
      bucket: "Defensive",
      condition: "+10% all + 5% Physical (P.DEF > 15) + 5% Magic (M.DEF > 15); +0.7 P.DEF & M.DEF/lvl."
    },
    {
      source: "Auspicious Bell",
      hardCap: "+10% Team Crit Rate / 5-Cast Pity",
      bucket: "Energy / Utility",
      condition: "20% on cast for +5 EP; +10 guarantees proc after 5 misses; +15 adds +5 EP & +2% Team Crit Rate Luck stack (max 5, 20s)."
    },
    {
      source: "Break-Role Scaling",
      hardCap: "ATK + 0.42 × (BREAK − ATK/2)*",
      bucket: "Role Rule",
      condition: "Break Aniimo: Effective ATK = ATK + 0.42 × (BREAK − ATK/2), BREAK counted up to 2.2×ATK (unconfirmed in game).*"
    },
    {
      source: "Support / Heal / REGEN Level Scaling",
      hardCap: "7 × min(Level,60) + 0.3 × ATK, or ATK if higher (unconfirmed in game).*",
      bucket: "Hidden Term",
      condition: "Most Support/Heal/REGEN Aniimo scale off 7 × min(Level,60) + 0.3 × ATK, or ATK if higher (unconfirmed in game).*"
    },
    {
      source: "Hidden REGEN Scalers",
      hardCap: "Follows Support rule*",
      bucket: "Hidden Exception",
      condition: "Somniwing and Flamerion follow 7 × min(Level,60) + 0.3 × ATK, or ATK if higher (unconfirmed in game).*"
    },
    {
      source: "Support ATK Exceptions",
      hardCap: "Scales off ATK (Unlisted)",
      bucket: "Hidden Exception",
      condition: "Tromber, Luminelle, Eklue, Melloblum, and Panpiota randomly ignore Support level scaling and scale off ATK anyway."
    },
    {
      source: "Resistance Shred Bucket",
      hardCap: "Folds into Elemental Type Mult",
      bucket: "Hidden Bucket",
      condition: "Elemental/RES shred modifies the Elemental Type multiplier directly rather than Damage Amp."
    },
    {
      source: "Trait & Skill Boost Bucket",
      hardCap: "Separate Final Damage Bucket",
      bucket: "Hidden Bucket",
      condition: "Aniimo trait & skill boosts sit in their own Final Damage bucket instead of diluting Additive Damage Amp."
    },
    {
      source: "Global Crit Damage Cap",
      hardCap: "300% (3.0x) Crit Multiplier",
      bucket: "Combat Cap",
      condition: "Base 10% Crit Rate / 150% (1.5x) Crit DMG; hard clamped by min(3.0, critMult)."
    },
    {
      source: "Defense Mitigation Floor",
      hardCap: "90% Max Mitigation (10% Floor)",
      bucket: "Combat Cap",
      condition: "DEF subtracts linearly (finalAtk - DEF) but never reduces effective attack below 10%."
    },
    {
      source: "Break Stun & Level Penalty",
      hardCap: "250% (2.5x) Break Vulnerability",
      bucket: "Combat Rule",
      condition: "Broken targets take 2.5x damage (Alphas auto-crit). Under-leveled Breakers deal 50% toughness at -10 lvls and 10% at -20+ lvls."
    },
    {
      source: "Party Energy & REGEN Cap",
      hardCap: "5x Max Energy Recovery Speed",
      bucket: "Energy Rule",
      condition: "EP is shared globally; ONLY the active on-field Aniimo's REGEN stat contributes."
    },
    {
      source: "ChillBeanz Tea Party (Hidden)",
      hardCap: "+4 Permanent +1 Potential Max",
      bucket: "Hidden Term",
      condition: "2% chance per same-element companion interaction (18:00-02:00 server); max 5 checks/day, 1 hit/day, +4 total per Aniimo. Can push 15 -> 16 natively."
    },
    {
      source: "Elemental Debuff Stacks",
      hardCap: "20 Stacks Max (Non-Linear Decay)",
      bucket: "Combat Rule",
      condition: "Stacks shred matching elemental RES; higher stack counts decay faster. Water terrain ticks Water Debuff and can interfere with Ice setups."
    },
    {
      source: "Out-of-Battle Catch Multiplier",
      hardCap: "Up to 6x Status (Bait/Sleep/Nurture)",
      bucket: "Utility",
      condition: "Out-of-battle catch uses Base * Aniipod * Level * Backstab * Status (eating/asleep/Nurture Tumbler up to 6x), skipping HP chipping."
    },
    {
      source: "Panpanta Splash Shield",
      hardCap: "+1 Extra Skill Hit / 0.5s ICD",
      bucket: "Hidden Kit Quirk",
      condition: "While Panpanta's 11% Max HP Water Shield is active (15s), every skill hit deals 1 additional skill-damage instance (0.5s ICD)."
    },
    {
      source: "Sparkelf Leaping Sparks",
      hardCap: "+100% DMG vs Shielded Targets",
      bucket: "Anti-Shield",
      condition: "Affected enemies take +100% increased damage while shielded for 20s; stacks alongside Waleetle's +400% Shield DMG & Hexxin -78% shields."
    },
    {
      source: "Owl Wind Bomb Therapy",
      hardCap: "5 Bounces = 25% Team Max HP Heal",
      bucket: "Heal / Proc Loop",
      condition: "10 EP skill bounces up to 5 times between target and Hypnowl/Mesmerowl, healing the team 5% Max HP per return bounce (5 HP-recovery ticks)."
    },
    {
      source: "Range-Inverted & Max-Range Kits",
      hardCap: "+50% DMG (Flamerion) / +30% Crit (Ekrim)",
      bucket: "Hidden Kit Quirk",
      condition: "Trick Fire Ring deals up to +50% DMG the farther the target is; Ekrim Shadow Avatar gains 0%-30% Crit Rate the farther away the target is."
    },
    {
      source: "Breaker Basic ATK Threshold",
      hardCap: "150% BREAK vs 100% Standard",
      bucket: "Hidden Term",
      condition: "Breaker-tagged basic ATK skills (0.3s CD, 0 EP) deal 150% BREAK instead of 100%, including Wind Magical Ranged Tubster."
    }
  ];

  DB.hiddenTerms = [
    {
      term: "Secret Level Scaling on Supports",
      category: "Hidden Role Scaling",
      tooltipTrap: "Stat screen displays ATK like a normal unit, implying ATK gear improves Support/Heal damage.",
      realMechanic: "Most Support, Heal, and REGEN Aniimo compute Effective ATK as 7 × min(Level,60) + 0.3 × ATK, or ATK if higher (unconfirmed in game).*",
      affectedUnits: "Most Support, Heal, and REGEN Aniimo (except the listed exceptions)."
    },
    {
      term: "Hidden REGEN Scalers",
      category: "Unlisted Stat Override",
      tooltipTrap: "Tooltips do not state that REGEN directly drives offensive damage output.",
      realMechanic: "Somniwing and Flamerion follow the Support/Heal/REGEN rule: 7 × min(Level,60) + 0.3 × ATK, or ATK if higher (unconfirmed in game).*",
      affectedUnits: "Somniwing, Flamerion"
    },
    {
      term: "Unlisted Support ATK Exceptions",
      category: "Unlisted Role Override",
      tooltipTrap: "Nothing on the stat screen warns you which Supports break the standard Support scaling rule.",
      realMechanic: "A handful of Support/non-DPS units (Tromber, Luminelle, Eklue, Melloblum, Panpiota) scale off ATK directly when ATK exceeds the level-based floor (unconfirmed in game).*",
      affectedUnits: "Tromber, Luminelle, Eklue, Melloblum, Panpiota"
    },
    {
      term: "Break Effective ATK & Live ATK -> BREAK Proof",
      category: "Hidden Comparison",
      tooltipTrap: "Training UI only puts thumbs-up icons on BREAK and REGEN for Breakers, leading players to dump ATK.",
      realMechanic: "Live Raid Proof (2026-12-20): Triple-Crown Lv.70 Blazen (617 ATK [20] / 962 BREAK [20] / 395 REGEN [20], CP 3856) hit 1,384,400 BREAK Value (#1 Best Strike) + 12,718 Avg DPS alongside 2P Prismana Malevsera (14,090 DPS / 963,371 BREAK Value), confirming ATK directly drives Break output & Breaker DPS. Modeled Break Effective ATK = ATK + 0.42 × (BREAK − ATK/2), BREAK counted up to 2.2×ATK (exact formula coefficients unconfirmed in game).*",
      affectedUnits: "All Break-role Aniimo (Blazen, Malevsera, Inferlupa, Ekrim, Hexxin, Magmarex, Minespine, Helgon, Pomawk, Shrubclaw)"
    },
    {
      term: "Unlisted STAB (+10%)",
      category: "Hidden Multiplier",
      tooltipTrap: "Not shown in skill tooltips.",
      realMechanic: "Casting a skill whose element matches the Aniimo's own element grants a silent 1.1x (+10%) Same-Type Attack Bonus.",
      affectedUnits: "All Aniimo matching skill element"
    },
    {
      term: "Hidden Multiplier Buckets (RES Shred & Trait/Skill Boosts)",
      category: "RO-Style Bucket Separation",
      tooltipTrap: "Tooltips phrase everything like generic 'Damage Up' or 'Defense/Res Down'.",
      realMechanic: "Resistance shred folds directly into the Elemental Type multiplier, while Aniimo trait and skill boosts sit in their own separate Final Damage bucket rather than diluting Additive Damage Amp.",
      affectedUnits: "All combat calculations"
    },
    {
      term: "Non-Linear Debuff Decay & Terrain Sabotage",
      category: "Hidden Status Rule",
      tooltipTrap: "Players assume 20 Elemental Debuff stacks tick down steadily and elements don't fight each other.",
      realMechanic: "Higher stack counts decay faster (requiring continuous application), >5 Ice stacks unlock passives like Biting Wind/Frostbite Sunder, 10 Fire stacks trigger Overflowing Energy Orbs, and standing in natural water applies Water Debuff that can disrupt Ice setups.",
      affectedUnits: "Glynsera, Infergon, Magmarex, Sherro, and all stackers"
    },
    {
      term: "Basic-Attack Tag Inheritance & Clone Cancel",
      category: "Hidden Kit Quirk",
      tooltipTrap: "Active skills look unaffected by Basic Attack items, and fast casting looks like free DPS.",
      realMechanic: "Bubble Barrage (Gachapus — verified live in gahapustest.mp4: Fission Needles 2x spikes 620->1240/1860, 1002->2003/3004, 1416->2832 & EP orb recovery 4->7 during channel; Rigged Draw locked out mid-channel) and Overcharged Thunder Rush Claw (Jaguaraun — unverified live) count as Basic Attack Damage. Conversely, casting actives too fast on Stellarys deletes active clones.",
      affectedUnits: "Gachapus, Popapus, Jaguaraun, Stellarys"
    },
    {
      term: "Out-of-Battle Bait/Sleep/Backstab Catch Formula",
      category: "Hidden World Mechanic",
      tooltipTrap: "Players assume you always need to fight and lower HP to catch rare spawns.",
      realMechanic: "Outside battle uses Backstab * Status (eating bait, sleeping, or Nurture Tumbler up to 6x) instead of HP %, while Sparkling Cube guarantees 100% catch + Perfect Potential.",
      affectedUnits: "All wild catches & Whisperwake / Idyll exploration"
    },
    {
      term: "Inheritable Swaps, Off-Field Turrets & Switch Taxes",
      category: "Swap / Off-Field Loop",
      tooltipTrap: "Buffs look self-only until you notice 'inheritable' or off-field switch triggers buried in skill text.",
      realMechanic: "Sugartini's [Sugarfish Wave] is inheritable for 30s—swapping into Glynsera keeps spawning Sugarfish (+2 Ice Debuff every 2s, max 6) off Glynsera's skills. Royalby's Queen's Domain fires every 0.5s when a switched-in Wind unit casts, while Puff Lightshot drains 10 EP whenever an enemy switches.",
      affectedUnits: "Sugartini, Royalby, Gracewing (bench auto-cleanse)"
    },
    {
      term: "Self-Debuff Eating, Ally Ricochet & Distance Inversion",
      category: "RO-Style Weird Condition",
      tooltipTrap: "Players cleanse their own debuffs, expect skills to ignore teammates, or assume melee skills work point-blank.",
      realMechanic: "Dewlop/Dewple's Current Jet consumes 2 stacks of the caster's OWN [Water Debuff] for +50% Might. Rookey's Bouncy Sling intentionally ricochets off allied Aniimo to extend chains. Ekrim's melee Shadow Avatar gains 0%-30% Crit Rate the FARTHER the target is, matching Flamerion's +50% distance scaling on Trick Fire Ring.",
      affectedUnits: "Dewlop, Dewple, Rookey, Ekrim, Sparki, Flamerion"
    },
    {
      term: "0.2s-0.5s ICD Hit-Spam & Multi-Bounce Heal Triggers",
      category: "Internal Cooldown Abuse",
      tooltipTrap: "Low single-hit Might numbers hide rapid multi-trigger internal cooldowns (ICDs).",
      realMechanic: "Helmut/Rookey Ballistic Guard & Fenmane Thunder Field trigger every 0.2s; Hypnyto links 3 feathers into a 0.3s-tick laser polygon that Featherblade Chase can relocate under a target; Panpanta Splash Shield echoes every skill hit at 0.5s ICD; Melloblum Thorny Blessing spawns Grass-Crit thorns every 0.5s; Owl Wind Bomb Therapy bounces up to 5 times for 5 separate team heals (feeding Marching Flask's 40% +10 EP proc).",
      affectedUnits: "Helmut, Rookey, Fenmane, Hypnyto, Panpanta, Melloblum, Hypnowl, Mesmerowl"
    },
    {
      term: "Anti-Shield Stacking & Level-Scaled BREAK",
      category: "Shield & Break Override",
      tooltipTrap: "Enemies with shields look tanky unless you stack shield-punish multipliers and anti-shield debuffs.",
      realMechanic: "Sparkelf's Leaping Sparks makes shielded targets take +100% increased damage for 20s—layering with Waleetle's +400% (5x) Shield DMG, Glameep's 80% shield steal (Underflow Surge), and Hexxin's -78% shield gain. Meanwhile Helion's Holy Storm and Lunara's Lunar Eclipse scale BREAK damage off Aniimo Level directly.",
      affectedUnits: "Sparkelf, Waleetle, Glameep, Hexxin, Helion, Lunara"
    },
    {
      term: "Cross-Element Puddle Stealing & Turf Upgrades",
      category: "Terrain Cross-Over",
      tooltipTrap: "Water puddles look like a Water-only mechanic while Turf looks purely defensive.",
      realMechanic: "Wind units (Chirpi, Tromber, Cornet, Tubster) cast Leaf Tornado to absorb nearby water puddles for +100% extra damage; Piopiota's Surge absorbs up to 4 puddles to double healing per puddle (and Dark Tide gains extra 15% BREAK DR stacks); Sherro +15 Pact stops puddle consumption. Meanwhile Leafy's Vitality Blooms upgrades Turf directly alongside Seeds of Spring.",
      affectedUnits: "Chirpi, Tromber, Cornet, Tubster, Piopiota, Sherro, Leafy"
    },
    {
      term: "Tooltip Mismatches, 200-Ult Skills & Secret 150% BREAK",
      category: "Hidden Label Quirk",
      tooltipTrap: "Healing skill names, basic attack numbers, and Sleep tooltips don't always match what they actually do.",
      realMechanic: "Gracewing/Flutternym's 'Wind of Regeneration' is categorized as Heal but actually grants a 12% Max HP Shield (Wind of Rejuvenation does the healing). Somniwing's Hypnotic Spores Sleep is completely ineffective vs Grass-type Aniimo. Breaker basic ATKs deal 150% BREAK (even Wind Magical Ranged Tubster), and 200-Ult nukes exist (Rock Smash 260, Florae Descent 240, Ironclad Armament 220).",
      affectedUnits: "Gracewing, Flutternym, Somniwing, Tubster, Grizbo, Irisalis, Pawney"
    },
    {
      term: "Move + Cast Dual-Tax & Forced-Movement Rupture",
      category: "DotA-Style Action Tax",
      tooltipTrap: "Two separate skills on Whirlbite punish completely opposite player inputs.",
      realMechanic: "Whirlbite's Serrated Bite deals 12.5 Might every time the target moves 5m for 10s, while Bone-Splitting Bite deals 12.5 Might every time they basic attack or cast a skill. Stand still and attack -> punished; kite or dodge 5m -> punished (check if Black Hole Domain / pulls proc it!).",
      affectedUnits: "Whirlbite, paired with Hexxin / Ekrim / Pawney pulls"
    },
    {
      term: "Chaos EP Prison, Switch Tax & 0-EP Kick Counters",
      category: "Chaos / PvPvE Control",
      tooltipTrap: "Overworld dummy builds ignore EP drain and swap punishments, which dominate Chaos Egg Heist.",
      realMechanic: "Dewple Rapids Dewdrop pulls and drains -10 EP/s for 6s (-60 EP); Royalby All Shall Bow drains 8-12 EP/s from 5 targets + 3s stun while Puff Lightshot deducts -10 EP on enemy switch; Mesmerowl cuts EP recovery -36%; Water Tornado drains -4 EP/hit; Scorchhowl's 0-EP dodge Kicks inflict 8s Lockdown (Pebble) or 5s Paralysis (Lightning).",
      affectedUnits: "Dewple, Dewlop, Royalby, Mesmerowl, Cornet/Tromber, Scorchhowl"
    },
    {
      term: "Anti-Jump Zones, 7-Pickup Collectibles & Solo-Target Double Heal",
      category: "Hidden Environment & Pickup Math",
      tooltipTrap: "Jump disables, pickup orbs, and 1-target heal doublers look like fluff text until stacked.",
      realMechanic: "Sugarslime's Sugary Gravity slows 50% and BLOCKS jumping for 2s before pulling; Sugartini's Soft Pudding cuts enemy Physical DMG dealt by 50% for 8s; Turbo shakes 7 collectibles (6% HP each = potential Marching Flask ticks); Fragrancier/Dewy Withering Bloom doubles team healing (5% -> 10%) when only 1 target is in range.",
      affectedUnits: "Sugarfish, Sugarslime, Sugartini, Turbo, Fragrancier, Dewy"
    },
    {
      term: "Egg Heist 1-Main + 3 Core-Skill Partner Rule (Feather vs Bell Flip)",
      category: "PvE Chaos Egg Heist",
      tooltipTrap: "Overworld players assume Slots 2-4 can swap in to cast 100-Ult buffs and wear Auspicious Bell.",
      realMechanic: "In Egg Heist & Interlink, Slot 1 is your ONLY piloted fighter; Slots 2-4 strictly cast their fixed Gold-Border Core Skill (blocking 100-Ults like Pudding Storm, Electric Dance Frenzy & Rose Garden). Spirited Feather +15 (20% CDR) cuts Partner Core cooldowns by 20%, whereas Auspicious Bell on 15s-30s Partner CDs takes 90s-180s per 6-cast pity so 20s Luck stacks expire before stacking!",
      affectedUnits: "All Slots 2-4 Egg Heist & Holo-Battle Interlink Partners"
    },
    {
      term: "BINI #9 0-Durability, S2 Core Attributes & Crystal Mine Cavern",
      category: "Egg Heist Gear & AI",
      tooltipTrap: "Players burn Amplifier durability spamming skills, attack immune Umbral Malevsera guards, or manually hatch trash Ruins Eggs.",
      realMechanic: "Basic Attacks, Clones & Ultimates drain 0 Amplifier durability; Lv.60 normalization disables flat Held Item stats while scaling passives to Legendary. S2 Epic/Legendary gear rolls random Core Attributes (DPS / BREAK / Heal) with Skill/DPS/Survival chips, Ruins Eggs instant-sell for Prismana Shell Shards, Crystal Mine Cavern starts flooded (recedes via timer or Tidal Pearls at Altars), Umbral Malevsera guard is damage-immune (halts only while kept on-screen in line-of-sight), and Umbral Turbo (<50% HP) spawns slowing Nimbi.",
      affectedUnits: "All Operation: Egg Heist S2 loadouts, Crystal Mine Cavern & BINI #9 modules"
    },
    {
      term: "[Season 2] Tempestra Fixed 20% Crit Rate Trap & Break-Timer Pause",
      category: "Season 2 Hidden Trait",
      tooltipTrap: "Players stack Auspicious Bell or Breathbinder Sash Crit Rate on Tempestra because she's a Water Keepsake DPS.",
      realMechanic: "Tidal Rhythm fixes Tempestra's Crit Rate at 20% (+40% bonus Crit DMG), potentially wasting Crit Rate gear/buffs—only Slow the Tempo (4 Notes) and Hold the Note (200 Ult, 2s Time Stop + Break-state timer pause) bypass it with guaranteed crits while On the Record deals 35% True DMG.",
      affectedUnits: "Tempestra (S2 Keepsake)"
    },
    {
      term: "[Season 2] Explicit ATK/REGEN Support Caps & Self-Harm Shield Loop",
      category: "Season 2 Scaling & Synergy",
      tooltipTrap: "Season 2 supports list percentages like 20%-35% or 24%-36% without showing the stat math at a glance.",
      realMechanic: "Conchkid (+1.88%/100 ATK up to 35% Amp), Jargoyle (+0.45%/100 ATK per shard up to +54.6% Earth), Streap (+0.12%/100 ATK per Fire stack), and Tempelody/Wavwal (+2.00%/2.40% per 100 REGEN) explicitly scale buff caps off ATK or REGEN. Malevsera's Unmasked 10% self-HP drain feeds Conchkid's Victory Cry (10 ally HP losses) & Vicious Streak (+50% BREAK).",
      affectedUnits: "Conchkid, Jargoyle, Tempelody, Wavwal, Streap, Malevsera"
    },
    {
      term: "[Dec 2026 Patches] v1.2.4168523, v1.2.4192295 & Egg Heist AMA",
      category: "Mid-December Patch Notes",
      tooltipTrap: "Pre-Dec 17 guides assume Tempestra's Cue the Waves 2nd shot still homes and Frostwingel/Malevsera use launch hitboxes.",
      realMechanic: "v1.2.4168523 (Dec 12): Fixed Malevsera damage-immunity logic, enforced Omega Stromp attempt limits, buffed Ocean Resonance collectible values. v1.2.4192295 (Dec 17): Changed Tempestra Cue the Waves 2nd projectile from homing to free-flight, shrank Frostwingel (2.0m/1.0m -> 1.8m/0.4m) & Malevsera collision hitboxes, tweaked Pathfinder Plushie Pummel blueprint, fixed unintended Legendary Held Item pool drops. Dec 18: Tempestra Rift live (99 Echoes of the Sea), Starfrost Wishes (Shining Conchkid Egg), & Polaris AMA (upcoming shared boss drops, weekly loot recovery, crystal-wall removal; no solo self-revive).",
      affectedUnits: "Tempestra, Frostwingel, Malevsera, Omega Stromp, Pathfinder (Plushie Pummel), Egg Heist S2"
    }
  ];

  DB.formulas = [
    {
      title: "1. Core Damage Recipe (With Hidden Buckets)",
      formula: "Damage = max(0.1 * EffATK, EffATK - DEF) * Might * AdditiveBucket * FinalItemBucket * TraitSkillBucket * RVPark * STAB * (Elem + ResShred) * Break * min(3.0, CritMult)",
      details: [
        "Additive Bucket = 1 + (Item Base + Item Additive + Team Amp)% — suffers diminishing returns when stacked.",
        "Final Item Bucket = 1 + (Supreme Elixir / Whistle / Finisher Bell)% — multiplies outside Additive Amp.",
        "Trait & Skill Bucket = separate Final Damage bucket for Aniimo passive traits and skill-specific boosts.",
        "RES Shred folds directly into the Elemental Type multiplier (Resistant 0.625x | Neutral 1.0x | Super-Effective 1.6x | Dual 2.56x).",
        "STAB = unlisted 1.1x (+10%) when skill element matches Aniimo element."
      ]
    },
    {
      title: "2. Role-Specific Effective ATK & Hidden Exceptions",
      formula: "DPS: ATK | Break: ATK + 0.42 × (BREAK − ATK/2), BREAK up to 2.2×ATK | Support/Heal/REGEN: 7 × min(Level,60) + 0.3 × ATK, or ATK if higher (all unconfirmed in game).*",
      details: [
        "Break: Effective ATK = ATK + 0.42 × (BREAK − ATK/2), BREAK counted up to 2.2×ATK (unconfirmed in game).*",
        "Support/Heal/REGEN: 7 × min(Level,60) + 0.3 × ATK, or ATK if higher (unconfirmed in game).*",
        "Support ATK Exceptions: Tromber, Luminelle, Eklue, Melloblum, Panpiota use ATK directly when it exceeds the level-based floor (unconfirmed in game).*"
      ]
    },
    {
      title: "3. Wild Variant & Egg Heist Odds",
      formula: "Umbral: 1/3,000 (~0.033%) | Sparkling: 1/20,000 (0.005%) | Chaos Prismana Egg: ~3.5% (25/717)",
      details: [
        "Umbral guarantees Perfect rating on its 2 recommended Potential stats, cannot form-change, and loses coat if evolved.",
        "Prismatic Chest hit rate in Chaos Egg Heist: 17.5% across 1,063 tracked openings.",
        "Season 2 rollover: Eggs, Collectibles, Relics, and Eggshell Coins carry over; retained Mysterious/Umbral/Ruins eggs gain S2 pool access."
      ]
    },
    {
      title: "4. Base Stat Growth Reference (aniimotools.dev / Aniimo Companion)",
      formula: "Stat = (floor((base + add) * (1 + 0.008 * Pot) / div * (6 * Lv + 35 + 1.8 * levelBonus) * mult) + flat) * (1 + 0.04 * floor(Pot / 4) + pct)",
      details: [
        "levelBonus(Lv) = a * (3 * a + 20) / 50 where a = min(max(Lv - 60, 0), 10) for HP, ATK, P.DEF, M.DEF (0 for BREAK and REGEN).",
        "Params (add, div, mult): HP (20, 120, 20), ATK (0, 120, 1), BREAK (0, 100, 1), P.DEF (0, 80, 0.5), M.DEF (0, 80, 0.5), REGEN (0, 90, 0.5).",
        "Synced Vilefox Box pets in data/vilefox-box.js use FunPlus API acquired_property (live in-game stats including stage, personality, and research bonuses) instead of unbuffed base stats."
      ]
    }
  ];

  DB.toTest = [
    {
      id: "test-rookey-irisalis",
      category: "Ally Ricochet",
      title: "Rookey Bouncy Sling vs Irisalis Clones",
      setup: "Rookey (Bouncy Sling) + Irisalis (Irisalis Shadow + Florae Descent + +15 Pact)",
      question: "Do Iris Clones count as allied bounce targets near a single boss? Can Rookey bounce back onto the boss for multi-hits, and what is the exact missing bounce cap?"
    },
    {
      id: "test-rookey-tuckin",
      category: "Ally Ricochet",
      title: "Rookey Bouncy Sling vs Tuckin Hummin Swarm",
      setup: "Rookey (Bouncy Sling) + Tuckin (Noisy Strikes / Haunting Choir blinking Hummins onto target)",
      question: "Because Hummins have real HP bars and blink directly onto the enemy, do they act as allied pinball bumpers in 1v1—and do teammates take damage?"
    },
    {
      id: "test-rookey-avenging-ally",
      category: "Friendly Fire Proc",
      title: "Rookey Ally-Ricochet Triggering Avenging Gear / Minespine?",
      setup: "Rookey (Bouncy Sling) + Minespine (+15 Pact Seismic Wave) or ally holding Avenging Gear",
      question: "Pure RO friendly-fire check: when Bouncy Sling ricochets off your own teammate, does it trigger Counter Mark (+30% BREAK / +10 EP) or Minespine's 1s hit shockwave?"
    },
    {
      id: "test-rainbow-feather-clones",
      category: "Clone Entity Tag",
      title: "Floral Rainbow Feather on Inferlupa & Luminelle Clones",
      setup: "Inferlupa (Blazing Wolf Assault w/ Super Armor) & Luminelle (Swift Retreat jellyfish) + Floral Rainbow Feather +10/+15",
      question: "Do Inferlupa's wolf clones or Luminelle's jellyfish clone trigger Floral Rainbow Feather's +5 EP / +5 Ult summon proc and +8% Amp/Crit stacks?"
    },
    {
      id: "test-leaf-tornado-sherro",
      category: "Cross-Element Puddle",
      title: "Wind Leaf Tornado vs Sherro +15 Pact Puddle Lock",
      setup: "Cornet or Tromber (Leaf Tornado) + Thunderstorm Sherro (+15 Pact) / Hydro Roll puddles",
      question: "Does Sherro's +15 Pact stop Leaf Tornado from deleting puddles when Wind absorbs them for +100% extra damage, or does only Sherro's absorption keep puddles?"
    },
    {
      id: "test-owl-marching-flask",
      category: "Heal-to-EP Loop",
      title: "5-Bounce Wind Bomb Therapy & Seeds of Spring vs Marching Flask",
      setup: "Mesmerowl/Hypnowl (+15 Marching Flask, REGEN > 15) + Leafy Turf + Seeds of Spring",
      question: "Does every return heal bounce (up to 5x) on Wind Bomb Therapy roll Marching Flask's 40% +10 EP proc independently, and does Seeds of Spring tick 1s proc rolls on Turf?"
    },
    {
      id: "test-piopiota-surge-math",
      category: "Tooltip Math",
      title: "Piopiota Surge 4-Puddle Heal Formula (64% vs 16%)",
      setup: "Piopiota (Surf 4 puddles -> Surge) on damaged squad",
      question: "Does absorbing 4 puddles with Surge double exponentially (4% -> 8% -> 16% -> 32% -> 64% Max HP) or stack linearly (16%/20%)?"
    },
    {
      id: "test-glynsera-water-interference",
      category: "Element Collision",
      title: "Water Puddles vs Umbral Glynsera Ice Stacks",
      setup: "Umbral Glynsera (Omenbone Flute +15) + Sugartini (Sugarfish Wave) standing on Hydro Roll / Surf puddles",
      question: "Verify on a boss whether nearby puddles tick Water Debuff fast enough to overwrite/strip Ice Debuff stacks from Frost Tail Strike & Biting Wind."
    },
    {
      id: "test-panpanta-echo-cap",
      category: "Exception & Cap",
      title: "Panpanta Splash Shield 0.5s Echo & 300% Crit Hard Cap",
      setup: "Panpanta (Splash Shield + Ferocious Fang vs Empty) + Melloblum Rose Garden +84% Grass Crit DMG + Heartseeker",
      question: "Verify Panpanta's 0.5s echo scales off full ATK (Support ATK exception) and confirm whether total Crit DMG clamps strictly at 3.00x (300%)."
    },
    {
      id: "test-whirlbite-pull-rupture",
      category: "Pull / Rupture Test",
      title: "Whirlbite Serrated Bite vs Forced Pulls (Black Hole / Hook)",
      setup: "Whirlbite (Serrated Bite + Bone-Splitting Bite) + Hexxin (Black Hole Domain) or Ekrim (Guilty Hook)",
      question: "Does forced displacement (pulling/knocking an enemy 5m) trigger Serrated Bite's 12.5 Might move-tax damage, or only voluntary walking/dashing?"
    },
    {
      id: "test-turbo-collectibles-flask",
      category: "Pickup Proc Test",
      title: "Turbo 7 Collectibles vs Marching Flask (+10 EP Procs)",
      setup: "Turbo (Collectible Drop Ult = 7 pickups of 6% HP) wearing Marching Flask +15 (REGEN > 15)",
      question: "Does walking over Turbo's 7 healing collectibles roll Marching Flask's 40% +10 EP trigger independently per pickup (~28 EP average)?"
    },
    {
      id: "test-chaos-ep-prison-soft-pudding",
      category: "Chaos Egg Heist",
      title: "Chaos EP-Drain Stack & Soft Pudding -50% Phys Reduction",
      setup: "Royalby (Puff Lightshot + Crown) + Dewple (Rapids Dewdrop) + Mesmerowl (Wind Blade Strikes) / Sugartini (Soft Pudding)",
      question: "Check how hard -60 EP drain + -36% EP recovery + -10 EP switch tax locks Chaos targets, and whether Soft Pudding halves Alpha Physical Ult damage."
    },
    {
      id: "test-tempestra-crit-lock",
      category: "Season 2 Trait",
      title: "[S2] Tempestra Fixed 20% Crit Rate vs Breathbinder / Eklue",
      setup: "Tempestra (Tidal Rhythm) wearing Breathbinder Sash / Auspicious Bell + Eklue Detect Weakness",
      question: "Verify whether Tidal Rhythm hard-locks Tempestra at 20% Crit Rate (ignoring +99% Sash / +10% Bell) and whether Break-timer pause extends the 2.5x vulnerability window for teammates."
    },
    {
      id: "test-malevsera-conchkid-hp-loss",
      category: "Season 2 Loop",
      title: "[S2] Malevsera Unmasked Self-Drain -> Conchkid Victory Cry",
      setup: "Malevsera (Unmasked 10% HP/cast) + Conchkid (Victory Cry + Winter's Howl) + Wavwal (Cold Current)",
      question: "Confirm whether Malevsera's self-inflicted 10% HP/shield loss per cast counts toward Conchkid's 10-HP-loss Victory Cry shield trigger."
    },
    {
      id: "test-tempelody-gachapus-tidal-echo",
      category: "Season 2 EP Loop",
      title: "[S2] Gachapus Bubble Barrage Crits -> Tempelody Tidal Echo",
      setup: "Gachapus (Fission Needles) + Tempelody (Tidal Echo + Breaking Wave Coraldune puddles)",
      question: "Confirm if rapid Water crits from Bubble Barrage cap Tempelody's 6 Wavenotes almost instantly for +43.2 EP refunds per cast."
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
