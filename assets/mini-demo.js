(()=>{"use strict";const root=document.querySelector('.pup-demo-stage');if(!root)return;const rounds=[["A log on the trail","Jump over the log.","jump","▰"],["Treats on the path","Pick up the treats.","collect","★"],["A bark challenge","Try the bark action.","bark","♪"],["A little gap","Jump across the gap.","jump","▱"],["More treats","Collect the trail reward.","collect","★"],["One last obstacle","Jump to finish the adventure.","jump","▰"]],buttons=[...root.querySelectorAll('[data-pup-action]')],get=n=>root.querySelector('[data-pup-'+n+']');const scenes=[['candy','Candy trail','log'],['beach','Beach trail','bone'],['snow','Snow trail','bark'],['rocket','Rocket trail','gap'],['grand','Parade trail','bone'],['candy','Candy trail','log']];const landscape=root.querySelector('.pup-demo-landscape'),character=landscape.querySelector('.pup-scene-character'),obstacle=landscape.querySelector('.pup-demo-obstacle');let index=0,score=0,hintShown=false,hintUses=0,misses=[];function react(action,correct){if(!character.animate||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const frames=correct?(action==='jump'?[{transform:'translateY(0)'},{transform:'translateY(-28px)'},{transform:'translateY(0)'}]:[{transform:'scale(1)'},{transform:'scale(1.09)'},{transform:'scale(1)'}]):[{transform:'translateX(0)'},{transform:'translateX(-4px)'},{transform:'translateX(0)'}];character.getAnimations?.().forEach(a=>a.cancel());character.animate(frames,{duration:320,easing:'ease-out'});}const result=root.querySelector('[data-demo-result]');const recap=document.createElement('p'),review=document.createElement('p');result.querySelector('h4').after(recap,review);function render(message){const done=index===rounds.length,round=rounds[Math.min(index,rounds.length-1)];get('round').textContent=done?'Trail complete':'Stop '+(index+1)+' / '+rounds.length;get('score').textContent=score+' / '+rounds.length+' stars';get('progress').value=index;get('cue').textContent=done?'You made it!':round[0];get('hint').textContent=done?'Replay to try for every star.':get('challenge').checked&&!hintShown?'Choose the action that fits this stop.':round[1];get('show-hint').hidden=done||!get('challenge').checked||hintShown;result.hidden=!done;get('challenge').disabled=index>0;if(done){recap.textContent=score+' / '+rounds.length+' stars · '+(get('challenge').checked?'Challenge mode · '+hintUses+(hintUses===1?' hint used':' hints used'):'Guided mode');review.textContent=misses.length?'Try these stops again: '+misses.join(' · ')+'.':get('challenge').checked&&hintUses===0?'Perfect trail without hints!':'Every stop solved! Try challenge mode without hints.';}const scene=scenes[Math.min(index,scenes.length-1)];landscape.dataset.scene=done?'grand':scene[0];get('scene').textContent=done?'Trail complete':scene[1];obstacle.dataset.kind=done?'reward':scene[2];obstacle.textContent=done?'★':round[3];get('status').textContent=message;buttons.forEach(b=>b.disabled=done);if(done)get('reset').focus();}
buttons.forEach(button=>button.addEventListener('click',()=>{if(index>=rounds.length)return;const correct=button.dataset.pupAction===rounds[index][2];react(button.dataset.pupAction,correct);if(correct)score++;else misses.push(rounds[index][0]+': '+rounds[index][2]);index++;if(index===rounds.length)personalRecords.record(get('challenge').checked?'challenge':'guided',score,hintUses);hintShown=false;render((correct?'Great choice! A star earned.':'Nice try! No star for that stop.')+(index===rounds.length?' You finished the trail.':''));}));get('reset').addEventListener('click',()=>{index=0;score=0;hintShown=false;hintUses=0;misses=[];render('Choose your first action.');buttons[0].focus();});get('challenge').addEventListener('change',()=>{hintShown=false;render(get('status').textContent);});get('show-hint').addEventListener('click',()=>{if(index>=rounds.length||hintShown||!get('challenge').checked)return;hintUses++;hintShown=true;render('Hint shown. Choose an action.');buttons[0].focus();});

/* Personal demo records. Fixed, anonymous numeric summaries only. */
function makeDemoRecords(mount){
 const rules={"guided":{"label":"Guided trail","single":"trail","plural":"trails","min":0,"max":6,"direction":"max","metric":"/6 stars","detail":"","detailMax":0},"challenge":{"label":"Challenge trail","single":"trail","plural":"trails","min":0,"max":6,"direction":"max","metric":"/6 stars","detail":" hints","detailMax":6}};
 const storageKey="puppup.web-demo.records.v1";
 const persistent=true;
 let records=Object.create(null), saving=false;
 const panel=document.createElement('section'), heading=document.createElement('h3'), note=document.createElement('p'), summary=document.createElement('p'), feedback=document.createElement('p'), clear=document.createElement('button');
 panel.className='demo-personal-records';panel.style.marginTop='1.25rem';panel.style.padding='1rem';panel.style.border='1px solid currentColor';panel.style.borderRadius='12px';
 heading.textContent='Your browser milestones';heading.style.marginTop='0';
 note.textContent=persistent?'Records stay in this page unless you choose to save them in this browser. No account, uploads or native rewards.':'Records are only kept in this open page. No browser storage or native rewards.';
 summary.setAttribute('aria-live','polite');feedback.setAttribute('role','status');
 clear.type='button';clear.textContent=persistent?'Clear records and turn off saving':'Clear page records';
 const save=document.createElement('button');save.type='button';save.textContent='Save records on this device';
 panel.append(heading,note,summary);
 if(persistent)panel.append(save);
 panel.append(clear,feedback);mount.append(panel);
 const bounded=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
 function clean(value){
  const next=Object.create(null);
  if(!value||typeof value!=='object'||Array.isArray(value))return next;
  for(const name of Object.keys(rules)){
   const v=value[name], rule=rules[name];
   if(Array.isArray(v)&&v.length===3&&bounded(v[0],1,1000000)&&bounded(v[1],rule.min,rule.max)&&bounded(v[2],0,rule.detailMax))next[name]=v.slice();
  }
  return next;
 }
 function load(){
  try{
   const raw=window.localStorage.getItem(storageKey);
   if(!raw)return null;
   const data=JSON.parse(raw);
   return data?.version===1&&data.optIn===true?clean(data.records):null;
  }catch{return null;}
 }
 function write(){
  try{window.localStorage.setItem(storageKey,JSON.stringify({version:1,optIn:true,records}));return true;}catch{return false;}
 }
 function render(){
  const entries=Object.keys(rules).filter(name=>records[name]);
  summary.replaceChildren();
  if(!entries.length){summary.textContent='Complete a challenge to see your progress here.';}
  else{
   for(const name of entries){
    const rule=rules[name], [count,best,detail]=records[name], line=document.createElement('span');
    line.style.display='block';
    let text=rule.label+': '+count+' '+(count===1?rule.single:rule.plural);
    if(rule.metric)text+=' · best '+best+rule.metric+(rule.detail?' ('+detail+rule.detail+')':'');
    if(count>=10)text+=' · 10-completion milestone';else if(count>=3)text+=' · 3-completion milestone';
    line.textContent=text;summary.append(line);
   }
  }
  save.hidden=saving;clear.disabled=!entries.length&&!saving&&!persistent;
  note.textContent=persistent?(saving?'Saving enabled: these anonymous records are stored in this browser until you clear them.':'Records stay in this page unless you choose to save them in this browser. No account, uploads or native rewards.'):'Records are only kept in this open page. No browser storage or native rewards.';
 }
 function record(name,best=0,detail=0){
  if(!Object.hasOwn(rules,name))return;
  const rule=rules[name];
  if(!bounded(best,rule.min,rule.max)||!bounded(detail,0,rule.detailMax))return;
  if(saving&&load()===null){saving=false;feedback.textContent='Saved records are no longer available. Continuing in this page only.';}
  const old=records[name], improved=!old||(rule.direction==='min'?best<old[1]:best>old[1])||(best===old[1]&&detail<old[2]);
  records[name]=[Math.min(1000000,(old?.[0]||0)+1),improved?best:old[1],improved?detail:old[2]];
  if(saving&&!write()){saving=false;feedback.textContent='Could not save this result. It remains in this page; a previous saved copy may still exist.';}
  else if(improved&&rule.metric)feedback.textContent=old?'New personal best for '+rule.label+'!':'First personal best for '+rule.label+'!';
  else feedback.textContent='';
  render();
 }
 if(persistent){
  const loaded=load();if(loaded!==null){records=loaded;saving=true;}
  save.addEventListener('click',()=>{saving=write();feedback.textContent=saving?'Saving enabled on this device.':'Browser storage is unavailable. Records stay in this page.';render();});
  window.addEventListener('storage',event=>{
   if(event.key!==storageKey&&event.key!==null)return;
   if(!saving)return;
   const loaded=load();
   if(loaded===null){saving=false;records=Object.create(null);feedback.textContent='Saved records were cleared in another tab.';}
   else records=loaded;
   render();
  });
 }
 clear.addEventListener('click',()=>{
  let removed=true;
  if(persistent){try{window.localStorage.removeItem(storageKey);}catch{removed=false;}}
  saving=false;records=Object.create(null);feedback.textContent=removed?'Records cleared.':'Page records cleared; browser storage could not be cleared. Use your browser site-data settings.';render();
 });
 render();return {record};
}

const personalRecords=makeDemoRecords(root);
/* Explicit, local challenge sharing. Never publish automatically. */
{
 const button=document.createElement('button'), feedback=document.createElement('p'), fallback=document.createElement('textarea');
 button.type='button';button.textContent="Share trail challenge";button.className="demo-hint";
 feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');
 fallback.readOnly=true;fallback.rows=4;fallback.hidden=true;fallback.setAttribute('aria-label',"Trail challenge text");
 fallback.style.width='100%';fallback.style.boxSizing='border-box';
 result.append(button,feedback,fallback);
 let busy=false;
 button.addEventListener('click',async()=>{
   if(busy)return;busy=true;fallback.hidden=true;feedback.textContent='';
   try{
     let text=(()=>'Pup Pup Go browser trail: '+score+'/'+rounds.length+' stars ('+(get('challenge').checked?'challenge mode, '+hintUses+' hints':'guided mode')+'). Can you earn every star?')();
     const url=new URL(window.location.href);url.search='';url.hash="#mini-demo";text+='\n'+url.href;
     if(typeof navigator.share==='function'){try{await navigator.share({text});feedback.textContent='Share completed.';return;}catch(error){if(error?.name==='AbortError'){feedback.textContent='Share canceled.';return;}}}
     try{if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');await navigator.clipboard.writeText(text);feedback.textContent='Copied. You can paste it into a message.';}
     catch{fallback.value=text;fallback.hidden=false;fallback.focus();fallback.select();feedback.textContent='Copy the selected text manually.';}
   }catch{feedback.textContent='Sharing is unavailable. Please try again.';}
   finally{busy=false;}
 });
}
render('Choose your first action.');})();
/* Enhance existing image links only when native modal dialogs are available. */
(() => {
  'use strict';
  const dialog=document.getElementById('shot-viewer'), links=[...document.querySelectorAll(".passport-gallery a")];
  if(!dialog||typeof dialog.showModal!=='function'||!links.length)return;
  const image=dialog.querySelector('[data-shot-image]'),caption=dialog.querySelector('[data-shot-caption]'),count=dialog.querySelector('[data-shot-count]'),previous=dialog.querySelector('[data-shot-prev]'),next=dialog.querySelector('[data-shot-next]'),close=dialog.querySelector('[data-shot-close]'),original=dialog.querySelector('[data-shot-original]');
  let index=0, opener=null;
  function show(i){index=Math.max(0,Math.min(links.length-1,i));const link=links[index],thumb=link.querySelector('img');image.src=link.href;image.alt=thumb?.alt||link.getAttribute('aria-label')||'App screenshot';caption.textContent=thumb?.alt||link.getAttribute('aria-label')||'App screenshot';count.textContent=(index+1)+' / '+links.length;original.href=link.href;previous.disabled=index===0;next.disabled=index===links.length-1;}
  links.forEach((link,i)=>link.addEventListener('click',e=>{if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;e.preventDefault();opener=link;show(i);if(!dialog.open)dialog.showModal();close.focus();}));
  previous.addEventListener('click',()=>show(index-1));next.addEventListener('click',()=>show(index+1));close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();show(index-1);}else if(e.key==='ArrowRight'){e.preventDefault();show(index+1);}});
  dialog.addEventListener('close',()=>{image.removeAttribute('src');opener?.focus();opener=null;});
})();
