# Curriculum audit (Prompt 2 of 6)

Date: 2026-12-06. Learner position: Day 37, Block 2, developing A2. Authority for level, goals and preferences: `LEARNER_PROFILE.md`.

This is a read-only audit. Nothing in the project was changed except adding this file.

## How this audit was done (and its limits)

- The repository was cloned and read file by file. Every registered lesson file was loaded in Node and measured (block structure, part types, words, questions, level labels, grammar keywords, vocabulary overlap). The code that draws the pages was read (`day.html`, `ext-plan.js`, `ext-fun.js`, `speak-core.js`, `app.js` mock exam, tests, skills).
- **The site was not run in a browser.** Statements about what a page "shows" come from reading the code and data, not from clicking through it. Treat "does it render correctly on a phone" as unverified.
- Each finding carries one tag: **[V]** verified in the implementation, **[D]** documentation only (stated in README, SYLLABUS or UPGRADE_PLAN, not found in code), **[R]** recommendation or judgement.
- The audit evaluates the curriculum. It does not diagnose the learner. Where the profile names an area to strengthen, the question asked is "does the course give a way to train it", not "is the learner weak at it".

---

## 1. Verified project structure

**Site type [V]:** static HTML/CSS/JS, no backend. Progress is in `localStorage` (`sevenDayPlan.v1`, `dayN.v1`). Deployed from `main`.

**Two separate curricula live side by side [V]:**

| Layer | Where | Days | Shape |
|---|---|---|---|
| Legacy plan | `app.js` (`GERMAN_DAYS`, `PHASES`) | 1 to 240 | 282 short lessons, 1 to 2 per day. Fields: topic, homework, example, natural, English. Only 4 of 282 lessons have a vocabulary list. |
| Day pages | `day31.html`, `days-meta.js` + `days-*.js`, rendered by `day.html` | 31 to 107 registered | 6 blocks of 30 minutes per day, full lesson. |

**Loading chain [V]:** `index.html` loads 14 scripts (`app.js`, `ext-standard`, `ext-glossary`, `ext-glossary2`, `ext-chunks`, `ext-words`, `ext-fun`, `ext-resources`, `ext-content`, `ext-kind`, `ext-plan`, `mastery-core`, `ext-mastery`, `ext-speak`). `day.html` loads `mastery-core`, `speak-data`, `speak-core`, `days-extras`, then fetches `days-meta.js` and the one lesson file registered for the day. `speak.html` is the Speaking Lab.

**Registered days [V]:** `days-meta.js` registers Days 31 to 107 with no gaps (77 days). Days 32 to 107 load from 21 lesson files. Day 31 is its own page (`day31.html`) and has no `file` entry.

**Written but not registered [V]:** `days-108-114.js` (Week 12: verbs with prepositions, darauf/davon, Buchführung 1, Soll und Haben, review, speaking and writing). It is not in `days-meta.js`, so the day pages do not open.

**Not implemented [V]:** no lesson pages for Days 115 to 240; no `exit240.html`.

**Other files [V]:** `speak-data.js` (12 frameworks, 10 role-play scenes, 8 repair sets, 8 word-circumlocution sets, 8 mistake types), `speak-core.js`, `days-extras.js` (Speaking Lab parts attached to Days 37 to 58 only), `mastery-core.js` + `ext-mastery.js` (word stages, typed recall), `ext-words.js` (flashcards, chunk Q&A), `ext-fun.js` (Today, quest, XP, badges, streak, skill bars), `ext-resources.js` (19 external real-German links), `ext-content.js` (20 extra listening + 20 reading items), `tools/audit-vocab.js` (read-only).

**Files inspected:** `README.md`, `SYLLABUS.md`, `UPGRADE_PLAN.md`, `LEARNER_PROFILE.md`, `index.html`, `day.html`, `day31.html` (structure only), `days-meta.js`, all 31 `days-*.js` files, `days-extras.js`, `speak-data.js`, `speak-core.js` (key parts), `app.js` (legacy days, phases, tests, listening, reading, mock exam, state), `ext-fun.js`, `ext-plan.js`, `ext-resources.js` (via README), `ext-content.js` (header), `german-content-fixes.js`, `tools/audit-vocab.js`.

---

## 2. Completed and working curriculum

Weeks 1 to 11 (Days 31 to 107) are written, registered and load without errors in Node **[V]**. Appendix A lists each week.

