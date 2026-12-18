import {build} from 'esbuild'
import {cpSync,rmSync,copyFileSync,writeFileSync} from 'node:fs'
import * as icons from 'lucide'
rmSync('dist',{recursive:true,force:true})
cpSync('public','dist',{recursive:true})
copyFileSync('node_modules/lucide/LICENSE','dist/lucide.txt')
for(const i of [400,700,800,900])copyFileSync('node_modules/@fontsource/nunito-sans/files/nunito-sans-latin-'+i+'-normal.woff2','dist/n'+i+'.woff2')
copyFileSync('node_modules/@fontsource/nunito-sans/LICENSE','dist/font-license.txt')
const names='Bike ShieldCheck LockKeyhole MapPin Route Scale GraduationCap BookOpen BookOpenCheck Check CheckCircle ChevronRight ChevronLeft ChevronDown X Menu ShoppingBag PawPrint UserRound LogIn LogOut Download Star Sparkles Trophy ClipboardCheck Lightbulb Heart ArrowRight ArrowUp ArrowDown GripVertical Eye RefreshCw Cloud CloudOff Shield ExternalLink Search Lock KeyRound Trash2 Users Library Flag BookMarked Settings FileText AlertCircle Award Medal Zap Target Mail Info Compass Database RotateCcw'.split(' ')
const svg=names.map(n=>'<symbol id="'+n+'" viewBox="0 0 24 24">'+icons[n].map(([tag,atts])=>'<'+tag+' '+Object.entries(atts).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</symbol>').join('')
writeFileSync('dist/icons.svg','<svg xmlns="http://www.w3.org/2000/svg">'+svg+'</svg>')
await build({entryPoints:['app.js'],outdir:'dist',bundle:true,format:'esm',splitting:true,target:['es2020','safari15'],minify:true})
