(()=>{"use strict";const root=document.querySelector('.pup-demo-stage');if(!root)return;const rounds=[["A log on the trail","Jump over the log.","jump","▰"],["Treats on the path","Pick up the treats.","collect","★"],["A bark challenge","Try the bark action.","bark","♪"],["A little gap","Jump across the gap.","jump","▱"],["More treats","Collect the trail reward.","collect","★"],["One last obstacle","Jump to finish the adventure.","jump","▰"]],buttons=[...root.querySelectorAll('[data-pup-action]')],get=n=>root.querySelector('[data-pup-'+n+']');const scenes=[['candy','Candy trail','log'],['beach','Beach trail','bone'],['snow','Snow trail','bark'],['rocket','Rocket trail','gap'],['grand','Parade trail','bone'],['candy','Candy trail','log']];const landscape=root.querySelector('.pup-demo-landscape'),character=landscape.querySelector('.pup-scene-character'),obstacle=landscape.querySelector('.pup-demo-obstacle');let index=0,score=0,hintShown=false,hintUses=0,misses=[];function react(action,correct){if(!character.animate||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const frames=correct?(action==='jump'?[{transform:'translateY(0)'},{transform:'translateY(-28px)'},{transform:'translateY(0)'}]:[{transform:'scale(1)'},{transform:'scale(1.09)'},{transform:'scale(1)'}]):[{transform:'translateX(0)'},{transform:'translateX(-4px)'},{transform:'translateX(0)'}];character.getAnimations?.().forEach(a=>a.cancel());character.animate(frames,{duration:320,easing:'ease-out'});}const result=root.querySelector('[data-demo-result]');const recap=document.createElement('p'),review=document.createElement('p');result.querySelector('h4').after(recap,review);function render(message){const done=index===rounds.length,round=rounds[Math.min(index,rounds.length-1)];get('round').textContent=done?'Trail complete':'Stop '+(index+1)+' / '+rounds.length;get('score').textContent=score+' / '+rounds.length+' stars';get('progress').value=index;get('cue').textContent=done?'You made it!':round[0];get('hint').textContent=done?'Replay to try for every star.':get('challenge').checked&&!hintShown?'Choose the action that fits this stop.':round[1];get('show-hint').hidden=done||!get('challenge').checked||hintShown;result.hidden=!done;get('challenge').disabled=index>0;if(done){recap.textContent=score+' / '+rounds.length+' stars · '+(get('challenge').checked?'Challenge mode · '+hintUses+(hintUses===1?' hint used':' hints used'):'Guided mode');review.textContent=misses.length?'Try these stops again: '+misses.join(' · ')+'.':get('challenge').checked&&hintUses===0?'Perfect trail without hints!':'Every stop solved! Try challenge mode without hints.';}const scene=scenes[Math.min(index,scenes.length-1)];landscape.dataset.scene=done?'grand':scene[0];get('scene').textContent=done?'Trail complete':scene[1];obstacle.dataset.kind=done?'reward':scene[2];obstacle.textContent=done?'★':round[3];get('status').textContent=message;buttons.forEach(b=>b.disabled=done);}
buttons.forEach(button=>button.addEventListener('click',()=>{if(index>=rounds.length)return;const correct=button.dataset.pupAction===rounds[index][2];react(button.dataset.pupAction,correct);if(correct)score++;else misses.push(rounds[index][0]+': '+rounds[index][2]);index++;if(index===rounds.length)personalRecords.record(get('challenge').checked?'challenge':'guided',score,hintUses);hintShown=false;render((correct?'Great choice! A star earned.':'Nice try! No star for that stop.')+(index===rounds.length?' You finished the trail.':''));if(index===rounds.length)resultHeading.focus();}));get('reset').addEventListener('click',()=>{index=0;score=0;hintShown=false;hintUses=0;misses=[];render('Choose your first action.');buttons[0].focus();});get('challenge').addEventListener('change',()=>{hintShown=false;render(get('status').textContent);});get('show-hint').addEventListener('click',()=>{if(index>=rounds.length||hintShown||!get('challenge').checked)return;hintUses++;hintShown=true;render('Hint shown. Choose an action.');buttons[0].focus();});

/* Keep the result and retry action in a natural keyboard reading order. */
const resultHeading=result.querySelector('h4');
resultHeading.tabIndex=-1;
const replayButton=document.createElement('button');replayButton.type='button';replayButton.className='demo-replay-button';replayButton.textContent='Play again';
replayButton.addEventListener('click',()=>get('reset').click());
result.append(replayButton);

/* Personal demo records. Fixed, anonymous numeric summaries only. */
function makeDemoRecords(mount){
 const rules={"guided":{"label":"Guided trail","single":"trail","plural":"trails","min":0,"max":6,"direction":"max","metric":"/6 stars","detail":"","detailMax":0},"challenge":{"label":"Challenge trail","single":"trail","plural":"trails","min":0,"max":6,"direction":"max","metric":"/6 stars","detail":" hints","detailMax":6}};
 const storageKey="puppup.web-demo.records.v1";
 const persistent=true;
 let records=Object.create(null), saving=false;
 const panel=document.createElement('section'), heading=document.createElement('h3'), note=document.createElement('p'), summary=document.createElement('div'), feedback=document.createElement('p'), clear=document.createElement('button');
 panel.className='demo-personal-records';summary.className='demo-record-grid';
 heading.textContent="Adventure stamps";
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
  const milestones=["First trail","Happy explorer","Trail regular"];
  for(const name of Object.keys(rules)){
   const rule=rules[name], record=records[name], count=record?.[0]||0;
   const card=document.createElement('div'), title=document.createElement('strong'), detail=document.createElement('span'), track=document.createElement('div');
   card.className='demo-record-card';title.className='demo-record-title';title.textContent=rule.label;detail.className='demo-record-detail';
   let text=count?count+' '+(count===1?rule.single:rule.plural):'Not completed yet';
   if(record&&rule.metric){const best=record[1], extra=record[2];text+=' · best '+best+rule.metric+(rule.detail?' ('+extra+rule.detail+')':'');}
   detail.textContent=text;track.className='demo-milestone-track';
   [1,3,10].forEach((target,i)=>{
    const stamp=document.createElement('span');stamp.className='demo-milestone';stamp.dataset.earned=String(count>=target);
    stamp.textContent=(count>=target?'✓ ':'○ ')+milestones[i]+' · '+Math.min(count,target)+'/'+target;
    stamp.setAttribute('aria-label',milestones[i]+': '+(count>=target?'earned':count+' of '+target+' completions'));
    track.append(stamp);
   });
   card.append(title,detail,track);summary.append(card);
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

/* Optional guided-play knowledge check: independent of the actual demo. */
function makePlayGuide(mount){
 const lessons=[["A log blocks the puppy's path.","Choose the action that gets the pup past the obstacle.",["Bark","Jump","Collect"],1,"Jump is the right action for logs and gaps in this turn-based demo."],["Treats appear on the trail.","Which action picks up the reward?",["Collect","Jump","Bark"],0,"Collect is the treat action. Correct choices earn stars."],["You want to play without the automatic hints.","Choose a mode before starting the trail.",["Tap the scenery","Collect again","Enable challenge mode"],2,"Challenge mode hides the answer hints until you ask. Finish or restart before changing modes."]];
 const guide=document.createElement('details'), title=document.createElement('summary'), body=document.createElement('div'), label=document.createElement('p'), question=document.createElement('h3'), context=document.createElement('p'), choices=document.createElement('div'), feedback=document.createElement('p'), next=document.createElement('button'), restart=document.createElement('button');
 guide.className='demo-play-guide';title.textContent="Puppy trail school · 3 quick lessons";body.className='demo-guide-body';label.className='demo-guide-label';question.tabIndex=-1;choices.className='demo-guide-choices';feedback.className='demo-guide-feedback';feedback.setAttribute('role','status');next.type=restart.type='button';restart.textContent='Restart lessons';
 guide.append(title,body);body.append(label,question,context,choices,feedback,next,restart);mount.prepend(guide);
 let index=0,answered=false;
 function render(){
  answered=false;feedback.textContent='';choices.replaceChildren();restart.hidden=index===0;next.hidden=true;
  if(index===lessons.length){label.textContent='3 / 3 complete';question.textContent='Ready to play';context.textContent='Try the browser demo below. These lessons do not change your current game or records.';restart.hidden=false;return;}
  const [prompt,description,options,correct,explanation]=lessons[index];
  label.textContent='Lesson '+(index+1)+' of '+lessons.length;question.textContent=prompt;context.textContent=description;
  options.forEach((option,i)=>{
   const button=document.createElement('button');button.type='button';button.textContent=option;
   button.addEventListener('click',()=>{
    if(answered||button.disabled)return;
    if(i!==correct){feedback.textContent='Not quite. '+description+' Try another choice.';return;}
    answered=true;choices.querySelectorAll('button').forEach(b=>{b.disabled=true;});
    button.dataset.correct='true';feedback.textContent='Correct! '+explanation;next.hidden=false;next.textContent=index===lessons.length-1?'Finish lessons':'Next lesson';next.focus();
   });choices.append(button);
  });
 }
 next.addEventListener('click',()=>{if(!answered||index>=lessons.length)return;index++;render();question.focus();});
 restart.addEventListener('click',()=>{index=0;render();question.focus();});
 render();
}
makePlayGuide(root);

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
/* Accessible screenshot viewer; original links remain the fallback. */
(() => {
  'use strict';
  const dialog=document.getElementById("shot-viewer"),links=[...document.querySelectorAll(".passport-gallery figure > a, .native-store-grid figure > a")],defaultDescription="App screenshot";
  if(!dialog||typeof dialog.showModal!=='function'||!links.length)return;
  const get=n=>dialog.querySelector('[data-shot-'+n+']');
  const image=get('image'),caption=get('caption'),count=get('count'),previous=get('prev'),next=get('next'),close=get('close'),original=get('original');
  if(![image,caption,count,previous,next,close,original].every(Boolean))return;
  const frames=[],byHref=new Map();
  for(const link of links){
    if(!byHref.has(link.href)){byHref.set(link.href,frames.length);frames.push(link);}
  }
  let index=-1,opener=null,description='';
  const stage=image.parentElement;
  if(!stage)return;
  const toolbar=document.createElement('div'), label=document.createElement('label'), picker=document.createElement('select'), zoom=document.createElement('button'), help=document.createElement('p');
  toolbar.className='shot-detail-tools';
  label.textContent='Choose screenshot';picker.setAttribute('aria-label','Choose screenshot');
  zoom.type='button';zoom.className='shot-zoom-button';zoom.textContent='Enlarge details';zoom.setAttribute('aria-pressed','false');zoom.setAttribute('aria-disabled','true');
  help.id=dialog.id+'-detail-help';help.className='shot-detail-help';help.hidden=true;
  help.textContent='Scroll the enlarged image to read its details. Keyboard: Tab to the image area and use the arrow keys to scroll.';
  zoom.setAttribute('aria-describedby',help.id);
  for(const [i,link] of frames.entries()){
    const option=document.createElement('option');
    option.value=String(i);
    option.textContent=(i+1)+'. '+(link.querySelector('img')?.alt||link.getAttribute('aria-label')||defaultDescription);
    picker.append(option);
  }
  label.append(picker);toolbar.append(label,zoom,help);stage.before(toolbar);
  let enlarged=false;
  function setEnlarged(value){
    enlarged=!!value;
    stage.dataset.shotEnlarged=String(enlarged);
    zoom.setAttribute('aria-pressed',String(enlarged));
    zoom.textContent=enlarged?'Fit screenshot':'Enlarge details';
    help.hidden=!enlarged;
    if(enlarged){
      stage.setAttribute('tabindex','0');stage.setAttribute('role','region');
      stage.setAttribute('aria-label','Enlarged screenshot');stage.setAttribute('aria-describedby',help.id);
    }else{
      stage.removeAttribute('tabindex');stage.removeAttribute('role');
      stage.removeAttribute('aria-label');stage.removeAttribute('aria-describedby');
    }
    stage.scrollLeft=0;stage.scrollTop=0;
  }
  function refreshZoom(){
    zoom.setAttribute('aria-disabled',String(!(dialog.open&&index>=0&&image.complete&&image.naturalWidth>0)));
  }
  picker.addEventListener('change',()=>{
    const chosen=Number(picker.value);
    if(dialog.open&&Number.isInteger(chosen)&&chosen>=0&&chosen<frames.length)show(chosen);
  });
  zoom.addEventListener('click',()=>{
    if(zoom.getAttribute('aria-disabled')==='true'||!dialog.open)return;
    setEnlarged(!enlarged);
  });

  previous.disabled=next.disabled=false;
  count.setAttribute('aria-atomic','true');
  caption.setAttribute('aria-live','polite');
  image.loading='eager';
  image.removeAttribute('src');
  image.removeAttribute('width');
  image.removeAttribute('height');
  function show(i){
    const target=Math.max(0,Math.min(frames.length-1,i));
    if(index===target)return;
    index=target;
    setEnlarged(false);picker.value=String(index);zoom.setAttribute('aria-disabled','true');
    const link=frames[index],thumb=link.querySelector('img');
    description=(link.closest(".native-store-grid")?"Storefront artwork · ":"Gameplay capture · ")+(thumb?.alt||link.getAttribute('aria-label')||defaultDescription);
    image.alt=description;
    caption.textContent=description;
    count.textContent=(index+1)+' / '+frames.length;
    previous.setAttribute('aria-disabled',String(index===0));
    next.setAttribute('aria-disabled',String(index===frames.length-1));
    original.href=link.href;
    image.src=link.href;refreshZoom();
  }
  image.addEventListener('error',()=>{
    if(dialog.open&&index>=0&&image.complete&&image.naturalWidth===0){
      setEnlarged(false);refreshZoom();
      caption.textContent=description+' — Preview unavailable. Try the original image link.';
    }
  });
  image.addEventListener('load',()=>{
    if(dialog.open&&index>=0&&image.naturalWidth>0){caption.textContent=description;refreshZoom();}
  });
  for(const link of links){
    link.addEventListener('click',event=>{
      if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return;
      if(link.hasAttribute('download'))return;
      try{if(!dialog.open)dialog.showModal();}catch{return;}
      event.preventDefault();
      opener=link;
      show(byHref.get(link.href));
      close.focus();
    });
  }
  previous.addEventListener('click',()=>{if(dialog.open&&index>0)show(index-1);});
  next.addEventListener('click',()=>{if(dialog.open&&index<frames.length-1)show(index+1);});
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('keydown',event=>{
    if(!dialog.open||event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
    if(event.target===picker||picker.contains(event.target)||(enlarged&&stage.contains(event.target)))return;
    const destinations={ArrowLeft:index-1,ArrowRight:index+1,Home:0,End:frames.length-1};
    if(!Object.hasOwn(destinations,event.key))return;
    event.preventDefault();
    show(destinations[event.key]);
  });
  dialog.addEventListener('close',()=>{
    if(dialog.open)return;
    setEnlarged(false);image.removeAttribute('src');
    index=-1;refreshZoom();
    const target=opener;opener=null;
    if(target?.isConnected)target.focus();
  });
})();


/* Accessible mobile disclosure; the original navigation stays available without JavaScript. */
(() => {
  'use strict';
  const header=document.querySelector(".site-header");
  const menu=document.getElementById('website-primary-links');
  const toggle=document.getElementById('website-menu-toggle');
  if(!header||!menu||!toggle)return;
  const media=window.matchMedia('(max-width: 1050px)');
  let open=false;
  const measure=()=>{
    const style=window.getComputedStyle(header);
    if(style.position!=='fixed'&&style.position!=='sticky')return;
    const top=Math.max(0,Number.parseFloat(style.top)||0);
    const offset=Math.ceil(header.getBoundingClientRect().height+top+12);
    document.documentElement.style.setProperty('--website-nav-offset',offset+'px');
    document.documentElement.classList.add('website-nav-measured');
  };
  function render(){
    const narrow=media.matches, expanded=narrow&&open;
    toggle.hidden=!narrow;
    menu.hidden=narrow&&!expanded;
    toggle.setAttribute('aria-expanded',String(expanded));
    toggle.textContent=expanded?'Close':'Menu';
    toggle.setAttribute('aria-label',expanded?'Close navigation':'Open navigation');
    header.classList.toggle('website-menu-open',expanded);
    measure();
  }
  function close(restoreFocus=false){
    open=false;render();
    if(restoreFocus&&media.matches)toggle.focus({preventScroll:true});
  }
  function destination(anchor){
    try{
      const url=new URL(anchor.href,window.location.href), current=new URL(window.location.href);
      if(url.origin!==current.origin||url.pathname!==current.pathname||url.search!==current.search||!url.hash)return null;
      return document.getElementById(decodeURIComponent(url.hash.slice(1)));
    }catch{return null;}
  }
  toggle.addEventListener('click',()=>{if(media.matches){open=!open;render();}});
  menu.addEventListener('click',event=>{
    if(!media.matches||!open||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    const anchor=event.target instanceof Element?event.target.closest('a[href]'):null;
    if(!anchor||!menu.contains(anchor))return;
    const target=destination(anchor);
    close(!target&&menu.contains(document.activeElement));
    if(target){
      if(!target.hasAttribute('tabindex'))target.setAttribute('tabindex','-1');
      target.focus({preventScroll:true});
    }
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&open&&header.contains(document.activeElement)){event.preventDefault();close(true);}
  });
  document.addEventListener('click',event=>{
    if(open&&event.target instanceof Node&&!header.contains(event.target))close(menu.contains(document.activeElement));
  });
  const changed=()=>{
    const focused=document.activeElement, inMenu=menu.contains(focused), onToggle=focused===toggle;
    close(media.matches&&inMenu);
    if(!media.matches&&onToggle)menu.querySelector('a[href]')?.focus({preventScroll:true});
  };
  if(media.addEventListener)media.addEventListener('change',changed);
  else media.addListener(changed);
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(measure).observe(header);
  window.addEventListener('resize',measure,{passive:true});
  header.classList.add('website-menu-ready');
  render();
})();