What is solid:

- **Consistent lesson template on every day page [V].** Block 1: 20 new words. Block 2: the rule (tables, key boxes, examples with audio). Block 3: practice. Block 4: dialogue. Block 5: reading text. Block 6: say aloud and write. Weekly rhythm: 4 teaching days, 1 review day, 1 speaking and writing day (Days 37, 44, 51, 58, ...), matching `SYLLABUS.md`.
- **Words are taught before they are tested [V by design, D for the audit tool].** Each day's list is its own block, and `UPGRADE_PLAN.md` records the rule. Words are never shown as a bare noun; articles colour-coded.
- **Active vocabulary engine [V].** `mastery-core.js` computes 5 stages, typed answers need the article, hints count as help, spacing 1, 2, 4, 8, 16, 30 days.
- **Speaking Lab content [V].** 12 frameworks, 10 five-turn role-plays (party, coworkers, family, phone, neighbour, unexpected questions, boss, boss update, shop, landlord), repair phrases, circumlocution sets, mistake types with drills.
- **Standard German, no slang in live pages [V by sampling].** Legacy lessons contain contractions and slang that `ext-standard.js` strips at display time (see section 3).
- **Natural dialogues and workplace themes [V].** Titles show office, phone, invoice, CV, job ad, Anschreiben, interview, Belege/Ablage, customer conversation, complaint, Ausbildungsvertrag.

---

## 3. Existing content that needs improvement

1. **Practice is self-checked on paper and nothing is recorded [V].** In `day.html`, question parts (`q`) render the items and a "Show answers" fold. 1,144 practice items exist in Days 32 to 107; 553 contain a blank. No answer, score or error is saved. Only the word lists have typed checking. *Why it matters:* the learner asked for attempts first, then hints, then correction, then reproduction. The page gives attempt then full answers, with no hint step and no record of what happened.
2. **"Say it aloud" is repetition after a computer voice [V].** Block 6 gives 6 to 8 sentences to repeat three times after "Hear it" (browser text-to-speech, rate 0.9). *Why it matters:* shadowing builds fluency of known sentences but is not spontaneous production.
3. **English-to-German prompts exist [V].** At least 26 practice items are plain English sentences to translate (e.g. Day 45), and block 6 often ends with "Without looking above, say in German: I am staying at home because I am ill". *Why it matters:* the profile asks for thinking directly in German; translation prompts reinforce translating. They are a small share, but they sit at the end of the day, in the speaking block.
4. **Review days mostly re-test their own week [V].** Each review day has a 20-word check. Words from earlier weeks: Day 36: 0, 43: 1, 50: 5, 57: 0, 64: 7, 71: 3, 78: 6, 85: 4, 92: 6, 99: 9, 106: 14. *Why it matters:* spiral recall across weeks is weak until about Day 99 (and the flashcard engine, which is a separate tab, carries the rest).
5. **Level labels are not monotonic [V].** Days 32 to 45: A2. Days 46 to 48: "A2 to B1". Days 49 to 51: B1. Days 52 to 72: A2 again. Days 73 to 107: B1. *Why it matters:* the label is shown to the learner, and the Today screen and mocks use levels.
6. **Legacy Days 1 to 30 and 108 to 240 are thin [V].** One or two lessons per day, no vocabulary lists in 278 of 282 lessons, homework as a one-line instruction. Example: Day 14 teaches "Akkusativ Case + Dativ Case Basics" in one day; Day 28 teaches "weil & dass" in one day; Day 20 teaches "Perfekt (basics)" in one day. The "natural" column contains forms like "Komm' aus Italien ... n bisschen Deutsch" (Day 1) and "hab" **[V]**. README says these are replaced at display time by `ext-standard.js` **[D]**.
7. **The Listening skill is machine speech only [V].** One browser voice, same speaker for dialogues, no speed or accent variation, no background noise. Day-page "Dialogue" and "Read" blocks are the author's own scripts read by the same voice. `ext-resources.js` points to 19 real-German sites, which carry the real-audio load **[V as links]**.
8. **Day 31 does not open through `day.html?d=31` [V].** It has `url` but no `file` in `days-meta.js`; `day.html` reports "not written yet". The Today link uses `url`, so normal navigation works.

---

## 4. Planned but unimplemented content

