'use strict'
const leadership = {owner:['BTZhora','lipMellie'], general:['Onlyyy43','Nickfinder']}
const roleColors = {
  owner:'#ffd1dc', general:'#d8c2ff', production:'#ffd8c2', creative:'#d8c2ff',
  brand:'#c2ffd8', art:'#ffd8cc', lit:'#d8d0e8', nya:'#ffb8d8'
}
const DIRECTOR_TITLES = {
  owner: 'Основатель', general: 'Генеральный директор', production: 'Продакшн-директор',
  creative: 'Креатив-директор', brand: 'Бренд-директор', art: 'Арт-директор',
  lit: 'Лит-директор', nya: 'Ня-директор'
};

const TEAM_ORDER = ['production', 'creative', 'art', 'lit', 'brand', 'nya'];
const TEAM_NAMES = {
  production: 'Продакшн-команда', creative: 'Креатив-команда', art: 'Арт-команда',
  lit: 'Лит-команда', brand: 'Бренд-команда', nya: 'Ня-команда'
};
const RANK_ORDER = ['trainee', 'junior', 'middle', 'senior'];
const RANK_TITLES = { trainee: 'Trainee', junior: 'Junior', middle: 'Middle', senior: 'Senior' };
const TEAM_CRITERIA = {
  production: [
    {
      title: 'Съёмка и композиция',
      text: 'Умение выставлять кадр в Minecraft, знание модов на камеру, понимание того, как движется оператор, чтобы картинка не была скучной.'
    },
    {
      title: 'Монтаж',
      text: 'Базовое владение программами (CapCut, Premiere Pro, DaVinci) — умение склеивать клипы, накладывать музыку и делать базовые эффекты.'
    },
    {
      title: 'Звукорежиссура',
      text: 'Умение работать со звуком: чистить голос от шумов, подбирать звуковые эффекты (SFX) и фоновую музыку под настроение сцены.'
    },
    {
      title: 'Дисциплина на площадке',
      text: 'Способность приходить на съёмки вовремя, выполнять указания и не тормозить процесс.'
    }
  ],
  creative: [
    {
      title: 'Генерация идей',
      text: 'Умение придумывать нестандартные концепции, а не просто копировать чужие тренды.'
    },
    {
      title: 'Понимание трендов',
      text: 'Навык анализировать TikTok и YouTube Shorts, понимать, какой формат зайдет аудитории прямо сейчас.'
    },
    {
      title: 'Написание сценариев',
      text: 'Умение превращать идею в четкую структуру: завязка, развитие, кульминация и финал (хук в первые 3 секунды).'
    },
    {
      title: 'Адаптация форматов',
      text: 'Способность переделать длинное видео в короткий ролик или придумать челлендж на основе обычной игры.'
    }
  ],
  brand: [
    {
      title: 'SMM и копирайтинг',
      text: 'Умение писать цепляющие описания к видео, ставить хештеги и общаться с аудиторией в комментариях.'
    },
    {
      title: 'Базовый дизайн',
      text: 'Владение Photoshop, Figma или Canva для создания красивых превью (обложек), баннеров и аватарок.'
    },
    {
      title: 'Аналитика',
      text: 'Понимание базовых метрик (охваты, удержание, CTR) и умение делать выводы, почему видео залетело или провалилось.'
    },
    {
      title: 'Поиск партнеров',
      text: 'Навык вести переговоры, искать спонсоров или медиа-партнеров и презентовать им проект.'
    }
  ],
  lit: [
    {
      title: 'Грамотность',
      text: 'Знание русского языка (орфография, пунктуация, стилистика), чтобы тексты не стыдно было публиковать.'
    },
    {
      title: 'Стилистика и ритм',
      text: 'Умение писать так, чтобы читатель не засыпал на втором предложении, а сам текст звучал в голове красиво.'
    },
    {
      title: 'Логика сюжета',
      text: 'Понимание того, как строятся истории (конфликт, развитие персонажа, финал), чтобы в сюжете не было дыр.'
    },
    {
      title: 'Умение работать в соавторстве',
      text: 'Навык принимать правки от редактора и согласовывать сюжеты с другими авторами (особенно важно для общего лора).'
    }
  ],
  art: [
    {
      title: 'Владение графическим софтом',
      text: 'Уверенная работа в цифровых редакторах (Photoshop, Procreate, Clip Studio Paint, SAI, Krita) или в 3D-программах (Blender, Blockbench, Maya). Работы, нарисованные на бумаге и сфотографированные на телефон, не принимаются.'
    },
    {
      title: 'Понимание цифрового пайплайна',
      text: 'Знание того, как правильно экспортировать файлы (PNG, JPG, PSD), умение работать со слоями и подготавливать арты для использования в монтаже или соцсетях.'
    },
    {
      title: 'Композиция, свет и цвет в цифре',
      text: 'Понимание того, как строить композицию на холсте, работать с источниками света и подбирать цветовые палитры (чтобы арт не выглядел «плоским»).'
    },
    {
      title: 'Навык следования референсу и стилю',
      text: 'Умение рисовать по заданному референсу (например, по скину персонажа в Minecraft) или адаптировать свой стиль под общую эстетику BTZProduction.'
    }
  ],
  nya: [
    {
      title: 'Образ',
      text: 'Наличие няшного, милого ника и стильной аватарки, которая вписывается в Ня-образ.'
    },
    {
      title: 'Кавайный голос',
      text: 'Мягкий, милый голос, умение использовать кавайные интонации (для голосовых чатов или озвучки роликов).'
    },
    {
      title: 'Цифровой характер и стиль общения',
      text: 'Умение общаться в чате/голосе в образе (использование милых смайликов, стикеров, эмодзи, специфического сленга), сохраняя при этом адекватность и не переходя границы кринжа.'
    },
    {
      title: 'Насмотренность в digital-эстетике',
      text: 'Понимание того, что сейчас считается «милым» в интернете (тренды на определенные типы аватарок, кастомные скины в Minecraft, эстетика TikTok/Reels), и умение применять это к себе.'
    }
  ]
};

