import test from 'node:test'
import assert from 'node:assert/strict'
import {chapters,tasks,skills} from '../data.js'
import {right,valid,blank,free,stats} from '../model.js'
import {handle} from '../netlify/functions/course.mjs'
import {BlobsServer} from '@netlify/blobs/server'
import {getStore} from '@netlify/blobs'
import {mkdtemp,rm} from 'node:fs/promises'
test('Kursstruktur und Lösungsschlüssel',()=>{
 const s=blank()
 assert.equal(tasks.length,192);assert.equal(skills.length,26)
 for(let c of [0,1,2].map(k=>({items:chapters.filter(c=>c.unit===k).flatMap(c=>c.items)}))){
 assert.deepEqual([1,2,3].map(l=>c.items.filter(t=>t.level===l).length/c.items.length),[.25,.5,.25])
 for(let t of c.items){
 assert.ok(!t.bonus||t.level>=2)
 assert.ok(t.title&&t.why&&!s.a[t.id])
 if(!free(t)){
 assert.ok(right(t,t.answers))
 assert.ok(!right(t,t.answers.slice(1)))
 if(['Eine Antwort','Mehrfachwahl','Reihenfolge'].includes(t.type))assert.ok(t.answers.every(a=>t.options.includes(a)))
 else assert.equal(t.options.length,t.answers.length)
 }
 s.a[t.id]={done:true,earned:true,v:free(t)?'Eigener Text':t.answers}
 }
 }
 assert.ok(valid(s));assert.equal(stats(s).count,192);assert.equal(stats(s).xp,4125)
})
test('Konten, Klassen, Konflikte, Passwortwechsel und Löschfunktionen',async()=>{
 const directory=await mkdtemp('./.test-')
 const server=new BlobsServer({directory,logger:()=>{}})
 const {port}=await server.start()
 try{
 const db=getStore({name:'datenwerk-test',siteID:'test',token:'test',apiURL:'http://127.0.0.1:'+port,consistency:'strong'})
 const code='test-only-credential',login={cls:'12 C',nick:'Luchs',password:'Test-1234567'}
 function client(){
 let cookie=''
 return async(op,data={},status=200)=>{
 const origin='https://example.test'
 const res=await handle(new Request(origin+'/api',{method:'POST',headers:{origin,'x-datenwerk':'1','content-type':'application/json',cookie},body:JSON.stringify({op,...data})}),{ip:'test'},db,code)
 const body=await res.json();assert.equal(res.status,status,op+' '+(body.error||''))
 if(res.headers.has('set-cookie'))cookie=res.headers.get('set-cookie').split(';')[0]
 return body
 }
 }
 let a=client(),b=client(),admin=client(),other=client()
 await a('register',{...login,cls:''},400)
 let u=await a('register',login)
 await a('list',{},403)
 await b('login',{...login,cls:'12D'},403)
 await b('login',login)
 let state=blank();state.page=4
 await a('save',{rev:u.rev,state})
 assert.equal((await b('me')).state.page,4)
 await b('save',{rev:u.rev,state},409)
 await admin('teacher',{cls:'12C',password:'invalid'},403)
 await admin('teacher',{cls:'12C',password:code})
 await other('teacher',{cls:'12D',password:code})
 assert.equal((await other('list')).users.length,0)
 let target=login.nick
 await other('remove',{target},404)
 assert.equal((await admin('list')).users.length,1)
 let {temporary}=await admin('password',{target})
 await a('me',{},401)
 let tmp=await b('login',{...login,password:temporary})
 assert.equal(tmp.state,null)
 await b('save',{rev:tmp.rev,state},403)
 assert.equal((await b('change',{password:'ganz-neu-123'})).state.page,4)
 await admin('reset',{target});assert.equal((await b('me')).state.page,1)
 await b('save',{rev:(await b('me')).rev,state})
 await admin('clear',{confirm:'12D'},400)
 await admin('clear',{confirm:'12C'});assert.equal((await b('me')).state.page,1)
 await admin('remove',{target});await b('me',{},401)
 assert.equal((await admin('list')).users.length,0)
 }finally{await server.stop();await rm(directory,{recursive:true,force:true})}
})
