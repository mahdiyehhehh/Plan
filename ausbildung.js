/* Ausbildung tab: today screen, Every Day tick boxes, manual day number, monthly steps, error log, saving suggestion.
   Data lives in state.ausbildung inside the app's own key "sevenDayPlan.v1".
   Uses the global `state` and saveData() from app.js. Never resets saved data.
   Safety copy: state.ausbildung is also mirrored to its own key, because
   "Restore backup" replaces the whole state. If a restored backup has no
   ausbildung data, the mirror is used to bring it back.
   Step 1 done: today screen. Step 2 done: monthly steps (from the PDF plan v2).
   Step 3 done: error log. state.ausbildung.errors = [{id, day, wrong, right, done:{1:true,...}}].
   Reviews come back by DAY NUMBER (not calendar date): day + 1, 2, 4, 8, 16, 30.
   Errors are never deleted.
   Step 4 done: saving suggestion. state.ausbildung.saving = {amount, since, done:{"1405-10":{s,amt}}}.
   On the 1st of each Persian month (real Persian calendar, separate from the day number)
   a card suggests the amount (default 10, US dollars). Only a suggestion: the amount can be
   changed, any month can be skipped. No other default. No financial advice, no guarantees.
   The first card appears on the first Persian 1st after the app first ran this code.
   Persian dates use Intl "en-US-u-ca-persian-nu-latn" (not yet tested in a browser);
   if the browser cannot do it, the saving part switches itself off.
   Step 5 done: video setting. state.ausbildung.video = {on, every, done:{"37":{s:"watched"|"skipped"}}}.
   About every 3 days (the learner can change it, or switch it off) a light-day card suggests ONE
   German accounting video. It is only a suggestion: watch it, or skip it. The count is by DAY NUMBER,
   not the calendar. Watched and skipped both start the next gap. No video links are stored:
   the card only gives a search word and a YouTube search link. Free, nothing to install.
   Step 6 done (part 1 of the redesign): the screen shows, by default, only the day number,
   the four Every Day tick boxes and the Next day / Back buttons. Everything else was tucked
   under one "More for today" fold, closed by default. Nothing was removed or reset.
   Step 7 done (part 2 of the redesign): the fold is split. Cards that are DUE today show by
   themselves under the Next day button: the video idea, the saving suggestion (from the 1st of a
   Persian month) and the error reviews that are due (only when at least one is due). Only these stay
   folded under "More": add a mistake, monthly steps, settings. Same data, same keys, nothing removed.
   Next step: ask the learner which part of the redesign to do next (look: rounded cards, more space). */
