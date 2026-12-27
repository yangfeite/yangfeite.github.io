'use strict'
const $=s=>document.querySelector(s)
const root=document.documentElement, main=$('main')
const params=new URLSearchParams(location.search)
let lang=/^zh(?:-CN)?$/i.test(params.get('lang'))?1:0
// Preserve the language, page and other query parameters in older bookmarks.
if(params.has('style')){
  const url=new URL(location.href)
  url.searchParams.delete('style')
  history.replaceState(history.state,'',url)
}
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
  down:'<path d="m6 9 6 6 6-6"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  close:'<path d="M5 5l14 14M19 5 5 19"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.2" ry="9.5"/><path d="M2.5 12h19"/>',
  file:'<path d="M5 2.5h9L19.5 8v12a1.5 1.5 0 0 1-1.5 1.5H5.5A1.5 1.5 0 0 1 4 20V4a1.5 1.5 0 0 1 1-1.5z"/><path d="M13.5 2.5V8h6M8 12h7.5M8 16h7.5"/>',
  github:'<path stroke="none" fill="currentColor" d="M12 1.4a10.8 10.8 0 0 0-3.42 21.05c.54.1.74-.23.74-.52v-2.01c-3.01.65-3.64-1.27-3.64-1.27-.49-1.25-1.2-1.58-1.2-1.58-.98-.67.07-.66.07-.66 1.09.08 1.66 1.12 1.66 1.12.96 1.66 2.53 1.18 3.15.9.1-.7.38-1.18.69-1.45-2.41-.27-4.94-1.2-4.94-5.35 0-1.18.42-2.15 1.12-2.91-.11-.28-.49-1.38.11-2.87 0 0 .91-.3 2.98 1.11a10.37 10.37 0 0 1 5.44 0c2.07-1.41 2.98-1.11 2.98-1.11.6 1.49.22 2.59.11 2.87.69.76 1.11 1.73 1.11 2.91 0 4.16-2.53 5.07-4.94 5.34.39.34.74 1 .74 2.01v2.94c0 .29.19.63.74.52A10.8 10.8 0 0 0 12 1.4z"/>',
  user:'<circle cx="12" cy="7.5" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/>',
  play:'<path d="M6.9 4.8Q7 3.5 8.4 4l11 7.1q1.2.9 0 1.8L8.4 20q-1.5.6-1.5-.9Z" stroke="none" fill="currentColor"/>',
  pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',
  reset:'<path d="M3.3 11a8.8 8.8 0 1 1 2 7M3 4.5V11h6.3"/>',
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
    <a href="#home" class="brand" aria-label="${tr('Feite Yang, home','杨非特，首页')}"><img src="mark.svg" width="40" height="40" alt=""><span>${tr('杨非特','Feite Yang')}</span></a>
    <nav id="navigation" aria-label="${tr('Pages','导航')}">${['home','research','atlas','notes','writing','about'].map(k=>'<a href="#'+k+'" '+(here===k?'aria-current="page"':'')+'>'+labels[k][lang]+'</a>').join('')}</nav>
    <div class="tools">
      <button id="language" aria-label="${tr('切换到中文','Switch to English')}" title="${tr('切换到中文','Switch to English')}">${icon('globe',17)}${tr('中文','EN')}</button>
      <button id="menu" aria-controls="navigation" aria-expanded="false" aria-label="${tr('Menu','菜单')}">${icon('menu',23)}</button>
    </div>`
  $('footer').innerHTML='<span>© 2026 Feite Yang</span><div><a href="#about">'+labels.about[lang]+'</a><a href="#cv">'+tr("CV","简历")+'</a><a href="https://github.com/yangfeite" target="_blank" rel="noopener noreferrer">GitHub</a></div>'
}
function homeStatement(){
  return tr('My interest in geometry led me to optimization. I’m now exploring how algorithms learn and make decisions with limited information.',
    '我对优化的兴趣始于几何。现在我想弄清楚，算法如何利用有限的信息学习和做出决策。')
}
const questions=[
  ['randomness','If I can use every past gradient, can flipping a coin still help?','如果我已经看过此前的每一个梯度，抛硬币还能帮上什么忙？'],
  ['decision','What should a store remember about demand if the cost of a shortage is still unknown?','还不知道缺货的代价时，商店该保留需求预测中的哪些细节？'],
  ['network','Can step sizes change which solution a neural network finds?','只改变步长，神经网络最终学到的解会不同吗？']
]
const quiz=()=>`<section class="questions"><h2>${tr('Questions on my mind','最近在想')}</h2><div>${questions.map(q=>'<a href="#'+q[0]+'">'+q[lang+1]+'</a>').join('')}</div></section>`
const lookup=id=>entries.find(e=>e.id===id)
function relatedLink(e){
  const title=e.related==='atlas'?tr('Optimization Atlas · Gradient descent','优化图谱 · 梯度下降'):lookup(e.related)?.title[lang]
  if(!title)return ''
  return `<aside><small>${tr('Read next','相关阅读')}</small><a href="#${e.related}">${title}</a></aside>`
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
  ${compareBlock()}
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
let landscapeCanvas
function initPlot(){
  const c=$('canvas')
  if(!landscapeCanvas){
    landscapeCanvas=document.createElement('canvas')
    landscape(landscapeCanvas)
  }
  const source=landscapeCanvas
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
  updateChart(v)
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
function toggleMenu(open){
  $('#navigation').classList.toggle('open',open)
  $('#menu').innerHTML=icon(open?'close':'menu',23)
  $('#menu').setAttribute('aria-expanded',open)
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
  root.lang=lang?'zh-CN':'en'
  document.title=(page==='home'?'':(e?e.title:labels[page])[lang]+' · ')+'Feite Yang · 杨非特'
  header(e?e.kind:page==='cv'?'about':page)
  if(page==='tide')tide.enter(main)
  else if(page==='room')attic.enter(main)
  else if(page==='home')main.innerHTML=folioHome()
  else if(page==='atlas')main.innerHTML=atlas()
  else if(page==='about')main.innerHTML=folioAbout()
  else if(page==='cv')main.innerHTML=cvPage()
  else main.innerHTML=e?folioArticle(e):titlePage(page)
  if(page==='about')attic.wireAbout(main)
  if(page==='atlas')initPlot()
  if($('#comparison-plot') && typeof ResizeObserver!=='undefined'){
    graphSize=new ResizeObserver(()=>updateChart(run(eta,10,...starts[origin])))
    graphSize.observe($('#comparison-plot'))
  }
  if(resetScroll)window.scrollTo(0,0)
}
function switchLanguage(){
  lang=1-lang
  const url=new URL(location.href)
  url.searchParams.set('lang',lang?'zh':'en')
  history.replaceState(history.state,'',url)
  render(false)
  $('#language').focus({preventScroll:true})
}
document.addEventListener('click',e=>{
  const el=e.target.closest('a,button')
  if(!e.target.closest('#menu')&&$('#navigation').classList.contains('open'))toggleMenu(false)
  if(!el)return
  if(el.id==='menu')toggleMenu(el.getAttribute('aria-expanded')!=='true')
  if(el.id==='language')switchLanguage()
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
  if($('#navigation').classList.contains('open')){toggleMenu(false);$('#menu').focus()}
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
