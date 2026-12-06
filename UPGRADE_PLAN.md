# Upgrade plan: Day 37 to Day 240

Written 2026-12-04 after a full read of the repository. Curriculum parts updated 2026-12-06 to follow `CURRICULUM_REDESIGN.md` (Prompt 4). This file is the working plan. Tick items off here as they are pushed.

Rule for every step: additive only. No existing lesson, key (`sevenDayPlan.v1`, `dayN.v1`), feature or visual style is removed or renamed. Every new script can be removed from `index.html` / `day.html` and the site still works.

## Delivery in 3 pushes (agreed 2026-12-05)

The work below is delivered in 3 steps. Each step is pushed to `main`, and the next one starts only when the learner says so.

- **Step 1: Active vocabulary.** Plan items 1 (mastery engine) and the vocabulary part of 2. DONE, see below.
- **Step 2 (DONE, see below): Speaking, conversation and writing system.** Plan items 2 (remaining part types), 3 (frameworks), 4 (role-play scenes), 5 (error log), plus repair phrases. Wired into Days 37 to 58.
- **Step 3: Day pages for Days 108 to 240, the evidence phases and the Day 240 decision page.** Plan items 6, 7 and 8, now following `CURRICULUM_REDESIGN.md` (see "Step 3 progress").

### Step 1 result (pushed)

- `mastery-core.js` (new, shared): 5 stages per word (introduced, recognized, recalled with help, recalled independently, used independently), computed and never stored. Typed-answer checker (article required for nouns, umlaut and ss tolerant, one-typo "close"). Data goes only into `state.german.vocab.mastery` and `state.german.vocab.inbox`.
- `ext-mastery.js` (new, loaded last in `index.html`): in the Words tab a stage bar with the Day 240 targets, **Type it** (English meaning to typed German, hint = help only, only the first try counts, spaced by 1, 2, 4, 8, 16, 30 days), **Use it** (your own sentence with a known word; 2 sentences on 2 different days = stage 5), **Add lesson words** (words of Days 32 to today into the deck, 20 new per day as before).
- `day.html`: every word list got **Add to my deck** and **Type-it check**. Old part types and the six-block page are unchanged.
- Rules kept: multiple choice and "I knew it" never pass stage 3. A wrong typed answer takes a word out of stage 4. New words are tested only after they were taught.
- Tested in a browser simulation (jsdom): existing saved data survives a day-page write, inbox becomes flashcards, stage rules, no console errors.
- Known limits: Day 31 is its own page, its words are added from that page. Grammar in "Use it" sentences is not checked automatically (the page says so).

### Step 2 result (pushed)

- `speak-data.js` (new, data only): 12 speaking frameworks (introduce myself, when a word is missing, keep going, talk about my life, experience, daily life, story, opinion, disagree politely, explain, compare, pros and cons), 10 role-plays with follow-up questions and one topic change each (family, coworkers, phone, neighbour, boss, boss update, shop, landlord, party, unexpected questions), 8 groups of repair phrases (ask to repeat, ask a meaning, buy time, rephrase, explain a forgotten word, check, react, keep going), 8 mistake types with 4 drill sentences each.
- `speak-core.js` (new, shared): draws the part types `recall` (typed sentence completion), `express` (situation to spoken German, self-rated), `frame`, `roleplay`, `repair`, `errlog`. Data goes only into `state.german.speak`; a backup copy is kept once in `sevenDayPlan.v1.backup-before-speak`.
- `days-extras.js` (new): which parts appear on Days 37 to 58, per block. The lesson files are not edited.
- `day.html`: loads the three scripts and shows the parts under "More practice" at the end of the matching block. No scripts, no extra parts.
- `speak.html` (new): the Speaking lab (all frameworks, role-plays, repair phrases, mistake log, progress numbers). `ext-speak.js` adds a link card to it at the top of Daily Learning.
- Rules kept: frameworks and role-plays open on the day their grammar is taught (tap "Open it anyway" to open earlier). Nothing here checks grammar: ratings are self-ratings and the pages say so.
- Tested in a browser simulation (jsdom): Days 37, 38, 42, 45, 58 render with no console errors, typed check, framework, role-play and mistake log save only under `german.speak`, existing keys and `dayN.v1` ticks untouched, Speaking lab opens all four tabs.
- Known limits: listening still uses one browser voice. Role-play answers are not marked by the app. Day pages for Days 108 to 240 come in Step 3.

### Step 3 progress (updated 2026-12-06, aligned with the redesign)

