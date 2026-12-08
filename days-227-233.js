/* days-227-233.js: lesson content for Days 227 to 233 (read by day.html). Each day has 6 blocks of 30 minutes.
   Week 29 of the CURRICULUM_REDESIGN: targeted training checks, idioms, Evidence set 2, analysis and plan. Exam-neutral. Level B2. Language only.
   Day 227 = targeted training, priority 1, checked on two unseen tasks. Day 228 = targeted training, priority 2, checked on two unseen tasks. Day 229 = targeted training, priority 3, checked on two unseen tasks, plus 5 idioms. Day 230 = Evidence set 2, part 1: unseen reading and listening. Day 231 = Evidence set 2, part 2: unseen writing. Day 232 = Evidence set 2, part 3: unseen speaking. Day 233 = analysis: compare Evidence set 2 with the Week 27 diagnostic and plan Week 30.
   Days 213 to 219 (Week 27, the full diagnostic) are in days-213-219.js. Week 28 (Days 220 to 226) is written last, after the exam choice.
   Speaking-lab parts reuse ids that exist in speak-data.js only (scenes: boss, bossupdate; repair sets: keep, rephrase, ask, check; recall and express parts are built in this file).
   Content note: all topics, texts, names, numbers and answers on these pages are invented practice material. They are not real data and not facts about a real employer, university or law.
   The pages give tasks, procedures and rubrics only. No learner result is recorded or implied. Tasks from this app count as seen once used, so every unseen task on Days 227 to 232 needs material from outside the app: a helper, a tutor or real German sources. */
