/* days-extras.js: the Speaking lab parts added to the existing days (read by day.html, after the day's own file).
   window.DAY_EXTRAS[day][block] = list of parts that day.html appends to that block. The lesson files are NOT edited.
   Part types (all drawn by speak-core.js): recall, express, frame, roleplay, repair, errlog. Frames and role-plays
   refer to speak-data.js by id. Where a part needs grammar taught on the same day, it sits after the grammar block
   (block 3 = practice). Speaking-practice parts sit in block 6 (say it aloud and write) or, on Speaking and writing days, block 3.
   To add a day: add a line here. Remove the script tag and day.html shows the lessons exactly as before. */
(function(){
  var R = function(id, title, items){ return {t: "recall", id: id, title: title, items: items.map(function(x){ return {q: x[0], a: x[1]}; })}; };
  var X = function(id, title, items){ return {t: "express", id: id, title: title, items: items.map(function(x){ return {s: x[0], de: x[1]}; })}; };
  var F = function(id){ return {t: "frame", id: id}; };
  var S = function(id){ return {t: "roleplay", id: id}; };
  var P = function(set){ return {t: "repair", set: set}; };
  var E = {t: "errlog"};

  window.DAY_EXTRAS = {
  37: {3: [F("intro"), F("missing"), P("missing")], 6: [E]},
  38: {3: [R("d38", "Quick check: Partizip II", [["Ich ___ gestern Fußball gespielt.", ["habe"]], ["Ich habe gestern Brot ___. (kaufen)", ["gekauft"]], ["Wir haben lange ___. (arbeiten)", ["gearbeitet"]], ["Du hast sehr gut ___. (kochen)", ["gekocht"]]])],
       6: [F("keepgoing"), S("party"), E]},
  39: {3: [R("d39", "Quick check: irregular Partizip II", [["Ich habe Pizza ___. (essen)", ["gegessen"]], ["Er hat einen Brief ___. (schreiben)", ["geschrieben"]], ["Wir haben Wasser ___. (trinken)", ["getrunken"]], ["Du hast mir ___. (helfen)", ["geholfen"]]]),
            R("d39b", "Does it taste good? schmecken: Die Suppe schmeckt mir. Wie schmeckt dir ...? Das schmeckt mir nicht.", [["Die Suppe schmeckt ___ sehr gut.", ["mir"]], ["Wie schmeckt ___ der Kuchen?", ["dir"]], ["Der Salat hat ___ gut geschmeckt.", ["mir"]], ["Das Brot schmeckt mir ___.", ["nicht"]], ["Der Kaffee hat mir ___ geschmeckt.", ["nicht"]]])],
       6: [X("x39", "At the restaurant", [["You want the menu.", "Die Speisekarte, bitte."], ["You say what you would like to eat.", "Ich hätte gern die Suppe."], ["You want to pay.", "Die Rechnung, bitte."], ["You say the food was very good.", "Das Essen war sehr gut."]]),
           X("x39b", "Does it taste good? Say the whole chunk", [["You say the soup tastes very good to you.", "Die Suppe schmeckt mir sehr gut."], ["You ask a friend how the cake tastes to him or her.", "Wie schmeckt dir der Kuchen?"], ["A waiter asks if it tasted good. You say yes, very good.", "Ja, es hat mir sehr gut geschmeckt."], ["You say the salad did not taste good to you.", "Der Salat hat mir nicht geschmeckt."], ["You politely say the coffee does not taste so good to you.", "Der Kaffee schmeckt mir nicht so gut."]]), E]},
  40: {3: [R("d40", "Quick check: haben or sein?", [["Ich ___ nach Berlin gefahren. (haben / sein)", ["bin"]], ["Wir ___ ins Kino gegangen. (haben / sein)", ["sind"]], ["Wir sind zu Fuß nach Hause ___. (gehen)", ["gegangen"]], ["Ich habe im Hotel ___. (schlafen)", ["geschlafen"]]]),
            R("d40b", "Do you like it? gefallen: Die Stadt hat mir gefallen. Wie hat dir Berlin gefallen? Das gefällt mir nicht.", [["Die Stadt hat ___ sehr gut gefallen.", ["mir"]], ["Wie hat ___ Berlin gefallen?", ["dir"]], ["Das Hotel gefällt mir ___.", ["nicht"]], ["Das Hotel hat mir ___ gefallen.", ["nicht"]], ["Das gefällt ___ nicht.", ["mir"]]])],
       6: [F("experience"), X("x40b", "Do you like it? Say the whole chunk", [["You say you liked the city very much.", "Die Stadt hat mir sehr gut gefallen."], ["You ask a friend how he or she liked Munich.", "Wie hat dir München gefallen?"], ["You say the hotel did not appeal to you.", "Das Hotel hat mir nicht gefallen."], ["You say you liked the trip.", "Der Ausflug hat mir gut gefallen."], ["You say you do not like the plan.", "Das gefällt mir nicht."]]), S("family"), E]},
  41: {3: [R("d41", "Quick check: separable verbs", [["Ich stehe um sieben Uhr ___. (aufstehen)", ["auf"]], ["Der Zug kommt um acht Uhr ___. (ankommen)", ["an"]], ["Wir kaufen jeden Tag ___. (einkaufen: the little part)", ["ein"]], ["Sie ruft mich oft ___. (anrufen)", ["an"]]]),
            R("d41b", "Who do you call? anrufen + meinen Mann, meinen Chef, meine Mutter, meine Freundin", [["Ich rufe ___ Mann an.", ["meinen"]], ["Ich rufe ___ Mutter an.", ["meine"]], ["Ich rufe ___ Chef an.", ["meinen"]], ["Ich rufe ___ Freundin an.", ["meine"]], ["Ich will ___ Bruder anrufen.", ["meinen"]], ["Ich will ___ Ehemann anrufen.", ["meinen"]]])],
       6: [F("daily"), X("x41", "Who do you call? Say the whole chunk", [["You say you will call your husband after work.", "Ich rufe nach der Arbeit meinen Mann an."], ["You say you want to call your mother tonight.", "Heute Abend will ich meine Mutter anrufen."], ["You tell a colleague that you already called your boss.", "Ich habe meinen Chef schon angerufen."], ["You ask a friend if she already called her sister.", "Hast du deine Schwester schon angerufen?"], ["You say your brother called you yesterday.", "Mein Bruder hat mich gestern angerufen."]]), S("coworkers"), E]},
  42: {6: [X("x42", "On the phone", [["You ask for Mr Schmidt.", "Guten Tag, kann ich bitte Herrn Schmidt sprechen?"], ["He is not there. You want to leave a message.", "Kann ich eine Nachricht hinterlassen?"], ["You did not understand the caller.", "Entschuldigung, können Sie das bitte wiederholen?"], ["You say you will call back tomorrow.", "Ich rufe morgen noch einmal an."]]), S("phone"), P("ask"), E]},
  43: {3: [R("d43", "Quick check: mixed", [["Gestern ___ ich Pizza gegessen. (haben / sein)", ["habe"]], ["Wir sind in die Stadt ___. (fahren)", ["gefahren"]], ["Ich stehe um sechs Uhr ___. (aufstehen)", ["auf"]], ["Er hat mich gestern ___. (anrufen)", ["angerufen"]]])],
       6: [E]},
  44: {3: [F("life"), S("coworkers"), P("react")], 6: [E]},
  45: {3: [R("d45", "Quick check: weil and dass", [["Ich bleibe zu Hause, weil ich krank ___. (sein)", ["bin"]], ["Ich glaube, dass er heute ___. (kommen)", ["kommt"]], ["Wir lernen Deutsch, weil wir in Deutschland ___. (wohnen)", ["wohnen"]], ["Sie sagt, dass sie keine Zeit ___. (haben)", ["hat"]]])],
       6: [S("neighbour"), E]},
  46: {3: [R("d46", "Quick check: wenn, als, ob", [["___ ich ein Kind war, habe ich viel gespielt. (als / wenn)", ["Als"]], ["___ es regnet, bleibe ich zu Hause. (als / wenn)", ["Wenn"]], ["Ich weiß nicht, ___ er kommt. (ob / dass)", ["ob"]], ["___ ich nach Hause komme, koche ich. (als / wenn: every day)", ["Wenn"]]])],
       6: [F("story"), E]},
  47: {3: [R("d47", "Quick check: obwohl", [["Ich gehe spazieren, ___ es regnet. (obwohl / weil)", ["obwohl"]], ["Er ist müde, ___ er viel geschlafen hat. (obwohl / weil)", ["obwohl"]], ["Obwohl er krank ___, geht er zur Arbeit. (sein)", ["ist"]], ["Ich finde, ___ der Zug bequem ist. (dass / weil)", ["dass"]]])],
       6: [F("opinion"), F("disagree"), E]},
  48: {6: [X("x48", "About an Ausbildung", [["You ask how long the Ausbildung takes.", "Wie lange dauert die Ausbildung?"], ["You say you want to do an Ausbildung in bookkeeping.", "Ich möchte eine Ausbildung in der Buchhaltung machen."], ["You explain: in the Ausbildung you work in the company and learn at school.", "In der Ausbildung arbeitet man im Betrieb und lernt in der Berufsschule."], ["You ask how much one earns during the Ausbildung.", "Wie viel verdient man in der Ausbildung?"]]), S("unexpected"), E]},
  49: {3: [R("d49", "Quick check: indirect questions", [["Können Sie mir sagen, wann der Zug ___? (kommen)", ["kommt"]], ["Wissen Sie, wo die Kasse ___? (sein)", ["ist"]], ["Ich möchte wissen, was das ___. (kosten)", ["kostet"]], ["Können Sie mir sagen, wie spät es ___? (sein)", ["ist"]]])],
       6: [F("explain"), S("boss"), E]},
  50: {3: [R("d50", "Quick check: mixed", [["Ich glaube, dass er morgen ___. (kommen)", ["kommt"]], ["___ ich Zeit habe, helfe ich dir. (wenn / als)", ["Wenn"]], ["Er ist zu spät, ___ der Bus Verspätung hatte. (weil / obwohl)", ["weil"]], ["Ich weiß nicht, ___ sie schon zu Hause ist. (ob / dass)", ["ob"]]])],
       6: [E]},
  51: {3: [F("disagree"), S("bossupdate"), P("rephrase")], 6: [E]},
  52: {3: [R("d52", "Quick check: comparing", [["Der Zug ist ___ als der Bus. (schnell)", ["schneller"]], ["Hier ist es am ___. (billig)", ["billigsten"]], ["Ich trinke ___ Tee als Kaffee. (gern)", ["lieber"]], ["Mein Bruder ist ___ als ich. (alt)", ["älter"]]])],
       6: [F("compare"), S("shop"), E]},
  53: {3: [R("d53", "Quick check: wo? and wohin?", [["Das Bild hängt an ___ Wand. (die Wand)", ["der"]], ["Ich stelle die Lampe auf ___ Tisch. (der Tisch)", ["den"]], ["Das Sofa steht in ___ Wohnzimmer. (das Wohnzimmer)", ["dem"]], ["Ich gehe in ___ Küche. (die Küche)", ["die"]]])],
       6: [X("x53", "Where is it?", [["You say where your bed stands.", "Mein Bett steht an der Wand."], ["You say you hang a picture on the wall.", "Ich hänge das Bild an die Wand."], ["You ask where to put the table.", "Wohin soll ich den Tisch stellen?"], ["You say the carpet lies under the table.", "Der Teppich liegt unter dem Tisch."]]), E]},
  54: {3: [R("d54", "Quick check: reflexive verbs", [["Ich freue ___ auf das Wochenende. (mich / sich)", ["mich"]], ["Wir treffen ___ um acht Uhr.", ["uns"]], ["Er interessiert ___ für Zahlen.", ["sich"]], ["Ihr müsst ___ beeilen.", ["euch"]]])],
       6: [F("daily"), E]},
  55: {6: [X("x55", "Numbers and invoices", [["You say the price 3,50 €.", "Drei Euro fünfzig."], ["You say the price 0,99 €.", "Neunundneunzig Cent."], ["You say: the net amount is 540 euros.", "Der Nettobetrag ist fünfhundertvierzig Euro."], ["You ask by when you must pay.", "Bis wann muss ich bezahlen?"]]), E]},
  56: {3: [R("d56", "Quick check: polite questions and rent", [["Können Sie mir sagen, ___ die Wohnung noch frei ist? (ob / dass)", ["ob"]], ["Können Sie mir sagen, wie hoch die Nebenkosten ___? (sein)", ["sind"]], ["Kaltmiete 650 € + Nebenkosten 150 € = Warmmiete (number)", ["800"]], ["Wissen Sie, wann ich die Wohnung ___ kann? (besichtigen)", ["besichtigen"]]])],
       6: [S("landlord"), E]},
  57: {3: [R("d57", "Quick check: week 4", [["Hier ist es am ___. (billig)", ["billigsten"]], ["Ich hänge das Bild an ___ Wand. (die Wand)", ["die"]], ["Wir treffen ___ um drei Uhr.", ["uns"]], ["Netto 100 €, 19 %: Brutto = ___ € (number)", ["119"]]])],
       6: [E]},
  58: {3: [F("proscons"), S("unexpected"), P("keep")], 6: [E]}
  };
})();
