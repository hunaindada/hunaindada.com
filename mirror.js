/* Layout behavior for the archived Brine pages. No analytics, network writes or CMS runtime. */
(() => {
  'use strict';
  const $ = (q, root=document) => root.querySelector(q);
  const all = (q, root=document) => [...root.querySelectorAll(q)];
  const body = document.body;
  const mobile = $('.Mobile'), site = $('.Site'), menu = $('.Mobile-bar-menu');
  if (!site) return;
  const header = $('.Header--overlay');
  const intro = $('.Intro-content') || $('.Index-page:first-child .Index-page-content');
  const overlay = $('.Mobile-overlay');
  const folder = $('.Mobile-overlay-folder');
  let savedScroll = 0;
  function openFolder(active) {
    overlay.classList.toggle('has-active-folder',active);
    folder?.classList.toggle('is-active-folder',active);
    $('.Mobile-overlay-nav-item--folder')?.setAttribute('aria-expanded',String(active));
    if (folder) folder.inert=!active;
    $('.Mobile-overlay-menu-main').inert=active;
  }
  function toggleMenu(active) {
    if (active) savedScroll = scrollY;
    body.style.top = active ? -savedScroll+'px' : '';
    body.classList.toggle('is-mobile-overlay-active',active);
    menu.setAttribute('aria-expanded',String(active));
    overlay.inert=!active;
    openFolder(false);
    if (!active) { scrollTo(0,savedScroll); menu.focus({preventScroll:true}); }
    else $('.Mobile-overlay-close').focus({preventScroll:true});
  }
  menu?.addEventListener('click',()=>toggleMenu(true));
  if(overlay) overlay.inert=true;
  all('.Mobile-overlay-close,.Mobile-overlay-back').forEach(e=>e.onclick=()=>toggleMenu(false));
  all('[data-controller-folder-toggle]').forEach(e=>e.onclick=()=>openFolder(!folder.classList.contains('is-active-folder')));
  addEventListener('keydown',e=>{
    if(e.key==='Escape'&&body.classList.contains('is-mobile-overlay-active')) toggleMenu(false);
  });
  addEventListener('pageshow',e=>{if(e.persisted&&body.classList.contains('is-mobile-overlay-active'))toggleMenu(false)});
  const desktopFolder = $('.Header-nav-item--folder');
  desktopFolder?.addEventListener('click',e=>{
    if(e.target.closest('.Header-nav-folder-title') && matchMedia('(hover:none)').matches && !desktopFolder.classList.contains('expanded')){
      e.preventDefault();desktopFolder.classList.add('expanded');
    }
  });
  document.addEventListener('click',e=>{if (!desktopFolder?.contains(e.target)) desktopFolder?.classList.remove('expanded')});
  const focal = image => (image.dataset.imageFocalPoint || '0.5,0.5').split(',').map(Number);
  function fill(img) {
    const wrap=img.parentElement;
    const [x,y]=focal(img);
    const [a,b]=(img.dataset.imageDimensions || '0x0').split('x').map(Number);
    const w=wrap.offsetWidth, h=wrap.offsetHeight;
    if(!w||!h||!a||!b)return;
    const scale=Math.max(w/a,h/b), width=a*scale,height=b*scale;
    const offset=(space,size,f)=>Math.min(0,Math.max(space-size,space/2-size*f));
    Object.assign(img.style,{position:'relative',width:width+'px',height:height+'px',left:offset(w,width,x)+'px',top:offset(h,height,y)+'px',fontSize:img.classList.contains('thumb-image')?'':'0'});
  }
  for (const spacer of all('.spacer-block[data-aspect-ratio]')) {
    const content=$('.sqs-block-content',spacer);
    content.classList.add('sqs-intrinsic');
    content.style.paddingBottom=spacer.dataset.aspectRatio+'%';
  }
  for(const poster of all('.design-layout-poster')){
    poster.classList.add('sqs-text-ready');
    const title=$('.image-title-wrapper',poster);
    if(title)title.style.setProperty('--sqs-dynamic-text-size','19.6%');
  }
  const list=$('.BlogList');
  const layers=all('[data-parallax-original-element]').map(section=>{
    const figure=$('[data-parallax-image-wrapper]',section);
    const host=$('[data-parallax-item][data-parallax-id="'+section.dataset.parallaxId+'"]');
    const image=figure&&$('img',figure);
    if(!host||!image)return null;
    host.appendChild(figure);
    figure.style.top='-300px';
    return {section,figure,host,image};
  }).filter(Boolean);
  function scrollLayers() {
    if(body.classList.contains('is-mobile-overlay-active'))return;
    for(const {host,figure,top,height,image,width} of layers){
      const dy=top-scrollY;
      if (dy<innerHeight && dy+height>0) {
        host.style.transform='translate3d(0,'+(-scrollY)+'px,0)';
        figure.style.transform='translate3d(0,'+(300*(1-(dy+height*focal(image)[1])/innerHeight))+'px,0)';
      } else host.style.transform='translate3d('+(-width)+'px,0,0)';
    }
  }
  const crops=all('.BlogList-item-image-link img,.sqs-gallery-block-grid .image-slide-anchor img,[data-parallax-image-wrapper] img');
  for (const img of crops) img.parentElement.style.overflow='hidden';
  for(const img of all('img')) {
    const show=()=>{
      if(img.matches('.thumb-image')) img.classList.add('loaded');
      if(img.parentElement?.matches('[data-parallax-image-wrapper]'))img.parentElement.classList.add('loaded');
    };
    if(img.complete)show();else img.addEventListener('load',show,{once:true});
  }
  function layout() {
    if (list) list.dataset.columns=innerWidth>=1024?4:innerWidth>=768?3:innerWidth>=480?2:1;
    const bar=$('.Mobile-bar--top');
    const isMobile=!!bar?.offsetHeight;
    if(!isMobile&&body.classList.contains('is-mobile-overlay-active'))toggleMenu(false);
    body.classList.toggle('is-mobile',isMobile);
    body.style.marginTop=isMobile?bar.offsetHeight+'px':'';
    body.style.marginBottom=isMobile?$('.Mobile-bar--bottom').offsetHeight+'px':'';
    if(intro&&header) intro.style.marginTop=header.offsetHeight?header.offsetHeight+'px':'';
    for (const layer of layers) {
      const {section,host}=layer,box=section.getBoundingClientRect();
      layer.top=Math.floor(box.top+scrollY);layer.width=section.offsetWidth;layer.height=section.offsetHeight+2;
      Object.assign(host.style,{top:layer.top+'px',left:box.left+'px',width:layer.width+'px',height:layer.height+'px'});
    }
    crops.forEach(fill);
    scrollLayers();
  }
  let frame;
  function schedule(){cancelAnimationFrame(frame);frame=requestAnimationFrame(layout)}
  addEventListener('scroll',scrollLayers,{passive:true});
  addEventListener('resize',schedule);
  addEventListener('load',schedule);
  const observer=new ResizeObserver(schedule);
  [site,header,...layers.map(l=>l.section)].filter(Boolean).forEach(e=>observer.observe(e));
  layout();
  document.fonts.ready.then(()=>{layout();mobile?.classList.add('loaded');site.classList.add('loaded')});
  setTimeout(()=>{site.classList.add('loaded');mobile?.classList.add('loaded')},1200);
})();
