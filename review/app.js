'use strict'
const links={"services": {"Wheel Alignment": "/services/wheelalignment", "A/C Service and Repair": "/services/acservice", "Brake Service": "/services/brakesservice", "Oil Change": "/services/oilchanges", "Battery Service": "/services/batteryservice", "Cooling System": "/services/coolingsystem", "Exhaust Service": "/services/exhaustservice", "Vehicle Diagnostics": "/services/diagnostics", "Engine Repair": "/services/enginerepair", "Steering and Suspension": "/services/suspension", "Preventative Maintenance": "/services/preventativemaintenance", "Tune Up Service": "/services/tuneupservice", "Starter and Alternator Services": "/services/starteralternator", "Check Engine Light": "/services/checkenginelight", "Clutch Repair and Service": "/services/clutchrepair", "Scheduled Maintenance": "/services/scheduledmaintenance", "Transmission Service": "/services/transmissionservice", "Computer Diagnostics": "/services/computerdiagnostics", "State Inspection": "/services/stateinspection", "Electrical Service": "/services/electricalservice", "Fluid Level Check": "/services/fluidlevelcheck", "Filter Replacement": "/services/filterreplacement", "ADAS Calibration": "/services/adascalibration", "ABS System Service": "/services/abssystemservice", "Factory Maintenance": "/services/factorymaintenance", "Pre-Purchase Inspection": "/services/prepurchaseinspection", "Lighting Service": "/services/lightingservice", "Drivetrain Service": "/services/drivetrainservice", "Fuel System": "/services/fuelsystem", "Power Steering": "/services/powersteering", "Vehicle Accessories": "/services/vehicleaccessories", "Belts and Hoses": "/services/beltsandhoses", "Four-Wheel Drive Systems": "/services/fourwheeldrivesystems", "GDI and TGDI Service": "/services/gdiandtgdiservice", "Wiper Blade Service": "/services/wiperbladeservice"}, "vehicles": {"Audi": "/vehicles/audi", "BMW": "/vehicles/bmw", "Mercedes-Benz": "/vehicles/mercedes-benz", "Mini": "/vehicles/mini", "Porsche": "/vehicles/porsche", "Volkswagen": "/vehicles/volkswagen"}}
const official='https://www.cars-autos.com',reviewsURL='https://search.google.com/local/reviews?placeid=ChIJh2LSM8_DQIYRJZlWjmQAqOo'
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const add=(p,tag,cls,text)=>{const e=document.createElement(tag);e.className=cls;e.textContent=text||'';p.append(e);return e}
const out=(a,url)=>{a.href=url;a.target='_blank';a.rel='noopener noreferrer'}
for(const el of all('nav')){
 for(const [title,path] of Object.entries({Home:'/',Services:'/services',Vehicles:'',Financing:'/financing','About Us':'/about-us',Reviews:'/reviews','Contact Us':'/contact-us'})){
  const wrap=add(el,'div','item'), label=add(wrap,path?'a':'button','',title)
  if(path==='/reviews'){label.href='/';label.setAttribute('aria-current','page')}
  else if(path)label.dataset.path=path
  const group=links[title.toLowerCase()]
  if(group){
   const arrow=add(wrap,'button','toggle');arrow.setAttribute('aria-label',title+' menu')
   add(arrow,'span','arrow')
   const sub=add(wrap,'div','sub')
   for(const [name,href] of Object.entries(group))add(sub,'a','',name).dataset.path=href
   arrow.setAttribute('aria-expanded','false')
   const toggle=()=>{
    const active=wrap.classList.toggle('open')
    wrap.classList.toggle('closed',!active)
    arrow.setAttribute('aria-expanded',active)
   }
   arrow.onclick=toggle
   if(!path)label.onclick=toggle
   wrap.onmouseleave=()=>{if(el.classList.contains('desktop')){
    wrap.classList.remove('open','closed')
    arrow.setAttribute('aria-expanded','false')
    if(wrap.contains(document.activeElement))document.activeElement.blur()
   }}
  }
 }
}
for(const a of all('[data-path]'))a.href=official+a.dataset.path
for(const a of all('[data-map]'))a.href='https://www.google.com/maps/search/?api=1&query=6261+Richmond+Ave+Houston+TX&query_place_id=ChIJh2LSM8_DQIYRJZlWjmQAqOo'
for(const a of all('.schedule'))a.href=official+'/reviews?ao_auto_show=true'
for(const a of all('a[href^="https:"]'))out(a,a.href)
const menu=q('#drawer'),hamb=q('.hamb')
hamb.onclick=()=>{menu.showModal();hamb.setAttribute('aria-expanded','true')}
menu.querySelector('.close').onclick=()=>menu.close()
menu.onclose=()=>hamb.setAttribute('aria-expanded','false')
document.addEventListener('keydown',e=>{if(e.key==='Escape'){for(const el of all('.desktop .item')){el.classList.remove('open');if(el.matches(':hover'))el.classList.add('closed');el.querySelector('.toggle')?.setAttribute('aria-expanded','false')}document.activeElement?.blur()}})
const data=[
['Lydia',5,'Lydia appreciated how Thomas and Daniel responded to her call about a safety concern with her car.','She felt respected when she called and felt safe driving away.'],
['AntoniÁ White',20,'AntoniÁ came in for a warning alert on her car and found the team helpful, fair and kind.','She plans to return for future service.'],
['Ashlyn Beaman',23,'Ashlyn has taken her Mercedes-Benz to this shop for over five years and values the fast turnaround.','She also mentioned the prices and how quickly she could get an appointment.'],
['Martina Johnson',23,'Martina appreciated the help she received from Thomas over the phone and at the shop for her VW Atlas.','She left confident in the work and plans to return.'],
['Alexander Lopez-Noriega',25,'Alexander appreciated Daniel’s attention and his clear explanation of the service process.','He thanked the technician for taking the time to explain the work.'],
['Carson Sav',44,'Carson has brought an Audi Q3 to the shop for about three years and recommends the team.','Carson particularly recommends Thomas for his knowledge of European cars.'],
['Chase Brandon May',45,'Chase praised the team’s customer service and technical knowledge.'],
['Harrys Torres',73,'Harrys describes a complex mechanical problem that took time for Thomas and the team to fix.','He recommends the shop for taking the time to complete the repair.'],
['Louis Crooker',142,'Louis discussed getting the transmission fluid changed on a recently purchased car.','The model had several transmission options with different service requirements.'],
['Faythe Stewart',152,'Faythe has trusted this shop with her car for four years.','She especially valued the communication and customer service.'],
['Rachel Xu',170,'Rachel’s review mentions prompt, friendly service and the quality of the work.'],
['Robert Mazzo',201,'Robert recommends the shop for work on older BMWs.'],
['Iness Aliyah Chaires',216,'Iness praised the attention to detail during a Volkswagen service.','She also appreciated how the staff treated her.'],
['Tan Foreman',229,'Tan appreciated the ride from Ben and the detailed explanations from Thomas.'],
['David Dufilho',229,'David took his car in after the check engine light came on.','He says Thomas checked the codes and took the car on a 25-minute test drive.'],
['F Amin',230,'The review thanks Thomas for his kindness and praises the shop’s honesty and reliability.']
]
const grid=q('#reviews'),more=q('#more')
let pages=1
function render(){
 const count=pages*(innerWidth<768?4:innerWidth<=1024?6:8)
 grid.replaceChildren()
 for(const [name,days,text,tail] of data.slice(0,count)){
  const card=add(grid,'article','')
  const stars=add(card,'div','stars','★★★★★');stars.setAttribute('aria-label','Five stars')
  const p=add(card,'p','',text);p.title='Summary of a published review'
  if(tail){
   const open=add(card,'button','read','Read more')
   open.setAttribute('aria-expanded','false')
   open.onclick=()=>{const on=open.textContent==='Read more';p.textContent=text+(on?' '+tail:'');open.textContent=on?'Read less':'Read more';open.setAttribute('aria-expanded',on)}
  }
  const by=add(card,'a','author');out(by,reviewsURL);by.title='Read original reviews on Google'
  add(by,'span','avatar',name[0]);const who=add(by,'div','');add(who,'b','',name);add(who,'small','',days+' days ago')
 }
 more.textContent=count<data.length?'Load More':'View all on Google'
}
more.onclick=()=>{if(grid.childElementCount===data.length)window.open(reviewsURL,'_blank','noopener,noreferrer');else{pages++;render()}}
render()
for(const point of [768,1025])matchMedia('(min-width:'+point+'px)').onchange=()=>{pages=1;render();if(innerWidth>1024&&menu.open)menu.close()}
