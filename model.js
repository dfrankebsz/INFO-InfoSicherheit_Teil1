import {tasks,chapters,skills,exams} from './data.js'
export const inventory=[['Fuchs',0],['Katze',70],['Panda',130],['Eule',220],['Roboter',350],['Frosch',470],['Salbei',0],['Aprikose',35],['Flieder',55],['Himmel',85],['Gold',150],['Ohne Hut',0],['Cap',60],['Krone',200],['Zauberhut',290]]
export const slot=i=>i<6?0:i<11?1:2
export const blank=()=>({a:{},r:{},own:[0,6,11],wear:[0,6,11],page:1})
export const free=t=>t.type==='Text',multi=t=>t.type==='Mehrfachwahl',one=t=>t.type==='Eine Antwort',order=t=>t.type==='Reihenfolge'
export const init=t=>free(t)?'':order(t)?t.options.slice():one(t)||multi(t)?[]:t.options.map(()=>'')
export const ready=(t,v)=>free(t)?typeof v==='string'&&!!v.trim():Array.isArray(v)&&v.length>0&&v.every(Boolean)
export function right(t,v){return !free(t)&&ready(t,v)&&JSON.stringify(multi(t)?[...v].sort():v)===JSON.stringify(multi(t)?[...t.answers].sort():t.answers)}
export function done(t,s){let a=s.a[t.id];return !!(a?.done&&(free(t)?ready(t,a.v):right(t,a.v)))}
export function stats(s){
 const solved=tasks.filter(t=>done(t,s)),exam=exams.flatMap(c=>c.items)
 const xp=tasks.filter(t=>s.a[t.id]?.earned).reduce((n,t)=>n+(t.bonus?35:20),0)
 return {tests:exams.map(({items:v})=>({first:v.filter(t=>s.a[t.id]?.first===true).length,attempted:v.filter(t=>typeof s.a[t.id]?.first==='boolean').length,self:v.filter(t=>free(t)&&done(t,s)).length,help:v.filter(t=>s.a[t.id]?.seen).length,fixed:v.filter(t=>s.a[t.id]?.first===false&&done(t,s)).length})),count:solved.length,xp,coins:xp-s.own.reduce((n,i)=>n+inventory[i][1],0),level:1+Math.floor(xp/150),
 per:chapters.map(c=>c.items.filter(t=>done(t,s)).length),rate:Object.values(s.r).filter(x=>x.checked).length,
 first:exam.filter(t=>s.a[t.id]?.first===true).length,attempted:exam.filter(t=>typeof s.a[t.id]?.first==='boolean').length,
 self:exam.filter(t=>free(t)&&done(t,s)).length,bonus:solved.filter(t=>t.bonus).length}
}
export function valid(s){
 try{
 if(!s||!Number.isInteger(s.page)||s.page<1||s.page>25||!Array.isArray(s.own)||!Array.isArray(s.wear)||s.wear.length!==3||!s.own.every(i=>Number.isInteger(i)&&inventory[i])||new Set(s.own).size!==s.own.length||![0,6,11].every((i,j)=>s.own.includes(i)&&s.own.includes(s.wear[j])&&slot(s.wear[j])===j))return false
 for(let [k,r] of Object.entries(s.r))if(!Number.isInteger(+k)||!skills[k]||typeof r.checked!=='boolean'||!Number.isInteger(r.n)||r.n<1||r.n>5)return false
 for(let [k,a] of Object.entries(s.a)){
 let t=tasks.find(t=>t.id===k),v=a.v
 if(!t||!a||typeof a!=='object')return false
 if(free(t)){if(typeof v!=='string'||v.length>2500)return false}
 else if(!Array.isArray(v)||v.length>t.options.length||(!(multi(t)||one(t))&&v.length!==t.options.length)||!v.every(x=>x===''||t.labels?.includes(x)||t.answers.includes(x)||t.options.includes(x)))return false
 if(a.done&&!done(t,s))return false
 }
 return stats(s).coins>=0
 }catch{return false}
}
