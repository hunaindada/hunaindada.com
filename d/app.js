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
;(()=>{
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
  toggle.textContent=go?'Ⅱ':'▶︎'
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
;
const popup=$('#news')
if(popup){
 try{if(!sessionStorage.dadaWinter)popup.showModal()}catch{}
 popup.onclick=e=>{if(e.target===popup||e.target.closest('.close'))popup.close()}
 popup.onclose=()=>{try{sessionStorage.dadaWinter=1}catch{}}
 const motion=$('.pause'),hero=$('.film')
 function pause(stop){hero.classList.toggle('still',stop);motion.textContent=stop?'▶︎':'Ⅱ';motion.setAttribute('aria-label',stop?'Play slideshow':'Pause slideshow')}
 pause(matchMedia('(prefers-reduced-motion: reduce)').matches)
 motion.onclick=()=>pause(!hero.classList.contains('still'))
}
const basket=$('#basket')
if(basket){
 const quantities={},buttons=[...document.querySelectorAll('[data-item]')]
 const render=()=>{
  let total=0
  basket.replaceChildren()
  buttons.forEach((b,i)=>{
   const q=quantities[i]||0
   if(!q)return
   let row=document.createElement('p')
   let cost=q*Number(b.dataset.price)
   row.textContent=q+' × '+b.dataset.item+' · $'+cost+' '
   let minus=document.createElement('button');minus.type='button';minus.textContent='Remove one';minus.onclick=()=>{quantities[i]--;render()}
   row.append(minus);basket.append(row);total+=cost
  })
  $('#total').textContent='Subtotal $'+total
  $('#checkout').disabled=!total
 }
 buttons.forEach((b,i)=>b.onclick=()=>{quantities[i]=(quantities[i]||0)+1;render();b.textContent='Added ✓';setTimeout(()=>b.textContent='Add +',900)})
 render()
}
document.querySelectorAll('form').forEach(f=>f.onsubmit=e=>{
 e.preventDefault()
 const message=f.querySelector('output')
 message.textContent=(basket?'Demo order · '+$('#total').textContent:'Demo complete')+' · '+[...document.querySelectorAll("select")].map(s=>s.value).join(" · ")+'. Nothing was sent or charged.'
 if(basket){basket.replaceChildren();document.querySelectorAll('[data-item]').forEach(b=>b.disabled=true);$('#checkout').disabled=true}
 message.focus()
})
const venueSelect=$('label select')
if(venueSelect){
 const v=new URLSearchParams(location.search).get('venue')
 if(v&&/^[0-6]$/.test(v))venueSelect.selectedIndex=Number(v)
}
document.querySelectorAll('.store,.lfsub').forEach((card,i)=>{
 const index=card.matches('.store')?i:[...document.querySelectorAll('.branch:first-child .fly a')].findIndex(a=>a.pathname.split('/')[2]===location.pathname.split('/')[2])
 if(index>=0&&index<7)card.querySelectorAll('a[href="/order-online/"],a[href="/catering/"]').forEach(a=>a.search='?venue='+index)
})
