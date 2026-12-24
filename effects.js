'use strict'
;(()=>{
  // Use the visitor's local calendar, with December starting winter.
  const season = ['winter','spring','summer','autumn'][Math.floor(((new Date().getMonth()+1)%12)/3)]
  document.body.dataset.season = season
  all('.scene i').forEach((particle,i)=>{
    particle.style.left = Math.random()*95+'%'
    particle.style.animationDuration = (7+i%8)+'s'
    particle.style.animationDelay = -(i*3.17%14)+'s'
  })

  const egg = $('#egg')
  let clearEgg, taps=0, reset
  function reveal(message) {
    egg.textContent = message
    egg.classList.add('visible')
    clearTimeout(clearEgg)
    clearEgg=setTimeout(()=>egg.classList.remove('visible'),3200)
  }
  $('.logo').addEventListener('click',()=>{
    clearTimeout(reset)
    taps++
    if (taps>=3) reveal(['2000см до базы','1000см до базы','500см до базы','Ты на базе ✦ BudushaTeam'][taps-3])
    if (taps===6) taps=0
    reset=setTimeout(()=>taps=0,3000)
  })
  search.addEventListener('input',()=>{
    if (search.value.trim()==='2000') reveal('2000см до базы')
    if (search.value.trim().toLowerCase()==='ня') reveal('ฅ^•ﻌ•^ฅ   Ня-команда на связи')
  })

  const map = $('#map'), lines = $('#map svg'), info = $('#starInfo')
  let signature, selected=''
  function drawStars() {
    const people = new Map()
    for (const row of all('#roster article div')) {
      const group = row.parentElement.querySelector('h3').textContent
      const label = row.querySelector('small').textContent
      for (const nick of row.querySelector('strong').textContent.split(',')) {
        const name=nick.trim()
        if (!name) continue
        const person=people.get(name) || {name,roles:[],online:false}
        person.roles.push(group==='Руководство'?label:group+' · '+label)
        person.online ||= !!row.querySelector('.online')
        people.set(name,person)
      }
    }
    const stars = [...people.values()]
    const next=JSON.stringify(stars)
    if (signature===next) return
    signature=next
    $('#sky').hidden=!stars.length
    lines.replaceChildren()
    map.querySelectorAll('button').forEach(el=>el.remove())
    info.replaceChildren()
    if (!stars.length) return
    function connect(a,b) {
      const line=document.createElementNS(lines.namespaceURI,'line')
      for (const [key,value] of Object.entries({x1:a.x,y1:a.y,x2:b.x,y2:b.y})) line.setAttribute(key,value)
      lines.append(line)
    }
    const placed=[{x:200,y:200}]
    const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
    stars.forEach((person,i)=>{
      // Golden angle keeps neighbours apart as the roster changes.
      const angle=i*2.39996-1.3
      const radius=Math.sqrt(52**2+(185**2-52**2)*(i+.25)/stars.length)
      const point={x:200+radius*Math.cos(angle),y:200+radius*Math.sin(angle)}
      const nearest=placed.slice().sort((a,b)=>distance(a,point)-distance(b,point))
      connect(point,nearest[0])
      if (i%3===1 && nearest[1]) connect(point,nearest[1])
      placed.push(point)
      const star=append(map,'button')
      star.style.left=point.x/4+'%'
      star.style.top=point.y/4+'%'
      star.style.setProperty('--offset',-(i%13)*.37+'s')
      star.title=person.name
      star.setAttribute('aria-label',person.name)
      star.classList.toggle('online',person.online)
      function select() {
        selected=person.name
        map.querySelector('.chosen')?.classList.remove('chosen')
        star.classList.add('chosen')
        info.replaceChildren()
        append(info,'strong',person.name)
        append(info,'span',person.roles.join(' / ')+(person.online?' · В сети':''))
      }
      star.onclick=star.onfocus=select
      if (selected===person.name || (!people.has(selected) && i===0)) select()
    })
  }
  $('#roster').addEventListener('render',drawStars)
  drawStars()

  const room=$('#souls'), canvas=room.querySelector('canvas')
  const ctx=canvas.getContext('2d')
  let frameId, width, height
  function glow(rgb) {
    const sprite=document.createElement('canvas')
    sprite.width=sprite.height=192
    const brush=sprite.getContext('2d')
    const halo=brush.createRadialGradient(96,96,0,96,96,96)
    halo.addColorStop(0,'white')
    halo.addColorStop(.055,'rgb('+rgb+')')
    for(const [stop,alpha] of [[.11,.8],[.24,.32],[.52,.085],[1,0]]) halo.addColorStop(stop,'rgba('+rgb+','+alpha+')')
    brush.fillStyle=halo
    brush.fillRect(0,0,192,192)
    return sprite
  }
  const lights=[glow('255,220,80'),glow('202,165,255')]
  function paint(ms) {
    if (!room.open) return
    const t=reduced.matches ? .65:ms/1000
    const unit=Math.min(width,height)
    ctx.clearRect(0,0,width,height)
    ctx.globalCompositeOperation='lighter'
    lights.forEach((sprite,index)=>{
      for(let i=56;i>=0;i--){
        const u=t-i*.021, f=1-i/57
        const angle=u*.78+Math.sin(u*1.4)*.11+index*Math.PI
        const r=unit*(.162+.022*Math.sin(u*1.15))
        const x=width/2+r*Math.cos(angle)
        const y=height/2+r*Math.sin(angle)
        const size=unit*(i===0 ? .26:.075*f)*(1+.09*Math.cos(u*3+index))
        ctx.globalAlpha=i===0?1:.27*f*f
        ctx.drawImage(sprite,x-size/2,y-size/2,size,size)
      }
    })
    if (!reduced.matches) frameId=requestAnimationFrame(paint)
  }
  function resizeRoom() {
    if (!room.open) return
    cancelAnimationFrame(frameId)
    const scale=Math.min(devicePixelRatio,2)
    width=canvas.width=Math.round(room.clientWidth*scale)
    height=canvas.height=Math.round(room.clientHeight*scale)
    paint(performance.now())
  }
  $('#secret').onclick=()=>{
    room.showModal()
    resizeRoom()
  }
  room.onclick=()=>room.close()
  room.onclose=()=>cancelAnimationFrame(frameId)
  window.addEventListener('resize',resizeRoom)
  reduced.addEventListener('change',resizeRoom)
})()