const $ = selector => document.querySelector(selector)
const all = selector => document.querySelectorAll(selector)
const api = 'https://btzproduction-backend.onrender.com'
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
function append(parent, tag, text) {
  const el = document.createElement(tag)
  if (text) el.textContent = text
  parent.append(el)
  return el
}
async function json(url) {
  const response = await fetch(url, {signal: AbortSignal.timeout(45000)})
  if (!response.ok) throw Error(response.status)
  return response.json()
}

const scene = $('.scene')
document.addEventListener('click', e=>{
  if (reduced.matches || !e.detail || !e.target.closest('button,a')) return
  const ring = append(document.body,'i')
  Object.assign(ring.style, {
    position:'fixed', left:e.clientX-10+'px', top:e.clientY-10+'px',
    width:'20px', height:'20px', border:'2px solid var(--accent)',
    borderRadius:'50%', pointerEvents:'none', zIndex:3
  })
  ring.animate([{transform:'scale(.3)'},{transform:'scale(2.6)',opacity:0}],380)
    .onfinish = ()=>ring.remove()
})
for (let i=0; i<34; i++) {
  const spark = append(scene,'i')
  spark.style.left = (25 + Math.random()*74)+'%'
  spark.style.animationDelay = -Math.random()*7+'s'
}
$('.hero').onpointermove = e => {
  if (reduced.matches || e.pointerType !== 'mouse') return
  scene.style.setProperty('--x',(0.5-e.clientX/innerWidth)*18+'px')
  scene.style.setProperty('--y',(0.5-e.clientY/innerHeight)*12+'px')
}
const frames = ['4','stallit1','6']
let frame = 0
for (const button of all('[data-frame]')) button.onclick = () => {
  frame = (frame+Number(button.dataset.frame)+frames.length)%frames.length
  $('#cover').src = 'Arts/'+frames[frame]+'.png'
  $('#frame').textContent = '0'+(frame+1)
  $('.track').style.setProperty('--progress',100*(frame+1)/frames.length+'%')
  if (!reduced.matches) scene.animate([{opacity:.4},{opacity:1}],450)
}

const strip = $('#strip')
const viewer = $('#viewer')
let arts = [], current = 0
function showArt(index) {
  current = (index+arts.length)%arts.length
  const art = arts[current]
  $('#viewer img').src = art.src
  $('#viewer img').alt = 'Арт '+art.author
  $('#viewer span').textContent = art.author+' · '+(current+1)+' / '+arts.length
  if (!viewer.open) viewer.showModal()
}
function gallery(items) {
  const priority = ['Arts/stallit1.png','Arts/3.png','Arts/4.png','Arts/5.png']
  const order = item => priority.indexOf(item.src) < 0 ? 99 : priority.indexOf(item.src)
  arts = items.sort((a,b)=>order(a)-order(b))
  arts.forEach((item,i)=>{
    const button = append(strip,'button')
    const img = append(button,'img')
    img.alt = 'Открыть арт '+(i+1)
    img.loading = 'lazy'
    img.src = item.src
    append(button,'span',item.author+' ↗')
    button.onclick = ()=>showArt(i)
  })
}
json('arts.json').then(gallery).catch(()=>gallery(['1','2','3','4','5','6','stallit1','stallit2','DarkCastle','BTZ','stallit-car'].map((id,i)=>({src:'Arts/'+id+'.png',author:i<3?'BTZhora':'Stallit'}))))
for (const button of all('[data-scroll]')) button.onclick = ()=>{
  if (!strip.firstChild) return
  const step = strip.children[1]?.offsetLeft-strip.firstChild.offsetLeft || strip.clientWidth
  const max = strip.scrollWidth-strip.clientWidth
  const dir = Number(button.dataset.scroll)
  let left = strip.scrollLeft+dir*step
  if (dir>0 && strip.scrollLeft>=max-2) left=0
  if (dir<0 && strip.scrollLeft<=2) left=max
  strip.scrollTo({left,behavior:reduced.matches?'instant':'smooth'})
}
for (const button of all('[data-art]')) button.onclick = ()=>showArt(current+Number(button.dataset.art))
viewer.onkeydown = e=>{
  if (e.key==='ArrowRight') showArt(current+1)
  if (e.key==='ArrowLeft') showArt(current-1)
}
for (const button of all('.close')) button.onclick = ()=>button.closest('dialog').close()
const historyList = $('#events')
json('timeline.json').then(events=>{
  if (!events.length) return
  historyList.replaceChildren()
  for (const event of events) {
    const card = append(historyList,'article')
    if (event.image) {
      const image = append(card,'img')
      image.alt = ''
      image.src = event.image
    }
    append(card,'time',event.date)
    append(card,'h3',event.title)
    append(card,'p',event.description)
  }
}).catch(()=>{/* Keep the inline history when opened offline. */}).finally(setupTimeline)

