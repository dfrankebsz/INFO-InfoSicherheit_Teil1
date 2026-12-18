import {scene} from './extras.js'
const offline=location.protocol==='file:'
import {scene as harbor} from './neon/visual.js'
import {units,brands,groups,segments,exams,bonusCount,chapters,tasks,skills,glossary} from './data.js'
import {pet} from './art.js'
import {inventory,slot,blank,free,multi,one,order,init,ready,right,done,stats,valid} from './model.js'
const el=id=>document.getElementById(id), modal=el('modal'), app=el('app')
const e=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const md=x=>e(x).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')
const map=(v,f)=>v.map(f).join(''),ic=x=>`<svg class="ic" aria-hidden="true"><use href="icons.svg#${x}"/></svg>`
const btn=(a,t,c='',extra='')=>`<button type="button" class="${c}" data-act="${a}" ${extra}>${t}</button>`
let s=blank(),user={role:'guest'},dirty=false,pending,delay,timeout,status='',roster=[],busy=false
const guest=()=>user.role==='guest',teacher=()=>user.role==='teacher'
function toast(msg){el('toast').textContent=msg;clearTimeout(timeout);timeout=setTimeout(()=>el('toast').textContent='',3500)}
function dialog(title,html){modal.innerHTML=`<div class="row"><h2>${title}</h2>${btn('close',ic('X'),'','aria-label="Schließen"')}</div>${html}<p class="error" id="err" role="alert"></p>`;if(!modal.open)modal.showModal();modal.scrollTop=0}
async function api(op,args={}){
 let r=await fetch('/.netlify/functions/course',{method:'POST',headers:{'X-Datenwerk':'1','Content-Type':'application/json'},body:JSON.stringify({op,...args}),keepalive:op==='save'&&JSON.stringify(args).length<16000})
 let b=await r.json().catch(()=>({error:'Kursserver nicht erreichbar.'}))
 if(!r.ok||b.error)throw new Error(b.error||'Server nicht erreichbar.')
 return b
}
function syncStatus(v){status=v;if(el('sync'))el('sync').textContent=v;if(el('saved'))el('saved').textContent=v}
function save(){
 if(guest()){try{localStorage.setItem('info12-complete-v1',JSON.stringify(s));syncStatus('Lokal gespeichert')}catch{syncStatus('Speichern gesperrt')}return}
 if(teacher()||user.must)return
 dirty=true;syncStatus('Speichert …');clearTimeout(delay);delay=setTimeout(flush,450)
}
async function flush(){
 if(pending)return pending
 if(!dirty)return true
 pending=(async()=>{
 try{while(dirty){dirty=false;user.rev=(await api('save',{rev:user.rev,state:s})).rev}
 syncStatus('Gespeichert');return true}
 catch(err){dirty=true;syncStatus('Nicht gespeichert');dialog('Speichern fehlgeschlagen',`<p>${e(err.message)} Sichern Sie Ihre Antworten vor dem Neuladen als PDF. Bei Änderungen auf einem anderen Gerät hat der dort gespeicherte Stand Vorrang.</p>${btn('pdf','PDF sichern')}${btn('retry','Erneut versuchen')}${btn('reload','Neu laden','primary')}`);return false}
 finally{pending=null}
 })()
 return pending
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()})
window.addEventListener('beforeunload',event=>{if(dirty||pending){event.preventDefault();event.returnValue=true}})
function apply(u){
 user=u;s=u.state||blank();roster=[];dirty=false
 if(guest()){try{const local=JSON.parse(localStorage.getItem('info12-complete-v1'));if(valid(local))s=local}catch{}}
 status=guest()?'Auf diesem Gerät':'Gespeichert'
 render();scrollTo(0,0);if(teacher())refresh()
}
const pages=[...chapters,{title:'Selbstcheck',icon:'ClipboardCheck'},{title:'Lernübersichten',icon:'BookOpen'},{title:'Lexikon',icon:'Library'}]
function progress(n,total){return `<progress value="${n}" max="${total}"></progress>`}
function score(){
 const st=stats(s)
 if(el('bar'))el('bar').innerHTML=`<div class="row"><b>Kursfortschritt</b><b>${Math.round(st.count/tasks.length*100)} %</b></div>${progress(st.count,tasks.length)}<small>${st.count} von ${tasks.length} Aufgaben inkl. Bonus</small>`
 if(el('game'))el('game').innerHTML=pet(s.wear,42)+`<span>Level ${st.level}<small>${st.xp} XP</small></span><b>${ic('Star')} ${st.coins} <span class="wide"> · Galerie</span></b>`
 chapters.forEach((c,i)=>{if(el('p'+i))el('p'+i).innerHTML=st.per[i]===c.items.length?ic('Check'):st.per[i]+'/'+c.items.length})
 if(el('result')){
 let c=chapters[s.page-1],items=c.items,a=st.tests[c.unit]
 el('result').innerHTML=`<h2>${ic('Trophy')} Test · ${units[c.unit]}</h2>${progress(st.per[c.n-1],items.length)}<p>${st.per[c.n-1]} von ${items.length} abgeschlossen. Bei der ersten Prüfung richtig: ${a.first} von ${a.attempted} geprüften Aufgaben. Nach Korrektur gelöst: ${a.fixed}. Selbst bestätigt: ${a.self} von ${items.filter(free).length}. Lösung geöffnet: ${a.help}.</p>`+map(items,t=>btn('jump:'+t.id,t.id+' '+(done(t,s)?'✓':'offen'),done(t,s)?'selected':''))
 }
}
const footer=`<footer><details><summary>KI-Nachweis und Bildquellen</summary><p>Die Konzeption, Gestaltung und technische Überarbeitung dieses Kurses erfolgten am 17.12.2026 unter Nutzung von ChatGPT (GPT-6). Das KI-Werkzeug wurde insbesondere zur Strukturierung von Kursinhalten sowie zur Erstellung und Überarbeitung von HTML und CSS eingesetzt. Einzelne Grafiken wurden ebenfalls KI-gestützt erstellt. Die eingebundenen Festivalbilder stammen aus dem bereitgestellten PULS-Kurs. Die fachliche und redaktionelle Prüfung sowie die abschließende Auswahl und Anpassung der Inhalte liegen bei der kurserstellenden Lehrkraft.</p><p>Die Kennzeichnung orientiert sich an den <a href="https://www.uni-hamburg.de/lehre-navi/lehrende/orientierungsrahmen-gki" target="_blank" rel="noopener">Empfehlungen der Universität Hamburg</a> zum Umgang mit generativer KI. Symbole von <a href="lucide.txt">Lucide</a>, Schrift <a href="font-license.txt">Nunito Sans</a>.</p></details></footer>`
const logo=`<div class="logo">${ic('ShieldCheck')}<div>Datenwerk<small>INFORMATIK 12</small></div></div>`
function render(){
 if(teacher()||user.must){admin();return}
 let p=s.page,c=pages[p-1]
 app.innerHTML=`<aside>${logo}<div id="bar"></div><small id="saved">${status}</small><small>LERNPFAD</small>
 ${map(segments,(part,k)=>`<details class="unit" ${c.unit===k?'open':''}><summary>${k+1} · ${units[k]}<small>${brands[k]}</small></summary>${map(part,x=>btn('page:'+x.n,`<span>${x.n}</span>${x.title}<small id="p${x.n-1}"></small>`,p===x.n?'active':''))}</details>`)}
 ${map(pages.slice(22),(x,i)=>btn('page:'+(23+i),ic(x.icon)+x.title,p===23+i?'active':''))}
 <hr>${btn('pdf',ic('Download')+'Antworten als PDF')+btn('help',ic('Info')+'Hilfe & Daten')}</aside><div class="veil" data-act="menu"></div>
 <div class="shell"><header>${btn('menu',ic('Menu'),'mobile','aria-label="Menü öffnen"')}<div class="account"><b>${guest()?'Gastmodus':e(user.nick)+' · '+e(user.cls)}</b><small id="sync">${status}</small></div>
 ${btn('gallery','','','id="game" aria-label="Galerie und XP"')+ (offline?btn('help','Hilfe'):btn(guest()?'auth:login':'logout',ic(guest()?'LogIn':'LogOut')+(guest()?'Anmelden':'Abmelden'),'primary'))}</header>
 <main class="u${c.unit??0}"><section class="hero"><div><small>${ic(c.icon)} ${p<=22?units[c.unit].toUpperCase()+' · KAPITEL '+p:'LERNWERKSTATT'}</small><h1>${c.title}</h1>${p<=22?btn('jump:'+p+'.1',(c.exam?'Zum Test':'Zu den Aufgaben')+' '+ic('ArrowDown'),'lime'):'<p>Informatik 12 · Wissen festigen</p>'}</div>${c.unit===2?harbor(p-17):c.unit===1?'<img src="art/stage.webp" alt="Festivalbühne">':'<img src="rad.svg" alt="">'}</section>
 ${[1,8,17].includes(p)?pathway(c.unit):''}
 ${p<=22?lesson(c):p===23?checklist():p===24?recap():lexicon()}
 <div class="row end">${p>1?btn('page:'+(p-1),ic('ChevronLeft')+'Zurück'):''}${p<25?btn('page:'+(p+1),(p===7||p===16?units[c.unit+1]:pages[p].title)+ic('ChevronRight'),'primary'):btn('page:1','Zum Start')}</div>${footer}</main></div>`
 score()
}
function pathway(k){
 return '<section class="path"><div class="steps">'+map(units,(u,i)=>btn('page:'+segments[i][0].n,(i+1)+' · '+u,k===i?'selected':''))+'</div>'+[
 'Sie beginnen in einer Schülerfirma. Anschließend prüfen Sie beim Festival PULS, welche Schutzziele verletzt sind. In Neonhafen ermitteln Sie schließlich die Ursachen von Vorfällen.',
 'Bisher haben Sie geklärt, welche Daten schützenswert sind. Bei PULS fragen Sie genauer nach. Wer darf sie lesen? Sind sie richtig? Sind sie verfügbar?',
 'Bei PULS haben Sie die Folgen für jedes Schutzziel geprüft. In Neonhafen gehen Sie einen Schritt zurück und untersuchen, wodurch ein Vorfall ausgelöst wurde.'
 ][k]+'</section>'
}
function notes(c){return `<div class="notes">${map(c.notes,([h,x],i)=>`<div><h3>${ic(['Lightbulb','Compass','Database','Shield','KeyRound'][i%5])}${h}</h3>${md(x)}</div>`)}</div>`}
function diagram(c,j=0){return `<small>ENTDECKEN · WÄHLEN SIE EIN FELD</small>${c.hint?'<h3>'+e(c.hint)+'</h3>':''}<div class="steps">${map(c.diagram,([h],i)=>btn('step:'+c.n+':'+i,(i+1)+' · '+h,j===i?'selected':''))}</div>${scene(c.n,j)}<div aria-live="polite">${md(c.diagram[j][1])}</div>`}
function lesson(c){let a=c.source;return `<section class="story"><h3>${ic(c.icon)} ${brands[c.unit]} · ${c.headline||'Ihr Auftrag'}</h3>${md(c.story)}</section>
<section>${c.art?`<img class="pict" src="art/image${c.art}.png" alt="">`:''}${notes(c)}${c.diagram?`<div class="diagram" id="diagram${c.n}">${diagram(c)}</div>`:''}
${map(c.sources||(a?[a]:[]),a=>`<p class="source"><b>Aus der Praxis · ${a[0]}</b><br>${md(a[1])} <a target="_blank" rel="noopener" href="${a[2]}">Quelle ${ic('ExternalLink')}</a></p>`)}</section>
<h2>${ic('Target')} ${c.exam?'Kompetenztest':'Übungsaufgaben'} · ${c.items.length}</h2>
${map(c.items,t=>`<article id="${t.id}">${question(t)}</article>`)}
${c.exam?'<section id="result"></section>':''}`}
function checklist(){
 let rows=skills.map((x,i)=>{let r=s.r[i];return `<div class="skill"><b>${x}</b><div class="row"><div>${map([1,2,3,4,5],n=>btn('rate:'+i+':'+n,n,r?.n===n?'selected':''))}</div>${btn('tick:'+i,r?.checked?'Zurücksetzen':'✓ Erledigt','',r?'':'disabled')}</div></div>`})
 return `<section><h2>Wie sicher fühlen Sie sich?</h2><p>1 = Ich brauche Hilfe · 3 = Mit einem Beispiel klappt es · 5 = Ich kann es anderen erklären. Wählen Sie eine Zahl und bestätigen Sie mit „Erledigt“.</p>${progress(stats(s).rate,skills.length)}${map(groups,(g,k)=>{let offset=groups.slice(0,k).flat().length;return '<h2>'+units[k]+'</h2>'+map([false,true],v=>{let list=rows.slice(offset,offset+g.length).filter((x,i)=>!!s.r[offset+i]?.checked===v);return '<h3>'+(v?'Erledigt':'Offen')+' · '+list.length+'</h3>'+list.join('')})})}</section>`
}
function recap(){return map(segments,(part,k)=>`<section><h2>${k+1} · ${units[k]}</h2>${map(part.filter(c=>!c.exam),c=>`<details><summary>${c.n} · ${c.title}</summary>${notes(c)}${c.diagram?`<div class="diagram" id="diagram${c.n}">${diagram(c)}</div>`:''}${btn('page:'+c.n,'Kapitel wiederholen')}</details>`)}</section>`)}
function lexicon(){return `<section><input type="search" aria-label="Begriff suchen" placeholder="Begriff oder Erklärung suchen" id="search">${map(Object.entries(glossary).sort((a,b)=>a[0].localeCompare(b[0],'de')),([k,v])=>`<p class="term"><b>${k}</b><br>${md(v)}</p>`)}</section>`}

