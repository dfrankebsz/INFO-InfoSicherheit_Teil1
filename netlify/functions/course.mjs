import {getStore} from '@netlify/blobs'
import {randomBytes,createHmac,createHash,timingSafeEqual,scrypt} from 'node:crypto'
import {promisify} from 'node:util'
import {blank,valid,stats} from '../../model.js'
const random=()=>randomBytes(32).toString('hex')
const digest=x=>createHash('sha256').update(x).digest('hex')
const equal=(x,y)=>typeof x==='string'&&typeof y==='string'&&timingSafeEqual(Buffer.from(digest(x)),Buffer.from(digest(y)))
const derive=async(p,s)=>(await promisify(scrypt)(p,s,64,{N:32768,r:8,p:3,maxmem:67108864})).toString('hex')
function check(ok,error='Angaben prüfen.',status=400){if(!ok)throw Object.assign(new Error(error),{status})}
function who(v,cls=false){
 let a=typeof v==='string'?v.normalize('NFC').trim():''
 check(/^[\p{L}\p{N}][\p{L}\p{N}_ .-]{0,29}$/u.test(a)&&(cls||a.length>=2),cls?'Klasse fehlt oder enthält Sonderzeichen.':'Nickname mit 2 bis 30 Zeichen eingeben.')
 return cls?a.replace(/\s+/g,'').toUpperCase():a
}
const prefix=c=>'users-'+digest(c)+'-'
const key=(c,n)=>prefix(c)+digest(n.toLowerCase())
const expired='Bitte melden Sie sich erneut an.'
const clash='Der gespeicherte Stand hat sich geändert. Laden Sie den Kurs neu.'
const sign=(v,s)=>createHmac('sha256',s).update(v).digest('hex')
const read=(db,k)=>db.getWithMetadata(k,{type:'json'})
async function write(db,k,v,old){let x=await db.setJSON(k,v,old?{onlyIfMatch:old.etag}:{onlyIfNew:true});check(x.modified,clash,409)}
async function limit(db,k,cap){
 k='limits/'+digest(k)
 for(let i=0;i<6;i++){
 let old=await read(db,k),d=old?.data
 if(!d||d.until<Date.now())d={until:Date.now()+600000,count:0}
 check(d.count<cap,'Zu viele Anmeldeversuche. Bitte später erneut versuchen.',429)
 let r=await db.setJSON(k,{...d,count:d.count+1},old?{onlyIfMatch:old.etag}:{onlyIfNew:true})
 if(r.modified)return
 }
 check(false,'Bitte versuchen Sie die Anmeldung erneut.',429)
}
async function credentials(p){
 check(typeof p==='string'&&p.length<=128&&p.trim().length>=10,'Bitte ein Passwort mit 10 bis 128 Zeichen wählen.')
 const salt=random();return {salt,hash:await derive(p,salt),secret:random()}
}
export async function handle(request,ctx,db,code,local=false){
 const h={'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}
 const reply=(v,status=200)=>new Response(JSON.stringify(v),{headers:h,status})
 const name=local?'dw':'__Host-info12gesamt'
 function cookie(v,age){h['Set-Cookie']=name+'='+v+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+age+(local?'':'; Secure')}
 function issue(cls,nick,sec,teacher=false){
 const age=teacher?14400:604800
 const v=Buffer.from(JSON.stringify({cls,nick,teacher,exp:Date.now()+age*1000})).toString('base64url')
 cookie(v+'.'+sign(v,sec),age)
 }
 const login=u=>reply({role:'student',cls:u.cls,nick:u.nick,rev:u.rev,must:!!u.must,state:u.must?null:u.state})
 try{
 check(request.method==='POST'&&request.headers.get('x-datenwerk')==='1'&&request.headers.get('content-type')?.startsWith('application/json')&&request.headers.get('origin')===new URL(request.url).origin,'Ungültige Anfrage.',403)
 const raw=await request.text();check(raw.length<1200000,'Zu viele Daten.')
 const b=JSON.parse(raw),op=b.op
 if(op==='logout'){cookie('',0);return reply({})}
 if(['register','login','teacher'].includes(op)){
 const cls=who(b.cls,true)
 if(op==='teacher'){
 await limit(db,'teacher/'+ctx.ip,18)
 check(code&&code.length>=12,'Lehrkraft-Code ist noch nicht sicher eingerichtet.',503)
 check(equal(code,b.password),'Code nicht korrekt.',403)
 issue(cls,'',code,true);return reply({cls,role:'teacher'})
 }
 let nick=who(b.nick),k=key(cls,nick)
 await limit(db,'ip/'+ctx.ip+'/'+digest(k)[0],45)
 await limit(db,k,24)
 let old=await read(db,k),u=old?.data
 if(op==='register'){
 check(!old,'Dieser Nickname ist in der Klasse bereits vergeben.',409)
 u={cls,nick,...await credentials(b.password),rev:random(),state:blank()}
 await write(db,k,u)
 }else{
 check(typeof b.password==='string'&&b.password.length<=128)
 const candidate=await derive(b.password,u?.salt||random())
 check(u&&equal(candidate,u.hash)&&(!u.must||u.until>Date.now()),'Zugangsdaten stimmen nicht oder das Startpasswort ist abgelaufen.',403)
 }
 issue(cls,u.nick,u.secret);return login(u)
 }
 let token=request.headers.get('cookie')?.split(/;\s*/).find(x=>x.startsWith(name+'='))?.slice(name.length+1)
 if(!token&&op==='me')return reply({role:'guest'})
 check(token,expired,401)
 let [v,sig]=token.split('.'),session
 try{session=JSON.parse(Buffer.from(v,'base64url'))}catch{check(false,expired,401)}
 check(session?.exp>Date.now()&&typeof session.cls==='string'&&typeof session.nick==='string',expired,401)
 const {cls,nick,teacher}=session
 if(teacher){
 check(code?.length>=12&&equal(sign(v,code),sig),expired,401)
 if(op==='me')return reply({role:'teacher',cls})
 if(op==='list'||op==='clear'){
 const blobs=(await db.list()).blobs.filter(item=>item.key.startsWith(prefix(cls)))
 let users=[]
 for(let i=0;i<blobs.length;i+=8){
 await Promise.all(blobs.slice(i,i+8).map(async item=>{
 let old=await read(db,item.key);if(!old)return
 const u=old.data
 if(op==='clear'){check(b.confirm===cls);u.state=blank();u.rev=random();await write(db,item.key,u,old)}
 users.push({nick:u.nick,...stats(u.state),must:!!u.must})
 }))
 }
 return reply({users:users.sort((a,b)=>a.nick.localeCompare(b.nick,'de'))})
 }
 const k=key(cls,who(b.target)),old=await read(db,k);check(old,'Konto nicht gefunden.',404)
 if(op==='remove'){await db.delete(k);return reply({})}
 let u=old.data
 if(op==='reset'){u.state=blank();u.rev=random();await write(db,k,u,old);return reply({})}
 if(op==='password'){
 const temporary=randomBytes(12).toString('base64url')
 Object.assign(u,await credentials(temporary),{must:true,until:Date.now()+86400000,rev:random()})
 await write(db,k,u,old);return reply({temporary})
 }
 check(false)
 }
 const k=key(cls,nick),old=await read(db,k),u=old?.data
 check(u&&equal(sign(v,u.secret),sig),expired,401)
 if(op==='me')return login(u)
 if(op==='change'){
 check(u.must&&u.until>Date.now(),expired,401)
 const cred=await credentials(b.password)
 check(!equal(await derive(b.password,u.salt),u.hash),'Bitte ein anderes Passwort wählen.')
 Object.assign(u,cred,{must:false,rev:random()});delete u.until
 await write(db,k,u,old);issue(cls,nick,u.secret);return login(u)
 }
 check(!u.must&&op==='save','Nicht zulässig.',403)
 check(u.rev===b.rev,clash,409);check(valid(b.state),'Eingaben prüfen.')
 u.state=b.state;u.rev=random();await write(db,k,u,old);return reply({rev:u.rev})
 }catch(e){return reply({error:e.status?e.message:'Speicherung nicht erreichbar. Bitte erneut versuchen.'},e.status||500)}
}
export default async(req,ctx)=>handle(req,ctx,getStore({name:'info12-gesamt-v1',consistency:'strong'}),process.env.TEACHER_CODE)
