(() => {
  "use strict";
  const root=document.querySelector("[data-trail-root]"),data=document.getElementById("trail-courses"),engine=globalThis.PupTrailEngine;
  if(!root||!data||!engine)return;
  let courses;try{courses=JSON.parse(data.textContent);for(const c of courses)engine.createTrail(c);}catch{return;}
  if(!Array.isArray(courses)||courses.length!==3)return;
  const get=n=>root.querySelector("[data-trail-"+n+"]"),names=["setup","course","start","session","banner","puppy","name","turn","score","shield","progress","board","tip","feedback","restart","exit","result","result-title","final-score","final-stats","log","replay","other","world"];
  const c=Object.fromEntries(names.map(n=>[n,get(n)]));
  const rows=[...root.querySelectorAll("[data-trail-row]")].map(row=>({button:row.querySelector("[data-trail-lane]"),current:row.querySelector("[data-trail-current]"),art:row.querySelector("[data-trail-tile-art]"),tile:row.querySelector("[data-trail-tile]"),state:row.querySelector("[data-trail-lane-state]"),next:row.querySelector("[data-trail-next-tile]")}));
  const actions=[...root.querySelectorAll("[data-trail-action]")];
  if(!Object.values(c).every(Boolean)||rows.length!==4||rows.some(r=>!Object.values(r).every(Boolean))||actions.length!==4)return;
  const preset=new URLSearchParams(location.search).get("course");if(courses.some(x=>x.id===preset))c.course.value=preset;
  let course=null,game=null;
  function showSetup(){game=null;c.setup.hidden=false;c.session.hidden=true;c.result.hidden=true;c.course.focus();}
  function start(){course=courses.find(x=>x.id===c.course.value);if(!course)return;game=engine.createTrail(course);c.setup.hidden=true;c.session.hidden=false;c.result.hidden=true;c.banner.dataset.theme=course.theme;c.puppy.src="../assets/puppies/world-"+String(course.world).padStart(2,"0")+"-happy.png";c.name.textContent=course.name;render("Choose your lane and move.");c.turn.focus();}
  function render(message){const s=game.state();if(s.done){finish(s);return;}c.turn.textContent="Turn "+(s.step+1)+" of "+s.total;c.score.textContent=s.score+" / "+s.goal+" points · "+s.hits+" hits";c.shield.textContent=s.shield?"Shield ready":"No shield";c.shield.dataset.ready=String(s.shield);c.progress.max=s.total;c.progress.value=s.step;
    rows.forEach((r,i)=>{const tile=engine.tiles[s.current[i]],allowed=Math.abs(i-s.lane)<=1,selected=i===s.selected;r.button.setAttribute("aria-pressed",String(selected));r.button.setAttribute("aria-disabled",String(!allowed));r.button.dataset.selected=String(selected);r.button.dataset.current=String(i===s.lane);r.button.dataset.reachable=String(allowed);r.button.dataset.tile=s.current[i];r.current.textContent=i===s.lane?"Pup here":"";r.tile.textContent=tile.label;r.state.textContent=selected?"Selected":allowed?"Available":"Too far";r.next.textContent=s.next?engine.tiles[s.next[i]].label:"Finish";r.button.setAttribute("aria-label","Lane "+(i+1)+": "+tile.label+(i===s.lane?", puppy here":"")+", "+r.state.textContent+", next: "+r.next.textContent);r.art.hidden=!tile.art;if(tile.art)r.art.src="../assets/"+tile.art;else r.art.removeAttribute("src");});
    c.tip.textContent="Lane "+(s.selected+1)+" · "+engine.tiles[s.current[s.selected]].tip;if(message)c.feedback.textContent=message;
  }
  function select(index,focus){if(!game||!game.selectLane(index))return;render("");if(focus)rows[index].button.focus({preventScroll:true});}
  function act(action){if(!game||!game.act(action))return;const s=game.state(),last=s.log[s.log.length-1];render(last.message+(last.points?" +"+last.points+" points.":""));}
  function finish(s){c.session.hidden=true;c.result.hidden=false;c["result-title"].textContent=s.won?"Trail goal reached!":"Trail complete!";c["final-score"].textContent=s.score+" / "+s.goal+" target points";c["final-stats"].textContent=s.hits+" hits · "+s.blocked+" shield blocks · Best scoring streak: "+s.bestStreak+(s.won?". Great work!":". Try another route to reach the goal.");c.log.replaceChildren();for(const item of s.log){const li=document.createElement("li");li.textContent="Turn "+item.turn+" · Lane "+item.lane+" · "+engine.tiles[item.tile].label+" · "+item.action+" · "+item.message+" ("+item.points+" points)";c.log.append(li);}c.world.href="../worlds/#world-"+String(course.world).padStart(2,"0");c["result-title"].focus();}
  rows.forEach((r,i)=>r.button.addEventListener("click",()=>select(i,false)));
  c.board.addEventListener("keydown",event=>{if(!game||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||!rows.some(r=>r.button===event.target))return;if(event.key!=="ArrowUp"&&event.key!=="ArrowDown")return;event.preventDefault();const s=game.state(),i=s.selected+(event.key==="ArrowUp"?-1:1);select(i,true);});
  actions.forEach(button=>button.addEventListener("click",()=>act(button.dataset.trailAction)));
  c.start.addEventListener("click",start);c.restart.addEventListener("click",start);c.replay.addEventListener("click",start);c.exit.addEventListener("click",showSetup);c.other.addEventListener("click",showSetup);root.hidden=false;
})();
