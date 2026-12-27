(() => {
  'use strict';
  const product = {
    AVITO_URL: 'https://www.avito.ru/cheboksary/kollektsionirovanie/limitirovannyy_merch_ot_btzhora_8506714285',
    name: 'BTZhora', price: 350, count: 30, diameter: 38, stickers: 9
  };
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));
  for (const el of $$('.drop [data-field]')) {
    const field = el.dataset.field;
    el.textContent = field === 'price' ? product.price.toLocaleString('ru-RU') + '\u00a0₽' : product[field];
  }
  const {AVITO_URL} = product;
  if (/^https:\/\/(?:www\.|m\.)?avito\.ru\/.+/.test(AVITO_URL)) {
    $('#buy').href = AVITO_URL;
    $('#buy').hidden = false;
    $('#merch .action:disabled').hidden = true;
  }

  const visual = $('#merch .visual'), stage = $('#merch .drop-stage'), viewer = $('#drop-viewer');
  const media = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
  let raf = 0;
  function tilt(x,y){
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      visual.style.setProperty('--dx', (x * 9) + 'px');
      visual.style.setProperty('--dy', (y * 7) + 'px');
      visual.style.setProperty('--rot', (x * 4.5) + 'deg');
      visual.style.setProperty('--pitch', (-y * 4.5) + 'deg');
    });
  }
  stage.onpointermove = e => {
    if (!media.matches || e.pointerType === 'touch') return;
    const rect = stage.getBoundingClientRect();
    const clamp = n => Math.max(-1, Math.min(1, n));
    tilt(clamp(2*(e.clientX-rect.left)/rect.width-1), clamp(2*(e.clientY-rect.top)/rect.height-1));
  };
  stage.onpointerleave = stage.onpointercancel = () => tilt(0,0);
  media.onchange = () => tilt(0,0);
  const ids = ['set','stickers','pin'];
  const labels = ['Весь набор', `Лист из ${product.stickers} стикеров`, `Значок ${product.diameter} мм`];
  const parts = ['Смеётся','С тотемом','В очках','В шоке','За камерой','Злится','Спит','С мечом','Одобряет'];
  const controls = $$('#merch .switch button');
  for(const button of controls) button.onclick = () => {
    visual.dataset.view = button.dataset.view;
    for (const item of $$('#merch [data-zoom]')) {
      item.inert = button.dataset.view !== 'set' && item.dataset.zoom !== button.dataset.view;
    }
    controls.forEach(other => other.setAttribute('aria-pressed',String(other===button)));
    $('#merch .expand').setAttribute('aria-label','Увеличить — '+ labels[ids.indexOf(visual.dataset.view)]);
  };
  // Границы девяти наклеек на исходном листе, в пикселях.
  const cells=[
    [86,138,434,497],[433,139,748,496],[750,139,1104,497],
    [76,497,425,867],[425,500,745,862],[746,497,1097,866],
    [90,868,442,1214],[440,862,767,1225],[768,868,1094,1233]
  ];
  function face(i) {
    const el = document.createElement('span');
    el.className = 'face';
    const img = $('#merch .paper img').cloneNode();
    img.alt = '';
    const [l,t,r,b] = cells[i];
    const scale=276/1176;
    img.style.width='276%';
    img.style.left=(50-(r+l)*scale/2)+'%';
    img.style.top=(50-(t+b)*scale/2)+'%';
    img.style.clipPath='inset('+[t/1337,(1176-r)/1176,(1337-b)/1337,l/1176].map(v=>v*100+'%').join(' ')+')';
    el.append(img);
    return el;
  }
  let index = 0;
  function render(i){
    const box = $('#drop-viewer .viewBox');
    index=(i+12)%12;
    box.replaceChildren();
    if(index>=3) box.append(face(index-3));
    else {
      const pair = document.createElement('div');
      if(!index) pair.className='pair';
      for(const id of [1,2]){
        if(index!==0 && index!==id) continue;
        const img = $(id===1 ? '#merch .paper img' : '#merch .badge img').cloneNode();
        img.className = id===1 ? 'bigSheet' : 'bigPin';
        pair.append(img);
      }
      box.append(pair);
    }
    $('#drop-caption').textContent = index<3 ? labels[index] : parts[index-3] + ' · ' + (index-2) + '/9';
  }
  let opener;
  function show(i) {
    opener = document.activeElement;
    render(i);
    viewer.showModal();
  }
  viewer.onclose = () => {
    if (!$('#merch').hidden) opener?.focus({preventScroll:true});
  };
  parts.forEach((name,i)=>{
    const b = document.createElement('button');
    b.setAttribute('aria-label','Стикер '+(i+1)+' — '+name);
    b.append(face(i));
    b.onclick = () => show(i+3);
    $('#merch .emotes').append(b);
  });
  $('#merch .expand').onclick = () => show(ids.indexOf(visual.dataset.view));
  for (const b of $$('#merch [data-zoom]')) b.onclick = () => show(ids.indexOf(b.dataset.zoom));
  $('#drop-viewer .next').onclick = () => render(index + 1);
  $('#drop-viewer .prev').onclick = () => render(index - 1);
  viewer.onkeydown = e => {
    if(e.key==='ArrowRight') render(index+1);
    if(e.key==='ArrowLeft') render(index-1);
  };

  viewer.querySelector('.x').onclick = () => viewer.close();
  viewer.onclick = e => {
    if(e.target!==viewer) return;
    const r=viewer.getBoundingClientRect();
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) viewer.close();
  };
})();