| Item | Where planned | Status |
|---|---|---|
| Days 108 to 114 registered and openable | `UPGRADE_PLAN.md` (Step 3a) | File exists, not registered **[V]** |
| Days 115 to 184 (weeks 13 to 22): B1 checkpoint Day 120, B2 connectors, nominalization, participles, indirect speech, Pro/Contra | `SYLLABUS.md`, `UPGRADE_PLAN.md` | No day pages **[V]**; only legacy one-line lessons |
| Days 185 to 240 (weeks 23 to 30): exam phase, mocks, error analysis | `SYLLABUS.md`, `UPGRADE_PLAN.md` | No day pages **[V]**; legacy has one-line lessons for them |
| Exit assessment `exit240.html` | `UPGRADE_PLAN.md` section 3 | File does not exist **[V]** |
| Computed "B2-ready" label | `UPGRADE_PLAN.md` | Not implemented **[V]** |
| Role-play for doctor and appointments | `UPGRADE_PLAN.md` | Not implemented **[V]** |
| Speaking Lab parts on Days 59+ | implied by the weekly design | `days-extras.js` stops at Day 58 **[V]** |
| Decision on 9 unused part files | `UPGRADE_PLAN.md` | Open (see section 12) |

---

## 5. Missing content

- **Case and pronoun system as a communicative strand [V].** Dativ and Akkusativ are named on day pages only from Day 53. A pronoun table with mich/dich/ihn appears on Days 51, 54, 57; mir/dir/ihm in a table on Day 54 only. Dativ verbs (gefallen, helfen) appear in 24 days, mostly as examples. Before Day 51 the only case teaching is legacy Day 14 (one day). *Why it matters:* "cases and pronouns in context" is a profile priority; coverage is a one-day table and scattered examples, then Week 4 to 6 adjective-ending drills.
- **Imperative and instructions from a supervisor [V by text search].** "Imperativ" appears on live pages only on Days 53 and 105; no day is built around receiving instructions ("Machen Sie bitte...", "Bitte ordnen Sie..."). Legacy Day 29 covers the imperative in one day. *Why it matters:* it is central to the accounting track (understanding colleagues and supervisors).
- **Negation nicht/kein [V by text search].** No live page explains it; legacy Day 28 only. This could be a false negative of a text search; check by reading Days 32 to 60.
- **Genitiv** appears as a topic in live pages only on Day 101; legacy Day 33 has one day; SYLLABUS puts it in week 21. Low priority for B1 speech, relevant for B2 reading and formal writing.
- **Speaking scenes for the job track [V].** All 10 scenes unlock by Day 56. Nothing for the Ausbildung interview, Bürgeramt, customer call, complaint or phone appointment, though Days 75 to 76, 80 to 81, 97 to 98 teach those topics.
- **Cumulative retrieval beyond vocabulary [V].** No part type on the day pages revisits grammar from earlier weeks. Part types: heading, note, key box, list, words, table, examples, questions, text, say, write (plus the Speaking parts on Days 37 to 58).
- **Natural-speed, multi-speaker listening with questions [V].** Not possible with the current voice (section 3, item 7).
- **Feedback on the learner's own sentences [V].** Nothing in the site reads what the learner types or says, except single-word checks.

---

## 6. A2 to B2 progression problems

Positive: the grammar order from Day 31 to 107 is sensible and each topic has a lesson; keywords confirm no major structure appears long before its lesson except as fixed chunks (consistent with `SYLLABUS.md` note 4: polite chunks like "Könnten Sie ..." before Konjunktiv II in Day 94).

Issues:

