(()=>{
const root=document.querySelector('.lfsub')
if(!root)return
const imgs=root.querySelectorAll('.lflead>img'),dots=root.querySelectorAll('.lfdots button'),toggle=root.querySelector('.lfplay')
if(toggle){
 let idx=0, timer
 function slide(n){
  idx=n
  imgs.forEach((el,i)=>el.style.opacity=i===idx?'1':'0')
  dots.forEach((el,i)=>el.setAttribute('aria-current',String(i===idx)))
 }
 function play(go){
  clearInterval(timer)
  timer=go?setInterval(()=>slide((idx+1)%imgs.length),5000):null
  toggle.textContent=go?'Ⅱ':'▶'
  toggle.setAttribute('aria-label',go?'Pause slideshow':'Play slideshow')
 }
 dots.forEach((d,i)=>d.onclick=()=>{slide(i);play(false)})
 toggle.onclick=()=>play(!timer)
 slide(0)
 play(!matchMedia('(prefers-reduced-motion: reduce)').matches)
}
const tabs=[...root.querySelectorAll('.lftabs a')]
if(!tabs.length)return
function update(){
 let active=tabs.find(t=>t.hash===location.hash) || (location.hash==='#catering' && tabs.find(t=>t.hash.includes('catering'))) || tabs[0]
 tabs.forEach(t=>t.setAttribute('aria-current',String(t===active)))
 root.querySelectorAll('.lfpanel').forEach(p=>p.hidden='#'+p.id!==active.hash)
 if(location.hash&&location.hash!=='#contact')tabs[0].parentElement.scrollIntoView({block:'start'})
}
tabs.forEach(t=>t.addEventListener('click',ev=>{ev.preventDefault();history.pushState(null,'',t.hash);update()}))
window.addEventListener('hashchange',update)
update()
})()