function setupTimeline() {
  const cards = [...historyList.querySelectorAll('article')]
  const nodes = cards.map(card=>append(card,'i'))
  nodes.forEach(node=>node.className='node')
  const signal = append(historyList,'i')
  signal.className='signal'
  let animations = []
  function animateBranch() {
    animations.forEach(animation=>animation.cancel())
    animations=[]
    const height=historyList.offsetHeight
    if (reduced.matches || !height) return
    const duration=Math.max(6000,cards.length*2200)
    const timing={duration,iterations:Infinity}
    const move = fraction=>'translateY('+(fraction*height-signal.offsetHeight)+'px)'
    animations.push(signal.animate([
      {transform:move(0),opacity:0},
      {transform:move(.09),opacity:1,offset:.072},
      {transform:move(.91),opacity:1,offset:.728},
      {transform:move(1),opacity:0,offset:.8},
      {transform:move(1),opacity:0}
    ],timing))
    cards.forEach((card,i)=>{
      const delay=duration*.8*(card.offsetTop+37)/height
      const pulse={...timing,delay}
      animations.push(nodes[i].animate([
        {transform:'scale(1.45)',background:'white',boxShadow:'0 0 22px 6px #bc91ff'},
        {transform:'scale(1)',offset:.18},
        {transform:'scale(1)'}
      ],pulse),card.querySelector('time').animate([
        {color:'white',textShadow:'0 0 14px #c5a6ff'},
        {color:'var(--accent)',textShadow:'none',offset:.2},
        {color:'var(--accent)',textShadow:'none'}
      ],pulse))
    })
  }
  animateBranch()
  new ResizeObserver(animateBranch).observe(historyList)
  reduced.addEventListener('change',animateBranch)
}

const role = $('#role'), team = $('#team'), search = $('#search')
for (const key of TEAM_ORDER) {
  role.add(new Option(TEAM_NAMES[key],key))
  team.add(new Option(TEAM_NAMES[key],key))
}
role.onchange = ()=>{
  const list = $('#requirements')
  list.replaceChildren()
  for (const criterion of TEAM_CRITERIA[role.value] || []) {
    const card = append(list,'article')
    append(card,'h4',criterion.title)
    append(card,'p',criterion.text)
  }
}
role.onchange()