(function(){
var D = (window.DAYS = window.DAYS || {});
var CHK = "der = blue, die = red, das = green. Always learn the article with the noun.";
var W = function(rows){ return {t: "words", rows: rows}; };
var P = function(h){ return {t: "p", h: h}; };
var K = function(h){ return {t: "key", h: h}; };
var T = function(head, rows, de){ return {t: "table", head: head, rows: rows, de: de || []}; };
var EX = function(items){ return {t: "ex", items: items}; };
var Q = function(title, items, ans){ return {t: "q", title: title, items: items, ans: ans}; };
var TX = function(title, de, en, qs, ans, note){ var o = {t: "text", de: de}; if(title) o.title = title; if(en) o.en = en; if(qs) o.qs = qs; if(ans) o.ans = ans; if(note) o.note = note; return o; };
var HID = function(o){ o.hide = true; return o; };
var DICT = function(title, de){ return {t: "text", title: title, de: de, hide: true, note: "Listen 3 times. Write. Then check."}; };
var SAY = function(title, items){ return {t: "say", title: title, items: items}; };
var WR = function(title, goal, starters, model){ var o = {t: "write", goal: goal, starters: starters}; if(title) o.title = title; if(model) o.model = model; return o; };
var LI = function(title, items){ return {t: "list", title: title, items: items}; };
var B = function(title, goal, parts){ return {title: title, goal: goal, parts: parts}; };
var REC = function(){ return T(["Criterion","Yes","Partly","No"], [["I did the task without help and within my own time limit.","","",""],["I marked every mistake with its kind.","","",""],["I wrote the two most frequent kinds in my error log.","","",""]], []); };

/* ================= DAY 227 ================= */
D[227] = {title: "Targeted training 3: priority 1 on two unseen tasks", level: "Level B2",
intro: "On Day 216 you chose three targets from your diagnostic. A target is only met when it holds on two new tasks, not when it goes right once. Today you check target 1 this way. The tasks must be new material from outside the app. The page gives the method and the check; it does not record whether the target is met.",
blocks: [
B("Words from earlier weeks, by meaning", "Goal: read the meaning, say the German aloud, then check.", [
 LI("Say the German word (20 meanings)", ["1. standard, yardstick","2. to fulfil","3. criterion","4. constant, steady","5. reliable","6. confirmation","7. to confirm","8. evidence, proof","9. to prove, demonstrate","10. stability","11. stable","12. relapse, setback","13. to relapse, slip back","14. lasting, durable","15. automation (of a skill)","16. to automate (a skill)","17. comparison","18. to compare","19. development","20. to develop"]),
 K("<b>Answers:</b> 1. der Maßstab · 2. erfüllen · 3. das Kriterium · 4. konstant · 5. zuverlässig · 6. die Bestätigung · 7. bestätigen · 8. der Nachweis · 9. nachweisen · 10. die Stabilität · 11. stabil · 12. der Rückfall · 13. rückfällig werden · 14. dauerhaft · 15. die Automatisierung · 16. automatisieren · 17. der Vergleich · 18. vergleichen · 19. die Entwicklung · 20. sich entwickeln")]),
B("Recap: your target 1", "Goal: read your target sentence from Day 216 again, or write it fresh if you have lost it.", [
 P("A target is a checkable sentence, for example: <i>Nach weil steht das Verb am Ende, auch beim Sprechen, in zwei Aufgaben ohne Fehler.</i> Write your own target 1 below, exactly as you can check it. If you cannot find your Day 216 notes, choose the kind of mistake you remember as most frequent and write a target for it now."),
 WR("Write: my target 1, restated", "Write your target 1 in one checkable sentence. Say what the form is, where it must appear, and what counts as meeting it (how many tasks, how many uses, no mistake of this kind).", ["Mein Ziel 1: ..."]),
 K("The target from Day 216 is the one to check today; do not pick an easier one now.")]),
B("Task 1 of 2: target 1 on a new unseen task (material from outside the app)", "Goal: do one new task that needs the target form, from new material. Not scored by the app.", [
 P("<b>Material.</b> Ask a helper for one new task in the skill where target 1 appears (a short text to read and react to, an audio clip, a writing prompt, or a speaking card). It must not be a task you have used before. Use your target form at least three times in your answer."),
 LI("Procedure", ["1. Do the task with no extra support beyond what the skill normally allows.","2. Mark every place the target form should appear.","3. Check each one: right, self-corrected, or wrong.","4. Write the count: right / self-corrected / wrong."]),
 K("Do not look at rules or notes about the target while doing the task: a target is checked under normal conditions, not with the rule in front of you.")]),
B("Task 2 of 2: target 1 on a second new unseen task, a different context (material from outside the app)", "Goal: do one more new task, in a different situation or skill from task 1, so the check is not about one context only.", [
 P("<b>Material.</b> A second new task from your helper, in a different situation than task 1 (if task 1 was writing, make this one speaking or listening; if task 1 was a formal context, make this one everyday). Use your target form again at least three times."),
 LI("Procedure", ["1. Do the task the same way as task 1.","2. Mark and check every place the target form appears.","3. Write the count: right / self-corrected / wrong."]),
 K("Two different contexts show whether the form has really settled, not just in the one setting you practised most.")]),
B("Check: is the criterion met?", "Goal: read across both tasks and decide, honestly, whether target 1 is met.", [
 T(["Task","Right","Self-corrected","Wrong"], [["Task 1","","",""],["Task 2","","",""]], []),
 LI("The criterion", ["Met: no outright wrong use of the target form across both tasks (a self-correction is fine).","Not yet met: at least one wrong use remains.","If not yet met, target 1 stays open and returns to the training cycle; it is not a failure, only more information."]),
 K("Do not lower the bar to make the target count as met. An honest 'not yet' is more useful than a false 'yes'.")]),
B("Record and write", "Goal: write the result in your error log and reflect in German.", [
 WR("Write: target 1, checked", "Write 40 to 60 words in German: was target 1 met or not, on which tasks, and what you will do next (move to target 2 fully, or keep training target 1).", ["Mein Ziel 1 war ...","Erfüllt / noch nicht erfüllt, weil ...","Als Nächstes ..."]),
 K("Day 228 checks target 2 the same way. Day 229 checks target 3 and adds five idioms.")])
]};

/* ================= DAY 228 ================= */
D[228] = {title: "Targeted training 3: priority 2 on two unseen tasks", level: "Level B2",
intro: "Today you check target 2 the same way you checked target 1 on Day 227: two new tasks, in two different contexts, with an honest met or not-yet-met decision. The tasks must be new material from outside the app.",
blocks: [
B("Words from earlier weeks, by meaning", "Goal: read the meaning, say the German aloud, then check.", [
 LI("Say the German word (20 meanings)", ["1. priority","2. a priority, first in order","3. order, sequence","4. to neglect","5. neglected","6. balanced","7. balance","8. to stagnate, make no progress","9. setback, step backward","10. to consolidate, firm up","11. to become firm, settle","12. routine","13. practised, routine (adjective)","14. to keep up, maintain","15. the keeping up, maintenance","16. once more, again","17. repeated","18. consistent, consistently","19. the first attempt","20. the final attempt"]),
 K("<b>Answers:</b> 1. die Priorität · 2. vorrangig · 3. die Reihenfolge · 4. vernachlässigen · 5. vernachlässigt · 6. ausgewogen · 7. die Balance · 8. stagnieren · 9. der Rückschritt · 10. verfestigen · 11. sich festigen · 12. die Routine · 13. routiniert · 14. beibehalten · 15. die Beibehaltung · 16. erneut · 17. wiederholt · 18. konsequent · 19. der erste Versuch · 20. der letzte Versuch")]),
B("Recap: your target 2", "Goal: write your target 2 again as a checkable sentence.", [
 WR("Write: my target 2, restated", "Write your target 2 in one checkable sentence, as on Day 227 for target 1.", ["Mein Ziel 2: ..."]),
 K("If target 1 was not yet met on Day 227, note it here too: it stays in the training cycle alongside target 2, but today's check is only for target 2.")]),
B("Task 1 of 2: target 2 on a new unseen task (material from outside the app)", "Goal: do one new task that needs target 2, from new material. Not scored by the app.", [
 P("<b>Material.</b> Ask a helper for one new task in the skill where target 2 appears. It must not be a task you have used before. Use your target form at least three times."),
 LI("Procedure", ["1. Do the task with no extra support.","2. Mark every place the target form should appear.","3. Check each one: right, self-corrected, or wrong.","4. Write the count."])]),
B("Task 2 of 2: target 2 on a second new unseen task, a different context", "Goal: do one more new task, in a different situation or skill from task 1.", [
 P("<b>Material.</b> A second new task in a different situation than task 1. Use your target form again at least three times."),
 LI("Procedure", ["1. Do the task the same way as task 1.","2. Mark and check every place the target form appears.","3. Write the count."])]),
B("Check: is the criterion met?", "Goal: read across both tasks and decide honestly.", [
 T(["Task","Right","Self-corrected","Wrong"], [["Task 1","","",""],["Task 2","","",""]], []),
 LI("The criterion", ["Met: no outright wrong use of the target form across both tasks (a self-correction is fine).","Not yet met: at least one wrong use remains; target 2 stays open."])]),
B("Record and write", "Goal: write the result in German and look ahead to Day 229.", [
 WR("Write: target 2, checked", "Write 40 to 60 words in German: was target 2 met or not, on which tasks, and what is left for target 3.", ["Mein Ziel 2 war ...","Erfüllt / noch nicht erfüllt, weil ...","Für Ziel 3 brauche ich morgen ..."]),
 K("Day 229 checks target 3 the same way, and adds five fixed expressions (idioms) to your active vocabulary.")])
]};

/* ================= DAY 229 ================= */
D[229] = {title: "Targeted training 3: priority 3 on two unseen tasks, and five idioms", level: "Level B2",
intro: "Today you finish the three-target check from Days 227 to 229 with target 3, and you add five fixed expressions that native speakers use often. An idiom cannot be built word by word from its parts, so it is learned as one block, the way a new word is.",
blocks: [
B("20 words: idioms and informal language", "Goal: learn the five idioms and 15 related words. Say each aloud, then cover the English and check yourself.", [
 W([["ins kalte Wasser springen","to jump in at the deep end (face something new and hard without preparation)"],["den Nagel auf den Kopf treffen","to hit the nail on the head (say exactly what is true)"],["die Nerven behalten","to keep one's nerve, stay calm under pressure"],["etwas auf die lange Bank schieben","to put something off, to procrastinate"],["sich ins Zeug legen","to put in a lot of effort, to really try"],["die Redewendung","idiom, fixed expression (pl. die Redewendungen)"],["wörtlich","literally"],["bildlich gesprochen","speaking figuratively"],["der Ausdruck","expression (pl. die Ausdrücke)"],["umgangssprachlich","colloquial, informal"],["die Formulierung","phrasing, wording (pl. die Formulierungen)"],["geläufig","current, in common use"],["gebräuchlich","customary, commonly used"],["der Zusammenhang","context (pl. die Zusammenhänge)"],["passend","fitting, appropriate"],["unpassend","inappropriate, out of place"],["treffend","apt, fitting precisely"],["die Nuance","nuance (pl. die Nuancen)"],["der Sprachgebrauch","language use, usage"],["verankert","anchored, firmly established"]]),
 P(CHK + " These five idioms are standard German, used in both speech and writing at B2 and above; none of them is slang.")]),
B("The rule: how to learn and use an idiom", "Goal: learn an idiom as a fixed block, not word by word.", [
 T(["Idiom","Literal words","What it really means"], [["ins kalte Wasser springen","to jump into the cold water","to start something new and difficult without being fully prepared"],["den Nagel auf den Kopf treffen","to hit the nail on the head","to describe or name something exactly right"],["die Nerven behalten","to keep the nerves","to stay calm when things go wrong"],["etwas auf die lange Bank schieben","to push something onto the long bench","to delay a decision or a task repeatedly"],["sich ins Zeug legen","to put oneself into the gear/equipment","to make a real effort for something"]], []),
 P("<b>Rule:</b> never translate an idiom word by word into your own language, and never build one word by word from English or Persian. Learn the whole phrase, its grammatical shape (which verb, which case, whether it is reflexive), and one example sentence. <b>Register:</b> all five are neutral to slightly informal; fine in spoken B2 answers and in an email to a colleague, less fitting in a very formal letter to an authority."),
 K("One idiom used correctly and naturally is worth more in a B2 performance than five rare ones used stiffly or wrongly."),
 EX([["Als ich die neue Stelle angefangen habe, musste ich ins kalte Wasser springen.","When I started the new job, I had to jump in at the deep end."],["Du hast den Nagel auf den Kopf getroffen: Genau das war das Problem.","You hit the nail on the head: that was exactly the problem."],["In der Prüfung habe ich versucht, die Nerven zu behalten.","In the exam I tried to keep my nerve."],["Ich habe die Entscheidung lange auf die lange Bank geschoben.","I put off the decision for a long time."],["Vor der Präsentation hat sie sich richtig ins Zeug gelegt.","Before the presentation she really put in the effort."]])]),
B("Practice: fill the gap with the right idiom", "Goal: choose the idiom that fits each invented situation. Write first, then check. 5 points.", [
 Q("Which idiom fits?", ["1. Du hast noch nie mit Kunden telefoniert, aber heute musst du es zum ersten Mal tun. (___)","2. Der Chef sagt genau, was alle gedacht haben, aber niemand ausgesprochen hat. (___)","3. Der Drucker funktioniert nicht, der Kunde wartet, und du bleibst trotzdem ruhig. (___)","4. Du solltest die Steuererklärung schon letzte Woche machen, aber du hast es immer wieder verschoben. (___)","5. Vor dem wichtigen Gespräch bereitest du dich besonders gründlich vor. (___)"], "1. ins kalte Wasser springen · 2. den Nagel auf den Kopf treffen · 3. die Nerven behalten · 4. etwas auf die lange Bank schieben · 5. sich ins Zeug legen"),
 P("Choose one idiom and make your own sentence about a real or invented situation at work or university.")]),
B("Recap and task 1 of 2: target 3", "Goal: write your target 3 as a checkable sentence, then check it on a first new task.", [
 WR("Write: my target 3, restated", "Write your target 3 in one checkable sentence, as on Days 227 and 228 for targets 1 and 2.", ["Mein Ziel 3: ..."]),
 P("<b>Material for task 1.</b> Ask a helper for a new task in the skill where target 3 appears. It must not be a task you have used before. Use your target form at least three times."),
 LI("Procedure", ["1. Do the task with no extra support.","2. Mark every place the target form should appear.","3. Check each one: right, self-corrected, or wrong.","4. Write the count."])]),
B("Task 2 of 2 and check: is target 3 met?", "Goal: do a second new task in a different context, then decide honestly.", [
 P("<b>Material for task 2.</b> Ask a helper for a second new task in a different situation than task 1, as on Days 227 and 228. Use your target form at least three times. Do it the same way as task 1."),
 T(["Task","Right","Self-corrected","Wrong"], [["Task 1","","",""],["Task 2","","",""]], []),
 K("Met: no outright wrong use across both tasks. Not yet met: at least one wrong use; target 3 stays open.")]),
B("Record and write", "Goal: bring together the status of all three targets and plan for Evidence set 2.", [
 T(["Target","Met on Day 227 to 229?","Still needs work?"], [["Target 1","",""],["Target 2","",""],["Target 3","",""]], []),
 WR("Write: three targets, three weeks later", "Write 50 to 70 words in German: which targets are met, which are not, and what that means for Days 230 to 232, where unseen tasks check all four skills again.", ["Ziel 1 ist ...","Ziel 2 ist ...","Ziel 3 ist ...","Für die nächsten Tage bedeutet das, dass ich ..."]),
 K("A target that is not yet met does not block Evidence set 2: it simply tells you where to look most carefully when you compare the results.")])
]};

/* ================= DAY 230 ================= */
D[230] = {title: "Evidence set 2, part 1: unseen reading and listening", level: "Level B2",
intro: "Three weeks after the Week 27 diagnostic, you repeat unseen reading and listening tasks under the same conditions, so the two sets can be fairly compared. The tasks must be new material from outside the app, since the diagnostic's own material now counts as seen. The page records no result.",
blocks: [
B("Words from earlier weeks, by meaning", "Goal: read the meaning, say the German aloud, then check.", [
 LI("Say the German word (20 meanings)", ["1. retest, repeat check","2. basis for comparison","3. increase, rise","4. decrease, fall","5. constancy, steadiness","6. to fluctuate","7. fluctuation","8. average","9. above average","10. below average","11. tendency, trend","12. rising","13. falling","14. staying the same","15. evaluation, analysis","16. to evaluate, to analyse","17. point in time","18. comparison period","19. change (noun)","20. compared with"]),
 K("<b>Answers:</b> 1. die Wiederholungsprüfung · 2. die Vergleichsgrundlage · 3. der Anstieg · 4. der Rückgang · 5. die Konstanz · 6. schwanken · 7. die Schwankung · 8. der Durchschnitt · 9. überdurchschnittlich · 10. unterdurchschnittlich · 11. die Tendenz · 12. ansteigend · 13. sinkend · 14. gleichbleibend · 15. die Auswertung · 16. auswerten · 17. der Zeitpunkt · 18. der Vergleichszeitraum · 19. die Veränderung · 20. im Vergleich zu")]),
B("Evidence set 2, reading (material from outside the app)", "Goal: do one timed unseen reading task, under the same conditions as Day 213's diagnostic reading. Not scored by the app.", [
 P("<b>Material.</b> Ask a helper for one new reading text of about 400 to 600 words with 8 questions and an answer key, in the same style as Day 213 (detail questions, richtig/falsch/steht nicht im Text, one stance question). Use the same time limit you used on Day 213, if you wrote it down; otherwise set one now and keep it for Evidence set 3 on Day 235."),
 LI("Procedure", ["1. Write your time limit. Start the timer.","2. Skim, then read the questions, then read in detail.","3. No dictionary, no help. Mark guesses.","4. Stop at the limit. Check the key. Mark each mistake by kind, as on Day 213."]),
 K("Keep this result separate from Day 213's: do not average them in your head yet. Block 6 today is for that comparison.")]),
B("Evidence set 2, listening (material from outside the app)", "Goal: do one timed unseen listening task, under the same conditions as Day 213's diagnostic listening.", [
 P("<b>Material.</b> One new audio item of 3 to 5 minutes (a talk, a discussion or a longer phone call) that you have not heard, with 8 questions and a key, from your helper. Play it the same number of times you played Day 213's audio."),
 LI("Procedure", ["1. Read the questions and predict the topic.","2. First listening: write key words and numbers.","3. Second listening: complete your notes and answer.","4. Check the key. Mark each mistake by kind, as on Day 213."])]),
B("A second reading task: a different genre (material from outside the app)", "Goal: do one more unseen reading task in a genre you did not get on Day 213, so the comparison is not limited to one text type.", [
 P("<b>Material.</b> A short text of a different kind from Day 213's (if Day 213 used an article, use a letter, a forum post or an official notice here), about 250 to 350 words, with 5 questions and a key."),
 LI("Procedure", ["1. Set a shorter time limit (about 15 minutes).","2. Read and answer without help.","3. Check the key and mark mistakes by kind."])]),
B("A second listening task: everyday speech (material from outside the app)", "Goal: do one more unseen listening task, this time short everyday speech at natural speed.", [
 P("<b>Material.</b> Two or three short everyday audio items (conversations, announcements, voice messages) with 6 questions and a key, from your helper."),
 LI("Procedure", ["1. Predict the topic from the questions.","2. Listen twice, as on Day 213.","3. Check the key and mark mistakes by kind."])]),
B("Record and compare with the diagnostic", "Goal: put the four results in one table and compare them with Day 213, without drawing a final conclusion yet.", [
 T(["Part","Questions","Correct","Compare with Day 213"], [["Reading: detail text","","",""],["Reading: second genre","","",""],["Listening: talk or discussion","","",""],["Listening: everyday speech","","",""]], []),
 K("A rise, a fall or no change are all useful information. One set of unseen tasks, three weeks apart, is a small amount of evidence; Evidence set 3 on Day 235 adds a third point before any decision on Day 240."),
 WR("Write: what changed since Day 213", "Write 40 to 60 words in German: which part improved, which stayed the same, and what you still find hardest in reading and listening.", ["Im Vergleich zu Tag 213 ...","Verbessert hat sich ...","Gleich geblieben ist ...","Am schwersten finde ich noch ..."])])
]};

/* ================= DAY 231 ================= */
D[231] = {title: "Evidence set 2, part 2: unseen writing", level: "Level B2",
intro: "Today you repeat the Day 214 writing diagnostic under the same conditions, with two new unseen prompts, so you can compare the two sets fairly. The page gives the procedure and the rubric and records no result.",
blocks: [
B("Words from earlier weeks, by meaning", "Goal: read the meaning, say the German aloud, then check.", [
 LI("Say the German word (20 meanings)", ["1. revision (of a text)","2. to revise, rework","3. version, draft","4. final version","5. stylistically","6. in terms of content","7. fitting, apt","8. precision","9. coherence","10. coherent","11. reader","12. understandable","13. understandability, clarity","14. red pen (for marking corrections)","15. correction","16. expression, phrasing","17. to formulate, to word","18. phrasing, wording","19. to finish off, conclude","20. finishing touch"]),
 K("<b>Answers:</b> 1. die Überarbeitung · 2. überarbeiten · 3. die Fassung · 4. die Endfassung · 5. stilistisch · 6. inhaltlich · 7. treffend · 8. die Präzision · 9. die Kohärenz · 10. kohärent · 11. der Leser · 12. verständlich · 13. die Verständlichkeit · 14. der Rotstift · 15. die Korrektur · 16. der Ausdruck · 17. formulieren · 18. die Formulierung · 19. abschließen · 20. der Feinschliff")]),
B("Evidence set 2, prompt A: a formal message (from outside the app)", "Goal: write one formal message from a new, unseen prompt, under the same time limit you used on Day 214. Not scored by the app.", [
 P("<b>Material.</b> One new prompt from your helper, in the same style as Day 214's prompt A (an inquiry, a request or a complaint, about 120 words). Use the same time limit as Day 214 if you recorded it, or set one now and keep it for Evidence set 3."),
 LI("Procedure", ["1. Write the time limit. Start the timer.","2. Plan in notes (3 minutes).","3. Write. No dictionary, no model.","4. Check for 3 minutes.","5. Stop. Count the words. Do not change the text afterwards."])]),
B("Evidence set 2, prompt B: an opinion text (from outside the app)", "Goal: write one opinion text from a new, unseen prompt, under the same time limit as Day 214.", [
 P("<b>Material.</b> One new prompt from your helper, in the same style as Day 214's prompt B (about 200 words, a position with two reasons, an example and a concession)."),
 LI("Procedure", ["1. Write the time limit. Start the timer.","2. Plan in notes (4 minutes): position, reason 1, reason 2, example, concession.","3. Write the five paragraphs.","4. Check for 4 minutes.","5. Stop. Count the words. Do not change the text afterwards."])]),
B("Score the texts: a rubric and an outside reader", "Goal: score both texts with the same rubric used on Day 214. Then ask an outside reader to use it too, without seeing your marks.", [
 T(["Criterion","Prompt A","Prompt B"], [["I covered every point of the task.","",""],["The structure is clear.","",""],["The register fits.","",""],["I used connectors and varied sentences.","",""],["Verb position, cases and endings rarely disturb understanding.","",""],["The vocabulary is exact and not repeated all the time.","",""],["I kept to the length and the time.","",""]], []),
 P("Mark each mistake by kind, as in Day 216: gap, slip, recurring, retrieval, naturalness, word not learned. Note whether any of your three targets (Days 216, 227 to 229) appear here, and whether they are right."),
 K("Comparing with Day 214's rubric result is the point of today, so score honestly rather than generously.")]),
B("Revise one text once", "Goal: improve prompt B with one round, as on Day 202.", [
 LI("One round, one thing", ["1. Choose the mistake kind that appears most often in prompt B.","2. Mark every example of it.","3. Rewrite only those sentences.","4. Read the new version aloud once."]),
 WR("Write: the corrected sentences", "Write the 3 to 5 corrected sentences. Under each, write the rule or the chunk in one line.", ["Vorher: ...","Nachher: ...","Regel: ..."])]),
B("Record and compare with the diagnostic", "Goal: put today's results beside Day 214's and compare, without a final conclusion yet.", [
 T(["Text","Words","My score","Reader's score","Compare with Day 214"], [["A: formal message","","","",""],["B: opinion text","","","",""]], []),
 K("Note especially whether target forms from Days 216 and 227 to 229 now appear correctly, which is the clearest sign of real change."),
 WR("Write: what changed since Day 214", "Write 40 to 60 words in German: which part of your writing improved, which stayed the same, and what you will watch for in Evidence set 3.", ["Im Vergleich zu Tag 214 ...","Besser geworden ist ...","Gleich geblieben ist ...","In der nächsten Prüfung achte ich besonders auf ..."])])
]};

/* ================= DAY 232 ================= */
D[232] = {title: "Evidence set 2, part 3: unseen speaking", level: "Level B2",
intro: "Today is a review day that also completes Evidence set 2: a short mixed retrieval warm-up, then the same three unprepared, recorded speaking tasks as Day 215, with new material. The page gives the procedure and records no result.",
blocks: [
B("Words from earlier weeks, by meaning", "Goal: read the meaning, say the German aloud, then check. About 40 percent from Week 29, 30 percent from Weeks 25 to 27, 30 percent earlier.", [
 LI("Say the German word (20 meanings)", ["1. fluency","2. to speak fluently","3. pronunciation","4. to speak understandably","5. confident, self-assured","6. confidence, self-assurance","7. to hesitate","8. hesitation","9. conversation partner","10. reaction time","11. evaluation, rating","12. to evaluate, to rate","13. impression","14. to make an impression","15. convincing","16. persuasive power","17. appropriate, suitable","18. appropriateness","19. tone of voice","20. word choice"]),
 K("<b>Answers:</b> 1. die Flüssigkeit · 2. flüssig sprechen · 3. die Aussprache · 4. verständlich sprechen · 5. selbstsicher · 6. die Selbstsicherheit · 7. zögern · 8. das Zögern · 9. der Gesprächspartner · 10. die Reaktionszeit · 11. die Bewertung · 12. bewerten · 13. der Eindruck · 14. einen Eindruck machen · 15. überzeugend · 16. die Überzeugungskraft · 17. angemessen · 18. die Angemessenheit · 19. der Tonfall · 20. die Wortwahl")]),
B("Evidence set 2, task A: an unprepared talk (topic from outside the app)", "Goal: give one unprepared three-minute talk and record it, under the same conditions as Day 215. Not scored by the app.", [
 P("<b>Material.</b> A new topic card from your helper, different from Day 215's. Two minutes for notes, no dictionary, no model. The helper asks one follow-up question."),
 LI("Procedure", ["1. Start the recording, then read the card.","2. Notes for two minutes.","3. Speak for about three minutes.","4. Answer the follow-up question.","5. Stop. Date the recording and do not repeat it."])]),
B("Evidence set 2, task B: a discussion and a negotiation (a partner from outside the app)", "Goal: take part in two unprepared exchanges and record them, under the same conditions as Day 215.", [
 P("<b>Material.</b> A partner and a new topic from your helper, different from Day 215's. Discussion about five minutes, negotiation about four minutes, as on Day 215."),
 LI("Procedure", ["1. Record the discussion.","2. Rest for two minutes.","3. Record the negotiation.","4. Stop. Date the recordings and keep the originals."]),
 K("If you have no partner today, write that down and do this block on the next free day rather than skipping it.")]),
B("Evidence set 2, task C: visuals and a process, with questions (material from outside the app)", "Goal: describe visuals and explain a process, then answer questions, under the same conditions as Day 215.", [
 P("<b>Material.</b> Two new pictures or one chart, and one new process or professional topic, different from Day 215's. Visuals two minutes; process a two-minute explanation plus two questions."),
 LI("Procedure", ["1. Describe and compare the visuals.","2. Explain the process after one minute of notes.","3. Answer the helper's two questions.","4. Stop. Date the recordings and do not repeat them."])]),
B("Score the recordings: a rubric and an outside rater", "Goal: listen to each recording once and score it with the same rubric used on Day 215. Ask an outside rater too, where possible.", [
 T(["Criterion","Yes","Partly","No"], [["I did the task completely and stayed on the topic.","","",""],["I spoke with few long stops and went on after a mistake.","","",""],["I used varied connectors and vocabulary.","","",""],["Verb position, cases and endings rarely disturbed understanding.","","",""],["I took turns, reacted, asked back and handed the turn on.","","",""],["I was easy to understand.","","",""]], []),
 P("Note whether target forms from Days 216 and 227 to 229 appear and whether they are right.")]),
B("Record and compare with the diagnostic", "Goal: put today's notes beside Day 215's and compare, without a final conclusion yet.", [
 T(["Part","Minutes used","Who listened","Compare with Day 215"], [["A: talk","","",""],["B1: discussion","","",""],["B2: negotiation","","",""],["C: visuals and process","","",""]], []),
 WR("Write: what changed since Day 215", "Write 50 to 70 words in German: what felt easier than on Day 215, what still felt hard, and what you will look for on Day 233 when you compare all three skill areas together.", ["Leichter als beim letzten Mal war ...","Noch schwierig ist ...","Darauf achte ich morgen besonders: ..."]),
 K("Prepare Day 233: bring together the tables of Days 230 to 232 and compare them with Days 213 to 215.")])
]};

/* ================= DAY 233 ================= */
D[233] = {title: "Day 233: analysis and plan: Evidence set 2 against the Week 27 diagnostic", level: "Level B2",
intro: "Today you put the Week 27 diagnostic (Days 213 to 215) and Evidence set 2 (Days 230 to 232) side by side across all four skills, decide what has genuinely changed, and plan Week 30. The university thread continues with a short update to the study advice. The page gives tasks and a rubric and records no result.",
blocks: [
B("20 useful phrases", "Goal: say each phrase aloud 3 times. Then cover the English and check yourself.", [
 W([["Ich habe mich verbessert in ...","I have improved in ..."],["Im Vergleich zum ersten Ergebnis ...","Compared with the first result ..."],["Ein deutlicher Fortschritt zeigt sich bei ...","A clear improvement shows in ..."],["Noch nicht stabil ist ...","Still not stable is ..."],["Als Nächstes konzentriere ich mich auf ...","Next I will focus on ..."],["Das hat sich kaum verändert.","That has hardly changed."],["Das schwankt noch stark.","That still fluctuates a lot."],["Ich bin zufrieden mit dem Fortschritt.","I am satisfied with the progress."],["Ich bin noch nicht ganz zufrieden mit ...","I am not quite satisfied yet with ..."],["Ich möchte kurz ein Update geben.","I would like to give a short update."],["Seit unserem letzten Gespräch hat sich einiges getan.","Since our last conversation, quite a lot has happened."],["Ich habe meine drei Ziele überprüft.","I have checked my three targets."],["Zwei von drei Zielen sind erreicht.","Two of three targets are met."],["Ein Ziel brauche ich noch etwas länger.","One target still needs a bit longer."],["Ich bleibe bei meinem Plan.","I am sticking with my plan."],["Ich passe meinen Plan leicht an.","I am adjusting my plan slightly."],["Darf ich kurz zusammenfassen?","May I briefly summarise?"],["Insgesamt sehe ich eine positive Entwicklung.","Overall I see a positive development."],["Ich melde mich wieder, sobald ...","I will get in touch again as soon as ..."],["Vielen Dank für Ihre Rückmeldung.","Thank you for your feedback."]]),
 P("Pattern for a progress update: name the time span, say what changed, say what has not changed yet, say what comes next.")]),
B("Listening: a check-in with a learning coach", "Goal: listen with the text hidden, answer, then open it.", [
 HID(TX("A check-in call (invented)", "Herr Albrecht: Guten Tag, schön, von Ihnen zu hören. Wie ist es gelaufen?<br>Aylin: Ganz gut, danke. Ich habe meine drei Ziele aus der Diagnose überprüft. Zwei sind erreicht, eins brauche ich noch etwas länger.<br>Herr Albrecht: Das klingt nach einer soliden Entwicklung. Und wie sieht es bei den vier Fertigkeiten aus?<br>Aylin: Beim Lesen und Hören sehe ich kaum eine Veränderung, aber beim Schreiben und Sprechen ist ein deutlicher Fortschritt zu erkennen.<br>Herr Albrecht: Woran liegt das, glauben Sie?<br>Aylin: Ich glaube, weil ich beim Schreiben und Sprechen direkt an meinen Zielen gearbeitet habe.<br>Herr Albrecht: Und was ist Ihr Plan für die nächste Woche?<br>Aylin: Ich konzentriere mich noch einmal auf das eine offene Ziel und mache dann einen dritten Test, bevor ich am Tag 240 entscheide.", "Mr Albrecht: Good day, nice to hear from you. How did it go? Aylin: Quite well, thanks. I have checked my three targets from the diagnostic. Two are met, one still needs a bit longer. Mr Albrecht: That sounds like solid progress. And how do things look across the four skills? Aylin: In reading and listening I see hardly any change, but in writing and speaking there is a clear improvement. Mr Albrecht: Why do you think that is? Aylin: I think it is because in writing and speaking I worked directly on my targets. Mr Albrecht: And what is your plan for next week? Aylin: I will focus once more on the one open target and then do a third test before I decide on Day 240.", ["1. Wie viele von Aylins drei Zielen sind erreicht?","2. Bei welchen zwei Fertigkeiten sieht Aylin kaum eine Veränderung?","3. Bei welchen zwei Fertigkeiten sieht sie einen deutlichen Fortschritt?","4. Warum, glaubt Aylin, ist das so?","5. Was ist ihr Plan für die nächste Woche?"], "1. Zwei von drei. · 2. Lesen und Hören. · 3. Schreiben und Sprechen. · 4. Weil sie bei Schreiben und Sprechen direkt an ihren Zielen gearbeitet hat. · 5. Sich noch einmal auf das offene Ziel konzentrieren und dann einen dritten Test machen.")),
 P("Say Aylin's lines aloud. The coach and the conversation are invented; a real tutor's advice would depend on your own evidence.")]),
B("Speaking questions", "Goal: answer each aloud in 3 to 5 sentences. Record once. Do not write first.", [
 LI("Questions about progress and plans", ["1. Welche Ihrer drei Ziele sind seit der Diagnose erreicht, und welches nicht?","2. Bei welcher Fertigkeit sehen Sie die größte Veränderung?","3. Bei welcher Fertigkeit sehen Sie kaum eine Veränderung, und warum, glauben Sie, ist das so?","4. Was würden Sie jemandem raten, der seine eigenen Fortschritte überprüfen möchte?","5. Was ist Ihr Plan für die kommende Woche?"]),
 SAY("Say aloud", ["Ein deutlicher Fortschritt zeigt sich bei ...","Das hat sich kaum verändert.","Zwei von drei Zielen sind erreicht.","Als Nächstes konzentriere ich mich auf ..."])]),
B("Compare across all four skills: a recorded task", "Goal: speak for three minutes comparing the diagnostic (Days 213 to 215) with Evidence set 2 (Days 230 to 232), skill by skill, and record it. Not scored by the app.", [
 P("<b>Material.</b> Your own tables from Days 213 to 215 and 230 to 232. No new outside material is needed for this task, since you are comparing your own two sets of evidence."),
 T(["Criterion","Yes","Partly","No"], [["I compared all four skills, not only one or two.","","",""],["I said clearly what changed and what did not.","","",""],["I gave at least one likely reason for the pattern.","","",""],["I ended with a plan for the next test (Day 235).","","",""]], []),
 K("Being honest that a skill has barely moved is more useful here than claiming an improvement you cannot support.")]),
B("Write: a comparison note and an email to the study advice", "Goal: write two short texts: your own comparison note, and a short update to the study advice, continuing the Week 27 thread.", [
 WR("Write 1: my comparison note", "Write 70 to 100 words in German comparing the diagnostic and Evidence set 2 across all four skills: what changed, what did not, and your plan for Evidence set 3 (Days 235 to 237).", ["Im Vergleich zur Diagnose vom ...","Verbessert hat sich ...","Kaum verändert hat sich ...","Mein Plan für die nächste Prüfung ist ..."]),
 WR("Write 2: a short email to the study advice", "Write 80 to 100 words to Herr Voss (from Day 219): thank him for the earlier summary, briefly say how your German is developing, and ask one follow-up question about the language certificate deadline.", ["Sehr geehrter Herr Voss,","vielen Dank noch einmal für Ihre Zusammenfassung.","Ich wollte Ihnen kurz mitteilen, dass ...","Eine Frage habe ich noch: ...","Mit freundlichen Grüßen"], "Sehr geehrter Herr Voss, vielen Dank noch einmal für Ihre Zusammenfassung von unserem letzten Telefonat. Ich wollte Ihnen kurz mitteilen, dass sich mein Deutsch in den letzten Wochen in mehreren Bereichen deutlich verbessert hat. Eine Frage habe ich noch: Gilt die Frist für den Sprachnachweis auch dann, wenn ich das Zeugnis erst kurz vor Semesterbeginn erhalte? Mit freundlichen Grüßen Aylin Demir"),
 K("The university, the adviser and the details are invented. Check your own university's real rules and deadlines on its official page.")]),
B("Check and plan Week 30", "Goal: look ahead to Days 234 to 240 and note what Week 30 needs.", [
 LI("Check", ["Which target, if any, is still open going into Week 30?","Which skill showed the least change, and will it get extra attention in Week 30's light review (Day 234)?","Do you have a helper lined up for Evidence set 3 (Days 235 to 237), in the same style as Evidence sets 1 and 2?","Are your CV and Anschreiben drafts (Days 63 and 77) ready to finalise on Day 239?"]),
 P("<b>Prepare Week 30 (Days 234 to 240):</b> Day 240 is the readiness decision day, not an exam day. It works from the evidence across the diagnostic, Evidence set 2 and Evidence set 3, not from how the pages feel. Line up a helper early for Days 235 to 237's unseen material.")])
]};

/* ======== Speaking-lab parts for Days 227 to 233 (reuse existing ids only) ======== */
(function(){
 var X = window.DAY_EXTRAS = window.DAY_EXTRAS || {};
 var R = function(id, title, items){ return {t: "recall", id: id, title: title, items: items.map(function(x){ return {q: x[0], a: x[1]}; })}; };
 var S = function(id, title, items){ return {t: "express", id: id, title: title, items: items.map(function(x){ return {s: x[0], de: x[1]}; })}; };
 X[227] = {3: [R("d227", "Quick check: criteria", [["Ein Ziel ist erst erfüllt, wenn es auf ___ neuen Aufgaben hält. (zwei)", ["zwei", "2"]], ["Eine einzelne richtige Aufgabe ist nur eine ___, kein Beweis. (Beobachtung)", ["Beobachtung"]]])],
  6: [{t: "errlog"}]};
 X[228] = {3: [R("d228", "Quick check: staying consistent", [["Man soll ein Ziel nicht leichter machen, um es als ___ zu zählen. (erfüllt)", ["erfüllt"]], ["Ein ___ ist ein Rückschritt nach einem Fortschritt. (Rückschritt)", ["Rückschritt"]]])],
  6: [S("x228", "Talking about progress", [["You say something has not changed.", "Das hat sich kaum verändert."], ["You say you will keep at it.", "Ich bleibe dabei."]]), {t: "errlog"}]};
 X[229] = {3: [R("d229", "Quick check: idioms", [["Etwas ohne Vorbereitung zum ersten Mal tun: ins ___ Wasser springen. (kalte)", ["kalte"]], ["Genau das Richtige sagen: den ___ auf den Kopf treffen. (Nagel)", ["Nagel"]], ["Sich sehr anstrengen: sich ins ___ legen. (Zeug)", ["Zeug"]]])],
  6: [{t: "repair", set: "rephrase"}, {t: "errlog"}]};
 X[230] = {6: [{t: "errlog"}]};
 X[231] = {6: [{t: "errlog"}]};
 X[232] = {6: [{t: "errlog"}]};
 X[233] = {3: [{t: "repair", set: "keep"}],
  4: [{t: "roleplay", id: "bossupdate"}],
  6: [S("x233", "Giving an update", [["You say you would like to summarise.", "Darf ich kurz zusammenfassen?"], ["You say overall it is positive.", "Insgesamt sehe ich eine positive Entwicklung."]]), {t: "errlog"}]};
})();
})();
