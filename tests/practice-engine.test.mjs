import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import "../assets/practice-engine.js";
const markup=readFileSync(new URL("../practice/index.html",import.meta.url),"utf8");
const courses=JSON.parse(markup.match(/<script type="application\/json" id="lab-courses-data">([\s\S]*?)<\/script>/)[1]);
const {createSession}=globalThis.PupPracticeEngine;
assert.equal(courses.length,4);
assert.equal(courses.reduce((n,c)=>n+c.questions.length,0),14);
for(const c of courses){
  const game=createSession(c,"guided");
  assert.equal(game.next(),false);
  assert.equal(game.answer(-1),false);
  assert.equal(game.answer(99),false);
  for(const [index,q] of c.questions.entries()){
    assert.equal(game.state().index,index);
    assert.equal(game.hint(),true);
    assert.equal(game.hint(),false);
    assert.equal(game.answer(q.correct),true);
    assert.equal(game.answer(q.correct),false);
    assert.equal(game.hint(),false);
    assert.equal(game.next(),true);
  }
  assert.equal(game.state().done,true);
  assert.equal(game.state().score,c.questions.length);
  assert.equal(game.state().hints,c.questions.length);
  assert.equal(game.state().review.length,c.questions.length);
  assert.equal(game.answer(0),false);
  assert.equal(game.next(),false);
  const recall=createSession(c,"recall");
  assert.equal(recall.hint(),false);
  assert.equal(recall.answer((c.questions[0].correct+1)%c.questions[0].options.length),true);
  assert.equal(recall.state().score,0);
  assert.equal(recall.state().review[0].correct,false);
}
assert.throws(()=>createSession({questions:[]},"guided"));
assert.throws(()=>createSession(courses[0],"other"));
console.log("Practice engine checks passed for all four courses.");