- **Written and registered** in `days-meta.js`: Days 31 to 107 (weeks 1 to 11, 77 days). Each day has six blocks. Week 11 (Days 101 to 107) is registered.
- **Written, not registered:** Week 12 (Days 108 to 114) in `days-108-114.js`: verbs with prepositions, darauf/davon, Buchführung 1 (Konto, Beleg, Buchung, Soll und Haben), review, speaking and writing. It is kept as Days 108 to 114 of the redesign. Register it in the same push as any related changes.
- **Unused part files (decision made):** `days-73-74.js`, `days-75-76.js`, `days-77-79.js`, `days-80-81.js`, `days-82-84.js`, `days-85-86.js`, `days-87-88.js`, `days-89-91.js` and `days-92-93.js` are kept and not deleted. They are source material: the receipts, filing and process drafts feed Days 129 to 131, and the interview drafts feed Days 152 to 153 (`CURRICULUM_REDESIGN.md`).
- **Remaining, in this order (all follow `CURRICULUM_REDESIGN.md`, Days 108 to 240 as in its section 3):**
  - **Step 3a: Week 12 registration, then weeks 13 to 22 (Days 115 to 184).** Week 13 is consolidation with Gate 2 on Days 120 to 121 (the B1 checkpoint). Then B2 connectors, passive extensions, nominal style, participles, Konjunktiv II past, indirect speech, Genitiv and argumentation. Gates 3 and 4 are on Days 155 to 156 and 183 to 184.
  - **Step 3b: weeks 23 to 30 (Days 185 to 240).** Exam-neutral B2 skill weeks (reading, listening, writing, speaking), then diagnosis, targeted training and evidence sets. Exam-format days (220 to 224) are conditional on the learner choosing an exam.
  - **Step 3c: the Day 240 decision page** (see section 3). "B2-ready" is computed from evidence on unseen tasks in all four skills and a speaking checklist, not from finishing lessons.
- **Also needed for the redesign (not started, needs approval):** Speaking Lab parts for Days 59 and later in `days-extras.js` and new scenes (doctor, Bürgeramt, interview, customer call, supervisor instructions); strands C, W, I and L; a store for attempts, recordings, rubric scores and gates; page-level removal of translation-style items; level labels and exam-neutral wording in `index.html`, `README.md` and `PHASES` in `app.js` (buffer to Day 260, not 270).
- Rule kept: a new day is added to `days-meta.js` in the same push as its lesson file, so no day is written but unopenable.

## 1. Audit

### What already works (keep as is)

- Day pages (`day.html` + `days-*.js`, registered in `days-meta.js`) with six 30-minute blocks, per-day ticks in `dayN.v1`, Hear-it audio, answers hidden until tapped.
- Days 31 to 107 are written and registered. Each week has the rhythm: 5 teaching days, a review and test day, a speaking and writing day.
- Today screen (`ext-plan.js`), quest, XP, streak, badges (`ext-fun.js`, `ext-kind.js`).
- Words engine (`ext-words.js`): flashcards with Leitner boxes, chunk Q&A, fill the gap, say it aloud, deck stored in `state.german.vocab`.
- Listening, Reading, Tests, Timed Mock Exam, Log tabs.
- `tools/audit-vocab.js`: finds words used in tests before they are taught.

### Found and fixed

- Days 52 to 58 had lesson files but were not listed in `days-meta.js`, so `day.html?d=52` said "not written yet" and the Today screen said the day was missing. Fixed in commit 561e6e6.

### Gaps against the goal

1. **Day pages for Days 108 to 240 do not exist yet.** Days 31 to 107 are registered and Week 12 is written. The plan for the rest is in `CURRICULUM_REDESIGN.md`.
2. ~~**Vocabulary is recognition-first.**~~ Addressed in Step 1 (stage model, typed recall, own sentences). Still open: sentence completion and situation-to-expression drills (Step 2).
3. **No reusable speaking frameworks.** Days have "Speaking questions" with one model answer, but nothing teaches how to build an answer to an unexpected question (reason, example, comparison, disagree politely, continue). Addressed in Step 2 for Days 37 to 58.
4. **No repair skills.** Addressed in Step 2 for Days 37 to 58.
5. **Dialogues are read, not played.** Addressed with role-plays in Step 2. Scenes for the work track are still missing.
6. **No error tracking.** Addressed in Step 2 (error log); no feedback on the learner's own sentences yet.
7. **Day 240 is just another day.** The redesign makes Day 240 a readiness decision based on evidence (section 3). The page itself is not built.
8. **Listening uses one browser voice.** Real recordings have several speakers and natural speed. This is a limit of the no-backend design; mitigate with the real-German links, the L strand and slower, then faster, TTS rates.

## 2. Implementation steps (in order)

Each step is one commit (or a few), tested before the next.

