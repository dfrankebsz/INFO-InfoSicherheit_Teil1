import * as R from './rad.js'
import * as P from './puls.js'
import * as N from './neon/content.js'
import {tasks as cases} from './neon/tasks.js'
import {diagrams} from './neon/visual.js'
export const units=['Grundlagen','Schutzziele','Bedrohungen'], brands=['Radwerk','PULS','Neonhafen']
export const chapters=R.chapters.map(c=>({...c,unit:0,exam:c.n===7}))
function convert(q,n,i){
 let {type,opts=q.options,ans=q.key,why,bonus,af=q.level,rows=q.rows}=q
 if(q.opts&&type==='match')[rows,opts]=opts
 let answers=ans.map(x=>opts[x])
 let kind={text:'Text',one:'Eine Antwort',many:'Mehrfachwahl',multi:'Mehrfachwahl',order:'Reihenfolge',match:'Zuordnung',tf:'Richtig oder falsch',drag:'Zuordnung'}[type]
 return {id:n+'.'+(i+1),level:af,title:q.q,subtitle:q.title,type:kind,answers,options:rows?.length?rows:opts,labels:rows?.length?opts:null,drag:type==='drag',why,bonus}
}
const perspectives=P.goals.map((g,i)=>[g,P.defs[i]+' '+['Eine fremde Person liest die Gästeliste. Beschränken Sie die Leserechte.','Eine Änderung am Bühnenplan führt das Publikum zum falschen Ort. Begrenzen Sie die Schreibrechte.','Die Scanner öffnen die Liste nicht. Ein Ersatzgerät kann den Einlass sichern.'][i]])
const special=[
 ['Öffentliches Programm mit Aushang','**1 / 2 / 1** · Ein falscher Eintrag irritiert Gäste. Ein Ausfall lässt sich durch den Aushang überbrücken.'],
 ['Verträge mit Ersatzkopie','**3 / 3 / 2** · Veröffentlichung und falsche Beträge können wirtschaftlich schaden. Die Ersatzkopie hilft bei Ausfall.'],
 ['Öffentliche Räumungshinweise ohne Ersatz','**1 / 4 / 4** · Alle dürfen die Hinweise lesen. Falsche oder fehlende Hinweise können Menschen gefährden.']]
const conflict=[['Nur online','Zugriff nach Anmeldung · Ein zentraler Stand · Ohne Netz kein Zugriff'],['Offene Ausdrucke','Für Dritte einsehbar · Ausdruck kann veralten · Auch ohne Netz lesbar'],['Geschützte Offline-Kopie','Nur befugte Crew · Abgleich vor Einlass nötig · Offline nutzbar']]
P.lessons.forEach((l,i)=>{
 let n=8+i
 chapters.push({n,unit:1,exam:i===8,title:i===0?'Die drei Schutzziele':l.title,art:l.art,icon:i===8?'GraduationCap':'Shield',story:l.intro,
 notes:[[i>=1&&i<=3?P.terms[i-1][0]:l.title,l.learn],['Für die Praxis',l.tips],...[...([1,2,3].includes(i)?[P.terms.slice(3,5),P.terms.slice(5,8),P.terms.slice(8,12)][i-1]:[])]],
 source:l.link&&[l.link[2],l.link[0],l.link[1]],diagram:[0,4].includes(i)?perspectives:i===6?special:i===7?conflict:null,
 hint:i===6?'Schutzbedarf von 1 (gering) bis 4 (sehr hoch) · Vertraulichkeit / Integrität / Verfügbarkeit':i===7?'Was passiert bei Netzausfall mit der privaten Gästeliste? Vergleichen Sie Leserkreis, Aktualität und Zugriff.':'Ein Festival, drei Perspektiven',
 items:l.qs.map((q,j)=>convert(q,n,j))})
})
N.chapters.slice(0,6).forEach(([title,,headline,story,goal],i)=>{
 let n=i+17,d=diagrams[i]
 chapters.push({n,unit:2,exam:i===5,title,icon:i===5?'GraduationCap':'AlertCircle',headline,story,notes:[['Ihr Ziel',goal],...N.terms.filter(x=>x[0]===i).map(([,k,,v,ex])=>[k,v+' '+ex])],
 sources:N.real.filter(x=>x[0]===i).map(([,h,v,l,u])=>[h+' · '+l,v,u]),
 hint:d&&d[0]+' · '+d[1],diagram:d?.slice(2).map(([k,a,b,c])=>[k,'**'+a+'** → '+b+' → **'+c+'**']),
 items:cases.filter(q=>q.ch===i).map((q,j)=>convert(q,n,j))})
})
export const groups=[R.skills,P.skills,N.skills],skills=groups.flat(),tasks=chapters.flatMap(c=>c.items)
export const glossary={...R.glossary}
for(let [k,v] of [...P.terms,...N.terms.map(([,k,,v])=>[k,v])])if(!glossary[k])glossary[k]=v
export const exams=chapters.filter(c=>c.exam)
export const bonusCount=tasks.filter(t=>t.bonus).length
export const segments=units.map((u,i)=>chapters.filter(c=>c.unit===i))