1. **Pace of new structures vs. consolidation [V + R].** From Day 31 to 107 one new structure is introduced on about 4 of every 7 days (tenses, Nebensätze, adjective endings, Futur, relative clauses, passive, Infinitiv mit zu, Konjunktiv II, Plusquamperfekt). The learner is developing A2, so this is an acceleration. The risk is exposure without mastery, not a missing topic.
2. **Verb-final order is introduced inside als/wenn on Day 35 and weil/dass on Day 45 [V].** Day 33 contains a "dass" fill-in and Day 35 and 37 use "weil" with a note, before the Day 45 lesson. Not a defect because each is explained where it appears. The profile says the learner already attempts weil/dass, so Days 45 to 51 (7 days) land on an area the learner is already using, which is good timing.
3. **Past tenses order [V + R].** Präteritum gets Days 31 to 35 (five days, including 15 irregular verbs on Day 33); Perfekt gets Days 38 to 40. Everyday speech leans on Perfekt (Präteritum only for sein, haben, modals). The learner is past Day 35, so this is a review note.
4. **Cases and pronouns come late and short [V]** (section 5). Cases are first explicit in week 4 and week 5 (Days 53 to 61) but must support Days 31 to 52 content (Perfekt with direct objects, "das gefällt mir nicht", "ich rufe meinen Mann an").
5. **Level plateau [V].** After Day 73 everything is labelled B1 for 35 days with no label change; real B2 content does not begin until Day 122 in the syllabus **[D]** and Day 151 in the legacy plan **[V]**. B2 competence (argue, justify, disagree, formal register, nominal style, participles, indirect speech) is planned for Days 122 to 184 (63 days) before 56 days of exam-format work **[D]**.
6. **No buffer inside the 240-day syllabus [D, V].** `SYLLABUS.md` ends exam weeks on Day 240 ("Day 240 = Prüfungstag"). The legacy `PHASES` define a buffer to Day 270, but the learner's latest date is Day 260.
7. **Repeated vocabulary [V].** Of 1,306 vocabulary entries on teaching days, 237 (18%) were already on an earlier list (1,071 unique words across Days 32 to 107). Some of this may be wanted recycling; it is not marked as such.
8. **Identical day shape [V].** All 76 day pages follow the same 6-block order. Predictable, but low variety in activity type from Day 59 to 107 (no speaking-lab parts, no role-plays attached).
9. **Topics taught but thinly practised [V by counts].** Futur I appears in 7 days (Day 68 + mentions). Imperative, nicht/kein and Genitiv: see section 5. Relative clauses 4 days, passive about 8 days.

---

## 7. Personalized learning gaps

Mapped against `LEARNER_PROFILE.md`. "Type" uses the four situations from the profile: (a) rule not known, (b) known but slips, (c) known but slow when speaking, (d) understood but not produced spontaneously, (e) word simply not learned yet.

| Profile area | What the course has [V] | Gap | Type it serves |
|---|---|---|---|
| Reliable word order | Verb-final tables in 22 day pages; mistake log (Days 37 to 58 and Lab); typed `recall` items (15) | No marking of the learner's own sentences; drills stop at Day 58 | a, b |
| Subordinate clauses and connectors (weil, dass, deshalb) | Day 45 to 51; deshalb appears in 11 days; more connectors at Days 101 to 107 | B2 connectors only in the syllabus (Day 122+ **[D]**) | a, b |
| Cases and pronouns | Day 14 (legacy), Days 53 to 61, adjective endings | Short pronoun coverage (section 5); no pronoun-in-conversation practice | a, b, c |
| Fast vocabulary retrieval | Type-it, 5-stage mastery, Use-it sentences, flashcards | Retrieval is trained word by word; not inside speaking; "Use it" is not checked by the app **[V + D]** | e, c |
| Explaining an idea when a word is unknown | frame "missing" (Day 37), 8 repair sets, 8 circumlocution sets | Parts appear only Days 37 to 58 **[V]** | d |
| Longer, more complex sentences | `write` parts with starters and a model; frames story, opinion, explain, compare | One writing task per day; model always available; no comparison of the learner's text to a rubric | c, d |
| Using known grammar without rebuilding the rule | Say it aloud, recall | Mostly repetition of fixed sentences | c |
| Natural phrasing | Legacy lessons have "example" and "natural" columns; live dialogues in everyday register; "Phrase of the Day" | No explicit practice of choosing between formal and spoken versions on the day pages | e, d |
| Reusing earlier knowledge in new situations | Role-play scenes reuse grammar and words; weekly review | Reviews are within-week (section 3 item 4) | b, c |
| A2 to B1 to B2 growth | Weekly grammar sequence | No quantified "can-do" gates between levels (section 11) | all |

---

## 8. Speaking and spontaneous-thinking gaps

