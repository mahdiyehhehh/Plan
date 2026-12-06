# Curriculum redesign (Prompt 4 of 6)

Date: 2026-12-06. Learner position: Day 37, Block 2, developing A2 (not changed by this prompt). Sources read in full: `LEARNER_PROFILE.md`, `CURRICULUM_AUDIT.md`, `LEARNING_METHODOLOGY.md`, `SYLLABUS.md`, `README.md`, `UPGRADE_PLAN.md`. Implementation inspected: `app.js` (`GERMAN_DAYS`, `PHASES`), `days-meta.js`, the Week 12 file `days-108-114.js`.

Update 2026-12-06 (learner's request): the exam choice is now due by **Day 155** (Gate 3), not Day 220. Day 220 stays only as the hard latest fallback. Nothing is chosen yet.

This file is the plan of record for Days 37 to 240 and the Day 241 to 260 extension. It does not add lesson pages, features or code. Anything that needs code or new lesson files is listed in section 9.

## 0. What was verified before designing

| Check | Result | How |
|---|---|---|
| Are Days 1 to 30 in the repository? | **Yes.** They are the legacy A1 lessons in `app.js` (`GERMAN_DAYS`, entries 1 to 30, one or two short lessons per day). Examples: Day 14 Akkusativ and Dativ basics, Day 20 Perfekt basics, Day 28 nicht/kein and weil/dass, Day 29 imperative. The profile statement was wrong and is corrected in `LEARNER_PROFILE.md` (one bullet only). | The 240 legacy entries were loaded in Node and the first 30 topics listed. |
| Which days have six-block pages? | Days 31 to 107, registered without gaps in `days-meta.js` (77 days). Day 31 has its own page. | `days-meta.js` read in Node. |
| Weekly rhythm of the written weeks | 5 teaching days, 1 review-and-test day, 1 speaking-and-writing day (Week 1: Days 31 to 35, 36, 37). | Day titles of Weeks 1 to 11. |
| Week 12 (Days 108 to 114) | Written in `days-108-114.js`, **not registered**. | Audit §1, confirmed by `days-meta.js` stopping at 107. |
| Days 108 to 240 | Only legacy one-line lessons exist in `app.js`. Legacy Days 108 to 150 (CV, Anschreiben, interview, Behördenbrief, feedback, B1 exam tasks) largely repeat live Days 63 to 81. | Legacy topic list compared with `days-meta.js`. |
| nicht / kein on the live pages | Not found by keyword in `days-*.js`; legacy Day 28 teaches it. Treated as "observe, then teach only if it recurs" (section 3, strand W). | Keyword search. |
| Not verified | How the site behaves in a browser; the learner's saved progress (not read and not touched). | |

Time available: Days 37 to 240 inclusive are 204 days, about 612 hours at six 30-minute blocks per day. Day 260 adds up to 20 days only if evidence requires it.

---

## 1. The most important changes and why

Tags: **Retain**, **Reorder**, **Strengthen**, **Reduce**, **Replace**, **Add**, **Integrate**.

| # | Decision | Tag | Why (source) |
|---|---|---|---|
| 1 | Days 38 to 107 keep their written lesson pages and weekly rhythm. The topic order is not reshuffled. | Retain | The pages are written, load without errors and the grammar order is sound (Audit §2, §6). Week 3 (weil, dass) lands on what the learner already attempts (Audit §6 item 2). Reshuffling would break registered files for little gain. |
| 2 | Cases and pronouns, instructions, connectors and real-German listening become **strands** that run beside the day pages from Day 38, instead of one short table at Day 53 to 54. | Add, Reorder | Cases come late and short (Audit §5, §6 item 4). Instructions are nearly absent (Audit §5). The learner's evidence log involves word order and case (profile §5). |
| 3 | The day pages are used through the **six method functions** (retrieve, listen and respond, focus on form, speak, read, write). Nothing on the pages is removed. | Strengthen | Audit §9: two competing six-block systems; no block for natural listening; speaking is repetition. Mapping is in section 2.2. |
| 4 | New-structure days are limited to about 3 of 7 per week from Day 108. The other days are "use days": the learner reuses earlier structures in new situations. | Reduce | Audit §6 item 1: about 4 of 7 days introduced a new structure, which risks exposure without mastery. |
| 5 | Legacy Days 108 to 240 (one-line lessons) stop being the plan of record. Their useful topics are merged in. | Replace, Integrate | They repeat live content and conflict with the syllabus (Audit §12 item 1, §3 item 6). |
| 6 | The Week 12 draft is kept as Days 108 to 114. Unused part files are **kept** and used as source material (invoice and process drafts for Days 129 to 131, interview drafts for Days 152 to 153). | Retain, Integrate | Audit §12 item 5: they are not duplicates; they cover content missing from the live days. |
| 7 | Weeks 23 to 30 (Goethe-specific exam weeks) become exam-neutral: four skill-integration weeks, then diagnose, target and re-check loops. Exam-format work is a conditional block after the learner chooses. | Replace | Exam undecided (profile §1); "transferable B2 ability first"; Audit §12 item 3. |
| 8 | Day 240 is a **readiness decision day**, not an exam day. Days 241 to 260 are a targeted extension if the evidence says so. | Replace | Profile §3; Audit §6 item 6 (`SYLLABUS.md` had Day 240 = Prüfungstag; `PHASES` ran to Day 270). |
| 9 | A baseline recording, a weekly unprepared performance and **gates** at Days 78 to 79, 120 to 121, 155 to 156 and 183 to 184 measure actual ability. | Add | Audit §11: the site tracks completion, XP and recognition, not ability. |
| 10 | Spiral review: review days mix earlier weeks; Block 1 retrieves by meaning. | Strengthen | Audit §3 item 4: review days mostly test their own week. |
| 11 | The professional track continues weekly: instructions and clarifying questions from the start, then Buchführung language, invoicing, Mahnwesen, Bilanz and GuV words, Steuern language, meetings and Protokoll, contract, interview. Language first; no accounting course. | Strengthen | Audit §10; profile §1 (highest priority at first). |
| 12 | A university thread appears on speaking-and-writing days. | Add | Profile §1 (university student); user request. |
| 13 | English-to-German translation items on existing pages are done as **situation prompts in German** (see section 9 for the page-level fix later). | Strengthen | Audit §3 item 3. |
| 14 | The exam choice is due by Day 155 (Gate 3), so exam-format work can start early. Day 220 is only the hard latest day. | Replace | Learner's request 2026-12-06: booking can need notice and format practice works better with time. |

---

## 2. How the curriculum works

### 2.1 Phases (gated by evidence, with indicative windows)

| Phase | Days | Aim | Gate at the end |
|---|---|---|---|
| A. Secure A2, reach A2+ | 37 to 79 | Fluent short answers, past tenses, weil/dass/deshalb, cases and pronouns in conversation, daily-life and office basics | Gate 1: Days 78 to 79 |
| B. Build and consolidate B1 | 80 to 121 | Interview, passive, zu-clauses, Konjunktiv II, time connectors, verbs with prepositions, first Buchführung language | Gate 2: Days 120 to 121 (B1 checkpoint, as in the old syllabus) |
| C. Build B2 | 122 to 184 | B2 connectors, nominal style, participles, Konjunktiv II past, indirect speech, Genitiv, argumentation, professional B2 | Gate 3: Days 155 to 156; Gate 4: Days 183 to 184 |
| D. Integrate B2 by skill | 185 to 212 | Reading, listening, writing and speaking at B2, exam-neutral, with evidence sets | Evidence sets on Days 190, 197, 204, 211 |
| E. Evidence loops and decision | 213 to 240 | Diagnose, target, re-check; decision on Day 240 | Decision Day 240 |
| Extension (only if evidence says so) | 241 to 260 | Targeted cycles on the weak skill | Final decision no later than Day 260 |

The window dates are planning targets. A gate decides whether to move on, not the calendar. Day 73 onward is labelled B1 in the pages, but those days are first exposure; Gate 2 checks them.

### 2.2 Six daily blocks (fixed: six 30-minute blocks every day)

The six method functions (from `LEARNING_METHODOLOGY.md` §8) and the existing day-page blocks map one to one. Nothing on a page is dropped.

| Method block | Function | Existing day-page content used (Days 31 to 107) | Days 108 onward (pages to be written) |
|---|---|---|---|
| 1 | Retrieve and activate: due items first (about 10 to 15 min, by meaning, spoken and typed), then the day's words, then a 3-minute German day monologue | Page block 1 (20 new words, add to deck, type-it) | About 20 new words or chunks plus spiral retrieval |
| 2 | Listen and respond: gist, detail, respond aloud, harvest 5 chunks | Page block 4 (dialogue) plus a real-German item from the strand L schedule | Dialogue plus real German, rising share |
| 3 | Focus on form through communication: noticing, one rule sentence, guided practice, then a mini-task that needs the form | Page blocks 2 and 3 (rule and practice), done attempt first, with the rule held to about 10 minutes | Rule, guided practice, mini-task |
| 4 | Spontaneous speaking: the correction loop (situation, attempt, hint ladder, 2 to 3 corrections, reproduction), fluency, repair and upgrade passes | The "say it aloud" half of page block 6 as warm-up, plus the day's speaking outcome in section 3, plus Speaking Lab frames and role-plays (Days 37 to 58) | The day's speaking outcome; scenes to be added (section 9) |
| 5 | Read and use: read, harvest 5 chunks, retell aloud without the text | Page block 5 | Text on the day's thread |
| 6 | Write and consolidate: write on the thread, reproduce corrected items without copying, update the error log, set tomorrow's revisit items | The "write" half of page block 6 | Same |

The order of blocks 2 to 4 differs from the page order (the page puts rule, practice, dialogue, reading, say-and-write after the words). The learner may do the page blocks in the method order. Whether the interface lets blocks be ticked in any order was not tested in a browser and should be checked.

**Day types**

- **T (teaching):** the full loop above.
- **R (review and check):** Block 1 grows; the day mixes about 40% current week, 30% previous week and 30% earlier weeks. On the days marked "unseen check" in section 6, blocks 2 and 5 hold an unseen listening and an unseen reading task.
- **S (speaking and writing):** Blocks 4 and 6 grow. One recorded unprepared performance (rung R3 or R4, `LEARNING_METHODOLOGY.md` §2.1) is checked against a short rubric.
- **Gate:** see section 6.
- **Flex:** a flexible use day. The default is in the table; the learner or a gate result may swap it for targeted work on the weakest skill without moving any other day.

### 2.3 Strands (run beside the day pages)

Each strand has a small, concrete job. They use short slots (about 10 minutes) inside Blocks 1, 2 and 4 and do not add time.

| Strand | Purpose | Schedule | Spoken outcome |
|---|---|---|---|
| **C: Cases and pronouns in conversation** | Audit §5; profile §5 | C-A Days 38 to 52: possessives and Akkusativ objects (anrufen, besuchen, kennen, brauchen), mich/dich/ihn/sie/es | Say who you call, visit and know using correct endings and pronouns, 6 sentences |
| | | C-B Days 53 to 72: Dativ with gefallen, helfen, gehören, schmecken, antworten; mir/dir/ihm/ihr; position of nicht and pronouns | "Das gefällt mir nicht." and 5 similar exchanges without a frame |
| | | C-C Days 73 to 107: two objects (geben, zeigen, schicken); Akkusativ before Dativ with pronouns | "Ich schicke ihm die Rechnung." and "Ich schicke sie ihm." |
| | | C-D Days 108 to 184: formal use (Ihnen, Ihre), Genitiv receptive then productive | Formal sentences in emails and meetings |
| **W: Word order and connectors** | Profile §5 (verb position, weil/dass/deshalb) | W-A Days 38 to 52: 2-minute daily contrast of weil (verb at the end) and deshalb (verb second) | Answer "Warum?" in 3 ways without a frame |
| | | W-B Days 53 to 107: connectors inside spoken opinions; nicht/kein observed through production, taught only if it recurs (legacy Day 28 exists) | Opinion with reason and example, no stops at verbs |
| | | W-C Days 122 to 163: B2 connectors (trotzdem, dennoch, zwar ... aber, indem, sodass) | Contrast and consequence in a 2-minute talk |
| **I: Instructions and clarifying** | Audit §5 (imperative and supervisor instructions nearly absent) | I-A Days 42 to 58: Sie-imperative chunks, listen and do | Do what a colleague says; repeat it back |
| | | I-B Days 59 to 107: 3-step instructions; "Meinen Sie ...?", "Soll ich ... oder ...?" | Ask the right clarifying question when a detail is missing |
| | | I-C Days 108 to 184: priorities, deadlines, conditional instructions | Confirm understanding and raise a problem |
| | | I-D Days 185 to 240: maintained through listening tasks | |
| **L: Real-German listening** | Audit §3 item 7 | L1 Days 38 to 77: one real-German item (slow, short) per week on the S day; L2 Days 78 to 120: two per week; L3 Days 121 to 184: three per week, mostly real; L4 Days 185 to 240: mostly real | Respond to what you heard, harvest 5 chunks |
| **P: Professional and accounting** | Profile §1; Audit §10 | Weekly; see section 5 | See section 5 |
| **U: University and everyday** | User request | One task on every S day | See S rows |

L uses the project's real-German links (`ext-resources.js`, Audit §1) and any real German the learner chooses. Unseen checks need tasks the learner has not seen. The site's own 28 listening and 28 reading items count as seen once used, so unseen material comes from real German sources, official sample papers once the exam is chosen, or a tutor (Audit §11).

### 2.4 Cumulative review and retrieval points

- **Daily:** due items first in Block 1, using the existing spacing of 1, 2, 4, 8, 16 and 30 days (Audit §2). Corrected errors use the same rhythm (`LEARNING_METHODOLOGY.md` §4.5).
- **R days:** 40% current week, 30% previous week, 30% weeks 2 to 6 back. Words from earlier weeks also appear in meaning-cued form, not as a re-test of the same list.
- **Deliberate recycling:** a word returns in a new collocation, sentence type or register, and the page says so (Audit §6 item 7).
- **S days:** the speaking task must use at least one structure from two or more weeks back.
- **Error log:** promotion rules from `LEARNING_METHODOLOGY.md` §4.4. A single mistake is an observation only.

### 2.5 Core, optional enrichment and exam-specific

| Layer | What it is | Examples |
|---|---|---|
| **Core** | Everything in the day tables marked T, R, S, Gate, Flex; the strands; the daily six blocks | All rows in section 3 |
| **Optional enrichment** | Extra practice that never replaces core | Legacy lessons in `app.js` for the same topic; Top-Thema and Nachrichtenleicht reading; Easy German listening; legacy idioms (legacy Day 229); the C1 outlook (legacy Day 240) |
| **Exam-specific** | Only after the learner chooses | Days 220 to 224 (format practice); official sample papers; booking and registration; exam timing and scoring maps |

No exam is assumed. The learner chooses by Day 155 (Gate 3, section 6) after comparing the official documents of the candidates (ÖSD is likely; telc, Goethe or another accepted exam are possible). Days 220 to 224 then use the chosen format. If no choice has been made by Day 220, Day 220 is the hard latest day.

---

## 3. Day-by-day curriculum, Days 37 to 240

Every row says what the learner can do at the end of the day. "Page" means an existing registered lesson page (Days 31 to 107). "Draft" means written but not registered. "New" means a day page still to be written. The Block 4 speaking outcome is the "You can ..." column unless a row says otherwise. Column "Strands and review" lists strand slots and spiral points.

### Week 1 (Days 31 to 37), current week: Präteritum, als/wenn, office day. Level A2.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 37 | S (current) | Page: speaking and writing, family and work | Answer 3 unprepared questions about family and work in 1 minute (R3); write a short work message | Record the baseline performance today or on Day 44; spiral: Days 31 to 36 words; U: say why you study |

### Week 2 (Days 38 to 44): Perfekt, separable verbs, phone. Level A2.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 38 | T | Page: Perfekt with haben, weekend and invitations | Tell in 5 sentences what you did at the weekend; accept or decline an invitation with a reason | C-A start; W-A start; L1 |
| 39 | T | Page: Perfekt with irregular verbs, restaurant visit | Order food and describe a past restaurant visit in 4 sentences without a frame | Sp: Day 38 participles |
| 40 | T | Page: Perfekt with sein, trips and movement | Describe a trip (where, how, when) in 60 seconds; choose haben or sein correctly | Sp: Days 38 to 39 |
| 41 | T | Page: separable verbs, daily routine | Describe your day, also in Perfekt (aufgestanden, angerufen) | C-A: "Ich rufe meinen Mann an." |
| 42 | T | Page: phone, voicemail, email subjects | Leave a 20-second voicemail; write a clear subject line; do what a Sie-instruction says ("Rufen Sie bitte zurück.") | I-A start; P |
| 43 | R | Page: week 2 review and test | Pass your own week check and answer 5 questions from Week 1 in meaning-cued form | Sp: Week 1 words and Präteritum |
| 44 | S | Page: speaking and writing, invitations and phone calls | Run a 2-minute phone role-play (invite, change, decline); write an invitation and a reply | Baseline if not recorded on Day 37; U: email to a lecturer asking for an appointment; L1 |

### Week 3 (Days 45 to 51): Nebensätze. Level A2 to B1.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 45 | T | Page: weil and dass | Give a reason and state an opinion with the verb at the end in 3 unprepared answers | W-A: contrast weil with deshalb in the same pair of sentences |
| 46 | T | Page: wenn, conditions, habits, promises | Make 3 promises and 3 conditions ("Wenn ich Zeit habe, ...") | Sp: Day 35 als/wenn |
| 47 | T | Page: obwohl and giving your opinion | Give an opinion with a contrast and answer a challenge politely | C-A; Sp: Day 45 |
| 48 | T | Page: Ausbildung in Germany, jobs and the way to them | Explain the route to an Ausbildung in 4 sentences; understand a short job description | P; I-A |
| 49 | T | Page: mixed Nebensätze, ob, indirect questions | Ask a polite indirect question ("Können Sie mir sagen, ob ...?") and answer why/because in 3 ways | W-A end: log any weil/dass/deshalb slips as observations |
| 50 | R | Page: week 3 review and test | Mixed check: Weeks 1 to 3; correct 3 own sentences from the error log | Sp: Weeks 1 to 2 (30%) |
| 51 | S | Page: speaking and writing, opinions, conflicts, Ausbildung | Give a 2-minute unprepared opinion with reason and example; disagree politely in a role-play; write a short opinion text | U: a conflict in a study group; L1 |

### Week 4 (Days 52 to 58): comparatives, two-way prepositions, reflexives. Level A2.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 52 | T | Page: comparatives and superlatives, shopping and prices | Compare two products and recommend one in 5 sentences | C-B start |
| 53 | T | Page: two-way prepositions, wo and wohin, the flat | Describe a room and say where things are and where you put them; choose Akkusativ or Dativ | C-B: Akkusativ vs Dativ contrast |
| 54 | T | Page: reflexive verbs, daily life and feelings | Talk about your day and feelings with reflexive verbs (ich freue mich); tell mir from mich | C-B: mir/mich |
| 55 | T | Page: numbers, prices, reading an invoice | Read an invoice aloud (number, date, amount) and ask about a wrong amount | P; I-A |
| 56 | T | Page: the flat, ads, rent, a viewing | Understand a flat advertisement; ask 4 questions at a viewing | Sp: Day 53 |
| 57 | R | Page: week 4 review and test | **Unseen check 1:** one unseen listening and one unseen reading task, scored | Sp: Weeks 1 to 3 (30%) |
| 58 | S | Page: speaking and writing, shopping, the flat, invoices | Role-play in a shop and with a landlord; write a message about an invoice error | U: ask about a student-housing room; L1 |

### Week 5 (Days 59 to 65): adjective endings, health, CV. Level A2.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 59 | T | Page: adjective endings after der, die, das, clothes | Describe 3 clothing items with correct endings, spoken | C-B; Speaking Lab parts for Days 59 and later still to be built |
| 60 | T | Page: adjective endings after ein, eine, kein, colours and shopping | Hold a shop dialogue with description and preference | Sp: Day 52 comparatives |
| 61 | T | Page: health, body, illness, adjectives without an article | Describe symptoms and feelings | I-B start |
| 62 | T | Page: at the doctor | Make a doctor's appointment by phone and describe symptoms; understand advice (imperative, sollen) | Doctor role-play (new scene, section 9) |
| 63 | T | Page: the CV | Talk through your CV in 90 seconds and write 6 CV lines | P |
| 64 | R | Page: week 5 review and test | Mixed check: Weeks 3 to 5 | Sp: Weeks 2 to 3 (30%) |
| 65 | S | Page: speaking and writing, health, shopping, CV | Doctor role-play (R4); write an email asking for an appointment | U: email to a lecturer's office hour; L1 |

### Week 6 (Days 66 to 72): Dativ endings, Futur, polite requests, job ad. Level A2.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 66 | T | Page: adjective endings in the Dativ, house and neighbours | Describe a house and neighbours with Dativ endings | C-B |
| 67 | T | Page: Dativ without an article, the landlord | Report a flat problem to a landlord | C-B: mir/dir/ihm |
| 68 | T | Page: Futur I, plans, promises, predictions | Talk about plans and predict something in 4 sentences, unprepared (R3) | Sp: Day 46 wenn |
| 69 | T | Page: polite requests and complaints | Complain politely about noise and ask for a change | I-B |
| 70 | T | Page: understanding a job advertisement | Name tasks and requirements of a job advertisement in your own words | P |
| 71 | R | Page: week 6 review and test | Mixed check: Weeks 4 to 6 | Sp: Weeks 3 to 4 (30%) |
| 72 | S | Page: speaking and writing, plans, the flat, the job ad | Neighbour role-play (R4); write a short message about a plan | U: plan a study group (time, place, task); L1 |

### Week 7 (Days 73 to 79): relative clauses, Behörden, Anschreiben. Level B1. Gate 1.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 73 | T | Page: relative clauses, Nominativ | Describe a person or thing ("Das ist der Kollege, der ...") in 4 sentences | C-C start |
| 74 | T | Page: relative clauses, Akkusativ, documents | Explain which documents you need ("die Rechnung, die ich brauche") | C-C: pronouns |
| 75 | T | Page: relative clauses with Dativ and prepositions, Anmeldung | Say what you need at the Bürgeramt and answer 3 questions | Bürgeramt role-play (new scene); L2 start |
| 76 | T | Page: relative clauses with was and wo, health insurance | Explain in simple German what health insurance covers for you | P |
| 77 | T | Page: the Anschreiben | Write a short Anschreiben paragraph with a reason | P |
| 78 | R / Gate 1 | Page: week 7 review and test | **Gate 1, part 1:** unseen listening and reading, plus one written task | See section 6 |
| 79 | S / Gate 1 | Page: speaking and writing, the Amt, insurance, application | **Gate 1, part 2:** unprepared 2-minute talk and a 3-minute exchange with follow-ups; write a message to an office | U: a question to the university administration; decision on the next 3 weeks |

### Week 8 (Days 80 to 86): interview, passive, zu-clauses. Level B1.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 80 | T | Page: the job interview, what they ask and how you answer | Answer 4 typical interview questions with a reason each; understand a slow interviewer | P; L2 |
| 81 | T | Page: answering with reasons and examples | Give a 2-minute answer on strengths and goals with a reason and an example | W-B |
| 82 | T | Page: the passive, Präsens, the office | Describe 4 office processes ("Die Rechnung wird geprüft.") | P |
| 83 | T | Page: Infinitiv mit zu, school and children | Talk about plans and obligations with zu-clauses | Sp: Day 68 |
| 84 | T | Page: um ... zu and damit, the Elternabend | Explain the purpose of 4 actions | C-C |
| 85 | R | Page: week 8 review and test | Mixed check: Weeks 5 to 8 | Sp: Weeks 5 to 6 (30%) |
| 86 | S | Page: speaking and writing, interview, school, office | Mock interview, R4, with 2 follow-ups each; write a message to a school or the examinations office | U: a question to the examinations office; L2 |

### Week 9 (Days 87 to 93): passive in the past, filing, festival. Level B1.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 87 | T | Page: Belege und Ablage, passive Präteritum | Explain what was done with documents; do a 3-step filing instruction | P; I-B |
| 88 | T | Page: Rechnungsprüfung, passive Präteritum | Report an invoice error to a colleague step by step | P |
| 89 | T | Page: festivals and traditions, Oma's birthday | Describe a family celebration in 5 sentences | Sp: Days 38 to 41 |
| 90 | T | Page: food, baking and cooking | Give a short recipe orally, with imperatives | I-B: imperatives |
| 91 | T | Page: telling about a festival, Perfekt and passive | Tell a 90-second story with background | Sp: Day 41 |
| 92 | R | Page: week 9 review and test | Mixed check: Weeks 6 to 9 | Sp: Weeks 6 to 7 (30%) |
| 93 | S | Page: speaking and writing, office, festival, food | Role-play at the office and at a family event; write a thank-you message | U: a university event, understand the programme; L2 |

### Week 10 (Days 94 to 100): Konjunktiv II. Level B1.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 94 | T | Page: polite requests (könnte, würde, dürfte) | Make 5 polite requests to a colleague, customer and landlord | I-B |
| 95 | T | Page: wishes (ich hätte gern, wäre froh, wenn) | Express 4 wishes and 2 hypotheticals | |
| 96 | T | Page: advice (du solltest, an deiner Stelle würde ich) | Give advice to a friend and a colleague | |
| 97 | T | Page: a customer conversation | Advise a customer, recommend and offer in a 2-minute role-play | P |
| 98 | T | Page: a complaint and the telephone | Handle and make a complaint by phone, polite and clear | P |
| 99 | R | Page: week 10 review and test | **Unseen check 3:** unseen listening and reading, scored; mixed Weeks 7 to 10 | Sp: Weeks 7 to 8 (30%) |
| 100 | S | Page: Day 100, requests, wishes, advice, complaints | Unprepared 3-minute exchange with follow-ups (R4) | U: feedback to a lecturer about a course; L2 |

### Week 11 (Days 101 to 107): time connectors, Plusquamperfekt, Ausbildungsvertrag. Level B1.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 101 | T | Page: während and bevor | Describe what happens at the same time and in what order | |
| 102 | T | Page: seit, seitdem, bis | Say how long and since when, also for your CV | |
| 103 | T | Page: Plusquamperfekt | Tell what had already happened before a story | Sp: Perfekt, Präteritum |
| 104 | T | Page: nachdem | Use nachdem with the correct tenses in a short story | |
| 105 | T | Page: falls, the Ausbildungsvertrag | Understand key clauses of an Ausbildungsvertrag and state conditions with falls | P |
| 106 | R | Page: week 11 review and test | Mixed check: Weeks 8 to 11 | Sp: Weeks 8 to 9 (30%) |
| 107 | S | Page: Day 107, life stories, the Betrieb, the contract | Tell your life story in 3 minutes, unprepared on a given outline (R3) | U: why you study and what you want to do next; L2 |

### Week 12 (Days 108 to 114): verbs with prepositions, Buchführung 1. Level B1. Draft written, not registered.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 108 | T | Draft: verbs with prepositions I (warten auf, sich freuen auf, denken an) | Talk about feelings and plans using 6 verbs with the correct case | C-D |
| 109 | T | Draft: verbs with prepositions II, question words (Worauf? Woran?) | Ask and answer 5 questions with Worauf, Woran | |
| 110 | T | Draft: darauf, davon, dafür | Replace noun phrases with da-compounds in a two-turn dialogue | |
| 111 | T | Draft: Buchführung 1, Konto, Beleg, Buchung | Explain in 3 sentences what a Beleg and a Buchung are; understand "Haben Sie den Beleg gebucht?" | P |
| 112 | T | Draft: Soll und Haben, Buchungssatz | Read the day page's Buchungssatz aloud and explain it in your own words | P |
| 113 | R | Review week 12 | **Unseen check 4:** unseen listening and reading; mixed Weeks 9 to 12 | Sp: Weeks 9 to 10 (30%) |
| 114 | S | Speaking and writing: feelings, relationships, a missing Beleg | Talk 2 minutes about a relationship or a feeling, unprepared; write a work note about a missing Beleg | U: talk to a flatmate about a problem; L2 |

### Week 13 (Days 115 to 121): B1 consolidation and Gate 2. Level B1.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 115 | T | New: use day, word order across sentence types | Answer 5 unexpected questions with correct verb position in main and subordinate clauses | W-B |
| 116 | Flex | New: use day, cases and pronouns in conversation | Hold a 3-minute exchange that needs Akkusativ and Dativ pronouns | C-C to C-D |
| 117 | Flex | New: use day, past tenses in a story | Tell a 90-second story using Perfekt, Präteritum and Plusquamperfekt | Sp: Days 31 to 41, 101 to 104 |
| 118 | T | New: use day, connectors and opinions | Give a 2-minute opinion with weil, obwohl, damit, falls | W-B |
| 119 | T | New: a message to your boss | Write a formal email about a delay and a mistake; ask for clarification | P; I-C |
| 120 | R / Gate 2 | B1 checkpoint part 1 | **Gate 2, part 1:** unseen listening, reading and writing tasks at B1 | See section 6 |
| 121 | S / Gate 2 | B1 checkpoint part 2 | **Gate 2, part 2:** unprepared 2-minute talk, 4-minute exchange with follow-ups; plan for the next 3 weeks from the result | U: a conversation with a stranger at the university; L3 start |

### Week 14 (Days 122 to 128): B2 connectors, Buchführung 2. Level B1 to B2.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 122 | T | New: contrast, trotzdem, dennoch, allerdings | Contrast two ideas in 4 sentences and in a short talk | W-C |
| 123 | T | New: consequence, deshalb, daher, folglich, darum | Explain a cause and its consequence in speech | W-C; Sp: W-A deshalb |
| 124 | T | New: zwar ... aber, sowohl ... als auch, weder ... noch | Give a nuanced opinion with a concession | W-C |
| 125 | T | New: Buchführung 2, Netto, Brutto, Umsatzsteuer (language) | State net and gross amounts; pick out the labelled amounts on an invoice | P |
| 126 | T | New: Skonto, Rabatt, Zahlungsbedingungen (language) | Understand a payment condition and ask one clarifying question | P; I-C |
| 127 | R | Review week 14 | Mixed check: Weeks 11 to 14 | Sp: Weeks 11 to 12 (30%) |
| 128 | S | Speaking and writing: media, digital life, a payment query | Discuss media for 3 minutes; role-play a clarifying phone call; write a payment query email | U: discuss digital tools for study; L3 |

### Week 15 (Days 129 to 135): passive extensions, invoicing and reminders. Level B2 start.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 129 | T | New (source: unused draft `days-89-91.js`): passive with modal verbs | Describe office rules ("muss geprüft werden") | P |
| 130 | T | New (draft source): passive Perfekt | Report what has been done ("ist geprüft worden") | Sp: Days 82, 87 |
| 131 | T | New (draft source): Zustandspassiv vs Vorgangspassiv, describing a process | Explain an invoice-processing process and the state of a document | P |
| 132 | T | New: Rechnungsstellung, details of an invoice | Explain an invoice to a colleague (Rechnungsnummer, Betrag, Zahlungsziel) | P |
| 133 | T | New: Mahnwesen and payment methods | Write a polite payment reminder; name payment methods | P |
| 134 | R | Review week 15 | Mixed check: Weeks 12 to 15 | Sp: Weeks 12 to 13 (30%) |
| 135 | S | Speaking and writing: health and sport, a reminder call | Discuss sport and health 3 minutes; role-play a customer reminder call; write a reminder email | U: talk about a sports course at the university; L3 |

### Week 16 (Days 136 to 142): Nominalisierung, Bilanz and GuV words. Level B2.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 136 | T | New: Nominalisierung I (die Entscheidung, die Prüfung) | Rewrite 6 verbal sentences in nominal style | |
| 137 | T | New: Nominalstil II, wegen, aufgrund, trotz with Genitiv | Use them in a formal email paragraph | C-D |
| 138 | T | New: reading nominal style | Understand a B2 text and give its main point in German | |
| 139 | T | New: Bilanz, basic words (Aktiva, Passiva, Vermögen, Schulden) | Explain in simple German what a Bilanz shows | P |
| 140 | T | New: GuV, basic words (Erträge, Aufwendungen, Gewinn, Verlust) | Explain in simple German what a GuV shows | P |
| 141 | R | Review week 16 | **Unseen check 5:** unseen listening and reading at B1 to B2; mixed Weeks 13 to 16 | Sp: Weeks 13 to 14 (30%) |
| 142 | S | Speaking and writing: education and study | Discuss studying vs working for 3 minutes; write a summary of a short text | U: describe your university course and plans | 

### Week 17 (Days 143 to 149): participles, Steuern language. Level B2.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 143 | T | New: Partizip I and II as adjectives | Use 6 (der laufende Vertrag, die geprüfte Rechnung) in sentences | |
| 144 | T | New: extended participial attributes (receptive) | Understand "die vom Kunden bezahlte Rechnung" in a text | |
| 145 | T | New: environment and climate | Give and justify an opinion with a concession | W-C |
| 146 | T | New: Steuern language I (Steuererklärung, Finanzamt, Frist, Bescheid) | Understand a short letter from the Finanzamt in outline and name the deadline | P |
| 147 | T | New: Steuern language II, asking about deadlines | Ask politely about a deadline in a phone role-play | P; I-C |
| 148 | R | Review week 17 | Mixed check: Weeks 14 to 17 | Sp: Weeks 14 to 15 (30%) |
| 149 | S | Speaking and writing: environment, a letter to the Finanzamt | Debate an environment topic 3 minutes; write an email asking for more time | U: sustainability at the university; L3 |

### Week 18 (Days 150 to 156): Konjunktiv II past, interview B2. Level B2. Gate 3.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 150 | T | New: Konjunktiv II Vergangenheit I (hätte, wäre plus Partizip) | Express regrets ("Ich hätte früher anfangen sollen.") | Exam choice: start comparing the official documents (ÖSD, telc, Goethe, others) with your husband or a tutor |
| 151 | T | New: unreal conditions in the past | Talk about an alternative past in 4 sentences | |
| 152 | T | New (source: interview drafts in the unused files): interview B2 I, motivation | Give a 2-minute answer to "Warum möchten Sie diese Ausbildung?" | P |
| 153 | T | New: interview B2 II, strengths, weaknesses, "in five years" | Answer follow-up questions diplomatically | P |
| 154 | T | New: interview III, your questions and salary talk | Ask 3 questions to an employer; understand a fast interviewer | P; I-C |
| 155 | R / Gate 3 | Gate 3 part 1 | **Gate 3, part 1:** unseen listening, reading and writing at B1 to B2 | See section 6. **Exam choice due today: the learner decides (needs approval)** |
| 156 | S / Gate 3 | Gate 3 part 2 | **Gate 3, part 2:** recorded mock interview and a 3-minute talk on future plans | U: a talk with a university adviser; L3 |

### Week 19 (Days 157 to 163): indem, sodass, meetings. Level B2.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 157 | T | New: indem, sodass | Explain how you do something and what results | W-C |
| 158 | T | New: es sei denn, sofern, vorausgesetzt | State conditions in an agreement | W-C |
| 159 | T | New: je ... desto, entweder ... oder, nicht nur ... sondern auch | Use 3 two-part connectors in speech | W-C |
| 160 | T | New: a team meeting | Give an opinion, interrupt politely and ask for clarification in a meeting role-play | P; I-C |
| 161 | T | New: the Protokoll | Write a short Protokoll ("Es wurde beschlossen, dass ...") | P |
| 162 | R | Review week 19 | Mixed check: Weeks 16 to 19 | Sp: Weeks 16 to 17 (30%) |
| 163 | S | Speaking and writing: society, integration, a meeting | Discuss integration 3 minutes; role-play a meeting; write the Protokoll | U: a student group meeting; L3 |

### Week 20 (Days 164 to 170): Konjunktiv I, reports. Level B2.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 164 | T | New: indirect speech I, Konjunktiv I (er sei, sie habe), receptive | Recognise it in news text and report the content | |
| 165 | T | New: indirect speech II, reporting what was said | Report what a colleague said in speech and writing | |
| 166 | T | New: understanding the news (real German) | Summarise a news item in 5 sentences | L3 |
| 167 | T | New: writing a Bericht | Write a short Bericht at work (what happened, what was done) | P |
| 168 | T | New: summarising | Summarise a text or recording in 5 sentences | |
| 169 | R | Review week 20 | **Unseen check 6:** unseen listening and reading at B2; mixed Weeks 17 to 20 | Sp: Weeks 17 to 18 (30%) |
| 170 | S | Speaking and writing: news, a report | Discuss a news item 3 minutes; write a Bericht | U: report on a lecture | 

### Week 21 (Days 171 to 177): Genitiv, Funktionsverbgefüge, Arbeitsvertrag. Level B2.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 171 | T | New: Genitiv in use | Use Genitiv in 6 work sentences (des Vertrags) | C-D |
| 172 | T | New: Funktionsverbgefüge I (Rücksprache halten, Stellung nehmen, zur Verfügung stellen) | Use 6 in work sentences | |
| 173 | T | New: Funktionsverbgefüge II and word formation (-ung, -keit, compound nouns) | Guess meanings of unknown compounds and form 5 nouns | |
| 174 | T | New: Arbeitsvertrag language (Probezeit, Kündigungsfrist, Urlaub) | Understand key clauses in outline and ask about one | P |
| 175 | T | New: Kündigung and your rights, home office | Ask about your rights formally; discuss home office | P; I-C |
| 176 | R | Review week 21 | Mixed check: Weeks 18 to 21 | Sp: Weeks 18 to 19 (30%) |
| 177 | S | Speaking and writing: working life | Discuss working life 3 minutes; write a formal question about a contract | U: part-time work for students; L3 |

### Week 22 (Days 178 to 184): argumentation. Level B2. Gate 4.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 178 | T | New: pro and contra, structure (position, argument, example, conclusion) | Give a structured 3-minute talk | |
| 179 | T | New: writing a forum post | Write an opinion post with 3 connectors | W-C |
| 180 | T | New: the formal message (request, inquiry, complaint) | Write one at B2 register | P |
| 181 | T | New: counter-arguments, concession, being interrupted | Handle a challenge and reply with a concession | W-C |
| 182 | Flex | New: describing a graph or statistic | Describe a chart in speech and writing | |
| 183 | R / Gate 4 | Gate 4 part 1 | **Gate 4, part 1:** unseen listening, reading and writing at B2 | See section 6 |
| 184 | S / Gate 4 | Gate 4 part 2 | **Gate 4, part 2:** unprepared 3-minute discussion; decide the emphasis of Weeks 23 to 26 from the result | U: a seminar discussion; L3 |

### Week 23 (Days 185 to 191): reading at B2. Exam-neutral.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 185 | T | Skimming and scanning | Give the main point of 3 texts in German in 1 minute each | L4 |
| 186 | T | Detailed reading, inference | Decide which statements a text supports and why | |
| 187 | T | Stance and opinions | Say who thinks what and how you can tell | |
| 188 | T | Business and economics texts | Handle unknown words through context and word formation | P |
| 189 | T | Reading for language: gap tasks | Choose words by grammar and meaning | Optional exam-specific |
| 190 | R | **Reading evidence set 1** | Timed unseen reading set, scored | Sp: Weeks 20 to 21 |
| 191 | S | Speaking and writing: from reading | Retell a read text in 2 minutes; write a reply to it | U: an academic text |

### Week 24 (Days 192 to 198): listening at B2.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 192 | T | Strategies: gist, detail, selective, notes | Take notes while listening and report them aloud | L4 |
| 193 | T | Everyday conversations at natural speed | Follow two speakers and answer | |
| 194 | T | Talks, lectures, radio | Summarise a talk from notes | |
| 195 | T | Discussions: opinions of speakers | Say who argued what | |
| 196 | T | Phone and office listening | Take a message and act on instructions | P; I-D |
| 197 | R | **Listening evidence set 1** | Timed unseen listening set, scored | Sp: Weeks 21 to 22 |
| 198 | S | Speaking and writing: from listening | Reply orally to what you heard; summarise a talk in writing | U: a lecture |

### Week 25 (Days 199 to 205): writing at B2.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 199 | T | Formal letter and email | Write a formal text with correct structure and register | P |
| 200 | T | Opinion text | Argue a position with concession and example | W-C |
| 201 | T | Summary and report | Write an accurate summary | |
| 202 | T | Revision from a rubric | Improve your own text in a second draft | |
| 203 | T | Writing against a time limit | Plan, write and check a text in the time limit you set | |
| 204 | R | **Writing evidence set 1** | 2 unseen prompts, rubric scoring, outside reader | Sp: Weeks 22 to 23 |
| 205 | S | Speaking and writing | Explain your own text aloud and respond to feedback | U: an email to the university |

### Week 26 (Days 206 to 212): speaking at B2.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 206 | T | Monologue | Give a structured 3-minute talk on an unfamiliar topic | |
| 207 | T | Discussion | Exchange opinions with turn-taking | |
| 208 | T | Problem solving and negotiating | Agree a plan in a role-play with concessions | I-D |
| 209 | T | Describing and comparing visuals | Describe and compare two pictures or charts | |
| 210 | T | Presenting a professional topic | Present a topic from the accounting track in 3 minutes and answer questions | P |
| 211 | R | **Speaking evidence set 1** | Unprepared tasks, recorded, rubric, outside rater where possible | Sp: Weeks 23 to 24 |
| 212 | S | Speaking and writing | Free conversation on a real topic with a native speaker or tutor | U |

### Week 27 (Days 213 to 219): full diagnostic. Exam-neutral.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 213 | T | Diagnostic: reading and listening, unseen, time-limited | Complete both without help; scores recorded | |
| 214 | T | Diagnostic: writing, unseen | Write two texts; rubric scoring | |
| 215 | T | Diagnostic: speaking, unseen | Perform unprepared tasks; recorded | |
| 216 | Flex | Gap analysis | Classify each weakness (gap, slip, recurring, retrieval, naturalness) and choose 3 targets | Error-log rules |
| 217 | Flex | Targeted training 1 | Improve the weakest skill with 3 new tasks | |
| 218 | R | Review week 27 | Mixed retrieval, Weeks 24 to 27 | |
| 219 | S | Targeted training 2 | A spoken and written task on target 1 | U |

### Week 28 (Days 220 to 226): exam-format familiarization (after the choice) and free communication.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 220 | T | Confirm the exam choice (made by Day 155) | Check the chosen exam's official format, dates and registration; if no choice has been made yet, choose today (latest day) | **Needs learner approval only if not yet chosen** |
| 221 | T | Reading format practice | Do a sample reading paper in the chosen format | Exam-specific |
| 222 | T | Listening format practice | Do a sample listening paper | Exam-specific |
| 223 | T | Writing format practice | Do a sample writing task and self-score | Exam-specific |
| 224 | T | Speaking format practice | Do a sample speaking task recorded | Exam-specific |
| 225 | R | Review week 28 | Mixed retrieval, Weeks 25 to 28 | |
| 226 | S | Free communication day | A real call, appointment or conversation in German; no exam format | Keeps spontaneity |

### Week 29 (Days 227 to 233): targeted training and evidence set 2.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 227 | Flex | Targeted training, priority 1 | Meet the target criterion in section 6 on two unseen tasks | |
| 228 | Flex | Targeted training, priority 2 | Same | |
| 229 | Flex | Targeted training, priority 3 and idioms (legacy Day 229) | Same; use 5 idioms correctly | Optional enrichment |
| 230 | T | **Evidence set 2, part 1** | Unseen reading and listening | |
| 231 | T | **Evidence set 2, part 2** | Unseen writing | |
| 232 | R | **Evidence set 2, part 3** | Unseen speaking | |
| 233 | S | Analysis and plan | Compare set 2 with the diagnostic and plan the last week | |

### Week 30 (Days 234 to 240): evidence set 3 and decision.

| Day | Type | Focus | You can ... | Strands and review |
|---|---|---|---|---|
| 234 | T | Light review of the weakest area; small talk and networking | Keep a 3-minute small-talk exchange going | |
| 235 | T | **Evidence set 3, part 1** | Unseen reading and listening | |
| 236 | T | **Evidence set 3, part 2** | Unseen writing | |
| 237 | T | **Evidence set 3, part 3** | Unseen speaking | |
| 238 | T | Evidence compilation | Evidence record for all four skills across occasions | |
| 239 | T | Final targeted review; application documents ready (CV, Anschreiben) | Complete the Ausbildung application documents; review the weakest area | P |
| 240 | Decision | Readiness decision day | See section 7 | **Not an exam day** |

---

## 4. Progression from A2 through B1 to B2

| Dimension | A2 solid (Days 37 to 79, Gate 1) | B1 solid (Days 80 to 121, Gate 2) | B2 (Days 122 to 240, Gates 3 and 4, evidence sets) |
|---|---|---|---|
| Speaking | One-minute answers, short exchanges, past tenses | Two-minute talk, four-minute exchange, reasons and examples | Three to five minute discussion, concession, negotiation |
| Listening | Slow clear speech; first real German | Normal-speed everyday and work speech | Natural speed, several speakers, implied meaning |
| Reading | Short messages, ads, forms | Emails, instructions, short articles | Articles, commentary, business texts |
| Writing | Short messages and emails | Formal emails, opinion text | Structured argument, formal register |
| Grammar | Perfekt, Nebensätze, adjectives, Dativ | Relative clauses, passive, zu-clauses, Konjunktiv II | Nominal style, participles, Konjunktiv II past, Konjunktiv I, Genitiv |
| Vocabulary | Everyday and office basics | Opinion, work process, verbs with prepositions | Collocations, abstract and professional words |
| Professional | Invoice reading, phone, CV | Interview, filing, customer, contract | Invoicing, Mahnwesen, Bilanz, GuV, Steuern language, meetings, interview |

The criteria per skill are the working criteria in `LEARNING_METHODOLOGY.md` §10.3. They are not exam scores.

---

## 5. Everyday, university and professional content

**Accounting and professional pathway (preserved and extended):**

| Days | Content | Status |
|---|---|---|
| 34, 42 to 44 | Office day, phone, voicemail, email subjects | Page |
| 48 to 51, 63, 70, 77, 80 to 81 | Ausbildung, CV, job ad, Anschreiben, interview | Page |
| 55, 58, 82, 87 to 88 | Invoice, passive in the office, Belege, Rechnungsprüfung | Page |
| 94 to 98 | Customer conversation, complaint, phone | Page |
| 101 to 107 | Betrieb, Ausbildungsvertrag | Page |
| 111 to 112 | Buchführung 1 (Konto, Beleg, Buchung, Soll und Haben) | Draft |
| 125 to 126 | Buchführung 2 (Netto, Brutto, Umsatzsteuer, Skonto, Zahlungsbedingungen) | New |
| 129 to 133 | Process language, invoicing, Mahnwesen, payment methods | New, source drafts |
| 139 to 140 | Bilanz and GuV basic words | New |
| 146 to 147 | Steuern language, Finanzamt, deadlines | New |
| 152 to 154 | Interview B2 | New, source drafts |
| 160 to 161, 167 | Meeting, Protokoll, Bericht | New |
| 174 to 175 | Arbeitsvertrag, Kündigung, rights | New |
| 188, 196, 210, 239 | Business texts, office listening, professional presentation, application documents | New |

These days teach German for these situations. They do not teach accounting rules. The existing accounting links in `ext-resources.js` support the vocabulary (Audit §1).

**University thread:** every S day carries one university task (listed in the S rows).

**Everyday thread:** family, flat, health, shopping, authorities, travel, festivals, media, environment, society, news.

---

## 6. Checkpoints that measure ability

**Every S day:** one recorded unprepared performance, rubric-checked.
**Unseen checks (R days):** Days 57, 78 (Gate 1), 99, 113, 120 (Gate 2), 141, 155 (Gate 3), 169, 183 (Gate 4). The numbered checks in section 3 are Check 1 (Day 57), Check 3 (Day 99), Check 4 (Day 113), Check 5 (Day 141) and Check 6 (Day 169); the gates take the place of Check 2 and later gate days. Checks after Gate 1 include a short unseen writing task where marked.
**Baseline:** one recording on Day 37 or Day 44 to compare later growth.

| Gate | Days | What it must show (working criteria, calibrate later) |
|---|---|---|
| 1 | 78 to 79 | A2+ in all four skills on unseen tasks, on at least 2 occasions in total (Days 57 and 78 count); the error log shows no open item in status Recurring older than 3 weeks |
| 2 | 120 to 121 | B1 criteria in `LEARNING_METHODOLOGY.md` §10.3 in all four skills; about 70% or a satisfactory rubric rating on unseen tasks |
| 3 | 155 to 156 | B1 solid and B2 tasks at least half manageable. **The learner chooses the exam on Day 155.** |
| 4 | 183 to 184 | B2 tasks manageable in all four skills; any skill more than one level below target triggers a targeted plan |

**Gate rules:** a gate does not fail the learner. It changes the next three weeks: the Flex days and optional enrichment are replaced by work on the weakest skill. Two consecutive gates showing the same weak skill make the extension (Days 241 to 260) more likely and are noted in the decision on Day 240. The threshold values are placeholders until the exam is chosen and its official scoring rules are checked.

---

## 7. Day 240 to 260: readiness and extension

**Day 240 decision.** Readiness is a recommendation computed from evidence, never from completed lessons:

1. Evidence sets 1 to 3 (and the diagnostic) show the target in all four skills, on unseen tasks, on at least two occasions.
2. No skill is more than one level below the target.
3. The evidence is shown to the learner with the reasons.

**Outcomes**

- **Ready:** register for the chosen exam (the booking date is separate from Day 240), keep practice going, and use Days 241 onward only for maintenance and free communication.
- **Not yet:** use Days 241 to 260 in cycles of about 6 days: 2 days diagnosis, 3 days targeting the weakest skill, 1 day re-check. After each cycle the evidence is re-read.
- **Final decision:** no later than Day 260. If the evidence is still not enough, the decision about continuing belongs to the learner.

The exam itself is separate and depends on the chosen exam's registration dates.

---

## 8. Fit with the learner profile and methodology (summary)

- Developing A2 start; no beginner treatment; occasional mistakes are observations (profile §4, §5).
- Attempt-first, hint ladder, reproduction and revisit are built into Blocks 3 to 6 and the error log (profile §6; `LEARNING_METHODOLOGY.md` §4).
- Spontaneous speaking rises from rungs R2 to R5 (`LEARNING_METHODOLOGY.md` §2).
- Accounting thread weekly; interview understanding included; no accounting course (profile §1, §2).
- Exam-neutral until the learner chooses (profile §1).
- Six 30-minute blocks every day; nothing is reduced.

---

## 9. What needs approval, and what is not done

**Needs your approval**

1. **The decision to keep Days 38 to 107 pages in the current order** with strands, rather than reordering topics.
2. **Exam choice** (due Day 155; Day 220 is only the hard latest fallback). Nothing is selected by this plan.
3. **Treating legacy Days 108 to 240 as superseded** (they stay in `app.js` as optional enrichment).
4. **The working thresholds** (about 70%, gate timing, unseen check frequency).
5. **Using the unused part files as source material** (not deleting them).

**Not done in this prompt (no code or lessons were written)**

- Day pages for Days 115 to 240 (section 3 "New") and registration of Days 108 to 114 in `days-meta.js`.
- Speaking Lab parts for Days 59 and later (`days-extras.js`) and new scenes: doctor, Bürgeramt, interview, customer call, supervisor instructions (Audit §5, §13).
- Page-level removal of translation-style items (Audit §3 item 3).
- Level labels in the pages and `PHASES` in `app.js` (buffer to Day 270 and "Goethe B2 Path" in `index.html` and test intros still contradict Day 260 and exam neutrality; `README.md` also).
- A way to record attempts, recordings, rubric scores and the gates (Audit §5, §11).
- Unseen listening and reading material for the checks.

**Corrections made**

- `LEARNER_PROFILE.md` section 8: the statement that Days 1 to 30 are not in the repository.
