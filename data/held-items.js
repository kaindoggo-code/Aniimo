(function (global) {
  const DB = (global.ANIIMO_DB = global.ANIIMO_DB || {});

  DB.heldItems = [
    {
      id: "explosive-gloves",
      name: "Explosive Gloves",
      role: "Burst / High-EP DPS",
      bucket: "Additive",
      maxCapPct: 95,
      maxCapLabel: "~95% Total Damage Amp",
      baseStat: "Damage Amp (+3% Rare / +5% Epic / +10% base Legendary; +20% Legendary at +15)",
      coreEffect: "Increases Damage Amp by +5% per 10 EP currently held.",
      tier1Plus10: "Increases EP scaling from +5% to +7.5% Damage Amp per 10 EP held (at 100 EP: +75% + 20% base = +95% total).",
      tier2Plus15: "Grants a 10% chance to consume 0 EP when casting a skill.",
      condition: "Rewards holding a high EP bar rather than immediately dumping energy.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Scales Damage Amp with EP held (+5%/10 EP, +7.5% at +10).",
      engineReality: "Additive Damage Amp bucket (dilutes with base +20% and Team Amp), NOT multiplicative Final Damage. Only hits ~95% if you sit near 100 EP.",
      hiddenSecrets: [
        "All Damage Amp from Explosive Gloves sits in the single Additive Damage Amp bucket alongside teammate buffs and base item stats.",
        "Tier 1 (+10) jumps scaling by 50% (from 5% to 7.5% per 10 EP), making +10 the biggest power spike for high-EP rotations.",
        "Tier 2 (+15) 10% free-cast proc helps keep EP high so you stay near the +95% ceiling."
      ]
    },
    {
      id: "supreme-elixir",
      name: "Supreme Elixir",
      role: "Glass-Cannon DPS (No Support)",
      bucket: "Multiplicative",
      maxCapPct: 80,
      maxCapLabel: "+50% Core / +80% Max Final DMG",
      baseStat: "Damage Amp (DPS / Non-Support)",
      coreEffect: "Increases Final Damage by +50%, but caps Max HP at 1. Excludes Support Aniimo.",
      tier1Plus10: "For every 500 HP lost, increases Final Damage by +1% (up to +15% at 7,500 HP lost).",
      tier2Plus15: "For every 25 P.DEF or M.DEF, increases Final Damage by +1% (up to +15% at 375 DEF).",
      condition: "Caps Max HP at 1; excludes Support Aniimo.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "+50% Final Damage, Max HP becomes 1; bonus scaling at +10/+15.",
      engineReality: "True Multiplicative Final Damage (1.5x-1.8x outside Additive Amp), but 0% effect on Support Aniimo. Extra +30% requires 7,500 HP lost (+15%) + 375 DEF (+15%).",
      hiddenSecrets: [
        "Multiplicative Final Damage bucket — multiplies after your entire Additive Damage Amp bucket.",
        "The extra +30% ceiling (+50% -> +80% total) comes from HP-lost conversion (+15% at 7,500 HP lost) and DEF conversion (+15% at 375 P.DEF/M.DEF).",
        "Because Max HP is forced to 1, pairing it with shields, dodges, or fast burst windows is mandatory."
      ]
    },
    {
      id: "finisher-bell",
      name: "Finisher Bell",
      role: "Execute DPS",
      bucket: "Multiplicative",
      maxCapPct: 50,
      maxCapLabel: "+30% Base / +50% Max Final DMG",
      baseStat: "Damage Amp (+3% Rare / +5% Epic / +10% base Legendary; +20% at +15)",
      coreEffect: "Increases Final Damage by +30% against targets below 30% HP.",
      tier1Plus10: "Increases Damage Boost by an additional +5% for every 5% HP the target loses (up to +20% extra, reaching +50% total near 0% HP).",
      tier2Plus15: "Instantly defeats non-Omega targets below 10% HP. Against Omega bosses below 10% HP, guarantees a Critical Hit instead.",
      condition: "Target below 30% HP (Tier 2 execute / auto-crit below 10% HP).",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Deals extra damage to low-HP enemies (<30% HP) and executes <10%.",
      engineReality: "Multiplicative Final Damage (+30% to +50%), 0% active above 30% HP, and execute does NOT kill Omega bosses (converts to guaranteed Crit instead).",
      hiddenSecrets: [
        "Core +30% is in the Multiplicative Final Damage bucket, making it dramatically stronger than +30% Additive Amp when stacked with team buffs.",
        "Against Omega bosses where the instant execute doesn't kill, the +15 guaranteed Critical Hit turns finish phases into reliable burst."
      ]
    },
    {
      id: "ferocious-fang",
      name: "Ferocious Fang",
      role: "ATK Scaling DPS",
      bucket: "Additive",
      maxCapPct: 40,
      maxCapLabel: "+40% Total Damage Amp",
      baseStat: "Damage Amp (+20% Legendary at +15)",
      coreEffect: "Equipped Aniimo gains +0.7 ATK per level.",
      tier1Plus10: "ATK Potential +2.",
      tier2Plus15: "+10% Damage Amp, doubling to +20% if ATK Potential > 15 (strictly above 15). Total +40% Damage Amp.",
      condition: "ATK Potential > 15 clears doubling (14 base + 2 at +10 = 16 clears it).",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "+0.7 ATK/lvl, +2 ATK Pot at +10, and +10% (or doubled) Damage Amp at +15.",
      engineReality: "Strictly >15 ATK Potential (15 fails, 16 passes). +0.7 ATK/lvl on Supports each ATK point counts 30% until ATK passes the level floor (unconfirmed in game).*",
      hiddenSecrets: [
        "Wasted on Break-role Aniimo when ATK + 0.42 × (BREAK − ATK/2) already exceeds the Fang bonus, and wasted on most Support/Regen/Heal units whose damage scales off 7 × min(Level,60) + 0.3 × ATK (unconfirmed in game).*",
        "15 ATK base (like Thunderstorm Sherro) hits 17 ATK Potential at +10, unlocking the doubled +20% Tier 2 bonus."
      ]
    },
    {
      id: "heartseeker-pendant",
      name: "Heartseeker Pendant",
      role: "Crit DPS",
      bucket: "Crit Scaling",
      maxCapPct: 30,
      maxCapLabel: "+30% Crit DMG / 100% Proc / Inf Crit Pity",
      baseStat: "Damage Amp (+10% Legendary base / +20% at +15)",
      coreEffect: "50% chance after landing a critical hit to deal an additional 10 Might damage.",
      tier1Plus10: "Bonus 10-Might proc after a critical hit becomes 100% guaranteed.",
      tier2Plus15: "Infinite Crit Pity (+10% Crit Rate per non-crit, uncapped until crit) and +5% Crit DMG per consecutive crit (max 6 stacks = +30% Crit DMG).",
      condition: "Consecutive crits stack Crit DMG; non-crits stack Crit Rate infinitely until a crit lands.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Ramps Crit DMG on consecutive crits and Crit Rate on non-crits.",
      engineReality: "Global Crit DMG is hard-capped at 300% (3.0x); any Crit DMG above 300% is wasted. The +10 proc is a flat 10-Might hit.",
      hiddenSecrets: [
        "Global Crit Damage is hard-capped at 300% (3.0x). Stacking extra Crit DMG beyond 3.0x yields zero gain.",
        "The +15 infinite pity normalizes bad crit RNG streaks automatically without needing extra Crit Rate rolls."
      ]
    },
    {
      id: "vanguards-whistle",
      name: "Vanguard's Whistle",
      role: "Opener / Alpha Burst DPS",
      bucket: "Multiplicative",
      maxCapPct: 30,
      maxCapLabel: "+25% Core / +30% (>90% HP) Final DMG",
      baseStat: "Damage Amp (+3% Rare / +5% Epic / +10% base Legendary; +20% at +15)",
      coreEffect: "Increases Final Damage by +25% against targets above 70% HP.",
      tier1Plus10: "Lowers the HP threshold requirement from 70% HP down to 60% HP.",
      tier2Plus15: "Against enemies above 90% HP, Final Damage rises to +30% AND that attack is a guaranteed Critical Hit.",
      condition: "Target above 70% HP (60% at +10; >90% HP for +30% & guaranteed crit at +15).",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Boosts damage against healthy targets (>70% / >60% HP).",
      engineReality: "Multiplicative Final Damage bucket (+25%, or +30% + guaranteed Crit >90% HP), but drops to 0% Final DMG once target falls below 60% HP.",
      hiddenSecrets: [
        "Multiplicative Final Damage bucket — ideal for swap-in openers or speed-clearing mobs.",
        "At +15, the guaranteed crit above 90% HP lets slow-hitting nukes open with a guaranteed 1.5x-3.0x crit burst."
      ]
    },
    {
      id: "floral-rainbow-feather",
      name: "Floral Rainbow Feather",
      role: "Summon / Clone DPS (Irisalis, Stellarys)",
      bucket: "Summon / Clone",
      maxCapPct: 30,
      maxCapLabel: "+30% Clone DMG + 24% Amp/Crit",
      baseStat: "Damage Amp (Clone / Summon Synergy)",
      coreEffect: "Summoned clones deal +30% additional damage.",
      tier1Plus10: "Each time you summon a Clone, immediately gain +5 EP and +5 Ultimate Points.",
      tier2Plus15: "Grants +8% Damage Amp and +8% Crit Rate per active clone on the battlefield (stacks up to 3x = +24% Amp / +24% Crit Rate).",
      condition: "Requires clone summon kits; pairs directly with Irisalis +15 Pact.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Purchase to get the Irisalis Bonded Held Item, Floral Rainbow Feather. [Core Effect] Summoned clones deal 30% additional damage.",
      engineReality: "Natively classified in-shop as the Irisalis Bonded Held Item; non-clone Aniimo get 0% from Core/Tier 1/Tier 2. +24% Amp sits in Additive bucket, while +24% Crit Rate + EP battery loops with Irisalis Pact.",
      hiddenSecrets: [
        "In-game tooltip explicitly classifies Floral Rainbow Feather as the 'Irisalis Bonded Held Item' right upon purchase.",
        "With Irisalis +15 Pact (each clone attack summons an additional clone), you rapidly hit the 3-clone stack cap for +24% Amp, +24% Crit Rate, and continuous +5 EP/Ult batteries."
      ]
    },
    {
      id: "spirited-feather",
      name: "Spirited Feather",
      role: "REGEN / CDR Support & Skill Loopers",
      bucket: "CDR",
      maxCapPct: 20,
      maxCapLabel: "+20% Cooldown Reduction",
      baseStat: "REGEN Scaling",
      coreEffect: "Equipped Aniimo gains +0.7 REGEN per level.",
      tier1Plus10: "REGEN Potential +2 (plus auxiliary energy restoration on resource thresholds).",
      tier2Plus15: "+10% Cooldown Reduction, doubling to +20% CDR if REGEN Potential > 15.",
      condition: "REGEN Potential > 15 clears doubling (14 base + 2 at +10 = 16 clears it).",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Increases REGEN and gives Cooldown Reduction at +15.",
      engineReality: "Benched REGEN does 0% for party EP (only active on-field unit counts), energy regen caps at 5x, and REGEN only scales hit damage on Somniwing/Flamerion.",
      hiddenSecrets: [
        "Only the active on-field Aniimo's REGEN contributes to party energy recovery (benched REGEN does nothing), and energy regen multiplier caps at 5x.",
        "Umbral Glynsera (15 REGEN) hits 17 REGEN Potential at +10, unlocking the full 20% CDR even though it is an ATK-focused DPS."
      ]
    },
    {
      id: "gargantuan-horn",
      name: "Gargantuan Horn",
      role: "Break Specialist",
      bucket: "Break",
      maxCapPct: 20,
      maxCapLabel: "+20% BREAK",
      baseStat: "BREAK Scaling",
      coreEffect: "Equipped Aniimo gains +0.7 BREAK per level.",
      tier1Plus10: "BREAK Potential +2.",
      tier2Plus15: "+10% BREAK, doubling to +20% BREAK if BREAK Potential > 15.",
      condition: "BREAK Potential > 15 clears doubling (14 base + 2 at +10 = 16 clears it).",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Adds flat BREAK per level and +10% (or +20%) BREAK.",
      engineReality: "On Break-role units, BREAK also feeds Effective ATK via ATK + 0.42 × (BREAK − ATK/2), BREAK counted up to 2.2×ATK, making Horn a hidden damage stat (unconfirmed in game).*",
      hiddenSecrets: [
        "Break-role Aniimo add 0.42 × (BREAK − ATK/2) to Effective ATK (BREAK up to 2.2×ATK), turning Gargantuan Horn into both a toughness shredder and a damage item (unconfirmed in game).*",
        "Level difference severely punishes Break toughness damage (-10 lvls = 50% toughness; -20+ lvls = 10%)."
      ]
    },
    {
      id: "giant-tortoise-shell",
      name: "Giant Tortoise Shell",
      role: "Tank / Survival",
      bucket: "Defensive",
      maxCapPct: 15,
      maxCapLabel: "+15% DMG Reduction per Type",
      baseStat: "HP & Defense Scaling",
      coreEffect: "Equipped Aniimo gains +0.7 P.DEF & +0.7 M.DEF per level.",
      tier1Plus10: "P.DEF Potential +2 and M.DEF Potential +2.",
      tier2Plus15: "+10% All Damage Reduction, plus +5% Physical DR (if P.DEF > 15) and +5% Magic DR (if M.DEF > 15).",
      condition: "P.DEF > 15 and M.DEF > 15 each add +5% to reach 15% per damage type.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Raises P.DEF/M.DEF and grants Damage Reduction at +15.",
      engineReality: "Does NOT double to 20% like Fang/Feather/Horn: splits into +10% All DR + 5% Phys (P.DEF>15) + 5% Mag (M.DEF>15) = 15% cap per type.",
      hiddenSecrets: [
        "Unlike the other three stat items whose +15 bonus doubles cleanly to 20%, Shell splits its conditional bonus across P.DEF > 15 (+5% Phys DR) and M.DEF > 15 (+5% Mag DR) on top of 10% All DR."
      ]
    },
    {
      id: "auspicious-bell",
      name: "Auspicious Bell",
      role: "Energy Battery / Team Crit Buffer",
      bucket: "Energy / Utility",
      maxCapPct: 10,
      maxCapLabel: "+10% Team Crit Rate / 5-Cast Pity",
      baseStat: "REGEN (+3% Rare / +5% Epic / +10% Legendary)",
      coreEffect: "When casting a skill, 20% chance to gain +5 EP.",
      tier1Plus10: "5-Cast Pity: If this effect fails to trigger after 5 consecutive skill casts, the next skill cast has a 100% trigger chance.",
      tier2Plus15: "When the core effect triggers, gain +5 extra EP (10 EP total) and grant 1 stack of Luck to the whole team (+2% Crit Rate per stack, max 5 stacks = +10%, 20s duration).",
      condition: "Skill cast trigger; 5-cast pity guarantees proc at +10.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "20% chance on cast to gain +5 EP; +10/+15 upgrades bonus.",
      engineReality: "With +10 5-cast pity, worst-case proc floor is 100% on the 6th cast (10 EP + 1 Team Luck stack at +15), turning RNG into a deterministic team crit battery.",
      hiddenSecrets: [
        "Even with base 20% RNG, the +10 pity cap guarantees at least 10 EP and 1 team Luck stack every 6 casts at +15.",
        "Pair with low-CD skills like Frost Tail Strike (1s CD) to rapidly cap +10% Crit Rate for your entire squad."
      ]
    },
    {
      id: "omenbone-flute",
      name: "Omenbone Flute",
      role: "Elemental Debuff Stacker DPS (Season 1 Pt 2)",
      bucket: "Elemental / RV Park",
      maxCapPct: 80,
      maxCapLabel: "+50% Elem Boost + 30% Debuff Bonus",
      baseStat: "Damage Amp (+3% Rare / +5% Epic / +10% base Legendary; +20% at +15)",
      coreEffect: "Inflicting an [Elemental Debuff] grants +10% All-Round Elemental Boost for 10s (max 3 stacks).",
      tier1Plus10: "Increases max All-Round Elemental Boost stacks from 3 to 5 (+50% total).",
      tier2Plus15: "At 5 stacks, deals an extra +1.5% damage per [Elemental Debuff] stack on the target (up to +30% bonus damage at 20 debuff stacks).",
      condition: "Requires consistent Elemental Debuff application; drops from Alpha Jabster / S1 Pt 2.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Builds Elemental Boost stacks on debuff and scales damage at max stacks.",
      engineReality: "Hits +50% Elemental Boost at 5 stacks plus up to +30% bonus damage when target holds 20 debuff stacks; strong sleeper pick on Glynsera (+15 Pact leaves extra Ice stacks).",
      hiddenSecrets: [
        "Pairs naturally with Glynsera's +15 Pact (consuming 5 Ice stacks instead of 10 keeps target debuff stacks high).",
        "Modeled in the Comparator at full 5-stack Elemental Boost + 10 target debuff stacks (+15% bonus) by default."
      ]
    },
    {
      id: "breathbinder-sash",
      name: "Breathbinder Sash",
      role: "Burst / Overcap Crit DPS (Season 1 Pt 2)",
      bucket: "Crit Scaling",
      maxCapPct: 99,
      maxCapLabel: "+99% Crit Rate (Overcap -> Crit DMG)",
      baseStat: "Crit Rate (+3% Rare / +5% Epic / +10% base Legendary)",
      coreEffect: "Entering battle gains 1 [Momentum] stack every 5s (max 3). Skill/Ult consumes stacks for +15% Crit Rate per stack for 3s.",
      tier1Plus10: "Reduces [Momentum] interval from 5s down to 3s.",
      tier2Plus15: "Each [Momentum] stack grants +33% Crit Rate (+99% at 3 stacks), and Crit Rate above 100% converts into Crit Damage.",
      condition: "Short 3s burst window after consuming Momentum; stacks build off-field too.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Builds Momentum for burst Crit Rate and converts excess Crit Rate at +15.",
      engineReality: "Builds Momentum off-field for instant swap-in +99% Crit Rate bursts, but converted Crit DMG is still clamped by the global 300% (3.0x) Crit DMG cap.",
      hiddenSecrets: [
        "Because Momentum builds even off-field, swap in after 9s (+10) to dump a 3-stack Ult/skill burst.",
        "Watch the 300% Crit DMG hard cap if your Crit Rate overcaps heavily."
      ]
    },
    {
      id: "destinys-dice",
      name: "Destiny's Dice",
      role: "Variance / Pity Burst DPS",
      bucket: "Multiplicative",
      maxCapPct: 50,
      maxCapLabel: "70%–150% Roll (6th Hit = 150% Guaranteed)",
      baseStat: "Damage Amp (+20% Legendary at +15)",
      coreEffect: "Randomizes damage dealt between 70% and 150% (1.10x average baseline).",
      tier1Plus10: "If a roll lands below 100%, the next attack is guaranteed to roll above 100%.",
      tier2Plus15: "Every 6th hit is guaranteed to roll the maximum 150% (1.50x) damage.",
      condition: "Variance item with built-in anti-bad-luck pity at +10 and 6-hit ceiling guarantee at +15.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Randomizes damage between 70% and 150%.",
      engineReality: "Pity (+10) + guaranteed 150% every 6th hit (+15) lifts expected roll multiplier from 1.10x up to ~1.22x average across a 6-hit cycle.",
      hiddenSecrets: [
        "Modeled in the Comparator at ~1.22x average roll multiplier at +15 (vs 1.10x raw average without pity)."
      ]
    },
    {
      id: "fission-needles",
      name: "Fission Needles",
      role: "Basic-Attack / On-Hit DPS",
      bucket: "Additive",
      maxCapPct: 50,
      maxCapLabel: "50% 2x Basic + 30% Full-EP Basic Amp",
      baseStat: "Damage Amp (+3% Rare / +5% Epic / +10% base Legendary; +20% at +15)",
      coreEffect: "Basic attacks have a 50% chance to deal double (2x) damage.",
      tier1Plus10: "Restores +1 EP whenever the double-damage basic attack triggers.",
      tier2Plus15: "While EP is completely full, basic attack Damage Amp increases by +30% for 10s.",
      condition: "Applies to basic attacks only (not active skills/Ultimates).",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "50% chance for basic attacks to deal 2x damage and +30% Amp at full EP.",
      engineReality: "Does 0% for active skill spam (Frost Tail Strike, Flowing Water Slash) unless weaving basics—e.g. Stellarys, Fenmane, or Thornblade Pact skipping to 3rd basic hit. Live video confirmed (2026-12-11, gahapustest.mp4): Gachapus Bubble Barrage DOES trigger 2x procs (620 -> 1240 / 1860, 1002 -> 2003 / 3004, 1416 -> 2832) and climbs EP orbs (4 -> 7) during channel; Jaguaraun Overcharged Thunder Rush Claw remains unverified live.",
      hiddenSecrets: [
        "Comparator models active skill scaling; basic-attack weavers gain an extra ~1.5x expected basic-hit multiplier from the 50% double-damage proc.",
        "Verified live on Gachapus Bubble Barrage (note: Rigged Draw is locked out mid-channel, so rig [Jackpot] with ATK Basics first)."
      ]
    },
    {
      id: "riftbreaker-goggles",
      name: "Riftbreaker Goggles",
      role: "Crit-Break Specialist (Season 1 Pt 2)",
      bucket: "Break",
      maxCapPct: 25,
      maxCapLabel: "+25% BREAK Restore/DMG / +20% Crit Rate / Break Amp",
      baseStat: "BREAK (+20.0% BREAK at +15 Legendary)",
      coreEffect: "Landing a Crit restores 25% of BREAK damage dealt to your own BREAK bar (or deals +25% additional BREAK DMG if already full; verified live +15 tooltip).",
      tier1Plus10: "When equipped by a [BREAK] Aniimo, increases Crit Rate by +20% (verified live +15 tooltip).",
      tier2Plus15: "When putting a target into [Break State], increases Final Damage taken.",
      condition: "Best on high-crit [BREAK] role Aniimo; stacks with 250% Break Stun vulnerability.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Restores Break on crits and boosts Break vulnerability.",
      engineReality: "Extra +20% Crit Rate and Break-state Final DMG boost only activate on [BREAK]-role Aniimo.",
      hiddenSecrets: [
        "Pairs with Break-role scaling (ATK + 0.42 × (BREAK − ATK/2), BREAK up to 2.2×ATK) so BREAK % boosts both gauge shred and effective attack (unconfirmed in game)."
      ]
    },
    {
      id: "marching-flask",
      name: "Marching Flask",
      role: "Movement Sustain / REGEN >15 Battery",
      bucket: "Energy / Utility",
      maxCapPct: 40,
      maxCapLabel: "40% Chance for +10 EP on Heal (REGEN >15)",
      baseStat: "HP (+3% Rare / +5% Epic / +10% Max HP Legendary)",
      coreEffect: "Restores 1.4% Max HP for every 10 meters moved.",
      tier1Plus10: "REGEN Potential +2.",
      tier2Plus15: "20% chance to restore 10 EP whenever an HP recovery trigger occurs; DOUBLES to 40% if REGEN Potential > 15.",
      condition: "5th >15 Potential doubling item; triggers off any HP recovery (HoTs, Turf, movement heal).",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Heals as you move and gives a chance for +10 EP on HP recovery.",
      engineReality: "Adds +2 REGEN Potential at +10 and doubles the +15 EP proc from 20% -> 40% when REGEN Potential > 15—synergizes with Seeds of Spring, Turf regen, and HoTs.",
      hiddenSecrets: [
        "5th item featuring the >15 Potential doubling rule (14 base + 2 at +10 = 16 clears it).",
        "Pairs with any HP recovery tick, not just its own 10m movement heal."
      ]
    },
    {
      id: "echoing-grimoire",
      name: "Echoing Grimoire",
      role: "Single-Skill Spam DPS",
      bucket: "Additive",
      maxCapPct: 40,
      maxCapLabel: "+25% Stack + 15% (3-Cast) = +40% Amp",
      baseStat: "Damage Amp (+20% Legendary at +15)",
      coreEffect: "Using the same skill consecutively increases damage dealt by +5% per stack (max 5 stacks = +25%).",
      tier1Plus10: "Grants an additional +15% Damage Amp after casting the same skill 3 times consecutively.",
      tier2Plus15: "Grants an additional +30% Crit Rate at max stacks (5 consecutive casts; verified live +15 tooltip).",
      condition: "Resets if you weave a different skill; rewards 1s-CD spam (e.g. Frost Tail Strike).",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Increases damage when casting the same skill repeatedly.",
      engineReality: "Additive Damage Amp bucket (+25% at 5 stacks + +15% at 3+ casts + base); casting any other skill resets stacks.",
      hiddenSecrets: [
        "Fits 1s-CD spam skills like Frost Tail Strike (with Glynsera +15 Pact), Bubble Barrage, or Torrent Slam."
      ]
    },
    {
      id: "avenging-gear",
      name: "Avenging Gear",
      role: "Counter-Break Bruiser",
      bucket: "Break",
      maxCapPct: 30,
      maxCapLabel: "+30% Next BREAK DMG / 50% +10 EP",
      baseStat: "BREAK (+20.0% BREAK at +15 Legendary)",
      coreEffect: "Taking damage grants a Counter Mark increasing the next BREAK damage dealt by +30%.",
      tier1Plus10: "BREAK +2 (verified live +15 tooltip).",
      tier2Plus15: "50% chance to instantly gain +10 EP when consuming a Counter Mark to deal damage.",
      condition: "Requires taking a hit to generate Counter Mark; pairs with Minespine +15 Pact (shockwave on hit).",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Grants Counter Mark on taking damage for +30% next BREAK damage.",
      engineReality: "Calculator applies +30% BREAK stat before the Break-role formula (not +30% BREAK damage multiplier). Does not simulate incoming-hit triggering, mark consumption/reset, or +15 EP gain. Actual game behavior and lifecycle unverified.",
      hiddenSecrets: [
        "Pairs with Minespine +15 Pact (taking damage during Seismic Wave releases extra shockwaves) and Helgon / Rookey Ballistic Guard."
      ]
    },
    {
      id: "capacitous-battery",
      name: "Capacitous Battery",
      role: "Ultimate-Spam DPS / Support",
      bucket: "Energy / Utility",
      maxCapPct: 30,
      maxCapLabel: "+30% Ult DMG / +30% UP Gain / 10% Refund",
      baseStat: "Damage Amp (+10% Legendary)",
      coreEffect: "Increases Ultimate damage by +30%.",
      tier1Plus10: "After casting an Ultimate, immediately refunds 10% Ultimate Points.",
      tier2Plus15: "After casting an Ultimate, increases Ultimate Point (UP) gain efficiency by +30% for 10s.",
      condition: "Only amplifies Ultimate skills (not basic attacks or regular EP skills).",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Increases Ultimate damage by +30% and speeds up Ult cycles.",
      engineReality: "Strong on 100-Ult burst nukes (Glynsera Ice Tornado 155 Might, Grizbo Rock Smash 260 Might), 0% value on regular EP skill spam.",
      hiddenSecrets: [
        "Pairs with Irisalis / Floral Rainbow Feather (+5 Ult per clone summon) or 100-Ult team buff Ultimates (Sugartini, Besauce)."
      ]
    },
    {
      id: "miraculous-fleece",
      name: "Miraculous Fleece",
      role: "Pure Healer / Overheal Transfer",
      bucket: "Defensive",
      maxCapPct: 6,
      maxCapLabel: "+6% Healing + Excess Heal Transfer",
      baseStat: "Healing / Support (+6% Enhanced Healing Effect)",
      coreEffect: "Transfers a percentage of excess overhealing onto the teammate with the lowest HP%.",
      tier1Plus10: "Enhances healing transfer efficiency.",
      tier2Plus15: "Maximizes overheal redistribution across low-HP allies.",
      condition: "Requires active healing output; 0% offensive damage boost.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Boosts healing and shares excess healing with low-HP allies.",
      engineReality: "Converts overhealing from full-HP party members (e.g. Gracewing 30% emergency heal or Glacy 36% Spring of Life) into triage sustain.",
      hiddenSecrets: [
        "Can trigger HP-recovery procs on teammates wearing Marching Flask."
      ]
    },
    {
      id: "rekindling-feather",
      name: "Rekindling Feather",
      role: "Egg Heist Insurance / Revive",
      bucket: "Defensive",
      maxCapPct: 20,
      maxCapLabel: "Auto-Revive (20% HP + EP/Ult)",
      baseStat: "HP (+10% Max HP Legendary)",
      coreEffect: "Automatically revives the equipped Aniimo upon fainting with a portion of Max HP (up to 20%).",
      tier1Plus10: "Reduces revive cooldown and restores resources on revive.",
      tier2Plus15: "Can restore full EP and Ultimate Points upon auto-reviving.",
      condition: "Chaos Egg Heist anti-wipe safety net (protects backpack/gear after first 3 protected runs).",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Auto-revives on faint with up to 20% Max HP.",
      engineReality: "Zero DPS contribution while alive, but saves Chaos Egg Heist runs and stacks with Irisalis's 3-min passive self-revive.",
      hiddenSecrets: [
        "In Chaos Egg Heist past your 3 protected runs, fainting loses your backpack and equipped gear—making Rekindling Feather pure wipe insurance."
      ]
    },
    {
      id: "heritage-amulet",
      name: "Heritage Amulet",
      role: "Shield Tank / Team Sustain",
      bucket: "Defensive",
      maxCapPct: 6,
      maxCapLabel: "4%-6% Max HP Shield -> Team Heal",
      baseStat: "HP (+20.0% Max HP at +15 Legendary)",
      coreEffect: "Grants a shield equal to 4% of max HP for 5s after taking damage 10 times (verified live +15 tooltip).",
      tier1Plus10: "Increases the shield to 6% of max HP.",
      tier2Plus15: "Converts 100% of the remaining shield into healing for the whole team if the shield remains unbroken when its duration ends.",
      condition: "Requires taking damage without breaking the shield completely.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Grants a shield after taking hits and heals teammates if unbroken.",
      engineReality: "Conflicts hard with Supreme Elixir (1 Max HP = 0.06 HP shield); shines on high-HP tanks like Tubster, Buffby, or Glameep.",
      hiddenSecrets: [
        "Unbroken shield conversion creates extra HP recovery triggers for Marching Flask."
      ]
    },
    {
      id: "lightning-needle",
      name: "Lightning Needle",
      role: "Close-Range Tank / Passive Aura",
      bucket: "Defensive",
      maxCapPct: 2,
      maxCapLabel: "2% Max HP Passive Lightning Aura (3m)",
      baseStat: "HP (+20.0% Max HP at +15 Legendary)",
      coreEffect: "Continuously deals passive Lightning damage equal to 2% of max HP to enemies within 3m (verified live +15 tooltip).",
      tier1Plus10: "HP +2 (verified live +15 tooltip).",
      tier2Plus15: "After casting a skill, gains 10% DMG reduction for 5s and taunts all targets within 10m.",
      condition: "Scales off Max HP and requires staying within 3m melee range.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Deals 2% Max HP Lightning AoE around you and taunts at +15.",
      engineReality: "Passive 3m Lightning ticks can trigger Fenmane's Thunder Field (0.2s ICD) in melee range; useless at 1 Max HP with Supreme Elixir.",
      hiddenSecrets: [
        "Pure melee aura: pairs with Fenmane's Thunder Field & tanks like Rookey / Helmut / Scrubbit."
      ]
    },
    {
      id: "natures-breath",
      name: "Nature's Breath",
      role: "Stationary Turret / Rooted Tank",
      bucket: "Defensive",
      maxCapPct: 25,
      maxCapLabel: "25% DR + Skill Heal (3s Root)",
      baseStat: "HP (+10% Max HP Legendary)",
      coreEffect: "Standing still for 3 seconds roots the Aniimo, granting 25% Damage Reduction and periodic HP recovery on skill casts.",
      tier1Plus10: "Enhances rooted sustain and defense.",
      tier2Plus15: "Maximizes Damage Reduction and skill-cast healing while rooted.",
      condition: "Breaks if you move/dash; requires 3s stationary setup.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Grants 25% Damage Reduction and heals when standing still 3s.",
      engineReality: "Direct opposite of Marching Flask (movement heal) and dash kits (Scorchhowl, Helgon)—made for stationary turrets like Bailite Cannon Mode or Tuckin.",
      hiddenSecrets: [
        "Fits Bailite (Cannon Mode grips the ground) and Tuckin (Draw Nourishment roots itself in soil)."
      ]
    },
    {
      id: "seeds-of-spring",
      name: "Seeds of Spring",
      role: "Turf Sustain / Grass Support",
      bucket: "Energy / Utility",
      maxCapPct: 0.5,
      maxCapLabel: "0.5% HP/s on Turf",
      baseStat: "HP / Regeneration",
      coreEffect: "Restores 0.5% Max HP every second while standing on Turf.",
      tier1Plus10: "Improves Turf regeneration utility.",
      tier2Plus15: "Sustains continuous Turf HoT ticks for Grass/Turf teams.",
      condition: "Requires Turf on the ground (Leafy's Cyclone of Leaves / Vitality Blooms).",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Restores 0.5% HP per second while standing on Turf.",
      engineReality: "Negligible solo healing, but pairs directly with Leafy (Turf creator) and provides constant HP recovery ticks.",
      hiddenSecrets: [
        "Leafy's Cyclone of Leaves & Vitality Blooms generate Turf on demand for 12s-20s."
      ]
    },
    {
      id: "ring-of-tidal-surge",
      name: "Ring of Tidal Surge",
      role: "Support/REGEN +10% ATK & Active +2 ATK/BRK Pot (S2 Alpha Stashix)",
      bucket: "Energy / Utility",
      maxCapPct: 10,
      maxCapLabel: "+10% Carrier ATK + Active +2 ATK/BREAK Pot (+15)",
      baseStat: "REGEN (+3% Rare / +5% Epic / +10% Legendary)",
      coreEffect: "A deployed Support or REGEN Aniimo carrying this item gains +10% ATK.",
      tier1Plus10: "The carrying Support or REGEN Aniimo gains +2 points in ALL SIX Potential stats (HP, ATK, P.DEF, M.DEF, REGEN, BREAK).",
      tier2Plus15: "Increases the ACTIVE on-field Aniimo's ATK Potential and BREAK Potential by +2 points (non-stacking across multiple copies).",
      condition: "Drops from Alpha Stashix (Sunset Shoals Coast, paired with Vanguard's Whistle) & Whisperwake chests; carrier must be Support or REGEN role.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Boosts Support/REGEN carrier ATK by 10% and feeds +2 ATK & BREAK Potential to your active Aniimo at +15.",
      engineReality: "Season 2 off-field damage & breakpoint amplifier: boosts ATK-scaled supports (Conchkid, Jargoyle, Streap, Eklue, Tromber) while feeding +2 ATK/BREAK Potential to your active carry (unconfirmed in game).",
      hiddenSecrets: [
        "Farms simultaneously with Vanguard's Whistle at Alpha Stashix in Sunset Shoals (30 Primegy/stamina claim).",
        "+15's +2 active ATK/BREAK Potential can push a 14-Potential carry past the >15 Potential Doubling threshold without occupying the carry's own Held Item slot (unconfirmed in game)."
      ]
    },
    {
      id: "oceans-call",
      name: "Ocean's Call",
      role: "Water Guaranteed-Crit Chain & +20% Final DMG (S2 Tempestra)",
      bucket: "Multiplicative",
      maxCapPct: 20,
      maxCapLabel: "Next Skill Auto-Crit + +20% Guaranteed-Crit Final DMG",
      baseStat: "Crit Damage (+20% Legendary)",
      coreEffect: "When casting a Water skill that is guaranteed to crit, the caster's next skill is also guaranteed to crit (cannot chain-trigger repeatedly).",
      tier1Plus10: "Triggering the Core Effect immediately restores +10 EP.",
      tier2Plus15: "Increases Final Damage dealt by guaranteed-crit skills by +20% and reduces Core Skill cooldown by 3s.",
      condition: "Purchased for 30 Echoes of the Sea in Conch Companionship Event Shop (also in Alpha Jartillary / S2 drop pool); requires guaranteed-crit Water trigger.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Chains a second guaranteed crit off guaranteed-crit Water skills and boosts guaranteed-crit Final Damage by +20% at +15.",
      engineReality: "Built specifically to bypass Tempestra's fixed 20% Crit Rate trait (Tidal Rhythm): Slow the Tempo (4 Notes) and Hold the Note (200 Ult) force guaranteed crits, chaining auto-crit onto A Solo to Remember / Cue the Waves with +20% Final DMG (unconfirmed in game).",
      hiddenSecrets: [
        "Best purchased directly for 30 Echoes of the Sea in the Conch Companionship shop rather than relying on chest/Alpha RNG."
      ]
    },
    {
      id: "waveguard-shield",
      name: "Waveguard Shield",
      role: "Shielded-Ice Boost & -30% Slow Spike (S2 Alpha Jartillary)",
      bucket: "Elemental Buff",
      maxCapPct: 8,
      maxCapLabel: "+8% Base Ice Boost + 3 Triggered Ice Stacks (+15)",
      baseStat: "Ice Elemental Boost (+2% Rare / +4% Epic / +8% Legendary)",
      coreEffect: "While shielded, dealing or taking damage has a 15% chance (1s ICD per target) to fire a 20-Might Ice Spike and reduce target Move Speed & Basic Attack Speed by 30% for 10s.",
      tier1Plus10: "Increases Ice Spike trigger chance from 15% to 30%.",
      tier2Plus15: "Grants up to 3 stacks of extra Ice Elemental Boost when triggered.",
      condition: "Drops from Alpha Jartillary (Tidehaze Isle) & Whisperwake chests; requires an active shield on the wearer.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "Boosts Ice damage and fires slowing Ice Spikes while shielded.",
      engineReality: "Synergizes directly with Season 2 shielded-Ice kits: Frostwingel (Glacial Ward 10% ATK shield), Malevsera (7% post-Umbral shield), Wavwal (15% team shield), and Conchkid (Victory Cry shield) (unconfirmed in game).",
      hiddenSecrets: [
        "Drops from Alpha Jartillary on Tidehaze Isle; keeps full uptime whenever Wavwal or Frostwingel shields stay active."
      ]
    },
    {
      id: "ambushers-cloak",
      name: "Ambusher's Cloak",
      role: "Back-Attack / Stealth Crit DPS",
      bucket: "Additive",
      maxCapPct: 45,
      maxCapLabel: "+25% Back-Attack Amp (+20% Base) / +15% Crit / +30% Crit DMG",
      baseStat: "Damage Amp (+3% Rare / +5% Epic / +10% base Legendary; +20% at +15)",
      coreEffect: "Damage Amp +25% for attacks in stealth or from behind.",
      tier1Plus10: "Back attacks gain +15% Crit Rate.",
      tier2Plus15: "Increases Crit Damage by +30% for 5s after landing a successful back attack. Refreshes duration on repeated triggers.",
      condition: "Attacking from stealth or behind the target.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "+25% Damage Amp from stealth/behind, +15% Crit Rate (+10), and +30% Crit DMG for 5s (+15).",
      engineReality: "Synced from Aniimo Companion (aniimotools.dev). Combines Additive Damage Amp with Crit Rate and Crit DMG (subject to global 300% Crit DMG cap; exact bucket split unconfirmed in game).",
      hiddenSecrets: [
        "Global Crit Damage is hard-capped at 300% (3.0x); keep total Crit DMG buffs below the cap on back-attack setups."
      ]
    },
    {
      id: "pearl-of-the-sea",
      name: "Pearl of the Sea",
      role: "Water Terrain DPS / REGEN Support",
      bucket: "Elemental Buff",
      maxCapPct: 15,
      maxCapLabel: "+15% Water DMG / -20% Water RES / +15% REGEN",
      baseStat: "REGEN (+3% Rare / +5% Epic / +10% base Legendary; +20% at +15)",
      coreEffect: "Increases Movement Speed by +25% and REGEN by +15% while in water terrain. Lasts 2s after leaving.",
      tier1Plus10: "While in a water field, increases Water damage dealt by +15%.",
      tier2Plus15: "Reduces Water resistance by 20% for 3s when attacking targets in water terrain.",
      condition: "Standing or attacking targets inside water terrain / puddles.",
      enhancementLevels: "Rare +5 / Epic +10 / Legendary +15",
      tooltipClaim: "+25% Move Speed and +15% REGEN in water, +15% Water DMG (+10), and -20% Water RES shred (+15).",
      engineReality: "Synced from Aniimo Companion (aniimotools.dev). Water RES shred folds into the elemental multiplier bucket alongside Sherro/Tempestra puddle synergy (unconfirmed in game).",
      hiddenSecrets: [
        "Pair with puddle-creators (Panpanta, Erlath, Sherro) to keep the Water terrain uptime active away from shorelines."
      ]
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
