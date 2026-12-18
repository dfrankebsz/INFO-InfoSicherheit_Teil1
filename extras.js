export function scene(n,index){
 if(n===4){
 const labels=['21 °C','Gerät A','A · Kim']
 return `<svg role="img" aria-label="Fiktive Karte des Marktplatzes mit der Angabe ${labels[index]}" viewBox="0 0 540 174" class="scene">
 <rect width="540" height="174" fill="#d5edde"/>
 <path d="M-12 44L119 7 172 171M283 0L331 174M408 174L466 -10M0 148L554 49" stroke="white" stroke-width="19" fill="none"/>
 <path d="M-15 93Q137 30 302 64T570 4" stroke="#88cae3" stroke-width="20" fill="none"/>
 <path d="M30 46L92 28 99 53 37 69ZM370 122L406 119 407 150 371 150ZM195 13H255V42H195Z" fill="#89b8a5"/>
 <circle r="23" cx="239" cy="106" fill="#fff"/><path d="M239 111Q198 59 239 56Q280 59 239 111" fill="#ec663a"/><circle cx="239" cy="76" r="7" fill="white"/>
 <g font-size="18" font-weight="800" text-anchor="middle" fill="#174941"><text x="239" y="146">Marktplatz</text><rect x="273" y="36" width="116" height="38" fill="#164b41" rx="12"/><text x="331" y="61" fill="white">${labels[index]}</text></g></svg>`
 }
 if(n===6)return '<div class="screen"><small>RADWERK · ANZEIGE IM FOYER</small><strong>'+['Kim Lenz · 39 € offen · Rad bereit','Abholung F 24 · Rad bereit','Bitte fragen Sie am Tresen nach.'][index]+'</strong></div>'
 return ''
}
