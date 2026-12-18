import {jsPDF} from 'jspdf'
import {chapters,skills,units} from './data.js'
import {free,one,multi,order,done} from './model.js'
export function exportPDF(s,user){
 let d=new jsPDF(),y=0
 function page(){if(y)d.addPage();y=26;d.setTextColor('#14574c').setFontSize(10).text('DATENWERK   /   INFORMATIK 12',18,15);d.text(String(d.getNumberOfPages()),192,15,{align:'right'})}
 function line(text,size=11,b=false){
 d.setFont('helvetica',b?'bold':'normal').setFontSize(size)
 for(let row of d.splitTextToSize(String(text).replace(/\*\*/g,'').replace(/→/g,' > ').replace(/[„“”]/g,'"'),171)){
 if(y>278)page()
 d.setFontSize(size).setTextColor(b?'#14574c':'#233541').text(row,18,y);y+=size*.47
 }y+=2
 }
 page();line('Informationssicherheit · Lernjournal',19,true)
 line(user.nick?user.nick+' / '+user.cls:'Gast')
 for(let c of chapters){
 let list=c.items.filter(t=>s.a[t.id]);if(!list.length)continue
 if(y>243)page()
 line(units[c.unit]+' / '+c.n+'   '+c.title,15,true)
 for(let t of list){
 if(y>248)page()
 let a=s.a[t.id],v=a.v
 line(t.id+'  '+(t.subtitle?t.subtitle+' · ':'')+t.title,12,true)
 if(free(t))line(v||'(leer)')
 else if(one(t)||multi(t))line(v.join('\n')||'(keine Auswahl)')
 else v.forEach((x,i)=>line((order(t)?(i+1)+'. ':t.options[i]+' > ')+(x||'(offen)')))
 line((done(t,s)?free(t)?'Selbst bestätigt':'Richtig':a.wrong?'Noch nicht richtig':'Offen')+(a.seen?' · Lösung angesehen':''),9,true);y+=4
 }
 }
 if(Object.keys(s.r).length){line('Selbstcheck',15,true);skills.forEach((x,i)=>{if(s.r[i])line(x+'  '+s.r[i].n+'/5'+(s.r[i].checked?' (erledigt)':''))})}
 d.save('Datenwerk-Lernjournal.pdf')
}
