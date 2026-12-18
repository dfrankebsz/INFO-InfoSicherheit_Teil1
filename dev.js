import {BlobsServer} from '@netlify/blobs/server'
import {getStore} from '@netlify/blobs'
import {handle} from './netlify/functions/course.mjs'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import path from 'node:path'
const server=new BlobsServer({directory:'.dev-data',logger:()=>{}})
const {port}=await server.start()
const db=getStore({name:'info12-gesamt-v1',siteID:'dev',token:'dev',apiURL:'http://127.0.0.1:'+port,consistency:'strong'})
createServer(async(req,res)=>{
try{
 const url='http://127.0.0.1:4173'+req.url
 if(req.url==='/.netlify/functions/course'){
 let chunks=[];for await(let c of req)chunks.push(c)
 const r=await handle(new Request(url,{headers:req.headers,method:'POST',body:Buffer.concat(chunks)}),{ip:'local'},db,process.env.TEACHER_CODE,true)
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(await r.text());return
 }
 const file=path.basename(new URL(url).pathname)||'index.html'
 const raw=await readFile('dist/'+(req.url.startsWith('/art/')?'art/':'')+file)
 res.setHeader('content-type',({'js':'text/javascript','css':'text/css','webp':'image/webp','png':'image/png','svg':'image/svg+xml','woff2':'font/woff2'})[file.split('.').pop()]||'text/html');res.end(raw)
}catch{res.writeHead(404);res.end()}
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'))
