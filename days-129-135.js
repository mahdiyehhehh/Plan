/* days-129-135.js: lesson content for Days 129 to 135 (read by day.html). Each day has 6 blocks of 30 minutes.
   Week 15 of the CURRICULUM_REDESIGN: passive extensions, invoicing and Mahnwesen. Level B2 start. Language only: no accounting course.
   Day 129 = passive with modal verbs (muss geprüft werden). Day 130 = passive Perfekt (ist geprüft worden).
   Day 131 = Zustandspassiv vs Vorgangspassiv and describing a process. Day 132 = Rechnungsstellung: the details of an invoice.
   Day 133 = Mahnwesen and payment methods (a polite payment reminder). Day 134 = week 15 review (mixed check, Weeks 12 to 15; no unseen task).
   Day 135 = speaking and writing: health and sport, a reminder call. Real-German listening (strand L3) is done by the learner from ext-resources.js.
   No new role-play or frame is defined. Speaking-lab parts reuse existing ids only (roleplay: freundin, buchung, bossupdate; frame: feel, explain; repair sets: react, check, keep, time).
   The unused draft days-89-91.js was read as a source for the idea of the three passive days; the pages below are new B2-level texts. */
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
var DICT = function(title, de){ return {t: "text", title: title, de: de, hide: true, note: "Listen 3 times. Write. Then check."}; };
var SAY = function(title, items){ return {t: "say", title: title, items: items}; };
var WR = function(title, goal, starters, model){ var o = {t: "write", goal: goal, starters: starters}; if(title) o.title = title; if(model) o.model = model; return o; };
var LI = function(title, items){ return {t: "list", title: title, items: items}; };
var B = function(title, goal, parts){ return {title: title, goal: goal, parts: parts}; };

/* TRUNCATED-FOR-SAFETY-MARKER */
})();
