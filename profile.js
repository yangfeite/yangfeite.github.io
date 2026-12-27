// Academic profile and CV.
const researchTopics=entries.filter(e=>e.kind==='research')
const statusOf=e=>e.ongoing?tr('In progress','正在研究'):tr('Proposed','研究设想')
const email='yft25@mails.tsinghua.edu.cn'
function paperLink(){
  return `<a class="text-link" target="_blank" rel="noopener noreferrer" type="application/pdf" href="${preprint.url}"><span lang="en">${preprint.title}</span> <span class="filetype">PDF</span></a>`
}
function paperCitation(){
  return `<div class="citation"><div class="citation-label">${tr('Preprint','预印本')} · 2026</div>
    <div>${paperLink()}<p>${preprint.authors[lang]}</p></div></div>`
}
function topicIndex(){
  return `<div class="research-groups" style="--total:${researchTopics.length}">${[true,false].map(ongoing=>{
    const topics=researchTopics.filter(e=>e.ongoing===ongoing)
    if(!topics.length)return ''
    return `<section style="--count:${topics.length}"><h2>${statusOf(topics[0])}</h2>${researchGrid(topics)}</section>`
  }).join('')}</div>`
}
function personalNote(){
  return `<p>${tr('I study the mathematics of learning and decision-making. My <a href="#research">research</a> began with a geometric question about gradient descent. How much does <a href="#dimension">one more dimension</a> matter? I now also ask whether <a href="#randomness">a random choice of step sizes</a> can outperform a rule that uses every gradient and function value observed so far.','我想理解学习与决策背后的数学。我的<a href="#research">研究</a>从梯度下降中的一个几何问题开始。<a href="#dimension">多一个维度</a>，收敛速度会改变吗？现在我也在研究，<a href="#randomness">预先随机选取步长</a>，能否比根据全部梯度和函数值确定步长做得更好？')}</p>
    <p>${tr('I’m exploring <a href="#decision">which information is worth keeping</a> when a decision comes later, as in inventory planning. I’m also curious about <a href="#network">how step sizes shape what a model learns</a>. I hope to find new questions in production scheduling and quality inspection, and to test the theory with data from the factory floor.','在库存管理中，我想弄清楚，缺货和积压的成本尚未确定时，需求预测中的<a href="#decision">哪些信息值得保留</a>。在机器学习中，我关心<a href="#network">步长如何影响模型最终学到的规律</a>。我希望从工厂排产和质量检测中提炼问题，再用现场数据检验理论。')}</p>
    <p>${tr('My <a href="#notebook">notebook</a> collects questions that start with a drawing, a small example, or a moment in everyday life.','我把一些从图形、小例子或生活观察中生长出来的问题，记在<a href="#notebook">笔记与随笔</a>里。')}</p>`
}
function cvFiles(){
  const editions=[
    ['Feite_Yang_CV_EN.pdf','en',tr('English PDF','英文 PDF')],
    ['Feite_Yang_CV_ZH.pdf','zh-CN',tr('Chinese PDF','中文 PDF')]
  ]
  return `<div class="cv-files">${[lang,1-lang].map(i=>{
    const [file,locale,label]=editions[i]
    return `<a class="icon-link" href="cv/${file}" type="application/pdf" hreflang="${locale}" download="${file}">${icon('file',18)}${tr('Download ','下载')}${label}</a>`
  }).join('')}</div>`
}
function cvPage(){
  return `<section class="inner bio cv">
    <div class="eyebrow"><span>${labels.cv[lang]}</span><button class="icon-link" id="print">${icon('print')}${tr('Print','打印')}</button></div>
    <h1>${names()}</h1>
    <p class="disciplines">${tr('Operations research · Machine learning · Industrial engineering','运筹学 · 机器学习 · 工业工程')}</p>
    <div class="contact"><a class="text-link" href="mailto:${email}">${email}</a>${github()}<span class="print-only">github.com/yangfeite</span></div>
    ${cvFiles()}
    <h2>${tr('Education','教育背景')}</h2>
    <p>${tr('Tsinghua University, Weiyang College · Beijing, China · 2025–Present<br>Dual degree program in Mathematics and Physics (B.S.) and Industrial Engineering (B.Eng.)','清华大学未央书院 · 北京 · 2025 年至今<br>数理基础科学（理学学士）与工业工程（工学学士）双学位本科在读')}</p>
    <h2>${tr('Research interests','研究兴趣')}</h2><p>${interests[lang]}</p>
    <h2>${tr('Preprint','预印本')}</h2>
    <p>${paperLink()}<br>${preprint.authors[lang]} · 2026</p><p>${preprint.result[lang]}</p>
    <h2><a href="#research">${tr('Current and proposed research','当前研究与设想')}</a></h2>
    <dl>${researchTopics.map(e=>`<dt><a class="text-link" href="#${e.id}">${e.intro[lang]}</a></dt><dd>${e.summary[lang]}</dd>`).join('')}</dl>
    <h2>${tr('Selected project','项目经历')}</h2>
    <p>${tr('Inspection design for compressor blades','航空发动机压气机叶片的截面选取与质量评价')}<br><a class="text-link" href="https://github.com/yangfeite/compressor-blade-quality-analysis" target="_blank" rel="noopener noreferrer">${tr('Code and report','代码与报告')}</a> · ${tr('Dec 2026','2026 年 12 月')}</p>
    <p>${tr('A teammate and I evaluated all 1,287 ways to select 5 of 13 cross sections on 100 blades. In repeated cross-validation, peak detection rose from 34.0% with even spacing to 63.6% with optimized sampling. Normalized reconstruction RMSE rose from 6.14% to 6.45%.','与同学合作，利用 100 片叶片的数据，评估从 13 个截面中选取 5 个的全部 1,287 种组合。重复交叉验证中，相较于等距选点，优化方案的实测峰值捕捉率从 34.0% 提高至 63.6%，归一化重构均方根误差从 6.14% 增至 6.45%。')}</p>
  </section>`
}
