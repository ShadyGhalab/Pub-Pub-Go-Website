import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import "../assets/trail-engine.js";
const html=readFileSync(new URL("../play/index.html",import.meta.url),"utf8");
const courses=JSON.parse(html.match(/<script type="application\/json" id="trail-courses">([\s\S]*?)<\/script>/)[1]);
const e=globalThis.PupTrailEngine;
assert.equal(courses.length,6);
assert.equal(Object.keys(e.tiles).length,10);
for(const c of courses){
 assert.ok([8,10].includes(c.rows.length));
 assert.ok(e.bestPossible(c)>=c.goal);
 const game=e.createTrail(c);
 assert.equal(game.state().lane,1);
 assert.equal(game.selectLane(3),false);
 assert.equal(game.selectLane(-1),false);
 assert.equal(game.selectLane(1.5),false);
 assert.equal(game.act("invalid"),false);
 for(let i=0;i<c.rows.length;i++){assert.equal(game.state().step,i);assert.equal(game.selectLane(game.state().lane),true);assert.equal(game.act("run"),true);}
 assert.equal(game.state().done,true);
 assert.equal(game.state().log.length,c.rows.length);
 assert.equal(game.act("run"),false);
 assert.equal(game.selectLane(1),false);
}
for(const t of Object.keys(e.tiles))for(const a of e.actions){const r=e.resolve(t,a,false);assert.ok(r&&Number.isInteger(r.points)&&r.points>=0);}
assert.equal(e.resolve("cone","jump",false).points,3);
assert.equal(e.resolve("cone","run",false).hit,true);
assert.equal(e.resolve("cone","run",true).blocked,true);
assert.equal(e.resolve("cone","run",true).shield,false);
assert.equal(e.resolve("shield","run",false).shield,true);
assert.equal(e.resolve("ball","bark",false).points,5);
assert.equal(e.resolve("ice","jump",false).points,3);
assert.equal(e.resolve("target","bark",false).points,4);
assert.equal(e.resolve("pad","boost",false).points,5);
assert.equal(e.resolve("hoop","jump",false).points,6);
assert.equal(e.resolve("bad","run",false),null);
const game=e.createTrail({goal:4,rows:[["path","shield","path","path"],["path","cone","path","path"],["path","gold","path","path"]]});
assert.equal(game.act("run"),true);assert.equal(game.state().shield,true);assert.equal(game.act("run"),true);assert.equal(game.state().blocked,1);assert.equal(game.state().hits,0);assert.equal(game.state().shield,false);assert.equal(game.act("run"),true);assert.equal(game.state().won,true);assert.equal(game.state().score,6);
const snapshot=game.state();snapshot.log[0].points=99;assert.equal(game.state().log[0].points,1);
assert.throws(()=>e.createTrail({goal:0,rows:[]}));
assert.throws(()=>e.createTrail({goal:0,rows:[["bad","path","path","path"]]}));
console.log("Puppy Trails rules verified.");
