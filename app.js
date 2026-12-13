'use strict';
const app=document.querySelector('#app');
const model={course:'9',stage:0,mode:'lobby',round:0,hits:new Set(),sweeps:0,done:false,retry:false};
const progressKey=n=>'reading-island:lesson-'+n+'-adventure';
function readStage(n){try{return Math.max(0,Math.min(4,Math.trunc(Number(localStorage.getItem(progressKey(n)))||0)));}catch{return 0;}}
let rabbitFrom='story',rabbitMood='',rabbitTimer,rabbitGrew=false;
function loadPet(){
 try{return petState(JSON.parse(localStorage.getItem(PET_KEY)),Date.now());}
 catch{return petState(null,Date.now());}
}
let rabbitData=loadPet(),petStorageOk=true;
function persistPet(){
 try{localStorage.setItem(PET_KEY,JSON.stringify(rabbitData));petStorageOk=true;}
 catch{petStorageOk=false;}
}
function applyPet(action){
 try{const raw=localStorage.getItem(PET_KEY);if(raw)rabbitData=petState(JSON.parse(raw),Date.now());}catch{}
 const next=petTransition(rabbitData,action,Date.now());
 rabbitData=next.data;
 if(next.changed)persistPet();
 return next.changed;
}
function earnSticker(index,n=model.course){return applyPet({type:'earn',id:'l'+n+'-s'+index});}
for(let i=0;i<readStage('9');i++)earnSticker(i,'9');
function openRabbit(){
 rabbitFrom=model.mode;model.mode='rabbit';rabbitMood='';
 // Persist initial care time without waking an existing rabbit.
 try{if(!localStorage.getItem(PET_KEY))persistPet();}catch{petStorageOk=false;}
 move();
}
function reactRabbit(type){
 const oldGrowth=petGrowth(rabbitData);
 const changed=applyPet({type});
 rabbitGrew=petGrowth(rabbitData)>oldGrowth;
 if(!changed)return;
 rabbitMood=type==='feed'?'fed':'smile';
 clearTimeout(rabbitTimer);
 render();
 rabbitTimer=setTimeout(()=>{rabbitMood='';if(model.mode==='rabbit')render();},2400);
}
function renderRabbit(){
 const sleepy=petSleepy(rabbitData,Date.now());
 const phase=rabbitMood||(sleepy?'sleep':'awake');
 const count=petBalance(rabbitData),growth=petGrowth(rabbitData);
 const state=rabbitMood==='fed'?'兔子吃得好開心！':rabbitMood==='smile'?'兔子笑了！':sleepy?'兔子在打盹，摸摸牠吧。':'摸一下，兔子會笑喔！';
 const stickers=rabbitData.earned.map(id=>'<span class="carrotSticker'+(rabbitData.fed.includes(id)?' spent':'')+'" aria-hidden="true">🥕</span>').join('');
 app.innerHTML='<div class="layout v2 rabbitLayout">'+renderHud()+'<section class="rabbitHouse"><div class="rabbitStage phase-'+phase+'"><div class="grassGlow" aria-hidden="true"></div><span class="nightLight" aria-hidden="true">✦</span><button type="button" class="rabbitTouch size'+growth+'" aria-label="摸摸兔子" data-act="pet"><span class="rabbitSheet" aria-hidden="true"></span></button><div class="rabbitEffect" aria-hidden="true">'+(phase==='sleep'?'z z z':phase==='fed'?'🥕 ✦':phase==='smile'?'♥ ♥':'')+'</div></div><div class="rabbitDesk"><h1>'+annotated('兔子小屋')+'</h1><p class="rabbitLine" aria-live="polite">'+annotated(state)+(rabbitMood==='fed'&&rabbitGrew?' '+annotated('牠又長大一點了！'):'')+'</p><div class="petNumbers"><span>'+annotated('收集到')+' <b>'+rabbitData.earned.length+'</b></span><span>'+annotated('還能餵')+' <b>'+count+'</b></span><span>'+annotated('已餵過')+' <b>'+rabbitData.fed.length+'</b></span></div><div class="stickerTray">'+stickers+'</div><div class="petButtons">'+ctl('餵一張紅蘿蔔貼紙','feed','primary',!count?'disabled':'')+ctl('摸摸兔子','pet','rabbitSecondary')+'</div>'+(!count?'<p class="rabbitHint">'+annotated('解開一個任務就能拿到一張！')+'</p>':'')+'<p class="rabbitHint">'+annotated(petStorageOk?'你的貼紙留在這台裝置。':'目前不能儲存貼紙。')+'</p></div></section></div>';
 const b=app.querySelector('.rabbitTouch');
 let origin=null,dist=0;
 b.addEventListener('pointerdown',e=>{origin=[e.clientX,e.clientY];dist=0;b.setPointerCapture?.(e.pointerId)});
 b.addEventListener('pointermove',e=>{if(origin)dist=Math.max(dist,Math.hypot(e.clientX-origin[0],e.clientY-origin[1]));});
 b.addEventListener('pointerup',e=>{if(origin&&dist>=18){e.preventDefault();origin=null;reactRabbit('pet');}else origin=null});
 b.addEventListener('pointercancel',()=>{origin=null});
}
window.addEventListener('storage',e=>{if(e.key===PET_KEY){rabbitData=loadPet();if(model.mode==='rabbit')render();}});
window.addEventListener('focus',()=>{if(model.mode==='rabbit'&&!rabbitMood){rabbitData=loadPet();render();}});


