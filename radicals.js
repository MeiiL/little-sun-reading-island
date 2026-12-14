'use strict';
Object.assign(WORDS,Object.fromEntries([
 ['部首送回家','ㄅㄨˋ ㄕㄡˇ ㄙㄨㄥˋ ㄏㄨㄟˊ ㄐㄧㄚ'],
 ['方部','ㄈㄤ ㄅㄨˋ'],['水部','ㄕㄨㄟˇ ㄅㄨˋ'],['虫部','ㄏㄨㄟˇ ㄅㄨˋ'],['貝部','ㄅㄟˋ ㄅㄨˋ'],['手部','ㄕㄡˇ ㄅㄨˋ'],
 ['找一找，把同部首的字送回家。','ㄓㄠˇ ㄧˋ ㄓㄠˇ ㄅㄚˇ ㄊㄨㄥˊ ㄅㄨˋ ㄕㄡˇ ˙ㄉㄜ ㄗˋ ㄙㄨㄥˋ ㄏㄨㄟˊ ㄐㄧㄚ'],
 ['從生字卡找找看。','ㄘㄨㄥˊ ㄕㄥ ㄗˋ ㄎㄚˇ ㄓㄠˇ ˙ㄓㄠ ㄎㄢˋ'],
 ['找到一個了！','ㄓㄠˇ ㄉㄠˋ ㄧˊ ˙ㄍㄜ ˙ㄌㄜ'],
 ['這個字住別家，再找找。','ㄓㄜˋ ˙ㄍㄜ ㄗˋ ㄓㄨˋ ㄅㄧㄝˊ ㄐㄧㄚ ㄗㄞˋ ㄓㄠˇ ˙ㄓㄠ'],
 ['這個字已經到家了。','ㄓㄜˋ ˙ㄍㄜ ㄗˋ ㄧˇ ㄐㄧㄥ ㄉㄠˋ ㄐㄧㄚ ˙ㄌㄜ'],
 ['都到家了！','ㄉㄡ ㄉㄠˋ ㄐㄧㄚ ˙ㄌㄜ'],
 ['去下一家','ㄑㄩˋ ㄒㄧㄚˋ ㄧˋ ㄐㄧㄚ'],['完成送字','ㄨㄢˊ ㄔㄥˊ ㄙㄨㄥˋ ㄗˋ'],
 ['五家的字都回家了！','ㄨˇ ㄐㄧㄚ ˙ㄉㄜ ㄗˋ ㄉㄡ ㄏㄨㄟˊ ㄐㄧㄚ ˙ㄌㄜ']
].map(([k,b])=>[k,b.split(' ')])));
const families=[
 {label:'方部',words:['方','於'],color:'lilac'},
 {label:'水部',words:['泥','淹','漸'],color:'blue'},
 {label:'虫部',words:['蝌','蚪'],color:'green'},
 {label:'貝部',words:['負','責'],color:'lilac'},
 {label:'手部',words:['搞','換'],color:'blue'}
];
let rh={round:0,found:new Map(),line:'',latest:-1,from:'story',options:[]};
const moreRadicalFamilies={"10":[{"label":"足部","words":["足","踢"],"color":"lilac"},{"label":"言部","words":["訴","讓"],"color":"blue"},{"label":"人部","words":["信"],"color":"green"},{"label":"子部","words":["孩"],"color":"lilac"},{"label":"玉部","words":["球"],"color":"blue"}],"11":[{"label":"口部","words":["吵","啄"],"color":"lilac"},{"label":"貝部","words":["賣","貴","買"],"color":"blue"},{"label":"隹部","words":["雞","雜","離"],"color":"green"},{"label":"火部","words":["燈"],"color":"lilac"},{"label":"雨部","words":["電"],"color":"blue"}]};
Object.assign(WORDS,{"足部":["ㄗㄨˊ","ㄅㄨˋ"],"言部":["ㄧㄢˊ","ㄅㄨˋ"],"人部":["ㄖㄣˊ","ㄅㄨˋ"],"子部":["ㄗˇ","ㄅㄨˋ"],"玉部":["ㄩˋ","ㄅㄨˋ"],"口部":["ㄎㄡˇ","ㄅㄨˋ"],"貝部":["ㄅㄟˋ","ㄅㄨˋ"],"隹部":["ㄓㄨㄟ","ㄅㄨˋ"],"火部":["ㄏㄨㄛˇ","ㄅㄨˋ"],"雨部":["ㄩˇ","ㄅㄨˋ"]});
const activeRadicalFamilies=()=>moreRadicalFamilies[model.course]||families;
const activeRadicalCards=()=>course().review;
const RAD_OPTION_COUNT=6;
function shuffleRadical(list){
 const out=[...list];
 for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
 return out;
}
function makeRadicalOptions(){
 const families=activeRadicalFamilies(),radicalCards=activeRadicalCards();
 const all=radicalCards.map((_,i)=>i);
 const anyAnswer=new Set(families.flatMap(f=>f.words));
 const unused=shuffleRadical(all.filter(i=>!anyAnswer.has(radicalCards[i][0])));
 return families.map(f=>{
  const selected=all.filter(i=>f.words.includes(radicalCards[i][0]));
  while(selected.length<RAD_OPTION_COUNT&&unused.length)selected.push(unused.pop());
  const extras=shuffleRadical(all.filter(i=>!selected.includes(i)));
  while(selected.length<RAD_OPTION_COUNT&&extras.length)selected.push(extras.pop());
  return shuffleRadical(selected);
 });
}
function startRadical(from){rh={round:0,found:new Map(),line:'',latest:-1,from,options:makeRadicalOptions()};}
function renderRadical(focusIndex){
 const families=activeRadicalFamilies(),radicalCards=activeRadicalCards();
 const f=families[rh.round];
 const header='<div class="layout v2 rhLayout">'+renderHud();
 if(!f){
  app.innerHTML=header+'<section class="finish"><div class="treasure" aria-hidden="true">🏡</div><h1>'+annotated('五家的字都回家了！')+'</h1>'+ctl('再玩一次','radReplay','primary')+' '+ctl('回到故事','radBack','subtle')+'</section></div>';
  return;
 }
 const passage=rh.options[rh.round].map(i=>{
   const [c,z]=radicalCards[i];
   const atHome=rh.found.has(c);
   return '<button type="button" class="rhWord'+(atHome?' arrived':'')+'" aria-label="'+c+'" data-act="radWord-'+i+'"'+(atHome?' aria-disabled="true"':'')+'>'+ruby(c,z)+'</button>';
 }).join('');
 const found=[...rh.found.values()];
 const slots=Array.from({length:f.words.length},(_,i)=>{
   const t=found[i];return '<span class="rhSlot'+(t&&rh.latest===i?' popIn':'')+'">'+(t?ruby(...t,true):'<span aria-hidden="true">·</span>')+'</span>';
 }).join('');
 const line=rh.line||'從生字卡找找看。';
 app.innerHTML=header+'<section class="rhCard rh-'+f.color+'"><header class="rhHead"><div><h1>'+annotated('部首送回家')+'</h1><p>'+annotated('找一找，把同部首的字送回家。')+'</p></div><span class="rhRound" aria-label="目前關卡">'+(rh.round+1)+' / '+families.length+'</span></header><aside class="rhHouse"><div class="rhRoof" aria-hidden="true">⌂</div><div><strong>'+annotated(f.label)+'</strong><div class="rhSlots">'+slots+'</div></div></aside><div class="rhPassage rhCards" aria-label="這一關的六張生字卡">'+passage+'</div><div class="response rhReply" role="status">'+annotated(line)+'</div><div class="questnav">'+(found.length===f.words.length?ctl(rh.round===families.length-1?'完成送字':'去下一家','radNext','primary'):'')+'</div></section></div>';
 if(focusIndex!==undefined)app.querySelector('[data-act="radWord-'+focusIndex+'"]')?.focus({preventScroll:true});
}
function actRadical(a){
 const families=activeRadicalFamilies(),radicalCards=activeRadicalCards();
 if(a==='radStart'){startRadical(model.mode);model.mode='radical';move();return;}
 if(a==='radBack'){model.mode=rh.from;move();return;}
 if(a==='radReplay'){startRadical(rh.from);move();return;}
 const f=families[rh.round];if(!f)return;
 if(a==='radNext'&&rh.found.size===f.words.length){rh.round++;rh.found.clear();rh.line='';rh.latest=-1;move();return;}
 if(!/^radWord-\d+$/.test(a)||rh.found.size===f.words.length)return;
 const i=Number(a.slice(8)), t=radicalCards[i];
 if(!t||!rh.options[rh.round].includes(i))return;
 if(rh.found.has(t[0])){rh.line='這個字已經到家了。';rh.latest=-1;}
 else if(f.words.includes(t[0])){
  rh.found.set(t[0],t);rh.latest=rh.found.size-1;
  rh.line=rh.found.size===f.words.length?'都到家了！':'找到一個了！';
 }else{rh.line='這個字住別家，再找找。';rh.latest=-1;}
 renderRadical(i);
}
