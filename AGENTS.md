# Aniimo Mechanics Lab — AGENTS.md

## Formula Change Log (unconfirmed in game)

The following Effective ATK role formulas replaced the previous winner-takes-all / level-scaling assumptions. All are marked **(unconfirmed in game)** across `app.js`, `data/*.js`, and `ANIIMO_MECHANICS.md`. `calc.js` was not touched — it already implements the new Break formula.

### New Formulas

| Role | Formula | Notes |
|------|---------|-------|
| DPS | `ATK` | Unchanged |
| Break | `ATK + 0.42 × (BREAK − ATK/2)`, BREAK counted up to `2.2 × ATK` | Replaces old `max(ATK, 0.85 × BREAK)` winner-takes-all |
| Support / Heal / REGEN | `7 × min(Level,60) + 0.3 × ATK`, or `ATK` if higher | Replaces old `10.65 × Level` and `REGEN`-only scaling |

### Source
- User-provided new role formulas (2026-12-10)
- `calc.js` Break formula already in place: `0.42 * Math.max(0, Math.min(numBrk, 2.2 * numAtk) - numAtk / 2)`

### Files Changed
- `app.js` — lines 618, 636, 637, 639 (role dropdown labels + break badge)
- `data/mechanics.js` — lines 99-105, 210, 217, 224, 362-366 (caps table, hidden terms, role formula block)
- `data/held-items.js` — lines 81-83, 181-183, 320 (Fang, Horn, Riftbreaker Goggles engineReality/hiddenSecrets)
- `data/skills-and-roster.js` — lines 79, 117, 287 (roster notes + Panpanta pactBonus)
- `data/teams.js` — lines 156, 174, 228, 408, 519, 532, 636 (unit keyMechanic + team bustedReasoning)
- `data/charts.js` — line 167 (Break bar: 918 → 943.4; Support bars NOT changed pending ATK assumption decision)
- `ANIIMO_MECHANICS.md` — lines 13-16, 45 (hidden terms table + caps table)
- `AGENTS.md` — this file (created)

### Support bars (done)
The two Support bars in `data/charts.js:168-169` were updated with the new formula `max(7 × min(Level,60) + 0.3 × ATK, ATK)`:

- **Tromber Support ATK Exception**: value **780** (unchanged — ATK 780 beats level floor 654 = 7×60 + 0.3×780 = 420 + 234 = 654)
- **Standard Support Lv.60+ (450 ATK)**: value **555** = 7×60 + 0.3×450 = 420 + 135 = 555

### calc.js Reference (do not edit)
- Earlier report was wrong; the "Winner-Takes-All Conflict" string does not exist anywhere in the project.
- `calc.js:23-29` implements `breakScaled = 0.42 × max(0, min(BREAK, 2.2 × ATK) − ATK/2)` and `effectiveAtk = numAtk + breakScaled`.