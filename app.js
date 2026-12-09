const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const S=$('#s'),T=$('#tst'),K='diddy0.v9';
const st={snd:1,hap:1,irm:'auto',ird:0,gh:1,sh:'',nfc:[],ir:[],sub:[],wf:[],fr:[],log:[],hs:{},rec:[],fav:[],
cat:'HORROR',stack:[{n:'boot'}]};
const save=()=>{try{localStorage.setItem(K,JSON.stringify({snd:st.snd,hap:st.hap,irm:st.irm,gh:st.gh,sh:st.sh,
nfc:st.nfc,ir:st.ir,sub:st.sub,wf:st.wf,fr:st.fr,hs:st.hs,rec:st.rec,fav:st.fav,cat:st.cat,
log:st.log.slice(-50)}))}catch(e){}};
try{const r=localStorage.getItem(K);if(r)Object.assign(st,JSON.parse(r))}catch(e){}

let ac;
const bp=(f=880,d=.06,t='square',g=.05)=>{if(!st.snd)return;try{ac=ac||new(AudioContext)();
const o=ac.createOscillator(),n=ac.createGain();o.type=t;o.frequency.value=f;o.connect(n);n.connect(ac.destination);
n.gain.setValueAtTime(g,ac.currentTime);n.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);
o.start();o.stop(ac.currentTime+d+.02)}catch(e){}};
const vb=p=>{if(st.hap&&navigator.vibrate)navigator.vibrate(p)};
let sT;
const sSt=(t,b)=>{const e=$('#st');e.textContent=(b?'✕ ':'ⓘ ')+t;e.classList.toggle('bad',!!b);
clearTimeout(sT);sT=setTimeout(()=>{e.textContent='ⓘ READY.';e.classList.remove('bad')},2500)};
const tst=(m,b)=>{T.textContent=m;T.style.borderColor=b?'#ff5b3b':'';T.style.color=b?'#ff5b3b':'';
T.classList.add('on');setTimeout(()=>T.classList.remove('on'),1200);sSt(m,b)};
const lg=(m,b)=>{st.log.push({t:new Date().toLocaleTimeString('nl-NL',{hour12:0}),m,b});
if(st.log.length>120)st.log.shift();save()};

function ex(h,l,o={}){const r=o.ok??.85,ms=o.ms??1000,tool=o.tool;return new Promise(res=>{
if(!h)return res(1);h.innerHTML=`<div class="ex"><div class="et">${l}</div><div class="br"><i></i></div>
<div class="es">BEZIG…</div></div>`;
const f=h.querySelector('.br i'),e=h.querySelector('.es');let p=0;const sp=100/Math.max(1,ms/40);
const iv=setInterval(()=>{p=Math.min(100,p+sp);f.style.width=p+'%'},40);
setTimeout(()=>{clearInterval(iv);f.style.width='100%';const ok=Math.random()<r;
h.querySelector('.ex').classList.add(ok?'ok':'bad');
e.textContent=ok?'✓ GESLAAGD':'✕ NIET GESLAAGD';
if(ok){bp(1200,.05);bp(1700,.07,'square',.04);vb(16)}else{bp(200,.2,'sawtooth',.05);vb([40,60,40])}
sSt(l+' '+(ok?'GESLAAGD':'MISLUKT'),!ok);lg(l+' → '+(ok?'ok':'fail'),!ok);
if(tool){st.hs[tool]=(st.hs[tool]||[]).concat([ok]).slice(-8);save()}res(ok)},ms)})}

const hx=n=>Array.from({length:n},()=>'0123456789ABCDEF'[Math.floor(Math.random()*16)]).join('');
const pk=a=>a[Math.floor(Math.random()*a.length)],rd=(a,b)=>a+Math.random()*(b-a);
const hb=t=>{const h=st.hs[t];return h&&h.length?`<div class="hs">${h.slice().reverse()
.map(x=>`<span class="${x?'':'bad'}">${x?'✓':'✕'}</span>`).join('')}</div>`:''};
const B=(a,l,c='',e='')=>`<button class="b ${c}" data-a="${a}" ${e}>${l}</button>`;
const lv=v=>`<div class="br" style="margin-top:5px"><i style="width:${v}%"></i></div>`;

const DOL=["..............##..........",".............####.........","............######........",
"...........########.......","..........###..######.....",".........###....######....","........###......#####....",
".......###........####....","..#...###..........###....",".###.###............##....",".########............#....",
"..######..................","...#####..................","....#####.................",".....######...............",
"......#######.............",".......########...........","........#########.........",".........#########........",
"..........#######.........","...........#####..........","............###..........."];
const dol=p=>{let r='';DOL.forEach((w,y)=>[...w].forEach((c,x)=>{if(c==='#')
r+=`<rect x="${x*p}" y="${y*p}" width="${p}" height="${p}" fill="currentColor"/>`}));
return `<svg class="dol" viewBox="0 0 ${DOL[0].length*p} ${DOL.length*p}" width="${DOL[0].length*p}"
height="${DOL.length*p}" shape-rendering="crispEdges">${r}</svg>`};