| Ability | Status | Evidence |
|---|---|---|
| Respond spontaneously to questions | **Partial** | "Speaking questions" blocks (e.g. Day 37 block 3), scene "unexpected" (Day 45). Each question has a model answer. No timer, no recording, no randomisation traced. |
| Continue a conversation without preparing | **Partial** | frame "keepgoing" (Day 38), 10 five-turn scenes: learner reads the other speaker's line, says a reply, compares with a model. |
| Describe experiences, tell stories in the past | **Implemented, self-rated** | frames experience (Day 40) and story (Day 46); Days 32 to 35 life stories. |
| Express and justify opinions | **Implemented** | frame opinion (Day 47); Days 45 to 51 content. |
| Compare alternatives | **Implemented** | frames compare and proscons (Day 52). |
| Agree and disagree naturally | **Implemented** | frame disagree (Day 47). |
| Ask follow-up questions | **Partial** | tips in scenes ("hand the turn back"); frame "keepgoing". |
| Handle misunderstandings | **Implemented** | 8 repair-phrase sets (ask to repeat, ask a meaning, buy time, rephrase, check). |
| Rephrase when a word is unknown | **Implemented** | frame "missing", 8 circumlocution sets. |
| Understand natural German and respond | **Weak** | Single synthetic voice; real recordings only via links. |
| Professional without sounding childish | **Partial** | scenes boss, bossupdate, landlord; interview lessons Days 80 to 81; nothing after Day 56 in the Lab. |

Underlying limits **[V]**: speaking is self-rated ("It felt automatic" / "I still needed the example"); the page itself says the numbers show practice, not how well the learner speaks. There is no audio recording, no tutor or AI feedback, and no pronunciation check. The skill bar for Sprechen counts self-rated chunks (target 1,000).

---

## 9. Six-block daily structure audit

On the day pages (teaching days, **[V]**):

| Block | Content | Main skill |
|---|---|---|
| 1 | 20 new words, add to deck, type-it check | Vocabulary (recognition then typed recall) |
| 2 | The rule: tables, key boxes, examples | Grammar explanation |
| 3 | Practice questions (fill-in, rewrite, build) | Grammar, written, self-checked |
| 4 | Dialogue (text with audio, questions) | Listening via TTS and reading |
| 5 | Reading text with questions | Reading |
| 6 | Say 6 to 8 sentences, one writing task | Speaking (repetition) and writing |

Reading of the allocation **[R, my arithmetic from block purpose]**: about 2 of 6 blocks (one-third) are grammar-focused, 1 is vocabulary, 1 is dialogue, 1 is reading, and spoken production plus writing share one block. Real spontaneous speaking appears only on the weekly speaking and writing day and in the Lab. No block is dedicated to listening to natural speech.

Speaking and writing days (Days 37, 44, 51, ...) are shaped differently (useful phrases, conversation, speaking questions, two writing tasks, check) and are the strongest for production **[V]**.

Two different "six block" systems exist **[V + D]**: the day pages' six content blocks (ticks stored per day in `dayN.v1`) and the six generic study blocks on the Today screen from `ext-kind.js` (flashcards, lesson, listening, reading, saying aloud, writing; stored in `state.german.fun.blocks`). The same three hours can be ticked in two places with different meanings.

---

## 10. Accounting and professional German track

**Verified by day pages [V]:**

| Day | Theme | Level label |
|---|---|---|
| 34 | A day in the office: time, appointments, move an appointment by email | A2 |
| 42 to 44 | Phone, voicemail, email subjects | A2 |
| 48 to 51 | Ausbildung in Germany, jobs and the way to them, opinions about Ausbildung | A2 to B1, B1 |
| 55, 58 | Numbers, prices, reading an invoice | A2 |
| 63 to 65 | The CV | A2 |
| 69 to 72 | Polite requests and complaints, understanding a job ad | A2 |
| 75 to 79 | Behörden, Anmeldung, health insurance, the Anschreiben | B1 |
| 80 to 81 | Job interview: questions and answers with reasons | B1 |
| 82, 87, 88 | Passive in the office, Belege und Ablage, Rechnungsprüfung | B1 |
| 94 to 98 | Customer conversation, polite requests, complaint, telephone | B1 |
| 101 to 107 | Betrieb, Berufsschule, Ausbildungsvertrag | B1 |

Keyword reach across Days 32 to 107: Rechnung 28 days, Steuer (any form) 20, Belege 14, Mahnung 5, Buchung 8, Skonto/Netto/Brutto/Umsatz 4, Konto 2.

**Written, not live [V]:** Days 111 to 112 (Buchführung 1: Konto, Beleg, Buchung; Soll und Haben, the Buchungssatz) in the unregistered `days-108-114.js`. **Unused alternative drafts [V]:** `days-89-91.js` has passive with modal verbs and receipts, Zustandspassiv and filing, describing a process (processing an invoice); the live Days 89 to 91 are about a family festival and food (matching the syllabus family track).

