# Aurik X build plan (research summary, 31 Dec 2026)

Verdict: buildable. Industrial operator training simulators for gold plants exist (Metso OTS incl. CIL/CIP; Mimic dynamic simulators; Immersive Technologies equipment sims) but are built for big plants and priced accordingly. Gap: an affordable, browser-based, whole-value-chain trainer for small and mid operators, students and teams.

Process model: simplified, defensible "teaching model" based on published forms: first-order leach kinetics in unleached gold (McLaughlin & Agar style) with rate factors for cyanide, dissolved oxygen, pH, grind/liberation and time; first-order cyanide consumption/losses; simple carbon adsorption kinetics (Mintek-style). Parameters tuned to textbook ranges; reviewed by a metallurgist before launch. Always labelled "teaching model, not plant design".

Architecture (5 layers)
1. Engine: TypeScript, pure and deterministic, unit-tested. Plant state, unit models per stage, fixed time step, events/faults, scoring. Runs in a Web Worker.
2. Scenarios: JSON (start state, ore, goals, fault timeline, difficulty Starter/Operator/Expert, time limit).
3. Interface (phone-first): setup screen (stage(s)/chain + difficulty) → 2D flowsheet with tagged equipment (LT-101, P-201, AB-301…) → equipment panel (live status, controls, faults) → alarms/KPI bar (gold in solution, recovery, cost, safety) → shift report.
4. Optional 3D walkaround (three.js, Aurik Prime Farm style) later; not required to play.
5. Platform (Lovable site): login, saved progress, Prime/credits access, Skills/badges, leaderboards, team seats; Aurik AI debrief after each shift.

Stage modules: Find (sampling, grade estimate, buy/no-buy), Mine (ore vs waste, dilution, haulage, pit-wall alarms), Process (vat/tank leach: lime/pH, NaCN, DO, grind, time, bund/leak events), Recover (carbon, elution, tailings losses), Value (weighing, assay, purity, price, sale).

Build path: MVP = Process stage, 2–3 scenarios, 2D flowsheet, phone + desktop, offline-capable PWA, built and tested by Claude in a separate GitHub repo (aurik-x); then one Lovable job embeds it at /simulator behind login/Prime. Then add Recover → Value → Find → Mine, then full-chain mode, then 3D.
Risks: model credibility (metallurgist review, honest labels), scope creep (one stage at a time), phone performance (2D first), safety (no site-specific dosing advice).
