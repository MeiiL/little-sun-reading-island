'use strict';
const PET_KEY='reading-island:pet-v1';
const NAP_MS=48*60*60*1000;
function petState(raw,now){
 const keys=x=>Array.isArray(x)?[...new Set(x.filter(a=>typeof a==='string'&&/^[a-z0-9-]{1,56}$/.test(a)))]:[];
 const o=raw&&typeof raw==='object'?raw:{};
 const earned=keys(o.earned),fed=keys(o.fed).filter(k=>earned.includes(k));
 const seen=Number.isFinite(o.lastVisit)&&o.lastVisit>0?Math.min(now,o.lastVisit):now;
 return {earned,fed,lastVisit:seen};
}
function petBalance(data){return data.earned.filter(x=>!data.fed.includes(x)).length;}
function petGrowth(data){const n=data.fed.length;return Math.min(5,n);}
function petSleepy(data,now){return now-data.lastVisit>=NAP_MS;}
function petTransition(data,action,now){
 if(action.type==='earn'){if(data.earned.includes(action.id))return {data,changed:false};return {data:{...data,earned:[...data.earned,action.id]},changed:true};}
 if(action.type==='pet')return {data:{...data,lastVisit:now},changed:true};
 if(action.type==='feed'){
   const next=data.earned.find(k=>!data.fed.includes(k));if(!next)return {data,changed:false};
   return {data:{...data,fed:[...data.fed,next],lastVisit:now},changed:true};
 }
 return {data,changed:false};
}