const task=id=>tasks.find(t=>t.id===id),ans=t=>s.a[t.id]??={v:init(t)}
const update=t=>{el(t.id).innerHTML=question(t);score()}
function fields(t,a,v){
 let id=t.id
 if(free(t))return `<textarea data-text="${id}" aria-label="Ihre Antwort zu ${id}" placeholder="Ihre Antwort" maxlength="2500">${e(v)}</textarea>`
 if(order(t))return '<small>Ziehen Sie die Zeilen oder verwenden Sie die Pfeile.</small>'+map(v,(x,i)=>`<div class="sort" draggable="true" data-id="${id}" data-i="${i}">${ic('GripVertical')}<span>${i+1}. ${e(x)}</span>${map([-1,1],d=>btn('move:'+id+':'+i+':'+(i+d),ic(d<0?'ArrowUp':'ArrowDown'),'','aria-label="'+(d<0?'Nach oben':'Nach unten')+'" '+(v[i+d]?'':'disabled')))}</div>`)
 if(multi(t)||one(t))return map(t.options,(x,i)=>`<label class="choice"><input data-pick="${id}" type="${multi(t)?'checkbox':'radio'}" name="q${id}" value="${i}" ${v.includes(x)?'checked':''}>${e(x)}</label>`)
 const labels=t.labels||[...new Set(t.answers)].sort()
 return (t.drag?'<p>Ziehen Sie einen Begriff auf eine Zeile oder wählen Sie ihn direkt im Feld.</p>'+map(labels,(l,k)=>`<b class="chip" draggable="true" data-id="${id}" data-k="${k}">${e(l)}</b>`):'')+map(t.options,(x,i)=>`<label data-id="${id}" data-i="${i}" class="match ${a.wrong&&v[i]!==t.answers[i]?'miss':''}"><span>${e(x)}</span><select data-select="${id}" data-i="${i}"><option value="">Bitte wählen</option>${map(labels,l=>`<option ${v[i]===l?'selected':''}>${e(l)}</option>`)}</select></label>`)
}
function solution(t,a){
 let pairs=!free(t)&&!one(t)&&!multi(t)&&!order(t)
 return `<div class="solution"><b>Musterlösung${free(t)?' · ein möglicher Vorschlag':''}</b><ol>${map(t.answers,(x,i)=>'<li>'+(pairs?e(t.options[i])+' → ':'')+e(x)+'</li>')}</ol>${md(t.why)}${free(t)?`<p>Vergleichen Sie Ihre Begründung und die geforderten Aspekte. Andere schlüssige Antworten sind möglich.</p>${btn('accept:'+t.id,'Meine Antwort ist korrekt','primary')+btn('edit:'+t.id,'Überarbeiten')}`:''}</div>`
}
function question(t){
 let id=t.id,a=s.a[id]||{v:init(t)},ok=done(t,s)
 return `<div class="meta"><strong>${t.bonus?'★ Bonus':'Aufgabe'} ${id}</strong> · ${t.type} · AFB ${['','I','II','III'][t.level]} <b>${ok?'✓ Erledigt':a.earned?'XP erhalten':'+'+(t.bonus?35:20)+' XP'}</b></div>
 ${t.subtitle?'<small>'+md(t.subtitle)+'</small>':''}<h3>${md(t.title)}</h3>${fields(t,a,a.v)}
 <div class="actions">${free(t)?'':btn('check:'+id,'Prüfen','primary')}${btn('see:'+id,ic('Eye')+(a.show?'Lösung schließen':free(t)?'Mit Musterlösung vergleichen':'Musterlösung'),free(t)?'primary':'')}</div>
 <div role="status" id="feedback${id}">${ok?'<div class="win">'+(free(t)?'Selbst überprüft. Gut gemacht!':'Richtig! '+md(t.why))+'</div>':a.wrong?'<div class="miss">Noch nicht ganz. Prüfen Sie Ihre Auswahl und versuchen Sie es erneut.</div>':''}</div>
 ${a.show?solution(t,a):''}`
}
function change(t,v,typing=false){
 const a=ans(t);a.v=v;a.done=a.wrong=false
 if(typing){el('feedback'+t.id).textContent='';el(t.id).querySelector('.meta b').textContent=a.earned?'XP erhalten':t.bonus?'+35 XP':'+20 XP';score()}
 else update(t)
 save()
}
function check(t){
 let a=ans(t)
 if(!ready(t,a.v)){toast(free(t)?'Bitte geben Sie Ihre eigene Antwort ein.':'Bearbeiten Sie bitte alle Felder.');return}
 let ok=free(t)||right(t,a.v)
 if(!free(t))a.first??=ok
 a.done=ok;a.wrong=!ok
 if(ok&&!a.earned){let before=stats(s).level;a.earned=true;toast((before<stats(s).level?'Neues Level! ':'Stark! ')+(t.bonus?'+35':'+20')+' XP für die Galerie')}
 if(free(t))a.show=false
 save();update(t)
}
function gallery(){
 let st=stats(s)
 dialog('Ihre Galerie',`<div class="profile">${pet(s.wear,94)}<div><h3>Level ${st.level} · ${st.xp} XP</h3>${progress(st.xp%150,150)}<b>${st.coins} XP zum Ausgeben</b></div></div><p>Jede gelöste Aufgabe bringt einmal XP. Ihr Level bleibt beim Einkauf erhalten.</p><div class="badges">${map([[st.count>0,'Erster Erfolg'],[st.bonus,'Bonusprofi'],[exams.every(c=>st.per[c.n-1]===c.items.length),'Alle Tests'],[st.rate===skills.length,'Selbstcheck'],[st.count===tasks.length,'Volltreffer']],([ok,x])=>'<span class="'+(ok?'win':'')+'">'+ic(ok?'Award':'Lock')+x+'</span>')}</div>
 ${map(['Begleiter','Hintergründe','Kopfbedeckungen'],(h,k)=>'<h3>'+h+'</h3><div class="grid">'+map(inventory,([x,price],i)=>{
 if(slot(i)!==k)return ''
 let arr=[...s.wear];arr[k]=i
 let used=s.wear.includes(i),own=s.own.includes(i)
 return btn('buy:'+i,pet(arr,64)+'<b>'+x+'</b><small>'+(used?'Aktiv':own?'Anlegen':'Kaufen · '+price+' XP')+'</small>',used?'selected':'',!own&&st.coins<price?'disabled':'')
 })+'</div>')}`)
}
function auth(op){
 let tc=op==='teacher'
 dialog('Kurszugang',`<div class="actions">${map(['login','register','teacher'],(k,i)=>btn('auth:'+k,['Anmelden','Registrieren','Lehrkraft'][i],k===op?'selected':''))}</div><form data-form="${op}">
 <label>Klasse<input required name="cls" maxlength="30" autocomplete="off"></label>
 ${tc?'':'<label>Nickname<input name="nick" required minlength="2" maxlength="30" autocomplete="username"></label>'}
 <label>${tc?'Lehrkraft-Code':'Passwort'}<input type="password" required name="password" minlength="${tc?12:10}" maxlength="128" autocomplete="${op==='register'?'new-password':'current-password'}"></label>
 ${op==='register'?'<p>Verwenden Sie ein Pseudonym und ein eigenes Passwort mit mindestens 10 Zeichen.</p><label class="choice"><input type="checkbox" name="transfer">Lokalen Gaststand in mein neues Konto verschieben</label>':''}
 <p>Im Lernkonto werden Ihre Antworten und Fortschritte online gespeichert. Die Lehrkraft sieht Nickname und Lernstand. Verwenden Sie keine echten personenbezogenen Angaben in Antworten.</p><button class="primary">${op==='register'?'Konto erstellen':'Anmelden'}</button></form>`)
}
function admin(){
 app.innerHTML=`<main><div class="row">${logo}${btn('logout','Abmelden')}</div>${user.must?'<section><h2>Neues Passwort festlegen</h2><form data-form="change"><label>Persönliches Passwort<input type="password" name="password" minlength="10" maxlength="128" required autocomplete="new-password"></label><button class="primary">Speichern</button></form></section>':`<section><h1>Klasse ${e(user.cls)}</h1><p>Die Angaben umfassen Selbstbewertungen und Übungen mit Lösungshilfen. Sie dienen der Lernbegleitung.</p>${btn('refresh',ic('RefreshCw')+'Aktualisieren')+btn('admin:clear','Alle Fortschritte zurücksetzen','danger')}</section><div id="list"></div>`}<p id="adminErr" role="alert"></p>${footer}</main>`
}
async function refresh(){
 try{let u=await api('list');if(!teacher())return;roster=u.users
 el('list').innerHTML=roster.length?map(roster,(x,i)=>`<section><h2>${e(x.nick)} ${x.must?'· Passwortwechsel offen':''}</h2>${progress(x.count,tasks.length)}<p>${x.count}/${tasks.length} Aufgaben · ${x.xp} XP · Bonus ${x.bonus}/${bonusCount} · Selbstcheck ${x.rate}/${skills.length}</p>${map(segments,(part,k)=>`<details><summary>${units[k]} · ${part.reduce((v,c)=>v+x.per[c.n-1],0)} / ${part.flatMap(c=>c.items).length}</summary>${map(part,c=>`<div>${c.n}. ${c.title} <b>${x.per[c.n-1]}/${c.items.length}</b></div>`)}<p>Test · Erste Prüfung richtig ${x.tests[k].first}/${x.tests[k].attempted} · selbst bestätigt ${x.tests[k].self} · Lösung geöffnet ${x.tests[k].help}</p></details>`)}<div class="actions">${btn('admin:password:'+i,'Passwort zurücksetzen')+btn('admin:reset:'+i,'Lernstand löschen')+btn('admin:remove:'+i,'Konto entfernen','danger')}</div></section>`):'<section>In dieser Klasse sind noch keine Konten registriert.</section>'
 el('adminErr').textContent=''
 }catch(err){if(el('adminErr'))el('adminErr').textContent=err.message}
}
let target
function confirmAdmin(op,i){
 target=op==='clear'?user.cls:roster[i].nick
 dialog({password:'Startpasswort erzeugen',clear:'Lernstände der ganzen Klasse löschen',reset:'Lernstand löschen',remove:'Konto samt Antworten löschen'}[op],`<form data-form="${op}"><p>${op==='password'?'Das bisherige Passwort wird ungültig.':op==='remove'?'Das Konto wird unwiderruflich entfernt.':'Antworten, Selbstcheck und Galerie werden unwiderruflich gelöscht. Konten bleiben bestehen.'}</p><label>Zur Bestätigung <b>${e(target)}</b> eingeben<input required autocomplete="off" name="confirm"></label><button class="danger">Bestätigen</button></form>`)
}
document.addEventListener('submit',async ev=>{
 ev.preventDefault();if(busy)return
 let form=ev.target,op=form.dataset.form,b=Object.fromEntries(new FormData(form));busy=true
 try{
 if(['login','register','teacher','change'].includes(op)){
 let old=s,u=await api(op,b);modal.close();apply(u)
 if(op==='register'&&b.transfer){s=old;render();save();if(await flush())localStorage.removeItem('info12-complete-v1')}
 }else{
 if(b.confirm!==target)throw Error('Eingabe stimmt nicht überein.')
 let x=await api(op,{target,confirm:target});modal.close()
 if(x.temporary)dialog('Einmaliges Startpasswort','<p>Geben Sie das Passwort vertraulich weiter. Beim Login muss ein neues Passwort gewählt werden.</p><code>'+e(x.temporary)+'</code>')
 await refresh()
 }
 }catch(err){((modal.open&&el('err'))||el('adminErr')||el('toast')).textContent=err.message}finally{busy=false}
})