- [x] **Step 0.** Register Days 52 to 58 in `days-meta.js`.
- [x] **Step 1. Mastery engine** (`mastery-core.js` + `ext-mastery.js`, loaded last). Stages computed from the existing Leitner box plus typed recall and own sentences, so nothing resets. Multiple choice never moves a word past "recognized". "Used independently" needs 2 own sentences on 2 days.
- [x] **Step 2. Active-recall parts for day pages.** Vocabulary part done in Step 1 (`words` blocks). Part types `recall`, `express`, `frame`, `roleplay`, `repair`, `errlog` added through `speak-core.js` and `days-extras.js`; old part types untouched.
- [x] **Step 3. Speaking frameworks library** (built as part of `speak-data.js`). Introduce myself, talk about my life, describe an experience, explain a situation, tell a story, give an opinion with reasons, compare, advantages and disadvantages, disagree politely, keep the conversation going, repair when a word is missing. Each: full natural example first, then the parts, words and grammar, then adaptation topics. Frameworks open after the grammar they need.
- [x] **Step 4. Role-play scenes** (built as part of `speak-data.js`): family, coworkers, boss, phone, neighbours, shop, landlord, unexpected questions, topic changes. Each scene has follow-up questions and model replies. Still to add: doctor and appointments, Bürgeramt, interview, customer call, supervisor instructions.
- [x] **Step 5. Error log.** Built in the day pages (end of block 6 on most days) and in the Speaking lab: tick the error type after correcting a text; types with 3 or more hits in 14 days are highlighted and get a 4-question drill.
- [ ] **Step 6. Day pages for Days 108 to 240**, one week (7 days) per commit, following `CURRICULUM_REDESIGN.md` section 3. Every day: vocabulary taught before it is tested, one retrieval round on words from earlier weeks (spiral, meaning-cued), the day's speaking outcome from the redesign, new `days-meta.js` lines. Weeks use the existing day-page format so nothing looks different.
- [ ] **Step 7. Evidence phases** (weeks 23 to 30, exam-neutral): reading, listening, writing and speaking evidence sets on unseen tasks with a scoring sheet per skill, error analysis that feeds the mistake log, and an exam-profile data file (modules, timings, task types, scoring, pass marks, retake rules) that is filled only after the learner chooses an exam, from the provider's current official documents. Mocks in a specific exam format (Days 221 to 224) wait for that choice.
- [ ] **Step 8. Day 240 decision assessment** (page `exit240.html`). See section 3.

(The numbered items above are the work items. The three pushes at the top group them: push 1 = items 1, push 2 = items 2 to 5, push 3 = items 6 to 8.)

## 3. Day 240: what "B2-ready" means

The label is computed, never assumed from lessons completed. Day 240 is a decision day, not an exam day. Days 241 to 260 are a targeted extension only if the evidence says so, with a final decision no later than Day 260 (`CURRICULUM_REDESIGN.md` section 7).

**Skill evidence** (unseen tasks, time-limited, one sitting per set):

- Reading, listening, writing and speaking are each scored separately against a rubric. Target: the working criteria in `LEARNING_METHODOLOGY.md` section 10.3 on at least two occasions (working default about 70% or a satisfactory rubric rating). One strong skill does not offset a weak one. The pass marks and timings of the chosen exam are added after the learner chooses, taken from the provider's current official documents.

**Practical communication** (self-recorded, checked against a rubric of yes/no items, repeated on two different days):

- Family: 3 minutes, free conversation including a story from childhood and an opinion, with 2 unexpected questions answered.
- Work: report a delay or a mistake to a boss and ask for clarification, politely, in 1 to 2 minutes.
- Phone: make an appointment and handle one misunderstanding.
- Unfamiliar person: introduce myself, ask 3 follow-up questions, keep going after a missing word (using the repair phrases).
- Extended: a 3-minute talk on an unfamiliar topic with an opinion, an advantage and disadvantage, and a reply to an opposing view.

**Vocabulary**

- At least 70% of the words in the active list at stage "recalled independently" or higher, and at least 30% at "used independently". The Words tab already shows these two numbers (Step 1); the exit page will read the same `MC.stageFrom` rule.

**Result**

- All four skills at target and every practical item ticked on two days: "B2-ready".
- Otherwise: a list of the weak areas and a targeted revision plan, used in the Day 241 to 260 cycles.

## 4. Rules for new content

- Teach a word before testing it. Do not assume A2/B1 words are known.
- Nouns always with article and plural; verbs with preposition and case; collocations and one everyday example sentence.
- Do not pile on new items: about 20 new words per day, the rest of the time is retrieval and speaking.
- New structures on at most about 3 days per week from Day 108; the other days reuse earlier structures in new situations.
- Standard German, no slang (see SYLLABUS).
- Keep files small and static; no build step; Vercel deploys from `main`.
