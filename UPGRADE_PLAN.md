# Upgrade plan: Day 37 to Day 240

Written 2026-12-04 after a full read of the repository. This file is the working plan. Tick items off here as they are pushed.

Rule for every step: additive only. No existing lesson, key (`sevenDayPlan.v1`, `dayN.v1`), feature or visual style is removed or renamed. Every new script can be removed from `index.html` / `day.html` and the site still works.

## Delivery in 3 pushes (agreed 2026-12-05)

The work below is delivered in 3 steps. Each step is pushed to `main`, and the next one starts only when the learner says so.

- **Step 1: Active vocabulary.** Plan items 1 (mastery engine) and the vocabulary part of 2. DONE, see below.
- **Step 2: Speaking, conversation and writing system.** Plan items 2 (remaining part types), 3 (frameworks), 4 (role-play scenes), 5 (error log), plus repair phrases. Wired into the existing Days 38 to 58 where it fits.
- **Step 3: Days 59 to 240 and the exit assessment.** Plan items 6, 7 and 8: one week of lessons per commit, the exam phase with mocks, and the computed Day 240 verdict.

### Step 1 result (pushed)

- `mastery-core.js` (new, shared): 5 stages per word (introduced, recognized, recalled with help, recalled independently, used independently), computed and never stored. Typed-answer checker (article required for nouns, umlaut and ss tolerant, one-typo "close"). Data goes only into `state.german.vocab.mastery` and `state.german.vocab.inbox`.
- `ext-mastery.js` (new, loaded last in `index.html`): in the Words tab a stage bar with the Day 240 targets, **Type it** (English meaning to typed German, hint = help only, only the first try counts, spaced by 1, 2, 4, 8, 16, 30 days), **Use it** (your own sentence with a known word; 2 sentences on 2 different days = stage 5), **Add lesson words** (words of Days 32 to today into the deck, 20 new per day as before).
- `day.html`: every word list got **Add to my deck** and **Type-it check**. Old part types and the six-block page are unchanged.
- Rules kept: multiple choice and "I knew it" never pass stage 3. A wrong typed answer takes a word out of stage 4. New words are tested only after they were taught.
- Tested in a browser simulation (jsdom): existing saved data survives a day-page write, inbox becomes flashcards, stage rules, no console errors.
- Known limits: Day 31 is its own page, its words are added from that page. Grammar in "Use it" sentences is not checked automatically (the page says so).

## 1. Audit

### What already works (keep as is)

- Day pages (`day.html` + `days-*.js`, registered in `days-meta.js`) with six 30-minute blocks, per-day ticks in `dayN.v1`, Hear-it audio, answers hidden until tapped.
- Days 31 to 58 are fully written (28 days). Each week has the rhythm: 4 teaching days, a review and test day, a speaking and writing day.
- Today screen (`ext-plan.js`), quest, XP, streak, badges (`ext-fun.js`, `ext-kind.js`).
- Words engine (`ext-words.js`): flashcards with Leitner boxes, chunk Q&A, fill the gap, say it aloud, deck stored in `state.german.vocab`.
- Listening, Reading, Tests, Timed Mock Exam, Log tabs.
- `tools/audit-vocab.js`: finds words used in tests before they are taught.

### Found and fixed

- Days 52 to 58 had lesson files but were not listed in `days-meta.js`, so `day.html?d=52` said "not written yet" and the Today screen said the day was missing. Fixed in commit 561e6e6.

### Gaps against the goal

1. **Days 59 to 240 do not exist yet.** Only the SYLLABUS rows exist. This is the largest piece of work: 182 days.
2. ~~**Vocabulary is recognition-first.**~~ Addressed in Step 1 (stage model, typed recall, own sentences). Still open: sentence completion and situation-to-expression drills (Step 2).
3. **No reusable speaking frameworks.** Days have "Speaking questions" with one model answer, but nothing teaches how to build an answer to an unexpected question (reason, example, comparison, disagree politely, continue).
4. **No repair skills.** Nothing trains "Wie sagt man ...?", "Ich meine ...", buying time, rephrasing, or explaining a word you cannot remember.
5. **Dialogues are read, not played.** There are no role-plays with follow-up questions and topic changes (family, coworkers, boss, phone, doctor).
6. **No error tracking.** Writing has starters and a model, but recurring mistakes are not logged or revisited.
7. **Day 240 is just another day.** The SYLLABUS names exam weeks but there are no pass thresholds, no practical-communication assessment, and no rule that blocks a "B2-ready" label.
8. **Listening uses one browser voice.** Real exam recordings have several speakers and natural speed. This is a limit of the no-backend design; mitigate with the real-German links and by choosing slower, then faster, TTS rates.