**Planned only [D]:** Buchführung 2 (Umsatzsteuer, Netto und Brutto) Week 14, Rechnungsstellung, Mahnwesen and Zahlungsarten Week 15, Bilanz and GuV Week 16, Steuererklärung, Finanzamt, Fristen Week 17, Besprechung and Protokoll Week 19, Arbeitsvertrag Week 21, Vorstellungsgespräch B2 Week 18. Legacy day 196 has Buchhaltung terms.

Assessment against the requested abilities:

- *Understand accounting vocabulary:* **partial, growing** (invoice vocabulary from Day 55, receipts and filing Days 87 to 88, Buchung Days 111 to 112 not live).
- *Understand instructions from colleagues and supervisors:* **missing** as a focus (section 5).
- *Discuss invoices, payments, receipts, taxes:* **partial**: invoices and receipts are present; "taxes" is mostly vocabulary until Week 17 **[D]**.
- *Explain work processes:* **partial**: Day 82 and 87 to 88 passive; the "describing a process" lesson exists only in an unused file.
- *Ask when instructions are unclear:* **partial**: repair phrases and Day 128 in the legacy plan; not attached to a work scene in the Lab.
- *Professional emails:* **implemented** early (Day 34 email, Day 37 and 44 work emails, Day 77 Anschreiben), more later **[D]**.
- *Talk to colleagues, employer, customers:* **partial**: customer conversation Day 97, complaint Day 98; role-plays boss and bossupdate (Days 49, 51).
- *Understand an interviewer or company owner:* **partial**: Days 80 to 81 and 83 to 84 (unused draft). Listening to a full interview is not available as natural audio.
- *Progressive difficulty A2 to B2:* **sound in design** (office day at A2, invoice at A2, filing at B1, contract at B1, balance sheet at B2 **[D]**); the B2 half is not written.
- *Preserve existing content and do not substitute an accounting course:* accounting vocabulary is embedded in language lessons; none of the lessons teach specialist accounting rules **[V by sampling]**.

---

## 11. B2 readiness assessment

**What exists [V]:**

- **Tests tab:** 10 tests, 5 multiple-choice questions each, **all A1 topics** (greetings, numbers, articles, present tense, family, food, routine, weather, modals, question words). Auto-scored, stored in `state.german.tests`.
- **Listening and Reading tabs:** 28 items each (8 original, 2 per level A1 to B2, plus 20 from `ext-content.js`), multiple choice with a checked score. Listening is machine speech.
- **Timed mock exam:** scaled-down timings (reading 8/10/15/20 min, writing 10/15/20/30 min by level), one reading passage and one listening item chosen at random, a writing prompt and a speaking prompt. Reading and listening are *not scored inside the mock*: it tells the learner to go answer in the other tabs. The written text is not saved when the mock is finished (only date, level, passage ids and a blank score are stored). Speaking is self-practice. Mock results can be logged by hand as free text and a typed score.
- **Today screen metrics:** XP, streak, badges, "lesson days done vs expected" pace, five skill bars. The Hören target is 150 listening texts and Lesen 100 reading texts, while only 28 of each exist as items. Sprechen is self-rated. A badge "B2 timed mock" is earned by completing one timed mock, regardless of score.
- **Speaking Lab numbers:** frameworks used, "felt automatic" counts, mistake log hits; labelled by the page as self-reported.

**Conclusion [V]:** the site mainly tracks completion, XP, streaks and vocabulary recognition/recall. It does not measure independent B2 ability in any of the four skills.

**What would be required (exam-agnostic) [R]:**

1. A per-skill evidence record: unseen tasks, scored with a rubric, repeated over several days, stored with date and score.
2. Reading and listening: item banks large enough that tasks are not repeated, with realistic audio (several speakers, natural speed), scored per item type.
3. Writing: tasks scored against criteria (task fulfilment, coherence, vocabulary range, grammar accuracy, register) by a rubric the learner applies and ideally a second reader or tutor.
4. Speaking: recorded or tutor-rated performances against criteria (fluency, interaction, range, accuracy, pronunciation) on tasks the learner has not prepared.
5. An exam profile as data (modules, timings, task types, scoring, pass marks, retake rules), so the same evidence can be mapped to ÖSD, telc, Goethe or another exam once chosen. Pass marks and formats must be checked against the exam provider's current official documents before use.
6. A readiness rule that needs evidence in all four skills, on more than one occasion, with a stated decision at Day 240 and a final decision date no later than Day 260.
7. Separate the "habit" layer (XP, streaks, badges) from the "evidence" layer, so XP cannot be mistaken for readiness.