let data, busy=false, live=false
function render() {
  if (!data) return
  const roster = $('#roster')
  roster.replaceChildren()
  const query = search.value.toLowerCase().trim()
  function group(title, entries) {
    const card = document.createElement('article')
    append(card,'h3',title)
    for (const [entry,label] of entries) {
      const name = typeof entry==='string'?entry:entry?.name
      if (!name || !name.toLowerCase().includes(query)) continue
      const row = append(card,'div')
      if (live && entry.status) {
        const dot = append(row,'i')
        dot.className = entry.status
        dot.title = entry.status
      }
      append(row,'strong',name)
      append(row,'small',label)
    }
    if (card.children.length>1) roster.append(card)
  }
  group('Руководство',[
    ...Object.entries(leadership).flatMap(([key,names])=>names.map(name=>[name,DIRECTOR_TITLES[key]])),
    ...TEAM_ORDER.filter(k=>!team.value||k===team.value).map(k=>[data.directors?.[k],DIRECTOR_TITLES[k]])
  ])
  for (const k of TEAM_ORDER) {
    if (team.value && team.value!==k) continue
    group(TEAM_NAMES[k],RANK_ORDER.flatMap(rank=>(data.teams[k]?.[rank]||[]).map(member=>[member,RANK_TITLES[rank]])))
  }
  if (!roster.children.length) append(roster,'p','Никого не нашли. Измени ник или направление.')
  roster.dispatchEvent(new Event('render'))
}
search.oninput = team.onchange = render
async function refresh() {
  if (busy || $('#members').hidden || document.hidden) return
  busy=true
  if (!data && location.protocol==='file:') {
    // Browsers block local JSON requests when opening index.html directly.
    data={"directors":{"owner":"BTZhora, Onlyyy43, lipMellie","general":"n1ckf1nder","production":"albibekk","creative":"stfuhamorry","brand":"","art":"the_pat4","lit":"","nya":"theburabakara"},"teams":{"production":{"trainee":["xyu0777_25616","stolock","limesweet","qwazyaa","hawertyyy","chpurik0"],"junior":[],"middle":[],"senior":[]},"creative":{"trainee":["wet0680","xyu0777_25616","stolock","conchababki_00006","limesweet","ziv0635","hawertyyy","chpurik0","_0591"],"junior":["zxcmus"],"middle":[],"senior":[]},"art":{"trainee":[],"junior":[],"middle":[],"senior":[]},"lit":{"trainee":["api_gold"],"junior":[],"middle":[],"senior":[]},"brand":{"trainee":[],"junior":[],"middle":[],"senior":[]},"nya":{"trainee":["stolock"],"junior":[],"middle":[],"senior":[]}}}
    $('#source').textContent='Сохранённый состав · проверяем обновления'
    render()
  }
  if (!data) json('data.json').then(snapshot=>{
    if (!data && snapshot.teams) {
      data=snapshot
      $('#source').textContent='Сохранённый состав · проверяем обновления'
      render()
    }
  }).catch(()=>{})
  try {
    const result=await json(api+'/api/data')
    if (!result.teams) throw Error()
    data=result
    live=true
    $('#source').textContent='Обновлено в '+new Date().toLocaleTimeString('ru')
  } catch {
    live=false
    $('#source').textContent=data?'Сохранённый состав · статусы недоступны':'Состав недоступен. Повторим через 30 секунд.'
  } finally { busy=false }
  render()
}
for (const button of all('[data-rule-target]')) {
  button.onclick = () => {
    const section = document.getElementById(button.dataset.ruleTarget)
    section.open = true
    section.querySelector('summary').focus({preventScroll:true})
    section.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'})
  }
}
const menu=$('header nav')
menu.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey) return
  const links=Array.from(menu.querySelectorAll('a'))
  const index=links.indexOf(event.target)
  const next={Home:0, End:links.length-1, ArrowLeft:(index+links.length-1)%links.length, ArrowRight:(index+1)%links.length}
  if (index<0 || !Object.hasOwn(next,event.key)) return
  event.preventDefault()
  links[next[event.key]].focus()
})
function route() {
  const id=location.hash.slice(1)
  const active=['gallery','members','rules','join','merch'].includes(id)?id:'home'
  for (const section of all('main > section')) section.hidden=section.id!==(active==='gallery'?'home':active)
  for (const link of all('nav a')) {
    if (link.hash==='#'+active) link.setAttribute('aria-current','page')
    else link.removeAttribute('aria-current')
  }
  const selected=menu.querySelector('[aria-current]')
  if (menu.scrollWidth>menu.clientWidth) menu.scrollLeft=selected.offsetLeft-menu.offsetLeft-(menu.clientWidth-selected.offsetWidth)/2
  if (active==='merch') $('#drop-title').focus({preventScroll:true})
  if (active==='gallery') $('#gallery').scrollIntoView()
  else window.scrollTo(0,0)
  refresh()
}
window.addEventListener('hashchange',()=>{
  if ($('#drop-viewer').open) $('#drop-viewer').close()
  if ($('#souls').open) $('#souls').close()
  if (location.hash!=='#merch' && !reduced.matches && document.startViewTransition) document.startViewTransition(route)
  else route()
})
document.addEventListener('visibilitychange',refresh)
setInterval(refresh,30000)
route()

const donate=$('#donate')
$('#support').onclick=()=>donate.showModal()
donate.querySelector('form').onsubmit=async e=>{
  e.preventDefault()
  const button=$('#donate .primary')
  if (button.disabled) return
  button.disabled=true
  $('#donate p').textContent='Обработка…'
  try {
    const response=await fetch(api+'/create-payment',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({amount:$('#donate input').valueAsNumber}),
      signal:AbortSignal.timeout(60000)
    })
    const result=await response.json()
    if (!response.ok || !result.confirmation_url) throw Error()
    const url=new URL(result.confirmation_url)
    if (url.protocol!=='https:') throw Error()
    location.assign(url.href)
  } catch {
    $('#donate p').textContent='Не удалось открыть оплату. Попробуй ещё раз позже.'
    button.disabled=false
  }
}
