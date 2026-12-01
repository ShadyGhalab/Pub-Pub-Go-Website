import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import "../assets/strategy-rules.js";
const html=readFileSync(new URL("../strategy/index.html",import.meta.url),"utf8");
const levels=JSON.parse(html.match(/<script type="application\/json" id="strategy-levels">([\s\S]*?)<\/script>/)[1]);
const r=globalThis.PupStrategyRules;
assert.equal(levels.length,28);
for(const l of levels){
 const t=r.targets(l.duration);
 assert.equal(r.stars(l,l.goal-1,t.threeStreak,0,2).rating,0);
 assert.equal(r.stars(l,l.goal,0,0,0).rating,1);
 assert.equal(r.stars(l,l.goal,t.twoStreak,t.twoHits,0).rating,2);
 assert.equal(r.stars(l,l.goal,t.threeStreak,t.threeHits,2).rating,3);
 assert.equal(r.stars(l,l.goal,t.threeStreak,t.threeHits,0).rating,l.sideObjectives?2:3);
 assert.ok(r.stars(l,l.goal,t.threeStreak,t.threeHits+1,2).rating<3);
 assert.ok(Math.abs(r.bonusTime(l.duration,0,30).total-Math.max(10,l.duration/10))<1e-8);
 assert.equal(r.bonusTime(l.duration,30,10).added,0);
 assert.equal(r.checkpoint(l,0,l.goal).eligible,false);
 assert.equal(r.checkpoint(l,l.duration,l.goal).eligible,false);
 assert.equal(r.checkpoint(l,l.duration-1,l.goal-3).eligible,true);
 assert.equal(r.checkpoint(l,l.duration-1,l.goal-4).eligible,false);
}
assert.equal(r.multiplier(false,false),1);
assert.equal(r.multiplier(true,false),2);
assert.equal(r.multiplier(false,true),2);
assert.equal(r.multiplier(true,true),3);
assert.equal(r.integer(-4),0);
assert.equal(r.integer(4.9),4);
console.log("Strategy rule checks passed for 28 worlds.");
