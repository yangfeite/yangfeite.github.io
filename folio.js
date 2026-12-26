// Editorial layouts use the same articles, routes and experiment as the three original views.
function folioHome(){
  const proof=lookup('proof')
  return `<div class="opening">
    <div class="byline">
      <h1>${tr('Feite Yang','杨非特')}</h1>
      <p class="uni">${tr('Undergraduate at <a href="#about">Tsinghua University</a><br>Mathematics and Physics · Industrial Engineering','<a href="#about">清华大学</a>未央书院本科生<br>数理基础科学与工业工程')}</p>
      <p class="statement">${tr('I study first-order optimization. How fast can a gradient method go?', '我从几何出发，研究一阶算法的极限。<br>步子迈大一点，会走得更快吗？')}</p>
      <div class="links"><a class="icon-link" href="#cv">${icon('file',18)}${tr('CV','个人简历')}</a>${github()}<a class="icon-link" href="#about">${icon('user',18)}${tr('About me','关于我')}</a></div>
    </div>
    <div class="landscape">${plot()}
      <p class="invitation">${tr('Compare steps of','比较步长')} <button data-preset="0.7">0.70</button> ${tr('and','和')} <button data-preset="1.5">1.50</button><span id="challenge" aria-live="polite">${tr('. Which path goes uphill?','，哪条轨迹会先上坡？')}</span></p>
    </div>
  </div>
  <section class="shelf">
    ${sectionHeading(tr('Research questions','研究问题'),'research')}
    ${researchGrid()}
  </section>
  <div class="desk">
    <section>${sectionHeading(labels.writing[lang],'writing')}
      <a class="feature" href="#proof"><div>${sketch(true)}</div>
      <div><h3>${proof.title[lang]}</h3><p>${proof.intro[lang]}</p></div></a>
    </section>
    <section>${sectionHeading(labels.notes[lang],'notes')}
      ${entries.filter(e=>e.kind==='notes').map(e=>folioRow(e)).join('')}
    </section>
  </div>${quiz()}`
}
function sectionHeading(name,id){
  return `<div class="section-top"><h2>${name}</h2><a class="quiet" href="#${id}" aria-label="${tr('All ','全部')}${labels[id][lang]}">${tr('View all','查看全部')}</a></div>`
}
function researchGrid(topics=researchTopics){
  return `<div class="research-grid">${topics.map(e=>`<a class="research-item" href="#${e.id}">${plate(e.art)}<h3>${e.title[lang]}</h3><p>${e.intro[lang]}</p></a>`).join('')}</div>`
}
function folioRow(e){
  return `<a href="#${e.id}" class="index-entry"><h3>${e.title[lang]}</h3><p>${e.intro[lang]}</p></a>`
}
function titlePage(type){
  const list=entries.filter(e=>type==='notebook'?e.kind!=='research':e.kind===type)
  const intro=`<div class="index-head"><h1>${labels[type][lang]}</h1><p>${desc[type][lang]}</p></div>`
  if(type==='research')return `<section class="catalogue">${intro}${topicIndex()}${paperCitation()}</section>`
  if(type==='writing')return `<section class="journal">${intro}
    ${list.map(e=>`<a class="story" href="#${e.id}"><div>${e.id==='proof'?sketch(true):shiftDrawing()}</div><div>
      <small>${tr('Essay · Draft','随笔 · 草稿')}</small><h2>${e.title[lang]}</h2><p>${e.body[0][lang]}</p>
      <span class="quiet">${tr('Read the essay','阅读全文')}</span></div></a>`).join('')}</section>`
  return `<section class="notes-index">${intro}${list.map(e=>`<a href="#${e.id}" class="entry-line"><div>${e.kind==='writing'?(e.id==='proof'?sketch(true):shiftDrawing()):annotation(e.id)}</div><div><h2>${storyName(e)}</h2><p>${e.intro[lang]}</p></div></a>`).join('')}</section>`
}
function folioAbout(){
  return `<section class="profile"><div class="portrait-row"><h1>${tr('I’m Feite Yang. I came to <em>optimization</em> by way of olympiad geometry.','我是杨非特。<br>我从竞赛几何出发，<br>慢慢走到了<em>优化理论</em>。')}</h1>
  ${attic.entrance()}</div>
  <div class="profile-body">
    <div class="identity"><h2>${tr('Tsinghua University','清华大学')}</h2>
      <p>${tr('Second-year undergraduate, Weiyang College<br>Mathematics and Physics · Industrial Engineering<br>Beijing, China · 2025–present','未央书院大二本科生<br>数理基础科学与工业工程<br>北京 · 2025 年至今')}</p>
      <div class="links"><a class="icon-link" href="#cv">${icon('file',18)}${tr('CV','个人简历')}</a>${github()}</div>
    </div>
    <div class="affinity">${personalNote()}</div>
  </div></section>`
}
function essaySpread(e){
  const proof=e.id==='proof'
  return `<div class="diptych">${[0,1].map(i=>`<figure>
    <div>${proof?sketch(!i):shiftDrawing(!!i)}</div>
    <figcaption>${e.body[i][lang]}</figcaption>
  </figure>`).join('')}</div><div class="essay-copy">${e.body.slice(2).map(p=>`<p>${p[lang]}</p>`).join('')}</div>`
}
const marginNotes={
  dimension:[4,'The drawing is schematic. The order of the visits matters as much as their positions. Each gradient must fit the same function.','图为轨迹示意。除了点的位置，访问的先后也很重要。每个梯度都必须来自同一个函数。'],
  randomness:[3,'The orange path is one possible history. The objective is fixed before the first fork, including for the branches never visited.','橙线是一条可能的历史。第一次分叉前，目标函数已经选好，连未走过的分支也要与它相容。'],
  decision:[3,'The orange curve marks a tie. The two regions favor different actions. Each contour represents a fixed payoff difference.','橙色曲线上两个行动的收益相同，两侧各有一个更优的行动。每条等值线上的收益差相同。'],
  network:[3,'The ellipses are a motif for changing parameters. In this scalar example, the quantity to track is the difference of the two squared weights.','椭圆是参数变化的示意图。在这个标量例子里，要追踪的量是两个权重的平方差。'],
  turn:[5,'The arrows are gradients. The orange segments are their horizontal components. The shorter arrow has the longer projection.','绿箭头表示梯度，橙线表示水平分量。右边的箭头更短，水平投影却更长。'],
  step:[1,'Start at 1. With ηλ = 1.2, the next point is −0.2 and the function value drops to 4% of its initial value.','从 1 出发，取 ηλ = 1.2，下一步就到了 −0.2，函数值只剩初值的 4%。'],
  observation:[1,'All three curves have the same tangent at zero. Their minima occur at different points.','三条曲线在原点的切线重合，最低点的位置却不同。']
}
function prose(s){
  // Avoid breaking a coordinate pair or a short equation across two lines.
  return s.replace(/([xy] = )?\([01], [01]\)|ηλ = (?:1[.]2|2)|0 < ηλ < 2|g = 1 − aη/g,
    term=>'<span class="math-term">'+term+'</span>')
}
function annotatedText(e){
  const [i,en,zh]=marginNotes[e.id]
  return `<div class="annotation-body">${e.body.map((p,j)=>{
    const tag=p[2]==='heading'?'h2':p[2]==='formula'?'div':'p'
    const note=i===j?`<figure class="marginal" style="--anchor:${i+1};--end:${e.body.length+1}">${annotation(e.id)}<figcaption>${tr(en,zh)}</figcaption></figure>`:''
    return `<div class="passage"><${tag}${tag==='div'?' class="formula"':''}>${prose(p[lang])}</${tag}>${note}</div>`
  }).join('')}</div>`
}
// Keep the title's meaning intact at Chinese line breaks.
function storyName(e){
  if(!lang)return e.title[0]
  const breaks={
    turn:['转个弯，','为什么需要多一维？'],step:['步子迈大一点，','会怎样？'],
    observation:['一个梯度','能告诉我们什么？'],randomness:['反馈与随机性'],decision:['决策信息几何'],
    network:['步长与隐式偏好'],dimension:['维数与收敛速度'],
    factory:['谁能改动','一张排班表？']
  }
  return (breaks[e.id]||[e.title[lang]]).map(part=>'<span class="phrase">'+part+'</span>').join('')
}
function folioArticle(e){
  const story=e.kind==='writing', next=lookup(e.related)
  return `<article class="paper ${story?'literary':'technical'}"><div class="paper-title">
    <div class="eyebrow"><a class="quiet" href="#${e.kind}">${labels[e.kind][lang]}</a><span>${e.kind==='research'?statusOf(e):tr('Draft','草稿')}</span></div>
    <h1>${storyName(e)}</h1>${e.kind==='research'?`<p>${e.intro[lang]}</p>`:''}</div>
    ${story?essaySpread(e):annotatedText(e)}
    ${e.id==='dimension'?paperCitation():''}
    <aside><small>${tr('Read next','相关阅读')}</small><a href="#${e.related}">${next?next.title[lang]:tr('Optimization Atlas · Gradient descent','优化图谱 · 梯度下降')}</a></aside>
  </article>`
}

