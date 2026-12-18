import './build.js'
import {build} from 'esbuild'
import {readFileSync as file,writeFileSync} from 'node:fs'
const data=(name,mime)=>'data:'+mime+';base64,'+file('dist/'+name).toString('base64')
const css=file('dist/style.css','utf8').replace(/url\((n\d+\.woff2)\)/g,(_,name)=>'url('+data(name,'font/woff2')+')')
const sprite=file('dist/icons.svg','utf8').replace('<svg ','<svg style="position:absolute;width:0;height:0" ')
let src=file('app.js','utf8').replaceAll('icons.svg#','#').replace('src="rad.svg"','src="'+data('rad.svg','image/svg+xml')+'"')
const art=Object.fromEntries([1,4,5,6,7,8,9,10].map(i=>[i,data('art/image'+i+'.png','image/png')]))
src=src.replace('art/stage.webp',data('art/stage.webp','image/webp')).replace('art/image${c.art}.png','${offlineArt[c.art]}')
src='const offlineArt='+JSON.stringify(art)+';'+src
for(const x of ['font-license.txt','lucide.txt'])src=src.replace('href="'+x+'"','download="'+x+'" href="'+data(x,'text/plain')+'"')
const bundle=await build({stdin:{contents:src,resolveDir:process.cwd()},bundle:true,format:'iife',write:false,minify:true,legalComments:'inline',target:['es2020','safari15']})
let html=file('dist/index.html','utf8').replace(/<link rel="stylesheet".*?>/,()=>'<style>'+css+'</style>').replace('<body>',()=>'<body>'+sprite).replace(/<script.*?<\/script>/,()=>'<script>'+bundle.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')+'</script>')
writeFileSync('INFO12-Gastkurs.html',html)
