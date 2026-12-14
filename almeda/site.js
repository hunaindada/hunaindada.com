'use strict'
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const destinations={'Floor Plans':'floorplans','Amenities':'dba-amenities','Resident Resources':'resident-resources','Neighborhood':'local-area-info','Gallery':'dba-gallery','Resident Login':'https://resident.yottareal.com/','Contact Us':'contact-dba'}
for(const nav of all('nav'))for(const label in destinations){
 const a=document.createElement('a'); a.dataset.link=label;a.textContent=label;nav.append(a)
}
destinations.apply=destinations['Floor Plans'];destinations.tour='https://www.bayoucity360.me/360/adara/7100almeda/index.htm'
for(const a of all('a[data-link]')){
 const path=destinations[a.dataset.link]
 a.href=path.startsWith('https:')?path:'https://adaraportal.yottareal.com/dba/'+path+'?dbaid=24'
}
for(const a of all('a[href^="https"]')){a.target='_blank';a.rel='noopener noreferrer'}
for(const el of all('.logo'))el.innerHTML=`<svg viewBox="0 0 200 124" role="img" aria-label="7100 Almeda at the Medical Center" fill="none" stroke="currentColor" stroke-width="1.1"><path d="M33 2H59L36 50M60 14L68 2V50"/><circle cx="93" cy="25" r="23"/><circle cx="132" cy="25" r="23"/><path d="M1 106L21 45L41 106M6 90H36M49 62V103H68M73 103L78 61L90 83L103 61L108 103M134 62H115V103H134M115 81H129M141 62V103Q166 103 166 82Q166 62 141 62M160 106L179 45L199 106M165 90H194M22 110H178"/><text x="100" y="122" text-anchor="middle" stroke="none" fill="currentColor" font-size="8.5" letter-spacing="1.7">AT THE MEDICAL CENTER</text></svg>`
const menu=q('#menu'),hamb=q('#hamb')
function nav(open){menu.classList.toggle('open',open);hamb.setAttribute('aria-expanded',open);hamb.setAttribute('aria-label',open?'Close menu':'Open menu')}
hamb.onclick=()=>nav(!menu.classList.contains('open'))
document.addEventListener('click',e=>{if(!hamb.contains(e.target))nav(false)})
q('#email').onclick=async e=>{
 const email='7100Almeda-Adara-ilp@propmsg.com',btn=e.currentTarget
 try{await navigator.clipboard.writeText(email);btn.textContent='✓ Email copied';setTimeout(()=>btn.textContent='✉　 Copy Email',2300)}
 catch{location.href='mailto:'+email}
}
const offer=q('#promo'),light=q('#light'),bubble=q('.bubble')
for(const d of [offer,light]){
 d.querySelector('.close').onclick=()=>d.close()
 d.onclick=e=>{if(e.target===d)d.close()}
}
try{if(!sessionStorage.getItem('offerSeen'))offer.showModal()}catch{offer.showModal()}
offer.onclose=()=>{try{sessionStorage.setItem('offerSeen','1')}catch{}}
q('.chat').onclick=()=>bubble.hidden=!bubble.hidden
q('.bubble button').onclick=()=>bubble.hidden=true
const rooms=['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12','g13','g14','g15','pool','g17','g18','g19','g20','g21','g22','club','g24','gym','g26','court','g28']
const items=[
 ['repair','On-site maintenance team','The on-site maintenance team helps residents take care of repairs and everyday upkeep.'],
 ['shop','Local dining and shopping','Explore the restaurants and stores of River Oaks, the Galleria and nearby neighborhoods.'],
 ['pool','2 swimming pools','Cool off in the water, lounge by the pool or take a break in the shade of the gazebo.'],
 ['parcel','Amazon Hub package service','Pick up deliveries at the community’s on-site Amazon lockers.'],
 ['gym','Fitness center','Make time for a workout with weights and cardio equipment close to home.'],
 ['dog','Dog park','Give your dog space to run and play while you take a seat nearby.'],
 ['coffee','Coffee bar','Start the morning with a cup of coffee at the community coffee bar.'],
 ['club','Resident clubhouse with WiFi','Catch up with neighbors or connect to WiFi in the clubhouse.'],
 ['grill','Pavilions with grilling stations','Meet for an outdoor meal at the grilling pavilions.']]
let frame=0,room=0,item=0
const slides=all('.scenes img'), head=q('.caption div'),belt=q('.belt')
const messages=[head.textContent,'One- and two-bedroom apartments in Houston','Live near the Texas Medical Center']
function rotate(d){
 frame=(frame+d+3)%3
 slides.forEach((x,i)=>x.classList.toggle('active',i===frame))
 head.textContent=messages[frame]
}
function gallery(d){
 room=(room+d+rooms.length)%rooms.length
 const src='almeda/'+rooms[room]+'.webp'
 for(const img of all('.viewer img,#light img'))img.src=src
}
function feature(d){
 item=(item+d+items.length)%items.length
 const mobile=innerWidth<768
 belt.classList.toggle("moving",d!==0)
 belt.replaceChildren()
 for(let k=0;k<(mobile?1:2);k++){
  const [image,title,body]=items[(item+k+(mobile?1:0))%items.length]
  const art=document.createElement('article')
  art.innerHTML='<img alt="" src="almeda/'+image+'.webp"><h4>'+title+'</h4><p>'+body+'</p>'
  belt.append(art)
 }
}
rotate(0);feature(0)
matchMedia('(min-width:768px)').addEventListener('change',()=>feature(0))
q('.expand').onclick=()=>{gallery(0);light.showModal()}
for(const [selector,fn] of [['.carousel',feature],['.viewer',gallery],['#light',gallery],['.hero',rotate]]){
 const el=q(selector)
 for(const btn of el.querySelectorAll('button[aria-label^="Next"],button[aria-label^="Previous"]'))btn.onclick=()=>fn(btn.ariaLabel.startsWith('Next')?1:-1)
 let start
 el.ontouchstart=e=>start=e.touches[0].clientX
 el.ontouchend=e=>{const dx=start-e.changedTouches[0].clientX;if(Math.abs(dx)>48)fn(Math.sign(dx))}
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav(false);if(light.open&&['ArrowRight','ArrowLeft'].includes(e.key))gallery(e.key==='ArrowRight'?1:-1)})
for(const [selector,fn,ms] of [['.scenes',rotate,7000],['.viewer',gallery,4000],['.carousel',feature,5500]]){
 const el=q(selector)
 setInterval(()=>{if(!document.hidden&&!light.open&&!el.matches(':hover,:focus-within')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)fn(1)},ms)
}