## 2. Implementation steps (in order)

Each step is one commit (or a few), tested before the next.

- [x] **Step 0.** Register Days 52 to 58 in `days-meta.js`.
- [x] **Step 1. Mastery engine** (`mastery-core.js` + `ext-mastery.js`, loaded last). Stages computed from the existing Leitner box plus typed recall and own sentences, so nothing resets. Multiple choice never moves a word past "recognized". "Used independently" needs 2 own sentences on 2 days.
- [ ] **Step 2. Active-recall parts for day pages.** Vocabulary part done in Step 1 (`words` blocks). Still to add in `day.html`: part types `recall` (sentence completion), `frame`, `roleplay`, `repair`, `errlog` added to the `R` renderer. Old part types untouched.
- [ ] **Step 3. Speaking frameworks library** (`frameworks.js`, data only). Introduce myself, talk about my life, describe an experience, explain a situation, tell a story, give an opinion with reasons, give an example, compare, advantages and disadvantages, disagree politely, keep the conversation going, repair when a word is missing. Each: full natural example first, then the vocabulary and grammar, then three adaptation topics. Frameworks are introduced only after the grammar they need (see SYLLABUS weeks).
- [ ] **Step 4. Role-play scenes** (`scenes.js`, data only): family, coworkers, boss, phone, appointments, doctor, neighbours, unexpected questions, topic changes. Each scene has follow-up questions and 2 to 3 realistic reactions.
- [ ] **Step 5. Error log.** A small panel on the day page and in the Log tab: tick the error type after correcting a text (word order, case, article, adjective ending, verb position, register). Types with 3 or more hits come back as a 5-minute drill in block 6 of the next review day.
- [ ] **Step 6. Days 59 to 240 content**, one week (7 days) per commit, in SYLLABUS order. Every day: vocabulary taught before it is tested, one retrieval round on words from earlier weeks, speaking from the matching framework, new `days-meta.js` lines. Weeks 1 to 4 of the new material use the existing day-page format so nothing looks different.
- [ ] **Step 7. Exam phase** (weeks 23 to 30): full Lesen, Hören, Schreiben, Sprechen mocks with official timing (Lesen 65 min, Hören about 40 min, Schreiben 75 min, Sprechen about 15 min), a scoring sheet per module, error analysis that feeds Step 5.
- [ ] **Step 8. Day 240 exit assessment** (page `exit240.html`). See section 3.

(The numbered items above are the work items. The three pushes at the top group them: push 1 = items 1, push 2 = items 2 to 5, push 3 = items 6 to 8.)

## 3. Day 240: what "B2-ready" means

The label is computed, never assumed from lessons completed.

**Exam modules** (unseen tasks, official timing, one sitting):

- Lesen, Hören, Schreiben, Sprechen are each scored separately. Target: at least 60% in every module on the two most recent full mocks (check the current Goethe B2 scoring sheet before the final mock). One strong module does not offset a weak one.

**Practical communication** (self-recorded, checked against a rubric of yes/no items, repeated on two different days):

- Family: 3 minutes, free conversation including a story from childhood and an opinion, with 2 unexpected questions answered.
- Work: report a delay or a mistake to a boss and ask for clarification, politely, in 1 to 2 minutes.
- Phone: make an appointment and handle one misunderstanding.
- Unfamiliar person: introduce myself, ask 3 follow-up questions, keep going after a missing word (using the repair phrases).
- Extended: a 3-minute talk on an unfamiliar topic with an opinion, an advantage and disadvantage, and a reply to an opposing view.

**Vocabulary**

- At least 70% of the words in the active list at stage "recalled independently" or higher, and at least 30% at "used independently". The Words tab already shows these two numbers (Step 1); the exit page will read the same `MC.stageFrom` rule.

**Result**

- All four modules at target and every practical item ticked on two days: "B2-ready".
- Otherwise: a list of the weak areas and a targeted revision plan. Day 240 is repeated after revision.

## 4. Rules for new content

- Teach a word before testing it. Do not assume A2/B1 words are known.
- Nouns always with article and plural; verbs with preposition and case; collocations and one everyday example sentence.
- Do not pile on new items: about 20 new words per day, the rest of the time is retrieval and speaking.
- Standard German, no slang (see SYLLABUS).
- Keep files small and static; no build step; Vercel deploys from `main`.
