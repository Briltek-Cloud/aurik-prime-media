# Skills (website: aurikprime.com/skills)

Seminar approach. Audience: people who already work in gold mining and processing. Structure: Stage → Skill → Lesson (stages.json). Stages are Find, Mine, Process, Recover, Value; each skill fixes one value leak at its stage and is named as the problem solved ("Stop Losing Gold in the Leach", not "Cyanide Chemistry"). Chemistry only where it explains the fix. Videos are the topics under a skill (1-3 per skill).

When a new video fits a planned skill in stages.json, write skills/<id>.json (shape: cyanide-control.json, plus "stage"), set its status to "available" in stages.json and add the id to index.json. A new skill not in stages.json is added to the right stage first; safety skills go in the stage where the risk happens. General principles only; no plant designs, grades, gold amounts, prices or AeroVat/Lift Leaching details; no invented figures.