---

## 12. Duplicates and inconsistencies

1. **Two curricula [V].** Legacy `GERMAN_DAYS` (all 240 days) and the day-page system (31 to 107) overlap on Days 31 to 107 and diverge after. Examples: Day 37 legacy "Subordinate Clauses: obwohl, wenn, als" vs page "Speaking and writing: family and work"; Days 108 to 114 legacy "Der Lebenslauf / Das Anschreiben" vs written page "Verbs with prepositions / Buchführung 1". The Today screen takes the page topic when a day is registered and the legacy topic otherwise (`ext-plan.js`). For Days 108+ the learner would currently see the legacy sequence, which differs from `SYLLABUS.md`.
2. **Three level schedules [V + D].** `PHASES` (A2 31 to 90, B1 91 to 150, B2 workplace 151 to 210, exam 211 to 240, buffer 241 to 270); `SYLLABUS.md` (B1 checkpoint Day 120, exam weeks 185 to 240); day-page labels (B1 from Day 73).
3. **Exam wording [V + D].** "Goethe B2 Path" (`index.html` title), "Goethe/telc" test intro, "Goethe-format reading", "all four Goethe skills", `SYLLABUS.md` ("pass Goethe B2 on Day 240", "Day 240 = Prüfungstag"), `UPGRADE_PLAN.md` (official Goethe timings and scoring), legacy Days 211 to 228 titled with Goethe-style part names. The learner's exam is undecided (ÖSD preferred).
4. **Career wording [D].** `SYLLABUS.md` assumes an accounting Ausbildung; the profile now records accounting as the planned direction, not a final decision. Compatible, but the wording is stronger in the syllabus.
5. **Unused lesson files [V].** Nine files (`days-73-74`, `75-76`, `77-79`, `80-81`, `82-84`, `85-86`, `87-88`, `89-91`, `92-93`; about 217 KB) are not registered. They are alternative drafts, **not duplicates**: some cover content absent from the live versions (Days 83 to 84 interview drafts, Days 89 to 91 receipts/filing/process). `days-32-38.js` also defines Day 38, which is served by `days-38-45.js`. `german-content-fixes.js` is not loaded by any page (the cleaning is done by `ext-standard.js`).
6. **Skill targets vs content [V].** Hören 150 and Lesen 100 versus 28 items each.
7. **Two sets of "six blocks" [V + D]** (section 9).
8. **Stale documentation [V].** `UPGRADE_PLAN.md` says Days 31 to 100 written and Week 11 next; code shows Days 31 to 107 registered and Week 12 written. README's file list omits `ext-plan`, `mastery-core`, `ext-mastery`, `speak-*`, `days-*` files; its Step 1 test expects the "Goethe B2 Path" hero.
9. **Error in `LEARNER_PROFILE.md` (my mistake in Prompt 1).** Section 8 says Days 1 to 30 are not in the repository. That is wrong: Days 1 to 30 exist in `app.js` as the legacy A1 days. This file was not changed here (Prompt 2 forbids it); it should be corrected before Prompt 3.
10. **Day 31 registration [V]** (section 3, item 8).

---

## 13. Prioritized recommendations

Recommendations only; none are applied.

**P0 (decide before any redesign)**

1. **Choose one source of truth for Days 31 to 240 and its order.** Register Week 12 only after deciding which sequence wins (legacy order vs `SYLLABUS.md`). Files: `days-meta.js`, `app.js`, `SYLLABUS.md`. *Why:* the learner reaches Day 108 in a few months and would see a different order than planned.
2. **Fix the exam-neutral wording and the Day 260 limit in documents and labels.** Files: `index.html`, `SYLLABUS.md`, `README.md`, `UPGRADE_PLAN.md`, `PHASES`. *Why:* the exam is undecided; Day 260, not 270, is the limit.
3. **Design the evidence-based readiness model (section 11) before writing exam-phase days.** *Why:* weeks 23 to 30 are currently written as exam-format practice without any scoring that could prove readiness.
4. **Correct `LEARNER_PROFILE.md` section 8 (Days 1 to 30 exist).**