document.addEventListener('input',ev=>{
 let x=ev.target
 if(x.dataset.text)change(task(x.dataset.text),x.value,true)
 if(x.id==='search')document.querySelectorAll('.term').forEach(p=>p.hidden=!p.textContent.toLowerCase().includes(x.value.trim().toLowerCase()))
})
document.addEventListener('change',ev=>{
 const x=ev.target,{select,pick,i}=x.dataset
 if(select){let t=task(select),v=ans(t).v;v[i]=x.value;change(t,v)}
 if(pick){let t=task(pick);change(t,[...el(pick).querySelectorAll('input:checked')].map(y=>t.options[y.value]));el(pick).querySelectorAll('input')[x.value].focus({preventScroll:true})}
})
function move(t,i,j){let v=ans(t).v;if(!v[j])return;v.splice(j,0,...v.splice(i,1));change(t,v)}
let drag
document.addEventListener('dragstart',ev=>{drag=ev.target.closest('.sort,.chip')?.dataset;if(drag)ev.dataTransfer.setData('text/plain',drag.i??drag.k)})
document.addEventListener('dragover',ev=>{if(drag&&ev.target.closest('.sort,.match')?.dataset.id===drag.id)ev.preventDefault()})
document.addEventListener('drop',ev=>{let d=ev.target.closest('.sort,.match')?.dataset;if(drag&&d?.id===drag.id){ev.preventDefault();if(drag.k!=null){let t=task(d.id),v=ans(t).v;v[d.i]=t.labels[drag.k];change(t,v)}else move(task(d.id),+drag.i,+d.i)}drag=null})
document.addEventListener('dragend',()=>drag=null)
document.addEventListener('click',async ev=>{
 let a=ev.target.closest('[data-act]')?.dataset.act;if(!a||busy)return
 let [op,id,i,j]=a.split(':'),t=task(id)
 try{switch(op){
 case 'menu':app.classList.toggle('open');break
 case 'page':s.page=+id;app.classList.remove('open');render();save();scrollTo(0,0);break
 case 'jump':el(id).scrollIntoView();break
 case 'step':el('diagram'+id).innerHTML=diagram(chapters[id-1],+i);break
 case 'close':modal.close();break
 case 'move':move(t,+i,+j);break
 case 'check':case 'accept':check(t);break
 case 'see':if(!ans(t).show){dialog('Musterlösung anzeigen?',`<p>Möchten Sie es noch einmal selbst versuchen? Sie können Ihre Antwort nach dem Vergleich ändern.</p><div class="actions">${btn('close','Noch einmal versuchen','primary')}${btn('show:'+id,'Lösung anzeigen')}</div>`);break}
 case 'edit':ans(t).show=false;update(t);save();if(free(t))el(id).querySelector('textarea').focus();break
 case 'show':modal.close();ans(t).show=true;ans(t).seen=true;update(t);save();el(id).querySelector('.solution').scrollIntoView({block:'nearest'});break
 case 'rate':s.r[id]={n:+i,checked:!!s.r[id]?.checked};render();save();document.querySelector('[data-act="'+a+'"]').focus({preventScroll:true});break
 case 'tick':if(s.r[id]?.checked)delete s.r[id];else s.r[id].checked=true;render();save();break
 case 'gallery':gallery();break
 case 'buy':{
 let k=+id,scroll=modal.scrollTop
 if(!s.own.includes(k)){if(inventory[k][1]>stats(s).coins)return;s.own.push(k)}
 s.wear[slot(k)]=k;save();score();gallery();modal.scrollTop=scroll;break}
 case 'auth':auth(id);break
 case 'admin':confirmAdmin(id,i);break
 case 'refresh':await refresh();break
 case 'logout':busy=true;if(await flush()||confirm('Nicht gespeicherte Änderungen verwerfen und abmelden?')){clearTimeout(delay);await api('logout');modal.close();apply({role:'guest'})}busy=false;break
 case 'retry':modal.close();flush();break
 case 'reload':dirty=false;location.reload();break
 case 'pdf':if(!Object.keys(s.a).length&&!Object.keys(s.r).length){toast('Bitte bearbeiten Sie zunächst eine Aufgabe.');break}
 ;(await import('./pdf.js')).exportPDF(s,user);break
 case 'help':dialog('Hilfe & Daten',`<p>Bearbeiten Sie die Kapitel der Reihe nach. Unter jeder Aufgabe können Sie nach einer Rückfrage die Lösung öffnen. Bei Texten entscheiden Sie nach dem Vergleich selbst, ob Ihre Begründung passt.</p><p>AFB I · Wissen wiedergeben<br>AFB II · Wissen anwenden und Zusammenhänge erklären<br>AFB III · beurteilen und eigene Lösungen entwickeln</p><p>Als Gast arbeiten Sie nur in diesem Browser. Entfernen Sie den Gaststand an gemeinsam genutzten Geräten. In der Netlify-Fassung können Sie ein Konto erstellen. Mit Konto warten Sie vor dem Gerätewechsel auf „Gespeichert“ und melden sich ab. Bei vergessenem Passwort hilft Ihre Lehrkraft.</p><p>Im PDF stehen auch unfertige Antworten. Bewahren Sie es vertraulich auf.</p>${btn('wipe','Gaststand dieses Browsers löschen','danger')}`);break
 case 'wipe':if(confirm('Alle lokalen Gastantworten und XP unwiderruflich löschen?')){localStorage.removeItem('info12-complete-v1');if(guest())apply(user);modal.close()}break
 }}catch(err){busy=false;toast(err.message)}
})
if(offline)apply({role:'guest'});else api('me').then(apply).catch(()=>{apply({role:'guest'});toast('Gastmodus aktiv. Für Ihr Konto bitte neu anmelden.')})

modal.addEventListener('close',()=>{if(!modal.open)modal.replaceChildren()})
