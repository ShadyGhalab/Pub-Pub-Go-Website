(() => {
  "use strict";
  const root=document.querySelector("[data-lab-root]"),data=document.getElementById("lab-courses-data"),engine=globalThis.PupPracticeEngine;
  if(!root||!data||!engine)return;
  let courses;try{courses=JSON.parse(data.textContent);}catch{return;}
  if(!Array.isArray(courses)||!courses.length)return;
  const get=n=>root.querySelector("[data-lab-"+n+"]");
  const setup=get("setup"),select=get("course"),mode=get("mode"),start=get("start"),session=get("session"),stage=get("stage"),art=get("art"),courseName=get("course-name"),cue=get("cue"),step=get("step"),progress=get("progress"),score=get("score"),question=get("question"),hint=get("hint"),showHint=get("show-hint"),options=get("options"),feedback=get("feedback"),next=get("next"),exit=get("exit"),result=get("result"),resultTitle=get("result-title"),resultScore=get("result-score"),resultHints=get("result-hints"),review=get("review"),replay=get("replay"),other=get("other"),world=get("world");
  if(![setup,select,mode,start,session,stage,art,courseName,cue,step,progress,score,question,hint,showHint,options,feedback,next,exit,result,resultTitle,resultScore,resultHints,review,replay,other,world].every(Boolean))return;
  const preset=new URLSearchParams(location.search).get("course");
  if(courses.some(c=>c.id===preset))select.value=preset;
  let course=null,game=null;
  function showSetup(){game=null;setup.hidden=false;session.hidden=true;result.hidden=true;select.focus();}
  function startCourse(){const chosen=courses.find(c=>c.id===select.value);if(!chosen)return;try{game=engine.createSession(chosen,mode.value);}catch{return;}course=chosen;setup.hidden=true;result.hidden=true;session.hidden=false;stage.dataset.theme=course.theme;art.src="../assets/puppies/"+course.image;courseName.textContent=course.name;renderQuestion();}
  function renderQuestion(){
    const s=game.state(),q=s.question;if(!q)return;
    cue.textContent=q.cue;step.textContent="Situation "+(s.index+1)+" of "+s.total;progress.max=s.total;progress.value=s.index;
    score.textContent=s.score+" correct";question.textContent=q.question;hint.hidden=true;hint.textContent=q.hint;showHint.hidden=s.mode!=="guided";feedback.textContent="";next.hidden=true;options.replaceChildren();
    q.options.forEach((text,index)=>{
      const b=document.createElement("button");b.type="button";b.className="lab-option";b.textContent=text;
      b.addEventListener("click",()=>choose(index));options.append(b);
    });
    question.focus({preventScroll:true});
  }
  function choose(index){
    if(!game||!game.answer(index))return;const s=game.state(),q=s.question,last=s.review[s.review.length-1];
    [...options.querySelectorAll("button")].forEach((b,i)=>{b.setAttribute("aria-disabled","true");b.dataset.state=i===q.correct?"correct":i===index?"missed":"neutral";if(i===q.correct||i===index)b.textContent=q.options[i]+(i===q.correct?" — correct answer":" — your answer");});
    progress.value=s.index+1;score.textContent=s.score+" correct";showHint.hidden=true;feedback.textContent=(last.correct?"Correct! ":"Good try. ")+last.why;
    next.textContent=s.index+1===s.total?"See your review →":"Next situation →";next.hidden=false;next.focus({preventScroll:true});
  }
  function finish(){const s=game.state();session.hidden=true;result.hidden=false;resultScore.textContent=s.score+" of "+s.total+" correct on the first choice.";resultHints.textContent=s.mode==="guided"?s.hints+(s.hints===1?" hint used.":" hints used."):"Recall practice · no hints.";review.replaceChildren();for(const item of s.review){const li=document.createElement("li"),strong=document.createElement("strong"),p=document.createElement("p");strong.textContent=item.question;p.textContent=(item.correct?"Correct. ":"Your choice: "+item.choice+". Correct answer: "+item.correctAnswer+". ")+item.why;li.append(strong,p);review.append(li);}world.href="../worlds/#world-"+String(course.world).padStart(2,"0");resultTitle.focus({preventScroll:true});}
  showHint.addEventListener("click",()=>{if(game&&game.hint()){hint.hidden=false;showHint.hidden=true;hint.setAttribute("tabindex","-1");hint.focus({preventScroll:true});}});
  start.addEventListener("click",startCourse);
  next.addEventListener("click",()=>{if(game&&game.next()){if(game.state().done)finish();else renderQuestion();}});
  exit.addEventListener("click",showSetup);other.addEventListener("click",showSetup);replay.addEventListener("click",startCourse);
  root.hidden=false;
})();
