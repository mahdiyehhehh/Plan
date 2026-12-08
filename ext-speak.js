/* ext-speak.js: adds one link card to the Daily Learning tab that opens the Speaking lab (speak.html).
   Adds nothing else, changes no saved data. Remove its script tag in index.html and the site is as before.
   Second job (added 2026-12-08): the opening card. See the block at the bottom. */
(function(){
  "use strict";
  function put(){
    var host = document.getElementById("germanDaily");
    if(!host || document.getElementById("speakLabLink")) return !!document.getElementById("speakLabLink");
    var a = document.createElement("a");
    a.id = "speakLabLink"; a.href = "speak.html";
    a.setAttribute("style", "display:block;margin:12px 0;padding:14px 16px;border-radius:16px;border:1px solid rgba(128,128,128,.25);text-decoration:none;color:inherit;min-height:44px;");
    a.innerHTML = '<b>Speaking lab</b><br><span style="opacity:.7;font-size:.92em">Frameworks, role-plays, phrases for when you get stuck, and your mistake log</span>';
    host.insertBefore(a, host.firstChild);
    return true;
  }
  function start(){ if(put()) return; var n = 0, t = setInterval(function(){ if(put() || ++n > 20) clearInterval(t); }, 300); }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();

/* Opening card, every time the site opens (2026-12-08).
   app.js (showDailyNudge) and ext-fun.js (friendlyNudge) skip or remove the opening card once today counts as active.
   This block shows the same kind of card every time the site opens. It only runs if neither of them left a card on screen,
   so you never get two. It reuses the existing nudge styles, reads saved data only and writes nothing.
   Remove this whole block and the site is as before. */
(function(){
  "use strict";
  function showEveryTime(){
    try{
      if(document.getElementById("dailyNudge") || document.getElementById("everyDayCard")) return;
      var days = (state.german && state.german.days) || {};
      var total = TOTAL_CORE_DAYS, hi = 0, completed = 0;
      for(var d = 1; d <= total; d++){ if(days[d] && dayIsDone(d)){ completed++; if(d > hi) hi = d; } }
      var n = Math.min(hi + 1, total), s = germanCurrentStreak(), percent = Math.round(completed / total * 100);

      var wrap = document.createElement("div");
      wrap.id = "everyDayCard"; wrap.className = "nudge-overlay";
      wrap.setAttribute("role", "dialog"); wrap.setAttribute("aria-label", "Today's lesson");
      var card = document.createElement("div"); card.className = "nudge-card";
      function el(tag, cls, text){ var e = document.createElement(tag); e.className = cls; if(text !== undefined) e.textContent = text; return e; }
      card.appendChild(el("div", "nudge-title", "Day " + n + " is ready. Start it now."));
      card.appendChild(el("div", "nudge-desc", s > 0 ? "Your " + s + "-day streak is waiting for today." : "Ten focused minutes is enough to begin."));
      var bar = el("div", "nudge-bar"), fill = el("div", "nudge-fill"); fill.style.width = percent + "%"; bar.appendChild(fill);
      card.appendChild(bar);
      card.appendChild(el("div", "nudge-pct", percent + "% out of 100%"));
      var go = el("button", "nudge-btn", "Go to today's lesson"); go.type = "button";
      card.appendChild(go); wrap.appendChild(card); document.body.appendChild(wrap);

      function close(){ wrap.classList.remove("show"); setTimeout(function(){ wrap.remove(); }, 300); }
      go.onclick = function(){
        close();
        try{
          var g = document.querySelector('#viewSwitch button[data-view="german"]'); if(g) g.click();
          var db = document.querySelector('#germanSubnav button[data-sub="daily"]'); if(db) db.click();
          var pill = document.querySelector('.day-pill[data-day="' + n + '"]'); if(pill) pill.click();
          var dc = document.getElementById("dailyCard");
          if(dc) setTimeout(function(){ dc.scrollIntoView({behavior: "smooth", block: "start"}); }, 50);
        }catch(e){ console.error("Could not open today's lesson", e); }
      };
      wrap.addEventListener("click", function(e){ if(e.target === wrap) close(); });
      requestAnimationFrame(function(){ requestAnimationFrame(function(){ wrap.classList.add("show"); }); });
    }catch(e){ console.warn("opening card skipped", e); }
  }
  setTimeout(showEveryTime, 1300);
})();
