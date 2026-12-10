/* days-fixes-w3.js: Week 3 (Days 46 to 51) patched on top of days-46-48.js and days-49-51.js.
   Loaded automatically at the end of days-fixes.js. Day 45 is patched in days-fixes.js itself.
   Source of every change: CURRICULUM_AUDIT_DAYS_37_240.md (section 5, week 3, and rules R1 to R6).
   The older day stays and blocks are added to it. Level labels for Days 46 to 51 follow the roadmap (A2 until Day 79). */
(function(){
var D = (window.DAYS = window.DAYS || {});
function patch(n, fn){
  try{
    var x = D[n];
    if(x && !x.fxw3){ fn(x); x.fxw3 = 1; }
  }catch(e){ if(window.console) console.warn("days-fixes-w3: day " + n, e); }
}
function add(x, b, parts){ x.blocks[b - 1].parts = x.blocks[b - 1].parts.concat(parts); }
/* R5: a "say in German" final check from English gets a word bank. */
function bank(x, text){
  x.blocks[5].parts.forEach(function(p){
    if(p.t === "q" && /^Final check/.test(p.title || "") && p.items && p.items[0]){ p.items[0] += "<br><b>Word bank:</b> " + text; }
  });
}
var RUBRIC_D = ["Category: did I say what kind of thing it is? (Das ist ein Gerät.)","Function: did I say what it does or what it is for? (Man benutzt es zum ...)","Place or context: did I say where it is or who uses it?","Look or parts: did I say what it looks like or what it has?","Repair: did I keep going in German when a word was missing, without English?"];

/* ---- Day 46: wenn, with a preview of the relative-clause pattern ---- */
patch(46, function(x){
  x.level = "Level A2";
  add(x, 1, [
    {t: "h", h: "New today: a pattern you will meet again (5 chunks)"},
    {t: "p", h: "Learn these as whole sentences. You know the trick from weil and wenn: the verb goes to the end. The small word <i>das</i> or <i>die</i> after the comma says what the thing is. The rule behind it comes on Day 73. Today you only use the five chunks."},
    {t: "words", rows: [["Es ist ein Gerät, das Essen kühlt.","It is a device that cools food."],["Es ist ein Gerät, das Wäsche wäscht.","It is a device that washes clothes."],["Es ist ein Gerät, das Brot schneidet.","It is a device that cuts bread."],["Das ist eine Person, die Wohnungen vermietet.","That is a person who rents out flats."],["Das ist eine Person, die mit Zahlen arbeitet.","That is a person who works with numbers."]]},
    {t: "words", rows: [["die Wäsche","laundry"],["waschen","to wash"],["schneiden","to cut"]]}
  ]);
  add(x, 4, [
    {t: "h", h: "Core: three promises and three conditions (5 min)"},
    {t: "key", h: "<b>Pre-flight:</b> wenn with the verb at the end (Block 2 today), the weil pattern (Day 45), and the words Feierabend, ankommen, Zeit, regnen, Verspätung, Bescheid sagen (Block 1 and earlier days). Nothing else is needed."},
    {t: "q", items: ["Promises, frame: Ich rufe dich an, wenn ___. · Ich sage Bescheid, wenn ___. · Ich helfe dir, wenn ___.","Conditions, frame: Wenn es regnet, ___. · Wenn der Zug Verspätung hat, ___. · Wenn ich müde bin, ___.","<b>Core:</b> say three promises and three conditions aloud. Finish each frame in your own way. Do not write first."], ans: "Possible answers: Ich rufe dich an, wenn ich Feierabend habe. · Ich sage Bescheid, wenn ich ankomme. · Ich helfe dir, wenn ich Zeit habe. · Wenn es regnet, bleiben wir zu Hause. · Wenn der Zug Verspätung hat, komme ich später. · Wenn ich müde bin, schlafe ich früh."},
    {t: "h", h: "Stretch: finish the sentence from a verb cue (10 min, Describe-it kit from Day 37)"},
    {t: "key", h: "<b>Pre-flight:</b> the five chunks from Block 1 and the kit sentences from Day 37 (Das ist ein Gerät. Man benutzt es zum Kochen.). The verb goes last, as with wenn."},
    {t: "ex", items: [["Es ist ein Gerät, das Essen kühlt.","Rung 1, the model: read it, hear it, say it."]]},
    {t: "q", items: ["Rung 2, frame: Es ist ein Gerät, das ___ ___. (verb: waschen, thing: Wäsche)","Rung 3, verb cues only: kühlen · waschen · schneiden. Say a whole sentence for each: Es ist ein Gerät, das ... If a word is missing, say: Ich weiß das Wort nicht, aber ...","<b>Core:</b> the promises and conditions above. <b>Stretch:</b> the three sentences from verb cues."], ans: "Es ist ein Gerät, das Essen kühlt. · Es ist ein Gerät, das Wäsche wäscht. · Es ist ein Gerät, das Brot schneidet."}
  ]);
  bank(x, "regnen, zu Hause bleiben, anrufen, Feierabend, helfen, Zeit haben, kommen, umziehen.");
});

/* ---- Day 47: obwohl, with polite disagreement (kit F2) ---- */
patch(47, function(x){
  x.level = "Level A2";
  add(x, 1, [
    {t: "h", h: "New today: disagree politely (kit F2)"},
    {t: "p", h: "Learn each line as a whole sentence. Use the <i>Sie</i> form with people at work and the <i>du</i> form with friends."},
    {t: "words", rows: [["Da bin ich anderer Meinung.","I have a different opinion about that."],["Das stimmt, aber ...","That is true, but ..."],["Ich sehe das ein bisschen anders.","I see it a little differently."],["Da haben Sie recht, aber ...","You are right about that, but ... (formal)"],["Da hast du recht, aber ...","You are right about that, but ... (friends)"]]}
  ]);
  add(x, 4, [
    {t: "h", h: "Core: an opinion with a contrast (5 min)"},
    {t: "key", h: "<b>Pre-flight:</b> Meiner Meinung nach and Ich finde, dass (Block 2 today), obwohl with the verb at the end (today), and weil (Day 45). Nothing else is needed."},
    {t: "q", items: ["Frame: Meiner Meinung nach ist ___ besser als ___. Obwohl ___, ___.","Topics (choose one): Zug oder Auto · Stadt oder Dorf · Ausbildung oder Studium.","<b>Core:</b> say your opinion on one topic in 3 sentences, with one obwohl clause. Do not write first."], ans: "Possible answer: Meiner Meinung nach ist der Zug besser als das Auto. Obwohl das Auto schneller ist, stehe ich oft im Stau. Ich finde, dass man im Zug entspannen kann."},
    {t: "h", h: "Stretch: disagree politely in a one-minute exchange (10 min)"},
    {t: "key", h: "<b>Pre-flight:</b> the five F2 lines from Block 1, the opinion phrases from Block 2, and obwohl. Read the first line aloud, then answer it. If you have a partner, take turns. If you are alone, answer aloud and record yourself."},
    {t: "ex", items: [["Eine Ausbildung ist besser als ein Studium.","Rung 1, the model answer: Das stimmt, aber ich sehe das ein bisschen anders. Ich finde, dass ein Studium auch Vorteile hat, obwohl es lange dauert."]]},
    {t: "q", items: ["Rung 2, frame: Da bin ich anderer Meinung. Ich finde, dass ___, weil ___.","Rung 3, keywords: Auto, teuer, Stau, Zug, günstig. Answer the line: Mit dem Auto fahren ist immer besser.","<b>Core:</b> the opinion with a contrast above. <b>Stretch:</b> the exchange. Keep it polite: Da haben Sie recht, aber ..."], ans: "Possible answer: Da bin ich anderer Meinung. Ich finde, dass der Zug günstiger ist, weil man kein Benzin bezahlt. Man steht auch nicht im Stau."}
  ]);
  bank(x, "arbeiten gehen, krank, regnen, spazieren gehen, wichtig, anders, sich treffen, vorschlagen.");
});

/* ---- Day 48: Ausbildung and job words, with the first job-role definitions (D3) ---- */
patch(48, function(x){
  x.level = "Level A2";
  add(x, 1, [
    {t: "h", h: "New today: say what a person does at work"},
    {t: "p", h: "Learn each line as a whole sentence. You use them to explain a job without saying its name. <i>bei den Steuern</i> is a chunk for now: the Dativ comes on Day 53."},
    {t: "words", rows: [["Der Buchhalter arbeitet mit Zahlen.","The bookkeeper works with numbers."],["Er schreibt Rechnungen.","He writes invoices."],["Die Kauffrau arbeitet im Büro.","The office clerk works in the office."],["Sie plant Termine.","She plans appointments."],["Der Steuerberater hilft bei den Steuern.","The tax advisor helps with taxes."]]},
    {t: "words", rows: [["der Buchhalter / die Buchhalterin","bookkeeper"],["die Steuer","tax"],["planen","to plan"]]}
  ]);
  add(x, 4, [
    {t: "h", h: "Core: your route to an Ausbildung in four sentences (5 min)"},
    {t: "key", h: "<b>Pre-flight:</b> the job words from Block 1 and the table in Block 2, wenn (Day 46) and the Zuerst ... Dann ... chunks (Day 38). Nothing else is needed."},
    {t: "q", items: ["Frame: Ich möchte ___ werden. Zuerst ___. Dann ___. Wenn ___, ___.","<b>Core:</b> say four sentences aloud. Choose a job from the table. Say what you do first, what you do next, and what happens if you get a place. Do not write first."], ans: "Possible answer: Ich möchte Steuerfachangestellte werden. Zuerst mache ich die B2-Prüfung. Dann bewerbe ich mich bei Kanzleien. Wenn ich eine Stelle bekomme, beginnt die Ausbildung."},
    {t: "h", h: "Stretch: explain a job without its name (10 min, Describe-it kit)"},
    {t: "key", h: "<b>Pre-flight:</b> the five lines from Block 1 and the Describe-it kit from Day 37 (Das ist eine Person. Er / Sie ...). If you have a partner, say it and let them guess the job. If you are alone, record it and guess tomorrow."},
    {t: "ex", items: [["Das ist eine Person. Sie arbeitet in einer Kanzlei. Sie arbeitet mit Zahlen und schreibt Rechnungen. Sie hilft bei den Steuern.","Rung 1, the model: it is a Steuerfachangestellte. Read it, hear it, say it."]]},
    {t: "q", items: ["Rung 2, frame: Das ist eine Person. Er / Sie arbeitet in ___. Er / Sie ___ mit ___ und ___.","Rung 3, five keywords: Bank, Kunden, Konto, beraten, Geld. Explain the job aloud. (It is a Bankkauffrau.)","<b>Core:</b> the route above. <b>Stretch:</b> the job at rung 3. If a word is missing, say: Ich weiß das Wort nicht, aber ..."], ans: "Possible answer: Das ist eine Person. Sie arbeitet in einer Bank. Sie spricht mit Kunden und hilft bei Konto und Geld."}
  ]);
  bank(x, "Ausbildung, Zahlen, drei Jahre, Betrieb, Berufsschule, Prüfung bestehen, Abschluss, Beruf.");
});

/* ---- Day 49: Nebensätze mixed, ob and indirect questions, with a preview of um ... zu (D5) ---- */
patch(49, function(x){
  x.level = "Level A2";
  add(x, 1, [
    {t: "h", h: "New today: a pattern you will meet again (5 chunks)"},
    {t: "p", h: "Learn these as whole sentences. <i>um ... zu</i> says what something is for or what you do it for. The second part, <i>zu</i> with the verb, goes to the end. The rule comes on Day 84. Today you only use the chunks."},
    {t: "words", rows: [["Man benutzt es, um Essen zu kühlen.","You use it to cool food."],["Man benutzt es, um Belege zu sortieren.","You use it to sort receipts."],["Man braucht es, um Termine zu planen.","You need it to plan appointments."],["Man benutzt es, um Wasser heiß zu machen.","You use it to heat water."],["Ich lerne Deutsch, um eine Ausbildung zu machen.","I learn German in order to do an apprenticeship."]]}
  ]);
  add(x, 4, [
    {t: "h", h: "Core: polite questions and three ways to say why (5 min)"},
    {t: "key", h: "<b>Pre-flight:</b> ob and question words at the end of a clause (Block 2 today), weil and dass (Day 45), wenn (Day 46), and the workplace words in Block 1. Nothing else is needed."},
    {t: "q", items: ["<b>Polite indirect questions.</b> Ask three, aloud: Können Sie mir sagen, wo ___? · Können Sie mir sagen, wann ___? · Wissen Sie, ob ___?","<b>Three ways to say why.</b> Answer Warum lernst du jeden Tag Deutsch? in three ways: 1. with weil. 2. with Ich finde, dass ... 3. with wenn.","<b>Core:</b> the three polite questions and the three answers. Do not write first."], ans: "Possible answers: Können Sie mir sagen, wo die Kantine ist? · Können Sie mir sagen, wann die Besprechung anfängt? · Wissen Sie, ob Herr Roth heute da ist? · 1. Ich lerne jeden Tag Deutsch, weil ich eine Ausbildung machen möchte. · 2. Ich finde, dass Übung sehr wichtig ist. · 3. Wenn ich nicht übe, vergesse ich Wörter."},
    {t: "h", h: "Stretch: say what a thing is for with um ... zu (10 min, Describe-it kit)"},
    {t: "key", h: "<b>Pre-flight:</b> the five chunks from Block 1 and the Day 37 kit (Man benutzt es zum Kochen.). Learn the model as one sentence."},
    {t: "ex", items: [["Man benutzt es, um Essen zu kühlen.","Rung 1, the model: it is a Kühlschrank. Read it, hear it, say it."]]},
    {t: "q", items: ["Rung 2, frame: Man benutzt es, um ___ zu ___. (objects: Wecker, Mietvertrag, Rechnung)","<b>Core:</b> the polite questions above. <b>Stretch:</b> one um ... zu sentence for each of the three objects, using the frame."], ans: "Possible answers: Man benutzt einen Wecker, um pünktlich aufzustehen. · Man braucht einen Mietvertrag, um eine Wohnung zu mieten. · Man schreibt eine Rechnung, um Geld zu bekommen. (aufzustehen is a chunk today: the zu goes inside the separable verb.)"}
  ]);
  bank(x, "Kantine, wissen, wo, ob, da sein, müde, schlecht schlafen, früh aufstehen müssen, regnen, spazieren gehen.");
});

/* ---- Day 50: week review ---- */
patch(50, function(x){
  x.level = "Level A2";
  add(x, 1, [
    {t: "h", h: "Spiral: Describe-it words, meaning to word (not scored)"},
    {t: "key", h: "<b>Pre-flight:</b> all four words are from Day 37, Day 40 and Day 38. Say the word with its article."},
    {t: "q", items: ["1. Man bewahrt Milch darin auf. Es hat eine Tür. Was ist das?","2. Das ist eine Person. Ihr gehört eine Wohnung. Sie vermietet sie. Wer ist das?","3. Das ist ein Papier. Man kauft es am Bahnhof und braucht es für den Zug. Was ist das?","4. Man schreibt es für die Gäste. Es sagt, wann die Party ist. Was ist das?"], ans: "1. der Kühlschrank · 2. der Vermieter · 3. die Fahrkarte · 4. die Einladung"}
  ]);
  add(x, 3, [
    {t: "h", h: "Not scored in the 36 points: error log and rewrite"},
    {t: "key", h: "<b>Pre-flight:</b> weil, dass, wenn, obwohl, ob (Days 45 to 49) and zum Beispiel (Day 45). Core: correct 3 mistakes. Stretch: make 3 old answers richer."},
    {t: "q", items: ["<b>Core:</b> take 3 mistakes from your error log or from this week's homework. Write the wrong sentence and the correct one, then say the correct one aloud 3 times. If you have no error log yet, use these three: 1. Ich weiß nicht, wenn der Kurs anfängt. 2. Wenn ich bin müde, schlafe ich früh. 3. Ich habe nach Hause gegangen.","<b>Stretch:</b> take 3 old answers (for example from Day 37 or Day 44) and add a reason with weil and an example with zum Beispiel. Old: Ich lerne Deutsch. New: Ich lerne Deutsch, weil ich arbeiten möchte. Zum Beispiel möchte ich in einer Kanzlei arbeiten."], ans: "1. Ich weiß nicht, ob der Kurs anfängt. · 2. Wenn ich müde bin, schlafe ich früh. · 3. Ich bin nach Hause gegangen."}
  ]);
});

/* ---- Day 51: speaking and writing, with Describe-it loop 3 ---- */
patch(51, function(x){
  x.level = "Level A2";
  x.blocks[2].goal = "Goal: 15 minutes for the questions, then 15 minutes for the Describe-it loop at the bottom of this block. Answer aloud, each in 2 to 4 sentences. Pattern: answer + reason (weil) + one example. Record yourself if you can.";
  add(x, 3, [
    {t: "h", h: "Part B: Describe-it loop 3 (15 min)"},
    {t: "key", h: "<b>Pre-flight:</b> Kühlschrank and Vermieter (Day 37), the five chunks of Day 46, the job lines of Day 48, the F2 lines of Day 47, and one object in your own room."},
    {t: "q", items: ["<b>Core, rung 3 (five keywords each):</b> 1. Kühlschrank, with a reason: kalt, Essen, Küche, frisch, weil. 2. Vermieter: Wohnung, Miete, Mietvertrag, Mieter. 3. One object in your room: what it is, where it is, what you use it for.","<b>Disagreement role-play:</b> the other person says Eine Ausbildung ist schlechter als ein Studium. Answer with Da bin ich anderer Meinung and one obwohl clause.","<b>Stretch, rung 4 (nothing to read):</b> explain Vermieter, Buchhalter and Kollege without the word, and give one reason for each (with weil or Ich finde, dass ...). Record yourself."], ans: "Possible answer for Kollege: Das ist eine Person, die im selben Büro arbeitet. Sie hilft mir, wenn ich eine Frage habe. Sie ist wichtig, weil man nicht alles allein weiß."}
  ]);
  add(x, 6, [
    {t: "list", title: "Also record 1 minute: Describe-it", items: ["Vermieter, Buchhalter and Kollege, each with one reason, with no keywords (rung 4)."]},
    {t: "list", title: "Score your Describe-it: 0, 1 or 2 points for each line, 10 in total", items: RUBRIC_D},
    {t: "key", h: "<b>Core pass: 6 of 10. Stretch pass: 8 of 10.</b> If you scored below 6, do the Kühlschrank and the Vermieter again tomorrow before Day 52 and say each aloud 3 times."}
  ]);
});
})();
