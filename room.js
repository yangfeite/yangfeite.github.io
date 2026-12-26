'use strict'
// 忘醒键. Artwork coordinates are percentages of the uncropped 1672 × 941 still.
const attic=(()=>{
  const SAVE='feite.attic.v1', STATION=964, COMBINATION=[4,2,7]
  const objects={
    photo:[51.5,40,8,17,'Photograph','墙上的照片'],
    lamp:[37.5,46,11,17,'Desk lamp','台灯'],
    radio:[22.8,66.7,15,17,'Radio','收音机'],
    drawer:[51.5,88.4,24,10,'Drawer','抽屉'],
    computer:[71.6,54,17,24,'Computer','电脑'],
    letter:[52,76.3,14,6.5,'Letter paper','桌上的信纸']
  }
  // Published WeChat links. Only add title, date and paragraphs when sourced.
  const posts=[
    {
      url:'https://mp.weixin.qq.com/s?__biz=MzY5MDMzNzY1MA==&mid=2247483685&idx=1&sn=3d5adc7574f12bc0ebf0aec664465dd3&clicktag=&scene=319&fromweappid=&nearchildidx=0&nearchildpercent=0&subscene=1',
      qr:'attic/wangxingjian-article.webp'
    }
  ]
  const postLabel=()=>tr('WeChat archive','公众号旧文')
  const fileNumber=i=>String(i+1).padStart(2,'0')
  const escapeText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
  // The three personal folders keep their original bilingual title and body fields.
  const shelves=[
    {name:['Small days','日常'],pages:[]},
    {name:['People','人与人'],pages:[]},
    {name:['Time','时间'],pages:[]}
  ]
  const paths={
    chat:'<path d="M13.8 8.1C13 4.1 7.3 2.8 3.7 5.5.8 7.7 1 12 4.4 13.7L4 16.6l3.2-1.7h1.4M22.4 14.1c0 1.6-.8 3-2.2 4.1l.5 2.4-3-1.4a8.5 8.5 0 0 1-1.7.2c-3.5 0-6.4-2.3-6.4-5.3s2.9-5.3 6.4-5.3 6.4 2.3 6.4 5.3Z"/><path stroke-width="2.1" d="M6 8.4h.1m4.1 0h.1m3.5 5h.1m4.1 0h.1"/>',
    door:'<path d="M3 21h18M5 21V4h13v17m-3 0V6l-9-2m6 9h.35"/>',
    left:'<path d="m14 5-7 7 7 7"/>',
    right:'<path d="m10 5 7 7-7 7"/>',
    light:'<path d="M8.7 16.6c0-2-3.3-3.1-3.3-7.5a6.6 6.6 0 1 1 13.2 0c0 4.4-3.3 5.5-3.3 7.5ZM9 20h6m-4.5 2h3"/>',
    rain:'<path d="M6 15a4.6 4.6 0 0 1 .3-9.2 6 6 0 0 1 11.3 2.1A3.8 3.8 0 0 1 18 15M9 14l-2 5m7-6-3 8m5-4-1 3"/>',
    sound:'<path d="M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4"/>',
    moon:'<path d="M10 3a9.2 9.2 0 1 0 11 11A8.5 8.5 0 0 1 10 3Z"/><path d="M17 3v6m-3-3h6"/>',
    flip:'<path d="M6 15C0 14 0 9 6 8m12 0c6 1 6 6 0 7M6 12v3H3m15-4V8h3M9 5l6-2v18l-6-2z"/>',
    folder:'<path d="M2.5 18.5V5h7l2 2h10v11.5zM3 10h18"/>',
    up:'<path d="M5 15l7-7 7 7"/>'
  }
  const glyph=(id,size=19)=>paths[id]?`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[id]}</svg>`:icon(id,size)
  const act=(name,label,style='')=>`<button type="button" class="${style}" data-act="${name}">${label}</button>`
  const chatBtn=()=>act('wechat',glyph('chat',21)+tr('WeChat','微信公众号'),'wx-link')
  const filmLink=()=>`<a href="film/" class="tide-link film-link" aria-label="${tr('Play The Fourth Exposure in Chinese','解谜游戏 · 第四张底片')}" title="${tr('The Fourth Exposure · Chinese','第四张底片')}"><svg width="25" height="22" viewBox="0 0 30 26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"><path d="M2 7h6l2-4h9l3 4h6v16H2ZM20 15a5.5 5.5 0 1 1-11 0 5.5 5.5 0 1 1 11 0M23 10h2M4 4h3"/></svg><span>${tr('Fourth Exposure','第四张底片')}</span></a>`
  const gameLink=()=>`<a href="#tide" class="tide-link" aria-label="${tr('Play The Tidal Post Office','解谜游戏 · 退潮邮局')}"><svg width="26" height="23" viewBox="0 0 36 28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M18 10C11 5 8 4 2 4q0 9 8 11c-4 4-1 7-2 10 6-1 8-5 10-10 3 5 4 8 10 10-1-3 2-6-2-10 7-2 8-7 8-11-8 0-11 3-16 6Zm0 0q0-6-6-8m6 8q0-6 6-8m-6 6v12m-8-5 8-4 8 4"/><path stroke-width="3" stroke-linecap="round" d="M9 10h.1m17 0h.1"/></svg><span>${tr('Tidal Post','退潮邮局')}</span></a>`
  const bodyDialog=()=>`<dialog class="attic-modal" aria-labelledby="inspect-title"><div class="r-inner"></div></dialog>`
  function entrance(){
    return `<div class="attic-portal">
      <a href="#room" class="attic-link" aria-label="${tr('Explore the room','进入房间')} · 忘醒键">
        <img src="attic/blue-hour.webp" alt="" width="1942" height="809">
        <span class="window-title" lang="zh-CN">忘醒键</span>
        <span class="window-caption">${tr('Life beyond the page','关于生活，和生活中的人。')}</span>
        <span class="enter-room">${glyph('door',20)} ${tr('Study','雨夜书房')}</span>
      </a>
      ${gameLink()}${filmLink()}${chatBtn()}${bodyDialog()}
    </div>`
  }
  const defaultState=()=>({back:false,lit:false,channel:892,tuned:false,digits:[0,0,0],open:false,key:false,fitted:false,awake:false})
  function recover(){
    const s=defaultState()
    try{
      const data=JSON.parse(localStorage.getItem(SAVE))
      for(const k of Object.keys(s))if(typeof s[k]==='boolean')s[k]=data[k]===true
      if(Number.isInteger(data.channel)&&data.channel>=880&&data.channel<=1080)s.channel=data.channel
      if(Array.isArray(data.digits)&&data.digits.length===3&&data.digits.every(x=>Number.isInteger(x)&&x>=0&&x<10))s.digits=data.digits
    }catch{}
    return s
  }
  let state=defaultState(), controller, dialog, audioEl, monitor, pan, note='', current='', returnTo='', firstFocus
  const listen=(node,evt,handler)=>node.addEventListener(evt,handler,{signal:controller.signal})
  function leave(){
    controller?.abort()
    monitor?.disconnect()
    if(dialog?.open)dialog.close()
    audioEl?.pause()
    if(bg){bg.pause();bg=null;gameObjects.stop()}
    rainWasOn=false
    audioEl=dialog=pan=monitor=null
    current=returnTo=''
  }
  function wireAbout(main){
    controller=new AbortController()
    dialog=main.querySelector('dialog')
    bind(main)
    const link=main.querySelector('.attic-link')
    let cached
    const prefetch=()=>{
      if(cached||navigator.connection?.saveData)return
      cached=new Image()
      cached.src='attic/study.webp'
    }
    listen(link,'pointerenter',prefetch)
    listen(link,'focus',prefetch)
  }
  function bind(main){
    listen(main,'click',e=>{
      if(e.target===dialog){dialog.close();return}
      const button=e.target.closest('[data-act]')
      if(button)handle(button.dataset.act,button)
    })
    listen(dialog,'close',()=>{
      firstFocus?.focus({preventScroll:true})
      current=returnTo=''
    })
    listen(dialog,'input',e=>{
      if(e.target.id==='frequency'){
        if(+e.target.value!==state.channel)roomTouch(+e.target.value===STATION?'lamp':'higher')
        tune(+e.target.value)
      }
      if(e.target.id==='unsent')note=e.target.value
    })
  }
  function enter(main){
    state=recover()
    controller=new AbortController()
    main.innerHTML=`<div class="attic" data-awake="${state.awake}">
      <div class="r-pan">
        <div class="r-scene r-awakening">
          <img class="r-still" fetchpriority="high" width="1672" height="941" draggable="false" src="attic/study.webp" alt="${tr('At a rainy window, a desk with a lamp, radio, photograph, drawer, letter and computer.','雨夜窗边的书桌，桌上放着收音机、台灯、信纸和电脑。墙上贴着一张照片，桌下有一只抽屉。')}">
          <span class="r-glow"></span><span class="r-screen" aria-hidden="true">忘醒键<span>_</span></span>
          ${Object.entries(objects).map(([id,[x,y,w,h,en,zh]])=>`<button data-act="${id}" class="r-spot" aria-label="${tr(en,zh)}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><i></i><span>${tr(en,zh)}</span></button>`).join('')}
        </div>
      </div>
      <div class="r-top">
        <a href="#about" class="r-back">${glyph('door',21)}${tr('About','关于')}</a>
        <h1 lang="zh-CN">忘醒键</h1>
        <div>${gameLink()}${filmLink()}${act('music',glyph('sound'),'r-score')}${act('sound',glyph('rain')+'<span>'+tr('Rain','雨声')+'</span>','r-sound')}${chatBtn()}</div>
      </div>
      <div class="r-sides">${act('left',glyph('left',21),'r-left')}${act('right',glyph('right',21),'r-right')}</div>
      <div class="r-bottom">
        ${act('book',glyph('note',20)+'<span>'+tr('Clues','线索簿')+'</span> <small id="r-score"></small>','r-book')}
        <div id="r-goal" role="status"></div>
        ${act('hint',glyph('light',20)+tr('Hint','提示'),'r-hint')}
      </div>
      <audio id="r-audio" src="attic/rain.mp3" loop preload="none"></audio>
      ${bodyDialog()}
    </div>`
    dialog=main.querySelector('dialog')
    audioEl=$('#r-audio')
    audioEl.volume=.38
    attachRoomSound(main)
    bind(main)
    pan=$('.r-pan')
    const still=$('.r-still')
    const reveal=()=>still.parentElement?.classList.remove('r-awakening')
    if(still.complete)reveal()
    else{listen(still,'load',reveal);listen(still,'error',reveal)}
    const lateral=$('.r-sides')
    $('.r-left').setAttribute('aria-label',tr('Look left','向左看'))
    $('.r-right').setAttribute('aria-label',tr('Look right','向右看'))
    const arrows=()=>{
      const left=pan.scrollLeft,rest=pan.scrollWidth-pan.clientWidth-left
      lateral.hidden=pan.scrollWidth<=pan.clientWidth*1.42
      $('.r-left').disabled=left<2
      $('.r-right').disabled=rest<2
    }
    const center=()=>{
      pan.scrollLeft=pan.scrollWidth/2-pan.clientWidth/2
      arrows()
    }
    listen(pan,'scroll',arrows)
    listen(pan,'focusin',e=>{
      if(e.target.matches(':focus-visible'))e.target.scrollIntoView({inline:'center',block:'nearest'})
    })
    listen(main,'keydown',e=>{
      if(dialog.open||!['ArrowLeft','ArrowRight'].includes(e.key))return
      e.preventDefault()
      look(e.key==='ArrowRight'?1:-1)
    })
    center()
    if(typeof ResizeObserver!=='undefined'){
      monitor=new ResizeObserver(center)
      monitor.observe(pan)
    }else listen(window,'resize',center)
    $('.r-sound').setAttribute('aria-pressed','false')
    sync()
  }
  function look(dir){
    pan.scrollBy({left:dir*pan.clientWidth*.72,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  }
  function sync(){
    if(!pan)return
    try{localStorage.setItem(SAVE,JSON.stringify(state))}catch{}
    const s=state
    $('#r-score').textContent=[s.lit,s.tuned,s.key,s.awake].filter(Boolean).length+' / 4'
    $('.attic').dataset.awake=s.awake
    for(const [id,done] of Object.entries({photo:s.back,lamp:s.lit,radio:s.tuned,drawer:s.key,computer:s.awake,letter:!!note.trim()})){
      $('.r-spot[data-act="'+id+'"]').classList.toggle('found',done)
    }
    $('#r-goal').textContent=s.awake?tr('The screen is awake.','屏幕亮了。'):
      s.fitted?tr('Press the new key.','按下那颗键。'):
      s.key?tr('A keycap, but where does it fit?','这颗键帽，该放在哪里？'):
      s.open?tr('Something is in the drawer.','抽屉里有东西。'):
      s.tuned?tr('Three lights, three numbers.','三列灯，三个数字。'):
      s.lit?tr('Find the frequency.','找一找这个频率。'):
      s.back?tr('Hold it to the light.','借一点光，看看背面。'):
      tr('Explore the desk. Find the missing key.','点击光点，找回丢失的键帽。')
  }
  function show(id,title,contents,sub=''){
    if(!dialog.open)firstFocus=document.activeElement
    current=id
    dialog.dataset.view=id
    if(bg)bg.volume=id==='radio' ? .12:.21
    const picture={photo:'camera',lamp:'lamp',radio:'radio',drawer:'key',computer:'key',archive:'lamp',found:'key',hint:'lamp'}[id]||'paper'
    const badge=typeof gameObjects==='undefined'?'':gameObjects.sketch(picture)
    dialog.querySelector('.r-inner').innerHTML=`<div class="r-bar">${badge}<h2 id="inspect-title" tabindex="-1">${title}</h2>
    <button data-act="close" aria-label="${tr('Close','关闭')}">${glyph('close',21)}</button></div>
    <div class="r-object">${contents}</div>${sub?`<div class="r-detail" role="status">${sub}</div>`:''}`
    if(!dialog.open)dialog.showModal()
    dialog.scrollTop=0
    $('#inspect-title').focus({preventScroll:true})
  }
  function wechat(){
    const name=tr('WeChat Official Account','微信公众号')
    const profileUrl='https://mp.weixin.qq.com/mp/profile_ext?action=home&__biz=MzY5MDMzNzY1MA==#wechat_redirect'
    show('wechat',name,`<div class="r-wxphoto"><span lang="zh-CN" id="r-name">忘醒键</span></div>
      <figure class="r-wxcode">
        <img src="attic/wangxingjian-profile.png" width="472" height="472" alt="${tr('QR code for the 忘醒键 WeChat profile','忘醒键公众号主页二维码')}">
        <figcaption>${tr('Scan with WeChat to view the profile.','用微信扫码进入公众号主页')}</figcaption>
      </figure>
      <div class="r-wxactions">
        <a class="r-primary" href="${profileUrl.replaceAll('&','&amp;')}" target="_blank" rel="noopener noreferrer">${tr('Open WeChat profile','打开公众号主页')}<span aria-hidden="true">↗</span></a>
        ${act('copy',tr('Copy account name','复制公众号名称'),'r-plain')}
      </div>
      ${returnTo?act(returnTo,returnTo==='archive'?tr('Back to the index','回到目录'):tr('Back to the archive','返回旧文'),'r-plain'):''}`)
  }
  async function copyName(button){
    const manual=()=>{
      const sel=window.getSelection()
      const range=document.createRange()
      range.selectNodeContents($('#r-name'));sel.removeAllRanges();sel.addRange(range)
    }
    let ok=false
    try{await navigator.clipboard.writeText('忘醒键');ok=true}catch{
      if(!button.isConnected)return
      manual()
      try{ok=document.execCommand('copy')}catch{}
      if(ok)window.getSelection().removeAllRanges()
    }
    button.textContent=ok?tr('Copied · 忘醒键','已复制 · 忘醒键'):tr('Select and copy 忘醒键','请长按或选中「忘醒键」复制')
  }

  // Keep the score independent from the rain switch, and stop at every route exit.
  let bg=null, wantsMusic=true, rainWasOn=false
  function soundLabel(){
    const button=$('.r-score')
    const title=tr('Music & objects · Before the Rain Ends','音乐与物件声 · 雨停之前')
    button.setAttribute('aria-pressed',String(wantsMusic))
    button.setAttribute('aria-label',title)
    button.title=title
    button.innerHTML=(wantsMusic?glyph('sound',21):'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m-5 0 5-5"/></svg>')+'<span>'+tr('Music','音乐')+'</span>'
  }
  function playRoom(){
    if(!bg||!wantsMusic||document.hidden)return
    if(bg.paused)bg.play().catch(()=>{})
    gameObjects.prime()
  }
  function attachRoomSound(main){
    if(typeof Audio==='undefined')return
    try{wantsMusic=localStorage.getItem('feite.room.audio')!=='off'}catch{}
    bg=new Audio('music/study.mp3')
    bg.preload='none';bg.loop=true;bg.volume=.29
    soundLabel()
    listen(main,'pointerdown',playRoom)
    listen(main,'keydown',playRoom)
    listen(dialog,'close',()=>{if(bg)bg.volume=.29})
    listen(document,'visibilitychange',()=>{
      if(document.hidden){
        bg.pause()
        rainWasOn=!audioEl.paused
        audioEl.pause()
      }else{
        playRoom()
        if(rainWasOn)audioEl.play().catch(()=>{})
      }
    })
    listen(window,'pagehide',()=>{bg?.pause();audioEl?.pause()})
    playRoom()
  }
  function roomTouch(name){
    if(!bg||!wantsMusic)return
    playRoom()
    const cue={photo:'flip',flip:'flip',lamp:'latch',radio:'tune',higher:'tick',lower:'tick',wheel:'gear',drawer:state.open?'wood':'latch',unlock:state.digits.every((d,i)=>d===COMBINATION[i])?'wood':'latch',take:'lens',fit:'latch',wake:'tick',computer:'tick',folder:'flip',page:'flip',book:'flip',letter:'scribble',archive:'tick',post:'flip',posts:'flip',hint:'flip'}[name]
    if(cue)gameObjects.play(cue)
  }

  function toggleRain(){
    const btn=$('.r-sound'),player=audioEl
    function update(on){
      btn.innerHTML=glyph(on?'sound':'rain')+'<span>'+tr('Rain','雨声')+'</span>'
      btn.setAttribute('aria-pressed',String(on))
    }
    if(!player.paused){player.pause();update(false);return}
    player.play().then(()=>update(!player.paused)).catch(()=>{
      update(false)
      if(player===audioEl)$('#r-goal').textContent=tr('Rain unavailable. Try again.','未能播放雨声，请重试。')
    })
  }


  const primary=(id,txt)=>act(id,txt,'r-primary')
  const plain=(id,txt)=>act(id,txt,'r-plain')
  const next=(id,txt)=>act(id,txt,'r-plain r-next')
  const cap=()=>`<span class="r-cap"><span>${glyph('moon',24)}忘醒</span></span>`
  const paper=()=>`<span class="r-print"><img draggable="false" src="attic/dusk.webp" alt="${tr('Power lines at sunset','晚霞里的电线杆')}"></span>`
  const reverse=()=>`<span class="r-reverse"><span>FM</span><b>96.4</b><span>MHz</span></span>`
  function photo(){
    show('photo',tr('A photograph','一张拍立得'),
      `<button class="r-flip" data-act="flip" aria-label="${tr('Turn the photo','翻转照片')}"><span class="r-rotate" aria-hidden="true">${paper()}${reverse()}</span></button>
       ${act('flip',glyph('flip',21)+tr('Turn over','翻面'),'r-primary')}
       <div id="r-fiber" hidden>${next('lamp',tr('Hold it to the lamp','把照片举到灯下'))}</div>`,
      tr('The edges are worn smooth.','相纸的边角已经磨圆了。'))
    if(state.back)flip(true)
  }
  function flip(initial=false){
    const card=$('.r-flip')
    const back=initial||!card.classList.contains('turned')
    card.classList.toggle('turned',back)
    $('#r-fiber').hidden=!back
    $('.r-detail').textContent=back?tr('The ink has faded.','背面的墨水褪色了。'):tr('The edges are worn smooth.','相纸的边角已经磨圆了。')
    if(back){state.back=true;sync()}
  }
  function lamp(){
    if(!state.back){
      show('lamp',tr('Desk lamp','台灯'),`<div class="r-lamp"></div>${next('photo',tr('Take down the photograph','取下墙上的照片'))}`,tr('Light falls across a corner of a photograph.','灯光落在了照片的一角。'))
      return
    }
    state.lit=true
    sync()
    show('lamp',tr('In the lamplight','在灯下'),`<div class="r-lit">${reverse()}</div>${next('radio',tr('Try the radio','试试收音机'))}`,tr('A frequency appears through the paper.','迎着光，纸里浮出了一组数字。'))
  }
  const bands=()=>`<div class="r-bands" role="img" aria-label="${tr('Signal bars, from left to right','信号灯，从左到右')} ${COMBINATION.join(' · ')}">${COMBINATION.map(n=>'<span>'+Array.from({length:8},(_,i)=>'<i class="'+(i<n?'on':'')+'"></i>').join('')+'</span>').join('')}</div>`
  function radio(){
    show('radio',tr('The radio','收音机'),`<div class="r-radio">
        <div class="r-scale"><span>FM</span><output id="mhz"></output><small>MHz</small>${bands()}</div>
        <div class="r-tune"><span>88</span><span>92</span><span>96</span><span>100</span><span>104</span><span>108</span></div>
        <input id="frequency" min="880" max="1080" type="range" aria-label="${tr('FM frequency','调频')}" step="1" value="${state.channel}">
        <div class="r-speaker"><div></div>${act('lower','−','r-nudge')}<span></span>${act('higher','+','r-nudge')}</div>
      </div>
      <div class="r-dialmark">${state.lit?tr('Written on the photo','照片背面')+'　FM 96.4':next('photo',tr('Check the photograph','查看照片'))}</div>
      <div id="r-pickup">${next('drawer',tr('Look at the drawer','看看抽屉'))}</div>`,'…')
    for(const [id,txt] of [['lower','−'],['higher','+']])$('[data-act="'+id+'"]').setAttribute('aria-label',txt+' 0.1 MHz')
    tune(state.channel)
  }
  function tune(value){
    const f=Math.max(880,Math.min(1080,value)),ok=f===STATION
    state.channel=f
    if(ok)state.tuned=true
    const slider=$('#frequency'),text=(f/10).toFixed(1)
    slider.value=f
    slider.setAttribute('aria-valuetext',text+' MHz')
    $('#mhz').textContent=text
    $('.r-radio').style.setProperty('--angle',((f-880)*1.4-140)+'deg')
    $('.r-bands').classList.toggle('received',ok)
    $('.r-bands').setAttribute('aria-hidden',String(!ok))
    $('#r-pickup').classList.toggle('enabled',ok)
    $('.r-detail').textContent=ok?tr('Count the lit bars from left to right.','从左往右，数一数每列亮了几格。'):
      Math.abs(f-STATION)<6?tr('A signal nearby. Use − or + to fine-tune.','快有信号了，用 − 或 + 微调。'):tr('Drag to tune. Use − or + for tenths.','拖动调频，用 − 或 + 微调。')
    sync()
  }
  function drawer(){
    if(state.open){
      show('drawer',tr('Inside the drawer','抽屉里'),`<div class="r-case">${state.key?glyph('moon',38):'<button data-act="take" aria-label="'+tr('Take the key','拿起忘醒键')+'">'+cap()+'</button>'}</div>
        ${state.key?next('computer',tr('Go to the computer','去电脑前')):primary('take',tr('Pick up the keycap','拾起键帽'))}`,
        state.key?tr('The drawer is empty.','抽屉已经空了。'):tr('Two characters are engraved on the key.','键帽上刻着两个字。'))
      return
    }
    const adjust=(i,d)=>`<button data-act="wheel.${i}.${d}" aria-label="${tr('Wheel '+(i+1),'第'+(i+1)+'位')} ${d===1?'+':'−'} 1">${glyph(d===1?'up':'down',22)}</button>`
    show('drawer',tr('The combination lock','抽屉上的锁'),`<div class="r-lock">
      ${state.digits.map((digit,i)=>`<div>${adjust(i,1)}<output aria-live="polite">${digit}</output>${adjust(i,-1)}</div>`).join('')}
      </div>${primary('unlock',tr('Pull the drawer','拉开抽屉'))}
      ${state.tuned?`<div class="r-reminder">${bands()}${tr('Radio signal','收音机信号')}</div>`:next('radio',tr('Inspect the radio','去收音机旁'))}`,
      tr('Three columns, just like the lights on the radio.','三列数字，和收音机上的灯一样。'))
  }
  function keyboard(){
    if(state.awake){archive();return}
    const label=state.fitted?tr('Press the key','按下忘醒键'):state.key?tr('Fit the keycap','装上键帽'):tr('Look for the keycap','寻找键帽')
    const emptyKeys=n=>'<span class="r-key"></span>'.repeat(n)
    const action=state.fitted?'wake':state.key?'fit':'drawer'
    show('computer',tr('The keyboard','键盘'),`<div class="r-keyboard">
      <div>${emptyKeys(7)}</div>
      <div>${emptyKeys(3)}<button data-act="${action}" aria-label="${tr('Keyboard slot','键盘上的键位')}">${state.fitted?cap():'<span class="r-socket">+</span>'}</button>${emptyKeys(2)}</div>
      <div>${emptyKeys(2)}<span class="r-key r-space"></span>${emptyKeys(2)}</div>
      </div>${primary(action,label)}`,
      state.fitted?tr('It fits.','咔哒。刚刚好。'):state.key?tr('The new key should fit here.','这块空缺正好能放下那颗键帽。'):tr('There is a gap just above the space bar.','空格键上方，少了一颗键。'))
  }
  function archive(){
    show('archive',tr('Personal writings','私人随笔'),`<div class="r-crt">
      <div class="r-console"><div>忘醒键<span>_</span></div>
      ${act('posts',glyph('folder',20)+postLabel()+'<small>'+String(posts.length).padStart(2,'0')+'</small>','r-post-folder')}
      ${shelves.map(({name,pages},i)=>act('folder.'+i,glyph('folder',20)+name[lang]+'<small>'+String(pages.length).padStart(2,'0')+'</small>')).join('')}
      </div></div>
      ${chatBtn()}${plain('letter',tr('Write a letter to yourself','给自己写一封信'))}`)
  }
  function postIndex(){
    if(posts.length===1){readPost(0);return}
    const rows=posts.map((post,i)=>act('post.'+i,
      '<small>'+fileNumber(i)+'</small><span lang="zh-CN">'+escapeText(post.title||'忘醒键')+'</span>'+
      (post.date?'<time>'+escapeText(post.date)+'</time>':''),'r-post-row')).join('')
    show('posts',postLabel(),`<div class="r-crt"><div class="r-console">
      <div>忘醒键<span>_</span></div>${rows}</div></div>
      <div class="r-items">${plain('archive',tr('Index','返回目录'))}${chatBtn()}</div>`)
  }
  function readPost(i){
    const post=posts[i]
    if(!post)return
    const body=(post.paragraphs||[]).map(p=>'<p>'+escapeText(p)+'</p>').join('')
    const title=post.title?'<h3 lang="zh-CN">'+escapeText(post.title)+'</h3>':''
    const date=post.date?'<time>'+escapeText(post.date)+'</time>':''
    const code=post.qr?`<figure class="r-post-code">
      <img src="${escapeText(post.qr)}" alt="${tr('QR code for this article','这篇文章的二维码')}" width="238" height="234">
      <figcaption>${tr('Scan with WeChat to read','用微信扫码阅读原文')}</figcaption></figure>`:''
    show('post',postLabel(),`<article class="r-printout">
      <div class="r-imprint"><span lang="zh-CN">忘醒键</span>${date}<small>NO. ${fileNumber(i)}</small></div>
      ${title}${body?'<div class="r-post-text" lang="zh-CN">'+body+'</div>':''}${code}
      <a href="${escapeText(post.url)}" class="r-source" rel="noopener noreferrer" target="_blank">${tr('Read on WeChat','打开微信原文')}<span aria-hidden="true">↗</span></a>
      </article><div class="r-items">
      ${posts.length>1?plain('posts',tr('All entries','返回旧文列表')):plain('archive',tr('Index','返回目录'))}
      ${plain('wechat',tr('More on WeChat','去公众号看更多'))}</div>`)
    dialog.dataset.post=String(i)
  }
  function folder(i){
    const shelf=shelves[i]
    show('folder',shelf.name[lang],
      `<div class="r-crt"><div class="r-console">${shelf.pages.length?shelf.pages.map(({title},j)=>act('page.'+i+'.'+j,title[lang])).join(''):
      `<div>${glyph('folder',28)}<br>${tr('No essays here yet.','还没有收录随笔。')}<span>_</span></div>`}</div></div>
      ${plain('archive',tr('Index','返回目录'))}${chatBtn()}`)
  }
  function letter(){
    show('letter',tr('An unsent letter','一封不寄出的信'),`<textarea id="unsent" rows="6" aria-label="${tr('A letter to yourself','给自己写一封信')}" placeholder="${tr('Dear future me,','写给以后读到这里的我，')}"></textarea>
      ${primary('close',tr('Fold the paper','折起信纸'))}${state.awake?plain('archive',tr('Back to the index','回到目录')):''}`,
      tr('Kept only in this tab until you refresh or close it. Nothing is sent.','只留在当前页面，刷新或关闭后消失，不会发送。'))
    $('#unsent').value=note
  }

  function clues(){
    const s=state
    return [
      [s.lit,'photo',tr('Ink on the back','相纸上的墨迹'),'FM 96.4'],
      [s.tuned,'radio',tr('Radio lights','收音机信号'),bands()],
      [s.key,'drawer',tr('Keycap','忘醒键帽'),glyph('moon',22)],
      [s.awake,'computer',tr('Personal writings','随笔目录'),glyph('folder',22)]
    ]
  }
  function book(){
    show('book',tr('Clue book','线索簿'),
      `<div class="r-index">${clues().map(([done,id,name,value],i)=>act(id,`${name}<small>${done?value:'···'}</small>`)).join('')}</div>
        <div class="r-items">${Object.entries(objects).map(([id,o])=>plain(id,o[lang+4])).join('')}</div>
        ${plain('confirm',glyph('reset',16)+tr('Restart','重新探索'))}`)
  }
  function hint(){
    const s=state
    const [id,text]=!s.back?['photo',tr('Take the print off the wall and turn it over.','拿下台灯旁边的照片，翻过来看看。')]:
      !s.lit?['lamp',tr('Hold the back of the photo to the lamp.','把照片背面举到灯下，墨迹会显现。')]:
      !s.tuned?['radio',tr('Set the radio to 96.4 MHz with the slider and the fine controls.','把收音机调到 96.4 MHz，可以用加减键微调。')]:
      !s.open?['drawer',tr('Count the lights from left to right. Enter 4, 2, 7 on the drawer.','从左往右数亮起的格数。把抽屉的锁拨到 4、2、7，再拉开。')]:
      !s.key?['drawer',tr('Pick up the keycap in the drawer.','别忘了拿起抽屉里的键帽。')]:
      ['computer',s.awake?tr('The essays live on the computer.','电脑中有随笔的目录。'):tr('Fit the key above the space bar, then press it.','把键帽嵌到空格键上方，再按下去。')]
    show('hint',tr('Hint','提示'),`<div class="r-prose">${text}</div>${next(id,objects[id][lang+4])}`)
  }
  function handle(action,button){
    const [id,a,b]=action.split('.')
    roomTouch(id)
    switch(id){
      case 'close':sync();dialog.close();break
      case 'wechat':
        returnTo=current==='post'?'post.'+dialog.dataset.post:current==='posts'?'posts':['archive','folder'].includes(current)?'archive':''
        wechat();break
      case 'copy':copyName(button);break
      case 'music':
        wantsMusic=!wantsMusic
        try{localStorage.setItem('feite.room.audio',wantsMusic?'on':'off')}catch{}
        soundLabel()
        if(wantsMusic){playRoom();gameObjects.play('latch')}
        else{bg?.pause();gameObjects.stop()}
        break
      case 'sound':toggleRain();break
      case 'left':case 'right':look(id==='left'?-1:1);break
      case 'photo':photo();break
      case 'flip':flip();break
      case 'lamp':lamp();break
      case 'radio':radio();break
      case 'lower':case 'higher':tune(state.channel+(id==='lower'?-1:1));break
      case 'drawer':drawer();break
      case 'wheel':
        state.digits[a]=(state.digits[a]+Number(b)+10)%10
        button.parentElement.querySelector('output').textContent=state.digits[a]
        $('.r-detail').textContent=tr('Try the handle.','试着拉一拉把手。')
        sync();break
      case 'unlock':
        if(state.digits.every((d,i)=>d===COMBINATION[i])){
          state.open=true;sync();drawer()
        }else{
          $('.r-detail').textContent=tr('Still locked. Check the lights on the radio.','没拉开，再看看收音机的三列灯。')
          const lock=$('.r-lock')
          if(!matchMedia('(prefers-reduced-motion: reduce)').matches)lock.animate([{translate:'0'},{translate:'-5px'},{translate:'4px'},{translate:'0'}],{duration:200})
        }
        break
      case 'take':state.key=true;sync();show('found',tr('The missing key','找到了'),cap()+next('computer',tr('Go to the keyboard','去键盘前')),tr('The keycap is now in your clue book.','忘醒键帽已放进线索簿。'));break
      case 'fit':state.fitted=true;sync();keyboard();break
      case 'wake':state.awake=true;sync();archive();break
      case 'computer':keyboard();break
      case 'archive':archive();break
      case 'posts':postIndex();break
      case 'post':readPost(+a);break
      case 'folder':folder(+a);break
      case 'page':{
        const page=shelves[a].pages[b]
        show('essay',page.title[lang],'<div class="r-prose">'+page.body[lang]+'</div>'+plain('folder.'+a,tr('Back','返回')))
        break
      }
      case 'letter':letter();break
      case 'book':book();break
      case 'hint':hint();break
      case 'confirm':
        show('reset',tr('Restart','重新探索'),`<div class="r-prose">${tr('Clear the clues on this device and return the key to the drawer?','清空本机的解谜进度，把键帽放回抽屉？')}</div>${primary('again',tr('Restart','重新开始'))}${plain('book',tr('Cancel','取消'))}`);break
      case 'again':state=defaultState();sync();dialog.close();break
    }
  }
  return {entrance,wireAbout,enter,leave}
})()
