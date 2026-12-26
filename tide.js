'use strict'
const tide=(()=>{
  const SAVE='feite.tidal-post.1'
  const art=tideArt, stamps=[1,0,2,3], code=[2,1,0,2,0]
  const zones=[
    {name:['Post office','邮局'],file:'post',points:{
      letter:[50.4,65.6,14,11,'Envelope','信封'],
      cabinet:[18.5,52,25,57,'Sorting cabinet','分信柜'],
      box:[87.5,59,15,61,'Postbox','红邮筒'],
      view:[53,32,27,48,'Window','拱窗'],
      moth:[86,15,16,21,'White moth','白蛾'],
      pen:[73,59,10,18,'Quill','羽毛笔']
    }},
    {name:['Pier','栈桥'],file:'jetty',points:{
      scope:[20,34,28,28,'Telescope','望远镜'],
      boat:[46.8,83,19,17,'Paper boat','纸船'],
      bell:[83.5,32,14,40,'Ship’s bell','铜钟'],
      water:[51,62,34,21,'Tide pools','潮水'],
      tower:[51,34,12,29,'Lighthouse','灯塔']
    }},
    {name:['Glasshouse','温室'],file:'glass',points:{
      can:[17,47,20,25,'Watering can','水壶'],
      glass:[50,45,24,44,'Glass dome','玻璃罩'],
      bath:[84.5,56,22,26,'Basin','石盆'],
      drawer:[50,76,20,9,'Small drawer','小抽屉']
    }}
  ]
  const items={
    letter:['Letter','信'],boat:['Folded chart','折纸图'],lens:['Lens','镜片'],can:['Brass can','铜壶'],stamp:['Moth stamp','白蛾邮票']
  }
  const signs=[['Sun','太阳'],['Moon','月亮'],['Leaf','叶子'],['Drop','水滴']]
  const phase=[['Left half','左半月'],['Full moon','满月'],['Right half','右半月']]
  const rims=[['Outer','外圈'],['Middle','中圈'],['Inner','内圈']]
  const fresh=()=>({zone:0,letter:false,boat:false,chart:false,open:false,lens:false,mounted:false,focus:16,seen:false,
    low:false,can:false,full:false,poured:false,freed:false,stamp:false,stuck:false,sent:false,
    lock:[0,0,0,0],rings:[3,2,1],echo:[]})
  function restore(){
    const v=fresh()
    try{
      const o=JSON.parse(localStorage.getItem(SAVE))
      for(const k in v){
        if(typeof v[k]==='boolean')v[k]=o[k]===true
        if(['lock','rings','echo'].includes(k)&&Array.isArray(o[k])&&
          (k==='echo'?o[k].length<=5:o[k].length===v[k].length)&&
          o[k].every(n=>Number.isInteger(n)&&n>=0&&n<=(k==='echo'?2:3)))v[k]=o[k]
      }
      if([0,1,2].includes(o.zone))v.zone=o.zone
      if(Number.isInteger(o.focus)&&o.focus>=0&&o.focus<=100)v.focus=o.focus
    }catch{}
    return v
  }
  const equal=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i])
  // All object-use rules are here. A click can never spend the last copy of a clue.
  function move(s,id,i){
    switch(id){
      case 'letter':s.letter=true;break
      case 'boat':s.boat=true;break
      case 'unfold':if(s.boat)s.chart=true;break
      case 'dial':s.lock[i]=(s.lock[i]+1)%4;break
      case 'test':if(equal(s.lock,stamps))s.open=true;break
      case 'takeLens':if(s.open)s.lens=true;break
      case 'fit':if(s.lens)s.mounted=true;break
      case 'focus':
        if(s.mounted){
          s.focus=i
          if(inFocus(i))s.seen=true
        }break
      case 'ring':
        if(s.low)break
        if(s.echo.length>=code.length)s.echo=[]
        s.echo.push(i)
        if(equal(s.echo,code)&&s.seen)s.low=true
        break
      case 'erase':s.echo=[];break
      case 'can':s.can=true;break
      case 'fill':if(s.can&&s.low&&!s.poured)s.full=true;break
      case 'pour':if(s.full){s.poured=true;s.full=false}break
      case 'spin':
        if(s.poured&&!s.freed){
          s.rings[i]=(s.rings[i]+1)%4
          if(s.rings.every(x=>x===0))s.freed=true
        }break
      case 'takeStamp':if(s.freed)s.stamp=true;break
      case 'stick':if(s.stamp&&s.letter)s.stuck=true;break
      case 'send':if(s.stuck)s.sent=true;break
    }
  }
  const inFocus=n=>Math.abs(n-68)<=5
  const background=s=>s.sent?'sent':s.zone===0&&s.letter?'empty':s.zone===1&&s.low?'low':s.zone===2&&s.freed?'free':zones[s.zone].file
  const visible=(s,k)=>!(k==='letter'&&s.letter||k==='boat'&&s.low||k==='can'&&s.can)
  const slotName=(s,k)=>k==='can'&&s.full?tr('Moon water','一壶月光'):k==='letter'&&s.stuck?tr('Stamped letter','已贴邮票的信'):items[k][lang]
  const slotArt=(s,k)=>art.item(k)+(k==='can'&&s.full?art.item('drop'):k==='letter'&&s.stuck?art.item('stamp'):'')
  const act=(id,html,cls='',name='')=>`<button type="button" data-tm="${id}" class="${cls}"${name?' aria-label="'+name+'" title="'+name+'"':''}>${html}</button>`
  const ico=(id,kind,name)=>act(id,art.mark(kind),'tm-icon',name)
  const go=(id,txt)=>act(id,txt,'tm-action')
  const small=(id,txt)=>act(id,txt,'tm-alt')
  const drawing=(id,html,name)=>act(id,html,'tm-drawing',name)
  const node=q=>document.querySelector(q)
  let s,controller,box,scroll,host,score,observer,light=false,memory='',returnPoint,reminder,choice=''
  function save(){try{localStorage.setItem(SAVE,JSON.stringify(s))}catch{}}
  function on(el,event,handler){el.addEventListener(event,handler,{signal:controller.signal})}
  function leave(){
    controller?.abort();observer?.disconnect()
    clearTimeout(reminder);score?.destroy()
    if(typeof gameObjects!=='undefined')gameObjects.stop()
    if(box?.open)box.close()
    box=host=scroll=observer=score=null
    choice=''
    light=false
  }
  function enter(main){
    controller=new AbortController()
    s=restore()
    main.innerHTML=`<div class="tidal">
      <div class="tm-top">
        <a href="#room" aria-label="${tr('Return to the study','回到雨夜书房')}" class="tm-exit">${art.mark('exit')}<span>${tr('Study','忘醒键')}</span></a>
        <h1>${art.item('moth')}<span>${tr('Tidal Post','退潮邮局')}</span></h1>
        <div class="tm-tools">${ico('sound','mute',tr('Music, sea and bells','配乐、海浪与钟声'))}${ico('help','hint',tr('Hint','提示'))}${ico('reset','restart',tr('Replay','重新开始'))}</div>
      </div>
      <div class="tm-stage">
        <div class="tm-scroll"><div class="tm-wall"></div></div>
        <div class="tm-edges">${ico('prev','left',tr('Previous scene','上一场景'))}${ico('next','right',tr('Next scene','下一场景'))}</div>
        <div class="tm-position" aria-hidden="true" hidden></div>
        <div class="tm-announce" role="status"></div>
      </div>
      <div class="tm-base"></div>
      <dialog class="tm-dialog" aria-labelledby="tm-title"><div class="tm-paper"></div></dialog>
      <audio preload="none" loop src="tide/sea.mp3"></audio><audio preload="none" src="tide/bell.mp3"></audio>
    </div>`
    host=node('.tidal');box=node('.tm-dialog');scroll=node('.tm-scroll')
    const [player,noise]=host.querySelectorAll('audio')
    noise.volume=.48
    const sound=node('[data-tm=sound]')
    sound.setAttribute('aria-pressed','false')
    score=createTideScore(player,noise,sound,()=>toast(tr('Some audio could not be loaded.','部分声音未能加载。')))
    let waiting=true
    try{waiting=localStorage.getItem('feite.tide.audio')!=='off'}catch{}
    const enable=()=>{
      if(!waiting)return
      waiting=false
      if(sound.getAttribute('aria-pressed')!=='true')score.toggle()
      gameObjects.prime()
    }
    on(main,'pointerdown',e=>{if(!e.target.closest('[data-tm=sound]'))enable()})
    on(main,'keydown',e=>{if(e.key==='Enter'&&!e.target.closest('[data-tm=sound]'))enable()})
    on(sound,'click',()=>{waiting=false})
    on(document,'visibilitychange',score.update)
    on(main,'click',e=>{
      if(e.target===box){box.close();return}
      const control=e.target.closest('[data-tm]')
      if(control)press(control.dataset.tm,control)
    })
    on(main,'input',e=>{
      if(e.target.id==='tm-focus'){if(sound.getAttribute('aria-pressed')==='true')gameObjects.play('tick');focusDial(+e.target.value)}
      if(e.target.id==='tm-memory')memory=e.target.value
    })
    on(scroll,'scroll',updateEdges)
    on(box,'close',()=>{score?.inspect(false);returnPoint?.isConnected&&returnPoint.focus({preventScroll:true})})
    on(document,'keydown',e=>{
      if(box.open||s.sent||e.altKey||e.metaKey||e.ctrlKey)return
      if(['ArrowLeft','ArrowRight'].includes(e.key)){
        e.preventDefault();stepAcross(e.key==='ArrowRight'?1:-1)
      }
    })
    on(scroll,'focusin',e=>{
      if(e.target.matches(':focus-visible'))e.target.scrollIntoView({block:'nearest',inline:'center'})
    })
    if(typeof ResizeObserver!=='undefined'){
      observer=new ResizeObserver(center)
      observer.observe(scroll)
    }else on(window,'resize',center)
    paint()
    center()
  }
  function canPan(){return scroll.scrollWidth>scroll.clientWidth*1.18}
  function updateEdges(){
    if(!scroll)return
    const left=node('[data-tm=prev]'),right=node('[data-tm=next]'),pan=canPan()
    for(const [button,label] of [
      [left,pan?tr('Look left','向左看'):tr('Previous scene','上一场景')],
      [right,pan?tr('Look right','向右看'):tr('Next scene','下一场景')]
    ]){
      if(button.title!==label){button.title=label;button.setAttribute('aria-label',label)}
    }
    left.disabled=pan&&scroll.scrollLeft<2
    right.disabled=pan&&scroll.scrollWidth-scroll.clientWidth-scroll.scrollLeft<2
    const track=node('.tm-position')
    track.hidden=!pan||s.sent
    track.style.setProperty('--extent',scroll.clientWidth/scroll.scrollWidth*100+'%')
    track.style.setProperty('--offset',scroll.scrollLeft/scroll.scrollWidth*100+'%')
  }
  function center(){
    if(!scroll)return
    scroll.scrollLeft=(scroll.scrollWidth-scroll.clientWidth)/2
    updateEdges()
  }
  function stepAcross(direction){
    if(!canPan())return jump(s.zone+direction)
    scroll.scrollBy({left:scroll.clientWidth*.73*direction,
      behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  }
  function jump(zone){
    if(box.open)box.close()
    s.zone=(zone+3)%3
    save();paint();center()
  }
  function controls(){
    const base=node('.tm-base')
    if(s.sent){
      base.innerHTML=`<div class="tm-receipt"><div>${tr('Delivered yesterday','昨天已签收')}</div><span id="tm-echo"></span></div>
        <div class="tm-endnav">${small('reset',tr('Play again','再玩一次'))}<a href="#room">${tr('Back to the study','回到忘醒键')}</a></div>`
      node('#tm-echo').textContent=memory||tr('The moon was still warm when it arrived.','月亮送到的时候，还是温的。')
      return
    }
    base.innerHTML=`<div class="tm-places" aria-label="${tr('Places','场景')}">${zones.map((z,i)=>`<button data-tm="zone.${i}" aria-pressed="${s.zone===i}">${z.name[lang]}</button>`).join('')}</div>
      <div class="tm-inventory" role="group" aria-label="${tr('Inventory','随身物品')}">
      ${Object.keys(items).map(k=>s[k]?act('use.'+k,slotArt(s,k),'tm-slot'+(choice===k?' picked':''),slotName(s,k)):
        '<span class="tm-slot blank" aria-hidden="true"></span>').join('')}</div>
      <button class="tm-clues" data-tm="list" aria-pressed="${light}">${art.mark('eye')}${light?tr('Hide objects','隐藏标记'):tr('Find objects','寻找物件')}</button>
      <div class="tm-prompt" role="status">${advice()}</div>`
    host.classList.toggle('lit',light)
  }
  function paint(){
    score.change(s.sent?3:s.zone)
    const z=zones[s.zone],wall=node('.tm-wall'),artKey=background(s)
    wall.innerHTML=`<img class="tm-bg" alt="${s.sent?tr('A paper boat sails out of the window into the sunrise.','晨光中，纸船载着白蛾飞出邮局的窗户。'):z.name[lang]}" width="1672" height="941" src="tide/${artKey}.webp" draggable="false" fetchpriority="high">
      ${s.zone===2&&s.can&&!s.freed?'<img class="tm-bg tm-no-can" alt="" src="tide/free.webp">':''}
      ${s.sent?'':Object.entries(z.points).filter(([k])=>visible(s,k)).map(([k,[x,y,w,h,en,zh]])=>`<button class="tm-object" data-tm="${k}" aria-label="${tr(en,zh)}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><i></i><span>${tr(en,zh)}</span></button>`).join('')}
      ${s.zone===2&&s.freed&&!s.stamp?'<span class="tm-floating">'+art.item('stamp')+'</span>':''}`
    host.classList.toggle('delivered',s.sent)
    node('.tm-edges').hidden=s.sent
    updateEdges()
    node('[data-tm=help]').hidden=s.sent
    clearTimeout(reminder)
    node('.tm-announce').textContent=''
    controls()
  }
  function advice(){
    if(choice)return tr('In hand · ','手里拿着 · ')+slotName(s,choice)
    if(!s.letter)return tr('There’s a letter for yesterday.','有一封信，要寄给昨天的自己。')
    if(!s.chart&&!s.open)return tr('The waves brought a folded page.','海浪送来了一张折过的纸。')
    if(!s.open)return tr('The chart bears the mark of the post office.','折纸上有分信柜的记号。')
    if(!s.lens)return tr('Look inside the unlocked drawer.','分信柜里还有东西。')
    if(!s.seen)return tr('Is the lighthouse signalling?','灯塔在传什么信号？')
    if(!s.low)return tr('The bell waits for an answer.','铜钟等着你回应灯塔。')
    if(!s.can)return tr('Find something to carry the light in.','找个能装月光的容器。')
    if(!s.full&&!s.poured)return tr('Light collects below the pier.','栈桥下，月光留在了浅滩。')
    if(!s.poured)return tr('The basin is missing the moon.','石盆里缺一轮月亮。')
    if(!s.freed)return tr('Bring the wings into line.','水里映出一双错位的翅膀。')
    if(!s.stamp)return tr('Look under the glass dome.','看看玻璃罩下留下了什么。')
    if(!s.stuck)return tr('The letter needs a stamp.','把邮票贴上信封。')
    return tr('The last collection is at sunrise.','天亮以前，把信放进红邮筒。')
  }
  function toast(text){
    const region=node('.tm-announce')
    clearTimeout(reminder)
    region.textContent=text
    reminder=setTimeout(()=>region.textContent='',3400)
  }
  function show(id,title,body,caption=''){
    if(!box.open)returnPoint=document.activeElement
    box.dataset.object=id
    score.inspect(true)
    const badge=gameObjects.sketch(({bell:'bell',cabinet:'key',scope:'sea',bath:'moth',glass:'moth',water:'sea',box:'moth',help:'sea'})[id]||'paper')
    node('.tm-paper').innerHTML=`<div class="tm-bar">${badge}<h2 id="tm-title" tabindex="-1">${title}</h2>${ico('close','close',tr('Put down','放下'))}</div>
      <div class="tm-content">${body}</div><div class="tm-text" role="status">${caption}</div>`
    if(!box.open)box.showModal()
    node('#tm-title').focus({preventScroll:true});box.scrollTop=0
  }
  function finish(msg){
    if(box.open)box.close()
    choice='';paint();save();if(msg)toast(msg)
  }
  const signals=()=>`<div class="tm-signal" role="img" aria-label="${code.map(n=>phase[n][lang]).join(' · ')}">${code.map(art.phase).join('')}</div>`
  const marks=()=>`<div class="tm-symbols">${[2,0,3,1].map(i=>`<span role="img" aria-label="${i+1} · ${signs[stamps[i]][lang]}">${art.sign(stamps[i])}${art.dots(i+1)}</span>`).join('')}</div>`
  const clue=()=>node('.tm-text')
  function envelope(){
    show('letter',tr('A letter to yesterday','给昨天的信'),
      `<div class="tm-letter"><div class="tm-air"></div>
        <div class="tm-address">${tr('To my yesterday self','昨天的我　收')}</div>
        <button class="tm-stamp" data-tm="stick" aria-label="${tr('Put on the stamp','贴邮票')}">${s.stuck?art.item('stamp'):art.item('moth')}</button>
        <p>${tr('Send me the moonlight before the tide comes in.','趁潮水还没回来，<br>请把今夜的月光寄给我。')}</p>
        <input id="tm-memory" type="text" maxlength="42" autocomplete="off" placeholder="${tr('Add a line of your own (optional)','也可以给昨天的自己留一句话')}" aria-label="${tr('A line for yesterday','给昨天的留言')}">
        </div>
        ${s.stuck?go('close',tr('Put away','收好信')):s.stamp?go('stick',tr('Affix the stamp','贴上白蛾邮票')):go('close',tr('Keep the letter','收好信'))}`,
      tr('Your note stays on this page until you reload. No message is sent.','留言只留在当前页面，刷新即消失，不会真的寄出。'))
    node('#tm-memory').value=memory
  }
  function chart(){
    if(!s.chart){
      show('boat',tr('A paper boat','一只纸船'),drawing('unfold',art.item('boat'),tr('Unfold the boat','展开纸船'))+go('unfold',tr('Unfold','沿着折痕打开')),tr('Four small holes run through the folds.','纸边有几处小孔。'))
    }else{
      show('boat',tr('The folded chart','折痕里的图案'),`<div class="tm-chart">${marks()}<span>${tr('Sorting office','分信柜')}</span></div>${go('close',tr('Keep it','收好折纸图'))}`,
        tr('The perforations below each mark look familiar.','图案下的小孔，也许在别处见过。'))
    }
  }
  const dial=(n,i)=>art.sign(n)+art.dots(i+1)
  const dialName=(n,i)=>tr('Dial '+(i+1),'第'+(i+1)+'枚转盘')+' · '+signs[n][lang]
  function cabinet(){
    if(s.open){
      show('cabinet',tr('The unlocked drawer','打开的抽屉'),
        `<div class="tm-velvet">${s.lens?tr('Empty','空了'):drawing('takeLens',art.item('lens'),tr('Pick up the lens','拿起镜片'))}</div>
         ${s.lens?'':go('takeLens',tr('Keep the lens','收下蓝镜片'))}`,tr('A circle of salt marks the velvet.','衬布上留着一圈盐渍。'))
      return
    }
    show('cabinet',tr('The sorting cabinet','分信柜'),`<div class="tm-brass">${s.lock.map((n,i)=>act('dial.'+i,dial(n,i),'tm-dial',dialName(n,i))).join('')}</div>
      ${go('test',tr('Pull the handle','拉动把手'))}
      ${s.chart?`<details class="tm-details"><summary>${tr('Compare the folded chart','对照折纸图')}</summary>${marks()}</details>`:''}`,
      tr('Turn each dial. Notice the holes.','铜盘可以转动，下面刻着深浅不一的小孔。'))
  }

  function telescope(){
    if(!s.mounted){
      show('scope',tr('The telescope','望远镜'),`<div class="tm-socket">${s.lens?drawing('fit',art.item('lens'),tr('Fit the lens','嵌入镜片')):''}</div>
        ${s.lens?go('fit',tr('Mount the blue lens','装上蓝镜片')):''}`,
        tr('There is an empty ring where the eyepiece should be.','目镜的位置只剩一圈铜框。'))
      return
    }
    show('scope',tr('Through the lens','镜片之后'),`<div class="tm-view"><div class="tm-distant"></div><div class="tm-reticle"></div></div>
        <label class="tm-focus">${tr('Focus','调焦')}<input type="range" id="tm-focus" min="0" max="100" value="${s.focus}"></label>
        ${signals()}`)
    focusDial(s.focus)
  }
  function focusDial(n){
    move(s,'focus',n)
    node('.tm-distant').style.filter='blur('+(inFocus(n)?0:Math.min(10,Math.abs(n-68)/5))+'px)'
    node('.tm-signal').classList.toggle('blurred',!inFocus(n))
    node('.tm-signal').setAttribute('aria-hidden',String(!inFocus(n)))
    clue().textContent=inFocus(n)?tr('Five moon phases. The bell has matching pulls.','灯塔投出了五个月相。铜钟下面也有这样的记号。'):tr('Slide slowly until the tower comes into focus.','慢慢移动滑块，直到灯塔轮廓清晰。')
    save();controls()
  }
  const pull=n=>act('ring.'+n,art.phase(n),'tm-cord',phase[n][lang])
  function bell(){
    if(s.low){
      show('bell',tr('Low tide','退潮了'),art.item('bell')+go('close',tr('Look out to sea','看向浅滩')),tr('Moonlight has settled in the pools beneath the pier.','栈桥下只剩一小片一小片的月亮。'));return
    }
    show('bell',tr('The tide bell','潮汐钟'),`<div class="tm-bronze">${art.item('bell')}</div><div class="tm-ropes">${[0,1,2].map(pull).join('')}</div>
      <div class="tm-echoes" aria-live="polite"></div>
      <div class="tm-row">${small('erase',tr('Clear','清空'))}${s.seen?small('repeat',tr('Recall the signal','回看灯塔信号')):''}</div>
      <div id="tm-recall" hidden>${signals()}</div>`)
    feedback()
  }
  function feedback(){
    node('.tm-echoes').innerHTML=Array.from({length:5},(_,i)=>`<span>${s.echo[i]!=null?art.phase(s.echo[i]):''}</span>`).join('')
    node('.tm-echoes').setAttribute('aria-label',s.echo.map(n=>phase[n][lang]).join(' · '))
    clue().textContent=!s.seen?tr('You need to see the signal through the telescope first.','先从望远镜里认出灯塔的信号。'):
      s.echo.length===5?tr('No response. Pull again to start over.','海面没有变化。再拉一次钟绳就会重新计数。'):
      tr('Answer the lighthouse. Pull the five phases in order.','依次拉动钟绳，用五个月相回应灯塔。')
  }
  function bowl(){
    if(!s.poured){
      show('bath',tr('The stone basin','石盆'),`<div class="tm-pool">${s.full?drawing('pour',art.item('can'),tr('Tip the can','倾斜水壶')):art.item('drop')}</div>
        ${s.full?go('pour',tr('Pour the moonlight','倒入月光')):''}`,
        tr('An engraving says “Only water left by the tide reflects the moth.”','盆沿刻着「潮退之后的水，才照得见蛾」。'))
      return
    }
    if(s.freed){show('bath',tr('Still water','水面平静了'),`<div class="tm-wheel">${art.disc(s.rings)}</div>`,tr('There is something on the table.','旁边的桌上多了一样东西。'));return}
    show('bath',tr('The broken reflection','碎掉的倒影'),`<div class="tm-wheel">${art.disc(s.rings)}
      ${rims.map(([en,zh],i)=>act('spin.'+i,'','tm-orbit orbit-'+i,tr('Turn '+en.toLowerCase()+' ring','旋转'+zh))).join('')}</div>
      <div class="tm-rimkeys">${rims.map((r,i)=>act('spin.'+i,r[lang],'tm-alt')).join('')}</div>`,
      tr('Rotate the rings to restore the moth. Its antennae point up.','转动水面上的三圈倒影，拼好白蛾。触角朝上。'))
  }
  function viewStamp(){
    if(!s.freed){
      show('glass',tr('Under the glass','玻璃罩下'),`<div class="tm-specimen"></div>`,
        tr('The inscription reads, “Put my reflection back together.”','底座刻着一行字。「把我在水里的影子拼好。」'));return
    }
    show('glass',tr('A moth stamp','白蛾邮票'),
      (s.stamp?art.item('stamp'):drawing('takeStamp',art.item('stamp'),tr('Take stamp','拾起邮票')))+(s.stamp?go('close',tr('Back','放下')):go('takeStamp',tr('Keep the stamp','收下邮票'))), tr('The glass is gone. The wings have turned to paper.','玻璃罩消失了。翅膀变成了薄薄的一张纸。'))
  }
  function post(){
    show('box',tr('The last collection','最后一班邮差'),
      `<div class="tm-postslot"><div></div>${s.stuck?drawing('send',slotArt(s,'letter'),tr('Insert the letter','把信放进投信口')):''}</div>
      ${s.stuck?go('send',tr('Post the letter','投递给昨天')):s.letter?small('letter',tr('Inspect the envelope','查看信封')):''}`,
      !s.letter?tr('Find the letter on the counter.','柜台上有一封信。'):!s.stuck?tr('Only letters with a moth stamp are accepted.','投信口只认白蛾邮票。'):tr('One last moment before dawn.','天快亮了。'))
  }
  function water(){
    if(!s.low)return toast(tr('The tide is high. The bell is silent.','潮水还很高。那口钟一直没有响。'))
    if(!s.can)return toast(tr('You need a vessel. Check the glasshouse.','得找一件容器。去温室看看。'))
    if(s.full||s.poured)return toast(tr('You already gathered moonlight.','已经取过月光了。'))
    show('water',tr('The tide pool','潮池'),drawing('fill',art.item('can'),tr('Dip the can','将壶浸入水中'))+go('fill',tr('Collect moonlight','舀起月光')),tr('The moon lies within reach.','水里的月亮，低头就够得到。'))
  }
  function select(k){
    if(k==='letter'){choice='';controls();envelope();return}
    if(k==='boat'){choice='';controls();chart();return}
    if(k==='stamp'&&s.stuck){envelope();return}
    if(k==='lens'&&s.mounted){telescope();return}
    if(k==='can'&&s.poured){bowl();return}
    choice=choice===k?'':k
    controls()
    if(choice)toast({
      lens:tr('Find the telescope on the pier.','蓝镜片可以装进栈桥上的望远镜。'),
      can:s.full?tr('Look for a stone basin.','带到温室的石盆边。'):tr('Fill at low tide.','等潮水退了，去栈桥下舀水。'),
      stamp:tr('Select the envelope to affix the stamp.','点开信封，把邮票贴上去。')
    }[k])
  }
  function help(){
    const hints=[
      [!s.letter,'Take the sealed envelope from the middle of the post office counter.','取下邮局柜台中央那封带火漆的信。'],
      [!s.chart&&!s.open,'At the pier, unfold the white paper boat on the planks.','栈桥的木板上有只纸船。拿起来，沿折痕展开。'],
      [!s.open,'Match the punched holes to the cabinet dials. Set Moon, Sun, Leaf, Drop and pull.','把纸上图案的小孔和柜锁上的点数对应起来。依次调成月亮、太阳、叶子、水滴，再拉把手。'],
      [!s.lens,'Take the blue lens out of the sorting cabinet.','打开分信柜，把蓝镜片带走。'],
      [!s.seen,'Fit the lens to the telescope at the pier, then slide the focus about two thirds of the way across.','在栈桥的望远镜装好镜片。把调焦滑块移到约三分之二，认出五个月相。'],
      [!s.low,'Clear the bell pulls. Pull right, middle, left, right, left.','清空铜钟的记录。按右、中、左、右、左的顺序拉钟绳。'],
      [!s.can,'Take the brass can on the left side of the glasshouse.','拿起温室左边的铜壶。'],
      [!s.full&&!s.poured,'Touch the silvery water beneath the lighthouse and dip the can.','点栈桥中央、灯塔下方的银色浅滩。用铜壶舀水。'],
      [!s.poured,'Pour the water into the stone basin in the glasshouse.','把水倒进温室右边的石盆。'],
      [!s.freed,'Rotate each ring until the two wings are level. From here, use the outer, middle and inner controls this many times: ','让两翼水平，触角朝上。从现在的位置起，外、中、内圈分别再转 '],
      [!s.stamp,'Take the stamp on the base in the glasshouse.','取走温室中央底座上的邮票。'],
      [!s.stuck,'Open the envelope in your inventory and affix the stamp.','点开物品栏里的信封，贴上邮票。'],
      [true,'Put the letter through the red postbox at the post office.','点邮局右边的红邮筒，把信寄出。']
    ]
    const hint=hints.find(row=>row[0])
    show('help',tr('A whispered hint','一点提示'),`<div class="tm-copy">${hint[lang+1]}${hint===hints[9]?s.rings.map(v=>(4-v)%4).join('、')+tr(' times.',' 次。'):''}</div>
      ${go('close',tr('Back','继续探索'))}`,tr('Use the eye to reveal objects. On a narrow screen, swipe to look around.','用眼睛图标标记物件。窄屏下可左右滑动画面。'))
  }

  function press(action,btn){
    const [id,arg]=action.split('.'),i=Number(arg)
    move(s,id,i)
    save()
    if(node('[data-tm=sound]').getAttribute('aria-pressed')==='true'){
      const cue={pen:'scribble',letter:'flip',stick:'stamp',moth:'flip',box:'wood',send:'stamp',cabinet:'latch',dial:'gear',test:s.open?'wood':'latch',takeLens:'lens',boat:'flip',unfold:'flip',scope:'lens',fit:'latch',erase:'tick',repeat:'flip',water:'flow',can:'lens',fill:'flow',glass:'lens',drawer:'wood',pour:'flow',bath:'lens',spin:'gear',lift:'latch',takeStamp:'flip',use:'tick',help:'flip'}[id]
      if(cue)gameObjects.play(cue)
    }
    switch(id){
      case 'next':case 'prev':stepAcross(id==='next'?1:-1);break
      case 'zone':jump(i);break
      case 'sound':{
        score.toggle()
        const enabled=node('[data-tm=sound]').getAttribute('aria-pressed')==='true'
        if(!enabled)gameObjects.stop()
        else gameObjects.prime()
        try{localStorage.setItem('feite.tide.audio',enabled?'on':'off')}catch{}
        break
      }
      case 'list':light=!light;controls();break
      case 'close':box.close();break
      case 'help':help();break
      case 'use':select(arg);break
      case 'reset':show('reset',tr('Start again?','从头再来？'),`<div class="tm-copy">${tr('This will erase the current puzzle progress and the line on your letter.','这会清空这次的解谜进度和信上的留言。')}</div>
        <div class="tm-row">${small('close',tr('Cancel','取消'))}${go('again',tr('Start again','重新开始'))}</div>`);break
      case 'again':memory='';s=fresh();light=false;score.change(0,true);finish();center();break
      case 'pen':
        if(!s.letter)toast(tr('Pick up the envelope first.','先拿起柜台上的信。'))
        else{envelope();node('#tm-memory').focus()}
        break
      case 'letter':paint();envelope();break
      case 'stick':
        if(s.stuck){choice='';controls();envelope();clue().textContent=tr('The red box is ready.','邮票贴好了。可以去红邮筒了。')}
        else clue().textContent=tr('The stamp bears a moth, like the one under glass.','邮票的轮廓，很像温室里那只白蛾。')
        break
      case 'moth':toast(tr('A twin sleeps under glass.','另一只白蛾，睡在玻璃罩里。'));break
      case 'view':jump(1);break
      case 'box':post();break
      case 'send':finish();center();break
      case 'cabinet':cabinet();break
      case 'dial':
        btn.innerHTML=dial(s.lock[i],i)
        btn.title=dialName(s.lock[i],i);btn.setAttribute('aria-label',btn.title)
        clue().textContent=tr('The dial clicks into place.','铜盘咔哒一声。')
        break
      case 'test':
        if(s.open)cabinet()
        else clue().textContent=tr('Still locked. Compare the perforations and the dials.','没有拉开。再对照一下纸上的小孔。')
        break
      case 'takeLens':finish(tr('You found a blue lens.','得到了蓝镜片。'));break
      case 'boat':case 'unfold':controls();chart();break
      case 'scope':case 'fit':choice='';controls();telescope();break
      case 'tower':toast(tr('The light is blinking in a pattern. Look closer.','灯塔在有规律地闪烁。得想办法看近一点。'));break
      case 'bell':bell();break
      case 'ring':
        score.strike(i)
        if(s.low){finish(tr('A long sigh. The tide recedes.','海面轻轻叹了口气。潮退了。'));break}
        if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
          node('.tm-bronze').animate([{rotate:'0deg'},{rotate:'-13deg'},{rotate:'10deg'},{rotate:'0deg'}],{duration:460})
          btn.animate([{translate:'0'},{translate:'0 8px'},{translate:'0'}],{duration:240})
        }
        feedback();break
      case 'erase':feedback();break
      case 'repeat':node('#tm-recall').hidden=!node('#tm-recall').hidden;break
      case 'water':water();break
      case 'can':finish(tr('A little brass watering can.','拿到了黄铜水壶。'));break
      case 'fill':finish(tr('The moon is in the can.','一壶月光。'));break
      case 'glass':viewStamp();break
      case 'drawer':show('drawer',tr('A note in the drawer','抽屉里的便笺'),`<div class="tm-copy">${tr('“When the tide bell rings, fetch a can of moonlight from the shallows. Fill the basin. Turn the water, never the glass.”','「等潮汐钟响过，去浅滩舀一壶月光，盛在石盆里。转动水面，别碰玻璃。」')}</div>${go('close',tr('Put it back','放回抽屉'))}`);break
      case 'bath':case 'pour':choice='';controls();bowl();break
      case 'spin':
        const ring=box.querySelectorAll('.tm-segment')[i]
        ring.style.transform='rotate('+(parseInt(ring.style.transform.slice(7),10)+90)+'deg)'
        if(s.freed){
          box.querySelectorAll('[data-tm^="spin."]').forEach(b=>b.disabled=true)
          node('.tm-rimkeys').innerHTML=go('lift',tr('Look at the glass dome','抬头看向玻璃罩'))
          clue().textContent=tr('There is a soft click. Something has changed on the table.','咔嗒。桌上的玻璃罩不见了。')
          paint()
        }
        break
      case 'lift':finish();center();break
      case 'takeStamp':finish(tr('A paper wing, still warm to the touch.','接住一张还有余温的白蛾邮票。'));break
    }
  }
  return {enter,leave}
})()
