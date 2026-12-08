/* ===================== plan-phases.js =====================
   Level windows from CURRICULUM_REDESIGN.md (plan of record).
   Loads right after app.js and replaces the old PHASES list IN MEMORY ONLY.
   - No "Exam Prep & Mock Tests" phase and no buffer to Day 270.
   - Windows are planning targets. A gate decides whether to move on, not the calendar.
   - Day 240 is a readiness decision day, not an exam day.
   - Days 241 to 260 are an extension used only if the evidence says so (latest decision: Day 260).
   - No exam is chosen or implied.
   Nothing here reads or writes saved data (localStorage).
   Remove the script tag and the site goes back to the old list.
   ========================================================== */
(function(){
  "use strict";
  try{
    if(typeof PHASES === "undefined" || !Array.isArray(PHASES)) return;
    const NEW_PHASES = [
      {id:"a1",  from:1,   to:30,  label:"A1 \u2014 Foundations",                     months:"Days 1\u201330"},
      {id:"a2",  from:31,  to:79,  label:"A2 \u2014 Secure A2, reach A2+",            months:"Days 31\u201379"},
      {id:"b1",  from:80,  to:121, label:"B1 \u2014 Build and consolidate",            months:"Days 80\u2013121"},
      {id:"b2w", from:122, to:184, label:"B2 \u2014 Build B2",                         months:"Days 122\u2013184"},
      {id:"b2p", from:185, to:212, label:"B2 \u2014 Integrate by skill",               months:"Days 185\u2013212"},
      {id:"evd", from:213, to:240, label:"Evidence loops and decision",               months:"Days 213\u2013240"}
    ];
    PHASES.length = 0;
    NEW_PHASES.forEach(p=>PHASES.push(p));
    window.__planPhasesReady = true;
  }catch(e){
    console.warn("plan-phases.js: phases not replaced", e);
  }
})();
