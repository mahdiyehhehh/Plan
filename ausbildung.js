/* Ausbildung tab, step 1: today screen, Every Day tick boxes, manual day number.
   Data lives in state.ausbildung inside the app's own key "sevenDayPlan.v1".
   Uses the global `state` and saveData() from app.js. Never resets saved data.
   Safety copy: state.ausbildung is also mirrored to its own key, because
   "Restore backup" replaces the whole state. If a restored backup has no
   ausbildung data, the mirror is used to bring it back.
   Next steps (one per reply): error log, monthly steps, $10 saving suggestion, video setting. */
(function(){
  "use strict";
  var MIRROR = "sevenDayPlan.ausbildung.mirror";
  var START_DAY = 37; /* Day 37 on 8 Dec 2026, as stated by the learner */
  var ITEMS = [
    {id:"german",    t:"German study",      d:"60\u201390 min. A short day beats a skipped day."},
    {id:"speaking",  t:"Speak out loud",    d:"10 min. Full sentences, correct der/die/das."},
    {id:"listening", t:"Listen",            d:"10 min. Nicos Weg (Deutsche Welle) is free."},
    {id:"mistakes",  t:"Mistakes notebook", d:"Write each mistake and its fix. Review weekly."}
  ];

  function $(id){ return document.getElementById(id); }
  function msg(t){ var m=$("auMsg"); if(m) m.textContent = t || ""; }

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
    if(changed) save();
    return a;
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
      '</div><p class="au-msg" id="auMsg"></p>';
  }

  function init(){
    var host = $("auToday");
    if(!host) return;
    ensure();
    host.addEventListener("change", function(e){
      var cb = e.target.closest("input[data-au]");
      if(!cb) return;
      var a = ensure();
      var c = a.checks[a.day] || (a.checks[a.day] = {});
      c[cb.dataset.au] = cb.checked;
      save();
      render();
    });
    host.addEventListener("click", function(e){
      var b = e.target.closest("button[data-au-act]");
      if(!b) return;
      var a = ensure();
      if(b.dataset.auAct === "next"){
        if(confirm("Move to Day "+(a.day+1)+"? Day "+a.day+" stays saved.")){ a.day += 1; save(); render(); }
      }else if(b.dataset.auAct === "back" && a.day > 1){
        if(confirm("Go back to Day "+(a.day-1)+"? Nothing is deleted.")){ a.day -= 1; save(); render(); }
      }
    });
    /* app.js hides its own four views. This listener shows or hides ours. */
    $("viewSwitch").addEventListener("click", function(e){
      var b = e.target.closest("button[data-view]");
      if(!b) return;
      var on = b.dataset.view === "ausbildung";
      $("ausbildungView").classList.toggle("hidden", !on);
      if(on) render();
    });
  }

  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
