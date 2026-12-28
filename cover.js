const motionOff=matchMedia('(prefers-reduced-motion: reduce)')
const mark=document.querySelector('.mark')
const strokes=[
 [0,160,255,156,1,'polygon(0 0,26.7% 0,26.7% 65%,0 65%)'],
 [0,310,255,156,1,'polygon(26.7% 0,100% 0,100% 65%,26.7% 65%)'],
 [1,449,256,162,.55],[2,452,252,354,1],[3,445,253,326,1],[4,681,234,237,1]]
strokes.forEach(([src,x,y,h,scale,clip],i)=>{
 const box=document.createElement('span')
 box.className='glyph';box.style.setProperty('--delay',i*.12+'s')
 const img=new Image();img.src='title'+src+'.webp';img.alt=''
 img.style.cssText='width:'+900*scale/h+'em;left:'+(-x*scale/h)+'em;top:'+(-y*scale/h)+'em;clip-path:'+(clip||'none')
 box.append(img);mark.children[i<3?0:1].append(box)
})
function dayKey(){return new Date().toDateString()}
let resumeMusic=false
function openTrailer(){
 if(trailer.open)return
 resumeMusic=!song.paused;song.pause();film.pause()
 screenPV().innerHTML='<iframe title="사선의 백일몽 공식 PV" src="https://www.youtube.com/embed/31thK8OFRwo?autoplay=1&mute=1&playsinline=1&rel=0" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>'
 trailer.showModal()
}
function screenPV(){return document.getElementById('screen')}
trailer.addEventListener('cancel',()=>trailer.close())
trailer.addEventListener('click',e=>{if(e.target===trailer)trailer.close()})
trailer.onclose=()=>{
 screenPV().replaceChildren()
 try{if(skipToday.checked)localStorage.setItem('babel-pv-day',dayKey());else localStorage.removeItem('babel-pv-day')}catch{}
 document.body.classList.add('entered')
 if(!paused&&!panel.open)film.play().catch(()=>{})
 if(resumeMusic)song.play().catch(()=>{})
}
let skip=false
try{skip=localStorage.getItem('babel-pv-day')===dayKey()}catch{}
skipToday.checked=skip
if(!skip)openTrailer();else document.body.classList.add('entered')
function shiftScene(i){
 speaker.textContent=names[i];affiliation.textContent=i?'특무방위청':'이클립스'
 if(!motionOff.matches){
 document.querySelectorAll('.caption, article p').forEach(el=>el.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'}))
 film.animate([{opacity:.3},{opacity:1}],450)
 }
}
function transitionPage(){
 if(motionOff.matches)return
 inside.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'})
}
function onCover(){return !panel.open&&!trailer.open}
document.addEventListener('keydown',e=>{
 if(!onCover()||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')choose(current+(e.key==='ArrowLeft'?-1:1))
})
let startTouch
const cover=document.querySelector('main')
cover.addEventListener('touchstart',e=>{startTouch=e.touches.length===1?e.touches[0]:null},{passive:true})
cover.addEventListener('touchend',e=>{
 if(!startTouch||!onCover())return
 const end=e.changedTouches[0],dx=end.clientX-startTouch.clientX
 if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(end.clientY-startTouch.clientY)*1.6)choose(current+(dx<0?1:-1))
 startTouch=null
})
function inspectArt(src,alt){
 const v=document.createElement('dialog');v.className='zoomPlace'
 v.innerHTML='<div class="artFrame"><img draggable="false"></div><div class="artBar"><button aria-label="축소">−</button><button>100%</button><button aria-label="확대">＋</button></div><button class="close" aria-label="확대 닫기">×</button>'
 const img=v.querySelector('img'),frame=img.parentElement,buttons=v.querySelectorAll('button')
 img.src=src;img.alt=alt;let z=1,x=0,y=0,drag
 function draw(){
 const maxX=Math.max(0,(img.offsetWidth*z-frame.clientWidth)/2),maxY=Math.max(0,(img.offsetHeight*z-frame.clientHeight)/2)
 x=Math.min(maxX,Math.max(-maxX,x));y=Math.min(maxY,Math.max(-maxY,y))
 img.style.transform='translate('+x+'px,'+y+'px) scale('+z+')';buttons[1].textContent=Math.round(z*100)+'%'
 }
 function scale(n){z=Math.max(1,Math.min(5,n));draw()}
 buttons[0].onclick=()=>scale(z-.5);buttons[1].onclick=()=>scale(1);buttons[2].onclick=()=>scale(z+.5);buttons[3].onclick=()=>v.close()
 frame.onwheel=e=>{e.preventDefault();scale(z+(e.deltaY<0?.25:-.25))}
 frame.ondblclick=()=>scale(z===1?2:1)
 frame.onpointerdown=e=>{drag=[e.clientX-x,e.clientY-y];frame.setPointerCapture(e.pointerId)}
 frame.onpointermove=e=>{if(drag){x=e.clientX-drag[0];y=e.clientY-drag[1];draw()}}
 frame.onpointerup=frame.onpointercancel=()=>drag=null
 const match=src.match(/still([0-5])([0-4])\.webp$/)
 if(match){
 const who=Number(match[1]);let index=Number(match[2]),touch
 const navigation=document.createElement('div')
 navigation.className='stillControls'
 navigation.innerHTML='<button aria-label="이전 사진">←</button><span aria-live="polite"></span><button aria-label="다음 사진">→</button>'
 v.append(navigation)
 function advance(delta){
 index=(index+delta+5)%5;z=1;x=y=0;draw()
 img.src='still'+who+index+'.webp';img.alt=names[who]+' · '+stillNames[index]
 navigation.children[1].textContent=img.alt+'　0'+(index+1)+' / 05'
 if(delta)cut(img)
 }
 navigation.children[0].onclick=()=>advance(-1)
 navigation.children[2].onclick=()=>advance(1)
 v.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();advance(e.key==='ArrowLeft'?-1:1)}}
 frame.ontouchstart=e=>touch=e.touches[0]
 frame.ontouchend=e=>{if(!touch||z!==1)return;const p=e.changedTouches[0],dx=p.clientX-touch.clientX;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(p.clientY-touch.clientY))advance(dx<0?1:-1)}
 advance(0)
 }

 panel.append(v);v.onclose=()=>v.remove();v.showModal()
}
inside.addEventListener('click',e=>{if(e.target.matches('.stage img.wide,.split>img.wide'))inspectArt(e.target.src,e.target.alt)})