const I={sub:'<rect x="5" y="4" width="2" height="7"/><rect x="3" y="1" width="2" height="2"/><rect x="7" y="1" width="2" height="2"/>',
nfc:'<rect x="2" y="3" width="2" height="6"/><rect x="5" y="1" width="2" height="10"/><rect x="8" y="2" width="2" height="8"/>',
ir:'<rect x="1" y="5" width="2" height="2"/><rect x="4" y="3" width="2" height="6"/><rect x="7" y="1" width="2" height="10"/>',
wifi:'<rect x="5" y="8" width="2" height="2"/><rect x="2" y="5" width="8" height="2"/><rect x="4" y="2" width="4" height="2"/>',
bt:'<rect x="5" y="1" width="2" height="10"/><rect x="5" y="1" width="4" height="2"/><rect x="5" y="9" width="4" height="2"/>',
rfid:'<rect x="1" y="2" width="10" height="8"/>',ib:'<rect x="3" y="1" width="6" height="10"/>',
hid:'<rect x="1" y="3" width="10" height="6"/>',gpio:'<rect x="1" y="1" width="3" height="3"/><rect x="8" y="1" width="3" height="3"/><rect x="1" y="8" width="3" height="3"/><rect x="8" y="8" width="3" height="3"/>',
cast:'<rect x="1" y="1" width="10" height="7"/><rect x="4" y="9" width="4" height="2"/>',
trace:'<rect x="5" y="1" width="2" height="6"/><rect x="3" y="6" width="6" height="5"/>',
voice:'<rect x="1" y="4" width="2" height="4"/><rect x="4" y="2" width="2" height="8"/><rect x="7" y="3" width="2" height="6"/>',
sher:'<rect x="1" y="1" width="7" height="7"/><rect x="7" y="7" width="2" height="2"/><rect x="9" y="9" width="2" height="2"/>',
set:'<rect x="1" y="2" width="10" height="2"/><rect x="1" y="5" width="10" height="2"/><rect x="1" y="8" width="10" height="2"/>',
sys:'<rect x="1" y="2" width="10" height="2"/><rect x="1" y="6" width="10" height="2"/>',
about:'<rect x="1" y="1" width="10" height="10"/>',
qr:'<rect x="1" y="1" width="4" height="4"/><rect x="7" y="1" width="4" height="4"/><rect x="1" y="7" width="4" height="4"/><rect x="8" y="8" width="3" height="3"/>',
lan:'<rect x="1" y="1" width="10" height="3"/><rect x="1" y="6" width="10" height="3"/>',
tv:'<rect x="1" y="1" width="10" height="7"/><rect x="4" y="9" width="4" height="2"/>',
fr:'<rect x="1" y="2" width="4" height="4"/><rect x="7" y="6" width="4" height="4"/>',
bolt:'<rect x="5" y="1" width="2" height="5"/><rect x="3" y="5" width="4" height="2"/><rect x="4" y="7" width="2" height="4"/>'};
const ic=n=>`<svg viewBox="0 0 12 12" fill="currentColor">${I[n]||''}</svg>`;

let A={},mapI=null,R=[],sel=0;
const ps=()=>{try{history.pushState({},'')}catch(e){}};
const go=(n,p)=>{st.stack.push({n,p});ps();render()};
const bk=()=>{if(st.stack.length>1){st.stack.pop();render()}else sSt('HOOFDSCHERM')};
function render(){if(mapI){try{mapI.remove()}catch(e){}mapI=null}
const t=st.stack[st.stack.length-1],sc=SC[t.n](t.p);
A=sc.a||{};S.innerHTML=sc.h;S.scrollTop=0;sel=0;R=$$('.cd,.b',S);
if(R[0])R[0].classList.add('sel');if(sc.m)sc.m()}

S.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;
const f=A[el.dataset.a];if(f){e.preventDefault();vb(8);f.call(A,el,e)}});
let lp;
S.addEventListener('pointerdown',e=>{const el=e.target.closest('[data-fav]');if(!el)return;
lp=setTimeout(()=>{const k=el.dataset.fav;st.fav=st.fav.includes(k)?st.fav.filter(x=>x!==k):st.fav.concat(k);
save();vb(20);tst(st.fav.includes(k)?'★ VAST':'LOS');render()},500)});
['pointerup','pointercancel','pointermove'].forEach(v=>S.addEventListener(v,()=>clearTimeout(lp)));
$('#bk').onclick=()=>{vb(8);bk()};
$('#lgb').onclick=()=>{vb(8);go('log')};
window.addEventListener('popstate',()=>{if(st.stack.length>1){st.stack.pop();render();ps()}});
function mv(d){if(!R.length){S.scrollBy({top:d*100,behavior:'smooth'});return}
R[sel]?.classList.remove('sel');sel=(sel+d+R.length)%R.length;R[sel].classList.add('sel');
R[sel].scrollIntoView({block:'nearest'});bp(900,.02,'square',.03)}
function okS(){if(R[sel]){vb(8);R[sel].click()}else sSt('GEEN SELECTIE')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(!b)return;
const d=b.dataset.n;vb(8);
if(d==='u')mv(-1);else if(d==='d')mv(1);else if(d==='o')okS();else bk()});
document.addEventListener('keydown',e=>{if(e.key==='ArrowUp'){e.preventDefault();mv(-1)}
else if(e.key==='ArrowDown'){e.preventDefault();mv(1)}
else if(e.key==='Enter'){e.preventDefault();okS()}else if(e.key==='Escape')bk()});

function openSher(){const fb='https://play.google.com/store/apps?q=sherlock';
location.href=st.sh||('intent://#Intent;scheme=sherlock;package=com.sherlock.social;S.browser_fallback_url='
+encodeURIComponent(fb)+';end');tst('SHERLOCK')}
