const keys='QWEASDZXC',reflect=s=>[...s].map(c=>'EWQDSACXZ'[keys.indexOf(c)]).join(''),el=id=>document.getElementById(id);
let path='',guess='',hidden=false;
function update(){
 const answer=reflect(path),shown=hidden?guess:answer;
 el('trail').value=path||'·';el('mirror').value=hidden?guess+'·'.repeat(path.length-guess.length):shown||'·';
 el('cover').disabled=!path;el('cover').textContent=hidden?'Show the answer':'Cover the answer';
 el('example').disabled=hidden;el('undo').disabled=!(hidden?guess:path);
 for(const id of ['left','right']){
  const active=(id==='left')!==hidden,seq=id==='left'?path:shown;
  for(const b of el(id).children){b.disabled=!active||seq.length>=(hidden?path.length:8);b.className=seq.endsWith(b.textContent)?'last':seq.includes(b.textContent)?'mark':''}
 }
 el('status').textContent=hidden?(guess.length<path.length?'Your turn. Enter the reflection on the right.':guess===answer?'A perfect reflection! Clear to switch players.':'Check the outer columns. Undo a letter or reveal the answer.'):(path?'The dark key marks the last step. Add a letter or cover the reflection.':'Tap a key or use the QWE, ASD and ZXC rows on your keyboard.')
}
function play(k){if(hidden){if(guess.length<path.length)guess+=k}else if(path.length<8)path+=k;update()}
for(const id of ['left','right'])for(const k of keys){const b=document.createElement('button');b.textContent=k;b.onclick=()=>play(k);el(id).append(b)}
el('example').onclick=()=>{path='QWSDC';update()};
el('reset').onclick=()=>{path=guess='';hidden=false;update()};
el('cover').onclick=()=>{hidden=!hidden;guess='';update()};
el('undo').onclick=()=>{if(hidden)guess=guess.slice(0,-1);else path=path.slice(0,-1);update()};
document.addEventListener('keydown',e=>{if(!e.repeat&&!e.metaKey&&!e.altKey&&!e.ctrlKey&&e.key.length===1&&keys.includes(e.key.toUpperCase()))play(e.key.toUpperCase())});
update();
