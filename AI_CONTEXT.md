# AI_CONTEXT.md — Aniimo Mechanics Lab

## Source-of-Truth Files

- `index.html` — Main UI shell (6 tabs).
- `app.js` — App engine: tab navigation, state loading/saving (localStorage), rendering all tabs, comparator charts, anti-meta matchups.
- `calc.js` — Damage calculation engine. Implements Effective ATK by role, item contributions, buckets, crit cap, DEF floor, synergies/conflicts, team analysis. **Do not edit formulas here.**
- `chart-engine.js` — Canvas 2D chart renderer.
- `data/mechanics.js` — Caps table, hidden terms, formulas, to-test checklist.
- `data/held-items.js` — 26 held-item definitions (tooltipClaim, engineReality, hiddenSecrets).
- `data/skills-and-roster.js` — Roster units + skill definitions with scaling stats.
- `data/charts.js` — Bucket colors + chart presets.
- `data/teams.js` — Team units, presets, Egg Heist partner rules.
- `ANIIMO_MECHANICS.md` — Human-readable compendium of hidden terms, caps, held items, pacts, Egg Heist rules.
- `AGENTS.md` — Formula change log; all role formulas marked **(unconfirmed in game)**.

## Rule: Calculator Implementation vs Verified In-Game Mechanics

Every role formula and held-item behavior in this project is marked **(unconfirmed in game)**. The calculator implements formulas as hard logic in `calc.js` (e.g., Break: `ATK + 0.42 × (BREAK − ATK/2)` capped at `2.2 × ATK`; Support/Heal/REGEN: `7 × min(Level,60) + 0.3 × ATK`, or ATK if higher). These are user-provided assumptions, not datamined facts. Always treat calculator output as theoretical simulation, not verified game behavior. Distinguish `tooltipClaim` (what the game says) from `engineReality` (what the script does) — both may be unverified.

## Avenging Gear — Current Uncertainty and Disclosure

- **Described effect** (`data/held-items.js:375`): Counter Mark increases next BREAK damage by +30% (`+15`: 50% chance for +10 EP).
- **Calculator implementation** (`calc.js:351-354`): Applies +30% BREAK stat before the Break-role formula when `counterMarkActive` is true.
- **Not modeled**: incoming-hit triggering, one-use mark consumption/reset, +15 EP proc.
- **UI disclosure** (`app.js:688-689`): Checkbox label reads "Counter Mark active (simulated +30% BREAK stat)" with a note: "Simulation only: incoming-hit triggering, one-use mark consumption, and the +15 EP proc are not modeled. Actual game behavior is unverified."
- **Verdict**: UNCONFIRMED. Do not treat as game-confirmed.

## User Collection Strategy (Vilefox Note)

- **Prismanas cannot be imbued:** Slow-farm good Prismanas directly; **skip Sparkling on Prismanas** because Prismana effects hide the Sparkling shimmer.
- **Umbrals (`Perfect` Potential):** Evolving/form-changing small Umbrals strips the coat—use extra low-stage Umbrals as **Branch Nurture / stat-inheritance fuel** onto evolved carries or **imbue Sparkling** onto non-Prismana bases where the shimmer is clearly visible.
- See `ANIIDEX_ICON_GUIDE.md` for all 139 `aniidex.com/aniimo/` portrait mappings.

## Instruction: Review Diffs Before Committing

Before committing any change, review the full diff to confirm: (1) no role values, tags, or IDs were renamed; (2) no formula logic in `calc.js` was altered; (3) all new text is display/note-only; (4) every unconfirmed mechanic remains marked "(unconfirmed in game)". Portable HTML (`Aniimo-Mechanics-Lab-Portable.html`) must be rebuilt via `node build-portable.js` after source edits. Do not commit without verifying the diff.

## Reminder: Before Syncing JS Modules & Rebuilding Portable HTML

- Flip to **Orchestrator** (with **Claude Opus 5.5** or **Gemini Neon Medium** as the sub-agent) right before asking Antigravity to sync changes across all JS modules and rebuild `Aniimo-Mechanics-Lab-Portable.html`, since it keeps track of cross-file dependencies better and avoids accidentally truncating large single-file HTML outputs.
