/* ===================== speak-core.js: Step 2, speaking, conversation and mistakes, shared logic =====================
   Used by day.html (parts of type recall, express, frame, roleplay, repair, errlog) and by speak.html (the Speaking lab).
   Content lives in speak-data.js (frameworks, role-plays, repair phrases, mistake drills).
   What it does:
   - recall    typed sentence-completion check (answer typed, checked, logged)
   - express   a situation in English, you say the German aloud, reveal the model, rate yourself
   - frame     a reusable speaking framework: full example, the parts, words and grammar, your turn with a timer and checks
   - roleplay  a conversation with follow-up questions and a change of topic: they speak, you answer, then see a model
   - repair    phrases for asking, buying time, rephrasing and explaining a word you cannot remember
   - errlog    tick the kinds of mistakes you found in your own text; frequent ones become short drills
   SAVED DATA: only ADDS state.german.speak = {frames, scenes, express, recall, errors, drills}. Nothing existing is
   renamed or changed. One untouched copy is kept in sevenDayPlan.v1.backup-before-speak. Remove the script tags and the
   site behaves as before. Nothing here checks your grammar: self-ratings are self-ratings, and the page says so. */
(function(){
  "use strict";
  if(window.SP) return;
  var KEY = "sevenDayPlan.v1";

  /* ---------- small helpers ---------- */
  function pad(n){ return (n < 10 ? "0" : "") + n; }
  function iso(d){ return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today(){ return iso(new Date()); }
  function plus(s, n){ var p = s.split("-").map(Number); return iso(new Date(p[0], p[1] - 1, p[2] + n)); }
  function E(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]; }); }
  function fold(s){
    return String(s == null ? "" : s).toLowerCase().replace(/ß/g, "ss").replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue")
      .replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
  }
  function same(typed, answers, cs){
    var t = String(typed || "").trim(); if(!t) return false;
    var norm = function(s){ return cs ? String(s).replace(/[.!?]+$/, "").replace(/\s+/g, " ").trim() : fold(s); };
    var nt = norm(t);
    return (answers || []).some(function(a){ return norm(a) === nt; });
  }
  function shuffle(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function D(){
    var d = window.SPEAK_DATA || {};
    return {frames: d.frames || [], repair: d.repair || [], circ: d.circ || [], scenes: d.scenes || [], errors: d.errors || {types: [], drills: {}}};
  }

  /* ---------- saved data ---------- */
  var live = null;                                   // index.html may hand over its own state object
  function use(get, save){ live = {get: get, save: save}; }
  function sd(st){
    if(!st.german || typeof st.german !== "object") st.german = {};
    var s = st.german.speak;
    if(!s || typeof s !== "object") s = st.german.speak = {};
    ["frames", "scenes", "express", "recall", "errors", "drills"].forEach(function(k){ if(!s[k] || typeof s[k] !== "object") s[k] = {}; });
    return s;
  }
  function backupOnce(raw){
    try{ var bk = KEY + ".backup-before-speak"; if(raw && !localStorage.getItem(bk)) localStorage.setItem(bk, raw); }catch(e){}
  }
  function change(fn){
    try{
      if(live){ var r0 = fn(sd(live.get())); live.save(); return r0; }
      var raw = localStorage.getItem(KEY), st = raw ? JSON.parse(raw) : {weeks: {}};
      if(!st || typeof st !== "object") return null;
      if(!st.weeks) st.weeks = {};
      backupOnce(raw);
      var r = fn(sd(st));
      localStorage.setItem(KEY, JSON.stringify(st));
      return r;
    }catch(e){ console.warn("speak-core: could not save", e); return null; }
  }
  function whole(){
    try{ return live ? live.get() : JSON.parse(localStorage.getItem(KEY) || "{}"); }catch(e){ return {}; }
  }
  function look(){ var st = whole(); return (st && st.german && st.german.speak) || {}; }
  function curDay(){ var st = whole(); return (st && st.german && +st.german.currentDay) || 37; }
  function bump(map, key, fn){
    var r = map[key]; if(!r || typeof r !== "object") r = map[key] = {};
    fn(r); r.last = today(); return r;
  }
  function logFrame(id, how){ return change(function(s){ bump(s.frames, id, function(r){ r.n = (r.n || 0) + 1; if(how === "auto") r.auto = (r.auto || 0) + 1; else r.help = (r.help || 0) + 1; }); return true; }); }
  function logScene(id, ok, total){ return change(function(s){ bump(s.scenes, id, function(r){ r.n = (r.n || 0) + 1; r.ok = (r.ok || 0) + ok; r.total = (r.total || 0) + total; }); return true; }); }
  function logExpress(key, ok){ return change(function(s){ bump(s.express, key, function(r){ r.n = (r.n || 0) + 1; if(ok) r.ok = (r.ok || 0) + 1; else r.help = (r.help || 0) + 1; }); return true; }); }
  function logRecall(key, ok){ return change(function(s){ bump(s.recall, key, function(r){ r.n = (r.n || 0) + 1; if(ok) r.ok = (r.ok || 0) + 1; }); return true; }); }
  function logDrill(type, ok, total){ return change(function(s){ bump(s.drills, type, function(r){ r.n = (r.n || 0) + 1; r.ok = (r.ok || 0) + ok; r.total = (r.total || 0) + total; }); return true; }); }
  function logErrors(types){
    return change(function(s){
      var t = today(), day = s.errors[t]; if(!day || typeof day !== "object") day = s.errors[t] = {};
      types.forEach(function(k){ day[k] = (day[k] || 0) + 1; });
      var from = plus(t, -60); Object.keys(s.errors).forEach(function(d){ if(d < from) delete s.errors[d]; });
      return true;
    });
  }
  function recentErrors(days){
    var s = look(), out = {}, from = plus(today(), -days);
    Object.keys(s.errors || {}).forEach(function(d){ if(d >= from) Object.keys(s.errors[d]).forEach(function(t){ out[t] = (out[t] || 0) + s.errors[d][t]; }); });
    return out;
  }

  /* ---------- speech ---------- */
  var voice = null;
  function pickVoice(){ try{ voice = speechSynthesis.getVoices().filter(function(v){ return /^de(-|_)/i.test(v.lang); })[0] || null; }catch(e){} }
  try{ pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }catch(e){}
  function say(t){
    if(!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;
    try{ speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(String(t)); u.lang = "de-DE"; u.rate = 0.9; if(voice) u.voice = voice; speechSynthesis.speak(u); }catch(e){}
  }
  document.addEventListener("click", function(ev){
    var b = ev.target && ev.target.closest && ev.target.closest("[data-spsay]");
    if(b) say(b.getAttribute("data-spsay"));
  });
  function hear(t, label){ return '<button type="button" class="sp-say" data-spsay="' + E(t) + '">' + (label || "Hear") + "</button>"; }

  /* ---------- typed quiz (recall parts and mistake drills) ---------- */
  function runQuiz(el, o){
    var items = o.items, n = items.length, st;
    function init(log){ st = {i: 0, ok: 0, missed: [], step: "ask", typed: "", good: false, log: log, fin: false}; }
    init(true);
    function draw(){
      if(st.i >= n){
        var h = '<div class="sp-card"><div class="sp-big">' + st.ok + " of " + n + " right</div>";
        if(st.missed.length) h += '<div class="sp-note">To repeat tomorrow:</div><ul>' + st.missed.map(function(m){ return "<li>" + E(m.q) + " &rarr; <b>" + E(m.a) + "</b></li>"; }).join("") + "</ul>";
        h += '<div class="sp-row"><button type="button" class="sp-btn ghost" data-a="again">Do it again</button>' + (o.back ? '<button type="button" class="sp-btn ghost" data-a="back">Back</button>' : "") + "</div></div>";
        el.innerHTML = h;
        if(st.log && !st.fin && o.onDone){ o.onDone(st.ok, n); }
        st.fin = true; return;
      }
      var x = items[st.i], body;
      if(st.step === "ask"){
        body = '<input class="sp-in" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="type your answer"><div class="sp-row"><button type="button" class="sp-btn" data-a="check">Check</button></div>';
      }else{
        body = '<div class="' + (st.good ? "sp-ok" : "sp-bad") + '">' + (st.good ? "Right!" : "Not quite. The answer is: <b>" + E(x.a[0]) + "</b>") + "</div>"
          + (st.typed && !st.good ? '<div class="sp-note">You typed: ' + E(st.typed) + "</div>" : "") + '<div class="sp-row"><button type="button" class="sp-btn" data-a="next">Next</button></div>';
      }
      el.innerHTML = '<div class="sp-card"><div class="sp-top"><span>' + E(o.title || "Check") + "</span><span>" + (st.i + 1) + " / " + n + '</span></div><div class="sp-q">' + E(x.q) + "</div>" + body + "</div>";
      var inp = el.querySelector(".sp-in"); if(inp) inp.focus();
    }
    el.onclick = function(ev){
      var b = ev.target.closest && ev.target.closest("[data-a]"); if(!b) return; var a = b.getAttribute("data-a");
      if(a === "again"){ init(false); return draw(); }
      if(a === "back"){ return o.back && o.back(); }
      var x = items[st.i]; if(!x) return;
      if(a === "check"){
        var typed = (el.querySelector(".sp-in") || {}).value || ""; if(!typed.trim()) return;
        st.typed = typed; st.good = same(typed, x.a, x.cs);
        if(st.good) st.ok++; else st.missed.push({q: x.q, a: x.a[0]});
        if(st.log && o.onItem) o.onItem(st.i, st.good);
        st.step = "fb"; draw();
        if(x.a[0].indexOf(" ") > 0) say(x.a[0]);
        return;
      }
      if(a === "next"){ st.i++; st.step = "ask"; st.typed = ""; draw(); }
    };
    el.onkeydown = function(ev){
      if(ev.key === "Enter" && ev.target && ev.target.className === "sp-in"){ ev.preventDefault(); var b = el.querySelector('[data-a="check"]'); if(b) b.click(); }
    };
    draw();
  }

  /* ---------- situation to expression (say it, reveal, rate yourself) ---------- */
  function runExpress(el, o){
    var q = o.items.map(function(x, i){ return {x: x, i: i, log: true}; }), st = {i: 0, show: false, ok: 0, help: 0};
    function draw(){
      if(st.i >= q.length){
        el.innerHTML = '<div class="sp-card"><div class="sp-big">' + st.ok + " of " + o.items.length + ' said without help</div><div class="sp-note">Rating is your own honest judgement. Phrases you needed help with came back once at the end of this round. Do this again tomorrow.</div>'
          + '<div class="sp-row"><button type="button" class="sp-btn ghost" data-a="again">Do it again</button>' + (o.back ? '<button type="button" class="sp-btn ghost" data-a="back">Back</button>' : "") + "</div></div>";
        return;
      }
      var it = q[st.i], x = it.x;
      var body = st.show
        ? '<div class="sp-de">' + E(x.de) + " " + hear(x.de) + '</div><div class="sp-note">Did you say it like this, without looking?</div><div class="sp-row"><button type="button" class="sp-btn" data-a="ok">I said it</button><button type="button" class="sp-btn ghost" data-a="help">I needed help</button></div>'
        : '<div class="sp-note">Say it out loud first. Then check.</div><div class="sp-row"><button type="button" class="sp-btn" data-a="show">Show the German</button></div>';
      el.innerHTML = '<div class="sp-card"><div class="sp-top"><span>' + E(o.title || "Say it") + "</span><span>" + (st.i + 1) + " / " + q.length + '</span></div><div class="sp-q">' + E(x.s) + "</div>" + body + "</div>";
    }
    el.onclick = function(ev){
      var b = ev.target.closest && ev.target.closest("[data-a]"); if(!b) return; var a = b.getAttribute("data-a");
      if(a === "again"){ q = o.items.map(function(x, i){ return {x: x, i: i, log: false}; }); st = {i: 0, show: false, ok: 0, help: 0}; return draw(); }
      if(a === "back"){ return o.back && o.back(); }
      var it = q[st.i]; if(!it) return;
      if(a === "show"){ st.show = true; draw(); return say(it.x.de); }
      if(a === "ok" || a === "help"){
        if(it.log && o.key) logExpress(o.key(it.i), a === "ok");
        if(a === "ok") st.ok++; else{ st.help++; if(it.log) q.push({x: it.x, i: it.i, log: false}); }
        st.i++; st.show = false; draw();
      }
    };
    draw();
  }

  /* ---------- speaking framework ---------- */
  function frameHtml(f){
    var topics = f.topics.map(function(t){ return "<li>" + E(t) + "</li>"; }).join("");
    var checks = f.checks.map(function(c, i){ return '<label class="sp-chk"><input type="checkbox"> ' + E(c) + "</label>"; }).join("");
    var parts = f.steps.map(function(s){ return "<li><b>" + E(s.k) + '</b><div class="sp-de">' + E(s.de) + " " + hear(s.de) + '</div><div class="sp-muted">' + E(s.en) + "</div></li>"; }).join("");
    return '<div class="sp-card"><div class="sp-kicker">Speaking framework</div><div class="sp-title">' + E(f.title) + "</div>"
      + '<div class="sp-note">Use it when someone asks: ' + f.ask.map(function(a){ return "<i>" + E(a) + "</i>"; }).join(" &middot; ") + "</div>"
      + '<div class="sp-step"><b>1. Listen to a complete answer</b> ' + hear(f.example, "Hear the answer") + '<div class="sp-de">' + E(f.example) + "</div><details><summary>English</summary><p class=\"sp-muted\">" + E(f.en) + "</p></details></div>"
      + '<div class="sp-step"><b>2. The parts of the answer</b><ol class="sp-parts">' + parts + "</ol></div>"
      + '<div class="sp-step"><b>3. Words and grammar</b><div class="sp-note">' + f.note + "</div></div>"
      + '<div class="sp-step"><b>4. Your turn</b><p>Pick a topic and speak without reading. Do not learn the example by heart: build your own answer from the parts.</p><ul class="sp-topics">' + topics + "</ul>"
      + '<div class="sp-row"><button type="button" class="sp-btn ghost" data-a="pick">Pick one for me</button><button type="button" class="sp-btn ghost" data-a="t30">30 seconds</button><button type="button" class="sp-btn ghost" data-a="t60">60 seconds</button></div>'
      + '<div class="sp-timer" aria-live="polite"></div><div class="sp-checks">' + checks + '</div><p class="sp-muted">Nobody checks your grammar here. If you can, record yourself on your phone and listen once.</p>'
      + '<div class="sp-row"><button type="button" class="sp-btn" data-a="auto">It felt automatic</button><button type="button" class="sp-btn ghost" data-a="help">I still needed the example</button></div><div class="sp-saved"></div></div></div>';
  }
  function lockBox(label, from, el, redraw){
    el.innerHTML = '<div class="sp-card"><div class="sp-title">' + E(label) + '</div><p class="sp-muted">This opens on Day ' + from + ', after the grammar it needs has been taught.</p><div class="sp-row"><button type="button" class="sp-btn ghost" data-a="unlock">Open it anyway</button></div></div>';
    el.onclick = function(ev){ if(ev.target.closest && ev.target.closest('[data-a="unlock"]')){ el.__open = 1; redraw(); } };
  }
  function frameView(el, f, day){
    if(f.from > day && !el.__open) return lockBox(f.title, f.from, el, function(){ frameView(el, f, day); });
    el.innerHTML = frameHtml(f);
    var tm = null, tp = el.querySelector(".sp-timer");
    function stop(){ if(tm){ clearInterval(tm); tm = null; } }
    el.onclick = function(ev){
      var b = ev.target.closest && ev.target.closest("[data-a]"); if(!b) return; var a = b.getAttribute("data-a");
      if(a === "pick"){
        var lis = el.querySelectorAll(".sp-topics li"); if(!lis.length) return;
        var k = Math.floor(Math.random() * lis.length);
        [].forEach.call(lis, function(li, i){ li.classList.toggle("on", i === k); });
      }else if(a === "t30" || a === "t60"){
        stop(); var left = a === "t30" ? 30 : 60; tp.textContent = left + " s: speak now";
        tm = setInterval(function(){ left--; if(left <= 0){ stop(); tp.textContent = "Time is up. Tick the checks below."; } else tp.textContent = left + " s"; }, 1000);
      }else if(a === "auto" || a === "help"){
        stop(); logFrame(f.id, a);
        el.querySelector(".sp-saved").textContent = a === "auto" ? "Saved: automatic. Try a different topic tomorrow." : "Saved. Come back tomorrow with a new topic and listen to the example only once.";
      }
    };
  }

  /* ---------- role-play ---------- */
  function sceneView(el, sc, day){
    if(sc.from > day && !el.__open) return lockBox(sc.title, sc.from, el, function(){ sceneView(el, sc, day); });
    var st = {i: 0, step: "intro", ok: 0, help: 0}, n = sc.turns.length;
    function draw(){
      if(st.step === "intro"){
        el.innerHTML = '<div class="sp-card"><div class="sp-kicker">Role-play</div><div class="sp-title">' + E(sc.title) + '</div><p class="sp-muted">' + E(sc.intro) + "</p>"
          + '<div class="sp-step"><b>Words you will need</b><table class="sp-tab">' + sc.words.map(function(w){ return "<tr><td>" + E(w[0]) + " " + hear(w[0].replace(/\s*\(.*?\)/, "")) + '</td><td class="sp-muted">' + E(w[1]) + "</td></tr>"; }).join("") + "</table></div>"
          + '<p class="sp-muted">' + n + ' turns. Each time: listen, answer out loud in your own words, then compare with the model. The conversation changes topic once, as real ones do.</p><div class="sp-row"><button type="button" class="sp-btn" data-a="start">Start</button></div></div>';
        return;
      }
      if(st.i >= n){
        el.innerHTML = '<div class="sp-card"><div class="sp-big">' + st.ok + " of " + n + ' turns answered without the model</div><div class="sp-note">Say the whole conversation once more, this time with the models you needed. Then do it again tomorrow.</div><div class="sp-row"><button type="button" class="sp-btn ghost" data-a="restart">Play it again</button></div></div>';
        return;
      }
      var t = sc.turns[st.i], body;
      if(st.step === "ask"){
        body = '<div class="sp-note">Answer out loud now, in your own words. You can type it too.</div><textarea class="sp-in" rows="2" placeholder="your answer (optional)"></textarea><div class="sp-row"><button type="button" class="sp-btn" data-a="model">Show a model reply</button><button type="button" class="sp-btn ghost" data-a="repeat">Say it again, please</button></div>';
      }else{
        body = '<div class="sp-me"><b>A possible reply</b><div class="sp-de">' + E(t.m) + " " + hear(t.m) + "</div>" + (t.t ? '<div class="sp-muted">' + E(t.t) + "</div>" : "") + '</div><div class="sp-note">Be honest: could you have answered like this without the model?</div><div class="sp-row"><button type="button" class="sp-btn" data-a="ok">I could answer</button><button type="button" class="sp-btn ghost" data-a="help">I needed the model</button></div>';
      }
      el.innerHTML = '<div class="sp-card"><div class="sp-top"><span>' + E(sc.title) + "</span><span>" + (st.i + 1) + " / " + n + '</span></div>' + (t.change ? '<div class="sp-chip">The topic changes</div>' : "")
        + '<div class="sp-them"><b>' + E(sc.who) + '</b><div class="sp-de">' + E(t.o) + " " + hear(t.o) + '</div><details><summary>What does that mean?</summary><p class="sp-muted">' + E(t.en) + "</p></details></div>" + body + "</div>";
    }
    el.onclick = function(ev){
      var b = ev.target.closest && ev.target.closest("[data-a]"); if(!b) return; var a = b.getAttribute("data-a");
      if(a === "start" || a === "restart"){ st = {i: 0, step: "ask", ok: 0, help: 0}; draw(); return say(sc.turns[0].o); }
      var t = sc.turns[st.i];
      if(a === "repeat") return say(t.o);
      if(a === "model"){ st.step = "model"; draw(); return say(t.m); }
      if(a === "ok" || a === "help"){
        if(a === "ok") st.ok++; else st.help++;
        st.i++; st.step = "ask"; draw();
        if(st.i < n) say(sc.turns[st.i].o); else logScene(sc.id, st.ok, n);
      }
    };
    draw();
  }

  /* ---------- repair phrases ---------- */
  function repairView(el, setId, back){
    var data = D(), groups = setId ? data.repair.filter(function(g){ return g.id === setId; }) : data.repair;
    function listHtml(){
      return groups.map(function(g){
        return '<div class="sp-step"><b>' + E(g.title) + '</b><div class="sp-muted">' + E(g.when) + "</div>" + g.items.map(function(p){ return '<div class="sp-phrase"><span class="sp-de">' + E(p.de) + "</span> " + hear(p.de) + '<div class="sp-muted">' + E(p.en) + "</div></div>"; }).join("")
          + '<div class="sp-row"><button type="button" class="sp-btn ghost" data-a="drill" data-g="' + E(g.id) + '">Practise these aloud</button>' + (g.id === "missing" ? '<button type="button" class="sp-btn ghost" data-a="circ">Explain a word you forgot</button>' : "") + "</div></div>";
      }).join("");
    }
    function draw(){
      el.innerHTML = '<div class="sp-card"><div class="sp-kicker">Repair phrases</div><div class="sp-title">' + (setId && groups[0] ? E(groups[0].title) : "When you get stuck") + "</div>"
        + '<p class="sp-muted">Real speakers get stuck all the time. What matters is that you never stop: use one of these and keep going.</p>' + listHtml() + "</div>";
    }
    el.onclick = function(ev){
      var b = ev.target.closest && ev.target.closest("[data-a]"); if(!b) return; var a = b.getAttribute("data-a");
      if(a === "drill"){
        var g = data.repair.filter(function(x){ return x.id === b.getAttribute("data-g"); })[0]; if(!g) return;
        var items = shuffle(g.items.map(function(p){ return {s: "Say in German: " + p.en, de: p.de}; }));
        return runExpress(el, {title: g.title, items: items, back: draw, key: function(i){ return "repair:" + g.id + ":" + i; }});
      }
      if(a === "circ"){
        var items2 = shuffle(data.circ.map(function(c){ return {s: "You forgot the word \u201C" + c.w + "\u201D. Explain it in German without saying it.", de: c.de}; }));
        return runExpress(el, {title: "Explain the word", items: items2, back: draw, key: function(i){ return "circ:" + i; }});
      }
    };
    draw();
  }

  /* ---------- mistake log and drills ---------- */
  function errView(el){
    var data = D(), T = data.errors.types, drills = data.errors.drills;
    function draw(msg){
      var rec = recentErrors(14);
      var boxes = T.map(function(t){ return '<label class="sp-chk"><input type="checkbox" value="' + E(t.id) + '"> <b>' + E(t.name) + '</b><span class="sp-muted"> ' + E(t.tip) + "</span></label>"; }).join("");
      var rows = T.slice().sort(function(a, b){ return (rec[b.id] || 0) - (rec[a.id] || 0); }).map(function(t){
        var c = rec[t.id] || 0;
        return '<div class="sp-errrow' + (c >= 3 ? " hot" : "") + '"><span><b>' + E(t.name) + '</b> <span class="sp-muted">' + c + (c === 1 ? " time" : " times") + "</span></span>"
          + '<button type="button" class="sp-btn ' + (c >= 3 ? "" : "ghost") + '" data-a="drill" data-t="' + E(t.id) + '">Drill (4)</button></div>';
      }).join("");
      el.innerHTML = '<div class="sp-card"><div class="sp-kicker">Mistake log</div><div class="sp-title">Which mistakes did you find in your text?</div>'
        + '<p class="sp-muted">After you have corrected a text, tick every kind of mistake you found. Be honest: this is how your plan finds your weak spots.</p><div class="sp-checks">' + boxes + "</div>"
        + '<div class="sp-row"><button type="button" class="sp-btn" data-a="save">Save</button></div><div class="sp-saved">' + (msg || "") + "</div>"
        + '<div class="sp-step"><b>Your last 14 days</b><p class="sp-muted">A type with 3 or more mistakes is highlighted. Do a 4-question drill on it before your next writing task.</p>' + rows + "</div></div>";
    }
    el.onclick = function(ev){
      var b = ev.target.closest && ev.target.closest("[data-a]"); if(!b) return; var a = b.getAttribute("data-a");
      if(a === "save"){
        var picked = [].map.call(el.querySelectorAll('.sp-checks input:checked'), function(i){ return i.value; });
        if(!picked.length) return draw("Nothing ticked. If your text had no mistakes, great: tick nothing and move on.");
        logErrors(picked); return draw("Saved " + picked.length + " kind" + (picked.length === 1 ? "" : "s") + " of mistake.");
      }
      if(a === "drill"){
        var id = b.getAttribute("data-t"), t = T.filter(function(x){ return x.id === id; })[0], pool = drills[id] || [];
        if(!t || !pool.length) return;
        return runQuiz(el, {title: "Drill: " + t.name, items: shuffle(pool).slice(0, 4), back: function(){ draw(); }, onDone: function(ok, n){ logDrill(id, ok, n); }});
      }
    };
    draw();
  }

  /* ---------- mounting ---------- */
  var REG = [];
  function part(p){ var i = REG.push(p) - 1; return '<div class="sp-mount" data-spi="' + i + '"></div>'; }
  function mount(el, p, ctx){
    var data = D(), day = (ctx && ctx.day) || curDay();
    try{
      if(p.t === "recall") return runQuiz(el, {title: p.title || "Quick check", items: p.items, onItem: function(i, ok){ logRecall((p.id || "x") + ":" + i, ok); }});
      if(p.t === "express") return runExpress(el, {title: p.title || "Say it", items: p.items, key: function(i){ return (p.id || "x") + ":" + i; }});
      if(p.t === "frame"){ var f = data.frames.filter(function(x){ return x.id === p.id; })[0]; if(f) return frameView(el, f, day); }
      if(p.t === "roleplay"){ var sc = data.scenes.filter(function(x){ return x.id === p.id; })[0]; if(sc) return sceneView(el, sc, day); }
      if(p.t === "repair") return repairView(el, p.set);
      if(p.t === "errlog") return errView(el);
    }catch(e){ console.warn("speak-core", e); }
    el.innerHTML = '<p class="sp-muted">This practice could not be shown.</p>';
  }
  function mountAll(root, ctx){
    [].forEach.call((root || document).querySelectorAll(".sp-mount[data-spi]"), function(el){
      var p = REG[+el.getAttribute("data-spi")]; if(p) mount(el, p, ctx);
    });
  }

  /* ---------- progress summary (Speaking lab page) ---------- */
  function progressHtml(day){
    var s = look(), d = D(), sum = function(map, k){ return Object.keys(map || {}).reduce(function(t, id){ return t + ((map[id] && map[id][k]) || 0); }, 0); };
    var open = d.frames.filter(function(f){ return f.from <= day; }).length, used = Object.keys(s.frames || {}).length;
    var auto = Object.keys(s.frames || {}).filter(function(id){ return (s.frames[id].auto || 0) >= 2; }).length;
    var sOpen = d.scenes.filter(function(x){ return x.from <= day; }).length, sUsed = Object.keys(s.scenes || {}).length;
    var ex = sum(s.express, "n"), exOk = sum(s.express, "ok"), rc = sum(s.recall, "n"), rcOk = sum(s.recall, "ok");
    var rec = recentErrors(14), top = d.errors.types.filter(function(t){ return rec[t.id]; }).sort(function(a, b){ return rec[b.id] - rec[a.id]; }).slice(0, 3);
    return '<div class="sp-card"><div class="sp-title">Your speaking progress</div>'
      + '<div class="sp-stat"><b>' + used + " of " + open + '</b> open frameworks practised <span class="sp-muted">(' + auto + " felt automatic on 2 or more tries)</span></div>"
      + '<div class="sp-stat"><b>' + sUsed + " of " + sOpen + '</b> open role-plays played</div>'
      + '<div class="sp-stat"><b>' + exOk + " of " + ex + '</b> spoken phrases said without help</div>'
      + '<div class="sp-stat"><b>' + rcOk + " of " + rc + '</b> typed checks right</div>'
      + '<div class="sp-stat"><b>Most frequent mistakes (14 days):</b> ' + (top.length ? top.map(function(t){ return E(t.name) + " (" + rec[t.id] + ")"; }).join(", ") : "none logged yet") + "</div>"
      + '<p class="sp-muted">These numbers come from your own ratings and typed answers. They show how much you practise and how automatic it feels. They do not prove how well you speak: the Day 240 check will use recorded speaking on two different days.</p></div>';
  }

  /* ---------- look ---------- */
  var css = document.createElement("style");
  css.textContent = ".sp-card{background:var(--card,#fff);border-radius:20px;box-shadow:var(--shadow,0 1px 8px rgba(0,0,0,.08));padding:18px 18px 16px;margin:14px 0;color:var(--text,#1d1d1f);font:inherit;}"
    + ".sp-kicker{font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--accent,#c0152f);}"
    + ".sp-title{font-size:21px;font-weight:700;letter-spacing:-.01em;margin:4px 0 8px;}.sp-big{font-size:22px;font-weight:700;margin:6px 0 10px;}"
    + ".sp-top{display:flex;justify-content:space-between;font-size:13px;color:var(--muted,#6e6e73);margin-bottom:8px;}"
    + ".sp-q{font-size:19px;font-weight:600;line-height:1.45;margin:6px 0 10px;}.sp-de{font-weight:600;line-height:1.55;margin:6px 0;}"
    + ".sp-muted{color:var(--muted,#6e6e73);font-size:15px;}.sp-note{background:var(--soft,rgba(192,21,47,.07));border-radius:12px;padding:10px 14px;margin:10px 0;font-size:15.5px;line-height:1.5;}"
    + ".sp-step{border-top:1px solid var(--line,rgba(0,0,0,.09));padding:12px 0 4px;margin-top:10px;}.sp-parts{padding-left:20px;}.sp-parts li{margin:10px 0;}"
    + ".sp-in{width:100%;font:inherit;font-size:18px;padding:12px;border:1px solid var(--line,rgba(0,0,0,.15));border-radius:12px;background:var(--bg,#f5f5f7);color:inherit;margin:8px 0;}"
    + ".sp-row{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 4px;}"
    + ".sp-btn{border:0;border-radius:999px;background:var(--accent,#c0152f);color:#fff;font:600 15px/1.2 inherit;padding:11px 18px;min-height:44px;cursor:pointer;}"
    + ".sp-btn.ghost{background:var(--soft,rgba(192,21,47,.07));color:var(--accent,#c0152f);}.sp-btn:active{transform:scale(.97);}"
    + ".sp-say{border:0;border-radius:999px;background:var(--soft,rgba(192,21,47,.07));color:var(--accent,#c0152f);font:600 13px/1.4 inherit;padding:4px 12px;min-height:32px;cursor:pointer;margin-left:6px;}"
    + ".sp-ok{color:var(--ok,#1f8a4c);font-weight:600;margin:6px 0;}.sp-bad{color:var(--accent,#c0152f);font-weight:600;margin:6px 0;}"
    + ".sp-topics{padding-left:20px;}.sp-topics li.on{background:var(--soft,rgba(192,21,47,.07));border-radius:8px;padding:2px 8px;font-weight:600;}"
    + ".sp-timer{font-size:22px;font-weight:700;margin:8px 0;min-height:30px;}.sp-chk{display:block;margin:8px 0;line-height:1.45;}.sp-chk input{width:20px;height:20px;vertical-align:middle;margin-right:6px;accent-color:var(--ok,#1f8a4c);}"
    + ".sp-saved{color:var(--ok,#1f8a4c);font-weight:600;margin-top:8px;}.sp-them{background:var(--bg,#f5f5f7);border-radius:14px;padding:12px 14px;margin:8px 0;}.sp-me{background:var(--soft,rgba(192,21,47,.07));border-radius:14px;padding:12px 14px;margin:10px 0;}"
    + ".sp-chip{display:inline-block;background:var(--soft,rgba(192,21,47,.07));color:var(--accent,#c0152f);border-radius:999px;padding:3px 12px;font-size:13px;font-weight:600;margin:4px 0;}"
    + ".sp-tab{width:100%;border-collapse:collapse;}.sp-tab td{padding:8px 4px;border-bottom:1px solid var(--line,rgba(0,0,0,.09));vertical-align:top;}"
    + ".sp-phrase{margin:8px 0;}.sp-errrow{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--line,rgba(0,0,0,.09));}.sp-errrow.hot{background:var(--soft,rgba(192,21,47,.07));border-radius:10px;padding:8px 10px;}"
    + ".sp-stat{margin:8px 0;}.sp-mount{margin:6px 0;}.splab{margin-top:28px;}";
  document.head.appendChild(css);

  window.SP = {use: use, data: D, today: today, curDay: curDay, look: look, part: part, mount: mount, mountAll: mountAll, say: say, progressHtml: progressHtml,
    recentErrors: recentErrors, same: same, fold: fold, logFrame: logFrame, logScene: logScene, logExpress: logExpress, logRecall: logRecall, logErrors: logErrors, logDrill: logDrill, E: E};
})();
