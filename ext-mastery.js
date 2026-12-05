/* ===================== ext-mastery.js: Step 1, active vocabulary =====================
   Adds to the Words tab (nothing is replaced):
   - a 5-stage dashboard (introduced, recognized, recalled with help, recalled independently, used independently)
     with the Day 240 targets (70% recalled independently or better, 30% used independently)
   - "Type it": the English meaning is the only clue, you TYPE the German (article included for nouns)
   - "Use it": write your own sentence with a word you can already recall
   - "Add lesson words": brings the word lists of Days 32 and later into your deck
   - words you add or test on a day page (day.html) arrive here through an inbox and become flashcards
   Needs (loaded before): app.js, ext-words.js, mastery-core.js.
   SAVED DATA: only ADDS state.german.vocab.mastery / inbox (see mastery-core.js). Remove the two script tags and
   the site behaves exactly as before. */
(function(){
  "use strict";
  if(window.__EXT_MASTERY__) return;
  var sec = document.getElementById("germanWords");
  if(typeof state === "undefined" || typeof saveData !== "function" || !window.MC || !window.XW || !sec){ console.warn("ext-mastery: needs app.js, ext-words.js, mastery-core.js"); return; }
  window.__EXT_MASTERY__ = true;
  var MC = window.MC, XW = window.XW, STORE = (typeof STORAGE_KEY === "string") ? STORAGE_KEY : "sevenDayPlan.v1";
  MC.use(function(){ return state; }, function(){ saveData(); });

  var E = function(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
  var shuffle = function(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var say = function(t, r){ try{ XW.say(t, r || 0.9); }catch(e){} };
  var gcls = function(g){ return g ? "xw-" + g : ""; };
  var cleanEn = function(s){ return String(s || "").replace(/\s*\(.*?\)/g, "").trim(); };
  var backBtn = '<button class="xw-back" data-wx="hub">← Back to Words</button>';
  var TOKRE = /[A-Za-zÄÖÜäöüß]+/g;

  /* ---------- word entries (same ids as ext-words) ---------- */
  var BYID = {};
  (window.XW_GLOSS_RAW || []).forEach(function(line){
    var p = String(line).split("|"), t = p[0], lem = p[1] || "", en = p[2] || "", parts = lem.split(",").map(function(s){ return s.trim(); }), e = null;
    if(t === "n"){ var m = parts[0].match(/^(der|die|das)\s+(.+)$/); if(!m) return; e = {id: "n:" + m[2].toLowerCase(), t: "n", g: m[1], w: m[2], en: en}; }
    else if(t === "v") e = {id: "v:" + parts[0].toLowerCase(), t: "v", w: parts[0], en: en};
    else if(t === "a") e = {id: "a:" + parts[0].toLowerCase(), t: "a", w: parts[0], en: en};
    else e = {id: "x:" + lem.toLowerCase(), t: "x", w: lem, en: en};
    var id = e.id, k = 2; while(BYID[id]) id = e.id + "#" + (k++);
    e.id = id; BYID[id] = e;
  });
  function entryFor(id, c){
    if(c && c.t === "c"){ var p = MC.parse(c.w); return {id: id, t: "c", g: p.g, w: p.w, en: c.en || ""}; }
    if(BYID[id]) return BYID[id];
    if(id.indexOf("n:") === 0){
      var key = id.slice(2).split("#")[0], hit = null;
      (window.XW_CHUNKS || []).forEach(function(ch){ ch.v.forEach(function(v){ if(!hit && v.n && v.g && v.n.toLowerCase() === key) hit = {id: id, t: "n", g: v.g, w: v.n, en: String(v.en || "").replace(/\.$/, "")}; }); });
      return hit;
    }
    return null;
  }
  function deck(){
    var cards = (state.german && state.german.vocab && state.german.vocab.cards) || {}, out = [];
    Object.keys(cards).forEach(function(id){ var c = cards[id], e = entryFor(id, c); if(e) out.push({id: id, card: c, e: e, key: MC.keyOf(e.w)}); });
    return out;
  }
  var stageOfItem = function(x, mm){ return MC.stageFrom(x.card, mm[x.key]); };
  var lemma = function(e){ return (e.g ? '<span class="xw-art ' + gcls(e.g) + '">' + e.g + "</span> " : "") + '<b class="' + gcls(e.g) + '">' + E(e.w) + "</b>"; };
  var plain = function(e){ return (e.g ? e.g + " " : "") + e.w; };

  /* ---------- inbox: words from day pages become flashcards ---------- */
  function processInbox(){
    var items = MC.takeInbox(); if(!items.length) return {added: 0, skipped: 0};
    var have = {}, added = 0, skipped = 0;
    deck().forEach(function(x){ have[x.key] = 1; });
    items.forEach(function(it){
      var p = MC.parse(it.de), key = MC.keyOf(p.w);
      if(!key || have[key] || p.w.split(" ").length > 2){ skipped++; return; }
      var done = false;
      if(/^[A-Za-zÄÖÜäöüß]+$/.test(p.w)){
        var r = XW.resolve(p.w, false);
        if(r.e && !r.via && MC.keyOf(r.e.w) === key) done = XW.addCard(r.e, it.src || "lesson");
      }
      if(!done) XW.addCard(null, it.src || "lesson", {id: "c:" + p.w.toLowerCase(), w: (p.g ? p.g + " " : "") + p.w, en: it.en || "", ex: ""});
      have[key] = 1; added++;
    });
    try{ saveData(); }catch(e){}
    return {added: added, skipped: skipped};
  }
  function refreshFromStorage(){                      // a day page may have changed mastery / inbox in another tab or page
    try{
      var raw = localStorage.getItem(STORE); if(!raw) return;
      var fresh = JSON.parse(raw), fv = fresh && fresh.german && fresh.german.vocab; if(!fv) return;
      var v = state.german.vocab || (state.german.vocab = {});
      if(fv.mastery) v.mastery = fv.mastery;
      if(Array.isArray(fv.inbox)) v.inbox = fv.inbox;
    }catch(e){}
  }

  /* ---------- dashboard ---------- */
  var COLORS = ["#b8b8b8", "#e3b04b", "#d9822b", "#2e7d32", "#1b5e20"];
  function counts(){
    var mm = MC.look(), c = [0, 0, 0, 0, 0], L = deck();
    L.forEach(function(x){ c[stageOfItem(x, mm) - 1]++; });
    return {c: c, n: L.length};
  }
  function dash(){
    var s = counts(), n = s.n, c = s.c, ind = n ? Math.round((c[3] + c[4]) / n * 100) : 0, used = n ? Math.round(c[4] / n * 100) : 0;
    var bar = n ? c.map(function(k, i){ return k ? '<span style="flex:' + k + ';background:' + COLORS[i] + '" title="' + MC.STAGES[i] + ': ' + k + '"></span>' : ""; }).join("") : "";
    var leg = MC.STAGES.map(function(nm, i){ return '<span class="xm-leg"><i style="background:' + COLORS[i] + '"></i>' + (i + 1) + " " + nm + " <b>" + c[i] + "</b></span>"; }).join("");
    return '<div class="xw-h">Active vocabulary: can you really say the word?</div>'
      + (n ? '<div class="xm-bar">' + bar + "</div>" : '<div class="xw-note">Your deck is empty. Use “Add lesson words” below, or tap a word in any text.</div>')
      + '<div class="xm-legend">' + leg + "</div>"
      + '<div class="xw-note">Day 240 target: <b>' + ind + '%</b> of your words recalled independently or better (goal 70%) and <b>' + used + '%</b> used in your own sentences (goal 30%). Tapping “I knew it” never gets a word past stage 3.</div>'
      + '<div class="xw-hubgrid">'
      + '<button class="xw-big primary" data-mx="recall">⌨️ Type it<small>English meaning in, German out, article included</small></button>'
      + '<button class="xw-big" data-mx="use">✍️ Use it<small>write your own sentence with a word you know</small></button>'
      + '<button class="xw-big" data-mx="import">📥 Add lesson words<small>words from Day 32 to today into your deck</small></button>'
      + '<div class="xw-note" id="xmMsg"></div></div>';
  }
  var mo = null;
  function inject(){
    var grid = sec.querySelector(".xw-hubgrid");
    if(!grid || sec.querySelector(".xm-box")) return;
    var box = document.createElement("div"); box.className = "xm-box"; box.innerHTML = dash(); grid.after(box);
  }
  function watch(){ if(mo) mo.observe(sec, {childList: true}); }
  function showMsg(t){ var el = document.getElementById("xmMsg"); if(el) el.textContent = t; }
  function refreshBox(){ var b = sec.querySelector(".xm-box"); if(b) b.innerHTML = dash(); }
  mo = new MutationObserver(function(){ mo.disconnect(); try{ inject(); }catch(e){ console.warn("ext-mastery", e); } watch(); });
  watch();

  /* ---------- sessions ---------- */
  var M = null;
  function today(){ return MC.today(); }
  function taught(x, m){ return x.card.box >= 1 || (m && m.last); }
  function pickRecall(more){
    var mm = MC.look(), t = today(), L = deck().filter(function(x){ return taught(x, mm[x.key]); });
    var due = L.filter(function(x){ var m = mm[x.key]; return more || !m || !m.due || m.due <= t; });
    due.sort(function(a, b){ var sa = stageOfItem(a, mm), sb = stageOfItem(b, mm); return sa - sb || String((mm[a.key] || {}).due || "").localeCompare(String((mm[b.key] || {}).due || "")); });
    return shuffle(due.slice(0, 10));
  }
  function pickUse(){
    var mm = MC.look(), t = today();
    var L = deck().filter(function(x){
      var m = mm[x.key], st = stageOfItem(x, mm); if(st < 3 || st > 4 && MC.useDays(m) >= MC.NEED_USES) return false;
      return !(m && (m.uses || []).some(function(u){ return u.d === t; }));
    });
    L.sort(function(a, b){ return stageOfItem(b, mm) - stageOfItem(a, mm); });
    return shuffle(L.slice(0, 5));
  }
  function start(mode, more){
    var q = mode === "recall" ? pickRecall(more) : pickUse();
    M = {mode: mode, q: q, i: 0, ok: 0, no: 0, step: "ask", hint: false, again: {}, res: null, typed: "", sres: null};
    render();
  }
  function stageLine(x){
    var mm = MC.look(), m = mm[x.key], st = stageOfItem(x, mm), extra = "";
    if(st === 3 || st === 2) extra = " (" + Math.min(MC.NEED_DAYS, (m && m.days || []).length) + " of " + MC.NEED_DAYS + " days typed without a hint)";
    if(st === 4) extra = " (" + Math.min(MC.NEED_USES, MC.useDays(m)) + " of " + MC.NEED_USES + " days used in your own sentences)";
    return "Stage " + st + " of 5: " + MC.STAGES[st - 1] + extra;
  }
  function endScreen(title, sub, again){
    sec.innerHTML = backBtn + '<div class="xw-stage"><div class="xw-done">' + (M.q.length ? "🎉" : "🌱") + '</div><div class="xw-q">' + E(title) + '</div><div class="xw-sub">' + sub + "</div>"
      + '<div class="xw-row" style="justify-content:center">' + (again || "") + "</div></div>";
  }
  function render(){
    if(!M) return;
    if(M.i >= M.q.length){
      if(M.mode === "recall"){
        if(!M.q.length) return endScreen("Nothing due right now", "Review some flashcards first (a word must be reviewed once before it is tested), or come back tomorrow.", '<button class="xw-btn ghost" data-mx="recall-more">Practise anyway</button>');
        return endScreen("Type it done", M.ok + " right without help · " + M.no + " to come back soon", '<button class="xw-btn" data-mx="recall">Another round</button>');
      }
      if(!M.q.length) return endScreen("No word is ready for a sentence", "Use it needs words at stage 3 or higher, and one sentence per word per day. Do Type it first.", "");
      return endScreen("Use it done", M.ok + " sentence(s) saved. Say each one out loud once more.", '<button class="xw-btn" data-mx="use">Another round</button>');
    }
    var x = M.q[M.i], e = x.e;
    if(M.mode === "recall"){
      var typedBlock = "", fb = "";
      if(M.step === "ask"){
        var hint = M.hint ? '<div class="xw-sub">Hint: <b>' + E(e.w.charAt(0)) + "</b> + " + (e.w.length - 1) + " more letters" + (e.g ? " (the article is yours to find)" : "") + "</div>" : "";
        typedBlock = hint + '<input class="xw-in" id="xmIn" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="' + (e.g ? "article + word, e.g. der Tisch" : "type the German") + '">'
          + '<div class="xw-row" style="justify-content:center"><button class="xw-btn ghost" data-mx="hint"' + (M.hint ? " disabled" : "") + '>Hint</button><button class="xw-btn" data-mx="check">Check</button></div>';
      }else{
        var r = M.res, good = r === "ok";
        var msg = {ok: M.hint ? "Right, but you used the hint, so this counts as “with help”." : "Right! No help needed.", article: "Right word, but the article is missing or wrong. Learn it together: ", close: "Almost, check the spelling: ", wrong: "Not this time. The answer is: "}[r];
        fb = '<div class="xw-ans">' + lemma(e) + ' <button class="xw-btn ghost" data-say="' + E(plain(e)) + '">🔊</button></div><div class="xw-sub">' + msg + (good ? "" : "") + '</div>'
          + (M.typed ? '<div class="xw-note">You typed: ' + E(M.typed) + "</div>" : "") + '<div class="xw-note">' + E(stageLine(x)) + "</div>"
          + '<div class="xw-row" style="justify-content:center"><button class="xw-btn" data-mx="next">Next →</button></div>';
      }
      sec.innerHTML = backBtn + '<div class="xw-stage"><div class="xw-top"><span>' + (M.i + 1) + " / " + M.q.length + '</span><span>type it</span></div><div class="xw-sub">What is this in German?</div><div class="xw-q">'
        + E(cleanEn(e.en)) + '</div><div class="xw-sub">' + ({n: "noun", v: "verb", a: "adjective"}[e.t] || "word") + "</div>" + (M.step === "ask" ? typedBlock : fb) + "</div>";
      var inp = document.getElementById("xmIn"); if(inp) inp.focus();
      return;
    }
    /* use it */
    var body;
    if(M.step === "ask"){
      body = '<div class="xw-sub">Write one sentence of your own with this word. About your life, not a copy of an example.</div><textarea class="xw-in" id="xmIn" rows="3" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Ich ..."></textarea>'
        + '<div class="xw-row" style="justify-content:center"><button class="xw-btn" data-mx="usecheck">Save my sentence</button></div>';
    }else if(M.sres === "short"){
      body = '<div class="xw-sub">Make it a real sentence (at least 4 words).</div><textarea class="xw-in" id="xmIn" rows="3">' + E(M.typed) + '</textarea><div class="xw-row" style="justify-content:center"><button class="xw-btn" data-mx="usecheck">Save my sentence</button></div>';
    }else if(M.sres === "missing"){
      body = '<div class="xw-sub">I could not find the word in your sentence. Check the form, or confirm it is there.</div><textarea class="xw-in" id="xmIn" rows="3">' + E(M.typed) + '</textarea>'
        + '<div class="xw-row" style="justify-content:center"><button class="xw-btn ghost" data-mx="usecheck">Check again</button><button class="xw-btn" data-mx="usemanual">The word is in there, save it</button></div>';
    }else{
      body = '<div class="xw-ex">' + E(M.typed) + ' <button class="xw-btn ghost" data-say="' + E(M.typed) + '">🔊</button></div><div class="xw-note">Saved. I cannot check your grammar, so say it out loud and compare with the models in your lessons.</div>'
        + '<div class="xw-note">' + E(stageLine(x)) + '</div><div class="xw-row" style="justify-content:center"><button class="xw-btn" data-mx="next">Next →</button></div>';
    }
    sec.innerHTML = backBtn + '<div class="xw-stage"><div class="xw-top"><span>' + (M.i + 1) + " / " + M.q.length + '</span><span>use it</span></div><div class="xw-q">' + lemma(e) + '</div><div class="xw-sub">' + E(cleanEn(e.en)) + "</div>" + body + "</div>";
    var ta = document.getElementById("xmIn"); if(ta && M.step === "ask" || M.sres === "short" || M.sres === "missing"){ if(ta) ta.focus(); }
  }
  function hasWord(x, text){
    var toks = text.match(TOKRE) || [];
    if(toks.length < 4) return "short";
    for(var i = 0; i < toks.length; i++){
      var r = XW.resolve(toks[i], i === 0);
      if(r.e && r.e.id === x.id) return "ok";
      var f = MC.fold(toks[i]), stem = x.key.slice(0, Math.max(3, x.key.length - 3));
      if(x.key.indexOf(" ") < 0 && f.length >= 3 && f.indexOf(stem) === 0) return "ok";
    }
    return "missing";
  }

  /* ---------- import lesson words ---------- */
  function loadScript(src){
    return new Promise(function(res){ var s = document.createElement("script"); s.src = src + "?t=" + Date.now(); s.onload = function(){ res(true); }; s.onerror = function(){ res(false); }; document.head.appendChild(s); });
  }
  async function importWords(){
    showMsg("Reading the lesson files ...");
    var last = (typeof germanCurrentDay === "number" && germanCurrentDay > 0) ? germanCurrentDay : 37;
    await loadScript("days-meta.js");
    var meta = window.DAY_META || {}, loaded = {}, rows = [];
    var days = Object.keys(meta).map(Number).filter(function(d){ return d >= 32 && d <= last; }).sort(function(a, b){ return a - b; });
    for(var i = 0; i < days.length; i++){
      var m = meta[days[i]]; if(!m || !m.file) continue;
      if(!(m.file in loaded)) loaded[m.file] = await loadScript(m.file);
    }
    days.forEach(function(d){
      var D = (window.DAYS || {})[d], b = D && D.blocks && D.blocks[0]; if(!b) return;
      b.parts.forEach(function(p){ if(p.t === "words") (p.rows || []).forEach(function(r){ rows.push(r); }); });
    });
    MC.inboxAdd(rows, "lessons");
    var r = processInbox();
    refreshBox(); showMsg(r.added ? r.added + " new words are in your deck (new ones come in 20 a day). Day 31 is a separate page, add its words there." : "Nothing new to add. " + (rows.length ? "Everything is already in your deck." : "No word lists were found."));
  }

  /* ---------- events ---------- */
  sec.addEventListener("click", function(ev){
    var b = ev.target.closest("[data-mx]"); if(!b || b.disabled) return;
    var a = b.dataset.mx;
    if(a === "recall") return start("recall", false);
    if(a === "recall-more") return start("recall", true);
    if(a === "use") return start("use");
    if(a === "import"){ b.disabled = true; importWords().then(function(){ b.disabled = false; }); return; }
    if(!M) return;
    var x = M.q[M.i];
    if(a === "hint"){ M.hint = true; var keep = (document.getElementById("xmIn") || {}).value || ""; render(); var i2 = document.getElementById("xmIn"); if(i2) i2.value = keep; return; }
    if(a === "check"){
      var typed = (document.getElementById("xmIn") || {}).value || "", r = MC.check(typed, {g: x.e.g, w: x.e.w});
      if(r === "empty") return;
      M.typed = typed; M.res = r;
      if(!M.again[x.key]) MC.record(x.key, r, M.hint);          // only the first try counts, never a retry after seeing the answer
      if(r === "ok" && !M.hint) M.ok++; else{ M.no++; if(!M.again[x.key]){ M.again[x.key] = 1; M.q.splice(Math.min(M.q.length, M.i + 4), 0, x); } }
      M.step = "fb"; render(); say(plain(x.e)); return;
    }
    if(a === "usecheck" || a === "usemanual"){
      var text = ((document.getElementById("xmIn") || {}).value || "").trim(); if(!text) return;
      M.typed = text;
      var h = a === "usemanual" ? "ok" : hasWord(x, text);
      if(h === "ok" || a === "usemanual"){
        if(a === "usemanual" && (text.match(TOKRE) || []).length < 4){ M.sres = "short"; M.step = "fb"; return render(); }
        MC.addUse(x.key, text, a === "usemanual"); M.ok++; M.sres = "saved"; M.step = "fb"; render(); say(text); return;
      }
      M.sres = h; M.step = "fb"; return render();
    }
    if(a === "next"){ M.i++; M.step = "ask"; M.hint = false; M.res = null; M.typed = ""; M.sres = null; return render(); }
  });
  sec.addEventListener("keydown", function(ev){
    if(ev.key === "Enter" && ev.target && ev.target.id === "xmIn" && ev.target.tagName === "INPUT"){ ev.preventDefault(); var b = sec.querySelector('[data-mx="check"]'); if(b) b.click(); }
  });
  function wake(){ refreshFromStorage(); var r = processInbox(); if(r.added) refreshBox(); }
  document.addEventListener("visibilitychange", function(){ if(!document.hidden) wake(); });
  window.addEventListener("pageshow", wake);

  /* ---------- look ---------- */
  var css = document.createElement("style");
  css.textContent = ".xm-box{margin:14px 0 4px;}.xm-bar{display:flex;height:14px;border-radius:99px;overflow:hidden;background:var(--line,#ddd);margin:8px 0;}"
    + ".xm-legend{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:12px;color:var(--grey-dark,#666);margin:6px 0 8px;}.xm-leg i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:4px;}"
    + "textarea.xw-in{resize:vertical;min-height:70px;}";
  document.head.appendChild(css);

  wake();
  console.info("ext-mastery: ready");
})();
