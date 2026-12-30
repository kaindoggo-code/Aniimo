(function (global) {
  const DB = (global.ANIIMO_DB = global.ANIIMO_DB || {});

  DB.teamUnits = [
    {
      id: "umbral-glynsera",
      name: "Umbral Glynsera (Nova)",
      element: "Ice",
      role: "DPS",
      tags: ["Ice", "DebuffConsumer", "Pact10to5", "DebuffStacker"],
      teamBuffs: {},
      keyMechanic: "18 ATK / 15 REGEN. +15 Pact cuts Frost Tail Strike Ice stack cost 10 -> 5, fueling Omenbone Flute & Biting Wind."
    },
    {
      id: "umbral-thunderstorm-sherro",
      name: "Umbral Thunderstorm Sherro (Nova)",
      element: "Water",
      role: "DPS",
      tags: ["Water", "PuddleMaker", "PuddleKeeperPact"],
      teamBuffs: {},
      keyMechanic: "15 ATK / 18 REGEN (Water L3 + Electric L2). +15 Pact keeps water puddles intact (+30% Might +15% Amp)."
    },
    {
      id: "sugartini",
      name: "Sugartini",
      element: "Ice",
      role: "Support",
      tags: ["Ice", "DebuffStacker", "Healer"],
      teamBuffs: { elemBoostElement: "Ice", elemBoostPct: 56 },
      keyMechanic: "Pudding Storm gives +32%-56% Ice Boost (30s); Sugarfish Wave spawns 6 Sugarfish (+12 Ice stacks); Cream Heal restores 8% Max HP."
    },
    {
      id: "erlath",
      name: "Erlath",
      element: "Water",
      role: "Support",
      tags: ["Water", "PuddleAbsorber", "EPBattery"],
      teamBuffs: { elemBoostElement: "Water", elemBoostPct: 28 },
      keyMechanic: "Crazy Bubbles gives +16%-28% Water DMG (30s); Bubbles restores 4-7 EP per bubble + 10 EP on puddle absorb."
    },
    {
      id: "glacy",
      name: "Glacy",
      element: "Water",
      role: "Support",
      tags: ["Water", "Healer"],
      teamBuffs: { teamAmpPct: 15 },
      keyMechanic: "Glimmer Shot gives +15% whole-team Damage (20s); Spring of Life heals 36% Max HP over 6s."
    },
    {
      id: "jaguaraun",
      name: "Jaguaraun",
      element: "Lightning",
      role: "Break",
      tags: ["Lightning", "BasicTagOverride", "Overcharge"],
      teamBuffs: {},
      keyMechanic: "Overcharged Thunder Rush Claw (70 Might x2) counts as Basic Attack Damage (inherits Fission Needles & Lightning Surge)."
    },
    {
      id: "gachapus",
      name: "Gachapus",
      element: "Water",
      role: "DPS",
      tags: ["Water", "Dark", "BasicTagOverride"],
      teamBuffs: {},
      keyMechanic: "Bubble Barrage (140 Might) counts as Basic Attack Damage; Rigged Draw adds +200% DMG & 1.5x area."
    },
    {
      id: "luminelle",
      name: "Luminelle",
      element: "Lightning",
      role: "SupportAtk",
      tags: ["Lightning", "BasicBuffer", "SupportAtkException"],
      teamBuffs: { elemBoostElement: "Lightning", elemBoostPct: 35, basicAtkDmgPct: 49, breakEffPct: 28 },
      keyMechanic: "Hidden Support ATK Exception. Lightning Surge gives +28%-49% Basic DMG & +16%-28% BREAK; Self-Destruction adds +20%-35% Lightning Boost."
    },
    {
      id: "fragrancier",
      name: "Fragrancier",
      element: "Dark",
      role: "Support",
      tags: ["Dark", "BasicBuffer"],
      teamBuffs: { elemBoostElement: "Dark", elemBoostPct: 35, basicAtkDmgPct: 50 },
      keyMechanic: "Fragrance Bomb gives +20%-35% Dark Boost; Secret Fragrance Mark adds +50% Dark Basic Attack DMG."
    },
    {
      id: "eklue",
      name: "Eklue",
      element: "Wind",
      role: "SupportAtk",
      tags: ["Wind", "CritResShred", "SupportAtkException"],
      teamBuffs: { resShredElement: "Wind", resShredPct: 35, critResShredPct: 21 },
      keyMechanic: "Hidden Support ATK Exception. Reduces enemy CRIT Resistance by 12%-21% & Wind RES by 20%-35%."
    },
    {
      id: "cornet",
      name: "Cornet",
      element: "Wind",
      role: "DPS",
      tags: ["Wind", "MovementBuff", "LeafTornado"],
      teamBuffs: { movementBuff: true },
      keyMechanic: "Avian Harmony Ensemble (179 Might) expands AoE with 3 Movement buffs; Leaf Tornado absorbs nearby puddles for +100% extra DMG; +15 Pact cuts EP cost 8% per Symphony."
    },
    {
      id: "tromber",
      name: "Tromber",
      element: "Wind",
      role: "SupportAtk",
      tags: ["Wind", "MovementBuff", "SupportAtkException", "LeafTornado"],
      teamBuffs: { movementBuff: true, elemBoostElement: "Wind", elemBoostPct: 25, resShredElement: "Wind", resShredPct: 15, critDmgPct: 49 },
      keyMechanic: "Support ATK Exception: scales off ATK directly when it exceeds 7 × min(Level,60) + 0.3 × ATK (unconfirmed in game).* Waltz gives +28%-49% Crit DMG (+30% w/ 3 Movements); Leaf Tornado absorbs puddles for +100% DMG; Spiral Blade -15% Wind RES."
    },
    {
      id: "chirpi",
      name: "Chirpi",
      element: "Wind",
      role: "Support",
      tags: ["Wind", "MovementBuff", "LeafTornado"],
      teamBuffs: { movementBuff: true },
      keyMechanic: "March provides Movement-series heal (0.8% HP/s), enables the +30% 3-Movement Resonance bonus, and Leaf Tornado absorbs puddles for +100% DMG."
    },
    {
      id: "royalby",
      name: "Royalby",
      element: "Wind",
      role: "Support",
      tags: ["Wind", "DomainTrigger", "EPSteal", "ChaosEPDrain"],
      teamBuffs: {},
      keyMechanic: "Queen's Domain triggers on Wind switch-ins (0.5s ICD); Crown siphons 8-12 EP/s from 5 targets + 3s stun; Puff Lightshot taxes -10 EP on enemy switch."
    },
    {
      id: "stellarys",
      name: "Stellarys",
      element: "Dark",
      role: "DPS",
      tags: ["Dark", "CloneUser", "CloneCancelRisk"],
      teamBuffs: {},
      keyMechanic: "Shadow Magic clones (20% DMG) + 15% Shooting Stars amp. Caution: casting actives too fast deletes active clones."
    },
    {
      id: "irisalis",
      name: "Irisalis",
      element: "Grass",
      role: "DPS",
      tags: ["Grass", "CloneUser", "SelfRevive"],
      teamBuffs: {},
      keyMechanic: "3-min passive self-revive; +15 Pact spawns extra clones on clone attack, looping Floral Rainbow Feather (+5 EP/Ult per summon)."
    },
    {
      id: "somniwing",
      name: "Somniwing",
      element: "Grass",
      role: "RegenScaler",
      tags: ["Grass", "RegenScaler", "SleepCC", "EPBattery"],
      teamBuffs: { sleepVulnPct: 25, epRecoveryPct: 36 },
      keyMechanic: "REGEN Scaler follows 7 × min(Level,60) + 0.3 × ATK, or ATK if higher (unconfirmed in game).* Sleeps non-Grass targets (+25% DMG taken); Ethereal Light Wave boosts team EP regen +24%-36%."
    },
    {
      id: "dreaple",
      name: "Dreaple",
      element: "Dark",
      role: "Support",
      tags: ["Dark"],
      teamBuffs: { elemBoostElement: "Dark", elemBoostPct: 35 },
      keyMechanic: "Dream Blast boosts team Dark Damage by 20%-35% (30s) and stacks Drowsiness."
    },
    {
      id: "melloblum",
      name: "Melloblum",
      element: "Grass",
      role: "SupportAtk",
      tags: ["Grass", "CritDMGBuffer", "SupportAtkException"],
      teamBuffs: { critDmgPct: 84 },
      keyMechanic: "Support ATK Exception: scales off ATK directly when it exceeds 7 × min(Level,60) + 0.3 × ATK (unconfirmed in game).* Rose Garden grants +70%-84% Grass Crit DMG (30s); Thorny Blessing procs thorns on Grass crits."
    },
    {
      id: "glameep",
      name: "Glameep",
      element: "Grass",
      role: "Support",
      tags: ["Grass", "ShieldSteal"],
      teamBuffs: { elemBoostElement: "Grass", elemBoostPct: 15, resShredElement: "Grass", resShredPct: 14 },
      keyMechanic: "Reduces Grass RES 8%-14%, gives Grass allies +15% DMG at Energy Full, doubles Bubble Shield (14%), and steals 80% of enemy shields."
    },
    {
      id: "leafy",
      name: "Leafy",
      element: "Grass",
      role: "Support",
      tags: ["Grass", "EPBattery", "Turf"],
      teamBuffs: { elemBoostElement: "Grass", elemBoostPct: 15 },
      keyMechanic: "Vitality Blooms restores 2.4-3.6 EP/s + 1% HP/s to Grass allies; Lotus Bloom heals 15% & adds +15% Grass Boost."
    },
    {
      id: "crocobask",
      name: "Crocobask",
      element: "Grass",
      role: "DPS",
      tags: ["Grass", "DamageReduction"],
      teamBuffs: { elemBoostElement: "Grass", elemBoostPct: 28 },
      keyMechanic: "Deepwater Croc King grants +16%-28% Grass Boost (30s) & triggers Withered Wood blasts every 5 Grass hits."
    },
    {
      id: "infergon",
      name: "Infergon",
      element: "Fire",
      role: "DPS",
      tags: ["Fire", "DebuffStacker"],
      teamBuffs: {},
      keyMechanic: "Hot/Lava Breath stack 8 Fire Debuff; +15 Pact adds Sweeping Breath & raises Fire Debuff cap 8 -> 12."
    },
    {
      id: "magmarex",
      name: "Magmarex",
      element: "Fire",
      role: "Break",
      tags: ["Fire", "FireRemoverWithoutPact"],
      teamBuffs: {},
      keyMechanic: "Burning Sun gains +2% DMG per Fire stack; +15 Pact prevents removing Fire Debuff stacks from targets."
    },
    {
      id: "flamerion",
      name: "Flamerion",
      element: "Fire",
      role: "RegenScaler",
      tags: ["Fire", "RegenScaler", "DebuffStacker", "EPBattery"],
      teamBuffs: {},
      keyMechanic: "REGEN Scaler follows 7 × min(Level,60) + 0.3 × ATK, or ATK if higher (unconfirmed in game).* Drops 12 Fire stacks & restores up to 43.2 EP via Phantom Barrage."
    },
    {
      id: "sparkelf",
      name: "Sparkelf",
      element: "Fire",
      role: "Support",
      tags: ["Fire", "ShieldBreaker"],
      teamBuffs: { elemBoostElement: "Fire", elemBoostPct: 48 },
      keyMechanic: "Inspiration (+15%-18% Fire) + Keep the Fire Bolt Going (+25%-30% Fire); Leaping Sparks makes shielded enemies take +100% DMG."
    },
    {
      id: "waleetle",
      name: "Waleetle",
      element: "Earth",
      role: "DPS",
      tags: ["Earth", "ShieldBreaker"],
      teamBuffs: {},
      keyMechanic: "Darkwheel Slash deals +400% (5x) damage to shields; +15 Pact reduces Sandstorm Spin drain 10 -> 8 EP/s."
    },
    {
      id: "hexxin",
      name: "Hexxin",
      element: "Dark",
      role: "Break",
      tags: ["Dark", "AntiHeal", "AntiShield", "PullUser"],
      teamBuffs: {},
      keyMechanic: "Malicious Outburst & Oozing Malice cut enemy shields & healing received by 44%-78% (20s) + Black Hole Domain pull."
    },
    {
      id: "jeburst",
      name: "Jeburst",
      element: "Water",
      role: "Break",
      tags: ["Water", "AntiHeal"],
      teamBuffs: { resShredElement: "Water", resShredPct: 15, breakEffPct: 25 },
      keyMechanic: "Darkwing Spin cuts enemy healing by 70%; Aqua Wing Spin shreds Water RES 15%; Waterfall Pool +25% BREAK."
    },
    {
      id: "ekrim",
      name: "Ekrim",
      element: "Dark",
      role: "Break",
      tags: ["Dark", "BreakSteal"],
      teamBuffs: { breakEffPct: 20 },
      keyMechanic: "Honor Among Thieves steals 20% BREAK Efficiency (20s); Flamewing Slash locks targets for 20s."
    },
    {
      id: "fenmane",
      name: "Fenmane",
      element: "Lightning",
      role: "DPS",
      tags: ["Lightning", "ThunderField"],
      teamBuffs: {},
      keyMechanic: "Thunder Field triggers extra Lightning hits every 0.2s; Thunder Imprint banks 8s of damage + explodes for +100% at 10 stacks."
    },
    {
      id: "dazmand",
      name: "Dazmand",
      element: "Lightning",
      role: "DPS",
      tags: ["Lightning", "MultiHitLightning"],
      teamBuffs: { critRatePct: 35 },
      keyMechanic: "Lightning Storm hits 12x (feeding Thunder Field 0.2s procs); Thunder Sweep gives whole team +20%-35% Lightning Crit Rate."
    },
    {
      id: "besauce",
      name: "Besauce",
      element: "Lightning",
      role: "Support",
      tags: ["Lightning", "EPBattery"],
      teamBuffs: { resShredElement: "Lightning", resShredPct: 42 },
      keyMechanic: "Electric Dance Frenzy shreds Lightning RES by 24%-42% (30s); Charged Geyser restores 15 EP + 0.8-1.2 EP/s."
    },
    {
      id: "grizbo",
      name: "Grizbo",
      element: "Earth",
      role: "DPS",
      tags: ["Earth", "ClawMark"],
      teamBuffs: {},
      keyMechanic: "Applies 6 Claw Marks (Rock Smash 260 Might Ult), detonates for +10% Might/stack + 2s stun; +15 Pact retains 50% stacks."
    },
    {
      id: "coraliz",
      name: "Coraliz",
      element: "Earth",
      role: "Support",
      tags: ["Earth", "CoralSpike", "EPBattery"],
      teamBuffs: {},
      keyMechanic: "Coral Spike Growth deals 3 Might bonus damage & restores 0.8-1.2 EP per Earth hit (up to 36 EP)."
    },
    {
      id: "minespine",
      name: "Minespine",
      element: "Earth",
      role: "Break",
      tags: ["Earth", "EarthPulse"],
      teamBuffs: {},
      keyMechanic: "Seismic Wave pulses Earth shockwaves every 1s for 8s (extra shockwaves when hit w/ +15 Pact), feeding Coral Spike."
    },
    {
      id: "bouldus",
      name: "Bouldus",
      element: "Earth",
      role: "DPS",
      tags: ["Earth"],
      teamBuffs: {},
      keyMechanic: "Clay Ball applies Disintegration; Boulder Blast + Rock Tackle generate 10 Rock Piles."
    },
    {
      id: "helion",
      name: "Helion",
      element: "Light",
      role: "DPS",
      tags: ["Light", "Transform"],
      teamBuffs: {},
      keyMechanic: "Transforms into Soleon (+15% Amp + Ring of Golden Sun +30% Bombardment); +15 Pact heals 4% & 75% chance keep Solar Halo."
    },
    {
      id: "lunara",
      name: "Lunara",
      element: "Light",
      role: "DPS",
      tags: ["Light", "Transform"],
      teamBuffs: { resShredElement: "Light", resShredPct: 15 },
      keyMechanic: "Transforms into Fennelun (+15% Amp), shreds -15% Light RES (Fox Mark); +15 Pact pulls & doubles Moon Impact AoE."
    },
    {
      id: "turbo",
      name: "Turbo",
      element: "Wind",
      role: "Support",
      tags: ["Wind", "Dark"],
      teamBuffs: { teamAmpPct: 30, breakEffPct: 30, elemBoostElement: "Dark", elemBoostPct: 36 },
      keyMechanic: "Shrouded in Mist boosts team DMG & BREAK by +30% and Dark DMG by +30%-36%, plus drops 7 healing collectibles."
    },
    {
      id: "gracewing",
      name: "Gracewing",
      element: "Wind",
      role: "Support",
      tags: ["Wind", "OffFieldCleanse", "Healer"],
      teamBuffs: { epRecoveryPct: 20 },
      keyMechanic: "Phantom Dance auto-cleanses from off-field; Purifying Dance +20% EP recovery; Phantomflies +20 EP; 30% Max HP emergency heal."
    },
    {
      id: "scorchhowl",
      name: "Scorchhowl",
      element: "Fire",
      role: "DPS",
      tags: ["Fire", "EPDump"],
      teamBuffs: {},
      keyMechanic: "Burn Breaker consumes all remaining EP (+30% DMG per 10 EP); Fire Kick gives 0-EP dodge (+20% DMG); +15 Pact 6m dash."
    },
    {
      id: "bailite",
      name: "Bailite",
      element: "Earth",
      role: "DPS",
      tags: ["Earth", "StationaryTurret"],
      teamBuffs: {},
      keyMechanic: "Cannon Mode lowers chassis and grips the ground for EP-fueled AoE cannon fire; Cozite Nest Sentry triggers coordinated attacks on party Skill/Ult."
    },
    {
      id: "tuckin",
      name: "Tuckin",
      element: "Grass",
      role: "Break",
      tags: ["Grass", "StationaryTurret", "Healer"],
      teamBuffs: { breakEffPct: 20 },
      keyMechanic: "Draw Nourishment roots firmly in soil (+20% BREAK efficiency for self/Hummins + 50% instant / 2%/s heal); Breaking Roar unleashes 165-Might BREAK shockwave."
    },
    {
      id: "panpanta",
      name: "Panpanta",
      element: "Water",
      role: "SupportAtk",
      tags: ["Water", "PuddleMaker", "SkillEcho05s", "SupportAtkException"],
      teamBuffs: {},
      keyMechanic: "Support ATK Exception: scales off ATK directly when it exceeds 7 × min(Level,60) + 0.3 × ATK (unconfirmed in game).* + 150% BREAK basics & Water Cannonade puddles. Splash Shield adds an extra skill-damage hit every 0.5s for 15s."
    },
    {
      id: "piopiota",
      name: "Piopiota",
      element: "Water",
      role: "Support",
      tags: ["Water", "PuddleMaker", "PuddleAbsorber", "Healer"],
      teamBuffs: {},
      keyMechanic: "Surf spawns 4 puddles; Surge absorbs up to 4 puddles (doubling the 4% team heal per puddle); Dark Tide absorbs 4 puddles for extra 15% BREAK DR stacks."
    },
    {
      id: "mesmerowl",
      name: "Mesmerowl",
      element: "Wind",
      role: "Support",
      tags: ["Wind", "HealBounce", "EPBattery", "ChaosEPDrain"],
      teamBuffs: { epRecoveryPct: 42 },
      keyMechanic: "Wind Bomb Therapy bounces up to 5 times healing the team 5% Max HP each return bounce; Wind Blade Strikes cuts target EP recovery -36%; Mesmerwave Recharge +28%-42%."
    },
    {
      id: "dewple",
      name: "Dewple",
      element: "Water",
      role: "DPS",
      tags: ["Water", "SelfDebuffConsumer", "ChaosEPDrain"],
      teamBuffs: { elemBoostElement: "Water", elemBoostPct: 14 },
      keyMechanic: "Current Jet eats 2 stacks of Dewple's OWN [Water Debuff] per hit for +50% Might; Rapids Dewdrop drains -10 EP/s for 6s (-60 EP)."
    },
    {
      id: "hypnyto",
      name: "Hypnyto",
      element: "Wind",
      role: "DPS",
      tags: ["Wind", "LaserArray03s"],
      teamBuffs: {},
      keyMechanic: "Dazzling Prismglare links 3 Refracting Feathers into a 0.3s-tick 8s closed laser polygon that Featherblade Chase teleports under targets."
    },
    {
      id: "rookey",
      name: "Rookey",
      element: "Earth",
      role: "Break",
      tags: ["Earth", "AllyRicochet", "Counter02s"],
      teamBuffs: {},
      keyMechanic: "Bouncy Sling adds +15% BREAK DMG taken & ricochets off ALLIES; Ballistic Guard fires 10-Might counter shockwaves every 0.2s."
    },
    {
      id: "whirlbite",
      name: "Whirlbite",
      element: "Water",
      role: "DPS",
      tags: ["Water", "ActOrMoveTax"],
      teamBuffs: {},
      keyMechanic: "Dual-tax kit: Serrated Bite deals 12.5 Might every 5m target moves (10s), while Bone-Splitting Bite deals 12.5 Might every basic/skill cast (10s)."
    },
    {
      id: "sugarslime",
      name: "Sugarslime",
      element: "Ice",
      role: "Support",
      tags: ["Ice", "JumpBlocker", "EPOrbs"],
      teamBuffs: {},
      keyMechanic: "Sugary Gravity slows 50% and BLOCKS jumping for 2s before center pull; Sugary Downpour & Tackle drop Sweet Blobs (+5.6-8.4 EP)."
    },
    {
      id: "tempestra",
      name: "Tempestra (S2)",
      element: "Water",
      role: "DPS",
      tags: ["Water", "TimeStop", "BreakPause", "TrueDmgBank", "FixedCrit20"],
      teamBuffs: {},
      keyMechanic: "Trait Tidal Rhythm fixes Crit Rate at 20% (+40% Crit DMG); Hold the Note Ult (200) stops time 2s, pauses Break timer & guaranteed-crits; On the Record deals 35% recorded skill/Ult DMG as True DMG."
    },
    {
      id: "conchkid",
      name: "Conchkid (S2)",
      element: "Ice",
      role: "SupportAtk",
      tags: ["Ice", "ShieldBuffer", "Momentum"],
      teamBuffs: { teamAmpPct: 35, elemBoostElement: "Ice", elemBoostPct: 42 },
      keyMechanic: "0-EP Sound the Charge grants 20%-35% Team Amp (ATK-scaled) + 28% Ice w/ 2 Momentum; Winter's Howl Ult gives +28% Ice (+14% extra to shielded allies); Victory Cry shields on 10 ally HP losses."
    },
    {
      id: "malevsera",
      name: "Malevsera (S2)",
      element: "Ice",
      role: "Break",
      tags: ["Ice", "SelfHPLoss", "AntiHeal", "Execute"],
      teamBuffs: {},
      keyMechanic: "Unmasked (+20% Ice) drains 10% current HP/cast >50% HP (shields first), maxing Vicious Streak (+50% BREAK Eff @ 50% HP) & feeding Conchkid Victory Cry; Fiend's Verdict executes <10% HP."
    },
    {
      id: "wavwal",
      name: "Wavwal (S2)",
      element: "Ice",
      role: "Support",
      tags: ["Ice", "Shielder", "EPBattery"],
      teamBuffs: { epRecoveryPct: 36 },
      keyMechanic: "Weather the Storm grants 15% Max HP team shield + 16-24 EP; Cold Current grants +24%-36% Energy Regen to shielded Ice allies; Cold Snap adds 10% shield + 24 EP."
    },
    {
      id: "frostwingel",
      name: "Frostwingel (S2)",
      element: "Ice",
      role: "DPS",
      tags: ["Ice", "DebuffStacker", "SelfShield"],
      teamBuffs: {},
      keyMechanic: "Glacial Ward stacks Frostmark on Basics (max 30) & detonates for 10% ATK shield (8s), triggering Conchkid Momentum; Icicle Barrage adds +25% Ice Boost."
    },
    {
      id: "tempelody",
      name: "Tempelody (S2)",
      element: "Water",
      role: "Support",
      tags: ["Water", "PuddleMaker", "HealBounce", "EPBattery"],
      teamBuffs: { epRecoveryPct: 30 },
      keyMechanic: "Tidal Echo gains Wavenotes on Water crits -> spends 2/hit x 3 = +43.2 EP per cast! For Old Times' Sake adds +20%-30% Energy Recharge; Breaking Wave (Coraldune) drops puddles."
    },
    {
      id: "jargoyle",
      name: "Jargoyle (S2)",
      element: "Earth",
      role: "SupportAtk",
      tags: ["Earth", "AlternatingSkill", "ProjectileWall"],
      teamBuffs: { elemBoostElement: "Earth", elemBoostPct: 54.6 },
      keyMechanic: "Shard by Shard gains Pottery Shards on alternating party skills (6 shards = up to +54.6% Earth Boost via 0-EP Every Piece Counts); Got You Covered destroys projectiles & adds +35% Earth."
    },
    {
      id: "jartillary",
      name: "Jartillary (S2)",
      element: "Earth",
      role: "DPS",
      tags: ["Earth", "FormSwitch", "ResShred"],
      teamBuffs: { resShredElement: "Earth", resShredPct: 15 },
      keyMechanic: "Flexible Assembly grants +25% DMG Amp (10s) every [Suppression] <-> [Bombardment] switch; Shards of Fury shreds -15% Earth RES; Overcharged Pot Cannon (185 Might)."
    },
    {
      id: "streap",
      name: "Streap (S2)",
      element: "Fire",
      role: "DPS",
      tags: ["Fire", "DebuffConsumer", "FireDoT"],
      teamBuffs: { elemBoostElement: "Fire", elemBoostPct: 28 },
      keyMechanic: "Steam Furnace gains Thermal Pressure from ANY teammate's Fire Debuff (max 20) -> 0-EP Flaming Trail converts 20 stacks into +44.8% party Fire DoT; Ult adds +28% Fire."
    },
    {
      id: "stashix",
      name: "Stashix (S2)",
      element: "Earth",
      role: "Break",
      tags: ["Earth", "AlternatingSkill", "MinionSummon"],
      teamBuffs: { breakEffPct: 40 },
      keyMechanic: "Gold Rush drops Kim coins on alternating skills (+40% BREAK Eff @ 5); All Hands on Deck Ult summons 3 Tressix minions; You've Been Warned cuts enemy DMG dealt by 40%."
    }
  ];

  DB.teamPresets = [
    {
      id: "team-nova-umbrals",
      name: "1. My Nova Umbrals Squad",
      subtitle: "Glynsera Ice + Sherro Puddle + Sugartini +56% Ice + Erlath EP",
      bustedReasoning: "Anti-meta Omenbone Flute (+65% Elemental/Debuff bucket) avoids Echoing Grimoire's cast-reset trap on Glynsera while her +15 Pact cuts Frost Tail Strike stack cost (10 -> 5). Sugartini injects +56% Ice Boost and 6 Sugarfish (+12 Ice stacks), while Sherro +15 Pact keeps water puddles intact for Erlath (+10 EP/absorb) — just keep Glynsera off wet ground so Water doesn't overwrite Ice.",
      activeSlot: 0,
      slots: [
        { unitId: "umbral-glynsera", itemId: "omenbone-flute" },
        { unitId: "umbral-thunderstorm-sherro", itemId: "ferocious-fang" },
        { unitId: "sugartini", itemId: "auspicious-bell" },
        { unitId: "erlath", itemId: "spirited-feather" }
      ]
    },
    {
      id: "team-basic-hijack",
      name: "2. Basic-Attack Tag Hijack",
      subtitle: "Jaguaraun & Gachapus skills tagged Basic Attack + Luminelle/Fragrancier/Eklue",
      bustedReasoning: "Exploits RO-style engine tag inheritance: Jaguaraun's Overcharged Thunder Rush Claw (70 Might x2) and Gachapus's 5s Bubble Barrage (140 Might) are secretly tagged as Basic Attack Damage. That lets Fission Needles (50% 2x Basic proc + +30% full-EP Amp) and Luminelle's +49% Basic Lightning Boost multiply active skills, while Eklue shreds Crit RES by 21%.",
      activeSlot: 0,
      slots: [
        { unitId: "jaguaraun", itemId: "fission-needles" },
        { unitId: "gachapus", itemId: "fission-needles" },
        { unitId: "luminelle", itemId: "spirited-feather" },
        { unitId: "eklue", itemId: "vanguards-whistle" }
      ]
    },
    {
      id: "team-3-movement",
      name: "3. 3-Movement Wind & Crit-Overcap",
      subtitle: "Cornet + Tromber + Chirpi (+30% Movement) + Royalby Queen's Domain",
      bustedReasoning: "Running 3 Movement supports (Cornet, Tromber, Chirpi) triggers Cornet's 3-Movement Resonance (+30% to all Movement buffs + expanded beam AoE), spiking team Crit DMG before Tromber (who breaks the Support ATK rule) even attacks. Breathbinder Sash +15 converts any overcapped Crit Rate above 100% into bonus Crit DMG without wasting a roll.",
      activeSlot: 0,
      slots: [
        { unitId: "cornet", itemId: "breathbinder-sash" },
        { unitId: "tromber", itemId: "ferocious-fang" },
        { unitId: "chirpi", itemId: "auspicious-bell" },
        { unitId: "royalby", itemId: "spirited-feather" }
      ]
    },
    {
      id: "team-clone-sleep",
      name: "4. Clone + Sleep + REGEN-DPS",
      subtitle: "Stellarys + Irisalis clone loop + Somniwing REGEN scaler + Fragrancier",
      bustedReasoning: "Two hidden rules abused at once: Somniwing follows 7 × min(Level,60) + 0.3 × ATK, or ATK if higher (unconfirmed in game),* making Spirited Feather +15 (REGEN + 20% CDR) a pure DPS item — while Irisalis +15 Pact feeds Floral Rainbow Feather (+5 EP & +5 Ult per clone summon, +24% Amp/Crit at 3 clones) under Fragrancier's +35% Dark Boost & Somniwing's +25% Sleeping Vulnerability.",
      activeSlot: 2,
      slots: [
        { unitId: "stellarys", itemId: "supreme-elixir" },
        { unitId: "irisalis", itemId: "floral-rainbow-feather" },
        { unitId: "somniwing", itemId: "spirited-feather" },
        { unitId: "fragrancier", itemId: "auspicious-bell" }
      ]
    },
    {
      id: "team-grass-crit",
      name: "5. Grass Crit-Thorn & Shield-Steal",
      subtitle: "Melloblum +84% Grass Crit DMG + Glameep 80% shield steal + Leafy + Crocobask",
      bustedReasoning: "Stacks Melloblum (+84% Grass Crit DMG & Support ATK Exception: ATK direct when above 7 × min(Level,60) + 0.3 × ATK (unconfirmed in game)*) with Crocobask (+28% Grass Boost + 5-hit Withered Wood blasts) and Glameep (-14% Grass RES, +15% Grass DMG, 80% shield steal) so every Petal crit shreds shields and triggers Rose Mark heals off crit count.",
      activeSlot: 0,
      slots: [
        { unitId: "crocobask", itemId: "supreme-elixir" },
        { unitId: "melloblum", itemId: "ferocious-fang" },
        { unitId: "glameep", itemId: "auspicious-bell" },
        { unitId: "leafy", itemId: "spirited-feather" }
      ]
    },
    {
      id: "team-fire-bank",
      name: "6. Fire Stack Bank & Overflowing Orb",
      subtitle: "Infergon 12-stack Pact + Magmarex + Flamerion REGEN scaler + Sparkelf",
      bustedReasoning: "Turns Magmarex from a stack grief into a battery: Magmarex +15 Pact prevents Burning Sun from wiping Infergon's 12-stack Fire cap (+24% Burning Sun DMG & full Omenbone Flute uptime). Meanwhile Flamerion follows 7 × min(Level,60) + 0.3 × ATK, or ATK if higher (using Spirited Feather as an offensive stat stick) while Sparkelf stacks Overflowing Orbs and -42% Fire RES.",
      activeSlot: 2,
      slots: [
        { unitId: "infergon", itemId: "omenbone-flute" },
        { unitId: "magmarex", itemId: "gargantuan-horn" },
        { unitId: "flamerion", itemId: "spirited-feather" },
        { unitId: "sparkelf", itemId: "auspicious-bell" }
      ]
    },
    {
      id: "team-anti-shield-heal",
      name: "7. 400% Shield-Break & Anti-Heal",
      subtitle: "Waleetle 5x vs shields + Hexxin -78% heal/shield + Jeburst + Ekrim",
      bustedReasoning: "Designed to punish shield/sustain bosses: Hexxin slashes enemy healing and shields while Jeburst piles on -70% anti-heal. Waleetle equips Explosive Gloves (holding EP for ~95% Additive Amp) so Darkwheel Slash's +400% Shield DMG (5x total) obliterates any barrier that remains.",
      activeSlot: 0,
      slots: [
        { unitId: "waleetle", itemId: "explosive-gloves" },
        { unitId: "hexxin", itemId: "gargantuan-horn" },
        { unitId: "jeburst", itemId: "riftbreaker-goggles" },
        { unitId: "ekrim", itemId: "vanguards-whistle" }
      ]
    },
    {
      id: "team-thunder-field",
      name: "8. 0.2s Thunder Field & Banked Nuke",
      subtitle: "Fenmane 8s bank + Dazmand 12-hit + Besauce -42% Lightning RES + Luminelle",
      bustedReasoning: "Multi-hit ICD abuse: Dazmand's 12-hit Lightning Storm triggers Fenmane's Thunder Field every 0.2s (+2 Thunderbond w/ Pact) and supercharges Fenmane's 8-second Thunder Imprint damage bank. Besauce cuts Lightning RES by 42% and Luminelle stacks +49% Basic Lightning DMG alongside Breathbinder Sash Crit conversion.",
      activeSlot: 0,
      slots: [
        { unitId: "fenmane", itemId: "breathbinder-sash" },
        { unitId: "dazmand", itemId: "heartseeker-pendant" },
        { unitId: "besauce", itemId: "auspicious-bell" },
        { unitId: "luminelle", itemId: "spirited-feather" }
      ]
    },
    {
      id: "team-earth-coral",
      name: "9. Earthquake Claw-Mark & Coral EP",
      subtitle: "Grizbo 50% Claw retain + Coraliz 36 EP Earth loop + Minespine + Bouldus",
      bustedReasoning: "Infinite Earth-hit loop: Minespine's 1s Seismic Wave ticks Earth damage continuously to max out Coraliz's Coral Spike Growth (bonus 3-Might procs + up to 36 EP refunded), while Grizbo's +15 Pact retains 50% of Claw Mark stacks after Earthquake & Critical Hit instead of zeroing them.",
      activeSlot: 0,
      slots: [
        { unitId: "grizbo", itemId: "ferocious-fang" },
        { unitId: "coraliz", itemId: "auspicious-bell" },
        { unitId: "minespine", itemId: "gargantuan-horn" },
        { unitId: "bouldus", itemId: "supreme-elixir" }
      ]
    },
    {
      id: "team-dual-transform",
      name: "10. Dual-Transform + Off-Field Cleanse",
      subtitle: "Helion + Lunara + Turbo +30% Team DMG + Gracewing off-field cleanse",
      bustedReasoning: "Stays permanently transformed and debuff-free: Helion (Soleon transform + +15% self Amp + Ring of the Golden Sun) and Lunara (+15% Light Boost & Crit RES shred) ride Turbo's +30% Team DMG, while Gracewing sits safely on the bench auto-triggering Phantom Dance cleanse and +20% EP recovery.",
      activeSlot: 0,
      slots: [
        { unitId: "helion", itemId: "supreme-elixir" },
        { unitId: "lunara", itemId: "vanguards-whistle" },
        { unitId: "turbo", itemId: "auspicious-bell" },
        { unitId: "gracewing", itemId: "spirited-feather" }
      ]
    },
    {
      id: "team-turf-marching-ep",
      name: "11. Turf Seeds + Marching Flask EP Battery",
      subtitle: "Leafy Turf + Seeds of Spring (0.5% HP/s) + Glameep Marching Flask (40% +10 EP)",
      bustedReasoning: "Anti-meta terrain & heal-proc slot machine: Leafy lays Grass Turf (12s-20s) so Seeds of Spring ticks 0.5% Max HP/s — negligible solo heal, but every tick can trigger Marching Flask (+15 doubles from 20% to 40% chance for +10 EP when REGEN Pot > 15). Glameep stays active to feed party EP/shields, Melloblum scales off ATK (+84% Grass Crit DMG), and Gachapus spams Basic-tagged Bubble Barrage + Fission Needles.",
      activeSlot: 1,
      slots: [
        { unitId: "leafy", itemId: "seeds-of-spring" },
        { unitId: "glameep", itemId: "marching-flask" },
        { unitId: "melloblum", itemId: "ferocious-fang" },
        { unitId: "gachapus", itemId: "fission-needles" }
      ]
    },
    {
      id: "team-stationary-fortress",
      name: "12. Stationary Cannon & Counter Fortress",
      subtitle: "Bailite Cannon + Tuckin Rooted + Nature's Breath (25% DR) + Minespine Avenging Gear",
      bustedReasoning: "Turns a 'horrible' stand-still item into free defense: Nature's Breath (standing still 3s grants 25% DMG Reduction + skill-cast HP heal, breaking if you move) punishes mobile kits, so we give it to Bailite (grips ground in Cannon Mode) and Tuckin (Draw Nourishment roots firmly in soil for +20% BREAK & heals). Minespine wears Avenging Gear (+30% next BREAK DMG + 50% chance for +10 EP on Counter hits) while Coraliz refunds up to 36 EP off Minespine's Earth pulses.",
      activeSlot: 0,
      slots: [
        { unitId: "bailite", itemId: "natures-breath" },
        { unitId: "tuckin", itemId: "natures-breath" },
        { unitId: "minespine", itemId: "avenging-gear" },
        { unitId: "coraliz", itemId: "auspicious-bell" }
      ]
    },
    {
      id: "team-puddle-wind-surge",
      name: "13. Infinite Puddle Wind & 0.5s Splash",
      subtitle: "Panpanta 0.5s Echo + Sherro Puddle Keep + Cornet Leaf Tornado (+100%) + Piopiota Surge",
      bustedReasoning: "Cross-element puddle theft: Sherro +15 Pact stops absorbing water from deleting puddles, Panpanta spawns puddles while Splash Shield echoes every skill hit at 0.5s ICD (Support ATK Exception: ATK direct when above 7 × min(Level,60) + 0.3 × ATK, unconfirmed in game)*, Cornet's Wind Leaf Tornado absorbs puddles for +100% extra damage, and Piopiota's Surge absorbs up to 4 puddles at once to double healing per puddle.",
      activeSlot: 0,
      slots: [
        { unitId: "panpanta", itemId: "ferocious-fang" },
        { unitId: "umbral-thunderstorm-sherro", itemId: "explosive-gloves" },
        { unitId: "cornet", itemId: "breathbinder-sash" },
        { unitId: "piopiota", itemId: "miraculous-fleece" }
      ]
    },
    {
      id: "team-owl-bounce-battery",
      name: "14. 5-Bounce Owl Heal -> Marching Flask EP",
      subtitle: "Mesmerowl Marching Flask (5x bounces) + Gachapus Fission Needles + Eklue + Sparkelf",
      bustedReasoning: "Turns a single 10-EP Wind cast into 5 heal rolls for Marching Flask (+40% chance for +10 EP at REGEN > 15): Mesmerowl's Wind Bomb Therapy bounces up to 5 times healing the whole team 5% Max HP each return while Mesmerwave Recharge adds +42% EP recovery. Feeds Basic-tagged Gachapus (Bubble Barrage + Fission Needles), Eklue (-35% Wind RES / -21% Crit RES / ATK scaler), and Sparkelf (+100% vs shielded targets).",
      activeSlot: 0,
      slots: [
        { unitId: "mesmerowl", itemId: "marching-flask" },
        { unitId: "gachapus", itemId: "fission-needles" },
        { unitId: "eklue", itemId: "ferocious-fang" },
        { unitId: "sparkelf", itemId: "auspicious-bell" }
      ]
    },
    {
      id: "team-self-debuff-shield-melt",
      name: "15. Self-Debuff Flood & Shield Melt",
      subtitle: "Dewple Own-Debuff Jet + Piopiota Puddles + Sparkelf (+100% vs Shield) + Waleetle (5x)",
      bustedReasoning: "Asshole-dev loophole squad #1: Dewple's Current Jet consumes stacks of its OWN [Water Debuff] for +50% Might per hit instead of cleansing them—so Piopiota lays 4 wet puddles via Surf while surging team heals. Meanwhile Sparkelf drops Leaping Sparks (+100% increased DMG while shielded for 20s) so Waleetle's Darkwheel Slash (+400% vs shields) + Explosive Gloves melts shielded bosses instantly.",
      activeSlot: 0,
      slots: [
        { unitId: "dewple", itemId: "omenbone-flute" },
        { unitId: "sparkelf", itemId: "auspicious-bell" },
        { unitId: "waleetle", itemId: "explosive-gloves" },
        { unitId: "piopiota", itemId: "miraculous-fleece" }
      ]
    },
    {
      id: "team-ally-bounce-laser-web",
      name: "16. Ally-Bounce, 0.2s Counter & 0.3s Web",
      subtitle: "Rookey Avenging Ballistic Guard + Hypnyto 0.3s Laser Web + Ekrim Distance-Crit + Gracewing",
      bustedReasoning: "Turns positioning & friendly fire into DPS: Rookey bounces Bouncy Sling (+15% BREAK DMG taken) off your own teammates and stands in Ballistic Guard (20% DR + 0.2s counter shockwaves) fueling Avenging Gear (+30% next BREAK + 50% +10 EP). Hypnyto relocates a 0.3s-tick 3-feather laser web beneath enemies, Ekrim blinks out for 0%-30% distance-scaled Crit Rate (+20% BREAK steal), and Gracewing auto-cleanses off-field.",
      activeSlot: 0,
      slots: [
        { unitId: "rookey", itemId: "avenging-gear" },
        { unitId: "hypnyto", itemId: "breathbinder-sash" },
        { unitId: "ekrim", itemId: "vanguards-whistle" },
        { unitId: "gracewing", itemId: "auspicious-bell" }
      ]
    },
    {
      id: "team-chaos-ep-prison",
      name: "17. Chaos EP-Drain & No-Escape Prison",
      subtitle: "Royalby (-10/switch + 5x Crown) + Dewple (-60 EP) + Mesmerowl (-36% regen) + Scorchhowl (8s Lock)",
      bustedReasoning: "Built specifically for Chaos Egg Heist (not Overworld dummies): Royalby equips Rekindling Feather wipe-insurance while draining 8-12 EP/s from 5 targets + taxing enemy switches -10 EP (Puff Lightshot). Dewple's Rapids Dewdrop pulls and strips another -60 EP over 6s, Mesmerowl cuts enemy EP recovery -36%, and Scorchhowl lands 0-EP Dodge counters (Pebble Kick 8s Lockdown / Lightning Kick 5s Paralysis) + 6m Pact dash.",
      activeSlot: 0,
      slots: [
        { unitId: "royalby", itemId: "rekindling-feather" },
        { unitId: "dewple", itemId: "omenbone-flute" },
        { unitId: "mesmerowl", itemId: "auspicious-bell" },
        { unitId: "scorchhowl", itemId: "explosive-gloves" }
      ]
    },
    {
      id: "team-move-tax-rupture",
      name: "18. Move-Tax Rupture & 7-Pickup Turbo",
      subtitle: "Turbo Marching Flask (7 collectibles) + Whirlbite Dual-Tax + Hexxin Black Hole + Gracewing",
      bustedReasoning: "DotA-style Rupture trap paired with pickup EP farming: Whirlbite applies both Bone-Splitting Bite (12.5 Might every attack/cast) AND Serrated Bite (12.5 Might every 5m moved) while Hexxin's Black Hole Domain pulls targets (-78% heal/shield too). Turbo runs active Marching Flask to shake 7 collectibles (6% HP each = 7 heal-proc rolls at 40% +10 EP) + +30% Team DMG/BRK + +36% Dark Boost for Hexxin.",
      activeSlot: 0,
      slots: [
        { unitId: "turbo", itemId: "marching-flask" },
        { unitId: "whirlbite", itemId: "vanguards-whistle" },
        { unitId: "hexxin", itemId: "gargantuan-horn" },
        { unitId: "gracewing", itemId: "auspicious-bell" }
      ]
    },
    {
      id: "team-s2-tempestra-break-pause",
      name: "19. [S2] Tempestra Break-Pause & Tidal Echo EP",
      subtitle: "Tempestra (2s Time Stop + 35% True DMG) + Tempelody (+43.2 EP/cast) + Gachapus + Eklue",
      bustedReasoning: "Season 2 Keepsake exploit: Tempestra's Hold the Note (200 Ult) freezes time for 2s and PAUSES the 2.5x Break state timer while extending On the Record (35% of all skill/Ult damage dealt as True DMG). Avoid Crit-Rate items on Tempestra because Tidal Rhythm locks her Crit Rate at 20% (+40% Crit DMG), and pair her guaranteed-crit Slow the Tempo + Gachapus Bubble Barrage crits with Tempelody's Tidal Echo (+43.2 EP per skill cast) + Breaking Wave puddles!",
      activeSlot: 0,
      slots: [
        { unitId: "tempestra", itemId: "omenbone-flute" },
        { unitId: "tempelody", itemId: "marching-flask" },
        { unitId: "gachapus", itemId: "fission-needles" },
        { unitId: "eklue", itemId: "vanguards-whistle" }
      ]
    },
    {
      id: "team-s2-shielded-ice-self-harm",
      name: "20. [S2] Self-Harm Shielded-Ice (Malevsera + Conchkid + Wavwal)",
      subtitle: "Malevsera 10% HP Drain -> Conchkid Victory Cry & +42% Shielded Ice + Wavwal +36% EP",
      bustedReasoning: "Cross-kit self-harm loop: Malevsera's Unmasked (+20% Ice) drains 10% current HP per skill cast above 50% HP—simultaneously maxing Vicious Streak (+50% BREAK Eff @ 50% HP) AND triggering Conchkid's Victory Cry (8% Shield + Fervor on 10 ally HP losses). Wavwal's Weather the Storm gives a 15% team shield so Conchkid's Winter's Howl grants the full +42% Ice Boost (shielded bonus) while Wavwal's Cold Current gives +36% Energy Regen to shielded Ice allies!",
      activeSlot: 0,
      slots: [
        { unitId: "malevsera", itemId: "gargantuan-horn" },
        { unitId: "conchkid", itemId: "ferocious-fang" },
        { unitId: "wavwal", itemId: "spirited-feather" },
        { unitId: "frostwingel", itemId: "omenbone-flute" }
      ]
    },
    {
      id: "team-s2-earth-alternating-factory",
      name: "21. [S2] Alternating-Skill Earth & 3-Minion Factory",
      subtitle: "Jargoyle (+54.6% Earth) + Jartillary (+25% Form Swap) + Stashix (+40% BREAK) + Coraliz",
      bustedReasoning: "Double-dips on alternating skills: Every time you rotate different skills, Jargoyle's Shard by Shard gains Pottery Shards (+54.6% Earth Boost via 0-EP Every Piece Counts) AND Stashix's Gold Rush drops Kim coins (+40% BREAK Eff + 3 Tressix minions via Ult + -40% enemy DMG). Jartillary switches [Suppression] <-> [Bombardment] for +25% Amp & -15% Earth RES while Coraliz refunds up to 36 EP off Earth hits.",
      activeSlot: 1,
      slots: [
        { unitId: "jargoyle", itemId: "ferocious-fang" },
        { unitId: "jartillary", itemId: "omenbone-flute" },
        { unitId: "stashix", itemId: "gargantuan-horn" },
        { unitId: "coraliz", itemId: "auspicious-bell" }
      ]
    },
    {
      id: "team-s2-fire-furnace-dot",
      name: "22. [S2] 20-Stack Steam Furnace Fire DoT Loop",
      subtitle: "Streap (+44.8% Party Fire DoT) + Infergon (12 Fire) + Flamerion (REGEN) + Sparkelf",
      bustedReasoning: "Streap's Steam Furnace gains Thermal Pressure whenever ANY teammate applies Fire Debuff (max 20 stacks). Infergon's +15 Pact (12 Fire stacks) and Flamerion's 12-stack Ult cap Streap's 20 stacks instantly so 0-EP Flaming Trail converts them into +44.8% party Fire DoT (20s) on top of Scorching Rush (+28% Fire) and Sparkelf (+48% Fire / +100% vs shields).",
      activeSlot: 0,
      slots: [
        { unitId: "streap", itemId: "omenbone-flute" },
        { unitId: "infergon", itemId: "ferocious-fang" },
        { unitId: "flamerion", itemId: "spirited-feather" },
        { unitId: "sparkelf", itemId: "auspicious-bell" }
      ]
    },
    {
      id: "team-box-eepy-laser-cage",
      name: "23. [My Box] eepyKITTEH Laser Cage (Overworld)",
      subtitle: "Prismana Hypnyto (Explosive Gloves) + Prismana Eklue + Somniwing + Panpanta",
      bustedReasoning: "Built directly from your confirmed 30-slot box: every Hypnyto skill costs only 20 EP while eepyKITTEH carries a 414 REGEN Crown + 933 ATK Crown, letting Explosive Gloves +15 stay high-EP (beating Fang & Dice in calc.js). Gale Bind locks bosses for 12s inside Dazzling Prismglare's 0.3s beam edges while Eklue (-21% Crit RES / -35% Wind RES + Whistle), Somniwing (Sleep +25% DMG taken & +36% EP regen), and Panpanta (0.5s Splash Shield echo) multiply every tick.",
      activeSlot: 0,
      slots: [
        { unitId: "hypnyto", itemId: "explosive-gloves" },
        { unitId: "eklue", itemId: "vanguards-whistle" },
        { unitId: "somniwing", itemId: "auspicious-bell" },
        { unitId: "panpanta", itemId: "gargantuan-horn" }
      ]
    },
    {
      id: "team-box-double-clone-loop",
      name: "24. [My Box] Prismana Stellarys + Irisalis Clone Loop",
      subtitle: "Irisalis (Floral Feather) + Prismana Stellarys + Somniwing (REGEN) + Prismana Eklue",
      bustedReasoning: "Once evolution/alpha icons confirmed 2936 is Prismana Stellarys (#006) alongside Irisalis (3760), your box owns BOTH clone engines: Irisalis (+15 Pact extra clones + Floral Rainbow Feather +5 EP/Ult battery) swaps with Prismana Stellarys (+15% Shooting Stars + Shadow Magic clones) while Somniwing (+36% EP + Sleep) and Eklue (-21% Crit RES) amplify every clone crit.",
      activeSlot: 0,
      slots: [
        { unitId: "irisalis", itemId: "floral-rainbow-feather" },
        { unitId: "stellarys", itemId: "supreme-elixir" },
        { unitId: "somniwing", itemId: "spirited-feather" },
        { unitId: "eklue", itemId: "vanguards-whistle" }
      ]
    }
  ];

  DB.eggHeistPartnerRules = {
    sugartini: {
      coreSkill: "Sugarfish Wave (0 EP, 30s CD)",
      coreEffect: "Inheritable buff: Slot 1 skill casts spawn up to 6 Sugarfish (+2 Ice Debuff every 2s).",
      partnerBuffs: {},
      blockedUlt: "Pudding Storm (+56% Ice Boost) is a 100-Ult — CANNOT be cast from Slots 2-4!",
      isPartnerFit: true,
      isHealer: true
    },
    erlath: {
      coreSkill: "Bubbles (0 EP, 20s CD)",
      coreEffect: "15s Bubble field: Water skills spawn up to 6 bubbles (4-7 EP each) + +10 EP on puddle absorb.",
      partnerBuffs: {},
      blockedUlt: "Crazy Bubbles (+28% Water Boost) is a 100-Ult — blocked in Slots 2-4!",
      isPartnerFit: true,
      isHealer: false
    },
    glacy: {
      coreSkill: "Healing Water (20 EP, 20s CD)",
      coreEffect: "Restores 8% Max HP to party + 10% HoT over 5s.",
      partnerBuffs: {},
      blockedUlt: "Spring of Life (36% Ult) & Glimmer Shot (+15% sub-skill) aren't cast in Slots 2-4.",
      isPartnerFit: true,
      isHealer: true
    },
    luminelle: {
      coreSkill: "Lightning Surge (0 EP, 18s CD)",
      coreEffect: "Boosts Lightning Basic Attack DMG by +28%-49% & BREAK efficiency by +16%-28% (20s).",
      partnerBuffs: { basicAtkDmgPct: 49, breakEffPct: 28 },
      blockedUlt: "Self-Destruction (+35% Lightning Boost) is a 100-Ult — blocked in Slots 2-4!",
      isPartnerFit: true,
      isHealer: false
    },
    fragrancier: {
      coreSkill: "Secret Fragrance Mark (0 EP, 18s CD)",
      coreEffect: "Dark Basic Attacks deal +50% extra damage to marked targets (20s).",
      partnerBuffs: { basicAtkDmgPct: 50 },
      blockedUlt: "Fragrance Bomb (+35% Dark Boost) is a 100-Ult — blocked in Slots 2-4!",
      isPartnerFit: true,
      isHealer: true
    },
    eklue: {
      coreSkill: "Detect Weakness (0 EP, 15s CD)",
      coreEffect: "Applies Weakness Mark, shredding enemy CRIT Resistance by 12%-21% (20s).",
      partnerBuffs: { critResShredPct: 21 },
      blockedUlt: "Target Weakness (-35% Wind RES) is a 100-Ult — blocked in Slots 2-4!",
      isPartnerFit: true,
      isHealer: false
    },
    tromber: {
      coreSkill: "Waltz (0 EP, 15s CD)",
      coreEffect: "Grants Movement buff increasing Crit DMG by +28%-49% for 20s (+30% w/ 3 Movements).",
      partnerBuffs: { movementBuff: true, critDmgPct: 49 },
      blockedUlt: "Zephyr's Breath (+25% Wind Ult) & Spiral Blade (-15% Wind RES sub-skill) blocked in Slots 2-4.",
      isPartnerFit: true,
      isHealer: false
    },
    chirpi: {
      coreSkill: "March (20 EP, 15s CD)",
      coreEffect: "Movement-series HoT restoring 0.8% Max HP/s for 20s (+30% w/ 3 Movements).",
      partnerBuffs: { movementBuff: true },
      blockedUlt: "",
      isPartnerFit: true,
      isHealer: true
    },
    royalby: {
      coreSkill: "Royal Pressure (0 EP, 18s CD)",
      coreEffect: "Expands Queen's Domain for 20s (0.5s ICD bonus damage on Wind skill triggers).",
      partnerBuffs: {},
      blockedUlt: "All Shall Bow to the Crown (5-target EP siphon) is a 100-Ult — blocked in Slots 2-4!",
      isPartnerFit: true,
      isHealer: false
    },
    somniwing: {
      coreSkill: "Ethereal Light Wave (0 EP, 15s CD)",
      coreEffect: "Absorbs incoming enemy projectiles and boosts team EP recovery by +24%-36% (20s).",
      partnerBuffs: { epRecoveryPct: 36 },
      blockedUlt: "Hypnotic Spores (+25% Sleep sub-skill) & Butterfly Dance Ult aren't cast in Slots 2-4.",
      isPartnerFit: true,
      isHealer: false
    },
    dreaple: {
      coreSkill: "Nightmare Devourer (20 EP)",
      coreEffect: "Restores 5%-11% HP absorbing Nightmare stacks.",
      partnerBuffs: {},
      blockedUlt: "Dream Blast (+35% Dark Boost) is a 100-Ult — blocked in Slots 2-4!",
      isPartnerFit: true,
      isHealer: true
    },
    melloblum: {
      coreSkill: "Thorny Blessing (30 EP, 18s CD)",
      coreEffect: "Grass crits spawn thorns under targets every 0.5s for 15s.",
      partnerBuffs: {},
      blockedUlt: "Rose Garden (+84% Grass Crit DMG) is a 100-Ult — blocked in Slots 2-4!",
      isPartnerFit: true,
      isHealer: false
    },
    glameep: {
      coreSkill: "Blooming Drift (15 EP, 20s CD)",
      coreEffect: "Healing pulse restoring 12% Max HP (24% on Grass allies at Energy Full).",
      partnerBuffs: {},
      blockedUlt: "Leafwave Bubble Ult & Baa-Baa RES-shred/shield-siphon sub-skills require Slot 1.",
      isPartnerFit: true,
      isHealer: true
    },
    leafy: {
      coreSkill: "Vitality Blooms (10 EP, 20s CD)",
      coreEffect: "Restores 2.4-3.6 EP/s & upgrades Turf for 1% HP/s on Grass allies (12s).",
      partnerBuffs: {},
      blockedUlt: "Lotus Bloom (+15% Grass Boost) is a 100-Ult — blocked in Slots 2-4!",
      isPartnerFit: true,
      isHealer: true
    },
    flamerion: {
      coreSkill: "Phantom Barrage (0 EP, 18s CD)",
      coreEffect: "Strikes Fire-debuffed targets and restores up to 28.8-43.2 EP.",
      partnerBuffs: {},
      blockedUlt: "Phantom Flame Cannon (12 Fire stacks) is a 100-Ult — blocked in Slots 2-4.",
      isPartnerFit: true,
      isHealer: false
    },
    sparkelf: {
      coreSkill: "Inspiration (0 EP, 10s CD)",
      coreEffect: "Increases party Fire Damage by +15%-18% for 12s.",
      partnerBuffs: { elemBoostElement: "Fire", elemBoostPct: 18 },
      blockedUlt: "Keep the Fire Bolt Going (+30% Fire Ult) & Leaping Sparks sub-skill require Slot 1.",
      isPartnerFit: true,
      isHealer: true
    },
    besauce: {
      coreSkill: "Charged Geyser (0 EP, 18s CD)",
      coreEffect: "Restores 15 EP immediately + 0.8-1.2 EP/s for 12s.",
      partnerBuffs: {},
      blockedUlt: "Electric Dance Frenzy (-42% Lightning RES) is a 100-Ult — blocked in Slots 2-4!",
      isPartnerFit: true,
      isHealer: false
    },
    coraliz: {
      coreSkill: "Coral Spike Growth (0 EP, 18s CD)",
      coreEffect: "6s mark: each Earth hit deals 3 Might & refunds 0.8-1.2 EP (up to 36 EP).",
      partnerBuffs: {},
      blockedUlt: "Coral Prison (30 EP + stun) is a 100-Ult — blocked in Slots 2-4.",
      isPartnerFit: true,
      isHealer: false
    },
    turbo: {
      coreSkill: "Nimbi Burst (10 EP, 18s CD)",
      coreEffect: "AoE burst increasing team Damage & BREAK efficiency by 15% (30% in Mist) for 20s.",
      partnerBuffs: { teamAmpPct: 30, breakEffPct: 30 },
      blockedUlt: "Collectible Drop (7 healing pickups) is a 100-Ult — blocked in Slots 2-4.",
      isPartnerFit: true,
      isHealer: false
    },
    gracewing: {
      coreSkill: "Purifying / Healing Dance (20 EP, 15s-20s CD)",
      coreEffect: "Off-field Phantom Dance auto-cleanses active main; Core heals/cleanses (+20% EP regen).",
      partnerBuffs: { epRecoveryPct: 20 },
      blockedUlt: "Help! Gracewing! (30% instant heal) is a 100-Ult — blocked in Slots 2-4.",
      isPartnerFit: true,
      isHealer: true
    },
    tuckin: {
      coreSkill: "Draw Nourishment (30 EP, 15s CD)",
      coreEffect: "Grants +20% BREAK efficiency & heals Hummins.",
      partnerBuffs: { breakEffPct: 20 },
      blockedUlt: "Breaking Roar (165 Might) is a 100-Ult — blocked in Slots 2-4.",
      isPartnerFit: true,
      isHealer: true
    },
    panpanta: {
      coreSkill: "Splash Shield (20 EP, 15s CD)",
      coreEffect: "11% Max HP Water Shield (15s) that echoes every skill hit once per 0.5s.",
      partnerBuffs: {},
      blockedUlt: "Home Run (176 Might) is a 100-Ult — blocked in Slots 2-4.",
      isPartnerFit: true,
      isHealer: false
    },
    piopiota: {
      coreSkill: "Surge (20 EP)",
      coreEffect: "Restores 4% Max HP to team (absorbs up to 4 puddles to double healing per puddle).",
      partnerBuffs: {},
      blockedUlt: "Wrath of the Sea (+35% Water Boost) is a 100-Ult — blocked in Slots 2-4!",
      isPartnerFit: true,
      isHealer: true
    },
    mesmerowl: {
      coreSkill: "Mesmerwave Recharge (0 EP, 18s CD)",
      coreEffect: "Increases team EP recovery rate by +16%-24% (+28%-42% vs Bewildered/Broken).",
      partnerBuffs: { epRecoveryPct: 42 },
      blockedUlt: "Scatterbrained (AoE Confuse + EP) is a 100-Ult — blocked in Slots 2-4.",
      isPartnerFit: true,
      isHealer: true
    },
    dewple: {
      coreSkill: "Tide Resonance (0 EP, 18s CD)",
      coreEffect: "Grants +8%-14% team Water Damage Boost & ticks 1 Water Debuff/s for 15s.",
      partnerBuffs: { elemBoostElement: "Water", elemBoostPct: 14 },
      blockedUlt: "Super Water Overload (12 Water stacks) is a 100-Ult — blocked in Slots 2-4.",
      isPartnerFit: true,
      isHealer: false
    },
    sugarslime: {
      coreSkill: "Sugar-Rush Tackle (0 EP, 18s CD)",
      coreEffect: "Applies 5 Ice Debuff stacks & drops 2 Sweet Blobs (+5.6-8.4 EP each).",
      partnerBuffs: {},
      blockedUlt: "Sugary Downpour is a 100-Ult — blocked in Slots 2-4.",
      isPartnerFit: true,
      isHealer: false
    },
    conchkid: {
      coreSkill: "Sound the Charge (0 EP, 18s CD)",
      coreEffect: "ATK-scaled +20%-35% Team Damage Amp (20s); consumes 2 Momentum for +16%-28% Ice Boost.",
      partnerBuffs: { teamAmpPct: 35, elemBoostElement: "Ice", elemBoostPct: 28 },
      blockedUlt: "Winter's Howl (+42% shielded Ice Boost) is a 100-Ult — blocked in Slots 2-4.",
      isPartnerFit: true,
      isHealer: false
    },
    wavwal: {
      coreSkill: "Cold Snap (15 EP) / Cold Current Trait",
      coreEffect: "Wave Surge shield (10% HP) + 16-24 EP; Cold Current gives +24%-36% EP Regen to shielded Ice allies.",
      partnerBuffs: { epRecoveryPct: 36 },
      blockedUlt: "Weather the Storm (15% team shield) is a 100-Ult — blocked in Slots 2-4.",
      isPartnerFit: true,
      isHealer: false
    },
    tempelody: {
      coreSkill: "Call and Response (0 EP, 18s CD)",
      coreEffect: "3-bounce 2% team heal (3 Marching Flask rolls) + Tidal Echo (+43.2 EP on Water crits).",
      partnerBuffs: {},
      blockedUlt: "For Old Times' Sake (Music Hall +30% Energy Recharge) is a 100-Ult — blocked in Slots 2-4.",
      isPartnerFit: true,
      isHealer: true
    },
    jargoyle: {
      coreSkill: "Every Piece Counts (0 EP, 30s CD)",
      coreEffect: "Consumes up to 6 Pottery Shards for up to +54.6% Earth Boost (20s).",
      partnerBuffs: { elemBoostElement: "Earth", elemBoostPct: 54.6 },
      blockedUlt: "Got You Covered (+35% Earth + projectile destroy) is a 100-Ult — blocked in Slots 2-4.",
      isPartnerFit: true,
      isHealer: false
    },
    streap: {
      coreSkill: "Flaming Trail (0 EP, 20s CD)",
      coreEffect: "Pulls enemies & consumes 20 Thermal Pressure for +44.8% party Fire DoT (20s).",
      partnerBuffs: {},
      blockedUlt: "Scorching Rush (+28% Fire) is a 100-Ult — blocked in Slots 2-4.",
      isPartnerFit: true,
      isHealer: false
    },
    hypnyto: {
      coreSkill: "Slot 1 Main Carry Only (Refracted Feather Array + Dazzling Prismglare)",
      coreEffect: "Needs Basic Attacks + Featherblade/Gleamwing Chase weaving on-field to form 0.3s Laser Arrays.",
      partnerBuffs: {},
      blockedUlt: "Keep eepyKITTEH in Slot 1; Slots 2-4 won't stay out to drop 3 Refracting Feathers.",
      isPartnerFit: false,
      isHealer: false
    }
  };

  DB.eggHeistPresets = [
    {
      id: "eh-irisalis-safe-clear",
      name: "EH-1. Irisalis Double-Revive & Turf Core Meta",
      subtitle: "Slot 1 Irisalis + Leafy/Glacy/Tromber Gold-Border Core Assists (20% CDR Feathers)",
      bustedReasoning: "True Chaos Egg Heist rules: Slot 1 Irisalis stays Twined full-time with her 3-min passive self-revive + Irisalis Bonded Floral Rainbow Feather clone battery (clones & Ults save BINI #9 Amplifier durability!). Slots 2-4 never cast Ultimates, so Leafy (Vitality Blooms), Glacy (Healing Water + Miraculous Fleece overheal triage), and Tromber (0-EP Waltz +49% Crit DMG) stack Spirited Feather +15 for 20% faster Core Skill cooldowns.",
      activeSlot: 0,
      slots: [
        { unitId: "irisalis", itemId: "floral-rainbow-feather" },
        { unitId: "leafy", itemId: "spirited-feather" },
        { unitId: "glacy", itemId: "miraculous-fleece" },
        { unitId: "tromber", itemId: "spirited-feather" }
      ]
    },
    {
      id: "eh-nova-glynsera-heist",
      name: "EH-2. My Nova Glynsera Sanctum Carry",
      subtitle: "Slot 1 Umbral Glynsera + Sugartini Inheritable Sugarfish + Somniwing + Gracewing",
      bustedReasoning: "Even without Sugartini's 100-Ult Pudding Storm in Slot 2, Sugartini's 0-EP Core Skill (Sugarfish Wave) is INHERITABLE—making Glynsera's 1s Frost Tail Strike (+15 Pact 10->5 stacks) spawn Sugarfish (+2 Ice Debuff/2s) to keep Omenbone Flute maxed! Somniwing eats projectiles (+36% EP regen) at 20% CDR while Gracewing auto-cleanses from off-field.",
      activeSlot: 0,
      slots: [
        { unitId: "umbral-glynsera", itemId: "omenbone-flute" },
        { unitId: "sugartini", itemId: "spirited-feather" },
        { unitId: "somniwing", itemId: "spirited-feather" },
        { unitId: "gracewing", itemId: "miraculous-fleece" }
      ]
    },
    {
      id: "eh-hexxin-cc-lockdown",
      name: "EH-3. Hexxin Black Hole Crowd-Lock Meta",
      subtitle: "Slot 1 Hexxin (Rekindling Insurance) + Panpanta 0.5s Splash + Tromber + Leafy",
      bustedReasoning: "Chaos mob waves punish melee carries, so Hexxin locks entire rooms inside Black Hole Domain + Shard Impact while Rekindling Feather insures your Purple/Gold BINI #9 gear & backpack against wipes. Panpanta's Core Skill (Splash Shield) adds an 11% HP shield + 0.5s bonus skill-damage echo on Hexxin's multi-hits, backed by 20%-CDR Waltz & Vitality Blooms.",
      activeSlot: 0,
      slots: [
        { unitId: "hexxin", itemId: "rekindling-feather" },
        { unitId: "panpanta", itemId: "spirited-feather" },
        { unitId: "tromber", itemId: "spirited-feather" },
        { unitId: "leafy", itemId: "spirited-feather" }
      ]
    },
    {
      id: "eh-gachapus-zero-durability",
      name: "EH-4. Gachapus Basic-Hijack & Core Buffers",
      subtitle: "Slot 1 Gachapus (Fission Needles) + Luminelle/Eklue 0-EP Core Buffers + Glacy",
      bustedReasoning: "Luminelle's +49% Basic DMG (Lightning Surge) and Eklue's -21% Crit RES (Detect Weakness) are BOTH 0-EP Gold-Border Core Skills—meaning they fire at full power from Partner Slots 2 & 3 without needing Ultimates! Gachapus stays Slot 1 converting Bubble Barrage into Basic Attack Damage with Fission Needles while weaving 0-durability basics/Ults.",
      activeSlot: 0,
      slots: [
        { unitId: "gachapus", itemId: "fission-needles" },
        { unitId: "luminelle", itemId: "spirited-feather" },
        { unitId: "eklue", itemId: "spirited-feather" },
        { unitId: "glacy", itemId: "miraculous-fleece" }
      ]
    },
    {
      id: "eh-nova-sherro-flood",
      name: "EH-5. My Nova Thunderstorm Sherro Flood",
      subtitle: "Slot 1 Umbral Thunderstorm Sherro + Dewple Tide Resonance + Erlath Bubbles + Gracewing",
      bustedReasoning: "Built around Partner Core Skills that actually work off-field: Dewple's 0-EP Tide Resonance grants +14% Water DMG & ticks Water Debuff every 1s, while Erlath's 0-EP Bubbles spawns EP orbs off Sherro's Water casts and absorbs Sherro's unconsumable +15 Pact puddles for +10 EP—all cycling 20% faster with Spirited Feathers.",
      activeSlot: 0,
      slots: [
        { unitId: "umbral-thunderstorm-sherro", itemId: "explosive-gloves" },
        { unitId: "dewple", itemId: "spirited-feather" },
        { unitId: "erlath", itemId: "spirited-feather" },
        { unitId: "gracewing", itemId: "miraculous-fleece" }
      ]
    },
    {
      id: "eh-lunara-ranged-kiter",
      name: "EH-6. Lunara Ranged Sanctum Kiter (No-Melee Safe)",
      subtitle: "Slot 1 Lunara Ranged AoE Pull + Turbo (+30% DMG Core) + Somniwing + Glacy",
      bustedReasoning: "Follows the #1 Nightmare/Chaos survival rule (stay ranged to dodge multi-mob melee cleaves): Lunara transforms into Fennelun (+15% Amp + +15 Pact AoE pull), Turbo pops Nimbi Burst Core (+30% Team DMG at 20% CDR), Somniwing eats enemy projectiles (+36% EP regen), and Glacy + Miraculous Fleece covers sustain.",
      activeSlot: 0,
      slots: [
        { unitId: "lunara", itemId: "vanguards-whistle" },
        { unitId: "turbo", itemId: "spirited-feather" },
        { unitId: "somniwing", itemId: "spirited-feather" },
        { unitId: "glacy", itemId: "miraculous-fleece" }
      ]
    },
    {
      id: "eh-s2-tempestra-conchkid",
      name: "EH-7. [S2] Tempestra Break-Pause & 0-EP Core Squad",
      subtitle: "Slot 1 Tempestra (Omenbone) + Conchkid (0-EP Amp+Ice) + Tempelody + Eklue",
      bustedReasoning: "Egg Heist optimized for Season 2: Tempestra stays Slot 1 so Hold the Note (200 Ult, 0 BINI #9 durability) pauses Sanctum Break timers while On the Record banks 35% True DMG. Conchkid's Sound the Charge (+35% Team Amp + +28% Ice), Tempelody's Call and Response (0-EP 3-bounce heal), and Eklue's Detect Weakness (-21% Crit RES) are ALL 0-EP Gold-Border Core Skills cycling 20% faster with Spirited Feathers!",
      activeSlot: 0,
      slots: [
        { unitId: "tempestra", itemId: "omenbone-flute" },
        { unitId: "conchkid", itemId: "spirited-feather" },
        { unitId: "tempelody", itemId: "spirited-feather" },
        { unitId: "eklue", itemId: "spirited-feather" }
      ]
    },
    {
      id: "eh-s2-malevsera-ice-drain",
      name: "EH-8. [S2] Malevsera Self-Drain & Shielded-Ice Heist",
      subtitle: "Slot 1 Malevsera + Conchkid (0-EP Amp+Ice) + Wavwal (+36% EP) + Glacy",
      bustedReasoning: "Malevsera weaves Unmasked HP drain (+20% Ice + +50% Vicious Streak BREAK Eff) and <10% executes on Sanctum mobs while Conchkid's 0-EP Sound the Charge (+35% Team Amp + +28% Ice) and Wavwal's Cold Current (+36% Energy Regen for shielded Ice allies) fire from Partner Slots 2 & 3 at 20% CDR.",
      activeSlot: 0,
      slots: [
        { unitId: "malevsera", itemId: "omenbone-flute" },
        { unitId: "conchkid", itemId: "spirited-feather" },
        { unitId: "wavwal", itemId: "spirited-feather" },
        { unitId: "glacy", itemId: "miraculous-fleece" }
      ]
    },
    {
      id: "eh-box-eepy-heist",
      name: "EH-9. [My Box] eepyKITTEH Sanctum Carry",
      subtitle: "Slot 1 Prismana Hypnyto (Gloves/Feather) + Eklue + Panpanta + Somniwing Cores",
      bustedReasoning: "Built for your Lv.70 eepyKITTEH + confirmed box partners: Slot 1 weaves 0-durability Basic Attacks to plant 3 Feathers (+18% Crit) before dropping 20-EP Dazzling Prismglare + Gale Bind (Explosive Gloves +15, or Spirited Feather +15 if REGEN Pot > 15 for 20% CDR + on-field EP). Slots 2-4 fire Eklue (-21% Crit RES Core), Panpanta (11% HP shield + 0.5s laser-tick echo), and Somniwing (+36% EP + projectile wall) at 20% faster cooldowns.",
      activeSlot: 0,
      slots: [
        { unitId: "hypnyto", itemId: "explosive-gloves" },
        { unitId: "eklue", itemId: "spirited-feather" },
        { unitId: "panpanta", itemId: "spirited-feather" },
        { unitId: "somniwing", itemId: "spirited-feather" }
      ]
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
