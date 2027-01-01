# Decisions and notes (Tekena)

- 30 Dec 2026: Learn structure = Stage → Skill → Lesson on the gold value chain (skills/stages.json: Find, Mine, Process, Recover, Value). Skills fix value leaks, seminar approach, named as the problem solved; safety skills sit in the stage where the risk happens. Nightly run places each new video under a stage and a skill.
- 30 Dec 2026: Skill end card tested (sample with a 2 s skill badge + "Earn the skill · link in bio" before Like & Follow). Tekena: good idea but too rushed inside 45 s and hard to read. PARKED; revisit later. When revisited, the CTA should be SPOKEN by Tekena's voice (he wants to say it), with enough time to read. Until then, keep the current 3 s Like & Follow end card; kit/endcard.js supports opts.skill but do not use it.
- 30 Dec 2026: Future plan (not now): one AI learning module paid with credits: adaptive, always-current scenarios per stage with reinforced learning, on top of the preset Skills. Credits must cover AI cost.

## Aurik X offer (approved 31 Dec 2026)
- Prime includes: Aurik X (all released stages), monthly Aurik AI credits, Academy lessons and quizzes, skill badges and verify page, weekly challenge and leaderboard, tools, founding-member price (to set).
- Student edition: free Starter shifts, lessons, quizzes and badges; low-price Student Prime unlocks Operator and Expert shifts. Verify with a school email or school code.
- Guarantee: finish the Process skill path; if not more confident running a leach, next month free.
- Custom plant (premium, price on request), linked to Aurik consulting.
- School and cooperative packs: shared credit pool plus group progress view.
- All prices still to set (placeholders on site).

## Menu (31 Dec 2026)
- Shop merged into Tools. Menu: Learn, Simulator, Tools, Research, Impact + Join Prime. /shop redirects to /tools?filter=paid. Cards show Free or price; filters All/Free/Paid/For students/For mine owners.

## Menu rebrand (31 Dec 2026, approved)
- Menu: Aurik X · Academy · Tools · Membership · Company (About, Community, Work with us, Contact) + Join Prime. Aurik AI floating button.
- Only Aurik X and Aurik AI keep brand names. Academy (was Learn/Aurik Academy), Research under /academy/research (was Aurik Labs), Community (was Impact).
- /learn/* redirects to /academy/* (query string kept), so existing /learn/<slug> links in captions still work. Switch nightly links and bio to /academy only after Tekena publishes.

## Old links rule (31 Dec 2026)
- New website: no need to keep or redirect old site links in future changes. Exception kept for now: /learn/<slug> links already posted in captions and YouTube descriptions.

## Aurik X logo (31 Dec 2026)
- Chosen: concept 04 Bevelled Exchange (gold-bar X, one bar passes over the other with a gap). File: brand/aurikx-x-mark.svg. Wordmark: AURIK in Cinzel 600 + X at about 1.25x cap height, tight gap. Used as the Aurik X menu item.

## 31 Dec 2026, 20:05 (owner) — OVERRIDES anything earlier in this file or in the run prompt
- No more "Earn the skill". Never use that phrase in captions, end cards or the site. Do not create new skill files or set a "skill" field on new lessons.
- Caption call to action from now on: "Free lesson and quiz: link in bio." YouTube and LinkedIn descriptions link to https://aurikprime.com/academy/<slug>?utm_source=<platform>.
- Every new lesson must have its YouTube link in lessons/lessons.json ("youtube" field). The website plays lessons in a YouTube pop-up.
- Each new lesson is mapped to a module in academy/curriculum.json: set that lesson's status to "published" and add its "slug". If no module fits, add the lesson to the best-fitting module.
- Never mention a members' WhatsApp group. Weekly live Q&A and members-only tools are fine.
- There is no Research section. Never link to or mention it.
- All tools are free and use USD.
- Membership: two editions only. Student (free) and Professional ($15/month).

## Polar (31 Dec 2026)
- Aurik Prime Professional, $15/month: product "Aurik Prime · Professional Membership" (external_id aurik-prime-professional-monthly) in the Briltek Cloud Polar organisation, at the owner's request.
- Checkout link: https://buy.polar.sh/polar_cl_OIYuL9co1CehYUAaThf6jprV3zgAMUk99agrI137t7D (returns to aurikprime.com/prime?joined=1).
- Separation rule for every Polar item: names start "Aurik Prime ·", external_id starts "aurik-prime-", metadata brand=aurik-prime. BrilSheet items use brand=brilsheet and Briltek items use brand=briltek. Filter sales and reports by metadata.brand.

## Aurik X repo rule (31 Dec 2026)
- Everything for Aurik X lives in Briltek-Cloud/aurik-x (private): plan, docs, media, prototypes, game. Every Aurik X request or update goes to and through that repo.

## 1 Jan 2027 02:05 (owner)
- Value-chain stage names are now the standard ones everywhere: Exploration, Mining, Processing, Refining, Marketing (no more Find, Mine, Process, Recover, Value). Use them in scripts, captions and course names.
- 02:06: the website section "Academy" is renamed "Learn". Lesson links are aurikprime.com/learn/<lesson-slug>; the bio link becomes aurikprime.com/learn.
- 02:07: from now on YouTube and LinkedIn descriptions link to https://aurikprime.com/learn/<slug>?utm_source=<platform> (not /academy).

## 2027-01-01
- Website: joining and membership are separate. "Join" = free account (anyone can sign up and be a user). Membership = paid subscription, only from /membership. Replaces the earlier "Join Prime is the sign-in" rule.
- Social: from the Gold 2026 Wrapped post onward, every post is built for global reach, never local-only. Max 5 hashtags on TikTok and Instagram (platform caps), 5-tag formula (search + niche + timely + broad + #AurikPrime), search keywords in the first line and titles, countries named (and added as YouTube tags), no location tags, English + metric, big posts between 13:00 and 21:00 EAT. See scripts/reach-and-tags.md.
