import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
const paths=["play/index.html","assets/trail-engine.js","assets/trail-coach.js","assets/trail-missions.js","assets/puppy-trails.js"];
const source=Object.fromEntries(paths.map(path=>[path,readFileSync(new URL("../"+path,import.meta.url),"utf8")]));
const html=source[paths[0]],raw=html.match(/<script type="application\/json" id="trail-courses">([\s\S]*?)<\/script>/)[1],courses=JSON.parse(raw);
async function testController(assert,source,html,raw,courses){
 let count=0;function check(condition,label){assert(condition,label);count++;}
 function fixture(preset,clipboardWorks){
  const scope={};new Function("globalThis",source["assets/trail-engine.js"])(scope);new Function("globalThis",source["assets/trail-coach.js"])(scope);new Function("globalThis",source["assets/trail-missions.js"])(scope);
  let focused=null,copied=null;
  class Node {
   constructor(){this.hidden=false;this.dataset={};this.attributes={};this.handlers={};this.children=[];this.textContent="";this.value="";this.href="";}
   addEventListener(event,fn){this.handlers[event]=fn;}
   setAttribute(k,v){this.attributes[k]=v;}
   removeAttribute(k){delete this.attributes[k];delete this[k];}
   append(n){this.children.push(n);}
   replaceChildren(...n){this.children=n;}
   focus(){focused=this;}
   click(){return this.handlers.click?.();}
  }
  const names=["setup","course","start","session","banner","puppy","name","turn","score","shield","progress","board","tip","feedback","restart","exit","result","result-title","final-score","final-stats","log","replay","other","world","coach","coach-status","records","insight","record","share","copy","copy-status","daily","daily-title","daily-description","mission","mission-preview","passport","mission-live","mission-name","mission-progress","mission-result","earned"],nodes=Object.fromEntries(names.map(x=>[x,new Node()]));nodes.course.value="park";nodes.session.hidden=true;nodes.result.hidden=true;
  const laneNames=["lane","current","tile-art","tile","lane-state","next-tile"];const rows=Array.from({length:4},()=>{const map=Object.fromEntries(laneNames.map(n=>[n,new Node()]));return {map,querySelector(selector){return map[selector.slice(12,-1)];}};});
  const actions=Object.fromEntries(["run","jump","bark","boost"].map(a=>{const n=new Node();n.dataset.trailAction=a;return [a,n];}));
  const root=new Node();root.hidden=true;root.querySelector=s=>nodes[s.slice(12,-1)];root.querySelectorAll=s=>s==="[data-trail-row]"?rows:Object.values(actions);
  const document={querySelector:s=>s==="[data-trail-root]"?root:null,getElementById:s=>s==="trail-courses"?{textContent:raw}:null,createElement:()=>new Node()};
  const location={search:"?course="+preset};const navigator={clipboard:{async writeText(link){if(!clipboardWorks)throw Error("denied");copied=link;}}};
  class Params{constructor(value){this.value=value;}get(key){return this.value.slice(1).split("&").map(s=>s.split("=")).find(p=>p[0]===key)?.[1]??null;}}
  new Function("globalThis","document","location","navigator","URLSearchParams",source["assets/puppy-trails.js"])(scope,document,location,navigator,Params);
  return {nodes,rows,actions,root,scope,focused:()=>focused,copied:()=>copied};
 }
 for(const course of courses){
  const f=fixture(course.id,true),n=f.nodes;
  check(!f.root.hidden,course.id+" initialized");check(n.course.value===course.id,course.id+" deep-link preset");
  n.start.click();check(!n.session.hidden&&n.setup.hidden&&n.result.hidden,course.id+" start visibility");check(n.turn.textContent==="Turn 1 of "+course.rows.length,course.id+" turn label");check(f.focused()===n.turn,course.id+" start focus");check(n["coach-status"].hidden,course.id+" coach defaults off");
  check(f.rows[3].map.lane.attributes["aria-disabled"]==="true",course.id+" unreachable lane");
  f.rows[3].map.lane.click();check(f.rows[1].map.lane.attributes["aria-pressed"]==="true",course.id+" invalid lane rejected");
  n.board.handlers.keydown({target:f.rows[1].map.lane,key:"ArrowDown",preventDefault(){}});check(f.rows[2].map.lane.attributes["aria-pressed"]==="true"&&f.focused()===f.rows[2].map.lane,course.id+" arrow navigation");
  n.coach.click();check(!n["coach-status"].hidden&&n.coach.attributes["aria-pressed"]==="true",course.id+" coach enabled");
  const e=f.scope.PupTrailEngine,coach=f.scope.PupTrailCoach,plan=coach.solve(e,course,e.createTrail(course).state());
  for(const move of plan.moves){check(n["coach-status"].textContent.includes("Try lane "+(move.lane+1)+" and "+move.action),course.id+" hint matches route");f.rows[move.lane].map.lane.click();f.actions[move.action].click();}
  check(n.session.hidden&&!n.result.hidden,course.id+" result visibility");check(n["final-score"].textContent===plan.projected+" / "+course.goal+" target points",course.id+" result score");check(n.insight.textContent.includes("Guided run")&&n.insight.textContent.includes("Maximum possible score!"),course.id+" guided feedback");check(n.log.children.length===course.rows.length,course.id+" review log");check(f.focused()===n["result-title"],course.id+" result focus");check(n.share.href==="./?course="+course.id+"#trail",course.id+" share URL");
  await n.copy.click();check(f.copied()===n.share.href&&n["copy-status"].textContent==="Trail link copied.",course.id+" copy success");
  n.replay.click();check(!n.session.hidden&&n.result.hidden&&n["coach-status"].hidden,course.id+" replay reset");
  for(const move of plan.moves){f.rows[move.lane].map.lane.click();f.actions[move.action].click();}
  check(n.insight.textContent.includes("Independent run"),course.id+" independent replay");n.other.click();
  check(!n.setup.hidden&&n.session.hidden&&n.result.hidden,course.id+" return setup");check(n.records.children[1].children[0].textContent.includes("Independent "+plan.projected+" pts")&&n.records.children[1].children[0].textContent.includes("Guided "+plan.projected+" pts"),course.id+" separate records");
  n.start.click();n.coach.click();n.coach.click();for(const move of plan.moves){f.rows[move.lane].map.lane.click();f.actions[move.action].click();}check(n.insight.textContent.includes("Guided run"),course.id+" coach usage retained");
  n.replay.click();f.actions.run.click();n.restart.click();check(n.turn.textContent==="Turn 1 of "+course.rows.length,course.id+" restart");
  n.exit.click();check(f.focused()===n.course,course.id+" exit focus");
 }
 for(const course of courses){for(const mission of ["clean","streak","rescue"]){const f=fixture(course.id+"&mission="+mission,true),n=f.nodes;check(n.mission.value===mission,"mission deep link");n.start.click();check(!n["mission-live"].hidden,"mission progress visible");n.coach.click();const e=f.scope.PupTrailEngine,m=f.scope.PupTrailMissions,plan=m.solve(e,course,e.createTrail(course).state(),mission);for(const move of plan.moves){check(n["coach-status"].textContent.includes("Try lane "+(move.lane+1)+" and "+move.action),"mission hint");f.rows[move.lane].map.lane.click();f.actions[move.action].click();}check(n["mission-result"].textContent.includes("Mission completed!"),"mission completion");check(n["mission-result"].dataset.earned==="true","mission badge style");check(n.earned.textContent.includes(m.find(mission).name),"earned badge");check(n.share.href==="./?course="+course.id+"&mission="+mission+"#trail","share mission URL");check(n.log.children.every(li=>/possible finish points lost|Preserved the best attainable score/.test(li.textContent)),"review analysis");n.other.click();check(n.passport.children[2].children.length===6,"passport all courses");check(n.passport.children[1].textContent.includes("Independent 0/18"),"guided isolated");}}
 const dailyFixture=fixture("park",true);dailyFixture.nodes.daily.click();check(dailyFixture.nodes.mission.value!=="free"&&dailyFixture.focused()===dailyFixture.nodes.mission,"daily mission selection");
 const f=fixture("not-a-course",false),n=f.nodes;check(n.course.value==="park","invalid preset defaults to park");n.start.click();for(let i=0;i<8;i++)f.actions.run.click();await n.copy.click();check(n["copy-status"].textContent.includes("Copy the trail link"),"clipboard denied fallback");
 return count;
}
console.log("Controller fixture assertions:",await testController(assert.ok,source,html,raw,courses));
