/* ext-speak.js: adds one link card to the Daily Learning tab that opens the Speaking lab (speak.html).
   Adds nothing else, changes no saved data. Remove its script tag in index.html and the site is as before. */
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
