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
  const compact=matchMedia('(max-width:760px)')
  let signature, selected=leadership.owner[0]
  function drawStars() {
    if (!data) return
    const mobile=compact.matches
    const query=search.value.trim().toLowerCase()
    const next=JSON.stringify([mobile,query,team.value,data.directors,data.teams])
    if (signature===next) return
    signature=next
    $('#sky').hidden=false
    lines.replaceChildren()
    map.querySelectorAll('button,i').forEach(el=>el.remove())
    const named=[]
    function connect([x1,y1],[x2,y2],color,opacity=.48) {
      const line=document.createElementNS(lines.namespaceURI,'line')
      for (const [key,value] of Object.entries({x1,y1,x2,y2,stroke:color,opacity})) line.setAttribute(key,value)
      lines.append(line)
    }
    function star([x,y],color,name,role,level) {
      const el=append(map,name?'button':'i')
      el.style.left=x+'%'
      el.style.top=y+'%'
      el.style.setProperty('--tone',color)
      el.style.setProperty('--offset',-(x+y)%5+'s')
      el.className=level
      if (!name) {
        el.setAttribute('aria-hidden','true')
        return
      }
      append(el,'span',name)
      el.title=role
      el.setAttribute('aria-label',name+' — '+role)
      function select() {
        selected=name
        map.querySelector('.chosen')?.classList.remove('chosen')
        el.classList.add('chosen')
        info.textContent=name+' · '+role
        info.style.color=color
      }
      el.onclick=el.onfocus=select
      named.push({name,select})
    }
    const owners=mobile?[[33,49],[67,49]]:[[42,48],[58,48]]
    const generals=mobile?[[50,33],[50,65]]:[[28,48],[72,48]]
    connect(...owners,roleColors.owner,.85)
    for (let side=0;side<2;side++) {
      star(owners[side],side?roleColors.owner:'#fff',leadership.owner[side],DIRECTOR_TITLES.owner,side?'founder pink':'founder')
      star(generals[side],roleColors.general,leadership.general[side],DIRECTOR_TITLES.general,'general')
      connect(owners[side],generals[side],roleColors.general,.75)
      if (mobile) connect(owners[1-side],generals[side],roleColors.general)
    }
    // Each half fans out from its general director. Empty roles have no nickname.
    const branches=[['production','brand','art'],['creative','lit','nya']]
    branches.forEach((keys,side)=>keys.forEach((key,slot)=>{
      if (team.value && team.value!==key) return
      const nick=entry=>typeof entry==='string'?entry:entry?.name || ''
      const director=nick(data.directors?.[key]).trim()
      const members=new Set(RANK_ORDER.flatMap(rank=>data.teams[key]?.[rank]||[]).map(nick)
        .filter(name=>name && name.toLowerCase().includes(query)))
      if (!members.size && (!director || !director.toLowerCase().includes(query))) return
      const color=roleColors[key]
      const sign=side?1:-1
      const point=mobile?[19+31*slot,side?80:18]:[50+sign*(slot===1?35:29),21+27*slot]
      connect(generals[side],point,color)
      star(point,color,director,DIRECTOR_TITLES[key],'director')
      for (let i=0;i<members.size;i++) {
        const angle=(i*2.39996)%Math.PI
        const r=Math.sqrt((i+1)/members.size)
        const spread=Math.cos(angle)*r
        const reach=(.32+.68*Math.sin(angle)*r)
        const leaf=mobile
          ? [point[0]+spread*13,point[1]+sign*(side?5+reach*10:reach*14)]
          : [point[0]+sign*reach*(slot===1?12:17),point[1]+spread*11]
        connect(point,leaf,color,.3)
        star(leaf,color,null,null,'satellite')
      }
    }))
    const match=named.find(p=>query && p.name.toLowerCase().includes(query))
    ;(match || named.find(p=>p.name===selected) || named[0]).select()
  }
  $('#roster').addEventListener('render',drawStars)
  compact.addEventListener('change',drawStars)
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
