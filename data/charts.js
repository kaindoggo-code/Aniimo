(function (global) {
  const DB = (global.ANIIMO_DB = global.ANIIMO_DB || {});

  DB.bucketColors = {
    Additive: "#f59e0b",
    Multiplicative: "#a855f7",
    "Crit Scaling": "#f43f5e",
    CDR: "#06b6d4",
    Break: "#fb923c",
    Defensive: "#10b981",
    "Elemental / RV Park": "#38bdf8",
    "Summon / Clone": "#818cf8",
    "Energy / Utility": "#eab308",
    "Combat Cap": "#ec4899"
  };

  DB.chartPresets = [
    {
      id: "max-percentage-caps-clean",
      title: "Max Percentage Caps (RV Park & Held Items)",
      subtitle: "Non-truncated breakdown color-coded by damage/stat bucket",
      type: "horizontalBar",
      unit: "%",
      sort: "desc",
      rows: [
        { label: "Explosive Gloves (+10, 100 EP)", value: 95, bucket: "Additive", note: "Additive Amp" },
        { label: "Supreme Elixir (+15 Max)", value: 80, bucket: "Multiplicative", note: "50% Core + 30% HP/DEF" },
        { label: "Finisher Bell (+10 Max <30% HP)", value: 50, bucket: "Multiplicative", note: "Final DMG" },
        { label: "Ferocious Fang (ATK >15)", value: 40, bucket: "Additive", note: "20% Base + 20% T2" },
        { label: "Heartseeker Pendant (6 Stacks)", value: 30, bucket: "Crit Scaling", note: "Crit DMG (+100% Proc)" },
        { label: "Vanguard's Whistle (>90% HP)", value: 30, bucket: "Multiplicative", note: "Final DMG + Auto-Crit" },
        { label: "Floral Rainbow Feather (Clones)", value: 30, bucket: "Summon / Clone", note: "+24% Amp/Crit at 3x" },
        { label: "+15 Legendary Base Stat", value: 20, bucket: "Additive", note: "Global Base" },
        { label: "Spirited Feather (REGEN >15)", value: 20, bucket: "CDR", note: "Cooldown Reduction" },
        { label: "Gargantuan Horn (BREAK >15)", value: 20, bucket: "Break", note: "BREAK Stat" },
        { label: "Giant Tortoise Shell (DEF >15)", value: 15, bucket: "Defensive", note: "DMG Reduction / Type" },
        { label: "Auspicious Bell (5x Luck)", value: 10, bucket: "Energy / Utility", note: "Team Crit Rate" },
        { label: "RV Park Max (All 9 Elements)", value: 7, bucket: "Elemental / RV Park", note: "+2% Reg + 5% Pure" }
      ]
    },
    {
      id: "additive-vs-multiplicative-curve",
      title: "The Multiplier Trap: Additive vs. Final Damage Gain",
      subtitle: "Real % DPS gain over baseline as existing Team/Base Damage Amp increases",
      type: "line",
      unit: "%",
      xLabel: "Existing Additive Damage Amp (%)",
      series: [
        {
          name: "Supreme Elixir (+50% Final DMG)",
          color: "#a855f7",
          points: [
            { x: 0, y: 50 },
            { x: 20, y: 50 },
            { x: 40, y: 50 },
            { x: 60, y: 50 },
            { x: 80, y: 50 },
            { x: 100, y: 50 },
            { x: 120, y: 50 },
            { x: 140, y: 50 }
          ]
        },
        {
          name: "Finisher Bell (+30% Core Final DMG)",
          color: "#ec4899",
          points: [
            { x: 0, y: 30 },
            { x: 20, y: 30 },
            { x: 40, y: 30 },
            { x: 60, y: 30 },
            { x: 80, y: 30 },
            { x: 100, y: 30 },
            { x: 120, y: 30 },
            { x: 140, y: 30 }
          ]
        },
        {
          name: "Ferocious Fang (+40% Additive Amp)",
          color: "#f59e0b",
          points: [
            { x: 0, y: 40.0 },
            { x: 20, y: 33.3 },
            { x: 40, y: 28.6 },
            { x: 60, y: 25.0 },
            { x: 80, y: 22.2 },
            { x: 100, y: 20.0 },
            { x: 120, y: 18.2 },
            { x: 140, y: 16.7 }
          ]
        }
      ]
    },
    {
      id: "explosive-gloves-ep-scaling",
      title: "Explosive Gloves: Damage Amp Scaling by Held EP",
      subtitle: "Base Core (+5%/10 EP) vs Tier 1 +10 (+7.5%/10 EP) with +20% Legendary Base",
      type: "line",
      unit: "%",
      xLabel: "Currently Held EP",
      series: [
        {
          name: "Tier 1 (+10/+15): +20% Base + 7.5%/10 EP",
          color: "#f59e0b",
          points: [
            { x: 0, y: 20 },
            { x: 20, y: 35 },
            { x: 40, y: 50 },
            { x: 60, y: 65 },
            { x: 80, y: 80 },
            { x: 100, y: 95 }
          ]
        },
        {
          name: "Base (+0/+5): +10% Base + 5%/10 EP",
          color: "#38bdf8",
          points: [
            { x: 0, y: 10 },
            { x: 20, y: 20 },
            { x: 40, y: 30 },
            { x: 60, y: 40 },
            { x: 80, y: 50 },
            { x: 100, y: 60 }
          ]
        }
      ]
    },
    {
      id: "global-combat-hard-caps",
      title: "Global Combat Multipliers & Hard Caps",
      subtitle: "Verified engine thresholds, elemental multipliers, and mitigation floors",
      type: "horizontalBar",
      unit: "%",
      sort: "desc",
      rows: [
        { label: "Crit Damage Hard Cap (3.0x)", value: 300, bucket: "Crit Scaling", note: "min(3.0, critMult)" },
        { label: "Dual-Type Double Weakness (2.56x)", value: 256, bucket: "Elemental / RV Park", note: "1.6 x 1.6" },
        { label: "Break Stun Vulnerability (2.5x)", value: 250, bucket: "Break", note: "Auto-Crit vs Alpha" },
        { label: "Super-Effective Matchup (1.6x)", value: 160, bucket: "Elemental / RV Park", note: "Single Weakness" },
        { label: "Same-Type Attack Bonus (STAB)", value: 110, bucket: "Elemental / RV Park", note: "1.1x" },
        { label: "Max Defense Mitigation Cap", value: 90, bucket: "Defensive", note: "10% Punch-Through Floor" }
      ]
    },
    {
      id: "squad-potential-doubling-audit",
      title: "My Nova Umbrals: >15 Potential Doubling Audit",
      subtitle: "Base Potential vs Effective Potential with +10 Held Item (+2 Potential)",
      type: "groupedBar",
      unit: "",
      groups: ["Glynsera ATK", "Glynsera REGEN", "Sherro ATK", "Sherro REGEN"],
      series: [
        { name: "Base Roll", color: "#38bdf8", values: [18, 15, 15, 18] },
        { name: "With +10 Item (+2 Pot)", color: "#a855f7", values: [20, 17, 17, 20] },
        { name: "Doubling Threshold (>15)", color: "#10b981", values: [16, 16, 16, 16] }
      ]
    },
    {
      id: "role-scaling-hidden-terms",
      title: "Hidden Effective ATK Scaling by Role (Lv. 65)",
      subtitle: "Exposing 7 × min(Level,60) + 0.3 × ATK Support rule, Break = ATK + 0.42 × (BREAK − ATK/2), and Support ATK exceptions (all unconfirmed in game)*",
      type: "horizontalBar",
      unit: "",
      sort: "desc",
      rows: [
        { label: "Standard DPS (Glynsera ATK)", value: 920, bucket: "Additive", note: "100% ATK" },
        { label: "Break (ATK + 0.42 × (1080 − 620/2))", value: 943.4, bucket: "Break", note: "BREAK 1080 < 2.2×620=1364, no cap; beats 620 ATK" },
        { label: "Tromber Support ATK Exception", value: 780, bucket: "Summon / Clone", note: "ATK beats level floor (654)" },
        { label: "Support Lv.60+ (450 ATK)", value: 555, bucket: "Defensive", note: "7×60 + 0.3×450; unconfirmed in game" }
      ]
    }
  ];
})(typeof window !== "undefined" ? window : globalThis);
