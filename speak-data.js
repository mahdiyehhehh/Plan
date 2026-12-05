/* speak-data.js: content for the Speaking lab (data only). Read by speak-core.js.
   frames   reusable speaking frameworks (full example first, then the parts, then your own topics). from = first day it is open.
   scenes   role-plays with follow-up questions and one change of topic.
   repair   phrases for getting unstuck. circ = explain a word you forgot.
   errors   kinds of mistakes and short typed drills (answers are checked after folding case, ß and umlauts, except cs:true).
   Standard German, no slang. Grammar used in a model answer is grammar taught up to its `from` day (see SYLLABUS.md). */
window.SPEAK_DATA = {

frames: [
{id: "intro", from: 37, title: "Introduce myself",
 ask: ["Erzählen Sie etwas über sich.", "Wer sind Sie?", "Stell dich bitte kurz vor."],
 example: "Ich heiße Aylin und komme aus Istanbul. Seit zwei Jahren wohne ich in Hannover. Ich arbeite im Büro und lerne jeden Tag Deutsch. Ich möchte eine Ausbildung in der Buchhaltung machen. Mein Mann kommt aus Deutschland, und seine Familie wohnt in der Nähe. In meiner Freizeit koche ich gern und gehe spazieren. Und was machen Sie beruflich?",
 en: "I am called Aylin and I come from Istanbul. I have lived in Hanover for two years. I work in an office and learn German every day. I want to do an apprenticeship in bookkeeping. My husband comes from Germany, and his family lives nearby. In my free time I like to cook and go for walks. And what do you do for a living?",
 steps: [
  {k: "Name and origin", de: "Ich heiße ... und komme aus ...", en: "I am called ... and I come from ..."},
  {k: "Where I live", de: "Seit ... wohne ich in ...", en: "I have lived in ... for ..."},
  {k: "Work or study", de: "Ich arbeite als ... / Ich lerne ...", en: "I work as ... / I am learning ..."},
  {k: "A plan or a wish", de: "Ich möchte ... machen.", en: "I would like to ..."},
  {k: "Family", de: "Mein Mann / Meine Familie ...", en: "My husband / my family ..."},
  {k: "Free time", de: "In meiner Freizeit ... ich gern.", en: "In my free time I like to ..."},
  {k: "Hand the turn back", de: "Und was machen Sie beruflich?", en: "And what do you do for a living?"}],
 note: "<b>Verb in second place:</b> <i>Seit zwei Jahren wohne ich ...</i> (time first, then the verb, then ich). <b>möchte + infinitive at the end:</b> <i>Ich möchte eine Ausbildung machen.</i> <b>gern</b> after the verb says what you like to do.",
 checks: ["I gave my name, where I am from and where I live.", "I said at least 6 sentences without stopping.", "The verb was in second place in every sentence.", "I ended with a question back to the other person."],
 topics: ["Introduce yourself to your husband's grandmother.", "Introduce yourself to a new coworker on your first day.", "Introduce yourself to a neighbour in the stairwell."]},

{id: "missing", from: 37, title: "When I do not know a word",
 ask: ["(Any moment where a word is missing.)"],
 example: "Ich suche den, äh ... Moment, wie sagt man das? Das ist ein Ding, mit dem man bei Regen nicht nass wird. Wie heißt das auf Deutsch? ... Ach so, der Regenschirm! Danke. Also, ich habe meinen Regenschirm im Bus vergessen.",
 en: "I am looking for the, uh ... one moment, how do you say it? It is a thing with which you do not get wet when it rains. What is it called in German? ... Oh, der Regenschirm! Thank you. So, I forgot my umbrella on the bus.",
 steps: [
  {k: "Signal that you need a moment", de: "Moment, wie sagt man das auf Deutsch?", en: "One moment, how do you say that in German?"},
  {k: "Describe it", de: "Das ist ein Ding, mit dem man ... kann. / Das ist eine Person, die ...", en: "It is a thing you can ... with. / It is a person who ..."},
  {k: "Ask for the word", de: "Wie heißt das auf Deutsch?", en: "What is it called in German?"},
  {k: "Repeat the new word", de: "Ach so, ...! Danke.", en: "Oh, ...! Thank you."},
  {k: "Go on with your sentence", de: "Also, ...", en: "So, ..."}],
 note: "<b>Never stop and never switch language.</b> Describe it: <i>ein Ding, mit dem man ...</i> (thing), <i>eine Person, die ...</i> (person), <i>ein Ort, wo man ...</i> (place), <i>das Gegenteil von ...</i>. The relative clause is a B1 structure: use these as ready-made blocks for now. Then ask <i>Wie heißt das?</i> and say the new word once.",
 checks: ["I did not switch to English or my first language.", "I described the word in German.", "I asked for the word and repeated it.", "I went on with my sentence."],
 topics: ["Explain what a Kühlschrank is without using the word.", "Explain what a Vermieter is without using the word.", "Pick any object near you and describe it as if you did not know its name."]},

{id: "keepgoing", from: 38, title: "Keep the conversation going",
 ask: ["(Any time the other person tells you something.)"],
 example: "Du warst in Spanien? Wirklich? Das klingt toll! Wie lange warst du dort? ... Bei mir war das ähnlich: Ich war letztes Jahr in Italien, und das Essen war super. Was war für dich das Beste?",
 en: "You were in Spain? Really? That sounds great! How long were you there? ... For me it was similar: last year I was in Italy, and the food was great. What was the best thing for you?",
 steps: [
  {k: "React", de: "Ach so! / Wirklich? / Das ist ja interessant!", en: "I see! / Really? / That is interesting!"},
  {k: "Comment", de: "Das klingt toll. / Das kenne ich.", en: "That sounds great. / I know that."},
  {k: "Ask a question", de: "Wie lange ...? Wann ...? Was hast du dann gemacht?", en: "How long ...? When ...? What did you do then?"},
  {k: "Share one small thing", de: "Bei mir war das ähnlich: ...", en: "For me it was similar: ..."},
  {k: "Ask one more", de: "Was war das Beste?", en: "What was the best thing?"}],
 note: "A good conversation is <b>react + comment + question</b>. If you do this, you never have to talk for a long time yourself. <b>Question words:</b> wie lange, wann, wo, was, warum, wer. Do not answer with one word: add one small detail.",
 checks: ["I reacted before I asked.", "I asked at least 2 different questions.", "I shared one small thing about me.", "The conversation kept going."],
 topics: ["Your colleague says: Ich war am Wochenende in Berlin.", "Your mother-in-law says: Wir haben ein neues Auto gekauft.", "A neighbour says: Mein Sohn macht bald seine Ausbildung."]},

{id: "life", from: 38, title: "Talk about my life",
 ask: ["Erzähl mal von deinem Leben.", "Wie war deine Kindheit?", "Was möchtest du später machen?"],
 example: "Als Kind habe ich in einer kleinen Stadt gewohnt. Meine Oma hat oft für uns gekocht, und ich war gern bei ihr. Nach der Schule habe ich in einem Büro gearbeitet. Jetzt wohne ich in Deutschland und lerne jeden Tag Deutsch. Ich möchte eine Ausbildung in der Buchhaltung machen. Später möchte ich mit allen Kunden auf Deutsch telefonieren können.",
 en: "As a child I lived in a small town. My grandma often cooked for us, and I liked being at her place. After school I worked in an office. Now I live in Germany and learn German every day. I want to do an apprenticeship in bookkeeping. Later I would like to be able to talk to all customers on the phone in German.",
 steps: [
  {k: "Then: childhood", de: "Als Kind habe ich in ... gewohnt.", en: "As a child I lived in ..."},
  {k: "A person or a place that mattered", de: "Meine Oma / Mein Vater hat oft ...", en: "My grandma / my father often ..."},
  {k: "What came next", de: "Nach der Schule habe ich ... gemacht.", en: "After school I did ..."},
  {k: "Now", de: "Jetzt wohne / arbeite / lerne ich ...", en: "Now I live / work / learn ..."},
  {k: "Later", de: "Später möchte ich ...", en: "Later I would like to ..."}],
 note: "<b>Then and now:</b> Perfekt for what you did (<i>habe gewohnt</i>), <i>war / hatte</i> for how things were (<i>ich war gern bei ihr</i>), present tense for now. <b>als</b> = one time in the past: <i>Als Kind ...</i>",
 checks: ["I talked about then, now and later.", "I used Perfekt or war/hatte for the past.", "I used möchte + infinitive for the future.", "I did not translate word by word in my head."],
 topics: ["Tell your husband's family about your childhood.", "Tell a new colleague why you moved to Germany.", "Tell someone at an interview what you did after school."]},

{id: "experience", from: 40, title: "Describe an experience",
 ask: ["Was hast du am Wochenende gemacht?", "Wie war dein Urlaub?"],
 example: "Letztes Wochenende bin ich mit meinem Mann nach Hamburg gefahren. Wir haben den Hafen besichtigt und im Restaurant Fisch gegessen. Am Abend sind wir lange spazieren gegangen. Das Wetter war leider nicht so gut, aber wir hatten viel Spaß. Ich fand es richtig schön.",
 en: "Last weekend I went to Hamburg with my husband. We visited the harbour and ate fish in a restaurant. In the evening we went for a long walk. Unfortunately the weather was not so good, but we had a lot of fun. I thought it was really nice.",
 steps: [
  {k: "When and where", de: "Letztes Wochenende bin ich nach ... gefahren.", en: "Last weekend I went to ..."},
  {k: "What we did", de: "Wir haben ... besichtigt / gegessen / gesehen.", en: "We visited / ate / saw ..."},
  {k: "Another moment", de: "Am Abend sind wir ... gegangen.", en: "In the evening we went ..."},
  {k: "How it was", de: "Das Wetter / Das Essen war ...", en: "The weather / the food was ..."},
  {k: "What you thought", de: "Ich fand es ...", en: "I thought it was ..."}],
 note: "<b>Perfekt:</b> haben + Partizip II for most verbs (<i>haben gegessen</i>), sein + Partizip II for movement (<i>bin gefahren, sind gegangen</i>). <b>war</b> and <b>hatten</b> are easier in the Präteritum: <i>Das Wetter war schlecht. Wir hatten Spaß.</i>",
 checks: ["I said when and where.", "I used at least 3 Perfekt sentences.", "I used haben and sein correctly.", "I said how it was and what I thought."],
 topics: ["Tell a coworker about your last weekend.", "Tell your husband's family about a trip.", "Tell a friend about an evening you enjoyed."]},

{id: "daily", from: 41, title: "Describe my day",
 ask: ["Wie sieht dein Tag aus?", "Was machst du normalerweise morgens?"],
 example: "Morgens stehe ich um halb sieben auf. Dann frühstücke ich und fahre mit dem Bus zur Arbeit. Im Büro beantworte ich zuerst die E-Mails. Mittags esse ich mit meinen Kollegen. Nach der Arbeit gehe ich einkaufen und koche das Abendessen. Abends lerne ich Deutsch. Dann bin ich müde, aber zufrieden.",
 en: "In the morning I get up at half past six. Then I have breakfast and take the bus to work. In the office I first answer the emails. At lunchtime I eat with my colleagues. After work I go shopping and cook dinner. In the evening I learn German. Then I am tired, but satisfied.",
 steps: [
  {k: "Morning", de: "Morgens stehe ich um ... auf.", en: "In the morning I get up at ..."},
  {k: "Way to work", de: "Dann fahre ich mit ... zur Arbeit.", en: "Then I go to work by ..."},
  {k: "Work", de: "Im Büro ... ich zuerst ...", en: "In the office I first ..."},
  {k: "Midday", de: "Mittags esse ich ...", en: "At lunchtime I eat ..."},
  {k: "After work", de: "Nach der Arbeit ... ich ...", en: "After work I ..."},
  {k: "Evening and feeling", de: "Abends ... ich. Dann bin ich ...", en: "In the evening I ... Then I am ..."}],
 note: "<b>Time word first, verb second:</b> <i>Mittags esse ich ...</i> <b>Separable verbs:</b> <i>Ich stehe um sieben Uhr auf.</i> The little part goes to the end. <b>Order words:</b> zuerst, dann, danach, später, abends.",
 checks: ["I went through the day in order.", "I used at least 2 separable verbs.", "I started some sentences with a time word (Morgens, Dann, Abends).", "I said how I feel at the end."],
 topics: ["Describe a normal workday to your mother-in-law.", "Describe your Saturday.", "Describe your day to someone who also wants to do an Ausbildung."]},

{id: "story", from: 46, title: "Tell a story",
 ask: ["Erzähl mal, was ist passiert?", "Hast du schon mal etwas Lustiges erlebt?"],
 example: "Als ich letzten Winter zur Arbeit gefahren bin, ist plötzlich der Bus stehen geblieben. Alle Leute sind ausgestiegen, und es war sehr kalt. Ich habe zuerst meinen Chef angerufen und gesagt, dass ich später komme. Dann habe ich ein Taxi genommen. Am Ende war ich nur zwanzig Minuten zu spät. Zum Glück war mein Chef nicht böse.",
 en: "When I was going to work last winter, the bus suddenly stopped. All the people got out, and it was very cold. First I called my boss and said that I would be late. Then I took a taxi. In the end I was only twenty minutes late. Luckily my boss was not angry.",
 steps: [
  {k: "Set the scene", de: "Als ich ... gefahren bin, ...", en: "When I was ...ing, ..."},
  {k: "The surprise", de: "Plötzlich ...", en: "Suddenly ..."},
  {k: "What you did first", de: "Zuerst habe ich ...", en: "First I ..."},
  {k: "Then", de: "Dann habe ich ...", en: "Then I ..."},
  {k: "The end", de: "Am Ende ... / Zum Glück ...", en: "In the end ... / Luckily ..."}],
 note: "<b>als + Perfekt, verb at the end:</b> <i>Als ich zur Arbeit gefahren bin, ...</i> The main clause then starts with the verb: <i>..., ist plötzlich der Bus stehen geblieben.</i> <b>Story words:</b> plötzlich, zuerst, dann, danach, am Ende, zum Glück.",
 checks: ["I set the scene with als.", "I used plötzlich and a problem.", "I said what I did in the right order.", "I ended the story (Am Ende / Zum Glück)."],
 topics: ["Tell the story of a day when everything went wrong.", "Tell the story of your first day at a new job or school.", "Tell a funny story from your childhood."]},

{id: "opinion", from: 47, title: "Give an opinion, a reason and an example",
 ask: ["Was denkst du über ...?", "Wie findest du das?", "Was ist besser: ... oder ...?"],
 example: "Ich finde, dass man am besten mit dem Zug fährt. Der Zug ist bequem, und man kann dort lesen oder arbeiten. Zum Beispiel habe ich letzte Woche im Zug einen ganzen Bericht geschrieben. Mit dem Auto geht das nicht, weil man fahren muss. Obwohl der Zug manchmal Verspätung hat, nehme ich ihn am liebsten. Was denkst du?",
 en: "I think that it is best to travel by train. The train is comfortable, and you can read or work there. For example, last week I wrote a whole report on the train. You cannot do that by car because you have to drive. Although the train is sometimes late, I like to take it best. What do you think?",
 steps: [
  {k: "Your opinion", de: "Ich finde, dass ...", en: "I think that ..."},
  {k: "Your reason", de: "..., weil ...", en: "..., because ..."},
  {k: "An example", de: "Zum Beispiel ...", en: "For example ..."},
  {k: "The other side", de: "Obwohl ..., ...", en: "Although ..., ..."},
  {k: "Hand the turn back", de: "Was denkst du?", en: "What do you think?"}],
 note: "<b>dass, weil, obwohl:</b> the verb goes to the end: <i>Ich finde, dass der Zug bequem ist.</i> <b>Example:</b> <i>zum Beispiel</i> plus something that really happened is stronger than a general statement.",
 checks: ["I gave an opinion, a reason and an example.", "The verb was at the end in every dass, weil and obwohl clause.", "I mentioned the other side with obwohl.", "I asked for the other person's opinion."],
 topics: ["Is it better to live in a city or in a village?", "Is it better to learn German in a course or alone?", "Is it better to cook at home or to eat out?"]},

{id: "disagree", from: 47, title: "Disagree politely",
 ask: ["Das ist doch die beste Lösung, oder?", "Findest du nicht auch?"],
 example: "Ich verstehe, was du meinst, aber ich sehe das anders. Ich finde, dass das Restaurant zu teuer ist, weil eine Suppe dort acht Euro kostet. Vielleicht gehen wir lieber in das Café neben dem Bahnhof. Was meinst du dazu?",
 en: "I understand what you mean, but I see it differently. I think that the restaurant is too expensive because a soup costs eight euros there. Maybe we should go to the café next to the station instead. What do you think?",
 steps: [
  {k: "Show that you understand", de: "Ich verstehe, was du meinst, ...", en: "I understand what you mean, ..."},
  {k: "Disagree gently", de: "..., aber ich sehe das anders.", en: "..., but I see it differently."},
  {k: "Give a reason", de: "Ich finde, dass ..., weil ...", en: "I think that ..., because ..."},
  {k: "Offer another way", de: "Vielleicht gehen wir lieber ...", en: "Maybe we should rather go ..."},
  {k: "Hand the turn back", de: "Was meinst du dazu?", en: "What do you think about that?"}],
 note: "<b>Soft disagreement:</b> understand first, then <i>aber ich sehe das anders</i>. Do not say <i>Du hast Unrecht</i>, it sounds hard. <b>Vielleicht</b> + verb in second place: <i>Vielleicht gehen wir lieber ...</i>",
 checks: ["I showed that I understood the other person.", "I disagreed politely, without a hard word.", "I gave a reason with weil or dass.", "I offered another solution."],
 topics: ["Your husband wants to buy a car, you think it is too expensive.", "A colleague wants to start the meeting earlier, you do not agree.", "A friend says German is easy, you see it differently."]},

{id: "explain", from: 49, title: "Explain a situation or a problem",
 ask: ["Was ist passiert?", "Warum ist die Rechnung noch offen?"],
 example: "Ich möchte Ihnen kurz erklären, was passiert ist. Gestern habe ich die Rechnung bekommen, aber der Betrag stimmt leider nicht, weil zwei Stühle auf der Rechnung stehen. Ich habe nur einen Stuhl bestellt. Ich schicke Ihnen heute noch die Bestellung als Anhang. Könnten Sie mir bitte eine korrigierte Rechnung schicken?",
 en: "I would like to briefly explain what happened. Yesterday I received the invoice, but unfortunately the amount is not correct because two chairs are on the invoice. I only ordered one chair. I will send you the order as an attachment today. Could you please send me a corrected invoice?",
 steps: [
  {k: "Announce it", de: "Ich möchte Ihnen kurz erklären, was passiert ist.", en: "I would like to briefly explain what happened."},
  {k: "The facts", de: "Gestern habe ich ... / Leider ...", en: "Yesterday I ... / Unfortunately ..."},
  {k: "The reason", de: "..., weil ...", en: "..., because ..."},
  {k: "What you will do", de: "Ich schicke / rufe ... heute / morgen ...", en: "I will send / call ... today / tomorrow ..."},
  {k: "Your request", de: "Könnten Sie mir bitte ...?", en: "Could you please ...?"}],
 note: "<b>Order:</b> first the facts, then the reason, then what you will do, then your request. <b>Könnten Sie mir bitte ...?</b> is a fixed polite block (Konjunktiv II comes in week 10). <b>Leider</b> makes a problem sound polite.",
 checks: ["I started with one sentence that says what I will explain.", "I gave the facts first and the reason second.", "I said what I will do.", "I ended with a polite request."],
 topics: ["Explain to your boss why a report is late.", "Explain to a landlord that the heating does not work.", "Explain to a shop why you want to return something."]},

{id: "compare", from: 52, title: "Compare two things",
 ask: ["Was ist besser: ... oder ...?", "Wo kaufst du lieber ein?"],
 example: "Ich vergleiche Online-Shopping und Einkaufen im Geschäft. Online ist es oft billiger als im Geschäft, und die Auswahl ist größer. Im Geschäft ist es nicht so bequem wie zu Hause, aber ich kann die Sachen anprobieren. Umtauschen ist im Geschäft einfacher. Am liebsten kaufe ich Kleidung im Geschäft, weil ich sie dort anprobieren kann.",
 en: "I am comparing online shopping and shopping in a shop. Online it is often cheaper than in a shop, and the choice is bigger. In the shop it is not as convenient as at home, but I can try things on. Exchanging is easier in a shop. I like to buy clothes in a shop best because I can try them on there.",
 steps: [
  {k: "Name both", de: "Ich vergleiche ... und ...", en: "I am comparing ... and ..."},
  {k: "First difference", de: "... ist billiger / größer / ... als ...", en: "... is cheaper / bigger / ... than ..."},
  {k: "Second difference", de: "... ist nicht so ... wie ...", en: "... is not as ... as ..."},
  {k: "Your choice", de: "Am liebsten ... ich ...", en: "I like best to ..."},
  {k: "Your reason", de: "..., weil ...", en: "..., because ..."}],
 note: "<b>Komparativ + als:</b> <i>billiger als</i>. <b>Equal or not:</b> <i>so ... wie / nicht so ... wie</i>. <b>Superlativ:</b> <i>am liebsten, am besten</i>. Before a noun the forms get endings (week 5), so keep to sentences with sein for now.",
 checks: ["I named both things.", "I used als and (nicht) so ... wie.", "I used am liebsten or am besten.", "I gave a reason with weil."],
 topics: ["Compare two flats you have seen.", "Compare bus, train and car for the way to work.", "Compare two supermarkets or two shops."]},

{id: "proscons", from: 52, title: "Advantages and disadvantages",
 ask: ["Was sind die Vor- und Nachteile von ...?", "Soll man ... oder ...?"],
 example: "Ich möchte über ein Zimmer in einer Wohngemeinschaft sprechen. Ein Vorteil ist, dass es billiger ist als eine eigene Wohnung. Außerdem ist man nicht allein. Ein Nachteil ist, dass man weniger Ruhe hat. Für mich ist Ruhe wichtiger als der Preis. Insgesamt finde ich eine eigene Wohnung besser.",
 en: "I would like to talk about a room in a shared flat. One advantage is that it is cheaper than a flat of your own. Also, you are not alone. One disadvantage is that you have less peace and quiet. For me, quiet is more important than the price. Overall I think a flat of my own is better.",
 steps: [
  {k: "The topic", de: "Ich möchte über ... sprechen.", en: "I would like to talk about ..."},
  {k: "An advantage", de: "Ein Vorteil ist, dass ...", en: "One advantage is that ..."},
  {k: "Another point", de: "Außerdem ...", en: "Also ..."},
  {k: "A disadvantage", de: "Ein Nachteil ist, dass ...", en: "One disadvantage is that ..."},
  {k: "Weigh them", de: "Für mich ist ... wichtiger als ...", en: "For me ... is more important than ..."},
  {k: "Result", de: "Insgesamt finde ich ...", en: "Overall I think ..."}],
 note: "<b>Ein Vorteil / Ein Nachteil ist, dass ...</b> + verb at the end. <b>Weighing:</b> <i>wichtiger als</i> (Komparativ). <b>Insgesamt</b> = overall: it closes your answer.",
 checks: ["I gave at least one advantage and one disadvantage.", "I used dass with the verb at the end.", "I weighed them and gave a result.", "I did not stop when I missed a word."],
 topics: ["Advantages and disadvantages of an Ausbildung compared with studying.", "Advantages and disadvantages of working from home.", "Advantages and disadvantages of living near your family."]}
],

repair: [
{id: "ask", title: "Ask someone to repeat", when: "You did not hear it or they spoke too fast.", items: [
 {de: "Wie bitte?", en: "Sorry? (Could you say that again?)"},
 {de: "Können Sie das bitte wiederholen?", en: "Could you repeat that, please?"},
 {de: "Könnten Sie bitte etwas langsamer sprechen?", en: "Could you speak a little more slowly, please?"},
 {de: "Ich habe Sie nicht verstanden.", en: "I did not understand you."},
 {de: "Noch einmal, bitte.", en: "Once more, please."}]},
{id: "meaning", title: "Ask what a word means", when: "You hear a word you do not know.", items: [
 {de: "Was bedeutet das Wort ...?", en: "What does the word ... mean?"},
 {de: "Was heißt ... auf Englisch?", en: "What is ... in English?"},
 {de: "Ich kenne das Wort nicht.", en: "I do not know the word."},
 {de: "Können Sie das bitte erklären?", en: "Could you explain that, please?"},
 {de: "Wie schreibt man das?", en: "How do you spell that?"}]},
{id: "time", title: "Buy time to think", when: "A question comes and you need a moment.", items: [
 {de: "Moment, ich überlege kurz.", en: "One moment, I am thinking briefly."},
 {de: "Das ist eine gute Frage.", en: "That is a good question."},
 {de: "Lassen Sie mich kurz nachdenken.", en: "Let me think for a moment."},
 {de: "Also ...", en: "So ..."},
 {de: "Wie soll ich sagen ...?", en: "How shall I put it ...?"}]},
{id: "rephrase", title: "Say it another way", when: "The other person did not understand you.", items: [
 {de: "Ich meine ...", en: "I mean ..."},
 {de: "Anders gesagt: ...", en: "In other words: ..."},
 {de: "Das heißt, ...", en: "That means, ..."},
 {de: "Ich versuche es anders: ...", en: "I will try it another way: ..."}]},
{id: "missing", title: "A word is missing", when: "You know what you want to say but not the word.", items: [
 {de: "Wie sagt man ... auf Deutsch?", en: "How do you say ... in German?"},
 {de: "Wie heißt das auf Deutsch?", en: "What is that called in German?"},
 {de: "Ich habe das Wort vergessen.", en: "I have forgotten the word."},
 {de: "Das ist ein Ding, mit dem man ... kann.", en: "It is a thing you can ... with."},
 {de: "Das ist eine Person, die ... arbeitet.", en: "It is a person who works ..."},
 {de: "Das ist das Gegenteil von ...", en: "It is the opposite of ..."}]},
{id: "check", title: "Check that you understood", when: "You think you understood, but you are not sure.", items: [
 {de: "Habe ich das richtig verstanden? Sie meinen ...", en: "Did I understand that correctly? You mean ..."},
 {de: "Meinen Sie ...?", en: "Do you mean ...?"},
 {de: "Ist das richtig so?", en: "Is that right?"}]},
{id: "react", title: "React and show interest", when: "The other person tells you something.", items: [
 {de: "Ach so!", en: "I see!"},
 {de: "Wirklich?", en: "Really?"},
 {de: "Das ist ja interessant!", en: "That is interesting!"},
 {de: "Das tut mir leid.", en: "I am sorry to hear that."},
 {de: "Das freut mich!", en: "I am glad to hear that!"}]},
{id: "keep", title: "Keep it moving", when: "The conversation gets quiet.", items: [
 {de: "Und Sie? / Und du?", en: "And you?"},
 {de: "Wie war das bei Ihnen?", en: "How was that for you?"},
 {de: "Was meinen Sie dazu?", en: "What do you think about that?"},
 {de: "Darf ich Sie etwas fragen?", en: "May I ask you something?"},
 {de: "Erzählen Sie mehr darüber.", en: "Tell me more about it."}]}
],

circ: [
 {w: "umbrella", de: "Das ist ein Ding, das man bei Regen über dem Kopf hält."},
 {w: "refrigerator", de: "Das ist ein Gerät in der Küche. Dort bleiben Milch und Käse kalt."},
 {w: "landlord", de: "Das ist eine Person, der die Wohnung gehört. Man bezahlt ihr jeden Monat die Miete."},
 {w: "invoice", de: "Das ist ein Papier. Darauf steht, wie viel Geld man bezahlen muss."},
 {w: "key", de: "Das ist ein kleines Ding aus Metall. Damit macht man die Tür auf."},
 {w: "neighbour", de: "Das ist eine Person, die im Haus neben mir wohnt."},
 {w: "carpet", de: "Das ist ein Ding auf dem Boden im Wohnzimmer. Es ist weich."},
 {w: "train station", de: "Das ist ein Ort, wo die Züge ankommen und abfahren."}
],

scenes: [
{id: "party", from: 38, title: "Meeting new people at a birthday party", who: "Jonas", intro: "You are at a birthday party. You do not know anyone yet. A stranger starts a conversation.",
 words: [["probieren", "to try (food)"], ["das Rezept", "recipe"], ["backen", "to bake"], ["ein Stück", "a piece"]],
 turns: [
  {o: "Hallo! Ich bin Jonas. Woher kommst du?", en: "Hello! I am Jonas. Where are you from?", m: "Hallo Jonas, ich bin Aylin. Ich komme aus Istanbul, aber ich wohne jetzt in Hannover.", t: "Name, answer, and one extra fact."},
  {o: "Und was machst du beruflich?", en: "And what do you do for a living?", m: "Ich arbeite im Büro und mache gerade einen Deutschkurs. Und du?", t: "Always hand the turn back."},
  {o: "Schön. Und was machst du gern in deiner Freizeit?", en: "Nice. And what do you like to do in your free time?", m: "Ich koche gern und gehe oft spazieren. Am Wochenende treffe ich Freunde."},
  {change: true, o: "Übrigens, hast du schon den Kuchen probiert? Meine Schwester hat ihn gebacken.", en: "By the way, have you tried the cake yet? My sister baked it.", m: "Noch nicht, aber er sieht lecker aus! Ist das ein altes Rezept?", t: "Follow the new topic. Ask a question about it."},
  {o: "Ja, er ist ein Familienrezept. Möchtest du ein Stück?", en: "Yes, it is a family recipe. Would you like a piece?", m: "Ja, gern, danke! Ein kleines Stück, bitte."}]},

{id: "coworkers", from: 41, title: "Break time with coworkers", who: "Kollege", intro: "It is the morning break. A coworker talks to you.",
 words: [["der Drucker", "printer"], ["die Abteilung", "department"], ["Das Papier ist alle.", "The paper has run out."], ["kennenlernen", "to get to know"]],
 turns: [
  {o: "Morgen! Hast du schon gefrühstückt?", en: "Morning! Have you had breakfast yet?", m: "Morgen! Ja, ich habe vorhin zu Hause gefrühstückt. Und du?"},
  {o: "Ich auch. Wie war dein Wochenende?", en: "Me too. How was your weekend?", m: "Schön, danke. Wir sind zu meiner Schwiegermutter gefahren und haben dort zusammen gegessen. Und bei dir?", t: "Answer in 2 sentences, then ask back."},
  {o: "Ruhig. Sag mal, kannst du mir kurz helfen? Der Drucker funktioniert nicht.", en: "Quiet. Tell me, can you help me quickly? The printer is not working.", m: "Klar, gern. Was zeigt der Drucker an? Vielleicht ist das Papier alle."},
  {change: true, o: "Danke! Hast du eigentlich den neuen Kollegen schon kennengelernt?", en: "Thanks! Have you met the new colleague yet, by the way?", m: "Nein, noch nicht. Wie heißt er denn, und in welcher Abteilung arbeitet er?"},
  {o: "Er heißt Tim und arbeitet in der Buchhaltung.", en: "His name is Tim and he works in bookkeeping.", m: "Interessant! Dann spreche ich heute mit ihm. Ich möchte nämlich später selbst eine Ausbildung in der Buchhaltung machen."}]},

{id: "family", from: 40, title: "Sunday lunch with your husband's family", who: "Schwiegermutter", intro: "You arrive at your mother-in-law's house for Sunday lunch.",
 words: [["die Schwiegermutter", "mother-in-law"], ["der Stau", "traffic jam"], ["aufräumen", "to tidy up"], ["der Kartoffelsalat", "potato salad"]],
 turns: [
  {o: "Schön, dass ihr da seid! Wie war die Fahrt?", en: "Lovely that you are here! How was the journey?", m: "Danke, gut. Wir sind früh losgefahren, und es gab keinen Stau."},
  {o: "Das freut mich. Was habt ihr denn am Wochenende gemacht?", en: "I am glad. What did you do at the weekend?", m: "Gestern haben wir die Wohnung aufgeräumt, und abends sind wir ins Kino gegangen. Der Film war lustig.", t: "Use Perfekt for what you did, war for how it was."},
  {o: "Wie gefällt dir eigentlich deine Arbeit?", en: "How do you like your work, actually?", m: "Sie gefällt mir gut. Ich arbeite mit netten Kollegen, und ich lerne jeden Tag etwas Neues.", t: "Learn Sie gefällt mir as a block."},
  {change: true, o: "Apropos lernen: Wie läuft dein Deutschkurs?", en: "Speaking of learning: how is your German course going?", m: "Ganz gut! Manchmal ist die Grammatik schwer, aber ich spreche jeden Tag mehr. Ich übe gern mit euch."},
  {o: "Das hört man! Möchtest du noch etwas Kartoffelsalat?", en: "You can hear that! Would you like some more potato salad?", m: "Ja, gern. Er schmeckt wirklich sehr gut. Kann ich das Rezept haben?"}]},

{id: "phone", from: 42, title: "Phone call: a doctor's appointment", who: "Praxis", intro: "You call a doctor's practice. You cannot see the person, so you must listen carefully and ask when you do not understand.",
 words: [["der Termin", "appointment"], ["vereinbaren", "to arrange"], ["die Halsschmerzen (Plural)", "sore throat"], ["der Vormittag", "morning (before noon)"], ["buchstabieren", "to spell"]],
 turns: [
  {o: "Praxis Dr. Weber, guten Morgen.", en: "Dr Weber's practice, good morning.", m: "Guten Morgen, hier spricht Aylin Yilmaz. Ich möchte gern einen Termin vereinbaren."},
  {o: "Worum geht es denn?", en: "What is it about?", m: "Ich habe seit drei Tagen Halsschmerzen.", t: "Seit drei Tagen = for three days (a block for now)."},
  {o: "Wir haben heute um 15 Uhr noch etwas frei. Passt Ihnen das?", en: "We still have something free today at 3 pm. Does that suit you?", m: "Heute schaffe ich es leider nicht. Haben Sie auch morgen Vormittag etwas frei?"},
  {o: "Morgen um 9 Uhr. Wie ist Ihr Name, bitte?", en: "Tomorrow at 9. What is your name, please?", m: "Yilmaz, Y-I-L-M-A-Z. Mein Vorname ist Aylin."},
  {change: true, o: "Entschuldigung, ich habe Sie nicht richtig verstanden. Können Sie den Namen noch einmal buchstabieren?", en: "Sorry, I did not understand you properly. Can you spell the name once more?", m: "Natürlich. Y wie Ypsilon, I, L, M, A, Z wie Zacharias.", t: "On the phone people often ask you to spell. Practise your own name."}]},

{id: "neighbour", from: 45, title: "A polite complaint to a neighbour", who: "Herr Berg", intro: "Your neighbour plays loud music in the evening. You speak to him politely.",
 words: [["der Nachbar", "neighbour"], ["leiser", "quieter"], ["das Verständnis", "understanding"], ["vorschlagen", "to suggest"]],
 turns: [
  {o: "Guten Abend, Sie wollten mich sprechen?", en: "Good evening, you wanted to talk to me?", m: "Guten Abend, Herr Berg. Ja, ich habe ein kleines Problem. Ich höre abends oft laute Musik, und ich kann nicht schlafen."},
  {o: "Oh, das tut mir leid. Wann genau war das?", en: "Oh, I am sorry. When exactly was that?", m: "Gestern und vorgestern, ungefähr von zehn bis elf Uhr."},
  {o: "Wir hatten Besuch, weil mein Sohn Geburtstag hatte.", en: "We had visitors because my son had his birthday.", m: "Das verstehe ich, aber ich muss morgens früh aufstehen, weil ich um sieben Uhr arbeiten muss."},
  {o: "Was schlagen Sie vor?", en: "What do you suggest?", m: "Könnten Sie die Musik nach zehn Uhr bitte leiser machen?", t: "Könnten Sie ... bitte is a polite block."},
  {change: true, o: "Natürlich, das mache ich. Entschuldigung noch einmal.", en: "Of course, I will do that. Sorry once more.", m: "Kein Problem, vielen Dank für Ihr Verständnis. Schönen Abend noch!"}]},

{id: "unexpected", from: 45, title: "Unexpected personal questions", who: "Frau Roth", intro: "You sit next to a friendly stranger on a long train ride. She asks questions you did not prepare for.",
 words: [["vermissen", "to miss (someone or something)"], ["die Heimat", "home country"], ["die Zukunft", "future"], ["sich wünschen", "to wish for"]],
 turns: [
  {o: "Warum lernst du eigentlich Deutsch?", en: "Why are you learning German, actually?", m: "Ich lerne Deutsch, weil ich hier lebe und mit der Familie meines Mannes sprechen möchte. Außerdem möchte ich eine Ausbildung machen.", t: "Reason with weil, then add one more reason."},
  {o: "Und ist Deutsch schwer?", en: "And is German difficult?", m: "Ja, manchmal. Die Artikel sind schwer, aber ich übe jeden Tag, und es wird besser."},
  {o: "Was vermisst du aus deiner Heimat?", en: "What do you miss from your home country?", m: "Ich vermisse vor allem das Essen und meine Familie. Aber wir telefonieren oft."},
  {change: true, o: "Wie findest du das Wetter hier?", en: "How do you find the weather here?", m: "Es ist kälter als bei uns, aber im Sommer ist es schön."},
  {o: "Was wünschst du dir für die Zukunft?", en: "What do you wish for the future?", m: "Ich wünsche mir, dass ich bald ohne Probleme mit allen sprechen kann.", t: "Ich wünsche mir, dass ... is a useful block for big answers."}]},

{id: "boss", from: 49, title: "Talking to your boss: you are late", who: "Herr Wagner", intro: "You arrive late for work. Your boss asks what happened. Be polite, honest and short.",
 words: [["ausfallen", "to be cancelled"], ["der Akku", "battery"], ["die Unterlagen (Plural)", "documents"], ["das Ergebnis", "result"]],
 turns: [
  {o: "Guten Morgen, Frau Yilmaz. Sie sind heute spät. Was ist passiert?", en: "Good morning, Ms Yilmaz. You are late today. What happened?", m: "Guten Morgen, Herr Wagner. Es tut mir leid. Mein Zug ist ausgefallen, und ich musste auf den nächsten warten.", t: "Apologise first, then give the reason."},
  {o: "Haben Sie mich angerufen?", en: "Did you call me?", m: "Nein, leider nicht, weil mein Handy keinen Akku mehr hatte. Das war mein Fehler."},
  {o: "Okay. Aber wir haben um neun Uhr ein Meeting mit dem Kunden. Schaffen Sie das?", en: "Okay. But we have a meeting with the customer at nine. Can you make it?", m: "Ja, ich bin in fünf Minuten bereit. Ich habe die Unterlagen schon gestern vorbereitet."},
  {change: true, o: "Gut. Können Sie bitte danach die Rechnungen für Januar prüfen?", en: "Good. Can you please check the invoices for January afterwards?", m: "Natürlich. Bis wann brauchen Sie das Ergebnis?"},
  {o: "Bis morgen Mittag.", en: "By tomorrow noon.", m: "In Ordnung. Ich schicke Ihnen die Liste bis morgen um zwölf Uhr per E-Mail."}]},

{id: "bossupdate", from: 51, title: "Talking to your boss: a progress report", who: "Herr Wagner", intro: "Your boss asks how far you are with a task. Give an update, mention a problem and say what you will do.",
 words: [["offen", "still open"], ["der Lieferant", "supplier"], ["einverstanden sein", "to agree"], ["fertig", "finished"]],
 turns: [
  {o: "Wie weit sind Sie mit den Rechnungen?", en: "How far are you with the invoices?", m: "Ich habe die Rechnungen von Januar geprüft. Die von Februar sind noch offen."},
  {o: "Gab es Probleme?", en: "Were there any problems?", m: "Ja, bei einer Rechnung stimmt der Betrag nicht, weil die Mehrwertsteuer falsch ist."},
  {o: "Haben Sie schon mit dem Lieferanten gesprochen?", en: "Have you spoken to the supplier yet?", m: "Noch nicht. Ich möchte zuerst wissen, ob Sie damit einverstanden sind.", t: "ob = whether, verb at the end."},
  {change: true, o: "Ja, rufen Sie ihn bitte an.", en: "Yes, please call him.", m: "Gern. Ich rufe ihn heute Nachmittag an und schreibe Ihnen danach kurz, was er gesagt hat."},
  {o: "Gut. Und wann sind Sie mit allem fertig?", en: "Good. And when will you be finished with everything?", m: "Ich glaube, dass ich bis Freitag fertig bin."}]},

{id: "shop", from: 52, title: "Returning a jacket in a shop", who: "Verkäuferin", intro: "You bought a jacket yesterday and want to exchange it.",
 words: [["der Kassenzettel", "till receipt"], ["die Umkleide", "changing room"], ["passen", "to fit"], ["gleich", "the same"]],
 turns: [
  {o: "Guten Tag, kann ich Ihnen helfen?", en: "Good day, can I help you?", m: "Guten Tag. Ich habe diese Jacke gestern gekauft, aber sie ist leider zu klein. Kann ich sie umtauschen?"},
  {o: "Haben Sie den Kassenzettel dabei?", en: "Do you have the receipt with you?", m: "Ja, hier ist er."},
  {o: "Die Jacke gibt es noch in Größe 40 und in Blau.", en: "The jacket is still available in size 40 and in blue.", m: "Dann nehme ich die in Größe 40. Ist sie genauso teuer wie diese?"},
  {o: "Ja, der Preis ist gleich.", en: "Yes, the price is the same.", m: "Gut. Kann ich die Jacke kurz anprobieren?"},
  {change: true, o: "Natürlich, die Umkleide ist dort hinten.", en: "Of course, the changing room is back there.", m: "Danke schön. Wenn sie passt, nehme ich sie."}]},

{id: "landlord", from: 56, title: "Viewing a flat with the landlord", who: "Herr Wagner", intro: "You view a flat. Ask about the costs and show your interest politely.",
 words: [["die Einbauküche", "fitted kitchen"], ["die Geräte (Plural)", "appliances"], ["die Kaution", "deposit"], ["einziehen", "to move in"]],
 turns: [
  {o: "Guten Tag, Frau Yilmaz. Kommen Sie bitte herein.", en: "Good day, Ms Yilmaz. Please come in.", m: "Guten Tag, Herr Wagner. Danke, dass ich die Wohnung ansehen darf."},
  {o: "Das ist die Küche. Sie gehört zur Wohnung.", en: "This is the kitchen. It belongs to the flat.", m: "Sie ist schön. Ist das eine Einbauküche, und gehören die Geräte auch dazu?"},
  {o: "Ja, alles ist dabei. Haben Sie noch Fragen?", en: "Yes, everything is included. Do you have any more questions?", m: "Ja. Können Sie mir bitte sagen, wie hoch die Nebenkosten sind?"},
  {o: "150 Euro im Monat. Dazu kommt die Kaution.", en: "150 euros a month. In addition there is the deposit.", m: "Und wie hoch ist die Kaution? Und wann kann ich einziehen?"},
  {change: true, o: "Drei Monatsmieten. Sie können ab sofort einziehen.", en: "Three months' rent. You can move in immediately.", m: "Vielen Dank. Ich interessiere mich sehr für die Wohnung und melde mich morgen bei Ihnen."}]}
],

errors: {
types: [
 {id: "order", name: "Word order", tip: "Main clause: verb in second place. After weil, dass, wenn, obwohl, ob: verb at the end."},
 {id: "case", name: "Case (Akkusativ / Dativ)", tip: "Wo? = Dativ. Wohin? = Akkusativ. helfen + Dativ."},
 {id: "article", name: "Article / gender", tip: "Learn der, die, das together with the noun."},
 {id: "verb", name: "Verb ending", tip: "ich -e, du -st, er -t, wir -en, ihr -t, sie -en. Irregular: du sprichst."},
 {id: "perfekt", name: "Perfekt (haben or sein, Partizip II)", tip: "Movement and change = sein. Most others = haben."},
 {id: "prep", name: "Preposition with a verb", tip: "Learn the preposition with the verb: sich freuen auf, sich interessieren für."},
 {id: "caps", name: "Capital letters and spelling", tip: "All nouns have a capital letter. ß and umlauts matter."},
 {id: "register", name: "du or Sie (register)", tip: "At work and with strangers: Sie. Emails: Betreff, Sehr geehrte ..., Mit freundlichen Grüßen."}
],
drills: {
 order: [
  {q: "Put in order: gestern / ich / gekauft / habe / eine Jacke", a: ["Gestern habe ich eine Jacke gekauft", "Ich habe gestern eine Jacke gekauft"]},
  {q: "Join with weil: Ich bleibe zu Hause. Es regnet.", a: ["Ich bleibe zu Hause, weil es regnet"]},
  {q: "Put in order: morgen / ich / aufstehen / früh", a: ["Morgen stehe ich früh auf", "Ich stehe morgen früh auf"]},
  {q: "Join with dass: Ich glaube. Er kommt heute.", a: ["Ich glaube, dass er heute kommt"]}],
 case: [
  {q: "Das Bild hängt an ___ Wand. (die Wand)", a: ["der"]},
  {q: "Ich stelle die Lampe auf ___ Tisch. (der Tisch)", a: ["den"]},
  {q: "Ich helfe ___ Mann. (der Mann)", a: ["dem"]},
  {q: "Ich sehe ___ Frau. (die Frau)", a: ["die"]}],
 article: [
  {q: "Which article? ___ Rechnung", a: ["die"]},
  {q: "Which article? ___ Haus", a: ["das"]},
  {q: "Which article? ___ Preis", a: ["der"]},
  {q: "Which article? ___ Sofa", a: ["das"]}],
 verb: [
  {q: "Er ___ jeden Tag Deutsch. (lernen)", a: ["lernt"]},
  {q: "Wir ___ im Büro. (arbeiten)", a: ["arbeiten"]},
  {q: "Du ___ sehr gut Deutsch. (sprechen)", a: ["sprichst"]},
  {q: "Ich ___ es nicht. (wissen)", a: ["weiß"]}],
 perfekt: [
  {q: "Gestern ___ ich ins Kino gegangen. (haben / sein)", a: ["bin"]},
  {q: "Wir ___ Pizza gegessen. (haben / sein)", a: ["haben"]},
  {q: "Er hat ein Buch ___. (lesen)", a: ["gelesen"]},
  {q: "Ich bin nach Berlin ___. (fahren)", a: ["gefahren"]}],
 prep: [
  {q: "Ich freue mich ___ das Wochenende.", a: ["auf"]},
  {q: "Er interessiert sich ___ Zahlen.", a: ["für"]},
  {q: "Wir warten ___ den Bus.", a: ["auf"]},
  {q: "Ich denke oft ___ meine Familie.", a: ["an"]}],
 caps: [
  {q: "Fix the capital letters: ich habe eine neue wohnung gekauft", a: ["Ich habe eine neue Wohnung gekauft"], cs: true},
  {q: "Fix the capital letters: heute kommt mein bruder", a: ["Heute kommt mein Bruder"], cs: true},
  {q: "Fix the capital letters: wir essen brot und käse", a: ["Wir essen Brot und Käse"], cs: true},
  {q: "Fix the capital letters: sie arbeitet im büro", a: ["Sie arbeitet im Büro"], cs: true}],
 register: [
  {q: "Make it formal (Sie): Kannst du mir helfen?", a: ["Können Sie mir helfen"]},
  {q: "Make it formal: Wie geht es dir? (Wie geht es ___?)", a: ["Ihnen"]},
  {q: "Polite request: ___ Sie mir bitte helfen? (können, polite form)", a: ["Könnten"]},
  {q: "Closing of a formal email (3 words)", a: ["Mit freundlichen Grüßen"]}]
}}

};
