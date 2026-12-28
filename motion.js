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
 el.getAnimations().forEach(a=>a.cancel())
 el.animate([{opacity:.78},{opacity:1}],{duration:125,easing:'ease-out'})
}
function changeSceneFX(i){
 drift.querySelector('.legend').textContent=lettering[i]
}
function album(i){
 const holder=document.createElement('section');holder.className='memories'
 holder.innerHTML='<h3>장면 기록　<small>STILLS / 05</small></h3><div>'+stillNames.map((s,j)=>'<button onclick="inspectArt(this.firstChild.src,this.firstChild.alt)"><img loading="lazy" src="still'+i+j+'.webp" alt="'+names[i]+' · '+s+'"><span>'+s+'</span></button>').join('')+'</div>'
 inside.querySelector('.row').after(holder)
 stage.insertAdjacentHTML('beforeend','<div class="stageName" aria-hidden="true">'+lettering[i]+'</div>')
}
function pair(i,k){
 const pics=document.createElement('div');pics.className='pair'
 pics.innerHTML=[i,k].map((n,j)=>'<img src="still'+n+j+'.webp" alt="'+names[n]+'">').join('')
 reading.prepend(pics);cut(pics)
 if(!motionOff.matches)inside.querySelector('.edge[aria-pressed=true] .wire').animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],{duration:160})
}
function reader(){
 const docs=[...inside.querySelectorAll(':scope>details')]
 const book=document.createElement('section')
 book.className='book'
 book.innerHTML='<aside><div class="chapters"></div></aside><div class="sheet"><div class="leafNav"><button aria-label="이전 문서">← 이전</button><small></small><button aria-label="다음 문서">다음 →</button></div><button class="docToggle" aria-expanded="false" aria-controls="docList">문서 목록</button><div id="docList" class="chapters"></div><div class="paper" tabindex="0"></div></div>'
 const [prev,next]=book.querySelectorAll('button'),list=book.querySelector('#docList'),toggle=book.querySelector('.docToggle'),menu=book.querySelector('.chapters'),page=book.querySelector('.paper')
 const banner=inside.querySelector('.banner')
 book.querySelector('aside').prepend(banner)
 let index=-1
 docs.forEach((doc,i)=>{
 const title=doc.querySelector('summary').textContent
 const b=document.createElement('button');b.textContent=title;b.onclick=()=>turn(i);menu.append(b)
 const item=b.cloneNode(true)
 item.onclick=()=>{turn(i);setList(false);toggle.focus({preventScroll:true})}
 list.append(item);doc.remove()
 })
 inside.append(book)
 function turn(n){
 if(!docs[n]||n===index)return
 const dir=n>index?1:-1,first=index<0
 index=n;setList(false)


 prev.disabled=!n;next.disabled=n===docs.length-1
 book.querySelector('small').textContent='0'+(n+1)+' / 0'+docs.length
 for(const group of [menu,list])Array.from(group.children).forEach((b,k)=>b.setAttribute('aria-pressed',String(k===n)))
 const doc=docs[n];doc.open=!doc.classList.contains('lock')
 if(doc.open)doc.querySelector('summary').tabIndex=-1;page.replaceChildren(doc);page.scrollTop=0
 if(!first&&!motionOff.matches)doc.animate([{opacity:.68,translate:dir*7+'px 0'},{opacity:1,translate:'0 0'}],{duration:145,easing:'ease-out'})
 }
 prev.onclick=()=>turn(index-1);next.onclick=()=>turn(index+1)
 function setList(open){
 toggle.setAttribute('aria-expanded',String(open))
 toggle.textContent=open?'목록 닫기':'문서 목록'
 }
 toggle.onclick=()=>setList(toggle.getAttribute('aria-expanded')!=='true')
 book.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){
 e.preventDefault();setList(false);toggle.focus({preventScroll:true})
 }
 })
 let touch
 page.ontouchstart=e=>touch=e.touches.length===1?e.touches[0]:null
 page.ontouchend=e=>{
 if(!touch||window.getSelection().toString())return
 const p=e.changedTouches[0],dx=p.clientX-touch.clientX
 if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(p.clientY-touch.clientY)*2)turn(index+(dx<0?1:-1))
 touch=null
 }
 turn(0)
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

