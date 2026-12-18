export function pet([i,b,h],size=54){
 let bg=['#bdecbd','#ffcdac','#ded4ff','#a5dafa','#ffe073'][b-6]
 let col=['#fd8b42','#aa91e4','#fafafa','#ba8262','#82ccdc','#81cf68'][i]
 let ear=i===2?'<circle cx="26" cy="40" r="12"/><circle cx="74" cy="40" r="12"/>':i===5?'<circle cx="30" cy="44" r="14"/><circle cx="70" cy="44" r="14"/>':i===4?'<path d="M50 42V23"/><circle cx="50" cy="23" r="5" fill="#ffc346"/>':'<path d="M19 54L18 24Q22 21 41 39M59 39Q78 21 82 24L81 54" />'
 return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 100 100"><circle cx="50" cy="50" r="49" fill="'+bg+'"/><g stroke="#193637" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round" fill="'+(i===2?'#203636':col)+'">'+ear+'<rect x="17" y="34" width="66" height="51" rx="'+(i===4?11:24)+'" fill="'+col+'"/>'+
 (i===0?'<path fill="#fff6da" stroke="none" d="M19 56Q38 50 50 71Q62 50 81 56Q83 84 50 83Q17 84 19 56"/>':i===2||i===3?'<g fill="'+(i===2?'#24383f':'#fff3d8')+'" stroke="none"><circle cx="35" cy="56" r="13"/><circle cx="65" cy="56" r="13"/></g>':'')+
 '<g fill="'+(i===2?'white':'#152b30')+'" stroke="none"><ellipse cx="35" cy="56" rx="4" ry="5"/><ellipse cx="65" cy="56" rx="4" ry="5"/></g><path d="M44 69Q50 76 56 69" fill="none"/><path d="M25 66h5m40 0h5" stroke="#ed8a85"/>'+
 (h===12?'<path fill="#ff6a47" d="M23 39Q28 9 58 16Q74 19 78 39Z"/><path d="M45 39h41" stroke-width="7"/>':h===13?'<path fill="#ffcf4a" d="M30 35L23 14 39 22 50 7 61 22 77 14 70 35Z"/>':h===14?'<path fill="#8d7ce0" d="M19 37L29 32 49 5 69 14 56 16 72 32 81 37Z"/>':'')+'</g></svg>'
}
