(function (global) {
  const DB = (global.ANIIMO_DB = global.ANIIMO_DB || {});

  DB.pactRules = {
    unlockRequirement: "Legendary Held Item enhanced to +15",
    cost: "10 x Marks of the Strong (some beta/early guides note 5)",
    totalFamilies: 49,
    ruleSummary:
      "Base stats and Tier 1/Tier 2 effects work on any Aniimo, but the Pact (Contract) effect only activates when equipped on the specific bonded Aniimo family."
  };

  DB.pacts = [
    {
      id: "pact-glynsera",
      family: "Glynsera",
      role: "DPS",
      featured: true,
      recommendedItem: "Ferocious Fang / Spirited Feather",
      signatureSkill: "Frost Tail Strike",
      effect: "Reduces Ice Debuff stacks consumed by Frost Tail Strike from 10 down to 5.",
      notes: "Doubles finisher frequency and keeps extra Ice Debuff stacks on the target for Biting Wind Crit Rate bonus."
    },
    {
      id: "pact-sherro",
      family: "Sherro / Thunderstorm Sherro",
      role: "DPS",
      featured: true,
      recommendedItem: "Ferocious Fang / Spirited Feather",
      signatureSkill: "Flowing Water Slash / Tidal Heart",
      effect: "Absorbing water no longer consumes Puddles.",
      notes: "Enables permanent puddle uptime for Tidal Heart buffs and Flowing Water Slash follow-up chains."
    },
    {
      id: "pact-irisalis",
      family: "Irisalis",
      role: "DPS",
      featured: false,
      recommendedItem: "Floral Rainbow Feather",
      signatureSkill: "Clone Summon / Attack",
      effect: "When a clone attacks, summons 1 additional clone.",
      notes: "Directly feeds Floral Rainbow Feather Tier 1 (+5 EP/Ult per summon) and Tier 2 (+8% Amp & Crit per clone, max 3)."
    },
    {
      id: "pact-fulmintis",
      family: "Fulmintis",
      role: "DPS",
      featured: false,
      recommendedItem: "Ferocious Fang / Heartseeker Pendant",
      signatureSkill: "Enhanced Slash State",
      effect: "Increases slash frequency by 20%.",
      notes: "Watch the 300% Crit Damage hard cap when running Crit setups on Fulmintis."
    },
    {
      id: "pact-grizbo",
      family: "Grizbo",
      role: "DPS",
      featured: false,
      recommendedItem: "Ferocious Fang",
      signatureSkill: "Claw Mark",
      effect: "Retains 50% of Claw Mark stacks.",
      notes: "Prevents full stack reset on finisher rotations."
    },
    {
      id: "pact-celestis",
      family: "Celestis",
      role: "DPS",
      featured: false,
      recommendedItem: "Ferocious Fang / Explosive Gloves",
      signatureSkill: "Homing Stars",
      effect: "Increases homing stars from 3 to 5 and raises the Damage Boost cap from 15% to 20%.",
      notes: "Major single-target and sustained boost."
    },
    {
      id: "pact-pawney",
      family: "Pawney",
      role: "DPS",
      featured: false,
      recommendedItem: "Ferocious Fang",
      signatureSkill: "Spinning Attack",
      effect: "Grants greatly increased interruption resistance and allows movement while spinning.",
      notes: "Quality-of-life and uptime multiplier in dense mob rooms."
    },
    {
      id: "pact-thornblade",
      family: "Thornblade",
      role: "DPS",
      featured: false,
      recommendedItem: "Ferocious Fang",
      signatureSkill: "Sword Dance",
      effect: "Grants 1 stack of Sword Dance for 15s; the next basic attack skips directly to the 3rd hit.",
      notes: "Accelerates combo cadence and finisher access."
    },
    {
      id: "pact-ignitis",
      family: "Ignitis",
      role: "DPS",
      featured: false,
      recommendedItem: "Vanguard's Whistle / Ferocious Fang",
      signatureSkill: "HP Threshold Boost",
      effect: "Raises the HP threshold for the damage boost from 50% to 70%.",
      notes: "Much easier uptime window."
    },
    {
      id: "pact-helion",
      family: "Helion",
      role: "DPS",
      featured: false,
      recommendedItem: "Ferocious Fang",
      signatureSkill: "Solar Halo",
      effect: "Restores 4% HP and grants a 75% chance not to consume Solar Halo.",
      notes: "Sustains both survivability and Solar Halo uptime."
    },
    {
      id: "pact-lunara",
      family: "Lunara",
      role: "DPS",
      featured: false,
      recommendedItem: "Ferocious Fang",
      signatureSkill: "Lunar Pull / Area",
      effect: "Pulls the target and increases small-area damage from 10% to 20%.",
      notes: "Strong AoE grouping utility in Chaos Egg Heist."
    },
    {
      id: "pact-cornet",
      family: "Cornet",
      role: "DPS",
      featured: false,
      recommendedItem: "Explosive Gloves / Spirited Feather",
      signatureSkill: "Symphony Buffs",
      effect: "Each different Symphony buff active reduces EP cost by 8%.",
      notes: "Synergizes with Explosive Gloves by keeping held EP high."
    },
    {
      id: "pact-irisal",
      family: "Irisal",
      role: "DPS",
      featured: false,
      recommendedItem: "Ferocious Fang",
      signatureSkill: "Dance Power",
      effect: "After casting, immediately gains an additional 5 stacks of Dance Power.",
      notes: "Immediate ramp on cast."
    },
    {
      id: "pact-fenmane",
      family: "Fenmane",
      role: "DPS",
      featured: false,
      recommendedItem: "Ferocious Fang",
      signatureSkill: "Thunder Field",
      effect: "Lightning ATK triggered by the Thunder Field grants 2 stacks of Thunderbond.",
      notes: "Faster Thunderbond stacking."
    },
    {
      id: "pact-waleetle",
      family: "Waleetle",
      role: "DPS",
      featured: false,
      recommendedItem: "Explosive Gloves / Spirited Feather",
      signatureSkill: "Channeled Drain",
      effect: "Reduces Energy/s consumption from 10 down to 8.",
      notes: "20% longer channel duration per full EP bar."
    },
    {
      id: "pact-infergon",
      family: "Infergon",
      role: "DPS",
      featured: false,
      recommendedItem: "Ferocious Fang",
      signatureSkill: "Sweeping Breath / Fire Debuff",
      effect: "Grants Sweeping Breath and increases Fire Debuff max stacks from 8 to 12.",
      notes: "50% higher Fire stack ceiling."
    },
    {
      id: "pact-scorchhowl",
      family: "Scorchhowl",
      role: "DPS",
      featured: false,
      recommendedItem: "Ferocious Fang",
      signatureSkill: "Dash Skill",
      effect: "Extends dash range up to 6 meters.",
      notes: "Gap-closer and Egg Heist mobility."
    },
    {
      id: "pact-magmarex",
      family: "Magmarex",
      role: "Break",
      featured: false,
      recommendedItem: "Gargantuan Horn",
      signatureSkill: "Fire Break Combo",
      effect: "No longer removes Fire Debuff from the target.",
      notes: "Preserves Fire DoTs/debuffs for Fire DPS teammates."
    },
    {
      id: "pact-minespine",
      family: "Minespine",
      role: "Break",
      featured: false,
      recommendedItem: "Gargantuan Horn / Giant Tortoise Shell",
      signatureSkill: "Seismic Wave",
      effect: "While Seismic Wave is active, taking damage releases an additional shock wave (1s trigger interval).",
      notes: "Reflects pressure into extra Break gauge shred."
    },
    {
      id: "pact-helgon",
      family: "Helgon",
      role: "Break",
      featured: false,
      recommendedItem: "Gargantuan Horn",
      signatureSkill: "Active Stance",
      effect: "While the effect is active, other skills can be used and movement is permitted.",
      notes: "Removes animation lock during Break windows."
    },
    {
      id: "pact-blazen",
      family: "Blazen",
      role: "Break",
      featured: false,
      recommendedItem: "Gargantuan Horn",
      signatureSkill: "Overcharged Skill",
      effect: "When used while Overcharged, energy cost is reduced by an extra 3 points.",
      notes: "Smoother Break rotation."
    },
    {
      id: "pact-pomawk",
      family: "Pomawk",
      role: "Break",
      featured: false,
      recommendedItem: "Gargantuan Horn",
      signatureSkill: "Charge Release",
      effect: "Stuns targets for 0.5s and provides an earlier perfect release window.",
      notes: "Micro-CC plus faster optimal Break timing."
    },
    {
      id: "pact-shrubclaw",
      family: "Shrubclaw",
      role: "Break",
      featured: false,
      recommendedItem: "Gargantuan Horn",
      signatureSkill: "Charged Break",
      effect: "Charge time is significantly reduced.",
      notes: "Faster gauge shatter before boss mechanics."
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
