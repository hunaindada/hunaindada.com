const $=q=>document.querySelector(q), header=$('.mast'),menu=$('.burger'),branches=[...document.querySelectorAll('.branch button')];
function closeNav(){
 header.classList.remove('open')
 menu.setAttribute('aria-expanded','false')
 branches.forEach(b=>b.setAttribute('aria-expanded','false'))
}
menu.onclick=()=>{if(header.classList.contains('open'))return closeNav()
 header.classList.add('open');menu.setAttribute('aria-expanded','true')}
branches.forEach(b=>b.onclick=()=>{
 const state=b.getAttribute('aria-expanded')==='false'
 branches.forEach(i=>i.setAttribute('aria-expanded',i===b&&state))
})
document.addEventListener('click',e=>{if(!header.contains(e.target)||e.target.closest('a'))closeNav()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeNav()})
function resizeHead(){header.classList.toggle('compact',scrollY>50)}
window.addEventListener('scroll',resizeHead,{passive:true});resizeHead()
const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrive');obs.unobserve(e.target)}}))
document.querySelectorAll('.group,.duo,.cater').forEach(x=>obs.observe(x))
const film=$('.film')
if(film){
 const v=$('video'),ctl=$('.pause'),popup=$('#news')
 let play=!matchMedia('(prefers-reduced-motion:reduce)').matches
 const frame=document.createElement('iframe')
 frame.title='Local Foods';frame.allow='autoplay; fullscreen';frame.tabIndex=-1
 function send(method,value){frame.contentWindow?.postMessage(JSON.stringify({method,value}),'https://player.vimeo.com')}
 function sync(){
  ctl.textContent=play?'Ⅱ':'▶';ctl.setAttribute('aria-label',(play?'Pause':'Play')+' hero video')
  if(frame.classList.contains('ready')){send(play?'play':'pause');v.pause()}
  else if(play)v.play().catch(()=>{play=false;sync()})
  else v.pause()
 }
 ctl.onclick=()=>{play=!play;sync()}
 window.addEventListener('message',e=>{
  if(e.origin!=='https://player.vimeo.com'||e.source!==frame.contentWindow)return
  let m;try{m=typeof e.data==='string'?JSON.parse(e.data):e.data}catch{return}
  if(m.event==='ready'){send('addEventListener','timeupdate');send('addEventListener','error');send(play?'play':'pause')}
  if(m.event==='timeupdate'&&m.data.seconds>0&&!frame.classList.contains('ready')){frame.classList.add('ready');sync()}
  if(m.event==='error'){frame.remove();frame.classList.remove('ready');sync()}
 })
 if(play){
  frame.src='https://player.vimeo.com/video/1189202689?background=1&autoplay=1&loop=1&muted=1&dnt=1'
  film.insertBefore(frame,ctl)
 }
 sync()
 let show=true;try{show=!sessionStorage.getItem('lfDismissed')}catch{}
 if(show)popup.showModal()
 popup.onclick=e=>{if(e.target===popup||e.target.closest('.close'))popup.close()}
 popup.onclose=()=>{try{sessionStorage.setItem('lfDismissed','1')}catch{}}
}