**P1 (highest effect on speaking and thinking)**

5. **Extend the Speaking Lab to Days 59+:** role-plays for the Ausbildung interview, customer call, complaint, Bürgeramt, phone appointment, instructions from a supervisor. Attach `days-extras.js` parts to Days 59 to 107. Files: `speak-data.js`, `days-extras.js`.
6. **Add a "try, hint, then answer" step and recording to practice.** Store attempts and errors per day, and feed them to the mistake log. Files: `day.html`.
7. **Replace translation-style items with situation prompts in German.**
8. **Add a spiral review per week** (grammar and words from at least the three earlier weeks) on the review days and in block 1 of teaching days.

**P2 (coverage)**

9. **Case and pronoun strand** (mich/dich/ihn, mir/dir/ihm in short spoken exchanges) earlier than Days 53 to 54, and more often after.
10. **Imperative and workplace instructions strand** (listen and respond to supervisor instructions; ask clarifying questions).
11. **Listening with real-speed, multi-speaker audio** as a supplied-material step; use the 19 external resources more explicitly in a block.
12. **Relabel levels consistently** (A2, B1, B2 monotonic), add can-do gates at about Days 60, 120, 180.
13. **Decide on the nine unused files:** merge useful content (especially receipts/filing/process, interview drafts), then archive.

**P3 (housekeeping)**

14. Register Day 31 as a `file` entry or handle it explicitly.
15. Refresh README and UPGRADE_PLAN to the real state.
16. Align skill-bar targets with the amount of content or the evidence model.
17. Decide whether Today's six generic blocks and the day pages' six blocks are the same thing.

---

## Appendix A: weekly unit map (verified from `days-meta.js` titles; prerequisites read from order)

| Wk | Days | Label | New grammar | Situations and work track | Prerequisites |
|---|---|---|---|---|---|
| 1 | 31 to 37 | A2 | Präteritum (sein, haben, modals, regular, irregular), als/wenn | Life stories, time, office day, speaking and writing | Present tense, Perfekt basics from legacy Day 20 |
| 2 | 38 to 44 | A2 | Perfekt haben/sein, separable verbs | Weekend, restaurant, trips, routine, phone, email subjects | Partizip II taught in Day 38 |
| 3 | 45 to 51 | A2, A2 to B1, B1 | weil, dass, wenn, obwohl, ob, indirect questions | Opinions, conflicts, Ausbildung | Verb-final from Day 35 |
| 4 | 52 to 58 | A2 | Comparative, superlative, two-way prepositions, reflexives | Shopping, flat, numbers, invoice | Cases only from legacy Day 14 and this week |
| 5 | 59 to 65 | A2 | Adjective endings (Nominativ, Akkusativ) | Clothes, health, doctor, CV | Case table needed |
| 6 | 66 to 72 | A2 | Dativ adjective endings, Dativ without article, Futur I | Flat, landlord, polite requests, job ad | Dativ from Day 54 |
| 7 | 73 to 79 | B1 | Relative clauses (4 days) | Behörden, insurance, Anschreiben | Cases and adjective endings |
| 8 | 80 to 86 | B1 | Passive Präsens, Infinitiv mit zu, um ... zu, damit | Interview, school, office | Verb-final, werden |
| 9 | 87 to 93 | B1 | Passive Präteritum, passive with Perfekt | Belege, Ablage, Rechnungsprüfung, festivals, food | Passive Präsens |
| 10 | 94 to 100 | B1 | Konjunktiv II (requests, wishes, advice) | Customer, complaint, telephone | Chunks from Day 42 |
| 11 | 101 to 107 | B1 | während, bevor, seit, bis, Plusquamperfekt, nachdem, falls | Life stories, Betrieb, Ausbildungsvertrag | Past tenses |
| 12 | 108 to 114 | B1 | Verbs with prepositions, darauf/davon | Feelings, Buchführung 1, Soll und Haben | Written, not registered |
| 13 to 30 | 115 to 240 | planned | See `SYLLABUS.md` | See `SYLLABUS.md` | Not written as day pages |

Each written week follows the same daily template (section 9) and rhythm: 4 teaching days, 1 review and test, 1 speaking and writing day.
