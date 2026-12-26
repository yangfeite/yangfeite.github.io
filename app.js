'use strict'
const $=s=>document.querySelector(s)
const root=document.documentElement, main=$('main')
const params=new URLSearchParams(location.search)
let lang=/^zh(?:-CN)?$/i.test(params.get('lang'))?1:0
const modes={folio:['Folio','文集版'],lab:['Math lab','数学实验室'],scholar:['Scholar','经典学者'],study:['Study','个人书房']}
let mode=Object.hasOwn(modes,params.get('style'))?params.get('style'):'folio'
const tr=(en,zh)=>lang?zh:en
const labels={
  tide:['The Tidal Post Office','退潮邮局'],room:['忘醒键','忘醒键'],home:['Home','首页'],research:['Research','研究'],atlas:['Atlas','图谱'],notes:['Notes','笔记'],
  writing:['Writing','随笔'],about:['About','关于'],notebook:['Notes & writing','笔记与随笔'],cv:['Curriculum vitae','个人简历']
}
const desc={
  research:interests,
  notes:['Small examples and geometric arguments I want to keep close at hand.','一些想要随时翻阅的小例子和几何论证。'],
  writing:['Short essays on doing mathematics, work, and everyday life.','关于做数学、劳动与日常生活的短文。'],
  notebook:['Mathematical notes and short personal essays.','一些数学笔记和个人随笔。']
}
const formerPages={turn:'notes',step:'notes',observation:'notes',proof:'writing',factory:'writing'}
function emptyShelf(type){
  return `<div class="section-top"><h2><a href="#${type}">${labels[type][lang]} <span aria-hidden="true">→</span></a></h2></div><small>${desc[type][lang]}</small>`
}
function emptyList(type){
  const text={
    notes:tr('No notes published yet.','暂无笔记。'),
    writing:tr('No essays published yet.','暂无随笔。'),
    notebook:tr('No entries published yet.','暂无笔记或随笔。')
  }
  return `<small class="empty-list">${text[type]}</small>`
}
const icons={
  folio:'<rect x="3" y="4" width="18" height="16" rx="1.6"/><path d="M3 9h18M10 9v11"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>',
  check:'<path d="m4 12 5 5 11-11"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M2.5 12h19"/>',
  lab:'<path d="M3 17.5 12 22l9-4.5M3 12.5 12 17l9-4.5M2.5 7.5 12 3l9.5 4.5L12 12z"/>',
  scholar:'<path d="M1 9 12 4l11 5-11 5zm4 2v5.5q7 5 14 0V11m3-1v6"/>',
  study:'<path d="M12 6C9 4 6 3 2 4v15q4-1 10 1 6-2 10-1V4q-6-1-10 2zm0 0v14"/>',
  file:'<path d="M5 2.5h9L19.5 8v12a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 20V4a1.5 1.5 0 0 1 1-1.5z"/><path d="M13.5 2.5V8h6M8 12h7.5M8 16h7.5"/>',
  github:'<path stroke="none" fill="currentColor" d="M12 1.4a10.8 10.8 0 0 0-3.42 21.05c.54.1.74-.23.74-.52v-2.01c-3.01.65-3.64-1.27-3.64-1.27-.49-1.25-1.2-1.58-1.2-1.58-.98-.67.07-.66.07-.66 1.09.08 1.66 1.12 1.66 1.12.96 1.66 2.53 1.18 3.15.9.1-.7.38-1.18.69-1.45-2.41-.27-4.94-1.2-4.94-5.35 0-1.18.42-2.15 1.12-2.91-.11-.28-.49-1.38.11-2.87 0 0 .91-.3 2.98 1.11a10.37 10.37 0 0 1 5.44 0c2.07-1.41 2.98-1.11 2.98-1.11.6 1.49.22 2.59.11 2.87.69.76 1.11 1.73 1.11 2.91 0 4.16-2.53 5.07-4.94 5.34.39.34.74 1 .74 2.01v2.94c0 .29.19.63.74.52A10.8 10.8 0 0 0 12 1.4z"/>',
  user:'<circle cx="12" cy="7.5" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/>',
  play:'<path d="M6.9 4.8Q7 3.5 8.4 4l11 7.1q1.2.9 0 1.8L8.4 20q-1.5.6-1.5-.9Z" stroke="none" fill="currentColor"/>',
  pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',
  reset:'<path d="M3.3 11a8.8 8.8 0 1 1 2 7M3 4.5V11h6.3"/>',
  pen:'<path d="m4 20 5-1L21 7l-4-4L5 15zM14 6l4 4M4 20l3-3"/>',
  print:'<path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1"/>',
  note:'<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M3 7h4m-4 5h4m-4 5h4m4-9h5m-5 4h5"/>'
}
function icon(name,size=18){
  return '<svg class="icon" aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>'
}
const github=()=>'<a class="icon-link" href="https://github.com/yangfeite" target="_blank" rel="noopener noreferrer">'+icon('github',20)+'GitHub</a>'
function names(){
  return tr('Feite Yang <span lang="zh-CN">杨非特</span>','杨非特 <span lang="en">Feite Yang</span>')
}
function header(here){
  $('header').innerHTML=`
    <a href="#home" class="brand" aria-label="${tr('Feite Yang, home','杨非特，首页')}"><img src="mark.svg" width="40" height="40" alt=""><span>${mode==='folio'?tr('杨非特','Feite Yang'):'Feite Yang'}</span></a>
    <nav id="navigation" aria-label="${tr('Pages','导航')}">${['home','research','atlas','notes','writing','about'].map(k=>'<a href="#'+k+'" '+(here===k?'aria-current="page"':'')+'>'+labels[k][lang]+'</a>').join('')}</nav>
    <div class="tools">
      <button id="language" aria-label="${tr('切换到中文','Switch to English')}" title="${tr('切换到中文','Switch to English')}">${icon('globe',17)}${tr('中文','EN')}</button>
      <i></i>
      <div class="picker"><button id="style-toggle" aria-controls="styles" aria-expanded="false" aria-label="${tr('Switch style','切换风格')} · ${modes[mode][lang]}" title="${tr('Switch style','切换风格')}">${icon(mode,18)}<span>${modes[mode][lang]}</span>${icon('down',15)}</button>
      <div id="styles" hidden><div>${tr('Site layout','网站排版')}</div>${Object.keys(modes).map(k=>`<button data-mode-choice="${k}" aria-pressed="${mode===k}">${icon(k,19)}${modes[k][lang]}${mode===k?icon('check',16):''}</button>`).join('')}</div></div>
      <button id="menu" aria-controls="navigation" aria-expanded="false" aria-label="${tr('Menu','菜单')}">${icon('menu',23)}</button>
    </div>`
  $('footer').innerHTML='<span>© 2026 Feite Yang</span><div><a href="#about">'+labels.about[lang]+'</a><a href="#cv">'+tr("CV","简历")+'</a><a href="https://github.com/yangfeite" target="_blank" rel="noopener noreferrer">GitHub</a></div>'
}
function figure(which){
  if(which==='boundary')return `<svg class="thumb" viewBox="0 0 420 220" aria-hidden="true" fill="none" stroke="currentColor">${boundaryArt()}</svg>`
  let shapes=''
  const dot=(x,y,r=3,col='#c95030')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" stroke="var(--page)" stroke-width="1"/>'
  if(which==='rays'){
    for(let i=0;i<6;i++)shapes+='<circle cx="80" cy="53" r="'+(11+i*7.8)+'" opacity="'+(.8-i*.08)+'"/>'
    for(let i=0;i<12;i++)shapes+='<path d="M80 53h56" transform="rotate('+(i*30-9)+' 80 53)" opacity=".48" stroke-dasharray="2.5 2.5"/>'
    const pts=[[36,77],[70,16],[125,46],[89,84],[59,56],[75,38],[99,50]]
    shapes+='<polyline points="'+pts.map(p=>p.join(',')).join(' ')+'" stroke-width="1.45"/>'+pts.map(p=>dot(...p,2.8)).join('')+dot(80,53,2,'currentColor')
  }else if(which==='branches'){
    for(let n=1;n<=4;n++)for(let j=0;j<2**n;j++){
      const p=11+(Math.floor(j/2)+.5)*84/2**(n-1),q=11+(j+.5)*84/2**n,x=19+(n-1)*30
      const hot=Math.floor(10/2**(4-n))===j;
      shapes+='<path d="M'+x+' '+p+' C'+(x+16)+' '+p+' '+(x+14)+' '+q+' '+(x+30)+' '+q+'" stroke="'+(hot?'#c95030':'currentColor')+'" stroke-width="'+(hot?1.7:.8)+'"/>'+dot(x+30,q,n===4?2.2:2.8,hot?'#c95030':'currentColor')
    }
    shapes+=dot(19,53,3)
  }else{
    for(let j=0;j<19;j++) shapes+='<ellipse rx="59" ry="20" cx="80" cy="53" transform="rotate('+(j*5-65)+' 80 53)" opacity=".7"/>'
    shapes+=dot(98,34,4)
  }
  return '<svg class="thumb" viewBox="0 0 160 106" fill="none" stroke="currentColor" stroke-width=".82" aria-hidden="true">'+shapes+'</svg>'
}
function row(e,brief=false){
  const label=e.kind==='writing'?tr('Essay','随笔'):tr('Note','笔记')
  if(brief)return `<a class="book-row" href="#${e.id}"><span class="book-tag ${e.kind}">${icon(e.kind==='notes'?'note':'pen',17)}${label}</span><span>${e.title[lang]}</span></a>`
  return `<a class="project" href="#${e.id}">${figure(e.art)}<div><h3>${e.title[lang]}</h3><p>${e.intro[lang]}</p></div></a>`
}
function section(type){
  const projects=type==='research'
  const list=entries.filter(e=>projects?e.kind==='research':e.kind!=='research')
  if(!list.length&&!projects)return `<section class="${type}">${emptyShelf(type)}</section>`
  return `<section class="${type}"><div class="section-top"><h2>${projects?tr('Selected research','研究选题'):labels.notebook[lang]}</h2><a class="quiet" href="#${type}" aria-label="${tr('View all ','查看全部')+labels[type][lang]}">${tr('View all','查看全部')}</a></div>${list.slice(0,projects?2:4).map(e=>row(e,!projects)).join('')}</section>`
}
function homeStatement(){
  return tr('My interest in geometry led me to optimization. I’m now exploring how algorithms learn and make decisions with limited information.',
    '我对优化的兴趣始于几何。现在我想弄清楚，算法如何利用有限的信息学习和做出决策。')
}
function intro(){
  return `<div class="intro"><h1>${names()}</h1>
    <p>${tr('I study mathematics, physics and industrial engineering at <a href="#about">Tsinghua University</a>.','我在<a href="#about">清华大学</a>未央书院读本科，学习数理基础科学与工业工程。')}</p>
    <p>${homeStatement()}</p>
    <div class="links"><a class="icon-link" href="#cv">${icon('file',19)}${tr('CV','简历')}</a>${github()}<a class="icon-link" href="#about">${icon('user',19)}${tr('About me','关于我')}</a></div>
  </div>`
}
const questions=[
  ['network','Can step sizes change which solution a neural network finds?','只改变步长，神经网络最终学到的解会不同吗？']
]
const quiz=()=>`<section class="questions"><h2>${tr('Questions on my mind','最近在想')}</h2><div>${questions.map(q=>'<a href="#'+q[0]+'">'+q[lang+1]+'</a>').join('')}</div></section>`
function home(){
  if(mode==='folio')return folioHome()
  const [a,b]=mode==='study'?['notebook','research']:['research','notebook']
  const essay=entries.find(e=>e.kind==='writing')
  const reading=mode==='study'&&essay?`<section class="reading"><div><small>${tr('From the notebook','随笔选读')}</small><h2><a href="#${essay.id}">${essay.title[lang]}</a></h2><p>${essay.body[0][lang]}</p><a class="quiet" href="#${essay.id}">${tr('Read the essay','阅读全文')}</a></div>${figure(essay.art)}</section>`:''
  return `<div class="hero">${intro()}</div>${reading}<div class="columns">${section(a)+section(b)}</div>${mode==='study'?'':quiz()}`
}
function listing(type){
  if(mode==='folio')return titlePage(type)
  const list=entries.filter(e=>type==='notebook'?e.kind!=='research':e.kind===type)
  return `<div class="inner listing"><h1>${labels[type][lang]}</h1><p class="lead">${desc[type][lang]}</p>${type==='research'?topicIndex()+paperCitation():list.length?list.map(e=>row(e)).join(''):emptyList(type)}</div>`
}
const lookup=id=>entries.find(e=>e.id===id)
function relatedLink(e){
  const title=e.related==='atlas'?tr('Optimization Atlas · Gradient descent','优化图谱 · 梯度下降'):lookup(e.related)?.title[lang]
  if(!title)return ''
  return `<aside><small>${tr(mode==='folio'?'Read next':'Related','相关阅读')}</small><a href="#${e.related}">${title}</a></aside>`
}
function article(e){
  if(mode==='folio')return folioArticle(e)
  return `<article class="inner"><div class="eyebrow"><a class="quiet" href="#${e.kind}">${labels[e.kind][lang]}</a>${e.kind==='research'?'<span>'+statusOf(e)+'</span>':''}</div>
    <h1>${e.title[lang]}</h1>
    ${e.kind==='research'?`<p class="lead">${e.intro[lang]}</p>`:''}
    ${e.body.map(p=>p[2]==='formula'?'<div class="formula">'+p[lang]+'</div>':p[2]==='heading'?'<h2>'+p[lang]+'</h2>':'<p>'+p[lang]+'</p>').join('')}
    ${e.id==='dimension'?paperCitation():''}
    ${relatedLink(e)}</article>`
}
function about(cv){
  if(cv)return cvPage()
  if(mode==='folio')return folioAbout()
  return `<div class="inner bio"><h1>${tr('About me','关于我')}</h1>
    <p class="lead">${tr('I’m Feite Yang, a second-year undergraduate at Weiyang College, Tsinghua University in Beijing. I came to optimization by way of olympiad geometry.','我是杨非特，清华大学未央书院大二学生。我从竞赛几何出发，慢慢走到了优化理论。')}</p>
    <div class="links"><a class="icon-link" href="#cv">${icon('file')}${labels.cv[lang]}</a>${github()}</div>
    ${attic.entrance()}
    <h2>${tr('Education','教育经历')}</h2>
    <p>${tr('Tsinghua University, Weiyang College · 2025–present<br>Dual degree in Mathematics and Physics and Industrial Engineering','清华大学未央书院 · 2025 年至今<br>数理基础科学与工业工程，双学位本科在读')}</p>
    <h2>${tr('Research interests','研究兴趣')}</h2>${personalNote()}</div>`
}
let timer=null,step=10,eta=.12,origin=0
const starts=[[.81,-.39],[-1.17,-.25]]
function playButton(id,name,label,cls=''){
  return '<button class="control '+cls+'" id="'+id+'" aria-label="'+label+'" title="'+label+'">'+icon(name,19)+'</button>'
}
function plot(){
  return `<figure class="land big">
    <div class="map" role="img" aria-label="${tr('A gradient descent path on a mountainous surface','山形曲面上的梯度下降轨迹')}"><canvas aria-hidden="true"></canvas>
    <svg id="trace" viewBox="0 0 720 360" aria-hidden="true"></svg></div>
    <figcaption>
      ${playButton('play','play',tr('Play trajectory','播放轨迹'),'circle')}
      <label for="eta">${tr('Step size','步长')} <em>η</em></label>
      <input id="eta" type="range" min="0" max="94" step="1" value="${sliderPosition(eta)}">
      <output for="eta" id="value"></output>
      ${playButton('reset','reset',tr('Reset experiment','重置实验'))}
    </figcaption>
  </figure>`
}
function sliderPosition(e){
  return Math.round(e<=.32?100*e-2:30+(e-.32)*50)
}
function sliderValue(p){
  return (p<=30?2+p:32+(p-30)*2)/100
}
function atlas(){
  return `<div class="atlas">
  <div class="eyebrow"><span>Optimization Atlas</span></div>
  <h1>${tr('Gradient descent','梯度下降')}</h1>
  <div class="experiment">${plot()}
  <div class="panel">
    <h2>${tr('Ten steps on a surface','在曲面上走十步')}</h2>
    <p>${tr('Change the step size and watch the same rule trace a different path. Each dot is one iterate.','改变步长，同一条迭代规则会画出不同的路径。每个圆点代表一个迭代点。')}</p>
    <div class="choices"><span>${tr('Start','起点')}</span><button data-start="0">${tr('Right peak','右峰')}</button><button data-start="1">${tr('Left peak','左峰')}</button></div>
    <div class="choices"><span>${tr('Try η','试试 η')}</span>${[.12,.7,1.5].map(e=>'<button data-preset="'+e+'">'+e.toFixed(2)+'</button>').join('')}</div>
    <div class="stats"><div><small>${tr('Step','步数')} k</small><output id="count"></output></div><div><small>f(xₖ)</small><output id="score"></output></div><div><small>‖∇f(xₖ)‖</small><output id="norm"></output></div></div>
    <label class="timeline"><span>${tr('Inspect step','逐步查看')}</span><input type="range" min="0" max="10" value="${step}" id="time"></label>
  </div></div>
  ${mode==='folio'?compareBlock():''}
  <div class="explain"><h2>${tr('Reading the path','怎么读这条轨迹')}</h2>
  <p>${tr('At each step we move against the gradient in the horizontal plane. The height shows the function value. The lines connect consecutive iterates, so they can cut through the surface.','每一步都在水平面内沿负梯度方向移动，高度表示函数值。线段连接相邻两次迭代，有时会穿过曲面。')}</p>
  <div class="formula">xₖ₊₁ = xₖ − η ∇f(xₖ)</div>
  <p>${tr('Start on the right with η = 0.70. Then try 1.50. The longer first step carries the point across the valley. Check steps 4 through 8 to see how the function can rise again. This is a nonconvex example for intuition, separate from the convex worst-case bounds.','从右峰出发，先试 η = 0.70，再换成 1.50。大步长让第一步跨过谷底。查看第 4 至第 8 步，可以看到函数值如何重新上升。这是一个用来建立直觉的非凸例子，与凸优化的最坏情形界分开讨论。')}</p>
  <details><summary>${tr('Surface and parameters','曲面定义与参数')}</summary>
  <p>${tr('The height at (u, v) is a sum of five Gaussian terms. Each row gives the parameters of one term. The starting points are (0.81, −0.39) and (−1.17, −0.25).','点 (u, v) 的高度是五个高斯项之和，每一行给出其中一项的参数。两个起点为 (0.81, −0.39) 和 (−1.17, −0.25)。')}</p>
  <div class="formula">a exp(−((u − c − s(v − d))/w)² − ((v − d)/h)²)</div>
  <table><thead><tr><th>a</th><th>c</th><th>d</th><th>w</th><th>h</th><th>s</th></tr></thead><tbody>${hills.map(row=>'<tr>'+row.map(a=>'<td>'+a.toFixed(2)+'</td>').join('')+'</tr>').join('')}</tbody></table></details>
  <details><summary>${tr('All ten steps','十步迭代数据')}</summary>
  <table><thead><tr><th>k</th><th>u</th><th>v</th><th>f(xₖ)</th><th>‖∇f‖</th></tr></thead><tbody id="points"></tbody></table></details></div></div>`
}
const maps=new Map()
function initPlot(){
  const c=$('canvas')
  if(!maps.has(mode)){
    const buffer=document.createElement('canvas')
    landscape(buffer,mode);maps.set(mode,buffer)
  }
  const source=maps.get(mode)
  c.width=source.width;c.height=source.height;c.getContext('2d').drawImage(source,0,0)
  update()
}
function update(keep=false){
  const v=run(eta,10,...starts[origin]), pt=v[step], s=$('#eta')
  if(!keep)s.value=sliderPosition(eta)
  $('#trace').innerHTML=traceSvg(v,step)
  $('#value').value=eta.toFixed(2);s.setAttribute('aria-valuetext',eta.toFixed(2))
  s.style.setProperty('--value',(s.value/s.max*100)+'%')
  $('.map').setAttribute('aria-label',tr('Gradient descent, step '+step+', function value '+pt.z.toFixed(4),'梯度下降，第 '+step+' 步，函数值 '+pt.z.toFixed(4)))
  const label=timer?tr('Pause','暂停'):tr('Play trajectory','播放轨迹')
  $('#play').innerHTML=icon(timer?'pause':'play',17);$('#play').title=label;$('#play').setAttribute('aria-label',label)
  document.querySelectorAll('[data-preset]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.preset)===eta))
  if(mode==='folio')updateChart(v)
  $('#count').value=step+' / 10'
  $('#score').value=pt.z.toFixed(4)
  $('#norm').value=Math.hypot(pt.gx,pt.gy).toFixed(4)
  $('#time').value=step;$('#time').style.setProperty('--value',step*10+'%')
  document.querySelectorAll('[data-start]').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.start)===origin))
  $('#points').innerHTML=v.map((p,i)=>'<tr class="'+(step===i?'current':'')+'"><td>'+i+'</td>'+[p.x,p.y,p.z,Math.hypot(p.gx,p.gy)].map(a=>'<td>'+a.toFixed(4)+'</td>').join('')+'</tr>').join('')
}
function stop(){clearInterval(timer);timer=null}
function play(){
  if(timer){stop(); update();return}
  if(step===10)step=0
  timer=setInterval(()=>{step++;if(step>=10)stop();update()},520)
  update()
}
function toggle(which,open){
  const style=which==='styles'
  if(style)$('#styles').hidden=!open
  else {$('#navigation').classList.toggle('open',open);$('#menu').innerHTML=icon(open?'close':'menu',23)}
  $(style?'#style-toggle':'#menu').setAttribute('aria-expanded',open)
}
let graphSize
function render(resetScroll=true){
  tide.leave()
  attic.leave()
  graphSize?.disconnect()
  stop()
  let page=location.hash.slice(1)||'home'
  const e=lookup(page)
  if(!e&&Object.hasOwn(formerPages,page)){
    page=formerPages[page]
    history.replaceState(history.state,'','#'+page)
  }
  if(!e&&!Object.hasOwn(labels,page))page='home'
  root.dataset.page=page
  $('meta[name=theme-color]').content=page==='tide'?'#102b29':page==='room'?'#121312':'#faf9f4'
  root.dataset.mode=mode
  root.lang=lang?'zh-CN':'en'
  document.title=(page==='home'?'':(e?e.title:labels[page])[lang]+' · ')+'Feite Yang · 杨非特'
  header(e?e.kind:page==='cv'?'about':page)
  if(page==='tide')tide.enter(main)
  else if(page==='room')attic.enter(main)
  else if(page==='home')main.innerHTML=home()
  else if(page==='atlas')main.innerHTML=atlas()
  else if(['about','cv'].includes(page))main.innerHTML=about(page==='cv')
  else main.innerHTML=e?article(e):listing(page)
  if(page==='about')attic.wireAbout(main)
  if(page==='atlas')initPlot()
  if($('#comparison-plot') && typeof ResizeObserver!=='undefined'){
    graphSize=new ResizeObserver(()=>updateChart(run(eta,10,...starts[origin])))
    graphSize.observe($('#comparison-plot'))
  }
  if(resetScroll)window.scrollTo(0,0)
}
function change(key,value){
  const url=new URL(location.href)
  url.searchParams.set(key,value);history.replaceState(null,'',url)
  render(key==='style')
  $(key==='style'?'#style-toggle':'#language').focus({preventScroll:true})
}
document.addEventListener('click',e=>{
  const el=e.target.closest('a,button')
  if(!e.target.closest('.picker'))toggle('styles',false)
  if(!e.target.closest('#menu')&&$('#navigation').classList.contains('open'))toggle('menu',false)
  if(!el)return
  if(el.id==='menu')toggle('menu',el.getAttribute('aria-expanded')!=='true')
  if(el.id==='style-toggle')toggle('styles',$('#styles').hidden)
  if(el.dataset.modeChoice){mode=el.dataset.modeChoice;change('style',mode)}
  if(el.id==='language'){lang=1-lang;change('lang',lang?'zh':'en')}
  if(el.id==='play')play()
  if(el.id==='reset'){stop();eta=.12;step=10;origin=0;tail=true;update()}
  if(el.dataset.start||el.dataset.preset){
    stop();step=10
    if(el.dataset.start)origin=Number(el.dataset.start)
    if(el.dataset.preset)eta=Number(el.dataset.preset)
    update()
  }
  if(el.dataset.tail){tail=el.dataset.tail==='last';update()}
  if(el.id==='print')window.print()
  if(el.tagName==='A'&&el.hash===location.hash&&el.hash)window.scrollTo(0,0)
})
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||document.querySelector('dialog[open]'))return
  if(!$('#styles').hidden){toggle('styles',false);$('#style-toggle').focus()}
  else if($('#navigation').classList.contains('open')){toggle('menu',false);$('#menu').focus()}
})
document.addEventListener('input',e=>{
  if(e.target.id==='eta'){stop();eta=sliderValue(+e.target.value);step=10;update(true)}
  if(e.target.id==='time'){stop();step=+e.target.value;update()}
})
window.addEventListener('hashchange',()=>{
  render()
  main.focus({preventScroll:true})
})
render()
