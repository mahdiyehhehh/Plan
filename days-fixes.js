/* days-fixes.js: corrected versions of whole days.
   day.html loads this file AFTER the day's own file, so a day defined here replaces the older one.
   The file is optional. Source of every change: CURRICULUM_AUDIT_DAYS_37_240.md (section 4 and section 5).
   Block titles and the day topic stay the same as in days-meta.js, so the Today screen needs no change.
   Day 37 is replaced as a whole. Days 38 to 45 are PATCHED: the older day from days-38-45.js stays, and blocks are added to it.
   The neighbouring fixes of audit section 4 (Day 36 Test C, Day 38 model answer, Day 43 Test C) are at the end of the file.
   Later weeks live in days-fixes-w3.js, days-fixes-w4.js, ... : see the loader at the very end of this file. */
(function(){
var D = (window.DAYS = window.DAYS || {});

/* ================= DAY 37 (rebuilt) ================= */
D[37] = {title: "Speaking and writing: family and work", level: "Level A2",
intro: "Today you produce German, you do not only read it. You learn 20 useful phrases and a small Describe-it kit, speak with a family conversation, answer interview questions aloud, explain things without knowing their name, and write two texts: one to family and one to a workplace.",
blocks: [
{title: "20 useful phrases", goal: "Goal: say each phrase aloud 3 times. Then cover the English and check yourself. About 20 minutes for the 20 phrases, then about 10 minutes for the new Describe-it kit.", parts: [
 {t: "words", rows: [["Wie war dein Tag?","How was your day?"],["Das tut mir leid.","I am sorry (about that)."],["Das freut mich sehr.","I am very glad."],["Entschuldigung, ich habe mich verspätet.","Sorry, I am late."],["Kannst du mir bitte helfen?","Can you help me please?"],["Hast du Lust, ins Kino zu gehen?","Do you feel like going to the cinema?"],["Ich habe leider keine Zeit.","Unfortunately I have no time."],["Ich melde mich später.","I will get back to you later."],["Bis bald!","See you soon!"],["Gern geschehen.","You are welcome."],["Sehr geehrte Frau Becker,","Dear Ms Becker, (formal)"],["Mit freundlichen Grüßen","Kind regards"],["Vielen Dank für Ihre Nachricht.","Thank you for your message."],["Ich möchte einen Termin vereinbaren.","I would like to arrange an appointment."],["Leider kann ich den Termin nicht wahrnehmen.","Unfortunately I cannot attend the appointment."],["Könnten wir den Termin verschieben?","Could we postpone the appointment?"],["Bitte geben Sie mir kurz Bescheid.","Please let me know briefly."],["Ich bestätige den Termin.","I confirm the appointment."],["Ich freue mich auf Ihre Antwort.","I look forward to your reply."],["Auf Wiederhören.","Goodbye (on the phone)."]]},
 {t: "p", h: "The first 10 are for family and friends (du). The last 10 are formal (Sie) and for work. Learn <i>Hast du Lust, ins Kino zu gehen?</i> as one whole phrase: the rule behind it comes later."},
 {t: "h", h: "New today: the Describe-it kit (about 10 minutes)"},
 {t: "p", h: "Sometimes you do not know a word. Then you explain the thing with the words you do know. This kit is for that. Learn each line as a whole sentence, then use it in Block 3."},
 {t: "h", h: "Kit 1: describe a thing"},
 {t: "words", rows: [["Das ist ein Gerät.","It is a device (a machine)."],["Das ist ein Möbelstück.","It is a piece of furniture."],["Es ist aus Holz, Metall oder Plastik.","It is made of wood, metal or plastic."],["Es hat eine Tür und einen Griff.","It has a door and a handle."],["Es steht in der Küche.","It stands in the kitchen."],["Man benutzt es zum Kochen.","You use it for cooking."],["Man bewahrt Milch darin auf.","You keep milk in it."],["Es sieht aus wie ein Schrank.","It looks like a cupboard."]]},
 {t: "p", h: "<i>bewahrt ... auf</i> is a separable verb: the small part <i>auf</i> goes to the end. The full rule comes on Day 41. For now, learn the sentence as it is."},
 {t: "words", rows: [["das Gerät","device, machine"],["das Möbelstück","piece of furniture"],["das Fach","compartment, shelf"],["der Griff","handle"],["der Knopf","button"],["kühlen","to cool"],["frisch","fresh"],["aufbewahren","to keep, to store"],["benutzen","to use"],["brauchen","to need"]]},
 {t: "h", h: "Kit 2: when a word is missing"},
 {t: "words", rows: [["Ich weiß das Wort nicht, aber ...","I do not know the word, but ..."],["Das ist so etwas wie ...","It is something like ..."],["Wie sagt man ... auf Deutsch?","How do you say ... in German?"],["Meinen Sie ...?","Do you mean ...?"],["Können Sie das bitte erklären?","Can you please explain that?"]]},
 {t: "h", h: "Kit 3: people and flats (words only today)"},
 {t: "words", rows: [["die Wohnung","flat, apartment"],["mieten","to rent (as a tenant)"],["vermieten","to rent out"],["der Mieter","tenant"],["der Vermieter","landlord"],["der Eigentümer","owner"],["die Miete","rent"],["zahlen","to pay"],["der Mietvertrag","rental contract"]]},
 {t: "p", h: "Learn two sentences as chunks: <i>Der Vermieter vermietet die Wohnung.</i> and <i>Die Wohnung gehört dem Eigentümer.</i> (<i>gehören</i> and the Dativ come on Day 53, so do not worry about <i>dem</i> yet.)"}]},
{title: "Family conversation", goal: "Goal: read and say a real family phone call. Recognise only: the Perfekt in it (habe besucht, hat eingeladen) is taught from Day 38, so do not try to build it yet. Today, just understand it and say it aloud.", parts: [
 {t: "text", de: "Mutter: Hallo, Daniel! Wie war dein Tag?<br>Daniel: Hallo, Mama. Ich war lange im Büro. Ich musste viel arbeiten. Und bei dir?<br>Mutter: Ich habe Oma besucht. Sie hat uns zum Essen am Sonntag eingeladen.<br>Daniel: Das freut mich! Um wie viel Uhr?<br>Mutter: Um halb eins. Kannst du pünktlich sein?<br>Daniel: Ja, klar. Soll ich etwas mitbringen?<br>Mutter: Bring bitte Blumen mit.<br>Daniel: Mache ich. Bis Sonntag!", en: "Mother: Hello, Daniel! How was your day? Daniel: Hello, Mum. I was at the office a long time. I had to work a lot. And you? Mother: I visited Grandma. She invited us for lunch on Sunday. Daniel: I am glad! At what time? Mother: At half past twelve. Can you be on time? Daniel: Yes, sure. Should I bring something? Mother: Please bring flowers. Daniel: Will do. See you Sunday!", qs: ["1. Wie war Daniels Tag?","2. Wen hat die Mutter besucht?","3. Um wie viel Uhr ist das Essen?","4. Was soll Daniel mitbringen?"], ans: "1. Er war lange im Büro und musste viel arbeiten. · 2. Die Oma. · 3. Um halb eins. · 4. Blumen."},
 {t: "p", h: "Read the dialogue aloud twice. Then cover Daniel's lines and answer the mother's first question (Wie war dein Tag?) with your own true answer. Use war, hatte or musste."}]},
{title: "Speaking questions", goal: "Goal: 15 minutes interview, 15 minutes Describe-it. Answer aloud, each in 2 to 4 sentences. Pattern: answer + reason + one example. Record yourself if you can.", parts: [
 {t: "h", h: "Part A: interview (15 min)"},
 {t: "list", title: "Questions (answer aloud)", items: ["1. Wo wohnten Sie als Kind?","2. Was machten Sie als Kind gern?","3. Wie viele Personen gibt es in Ihrer Familie?","4. Wo waren Sie gestern? Was mussten Sie tun?","5. Wie sieht ein normaler Tag bei Ihnen aus? Frame: Ich stehe um ... auf. Ich arbeite von ... bis ...","6. Warum möchten Sie in Deutschland arbeiten?","7. Warum interessieren Sie sich für Buchhaltung? Frame: Ich interessiere mich für ..., weil ...","8. Was können Sie gut?","9. Was war schwierig, als Sie Deutsch lernten?","10. Was möchten Sie in fünf Jahren machen?"]},
 {t: "key", h: "<b>Model answers for 1 and 7:</b><br>1. Als Kind wohnte ich in einer kleinen Stadt. Ich spielte viel draußen. Meine Familie hat dort noch ein Haus.<br>7. Ich interessiere mich für Buchhaltung, weil ich gern mit Zahlen arbeite. Außerdem finde ich es wichtig, genau und ordentlich zu sein."},
 {t: "p", h: "Questions 5 and 7 have a frame to copy: learn the frame as a chunk, the rule comes later (Day 41 and Day 54). The Perfekt versions of questions 1, 2 and 4 come back on Day 41 as Stretch."},
 {t: "h", h: "Part B: Describe-it (15 min)"},
 {t: "table", head: ["Task","You need","Taught"], de: [], rows: [["Explain a Kühlschrank","Gerät, Küche, kalt, Essen, Milch, kühlen, frisch, aufbewahren, Tür, Fach","Today, Block 1"],["Explain a Vermieter","Wohnung, mieten, vermieten, Miete, Mieter, Eigentümer, zahlen, Mietvertrag","Today, Block 1"],["Explain an unknown object","The seven questions below, the kit patterns, the repair phrases","Today, Block 1 and below"],["Interview questions","war, wohnte, musste, als, weil, möchte","Days 31 to 35"]]},
 {t: "key", h: "<b>The four rungs.</b> 1. Read or hear a model. 2. Fill a frame. 3. Use five keywords. 4. Say it with nothing. <b>Core</b> = the rung given. <b>Stretch</b> = one rung higher. If a word is missing, it is not your fault: use kit 2 and keep talking in German."},
 {t: "h", h: "Task A: explain what a Kühlschrank is, without the word"},
 {t: "ex", items: [["Das ist ein Gerät. Es steht in der Küche. Es ist groß und hat eine Tür. Es kühlt das Essen. Man bewahrt Milch und Obst darin auf, und sie bleiben frisch.","Rung 1, the model: read it, hear it, say it."]]},
 {t: "q", items: ["Rung 2, frame: Das ist ein ___ (Gerät / Möbelstück). Es steht in ___. Es ist ___ und hat ___. Man bewahrt ___ darin auf.","Rung 3, five keywords: kalt, Essen, Küche, Tür, frisch.","<b>Core:</b> rung 3 (the keywords). <b>Stretch:</b> add a reason with weil (Man braucht es, weil Essen sonst schlecht wird.) and a second use."]},
 {t: "h", h: "Task B: explain what a Vermieter is, without the word"},
 {t: "ex", items: [["Das ist eine Person. Ihr gehört eine Wohnung oder ein Haus. Sie vermietet die Wohnung. Der Mieter wohnt dort und zahlt jeden Monat Miete.","Rung 1, the model: read it, hear it, say it."]]},
 {t: "q", items: ["Rung 2, frame: Das ist eine ___. Ihr / Ihm gehört ___. Er / Sie ___ die Wohnung. Der Mieter zahlt jeden Monat ___.","Rung 3, five keywords: Wohnung, Miete, Mietvertrag, Mieter.","<b>Core:</b> rung 2 (the frame). <b>Stretch:</b> rung 3 (the keywords)."]},
 {t: "key", h: "<b>Read only, do not learn yet (week 7):</b> Ein Vermieter ist jemand, dem die Wohnung gehört und der sie an einen Mieter vermietet. <br>An <i>Eigentümer</i> is the owner of the house. A <i>Vermieter</i> rents it out. Often they are the same person, but not always."},
 {t: "h", h: "Task C: describe an object when you do not know its name"},
 {t: "p", h: "Start with the repair sentence: <b>Ich weiß nicht, wie das heißt, aber ...</b> Then answer the seven questions, as many as you can."},
 {t: "list", title: "The seven questions", items: ["1. What kind of thing is it? Es ist ein Gerät / ein Ding.","2. How big is it, what shape? Es ist klein und rund.","3. What is it made of? Es ist aus Plastik.","4. What parts does it have? Es hat einen Griff und einen Knopf.","5. Where does it stand or lie? Es steht in der Küche.","6. What do you use it for? Man macht Wasser damit heiß.","7. What does it look like? Es sieht aus wie eine Kanne."]},
 {t: "ex", items: [["Ich weiß nicht, wie das heißt, aber es ist ein Gerät in der Küche. Es ist aus Plastik und hat einen Griff und einen Knopf. Man macht Wasser damit heiß. Es sieht aus wie eine Kanne.","Worked example: a Wasserkocher (kettle)."]]},
 {t: "q", items: ["<b>Core:</b> choose an object in your room and say 4 of the 7 points. <b>Stretch:</b> say all 7 points and add one comparison (Es ist so groß wie eine Tasse, nur schwerer)."]}]},
{title: "Write to your family", goal: "Goal: write a friendly message in correct standard German to a family member. About 60 to 80 words.", parts: [
 {t: "write", goal: "Write a message to a family member (Oma, Mutter, Onkel). Thank them for an invitation, tell them how you were last weekend and what you had to do (use war and musste), and tell them one thing from your childhood with als.", starters: ["Liebe Oma, / Lieber Onkel,","vielen Dank für ...","Letztes Wochenende war ich ... und ich musste ...","Als ich klein war, ...","Viele Grüße"], model: "Liebe Oma,<br>vielen Dank für die Einladung am Sonntag! Ich komme gern und bringe Blumen mit. Letztes Wochenende war ich leider sehr müde, denn ich musste viel arbeiten. Als ich ein Kind war, aß ich bei dir immer deinen Kuchen. Ich freue mich schon darauf.<br>Viele Grüße<br>Daniel"}]},
{title: "Write a work email", goal: "Goal: write a short formal email. About 60 to 80 words.", parts: [
 {t: "text", title: "Model", de: "<b>Betreff:</b> Terminbestätigung<br><br>Sehr geehrte Frau Becker,<br><br>vielen Dank für Ihre Nachricht. Ich bestätige den Termin am Mittwoch um 14 Uhr. Könnten Sie mir bitte noch die Adresse schicken? Ich freue mich auf das Gespräch.<br><br>Mit freundlichen Grüßen<br>Daniel Weber", en: "Subject: Confirmation of appointment. Dear Ms Becker, thank you for your message. I confirm the appointment on Wednesday at 14:00. Could you please also send me the address? I look forward to the conversation. Kind regards, Daniel Weber."},
 {t: "write", goal: "Write your own email: confirm an appointment, ask one question, say thank you. Check: Betreff, Sehr geehrte/r ..., 3 content points, Mit freundlichen Grüßen, your name.", starters: ["Betreff: ...","vielen Dank für ...","Ich bestätige ...","Könnten Sie mir bitte ...?"]}]},
{title: "Check and record", goal: "Goal: correct your own texts, speak for one minute without stopping, and score your Describe-it.", parts: [
 {t: "list", title: "Check your two texts for these 6 points", items: ["The verb is in position 2 in main clauses.","ich and er/sie/es have the same Präteritum form (war, hatte, konnte).","Nouns have a capital letter and the right article.","After als and weil the verb is at the end.","Formal email: Sie, Betreff, greeting and closing are all there.","Every sentence ends with a full stop or a question mark."]},
 {t: "list", title: "Record yourself for 1 minute: Mein Alltag", items: ["Wann stehe ich auf und was mache ich am Morgen? (Ich stehe um ... auf.)","Wo arbeite oder lerne ich und von wann bis wann?","Wo war ich gestern und was musste ich tun?","Was möchte ich am Wochenende machen?"]},
 {t: "p", h: "Listen to your recording once. Write down 3 words you were not sure about, and say them 5 times each."},
 {t: "list", title: "Score your Describe-it (Tasks A to C): 0, 1 or 2 points for each line, 10 in total", items: ["Category: did I say what kind of thing it is? (Das ist ein Gerät.)","Function: did I say what it does or what it is for? (Man benutzt es zum ...)","Place or context: did I say where it is or who uses it?","Look or parts: did I say what it looks like or what it has?","Repair: did I keep going in German when a word was missing, without English?"]},
 {t: "key", h: "<b>Core pass: 6 of 10. Stretch pass: 8 of 10.</b> If you scored below 6, do Task A again tomorrow before Day 38 and say it aloud 3 times. A missing word is a gap in the kit, not a failure."}]}
]};

/* ================= WEEK 2 (Days 38 to 44): patches on top of days-38-45.js ================= */
function patch(n, fn){
  try{
    var x = D[n];
    if(x && !x.fx){ fn(x); x.fx = 1; }
  }catch(e){ if(window.console) console.warn("days-fixes: day " + n, e); }
}
function add(x, b, parts){ x.blocks[b - 1].parts = x.blocks[b - 1].parts.concat(parts); }
/* R5: a "say in German" final check from English gets a word bank, so no word is hidden behind English. */
function bank(x, text){
  x.blocks[5].parts.forEach(function(p){
    if(p.t === "q" && /^Final check/.test(p.title || "") && p.items && p.items[0]){ p.items[0] += "<br><b>Word bank:</b> " + text; }
  });
}
var RUBRIC_D = ["Category: did I say what kind of thing it is? (Das ist ein Gerät.)","Function: did I say what it does or what it is for? (Man benutzt es zum ...)","Place or context: did I say where it is or who uses it?","Look or parts: did I say what it looks like or what it has?","Repair: did I keep going in German when a word was missing, without English?"];

/* ---- Day 38: Perfekt with haben ---- */
patch(38, function(x){
  add(x, 1, [
    {t: "h", h: "New today: tell things in order (kit F4)"},
    {t: "p", h: "Learn each line as a whole sentence. Today you will say them in the Perfekt: Zuerst habe ich gekocht. Dann haben wir gegessen."},
    {t: "words", rows: [["Zuerst koche ich.","First I cook."],["Dann essen wir.","Then we eat."],["Danach spielen wir.","After that we play."],["Am Ende tanzen wir.","In the end we dance."],["Plötzlich kommt Anna.","Suddenly Anna comes."]]}
  ]);
  add(x, 2, [
    {t: "h", h: "Four irregular participles to learn as chunks"},
    {t: "key", h: "<b>Not every Partizip II ends in -t.</b> A few very common verbs end in <b>-en</b> and sometimes change the stem. Learn these four as whole chunks today. You learn the full list tomorrow, on Day 39."},
    {t: "table", head: ["Infinitive","Partizip II"], de: [1], rows: [["einladen","eingeladen"],["trinken","getrunken"],["essen","gegessen"],["sehen","gesehen"]]},
    {t: "words", rows: [["Ich habe Freunde eingeladen.","I invited friends."],["Wir haben Tee getrunken.","We drank tea."],["Ich habe Kuchen gegessen.","I ate cake."],["Hast du den Film gesehen?","Did you see the film?"]]}
  ]);
  x.blocks[3].goal = "Goal: understand a written chat between friends in standard German. eingeladen is an irregular Partizip II: you meet it in Block 2 today, together with three other common ones.";
  add(x, 4, [
    {t: "h", h: "Core: accept or decline an invitation (5 min)"},
    {t: "key", h: "<b>Pre-flight:</b> everything you need is in the chat above and in the Day 37 phrases (Ich habe leider keine Zeit. Soll ich etwas mitbringen?). No new grammar."},
    {t: "q", items: ["1. Accept: Lena invites you to her party on Saturday at 18:00. Say 3 sentences: thank her, say you will come, ask what to bring.","2. Decline: say 3 sentences: thank her, say you have no time, give a reason with muss (for example: Ich muss arbeiten)."], ans: "1. Vielen Dank für die Einladung! Ich komme gern. Soll ich etwas mitbringen? · 2. Danke für die Einladung. Leider habe ich keine Zeit. Ich muss arbeiten."},
    {t: "h", h: "Stretch: describe a party object without its name (10 min, Describe-it kit from Day 37)"},
    {t: "key", h: "<b>Pre-flight:</b> Das ist ... / Man bringt es ... mit / Man schenkt es ... come from Day 37 and from today's words (schenken, mitbringen, Geburtstag, Party, Gast, Uhr). The ladder is the same as on Day 37: model, frame, five keywords."},
    {t: "ex", items: [["Das ist ein Ding für einen Freund. Es ist oft klein. Man bringt es zu einer Party mit. Man schenkt es zum Geburtstag.","Rung 1, the model: it is a Geschenk (a present). Read it, hear it, say it."]]},
    {t: "q", items: ["Rung 2, frame: Das ist ein ___ für einen ___. Man bringt es zu ___ mit. Man schenkt es zum ___.","Rung 3, five keywords for a second object: Papier, schreiben, Gast, Party, Uhr. Explain it aloud. (It is an Einladung.)","<b>Core:</b> do the invitation task above. <b>Stretch:</b> the second object at rung 3. If a word is missing, say: Ich weiß das Wort nicht, aber ..."], ans: "Possible answer: Das ist ein Papier oder eine Nachricht. Man schreibt es für die Gäste. Es sagt, wann die Party ist."}
  ]);
  bank(x, "Kuchen, feiern, bezahlen, Rechnung, abholen, Gäste, tanzen, den ganzen Abend.");
});

/* ---- Day 39: Perfekt with haben, irregular verbs ---- */
patch(39, function(x){
  add(x, 1, [
    {t: "h", h: "New today: ordering food (kit)"},
    {t: "words", rows: [["Ich möchte bitte bestellen.","I would like to order, please."],["Ich nehme die Suppe.","I will have the soup."],["Was können Sie empfehlen?","What can you recommend?"],["Das Gericht besteht aus Fleisch und Salat.","The dish consists of meat and salad."],["Es schmeckt sehr lecker.","It tastes very good."],["Die Rechnung, bitte.","The bill, please."]]},
    {t: "p", h: "<i>besteht aus</i> is a chunk today: you learn how it works on Day 52. Use it to say what a dish is made of."}
  ]);
  add(x, 4, [
    {t: "h", h: "Core: order food and tell about a restaurant visit (5 min)"},
    {t: "key", h: "<b>Pre-flight:</b> the six chunks from Block 1, the 20 words, and the irregular Partizip II from Block 2. Nothing else is needed."},
    {t: "q", items: ["1. Say aloud: you want to order, you take the soup, you ask for the bill.","2. Say 4 sentences in the Perfekt about a meal: what you ate, what you drank, what the waiter brought, who paid."], ans: "1. Ich möchte bitte bestellen. Ich nehme die Suppe. Die Rechnung, bitte. · 2. Gestern habe ich im Restaurant gegessen. Ich habe eine Suppe genommen und Wasser getrunken. Der Kellner hat uns Brot gebracht. Ich habe die Rechnung bezahlt."},
    {t: "h", h: "Stretch: describe a dish you cannot name (10 min, kit 2 from Day 37)"},
    {t: "key", h: "<b>Pre-flight:</b> Das ist ein Gericht / Es besteht aus ... / Man isst es ... / Ich weiß das Wort nicht, aber ... Words: Suppe, Brot, Salat, Fleisch, warm, kalt."},
    {t: "ex", items: [["Ich weiß das Wort nicht, aber es ist ein Gericht. Es besteht aus Fleisch und Salat. Man isst es warm oder kalt. Es sieht aus wie ein Brot.","Rung 1, the model: read it, hear it, say it."]]},
    {t: "q", items: ["Rung 2, frame: Ich weiß das Wort nicht, aber es ist ein ___. Es besteht aus ___ und ___. Man isst es ___.","Rung 3, five keywords: Brot, Fleisch, Salat, warm, Restaurant.","<b>Core:</b> the ordering task above. <b>Stretch:</b> a dish at rung 3, starting with the repair sentence."]}
  ]);
  bank(x, "essen, Suppe, trinken, Wasser, sehen, Speisekarte, schreiben, Brief, helfen.");
});

/* ---- Day 40: Perfekt with sein ---- */
patch(40, function(x){
  add(x, 4, [
    {t: "h", h: "Core: tell a 60-second trip aloud (5 min)"},
    {t: "key", h: "<b>Pre-flight:</b> the verbs in the Perfekt table in Block 2 and the 20 words. Choose haben or sein for each verb before you say it."},
    {t: "q", items: ["Say 5 sentences about a trip: where you went, how you travelled, when you arrived, where you stayed, what you did. Use sein with at least 3 verbs and haben with at least 1."], ans: "Possible answer: Ich bin nach Berlin gefahren. Ich bin mit dem Zug gereist. Ich bin um elf Uhr angekommen. Ich bin eine Nacht im Hotel geblieben. Ich habe die Stadt gesehen."},
    {t: "h", h: "Stretch: explain a Fahrkarte without the word (10 min, Describe-it kit)"},
    {t: "key", h: "<b>Pre-flight:</b> Das ist ... / Man kauft es ... / Man braucht es für ... (Day 37). Words: Bahnhof, Zug, Papier, kaufen, brauchen. The last line of the Stretch is a chunk: dürfen and ohne come later."},
    {t: "ex", items: [["Das ist ein Papier oder eine Karte. Man kauft es am Bahnhof. Man braucht es für den Zug.","Rung 1, the model: read it, hear it, say it."]]},
    {t: "q", items: ["Rung 2, frame: Das ist ein ___ oder eine ___. Man kauft es am ___. Man braucht es für den ___.","Rung 3, five keywords: Papier, Bahnhof, Zug, kaufen, brauchen.","<b>Core:</b> the 60-second trip above. <b>Stretch:</b> the Fahrkarte at rung 3, and add the chunk: Ohne diese Karte darf man nicht fahren."]}
  ]);
  bank(x, "Kino, gehen, Berlin, fahren, ankommen, neun Uhr, bleiben, zu Hause, aufwachen, spät.");
});

/* ---- Day 41: separable verbs ---- */
patch(41, function(x){
  add(x, 2, [
    {t: "h", h: "Remember aufbewahren from Day 37?"},
    {t: "ex", items: [["Man bewahrt Milch im Kühlschrank auf.","You keep milk in the fridge. aufbewahren is separable: bewahrt ... auf, the same rule as steht ... auf."]]}
  ]);
  add(x, 4, [
    {t: "h", h: "Stretch: the Perfekt versions of the Day 37 interview questions (10 min)"},
    {t: "key", h: "<b>Pre-flight:</b> the Perfekt with haben (Days 38 and 39) and with sein (Day 40), and separable verbs (today). One new chunk: aufwachsen, ich bin ... aufgewachsen (it takes sein)."},
    {t: "words", rows: [["Wo sind Sie aufgewachsen?","Where did you grow up?"],["Ich bin in einer kleinen Stadt aufgewachsen.","I grew up in a small town."],["Was haben Sie gestern gemacht?","What did you do yesterday?"],["Gestern habe ich eingekauft und meine Mutter angerufen.","Yesterday I went shopping and called my mother."]]},
    {t: "q", items: ["Frame for question 1: Ich bin in ___ aufgewachsen. Als Kind habe ich viel ___.","Frame for question 2: Gestern bin ich um ___ aufgestanden. Ich habe ___ und ___.","<b>Core:</b> describe your day, the present and the Perfekt (the homework below). <b>Stretch:</b> answer both questions aloud with the frames."], ans: "Possible answers: Ich bin in einer kleinen Stadt aufgewachsen. Als Kind habe ich viel gespielt. · Gestern bin ich um sieben Uhr aufgestanden. Ich habe eingekauft und meine Mutter angerufen."}
  ]);
  bank(x, "aufstehen, anfangen, Kurs, zurückrufen, einkaufen, mitbringen, Blumen, später.");
});

/* ---- Day 42: phone calls ---- */
patch(42, function(x){
  add(x, 1, [
    {t: "h", h: "New today: when you do not understand (kit F3 and D7)"},
    {t: "words", rows: [["Wie bitte?","Pardon? (I did not understand)"],["Ich verstehe das Wort nicht.","I do not understand the word."],["Wie schreibt man das?","How do you spell that?"],["Meinen Sie ...?","Do you mean ...?"],["Habe ich Sie richtig verstanden? Sie möchten ...","Did I understand you correctly? You would like ..."],["Bis wann soll das fertig sein?","By when should it be ready?"]]}
  ]);
  add(x, 3, [
    {t: "q", title: "Practice 4: when you do not understand (kit F3 and D7)", items: ["1. The caller says a long word and you did not catch it. What do you say?","2. You want to check that the caller needs the report on Friday. What do you say?","3. You do not know the word the caller used. What do you say?","4. You want to know the deadline. What do you say?"], ans: "1. Wie bitte? Könnten Sie das bitte wiederholen? Wie schreibt man das? · 2. Habe ich Sie richtig verstanden? Sie möchten den Bericht am Freitag. · 3. Ich verstehe das Wort nicht. Können Sie das bitte erklären? · 4. Bis wann soll das fertig sein?"},
    {t: "q", title: "Stretch: ask for a word to be spelled and explained", items: ["Role-play: the caller says Ich rufe wegen der Zahlungserinnerung an. You do not know the word. Ask for it to be spelled, ask for an explanation, and check with Meinen Sie ...? <b>Core:</b> items 1 to 4 above. <b>Stretch:</b> this role-play."], ans: "Possible answer: Wie bitte? Wie schreibt man das? Ich verstehe das Wort nicht. Können Sie das bitte erklären? Meinen Sie eine Nachricht über eine Rechnung?"}
  ]);
  bank(x, "ausrichten, buchstabieren, erreichen, zurückrufen, verbinden, einen Moment.");
});

/* ---- Day 43: review ---- */
patch(43, function(x){
  add(x, 3, [
    {t: "h", h: "Describe-it check (not scored in the 36 points)"},
    {t: "key", h: "<b>Pre-flight:</b> all the words are from Day 37, Day 38 and Day 40. Score each item 0 to 2 for category, function and place or look (maximum 6). Core = use the keywords. Stretch = say it again with no keywords."},
    {t: "q", items: ["1. Explain a thing with only these keywords: kalt, Essen, Küche, Tür.","2. Explain a person with only these keywords: Wohnung, Miete, Mietvertrag.","3. Explain a thing with only these keywords: Papier, Bahnhof, Zug, kaufen."], ans: "1 is the Kühlschrank: Das ist ein Gerät in der Küche. Es ist kalt und hat eine Tür. Man bewahrt Essen darin auf. · 2 is the Vermieter: Das ist eine Person. Ihr gehört eine Wohnung. Sie vermietet sie, und der Mieter zahlt Miete. · 3 is the Fahrkarte: Das ist ein Papier oder eine Karte. Man kauft es am Bahnhof und braucht es für den Zug."}
  ]);
});

/* ---- Day 44: speaking and writing ---- */
patch(44, function(x){
  add(x, 1, [
    {t: "p", h: "Learn <i>Ich rufe wegen des Termins an.</i> as one whole phrase: <i>wegen des</i> is a Genitiv structure you learn on Day 137. <i>Könnten Sie ...</i> is a fixed polite phrase for now."}
  ]);
  x.blocks[2].goal = "Goal: 15 minutes for the questions, then 15 minutes for the Describe-it loop at the bottom of this block. Answer aloud, each in 2 to 4 sentences. Pattern: answer + reason + one example. Record yourself if you can.";
  add(x, 3, [
    {t: "h", h: "Part B: Describe-it loop 2 (15 min, a first recording)"},
    {t: "key", h: "<b>Pre-flight:</b> Kühlschrank and Vermieter (Day 37), Fahrkarte (Day 40), the phone phrases (Day 42), and one object in your own room."},
    {t: "q", items: ["<b>Core, rung 3 (five keywords each):</b> 1. Kühlschrank: kalt, Essen, Küche, Tür, frisch. 2. Vermieter: Wohnung, Miete, Mietvertrag, Mieter. 3. One object in your room: say what it is, where it is and what you use it for.","<b>Phone role-play:</b> a caller uses a word you do not know. Say: Wie bitte? Ich verstehe das Wort nicht. Meinen Sie ...?","<b>Stretch, rung 4 (nothing to read):</b> say all three objects again with no keywords. Record yourself."]}
  ]);
  add(x, 6, [
    {t: "list", title: "Also record 1 minute: Describe-it", items: ["Kühlschrank, Vermieter and one object in your room, with no keywords (rung 4)."]},
    {t: "list", title: "Score your Describe-it: 0, 1 or 2 points for each line, 10 in total", items: RUBRIC_D},
    {t: "key", h: "<b>Core pass: 6 of 10. Stretch pass: 8 of 10.</b> If you scored below 6, do the three objects again tomorrow before Day 45 and say each aloud 3 times."}
  ]);
});

/* ================= WEEK 3 (Days 45 to 51): Day 45 is here, Days 46 to 51 are in days-fixes-w3.js ================= */

/* ---- Day 45: weil and dass ---- */
patch(45, function(x){
  add(x, 1, [
    {t: "h", h: "New today: say what you think (kit F1)"},
    {t: "p", h: "Learn each line as a whole sentence. <i>Ich finde, dass ...</i> and <i>weil</i> you learn in Block 2 today. <i>Meiner Meinung nach</i> and <i>Ein Grund dafür ist</i> are chunks for now: after <i>Meiner Meinung nach</i> the verb stays in position 2 (<i>Meiner Meinung nach ist das wichtig.</i>). The grammar behind both comes later."},
    {t: "words", rows: [["Ich finde, dass das wichtig ist.","I think that this is important."],["Meiner Meinung nach ist das richtig.","In my opinion that is right."],["Ich denke das, weil ...","I think that because ..."],["Zum Beispiel ...","For example ..."],["Ein Grund dafür ist die Zeit.","One reason for it is time."],["Man braucht es, weil ...","You need it because ..."]]}
  ]);
  add(x, 4, [
    {t: "h", h: "Core: three reasons without preparing (5 min)"},
    {t: "key", h: "<b>Pre-flight:</b> weil and dass (today, Block 2), the verb at the end (you saw it with als and weil on Days 35 and 37), and the words you need: Deutsch, Ausbildung, früh, Kurs (Days 31 to 41). Nothing else is needed."},
    {t: "q", items: ["Rung 2, frames: Ich lerne Deutsch, weil ... · Ich stehe früh auf, weil ... · Ich möchte eine Ausbildung machen, weil ...","Rung 3, five keywords for each answer: 1. Deutsch: arbeiten, Deutschland, Ausbildung, möchte. 2. früh: Kurs, acht Uhr, anfangen. 3. Ausbildung: Zahlen, Buchhaltung, gern.","<b>Core:</b> answer the three Warum questions aloud with weil, one sentence each, with the keywords. Do not write first."], ans: "Possible answers: Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte. · Ich stehe früh auf, weil der Kurs um acht Uhr anfängt. · Ich möchte eine Ausbildung machen, weil ich gern mit Zahlen arbeite."},
    {t: "h", h: "Stretch: say why a thing is useful (10 min, Describe-it kit from Day 37)"},
    {t: "key", h: "<b>Pre-flight:</b> Man braucht es / Man bewahrt ... darin auf (Day 37), weil with the verb at the end (today). One chunk: <i>sonst</i> means otherwise. Learn <i>Man braucht ihn, weil Essen sonst schlecht wird.</i> as a whole sentence."},
    {t: "ex", items: [["Ein Kühlschrank ist wichtig, weil man darin Essen aufbewahrt. Man braucht ihn auch, weil Essen sonst schlecht wird.","Rung 1, the model: read it, hear it, say it."]]},
    {t: "q", items: ["Rung 2, frame: Ein ___ ist wichtig, weil man ___. Man braucht es auch, weil ___.","Rung 3, say the same for these objects, with the keywords: Mietvertrag (Wohnung, Miete, Vermieter) and Wecker (aufstehen, pünktlich, Kurs).","<b>Core:</b> the three Warum questions above. <b>Stretch:</b> the Kühlschrank with two reasons, then one more object at rung 3. If a word is missing, say: Ich weiß das Wort nicht, aber ..."], ans: "Possible answers: Ein Mietvertrag ist wichtig, weil die Wohnung dem Vermieter gehört und man jeden Monat Miete zahlt. · Ein Wecker ist wichtig, weil man pünktlich zum Kurs kommen muss."}
  ]);
  bank(x, "zu Hause bleiben, krank, recht haben, regnen, sich freuen, kommen, arbeiten müssen.");
});

/* ================= NEIGHBOURING FIXES (audit section 4): Day 36, Day 38 model, Day 43 ================= */
function patch2(n, fn){
  try{
    var x = D[n];
    if(x && !x.fx2){ fn(x); x.fx2 = 1; }
  }catch(e){ if(window.console) console.warn("days-fixes: day " + n + " (neighbour fix)", e); }
}

/* Day 36: Test C tested Perfekt vs Präteritum before the Perfekt is taught (Days 38 to 40). It is replaced by 5 als/wenn and time items. Still 38 points. */
patch2(36, function(x){
  x.blocks[2].parts.forEach(function(p, i, arr){
    if(p.t === "q" && /^Test C/.test(p.title || "")){
      arr[i] = {t: "q", title: "Test C: als, wenn and time words (5 points)", items: ["1. ___ ich gestern ins Büro kam, war der Chef schon da.","2. Immer ___ er Zeit hatte, besuchte er seine Oma.","3. Die Besprechung beginnt ___ halb zehn.","4. Das Büro ist ___ 8 ___ 16 Uhr geöffnet.","5. Ich rufe Sie ___ drei Uhr zurück."], ans: "1. Als · 2. wenn · 3. um · 4. von ... bis · 5. gegen"};
    }
  });
});

/* Day 38: the homework says regular verbs only, so the model answer must not contain an irregular participle. */
patch2(38, function(x){
  x.blocks[5].parts.forEach(function(p){
    if(p.t === "write" && p.model){ p.model = p.model.replace("Tee getrunken", "Tee gekocht"); }
  });
});

/* Day 43: Test C moves here, because the Perfekt has been taught on Days 38 to 40. It is counted on its own, apart from the week check. */
patch2(43, function(x){
  add(x, 3, [
    {t: "q", title: "Test C (moved here from Day 36): what is natural when you speak to a friend? (5 points, counted on its own)", items: ["1. Ich (arbeitete / habe gearbeitet) gestern.","2. Ich (war / bin gewesen) gestern müde.","3. Wir (hatten / haben gehabt) viel Zeit.","4. Sie (kaufte / hat gekauft) ein Brot.","5. Ich (musste / habe gemusst) lange warten."], ans: "1. habe gearbeitet · 2. war · 3. hatten · 4. hat gekauft · 5. musste"},
    {t: "key", h: "<b>Why it is here:</b> on Day 36 the Perfekt was not taught yet. Now you know it from Days 38 to 40. Rule of thumb for speaking: sein, haben and modals stay in the Präteritum (war, hatte, musste). Most other verbs use the Perfekt (habe gearbeitet, hat gekauft)."}
  ]);
});
})();

/* ================= LOADER FOR LATER WEEKS ================= */
/* days-fixes-w3.js, days-fixes-w4.js, ... are loaded one after the other, right here, before day.html shows the page.
   Each file is optional: loading stops at the first one that does not exist. Each file patches its own days. */
(function(){
  for(var w = 3; w <= 40; w++){
    try{
      var r = new XMLHttpRequest();
      r.open("GET", "days-fixes-w" + w + ".js?t=" + Date.now(), false);
      r.send();
      if(r.status !== 200 || !r.responseText){ break; }
      var s = document.createElement("script");
      s.text = r.responseText;
      document.head.appendChild(s);
    }catch(e){
      if(window.console) console.warn("days-fixes loader: week " + w, e);
      break;
    }
  }
})();