let tail=true
function showOutcome(v){
  const desc=$('#challenge')
  if(!desc)return
  const i=firstRise(v)
  if(eta!==.7&&eta!==1.5){
    desc.textContent=tr('. Which path goes uphill?','，哪条轨迹会先上坡？')
    return
  }
  const result=i<0?tr('No rise in ten steps.','十步内没有上坡。'):tr('First rise at step '+i+'.','第 '+i+' 步首次上坡。')
  desc.innerHTML=' · '+result+' <a href="#atlas" data-view-curve>'+tr('See plot','查看曲线')+'</a>'
}
function compareBlock(){
  return `<section class="comparison" tabindex="-1" aria-labelledby="compare-title">
    <div class="chart-head"><h2 id="compare-title">${tr('When does the path turn uphill?', '从哪一步开始上坡？')}</h2>
      <div class="choices" aria-label="${tr('Step range','显示范围')}">
        <button data-tail="all">${tr('All steps','全部步数')}</button><button data-tail="last">${tr('Steps 3–10','第 3 至 10 步')}</button>
      </div>
    </div>
    <div class="chart-row"><div>
      <div class="keys"><span>${tr('Function value','函数值')} <i>f</i>(xₖ)</span>
        <span class="key active-key" id="vary"></span><span class="key fixed-key" id="against"></span>
      </div>
      <svg viewBox="0 0 560 244" role="img" id="comparison-plot"></svg>
    </div><div class="chart-copy"><p id="finding"></p>
      <p>${tr('Change the step size above to compare it with 0.70. At 0.70 the second path switches to 1.50.','拖动上方滑杆，与步长 0.70 的轨迹对照。选中 0.70 时，另一条轨迹改用 1.50。')}</p>
    </div></div></section>`
}
const firstRise=v=>v.findIndex((p,i)=>i>0&&p.z>v[i-1].z+1e-9)
function updateChart(v){
  const chart=$('#comparison-plot')
  if(!chart)return
  const ref=eta===.7?1.5:.7, w=run(ref,10,...starts[origin])
  const begin=tail?3:0
  const vals=[...v.slice(begin),...w.slice(begin)].map(p=>p.z)
  const lo=Math.min(...vals),hi=Math.max(...vals),dv=Math.max(hi-lo,.00001)
  const compact=chart.clientWidth<480
  const width=compact?388:560
  chart.setAttribute('viewBox','0 0 '+width+' 244')
  const x=i=>84+(width-106)*(i-begin)/(10-begin), y=z=>193-171*(z-lo)/dv
  const coords=arr=>arr.map(({z},i)=>[x(i),y(z)]).slice(begin)
  const firstUp=firstRise(v)
  const first=firstUp>=0?firstUp:firstRise(w)
  const sample=firstUp>=0?v:w
  const digits=first<1?4:Math.max(4,Math.ceil(-Math.log10(sample[first].z-sample[first-1].z)))
  const value=n=>n.toFixed(digits).replace('-','−')
  let finding=tr('Neither path climbs during the first ten steps.','两条轨迹在前十步都没有明显上坡。')
  if(first>0){
    const size=(firstUp>=0?eta:ref).toFixed(2)
    const from=value(sample[first-1].z),to=value(sample[first].z)
    finding=tr(`With a step size of ${size}, the first rise is at step ${first}. The value goes from ${from} to ${to}.`,`步长为 ${size} 时，函数值在第 ${first} 步首次回升，从 ${from} 升到 ${to}。`)
    if(first<=begin)finding+=tr(' Choose “All steps” to see the rise.','切到「全部步数」查看这次回升。')
  }
  $('#finding').textContent=finding
  $('#vary').textContent='η = '+eta.toFixed(2)
  $('#against').textContent='η = '+ref.toFixed(2)
  document.querySelectorAll('[data-tail]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.tail==='last')===tail))
  const grid=many(4,i=>{
    const z=lo+(hi-lo)*i/3
    return `<path d="M82 ${y(z)} H${width-12}" stroke="var(--line)"/><text x="75" y="${y(z)+5}" text-anchor="end">${z.toFixed(dv<.005?5:3)}</text>`
  })
  const ticks=many(11-begin,i=>compact&&!begin&&i%2?'':`<text text-anchor="middle" x="${x(i+begin)}" y="229">${i+begin}</text>`)
  const curves=[w,v].map((arr,i)=>{
    const co=i?accent:'var(--green)', pts=coords(arr)
    return `<g stroke-dasharray="${i?'none':'5 4'}">${piece(pts,co,2.3)}</g>`+pts.map(([a,b],k)=>disc(a,b,k+begin===step?6:3.6,co)).join('')
  }).join('')
  const ring=first>=begin?`<circle cx="${x(first)}" cy="${y(sample[first].z)}" r="9" stroke="${firstUp>=0?accent:'var(--green)'}" stroke-width="1.6"/>`:''
  chart.setAttribute('aria-label',finding+' '+tr('Iteration steps ','步数 ')+begin+'–10')
  chart.innerHTML=`<g font-size="16" fill="var(--muted)">${grid}${ticks}</g>
    <g fill="none">${step>=begin?`<path d="M${x(step)} 9V204" stroke="var(--muted)" stroke-dasharray="3 4"/>`:''}${curves}${ring}</g>`
}
