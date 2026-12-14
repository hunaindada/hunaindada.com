/* Client-only behavior for the legacy publicity page and FAQ. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const opening = 'accordion-item__dropdown--open';
  for (const list of document.querySelectorAll('.accordion-items-container')) {
    const rows = [...list.querySelectorAll('.accordion-item')].map(item => {
      const button = item.querySelector('.accordion-item__click-target');
      const panel = item.querySelector('.accordion-item__dropdown');
      let animation;
      function set(open) {
        const height = panel.getBoundingClientRect().height;
        animation?.cancel();
        item.dataset.isOpen = String(open);
        button.setAttribute('aria-expanded', String(open));
        panel.inert = !open;
        panel.classList.add(opening);
        const done = () => panel.classList.toggle(opening,open);
        if (reduced.matches || !panel.animate) return done();
        const end = open ? panel.getBoundingClientRect().height : 0;
        animation = panel.animate([{height:height+'px'},{height:end+'px'}],
          {duration:250,easing:'cubic-bezier(.66,0,.34,1)'});
        animation.onfinish = done;
      }
      button.addEventListener('click', () => {
        const expanding = item.dataset.isOpen !== 'true';
        if (expanding && list.dataset.shouldAllowMultipleOpenItems !== 'true') {
          for (const other of rows) if (other.item.dataset.isOpen === 'true') other.set(false);
        }
        set(expanding);
      });
      return {item,set};
    });
    if (list.dataset.isExpandedFirstItem === 'true') rows[0]?.set(true);
  }

  for (const root of document.querySelectorAll('.sqs-gallery-block-slider')) {
    const view = root.querySelector('.sqs-gallery');
    const slides = [...view.querySelectorAll('img.thumb-image')];
    if (!slides.length) continue;
    root.closest('.sqs-block-gallery').classList.add('vsize-10');
    view.classList.add('sqs-gallery-design-strip');
    const strip = document.createElement('div');
    strip.className = 'sqs-wrapper';
    view.append(strip);
    let index = 0;
    function draw() {
      const widths = slides.map(image => image.offsetWidth);
      const sum = (total, n) => total + n;
      const edge = Math.max(0, widths.reduce(sum, 0) - view.clientWidth);
      strip.style.left = -Math.min(edge, widths.slice(0,index).reduce(sum,0)) + 'px';
      slides.forEach((img,i) => img.classList.toggle('sqs-active-slide', i === index));
    }
    function move(position) {
      index = (position + slides.length) % slides.length;
      draw();
    }
    slides.forEach((image,i) => {
      image.classList.add('sqs-gallery-design-strip-slide', 'loaded');
      image.draggable = false;
      image.addEventListener('load', draw);
      image.addEventListener('click', () => move(i));
      strip.append(image);
    });
    root.querySelector('.next').addEventListener('click', () => move(index+1));
    root.querySelector('.previous').addEventListener('click', () => move(index-1));
    root.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') move(index+1);
      else if (event.key === 'ArrowLeft') move(index-1);
      else if (event.key === ' ' || event.key === 'Enter') event.target.click();
      else return;
      event.preventDefault();
    });
    let initial;
    view.addEventListener('pointerdown', event => {
      initial = event.clientX;
      view.setPointerCapture(event.pointerId);
    });
    view.addEventListener('pointerup', event => {
      const delta = event.clientX - initial;
      if (Math.abs(delta) > 30) move(index-Math.sign(delta));
      else if (document.elementFromPoint(event.clientX,event.clientY)?.matches('img')) {
        const slide = document.elementFromPoint(event.clientX,event.clientY);
        if (slides.includes(slide)) move(slides.indexOf(slide));
      }
    });
    new ResizeObserver(draw).observe(view);
    draw();
  }

  // These two scans are independent enlargements, not a slideshow.
  for (const trigger of document.querySelectorAll('.js-lightbox-trigger')) {
    trigger.addEventListener('click', () => {
      if (document.querySelector('dialog.cdk-image-lightbox')) return;
      const lightbox = document.createElement('dialog');
      lightbox.className = 'yui3-lightbox2 cdk-image-lightbox';
      const scan = trigger.querySelector('img');
      const image = new Image();
      image.src = scan.currentSrc || scan.src;
      image.alt = scan.alt;
      const fit = () => {
        const aspect = image.naturalWidth / image.naturalHeight || scan.width / scan.height;
        const wide = aspect > innerWidth / innerHeight;
        image.className = wide ? 'fill-width' : 'fill-height';
        // Original scans are smaller than the CMS responsive width descriptors.
        // Preserve its rendered sizes without fetching redundant CDN variants.
        const size = innerWidth * (wide ? 1 : Math.ceil(aspect*100)/100);
        const target = [100,300,500,750,1000,1500,2500].find(w => w >= size*devicePixelRatio) || 2500;
        if (image.naturalWidth) {
          image.style.width = Math.min(.96*innerWidth,.96*innerHeight*aspect,image.naturalWidth*size/target) + 'px';
          image.style.height = 'auto';
        }
      };
      image.addEventListener('load', fit);
      window.addEventListener('resize',fit);
      lightbox.setAttribute('aria-label', scan.alt || trigger.textContent.trim());
      const close = document.createElement('button');
      close.className = 'sqs-lightbox-close';
      close.setAttribute('aria-label','Close');
      const padder = document.createElement('div');
      padder.className = 'sqs-lightbox-padder cdk-image-lightbox-padder';
      padder.append(image);
      lightbox.append(padder, close);
      lightbox.addEventListener('click', event => {
        if (event.target !== image) lightbox.close();
      });
      lightbox.addEventListener('close', () => {
        window.removeEventListener('resize', fit);
        lightbox.remove();
        document.body.classList.remove('sqs-lightbox-open');
        trigger.focus({preventScroll:true});
      });
      document.body.classList.add('sqs-lightbox-open');
      document.body.append(lightbox);
      lightbox.showModal();
      fit();
    });
  }

  // No remote players or map services run on page load.
  function external(url, label) {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', label);
    return a;
  }
  const films = [
    ['.embed-block-provider-Vimeo', '124444001', 'Kelly + Sam Wedding Short Film'],
    ['.sqs-block-video .embed-block-wrapper', '110603548', 'Riptide {Mariam & Adam} A Pixel Studio Wedding film']
  ];
  for (const [selector,id,title] of films) {
    const frame = document.querySelector(selector);
    if (!frame) continue;
    const link = external('https://vimeo.com/'+id, title);
    link.className = 'film-link';
    frame.replaceChildren(link);
  }
  const map = document.querySelector('.sqs-block-map .sqs-block-content');
  if (map) {
    const place = 'Mojave Sands Motel';
    const address = '62121 Twentynine Palms Highway, Joshua Tree, CA 92252';
    const link = external('https://maps.google.com/?q=34.1346353,-116.3080965', place);
    link.className = 'map-link';
    link.append(place, document.createElement('br'), address);
    map.replaceChildren(link);
  }
})();

// The unlisted 2014 collections use a 3:2 slideshow rather than a blog grid.
for (const gallery of document.querySelectorAll('.sqs-system-gallery')) {
  const stage = gallery.querySelector('.slides-controls');
  const rail = gallery.querySelector('.slides');
  const slides = [...rail.querySelectorAll('.slide')];
  const prev = gallery.querySelector('.previous-slide');
  const next = gallery.querySelector('.next-slide');
  const dots = [...gallery.querySelectorAll('.dot')];
  const path = rail.dataset.collectionFullUrl || '/' + location.pathname.split('/')[1];
  let current = -1;
  let hide;
  gallery.classList.remove('sqs-system-gallery-init');
  gallery.classList.add('sqs-system-gallery-ready');
  rail.classList.add('sqs-gallery-design-stacked');
  for (const slide of slides) {
    slide.classList.add('sqs-gallery-design-stacked-slide','loaded');
    slide.dataset.type = 'image';
    const photo = slide.querySelector('img');
    if (photo) {
      photo.draggable = false;
      photo.classList.add('loaded');
    }
  }
  function select(index, navigate = true) {
    if (navigate && (index < 0 || index >= slides.length || index === current)) return;
    current = index;
    prev.classList.toggle('sqs-disabled',index <= 0);
    next.classList.toggle('sqs-disabled',index >= slides.length-1);
    for (const arrow of [prev,next]) {
      arrow.setAttribute('aria-disabled',String(arrow.classList.contains('sqs-disabled')));
      arrow.tabIndex = arrow.classList.contains('sqs-disabled') ? -1 : 0;
    }
    slides.forEach((slide,i) => {
      const active = i === index;
      slide.classList.toggle('sqs-active-slide',active);
      slide.inert = !active;
      slide.style.opacity = active ? '1':'0';
      slide.style.zIndex = active ? '889':'888';
      slide.style.visibility = active ? 'visible':'hidden';
      dots[i]?.classList.toggle('sqs-active-slide',active);
      dots[i]?.setAttribute('aria-pressed',String(active));
    });
    const slug = slides[index]?.dataset.slideUrl;
    if (navigate && slug) history.replaceState(history.state,'',path+'/'+slug);
  }
  function restore() {
    const slug = location.pathname.replace(/\/$/,'').split('/').pop();
    select(Math.max(0,slides.findIndex(slide => slide.dataset.slideUrl === slug)),false);
  }
  function bind(control,label,fn) {
    control.setAttribute('role','button');
    control.setAttribute('aria-label',label);
    control.tabIndex = 0;
    control.addEventListener('click',fn);
    control.addEventListener('keydown',e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fn(); }
    });
  }
  bind(prev,'Previous',() => select(current-1));
  bind(next,'Next',() => select(current+1));
  dots.forEach((dot,i) => bind(dot,String(i+1),() => select(i)));
  if (slides.length < 2) {
    for (const nav of gallery.querySelectorAll('.dots,.numbers,.circles')) {
      nav.classList.add('sqs-gallery-controls-disabled');
    }
  }
  function clearHover() {
    gallery.classList.remove('sqs-system-gallery-interaction','sqs-system-gallery-hover-slides-left','sqs-system-gallery-hover-slides-right');
  }
  stage.addEventListener('pointermove',e => {
    const rect = stage.getBoundingClientRect();
    const left = e.clientX < rect.left + rect.width/2;
    gallery.classList.add('sqs-system-gallery-interaction');
    gallery.classList.toggle('sqs-system-gallery-hover-slides-left',left);
    gallery.classList.toggle('sqs-system-gallery-hover-slides-right',!left);
    clearTimeout(hide);
    hide = setTimeout(clearHover,1600);
  });
  stage.addEventListener('pointerleave',clearHover);
  let start = null;
  rail.addEventListener('pointerdown',e => {
    start = e.clientX;
    rail.setPointerCapture(e.pointerId);
  });
  rail.addEventListener('pointercancel',() => { start = null; });
  rail.addEventListener('pointerup',e => {
    if (start === null) return;
    const dx = e.clientX-start;
    const rect = rail.getBoundingClientRect();
    start = null;
    if (Math.abs(dx)>30) select(current-Math.sign(dx));
    else if (e.pointerType === 'mouse') select(current+(e.clientX<rect.left+rect.width/2?-1:1));
  });
  window.addEventListener('popstate',restore);
  window.addEventListener('keydown',e => {
    if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') select(current+1);
    if (e.key === 'ArrowLeft') select(current-1);
  });
  restore();
}