(function(){
  "use strict";
  var MIRROR = "sevenDayPlan.ausbildung.mirror";
  var START_DAY = 37; /* Day 37 on 8 Dec 2026, as stated by the learner */
  var INTERVALS = [1,2,4,8,16,30];
  var DEFAULT_AMOUNT = 10;
  var DEFAULT_EVERY = 3;
  /* Search words for the video suggestion (German accounting basics). Only ideas: the learner may search anything. */
  var TOPICS = [
    "Buchungssatz einfach erkl\u00e4rt",
    "Umsatzsteuer und Vorsteuer einfach erkl\u00e4rt",
    "Bilanz einfach erkl\u00e4rt",
    "Inventur und Inventar erkl\u00e4rt",
    "Kontenrahmen SKR03 erkl\u00e4rt",
    "Abschreibung einfach erkl\u00e4rt",
    "Steuerfachangestellte Ausbildung Alltag",
    "Rechnung buchen Buchf\u00fchrung Grundlagen"
  ];
  var PMONTHS = ["Farvardin","Ordibehesht","Khordad","Tir","Mordad","Shahrivar","Mehr","Aban","Azar","Dey","Bahman","Esfand"];
  var ITEMS = [
    {id:"german",    t:"German study",      d:"60\u201390 min. A short day beats a skipped day."},
    {id:"speaking",  t:"Speak out loud",    d:"10 min. Full sentences, correct der/die/das."},
    {id:"listening", t:"Listen",            d:"10 min. Nicos Weg (Deutsche Welle) is free."},
    {id:"mistakes",  t:"Mistakes notebook", d:"Write each mistake and its fix. Review weekly."}
  ];

  /* Monthly steps. Source: Ausbildung_Germany_Plan_v2.pdf (unchanged).
     Months are real calendar months (Gregorian), separate from the day number.
     Nothing here is a promise of a visa, a job or an exam result. */
  var EMBASSY_TEXT =
    "Subject: Question about documents for a vocational training (Ausbildung) visa\n\n"+
    "Dear Sir or Madam,\n"+
    "I am planning to apply for a national visa for company-based vocational training (Ausbildung) in Germany. I have three questions:\n"+
    "1. For this visa, do my Iranian school diploma and transcripts need embassy legalization, or only a German translation with the Ministry of Justice and Foreign Ministry stamps?\n"+
    "2. Can I submit all my documents in one appointment, and are fees charged per document?\n"+
    "3. Is there a TLScontact waiting list for this visa type, and when can I register?\n"+
    "Thank you very much for your help.\n"+
    "Kind regards, [My name]";
  var BLOCKS = [
    {id:"dec26", from:"2026-12", to:"2026-12", label:"December 2026",
     tip:"Preparing only. No emails yet and no money to spend this month.",
     items:[
      {id:"list30",   t:"List 30 companies", d:"Steuerfachangestellte, Buchhaltung, or Kaufmann/Kauffrau f\u00fcr B\u00fcromanagement. Search the Bundesagentur f\u00fcr Arbeit portal, Make it in Germany, and tax-firm pages. Write: name, city, start date, language level, email."},
      {id:"passport", t:"Check the passport", d:"It should be valid for 2+ years."},
      {id:"certs",    t:"Find the school certificates", d:"Just find them. Spend no money yet."}
    ]},
    {id:"jan27", from:"2027-01", to:"2027-01", label:"January 2027",
     tip:"First emails go out this month. Be honest about your level.",
     items:[
      {id:"cv",     t:"Write the German CV and a short intro email", d:""},
      {id:"send5",  t:"Send 5 emails per week", d:"Be honest: A2 now, aiming for B2 before the start."},
      {id:"quotes", t:"Get 3 price quotes from sworn translators in Iran", d:"Quotes only. Do not pay yet."},
      {id:"embassy",t:"Send the 3 embassy questions", d:"Simple English. Keep the reply: an email answer is your proof.", more:{s:"Show the email text", x:EMBASSY_TEXT}}
    ]},
    {id:"feb27", from:"2027-02", to:"2027-02", label:"February 2027",
     tip:"Full applications to the companies that replied.",
     items:[
      {id:"apps",     t:"Send full applications to companies that replied", d:""},
      {id:"pitch",    t:"Practice: who I am, why accounting, why Germany", d:"Say it out loud."},
      {id:"speakhour",t:"Speaking practice: 1 hour this week", d:"Tick when you did it. It comes back every week."}
    ]},
    {id:"marapr27", from:"2027-03", to:"2027-04", label:"March \u2013 April 2027",
     tip:"Interviews. After each one, learn from it.",
     items:[
      {id:"interview",t:"After each interview: what went well, what to fix", d:"Write it down the same day."},
      {id:"examchoice",t:"B2 exam: your choice, then book", d:"Your decision (\u00d6SD, telc or another), latest Day 220. Confirm the price before booking."}
    ]},
    {id:"mayjun27", from:"2027-05", to:"2027-06", label:"May \u2013 June 2027",
     tip:"Documents only after a signed contract, and only what the embassy confirmed in writing.",
     items:[
      {id:"contract",t:"Goal: a signed training contract", d:"Not a promise. No contract by July: aim for October or the next intake."},
      {id:"docs",    t:"Once signed: start the document steps the embassy confirmed in writing", d:"Passport, CV, certificates, contract, language certificate, photos."}
    ]},
    {id:"julaug27", from:"2027-07", to:"2027-08", label:"July \u2013 August 2027",
     tip:"Book the flight only after the visa is approved.",
     items:[
      {id:"exam",    t:"Sit the B2 exam", d:""},
      {id:"appt",    t:"Go to the visa appointment if one is offered", d:"No appointment? Keep the contract alive: ask the employer to hold the place or move the start."},
      {id:"ins",     t:"Get quotes for short travel insurance", d:"It must allow people moving to Germany."},
      {id:"sticker", t:"Ask TLScontact about the visa sticker", d:"Approved applicants may have to go to a German mission in a neighbouring country. Budget for it."}
    ]},
    {id:"sep27", from:"2027-09", to:"2027-12", label:"September 2027",
     tip:"A delay is not a failure: ask the employer for the next intake.",
     items:[
      {id:"fly",    t:"Fly and start training", d:"No appointment yet? Ask the employer for the next intake."},
      {id:"buffer", t:"Keep a small money buffer for the first weeks", d:"Pay usually begins after the first month."}
    ]}
  ];
  var viewIdx = null; /* month block shown; null = the current month. Memory only. */

  function $(id){ return document.getElementById(id); }
  function msg(t){ var m=$("auMsg"); if(m) m.textContent = t || ""; }
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"); }

  /* Persian (Solar Hijri) date of a JS Date, or null if the browser cannot do it. */
  function pinfo(dt){
    try{
      var parts = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn",{year:"numeric",month:"numeric",day:"numeric"}).formatToParts(dt);
      var y=0, m=0, d=0;
      parts.forEach(function(p){
        if(p.type==="year") y = parseInt(p.value,10);
        else if(p.type==="month") m = parseInt(p.value,10);
        else if(p.type==="day") d = parseInt(p.value,10);
      });
      if(!(y>=1300 && y<=1700 && m>=1 && m<=12 && d>=1 && d<=31)) return null;
      return {y:y, m:m, d:d, key:y+"-"+(m<10?"0":"")+m, label:d+" "+PMONTHS[m-1]+" "+y};
    }catch(e){ return null; }
  }
  function nextFirst(){
    var n = new Date();
    for(var i=1;i<=32;i++){
      var t = new Date(n.getFullYear(), n.getMonth(), n.getDate()+i, 12);
      var p = pinfo(t);
      if(p && p.d===1) return {p:p, t:t};
    }
    return null;
  }

  function save(){
    try{
      saveData();
      try{ localStorage.setItem(MIRROR, JSON.stringify(state.ausbildung)); }catch(e){}
      return true;
    }catch(e){
      msg("Could not save. Storage may be full or blocked.");
      return false;
    }
  }

  function ensure(){
    var changed = false;
    if(!state.ausbildung || typeof state.ausbildung !== "object"){
      var m = null;
      try{ m = JSON.parse(localStorage.getItem(MIRROR)); }catch(e){}
      state.ausbildung = (m && typeof m === "object") ? m : {};
      changed = true;
    }
    var a = state.ausbildung;
    if(typeof a.day !== "number" || a.day < 1){ a.day = START_DAY; changed = true; }
    if(!a.checks || typeof a.checks !== "object"){ a.checks = {}; changed = true; }
    if(!a.steps || typeof a.steps !== "object"){ a.steps = {}; changed = true; }
    if(!Array.isArray(a.errors)){ a.errors = []; changed = true; }
    if(!a.saving || typeof a.saving !== "object"){
      /* since = Persian month in which this code first ran. If that is the 1st, count it as the month before,
         so a card on the very first day is not skipped. */
      var p0 = pinfo(new Date());
      var pSince = (p0 && p0.d===1) ? pinfo(new Date(Date.now()-86400000)) : p0;
      a.saving = {amount: DEFAULT_AMOUNT, since: pSince ? pSince.key : "", done: {}};
      changed = true;
    }
    var sv = a.saving;
    if(typeof sv.amount !== "number" || !(sv.amount > 0)){ sv.amount = DEFAULT_AMOUNT; changed = true; }
    if(typeof sv.since !== "string"){ sv.since = ""; changed = true; }
    if(!sv.done || typeof sv.done !== "object"){ sv.done = {}; changed = true; }
    if(!a.video || typeof a.video !== "object"){ a.video = {on: true, every: DEFAULT_EVERY, done: {}}; changed = true; }
    var vd = a.video;
    if(typeof vd.on !== "boolean"){ vd.on = true; changed = true; }
    if(typeof vd.every !== "number" || !(vd.every >= 1 && vd.every <= 30)){ vd.every = DEFAULT_EVERY; changed = true; }
    if(!vd.done || typeof vd.done !== "object"){ vd.done = {}; changed = true; }
    if(changed) save();
    return a;
  }

  function currentBlock(){
    var d = new Date();
    var k = d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2);
    for(var i=0;i<BLOCKS.length;i++){ if(k>=BLOCKS[i].from && k<=BLOCKS[i].to) return i; }
    return k < BLOCKS[0].from ? 0 : BLOCKS.length-1;
  }

  /* Video suggestion (light-day idea). Due when no video was marked (watched or skipped) in the last
     (every - 1) days before today. A mark made today keeps the card on screen, so the learner can change it. */
  function videoLastBefore(a){
    var last = null, n = 0;
    Object.keys(a.video.done).forEach(function(k){
      var dn = parseInt(k,10);
      if(isFinite(dn) && dn < a.day){ n++; if(last === null || dn > last) last = dn; }
    });
    return {last:last, n:n};
  }
  function videoCard(a){
    var v = a.video;
    if(!v.on) return "";
    var rec = v.done[a.day];
    var lb = videoLastBefore(a);
    var due = (lb.last === null) || (a.day - lb.last >= v.every);
    if(!rec && !due) return "";
    var topic = TOPICS[lb.n % TOPICS.length];
    var link = '<a href="https://www.youtube.com/results?search_query='+encodeURIComponent(topic)+'" target="_blank" rel="noopener">Search: '+esc(topic)+'</a>';
    var body;
    if(rec && (rec.s === "watched" || rec.s === "skipped")){
      body = '<p class="au-note">Marked: '+(rec.s==="watched" ? 'watched one' : 'skipped')+'. Next idea in about '+esc(v.every)+' day'+(v.every>1?'s':'')+'. No pressure either way.</p>'+
        '<div class="au-actions"><button class="au-btn ghost" data-au-act="vundo">Change my answer</button></div>';
    }else{
      body = '<p class="au-note">'+link+'</p>'+
        '<div class="au-actions">'+
        '<button class="au-btn" data-au-act="vdone">I watched one</button>'+
        '<button class="au-btn ghost" data-au-act="vskip">Skip</button></div>';
    }
    return '<hr class="au-sep">'+
      '<p class="au-eyebrow">Light day idea</p>'+
      '<h2 class="au-mh">One German accounting video</h2>'+
      '<p class="au-sub">Only a suggestion. A short video, in German, about accounting. It does not replace the tick boxes above.</p>'+
      body;
  }

  /* Video settings: switch it off, or change how often. Always shown at the end. */
  function videoSettings(a){
    var v = a.video;
    return '<hr class="au-sep"><p class="au-eyebrow">Video suggestion</p>'+
      '<p class="au-sub">About every few days you get the idea of one German accounting video. You can change how often, or switch it off.</p>'+
      '<label class="au-item"><input type="checkbox" data-au-von="1"'+(v.on?' checked':'')+'>'+
      '<span><span class="au-t">Suggest a video</span><span class="au-d">Off = the card never shows.</span></span></label>'+
      '<div class="au-add"><label class="au-lbl" for="auEvery">Every how many days (1 to 30)</label>'+
      '<input class="au-in" id="auEvery" type="number" inputmode="numeric" min="1" max="30" step="1" value="'+esc(v.every)+'" data-au-vevery="1"></div>'+
      '<p class="au-note">Counted by your day number, not the calendar.</p>';
  }

  /* Saving suggestion card: shown from the 1st of a Persian month on, for that month only. */
  function savingCard(a){
    var p = pinfo(new Date());
    var sv = a.saving;
    if(!p || !sv.since || p.key <= sv.since) return "";
    var rec = sv.done[p.key] || {s:"open"};
    var amt = esc(sv.amount);
    var body;
    if(rec.s === "saved" || rec.s === "skipped"){
      body = '<p class="au-note">Marked: '+(rec.s==="saved" ? 'saved $'+esc(rec.amt!==undefined?rec.amt:sv.amount) : 'skipped this month')+'. No pressure either way.</p>'+
        '<div class="au-actions"><button class="au-btn ghost" data-au-act="svundo">Change my answer</button></div>';
    }else{
      body = '<div class="au-actions">'+
        '<button class="au-btn" data-au-act="svsaved">I saved $'+amt+'</button>'+
        '<button class="au-btn ghost" data-au-act="svskip">Skip this month</button></div>';
    }
    return '<hr class="au-sep">'+
      '<p class="au-eyebrow">Saving \u00b7 '+esc(p.label)+'</p>'+
      '<h2 class="au-mh">Suggestion: $'+amt+' this month</h2>'+
      '<p class="au-sub">Only a suggestion. Keep enough for food first. This is not financial advice and nothing is guaranteed.</p>'+
      body;
  }

  /* Saving settings: the amount can be changed here. Always shown at the end. */
  function savingSettings(a){
    var p = pinfo(new Date());
    var head = '<hr class="au-sep"><p class="au-eyebrow">Saving suggestion</p>';
    if(!p){
      return head+'<p class="au-sub">This browser cannot show the Persian calendar, so the saving suggestion is off.</p>';
    }
    var nx = nextFirst();
    var nxt = nx ? ' Next suggestion: '+esc(nx.p.label)+' ('+nx.t.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})+').' : '';
    return head+
      '<p class="au-sub">On the 1st of each Persian month you get a suggestion. You can change the amount, and skip any month. Keep enough for food first.</p>'+
      '<div class="au-add"><label class="au-lbl" for="auAmt">Suggested amount per month (US dollars)</label>'+
      '<input class="au-in" id="auAmt" type="number" inputmode="decimal" min="1" step="1" value="'+esc(a.saving.amount)+'" data-au-amt="1"></div>'+
      '<p class="au-note">Persian date today: '+esc(p.label)+'.'+nxt+' This date is separate from your day number.</p>';
  }

  /* Error log: one review task per error at a time (the next interval not yet done). */
  function dueReviews(a){
    var due = [];
    a.errors.forEach(function(e){
      for(var j=0;j<INTERVALS.length;j++){
        var k = INTERVALS[j];
        if(e.done && e.done[k]) continue;
        if(e.day + k <= a.day) due.push({e:e, k:k});
        break;
      }
    });
    return due;
  }

  /* Step 7: due reviews show by themselves on the today screen, only when at least one is due. */
  function reviewCard(a){
    var due = dueReviews(a);
    if(!due.length) return "";
    var items = due.map(function(r){
      var late = a.day - (r.e.day + r.k);
      return '<li><label class="au-item">'+
        '<input type="checkbox" data-aur="'+esc(r.e.id)+'|'+r.k+'">'+
        '<span><span class="au-t">'+esc(r.e.wrong)+'</span>'+
        '<span class="au-d">Say it correctly out loud, then peek. Tick when you got it right.'+(late>0?' (late by '+late+' day'+(late>1?'s':'')+')':'')+'</span></span></label>'+
        '<details class="au-more"><summary>Show the fix</summary><div class="au-q">'+esc(r.e.right)+'</div></details></li>';
    }).join("");
    return '<hr class="au-sep">'+
      '<p class="au-eyebrow">Error log</p>'+
      '<h2 class="au-mh">Review today</h2>'+
      '<p class="au-sub">'+due.length+' to review. Each mistake comes back after 1, 2, 4, 8, 16 and 30 days.</p>'+
      '<ul class="au-list">'+items+'</ul>';
  }

  /* Folded part of the error log: add a mistake. */
  function errorHtml(a){
    return '<hr class="au-sep">'+
      '<p class="au-eyebrow">Error log</p>'+
      '<h2 class="au-mh">Add a mistake</h2>'+
      '<p class="au-sub">'+a.errors.length+' in your log. Each mistake comes back after 1, 2, 4, 8, 16 and 30 days.</p>'+
      '<div class="au-add">'+
        '<label class="au-lbl" for="auWrong">The mistake (what I wrote or said)</label>'+
        '<input class="au-in" id="auWrong" type="text" maxlength="200" autocomplete="off">'+
        '<label class="au-lbl" for="auRight">The fix</label>'+
        '<input class="au-in" id="auRight" type="text" maxlength="200" autocomplete="off">'+
        '<button class="au-btn" data-au-act="adderr">Add to error log</button>'+
      '</div><p class="au-msg" id="auMsg2"></p>';
  }

  function monthHtml(a){
    var idx = (viewIdx === null) ? currentBlock() : viewIdx;
    var b = BLOCKS[idx];
    var sc = a.steps[b.id] || {};
    var n = 0;
    b.items.forEach(function(i){ if(sc[i.id]) n++; });
    var items = b.items.map(function(i){
      var on = !!sc[i.id];
      var more = i.more ? '<details class="au-more"><summary>'+i.more.s+'</summary><div class="au-q">'+esc(i.more.x)+'</div></details>' : '';
      return '<li><label class="au-item'+(on?' done':'')+'">'+
        '<input type="checkbox" data-aus="'+b.id+'|'+i.id+'"'+(on?' checked':'')+'>'+
        '<span><span class="au-t">'+i.t+'</span>'+(i.d?'<span class="au-d">'+i.d+'</span>':'')+'</span></label>'+more+'</li>';
    }).join("");
    return '<hr class="au-sep">'+
      '<p class="au-eyebrow">Monthly steps</p>'+
      '<h2 class="au-mh">'+b.label+'</h2>'+
      '<p class="au-sub">'+n+' of '+b.items.length+' done. '+b.tip+'</p>'+
      '<ul class="au-list">'+items+'</ul>'+
      '<div class="au-nav">'+
        '<button class="au-btn ghost" data-au-act="mprev"'+(idx===0?' disabled':'')+'>\u2039 Earlier month</button>'+
        '<button class="au-btn ghost" data-au-act="mnext"'+(idx===BLOCKS.length-1?' disabled':'')+'>Later month \u203a</button>'+
      '</div>'+
      '<p class="au-note">Source: your PDF plan (unchanged). No promise of a visa, a job or an exam result.</p>';
  }

  function render(){
    var host = $("auToday");
    if(!host) return;
    var a = ensure();
    var c = a.checks[a.day] || {};
    var n = 0;
    ITEMS.forEach(function(i){ if(c[i.id]) n++; });
    var items = ITEMS.map(function(i){
      var on = !!c[i.id];
      return '<li><label class="au-item'+(on?' done':'')+'">'+
        '<input type="checkbox" data-au="'+i.id+'"'+(on?' checked':'')+'>'+
        '<span><span class="au-t">'+i.t+'</span><span class="au-d">'+i.d+'</span></span></label></li>';
    }).join("");
    /* keep half-typed text, open "Show" boxes and the open/closed fold across a re-render */
    var w = $("auWrong"), r = $("auRight");
    var wv = w ? w.value : "", rv = r ? r.value : "";
    var openIdx = [];
    var old = host.querySelectorAll("details");
    for(var q=0;q<old.length;q++){ if(old[q].open) openIdx.push(q); }
    host.innerHTML =
      '<p class="au-eyebrow">Ausbildung \u00b7 Today</p>'+
      '<h1 class="au-day">Day '+a.day+'</h1>'+
      '<p class="au-sub">'+n+' of '+ITEMS.length+' done. Not tied to a date: you move on by hand.</p>'+
      '<div class="au-bar"><i style="width:'+(n*100/ITEMS.length)+'%"></i></div>'+
      '<ul class="au-list">'+items+'</ul>'+
      '<p class="au-note">'+(n===ITEMS.length
        ? 'All done for today. Rest is fine too.'
        : 'Light day? Never zero: even 20 minutes counts.')+'</p>'+
      '<div class="au-actions">'+
        '<button class="au-btn" data-au-act="next">Next day \u2192</button>'+
        (a.day>1 ? '<button class="au-btn ghost" data-au-act="back">Back one day (fix a mistaken tap)</button>' : '')+
      '</div><p class="au-msg" id="auMsg"></p>'+
      videoCard(a)+
      savingCard(a)+
      reviewCard(a)+
      '<details class="au-fold" id="auFold"><summary>More (add a mistake, monthly steps, settings)</summary>'+
      errorHtml(a)+
      monthHtml(a)+
      savingSettings(a)+
      videoSettings(a)+
      '</details>';
    var w2 = $("auWrong"), r2 = $("auRight");
    if(w2) w2.value = wv;
    if(r2) r2.value = rv;
    var nd = host.querySelectorAll("details");
    for(var z=0;z<openIdx.length;z++){ if(nd[openIdx[z]]) nd[openIdx[z]].open = true; }
  }

  function markSaving(state2){
    var a = ensure();
    var p = pinfo(new Date());
    if(!p) return;
    if(state2 === "open") a.saving.done[p.key] = {s:"open"};
    else a.saving.done[p.key] = {s:state2, amt:a.saving.amount};
    save();
    render();
  }

  function init(){
    var host = $("auToday");
    if(!host) return;
    ensure();
    host.addEventListener("change", function(e){
      var a = ensure();
      var cb = e.target.closest("input[data-au]");
      if(cb){
        var c = a.checks[a.day] || (a.checks[a.day] = {});
        c[cb.dataset.au] = cb.checked;
        save();
        render();
        return;
      }
      var sb = e.target.closest("input[data-aus]");
      if(sb){
        var p = sb.dataset.aus.split("|");
        var s = a.steps[p[0]] || (a.steps[p[0]] = {});
        s[p[1]] = sb.checked;
        save();
        render();
        return;
      }
      var rb = e.target.closest("input[data-aur]");
      if(rb){
        var rp = rb.dataset.aur.split("|");
        for(var i=0;i<a.errors.length;i++){
          if(String(a.errors[i].id) === rp[0]){
            if(!a.errors[i].done) a.errors[i].done = {};
            a.errors[i].done[rp[1]] = rb.checked;
            break;
          }
        }
        save();
        render();
        return;
      }
      var am = e.target.closest("input[data-au-amt]");
      if(am){
        var v = parseFloat(am.value);
        if(isFinite(v) && v > 0 && v <= 1000000){ a.saving.amount = Math.round(v*100)/100; save(); }
        render();
        return;
      }
      var vo = e.target.closest("input[data-au-von]");
      if(vo){
        a.video.on = vo.checked;
        save();
        render();
        return;
      }
      var ve = e.target.closest("input[data-au-vevery]");
      if(ve){
        var n2 = parseInt(ve.value,10);
        if(isFinite(n2) && n2 >= 1 && n2 <= 30){ a.video.every = n2; save(); }
        render();
      }
    });
    host.addEventListener("click", function(e){
      var b = e.target.closest("button[data-au-act]");
      if(!b) return;
      var a = ensure();
      var act = b.dataset.auAct;
      if(act === "next"){
        if(confirm("Move to Day "+(a.day+1)+"? Day "+a.day+" stays saved.")){ a.day += 1; save(); render(); }
      }else if(act === "back" && a.day > 1){
        if(confirm("Go back to Day "+(a.day-1)+"? Nothing is deleted.")){ a.day -= 1; save(); render(); }
      }else if(act === "mprev" || act === "mnext"){
        var i = (viewIdx === null) ? currentBlock() : viewIdx;
        i += (act === "mnext") ? 1 : -1;
        viewIdx = Math.max(0, Math.min(BLOCKS.length-1, i));
        render();
      }else if(act === "svsaved"){ markSaving("saved");
      }else if(act === "svskip"){ markSaving("skipped");
      }else if(act === "svundo"){ markSaving("open");
      }else if(act === "vdone" || act === "vskip"){
        a.video.done[a.day] = {s: act === "vdone" ? "watched" : "skipped"};
        save(); render();
      }else if(act === "vundo"){
        delete a.video.done[a.day];
        save(); render();
      }else if(act === "adderr"){
        var wi = $("auWrong"), ri = $("auRight");
        var wr = wi ? wi.value.trim() : "", rt = ri ? ri.value.trim() : "";
        var m2 = $("auMsg2");
        if(!wr || !rt){ if(m2) m2.textContent = "Write both the mistake and the fix."; return; }
        a.errors.push({id: Date.now()+"-"+a.errors.length, day: a.day, wrong: wr, right: rt, done: {}});
        if(save()){
          wi.value = ""; ri.value = "";
          render();
          var m3 = $("auMsg2");
          if(m3) m3.textContent = "Added. It comes back on Day "+(a.day+1)+".";
        }
      }
    });
    /* app.js hides its own four views. This listener shows or hides ours. */
    $("viewSwitch").addEventListener("click", function(e){
      var b = e.target.closest("button[data-view]");
      if(!b) return;
      var on = b.dataset.view === "ausbildung";
      $("ausbildungView").classList.toggle("hidden", !on);
      if(on){ viewIdx = null; render(); }
    });
  }

  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
