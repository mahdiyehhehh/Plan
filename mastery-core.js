/* ===================== mastery-core.js: active vocabulary, shared logic =====================
   Used by ext-mastery.js (Words tab on index.html) and by day.html (type-it check under a word list).
   Every word gets one of 5 stages. Multiple choice and "I knew it" taps can never reach stage 4 or 5.
     1 Introduced             the word is in your deck but has not been reviewed yet
     2 Recognized             you reviewed it once (flashcard box 1)
     3 Recalled with help     flashcard box 2 or more, or typed from its meaning with the hint
     4 Recalled independently typed from its meaning, no hint, correct on 2 different days, last try correct
     5 Used independently     you wrote 2 original sentences with it on 2 different days
   A wrong typed answer takes a word back out of stage 4. Stages are computed, never stored, so nothing can drift.
   SAVED DATA: only ADDS state.german.vocab.mastery (per word) and state.german.vocab.inbox (words waiting to
   join the deck). Nothing existing is renamed or changed. Remove the script tags and the site behaves as before. */
(function(){
  "use strict";
  if(window.MC) return;
  var KEY = "sevenDayPlan.v1";
  var STAGES = ["Introduced", "Recognized", "Recalled with help", "Recalled independently", "Used independently"];
  var GAPS = [1, 2, 4, 8, 16, 30];     // days until a word is asked again after 1, 2, 3 ... independent successes
  var NEED_DAYS = 2, NEED_USES = 2;

  function pad(n){ return (n < 10 ? "0" : "") + n; }
  function iso(d){ return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today(){ return iso(new Date()); }
  function plus(s, n){ var p = s.split("-").map(Number); return iso(new Date(p[0], p[1] - 1, p[2] + n)); }

  /* ---------- text helpers ---------- */
  function fold(s){
    return String(s == null ? "" : s).toLowerCase().replace(/ß/g, "ss").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue")
      .replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  }
  function parse(de){
    var s = String(de == null ? "" : de).replace(/\s+/g, " ").trim().replace(/[.!?]+$/, ""), g = null;
    var m = s.match(/^(der|die|das)\s+(.+)$/i);
    if(m){ g = m[1].toLowerCase(); s = m[2]; }
    return {g: g, w: s};
  }
  function keyOf(w){ return fold(String(w == null ? "" : w).replace(/^(der|die|das)\s+/i, "").replace(/^sich\s+/i, "")); }
  function lev(a, b){
    var m = a.length, n = b.length, i, j, prev = [], cur;
    for(j = 0; j <= n; j++) prev[j] = j;
    for(i = 1; i <= m; i++){
      cur = [i];
      for(j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a.charAt(i - 1) === b.charAt(j - 1) ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  /* typed answer against a target {g: der|die|das|null, w: "Tisch"}
     ok = fully right | article = right word, article missing or wrong | close = one typo | wrong | empty */
  function check(typed, tgt){
    var t = fold(typed); if(!t) return "empty";
    var w = keyOf(tgt.w), tt = t.replace(/^sich /, "");
    if(tgt.g){
      var exp = fold(tgt.g) + " " + w, noart = tt.replace(/^(der|die|das) /, "");
      if(tt === exp) return "ok";
      if(noart === w) return "article";
      if(exp.length >= 7 && lev(tt, exp) <= 1) return "close";
      if(w.length >= 5 && lev(noart, w) <= 1) return "close";
      return "wrong";
    }
    tt = tt.replace(/^(der|die|das) /, "");
    if(tt === w) return "ok";
    if(w.length >= 6 && lev(tt, w) <= 1) return "close";
    return "wrong";
  }

  /* ---------- saved data ---------- */
  var live = null;                                   // index.html passes its own state object, so nothing is overwritten
  function use(get, save){ live = {get: get, save: save}; }
  function vocab(st){
    if(!st.german || typeof st.german !== "object") st.german = {};
    var v = st.german.vocab;
    if(!v || typeof v !== "object") v = st.german.vocab = {};
    if(!v.mastery || typeof v.mastery !== "object") v.mastery = {};
    if(!Array.isArray(v.inbox)) v.inbox = [];
    return v;
  }
  function backupOnce(raw){
    try{ var bk = KEY + ".backup-before-mastery"; if(raw && !localStorage.getItem(bk)) localStorage.setItem(bk, raw); }catch(e){}
  }
  function change(fn){                               // read, change, save
    try{
      if(live){ var r0 = fn(vocab(live.get())); live.save(); return r0; }
      var raw = localStorage.getItem(KEY), st = raw ? JSON.parse(raw) : {weeks: {}};
      if(!st || typeof st !== "object") return null;
      if(!st.weeks) st.weeks = {};
      backupOnce(raw);
      var r = fn(vocab(st));
      localStorage.setItem(KEY, JSON.stringify(st));
      return r;
    }catch(e){ console.warn("mastery-core: could not save", e); return null; }
  }
  function look(){                                   // read only: the whole mastery map
    try{
      if(live) return vocab(live.get()).mastery;
      var raw = localStorage.getItem(KEY); if(!raw) return {};
      var st = JSON.parse(raw); return (st && st.german && st.german.vocab && st.german.vocab.mastery) || {};
    }catch(e){ return {}; }
  }
  function rec(v, key){
    var m = v.mastery[key];
    if(!m || typeof m !== "object") m = v.mastery[key] = {};
    if(!Array.isArray(m.days)) m.days = [];
    if(!Array.isArray(m.uses)) m.uses = [];
    return m;
  }

  /* ---------- recording ---------- */
  function record(key, res, hinted){
    return change(function(v){
      var m = rec(v, key), t = today();
      m.last = t; m.n = (m.n || 0) + 1;
      if(res === "ok" && !hinted){
        if(m.days.indexOf(t) < 0) m.days.push(t);
        if(m.days.length > 4) m.days.shift();
        m.lastOk = true; m.k = Math.min(GAPS.length, (m.k || 0) + 1); m.due = plus(t, GAPS[m.k - 1]);
      }else if(res === "ok"){                         // right, but only with the hint
        m.help = (m.help || 0) + 1; m.lastOk = false; m.due = plus(t, 1);
      }else if(res === "wrong"){
        m.fail = (m.fail || 0) + 1; m.days = []; m.k = 0; m.lastOk = false; m.due = t;
      }else{                                          // article or close: not counted, comes back soon
        if(res === "article") m.art = (m.art || 0) + 1;
        m.lastOk = false; m.due = t;
      }
      return true;
    });
  }
  function addUse(key, sentence, manual){
    return change(function(v){
      var m = rec(v, key);
      m.uses.push({d: today(), s: String(sentence || "").slice(0, 200), m: manual ? 1 : 0});
      if(m.uses.length > 6) m.uses.shift();
      return true;
    });
  }
  function useDays(m){
    var seen = {}, n = 0;
    (m && m.uses || []).forEach(function(u){ if(u && u.d && !seen[u.d]){ seen[u.d] = 1; n++; } });
    return n;
  }
  /* ---------- stages (computed) ---------- */
  function stageFrom(card, m){
    var base = (!card || !card.box) ? 1 : (card.box >= 2 ? 3 : 2);
    if(m){
      if(useDays(m) >= NEED_USES) return 5;
      if(m.days && m.days.length >= NEED_DAYS && m.lastOk) return 4;
      if(m.help > 0 && base < 3) base = 3;
    }
    return base;
  }
  function stageOf(key, card){ return stageFrom(card, look()[key]); }

  /* ---------- words waiting to join the deck (index.html turns them into cards) ---------- */
  function inboxAdd(rows, src){
    return change(function(v){
      var have = {}, n = 0;
      v.inbox.forEach(function(x){ have[keyOf(parse(x.de).w)] = 1; });
      (rows || []).forEach(function(r){
        var p = parse(r[0]), k = keyOf(p.w);
        if(!k || have[k] || p.w.split(" ").length > 2) return;
        have[k] = 1; v.inbox.push({de: String(r[0]), en: String(r[1] || ""), src: src || "lesson", d: today()}); n++;
      });
      if(v.inbox.length > 400) v.inbox = v.inbox.slice(-400);
      return n;
    }) || 0;
  }
  function takeInbox(){
    return change(function(v){ var a = v.inbox.slice(); v.inbox = []; return a; }) || [];
  }

  window.MC = {STAGES: STAGES, NEED_DAYS: NEED_DAYS, NEED_USES: NEED_USES, today: today, plus: plus, fold: fold, parse: parse, keyOf: keyOf,
    check: check, use: use, record: record, addUse: addUse, useDays: useDays, stageFrom: stageFrom, stageOf: stageOf, look: look,
    inboxAdd: inboxAdd, takeInbox: takeInbox};
})();
