const $one=s=>document.querySelector(s)
const stillNames=['창밖','비','미소','약속','이별']
const lettering=['SAKUYA','REI','MINATO','AKI','KANAME','TOYA']
const drift=document.createElement('div')
drift.className='drift';drift.ariaHidden='true'
drift.innerHTML='<div class="legend">SAKUYA</div>'+Array.from({length:17},(_,i)=>'<i style="left:'+i*6+'%;animation-delay:-'+(i*5.4%13)+'s;animation-duration:'+(9+i%7)+'s"></i>').join('')+
'<div class="moth"><svg viewBox="-35 -30 70 60"><defs><path id="wing" d="M0 4 Q-9 -17 -30 -24 Q-36 -6 -17 3 Q-30 8 -18 19 Q-8 25 0 4 M0 4 L-28 -20 M0 4 Q-17 -1 -29 -10 M0 4 L-17 16"/></defs><use href="#wing"/><use href="#wing" transform="scale(-1 1)"/></svg></div>'
cover.insertBefore(drift,cover.querySelector('article'))
let raf=0
cover.addEventListener('pointermove',e=>{
 if(raf||motionOff.matches||!onCover()||e.pointerType==='touch')return
 raf=requestAnimationFrame(()=>{
 raf=0
 const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5
 for(const [el,d] of [[film,-32],[mark,17],[drift,55]])el.style.translate=x*d+'px '+y*d+'px'
 })
})
cover.onpointerleave=()=>{for(const el of [film,mark,drift])el.style.translate=''}
function cut(el){
 if(motionOff.matches)return
 el.animate([{clipPath:'polygon(0 0,0 0,0 100%,0 100%)',filter:'brightness(2)'},{clipPath:'polygon(0 0,130% 0,100% 100%,0 100%)',filter:'brightness(1)'}],{duration:630,easing:'cubic-bezier(.16,.75,.3,1)'})
}
function changeSceneFX(i){
 const name=drift.querySelector('.legend')
 name.textContent=lettering[i]
 if(motionOff.matches)return
 const old=document.createElement('canvas')
 if(film.videoWidth){
 old.width=film.videoWidth;old.height=film.videoHeight
 old.getContext('2d').drawImage(film,0,0)
 old.style.cssText='position:absolute;pointer-events:none;object-fit:cover;left:'+film.offsetLeft+'px;top:'+film.offsetTop+'px;width:'+film.offsetWidth+'px;height:'+film.offsetHeight+'px;object-position:'+getComputedStyle(film).objectPosition
 film.after(old)
 old.animate([{clipPath:'polygon(-35% 0,100% 0,100% 100%,-65% 100%)'},{clipPath:'polygon(135% 0,135% 0,105% 100%,105% 100%)'}],{duration:650,easing:'ease-in-out'}).onfinish=()=>old.remove()
 }
 name.animate([{opacity:0,translate:'12% 0'},{opacity:1,translate:'0 0'}],{duration:800})
 const slash=document.createElement('div');slash.className='slash';drift.append(slash);slash.onanimationend=()=>slash.remove()
}
function album(i){
 const holder=document.createElement('section');holder.className='memories'
 holder.innerHTML='<h3>장면 기록　<small>STILLS / 05</small></h3><div>'+stillNames.map((s,j)=>'<button onclick="inspectArt(this.firstChild.src,this.firstChild.alt)"><img loading="lazy" src="still'+i+j+'.webp" alt="'+names[i]+' · '+s+'"><span>'+s+'</span></button>').join('')+'</div>'
 inside.querySelector('.row').after(holder)
 cut(stage);stage.insertAdjacentHTML('beforeend','<div class="stageName" aria-hidden="true">'+lettering[i]+'</div>')
}
function pair(i,k){
 const pics=document.createElement('div');pics.className='pair'
 pics.innerHTML=[i,k].map((n,j)=>'<img src="still'+n+j+'.webp" alt="'+names[n]+'">').join('')
 reading.prepend(pics);cut(pics)
 if(!motionOff.matches)inside.querySelector('.edge[aria-pressed=true] .wire').animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:540})
}
function reader(){
 const docs=[...inside.querySelectorAll(':scope>details')]
 docs.forEach((doc,i)=>{
 const row=document.createElement('div');row.className='leafNav'
 row.innerHTML='<button '+(i?'':'disabled')+'>← 이전 문서</button><small>0'+(i+1)+' / 0'+docs.length+'</small><button '+(i===docs.length-1?'disabled':'')+'>다음 문서 →</button>'
 doc.append(row)
 row.querySelectorAll('button').forEach((b,j)=>b.onclick=()=>{
 const target=docs[i+(j?1:-1)];doc.open=false
 if(!target.classList.contains('lock'))target.open=true
 target.scrollIntoView({block:'center'});target.querySelector('summary').focus({preventScroll:true})
 })
 doc.ontoggle=()=>{
 if(!doc.open)return
 docs.forEach(d=>{if(d!==doc)d.open=false})
 if(!motionOff.matches)doc.animate([{transform:'perspective(950px) rotateY(-67deg)',opacity:.2},{transform:'perspective(950px) rotateY(0)',opacity:1}],{duration:550,easing:'ease-out'})
 doc.scrollIntoView({block:'start'})
 }
 })
}
function liveID(){
 if(!document.getElementById('liveID'))profile.insertAdjacentHTML('beforebegin','<div id="liveID"><small>BABEL　 /　 PERSONNEL ID</small><strong></strong><span></span><b>임시</b></div>')
 const id=document.getElementById('liveID')
 id.querySelector('strong').textContent=data[0]||'이름 미입력'
 id.querySelector('span').textContent=[data[2],data[3],data[1],data[15]].filter(Boolean).join('  ·  ')||'소속 및 역할 미등록'
 const ok=!!(data[0]&&data[2]&&data[3])
 id.querySelector('b').textContent=ok?'등록':'임시';id.classList.toggle('valid',ok)
}
let fxAudio
document.addEventListener('click',e=>{
 if(song.paused||!e.target.closest('button,summary'))return
 try{
 const a=fxAudio??=new AudioContext(),t=a.currentTime,g=a.createGain(),o=a.createOscillator()
 const paper=!!e.target.closest('summary,.leafNav'),seal=!!e.target.closest('.red')
 o.frequency.value=seal?150:paper?420:890;o.frequency.exponentialRampToValueAtTime(seal?42:210,t+.09)
 g.gain.value=.043;g.gain.exponentialRampToValueAtTime(.0001,t+.13);o.connect(g).connect(a.destination);o.start();o.stop(t+.14)
 if(paper||seal){
 const noise=a.createBufferSource(),buf=a.createBuffer(1,Math.floor(a.sampleRate*.22),a.sampleRate),samples=buf.getChannelData(0)
 for(let i=1;i<samples.length;i++)samples[i]=samples[i-1]*.8+(Math.random()-.5)*.22
 noise.buffer=buf;const vol=a.createGain();vol.gain.value=.23;vol.gain.exponentialRampToValueAtTime(.001,t+(seal?.08:.22));noise.connect(vol).connect(a.destination);noise.start()
 }
 }catch{}
},true)