const stories=[
 {ask:'泥巴裡藏著什麼？',tip:'摸一摸泥巴，或點三下。',ok:'咦，是小蝌蚪的尾巴！',mid:'越來越清楚了！',stamp:'尾',icon:'🫧',actions:[['撥開泥巴','mud']]},
 {ask:'爺爺躲在哪裡？',tip:'雨好大，翻開不會被雨淋濕的地方。',ok:'呱！爺爺出現了！',stamp:'爺',icon:'🍃',actions:[['翻荷葉','leaf'],['看石頭','rock']]},
 {ask:'誰來幫忙清池塘？',tip:'請兩個朋友各做一件事。',ok:'通了！水開始流了！',mid:'完成一件了！',stamp:'收',icon:'🐚',actions:[['小蝸牛收葉子','snail'],['小青蛙搬石頭','frog']]},
 {ask:'池塘在發光？',tip:'點亮三隻螢火蟲，看看水面。',ok:'哇，池塘送你一朵光做的花！',mid:'又亮了一隻！',stamp:'漸',icon:'✨',actions:[['螢火蟲','one'],['螢火蟲','two'],['螢火蟲','three']]}
];
const gameQuestions=['小蝌蚪在搖什麼？','雨水快把岸邊怎麼了？','小蝸牛要怎麼處理樹葉？','池水是慢慢變清的，叫作什麼？'];
const COURSES={
 '9':{title:'小蝌蚪的池塘任務',label:'國字第九課',goal:'你把池塘救回來了！',lessons:LESSON,acts:stories,review:REVIEW,mini:MINI.map((m,i)=>({...m,ask:gameQuestions[i]}))},
 ...EXTRA_COURSES
};
for(const [n,scenes] of Object.entries(MAGIC_STORIES))COURSES[n].lessons=scenes;
const FACTS={
 '9':'蝌蚪用尾巴游泳，長大後尾巴會慢慢變短。',
 '10':'輕輕踢和用力踢，看看足球各會滾多遠。',
 '11':'母雞孵蛋時，會用身體讓蛋保持溫暖。'
};
const course=()=>COURSES[model.course];
const icons={mud:'🫧',leaf:'🍃',rock:'🪨',snail:'🐌',frog:'🐸',one:'✦',two:'✦',three:'✦'};
function ruby(char,z,highlight=false){
 if(!z)return '<span class="punct">'+char+'</span>';
 const tone=z.match(/[ˊˇˋ]$/)?.[0]||'';
 const neutral=z.startsWith('˙');
 const letters=[...z.replace(/[ˊˇˋ˙]/g,'')].map(a=>'<span>'+a+'</span>').join('');
 return '<span class="pair'+(highlight?' target':'')+'"><span>'+char+'</span><span class="bpmf" aria-hidden="true">'+(neutral?'<span class="neutral">˙</span>':'')+letters+(tone?'<span class="tone">'+tone+'</span>':'')+'</span></span>';
}
function annotated(label){
 const sounds=WORDS[label];if(!sounds)throw Error('Missing Zhuyin: '+label);
 let i=0;
 return '<span class="annotated" aria-label="'+label+'">'+[...label].map(c=>ruby(c,/\p{Script=Han}/u.test(c)?sounds[i++]:null)).join('')+'</span>';
}
function ctl(label,action,klass='',extra=''){return '<button type="button" class="'+klass+'" data-act="'+action+'" aria-label="'+label+'" '+extra+'>'+annotated(label)+'</button>'}
function art(i,inside='',state=''){return '<div class="art2 course'+model.course+' panel'+i+' '+state+'">'+inside+'</div>'}
function shortWord(w){const p=course().review.find(x=>x[0]===w);return ruby(w,p?.[1],true);}
function guide(s){
const fish='<svg class="guidefish" viewBox="0 0 80 70" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><circle cx="40" cy="35" r="31" fill="#cfebe0"/><path d="M26 36C18 34 15 26 11 29c-2 7-2 15 1 17 4 1 10-3 14-7" fill="#fffaf1" stroke="#427366" stroke-width="2"/><path d="M22 38c4-20 32-24 43-10s2 25-13 26c-14 1-24-7-30-16Z" fill="#fffaf1" stroke="#427366" stroke-width="2"/><path d="M38 25q7-8 14-8l2 7" fill="#fffaf1" stroke="#427366" stroke-width="2"/><circle cx="58" cy="34" r="2.5" fill="#25594e"/><circle cx="56" cy="42" r="3.2" fill="#f1af9a"/><path d="M61 40q3 1 5-2" fill="none" stroke="#427366" stroke-linecap="round" stroke-width="1.8"/><circle cx="69" cy="15" r="3" fill="none" stroke="#76a99d" stroke-width="1.3"/></svg>';
return '<div class="guide">'+fish+'<div class="bubble">'+annotated(s)+'</div></div>';
}
const TERMS=[
 {label:'小二上學期',ids:['9','10','11']},
 {label:'小二下學期',ids:[]}
];
Object.assign(WORDS,{
 '小二上學期':['ㄒㄧㄠˇ','ㄦˋ','ㄕㄤˋ','ㄒㄩㄝˊ','ㄑㄧˊ'],
 '小二下學期':['ㄒㄧㄠˇ','ㄦˋ','ㄒㄧㄚˋ','ㄒㄩㄝˊ','ㄑㄧˊ']
});
const availableTerms=()=>TERMS.filter(t=>t.ids.some(n=>Object.hasOwn(COURSES,n)));
const semesterFor=n=>TERMS.find(t=>t.ids.includes(n))?.label;
function courseSelector(){
 const groups=availableTerms().map(t=>'<optgroup label="'+t.label+'">'+t.ids.filter(n=>Object.hasOwn(COURSES,n)).map(n=>{
  const c=COURSES[n];return '<option value="'+n+'"'+(model.mode!=='lobby'&&model.course===n?' selected':'')+'>'+c.label+'｜'+c.title+'</option>';
 }).join('')+'</optgroup>').join('');
 return '<select id="course-list" class="course-select" aria-label="選一個故事"><option value=""'+(model.mode==='lobby'?' selected':'')+'>選一個故事</option>'+groups+'</select>';
}
function renderLobby(){
 const groups=availableTerms().map(t=>{
  const cards=t.ids.filter(n=>Object.hasOwn(COURSES,n)).map(n=>{
   const c=COURSES[n];return '<button type="button" class="lessonCard" data-act="course-'+n+'" aria-label="'+c.label+' '+c.title+'"><span class="courseCover c'+n+'" aria-hidden="true"></span><span class="courseCardText">'+annotated(c.label)+'<strong>'+annotated(c.title)+'</strong></span></button>';
  }).join('');
  return '<section class="semesterGroup"><h2 class="semesterHeading">'+annotated(t.label)+'</h2><div class="lessonCards">'+cards+'</div></section>';
 }).join('');
 app.innerHTML='<div class="layout v2 lobby">'+renderHud()+'<section class="lobbyLead"><div class="magicTag"><span aria-hidden="true">✦</span>'+annotated('魔法社事件簿')+'</div><h1>'+annotated('歡迎來到閱讀島')+'</h1><p>'+annotated('選一個故事')+'</p></section>'+groups+'</div>';
}
function chooseCourse(n){
 if(!Object.hasOwn(COURSES,n))return;
 model.course=n;model.stage=readStage(n);model.mode='story';model.round=0;resetQuest();move();
}
function renderHud(){
 if(model.mode==='radical')return '<div class="hud"><div class="bookname">'+annotated('小日光閱讀島')+'</div><div class="hud-actions">'+courseSelector()+ctl(rh.from==='game'?'池塘找字':'回到故事','radBack','subtle')+'</div></div>';

 if(model.mode==='lobby')return '<div class="hud"><div class="bookname">'+annotated('小日光閱讀島')+'</div><div class="hud-actions">'+courseSelector()+ctl('兔子小屋','rabbit','subtle')+'</div></div>';
 const findLabel=model.course==='9'?'池塘找字':'找一找';
 return '<div class="hud"><div class="bookname"><span aria-hidden="true">✦ </span>'+annotated(course().title)+'</div><div class="stepnum" aria-label="'+Math.min(model.stage+1,4)+' / 4">'+[0,1,2,3].map(i=>'<i class="'+(i<model.stage?'filled':i===model.stage?'current':'')+'"></i>').join('')+'</div><div class="hud-actions">'+(courseSelector()+(model.mode==='rabbit'?ctl(rabbitFrom==='lobby'?'回選課':rabbitFrom==='game'?findLabel:'回到故事','rabbitBack','subtle'):ctl('兔子小屋','rabbit','subtle')+ctl(model.mode==='story'?findLabel:'回到冒險','switch','subtle')+(model.course==='9'?'<div class="lessonPracticeNav">'+ctl('部首送回家','radStart','subtle')+ctl(examUI.sentence,'exSentence','subtle')+ctl(examUI.meaning,'exMeaning','subtle')+'</div>':'')))+'</div></div>';
}
function render(){
 document.querySelector('.brand').innerHTML='<span aria-hidden="true">☀</span> '+annotated('小日光閱讀島');
 const currentTerm=semesterFor(model.course);
 document.querySelector('.badge').innerHTML=model.mode==='lobby'?annotated('選一個故事'):(currentTerm?annotated(currentTerm)+' <span aria-hidden="true">·</span> ':'')+annotated(course().label);
 if(model.mode==='lobby'){renderLobby();return;}
 if(model.mode==='radical'){renderRadical();return;}
 if(model.mode==='exam'){renderExam();return;}
 if(model.mode==='rabbit'){renderRabbit();return;}
 if(model.mode==='game'){renderGame();return;}
 if(model.stage===4){finish(false);return;}
 const i=model.stage, d=course().lessons[i], q=course().acts[i];
 const passage=d.groups.map(parts=>'<span class="sentence">'+parts.map(([a,b])=>ruby(a,b,d.words.includes(a))).join('')+'</span>').join('');
 const buttons=q.actions.map(([name,id],idx)=>'<button type="button" class="hotspot spot'+id+'" data-act="'+id+'" aria-label="'+name+(i===3?' '+(idx+1):'')+'" '+((model.done||model.hits.has(id))?'disabled':'')+'><span aria-hidden="true">'+(model.course==='10'?({mud:'🔍',leaf:'💬',rock:'🪑',snail:'🔶',frog:'📦',one:'⚽',two:'⚽',three:'⚽'}[id]):model.course==='11'?({mud:'🚪',leaf:'🪹',rock:'🌿',snail:'🌱',frog:'🐾',one:'🏮',two:'🏮',three:'🏮'}[id]):icons[id])+'</span>'+(i===3&&(model.course==='9'||model.course==='11')?'':'<span class="hotLabel">'+annotated(name)+'</span>')+'</button>').join('');
 const effects='<div class="fx" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>';
 const prize=model.done?'<div class="reveal" aria-live="polite"><span class="prizeicon" aria-hidden="true">'+q.icon+'</span>'+shortWord(q.stamp)+'</div>':'';
 let line=model.done?q.ok:model.retry?(q.wrong??'爺爺不在這裡，再找找。'):model.sweeps||model.hits.size?q.mid:null;
 app.innerHTML='<div class="layout v2">'+renderHud()+'<div class="spread2">'+art(i,buttons+effects+prize,model.done?'cleared':model.sweeps?'clearing':'')+'<section class="page"><h1>'+annotated(d.label)+'</h1><div class="story">'+passage+'</div></section></div><section class="quest"><h2>'+annotated(q.ask)+'</h2>'+guide(q.tip)+(line?'<div class="response" aria-live="polite">'+annotated(line)+'</div>':'')+(model.done&&model.freshSticker?'<p class="earnedLine"><span aria-hidden="true">🥕 </span>'+annotated('得到一張紅蘿蔔貼紙！')+'</p>':'')+'<div class="questnav">'+(model.done?ctl(i===3?'打開字寶箱':'下一站','advance','primary'):'')+'</div></section></div>';
 if(i===0&&!model.done){
   const field=app.querySelector('.art2');
   let origin=null,last=0;
   field.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;origin=[e.clientX,e.clientY];last=0;field.setPointerCapture?.(e.pointerId);});
   field.addEventListener('pointermove',e=>{if(!origin)return;last=Math.max(last,Math.hypot(e.clientX-origin[0],e.clientY-origin[1]));});
   field.addEventListener('pointerup',()=>{if(origin&&last>=16)act('mud');origin=null});
 }
}
function renderGame(){
 if(model.round===course().mini.length){finish(true);return;}
 const m=course().mini[model.round];const buttons=m.a.map((c,i)=>'<button class="guess'+(model.done&&i===m.ok?' yes':'')+'" data-act="guess'+i+'" type="button" '+(model.done?'disabled':'')+'>'+c+'</button>').join('');
 const response=model.done?annotated('找到了！')+shortWord(m.a[m.ok]):model.retry?annotated('再試一次！'):'';
 app.innerHTML='<div class="layout v2">'+renderHud()+'<div class="spread2">'+art(m.art)+'</div><section class="quest"><h1>'+annotated(model.course==='9'?'池塘找字':'找一找')+' <span class="round">'+(model.round+1)+'/4</span></h1><h2>'+annotated(m.ask)+'</h2><p>'+annotated('猜猜是哪一個字？')+' <span class="spokenCue">'+m.cue+'</span></p><div class="answers">'+buttons+'</div><div class="response" aria-live="polite">'+response+'</div><div class="questnav">'+(model.done?ctl(model.round===3?'完成找字':'下一個字','gameNext','primary'):'')+'</div></section></div>';
}
function finish(game){
 app.innerHTML='<div class="layout v2">'+renderHud()+'<section class="finish"><div class="treasure" aria-hidden="true">'+(game?'✦':'☀')+'</div><h1>'+annotated(game?'你找到四個字了！':course().goal)+'</h1>'+(game?'':'<h2>'+annotated('字寶箱')+'</h2>')+'<div class="wordrow">'+(game?course().mini.map(x=>shortWord(x.a[x.ok])).join(''):course().review.map(x=>ruby(...x,true)).join(''))+'</div>'+(!game?'<aside class="islandFact"><h2>'+annotated('探險小百科')+'</h2><p>'+annotated(FACTS[model.course])+'</p></aside>':'')+ctl('再玩一次','restart','primary')+'</section></div>';
}
function resetQuest(){model.hits.clear();model.sweeps=0;model.done=false;model.retry=false}
function save(){try{localStorage.setItem(progressKey(model.course),String(model.stage))}catch{}}
function move(){render();window.scrollTo(0,0);app.focus({preventScroll:true})}
function act(a){
 if(a.startsWith('course-')){chooseCourse(a.slice(7));return;}
 if(model.mode==='radical'){actRadical(a);return;}
 if(model.mode==='exam'){nextExamAction(a);return;}
 if(model.course==='9'&&(model.mode==='story'||model.mode==='game')){
  if(a==='radStart'){actRadical(a);return;}
  if(a==='exSentence'||a==='exMeaning'){beginExam(a==='exSentence'?'sentence':'meaning',model.mode);return;}
 }

 if(a==='rabbit'){openRabbit();return;}
 if(a==='rabbitBack'){model.mode=rabbitFrom;move();return;}
 if(model.mode==='rabbit'){if(a==='feed'||a==='pet')reactRabbit(a);return;}
 if(a==='switch'){model.mode=model.mode==='story'?'game':'story';model.round=0;resetQuest();move();return;}
 if(a==='restart'){if(model.mode==='story'){model.stage=0;save()}model.round=0;resetQuest();move();return;}
 if(a==='advance'&&model.done){model.stage++;resetQuest();save();move();return;}
 if(a==='gameNext'&&model.done){model.round++;resetQuest();move();return;}
 if(model.mode==='game'){
  if(!a.startsWith('guess')||model.done)return;
  model.done=Number(a.slice(5))===course().mini[model.round].ok;model.retry=!model.done;render();return;
 }
 if(model.done)return;
 if(a==='mud'){model.sweeps++;model.done=model.sweeps>=3;}
 else if(a==='rock'){model.retry=true;}
 else if(a==='leaf'){model.done=true;model.retry=false;}
 else if(['snail','frog','one','two','three'].includes(a)){model.hits.add(a);model.done=model.hits.size===(model.stage===2?2:3);}
 if(model.done)model.freshSticker=earnSticker(model.stage);
 render();
}
app.addEventListener('change',e=>{if(e.target.id==='course-list'){const n=e.target.value;if(n)chooseCourse(n);else{model.mode='lobby';move();}}});
app.addEventListener('click',e=>{const b=e.target.closest('button[data-act]');if(b&&!b.disabled)act(b.dataset.act)});
render();
