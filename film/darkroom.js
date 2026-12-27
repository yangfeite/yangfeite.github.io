'use strict'

// Small puzzles found in the four original scenes. A completed chapter remains
// accessible to players whose save predates this roll of film.
const studies=[
 ['温州中学','最后一笔','先打开桌上的笔袋。','快门线缠在草稿上。沿着线条，从上面的红点一笔走到底。','从顶端沿着外圈顺时针走一周，再沿大三角形右边下去，经过交点绕完三角形，最后沿竖线到底。'],
 ['三垟湿地','等船的工夫','先把倒影和水岸对齐。','翻到栏杆上的书。把时间拨到云散之后，等黑天鹅和船同时露面。','天鹅在第 1、5、9、13、17、21 秒抬头。第 5 和 17 秒船也在树缝里，只有后一次云散了。'],
 ['雨中小站','雨泡过的车票','先从帽檐下拿到车票。','火车头旁边的检票钳还能用。按票边的数字补齐小孔。','从上到下，五行分别打第 234、1245、12345、3、234 列。'],
 ['清华南区','灯还亮着','先听耳机，看看对面的红楼，再翻过相片。','把三张相片边上的方格叠到窗前，转到和红楼的灯光相同。','复位后，依次转动教室两次、湿地一次、站台三次。']
]
function freshPuzzles(){
 return {extra:[false,false,false,false],pen:[0],second:0,holes:Array(25).fill(0),turns:[2,3,1]}
}
function canDevelop(i){
 return i<=s.progress&&(s.progress>i||[s.camera,s.clear,s.ticket,s.prints&&s.diary&&s.echo][i])
}
function pending(i){return i>=0&&i<4&&!s.extra[i]&&s.progress<=i}
function extraCount(){return s.extra.filter(Boolean).length}
function album(){
 const pages=studies.map(([place,title,requirement],i)=>{
  const playable=canDevelop(i),solved=s.extra[i]
  return `<button class="entry" data-do="study-${i}" ${playable?'':'disabled'}><img src="${pictures[i]}.webp" alt=""><span><small>0${i+1}　${place}</small><b>${title}</b>${!playable&&i===s.progress?'<small>'+requirement+'</small>':''}</span><em>${solved?'已冲印':playable?'补拍 →':'未到'}</em></button>`
 }).join('')
 sheet('暗房　 /　 '+extraCount()+' 份已冲印','补拍册',
  '<div class="muted">四张底片，各多了一道谜。补拍不改变已走到的章节。</div><div class="entries">'+pages+'</div>'+
  (extraCount()===4&&s.progress===5?row(btn('margin','读相纸背面',true)):'')+row(btn('close','收起相册')))
}
function openStudy(i){
 if(!canDevelop(i))return
 if(!visible){visible=true;$('cover').hidden=true;$('play').hidden=false}
 go(i)
 if(s.extra[i])return developed(i)
 ;[geometry,wetland,punch,expose][i]()
}
function developed(i){
 const prose=[
  '铅笔回到顶点。我轻轻一抽，绕在草稿纸上的快门线松开了。窗帘正好被风吹起来。',
  '树缝里露出船头。黑天鹅刚好抬头，背上的水珠亮了一下。我记住了这一秒。',
  '举到灯下一看，票孔拼出一朵蘑菇。还有一朵呢？那位先生在车窗后面朝我点了点头。',
  '第三盏灯也对上了。窗玻璃轻轻一振，耳机里那一声咚，又响了一次。'
 ]
 const past=s.progress>i
 const next=past?btn('album','回补拍册',true):[btn('snap','拍下教室',true),btn('snap','拍下渔船',true),btn('signal','去信号灯下',true),btn('memo','接回录音',true)][i]
 sheet('补拍　 /　 0'+(i+1),studies[i][1],stamp('已冲印　'+extraCount()+' / 4')+p(prose[i])+
  (i===2?'<div class="holeprint" aria-label="蘑菇形票孔">'+ticketShape.join('').split('').map(v=>'<i class="d'+v+'"></i>').join('')+'</div>':'')+
  row(btn('redo-'+i,'再解一次'),next)+(past?row(btn('go-'+s.progress,'回到现在')):''))
}
function solveStudy(i){
 s.extra[i]=true;styleTools();save();developed(i)
}
function puzzleHelp(i,clue){
 return '<details class="details"><summary>看一眼铅笔批注</summary>'+p(clue)+'<details><summary>查看解法</summary>'+p(studies[i][4])+'</details></details>'
}
function puzzleHint(i){
 sheet('线索　 /　 0'+(i+1),studies[i][1],p(studies[i][3])+tips(studies[i][4])+row(btn('study-'+i,'动手试试',true)))
}

// A single continuous pencil line. Node 6 splits the chord into two edges.
const vertices=[[150,24],[251,82],[251,198],[150,256],[49,198],[49,82],[150,198]]
const strokes=['01','12','23','34','45','50','02','26','64','40','06','63']
const edgeId=(a,b)=>strokes.findIndex(e=>e===String(a)+b||e===String(b)+a)
function inked(){
 return new Set(s.pen.slice(1).map((v,i)=>edgeId(s.pen[i],v)))
}
function geometry(focus){
 const used=inked(),at=s.pen.at(-1)
 const stuck=!strokes.some((e,i)=>e.includes(String(at))&&!used.has(i))
 const lines=strokes.map(([a,b],j)=>`<path d="M${vertices[a].join(' ')}L${vertices[b].join(' ')}" class="${used.has(j)?'inked':''}"/>`).join('')
 const points=vertices.map(([x,y],j)=>`<button class="vertex ${at===j?'here':''}" style="left:${x/3}%;top:${y/2.8}%" data-do="point-${j}" aria-label="点 ${j+1}${at===j?'，笔尖':''}">${j+1}</button>`).join('')
 sheet('温州中学　 /　 几何草稿','最后一笔',
  '<div class="muted">笔从 1 出发。点相邻的圆点，一笔描完所有直线。点可以重复经过，线只能走一次。</div>'+
  `<div class="draft"><svg viewBox="0 0 300 280" aria-hidden="true"><circle cx="150" cy="140" r="116" fill="none" stroke="#605943" stroke-dasharray="2 5" opacity=".52"/><g stroke-linecap="round" stroke="#75715c" stroke-width="2.5">${lines}</g></svg>${points}</div>`+
  `<div class="meter">${used.size} / 12　${stuck?'走到死角了，退回一笔。':'当前笔尖在 '+(at+1)+' 号点'}</div>`+
  row(btn('rub','退一笔'),btn('redo-0','擦掉重画'))+
  puzzleHelp(0,'虚线圆只是辅助线。把通往 4 号点的最后一小段留到收笔时再画。'),focus)
}
function lineTo(n){
 const at=s.pen.at(-1),i=edgeId(at,n)
 if(i<0)return no('两点之间没有直线，碰到交点也要落笔。')
 if(inked().has(i))return no('这一笔已经描过了。可以退回上一笔。')
 s.pen.push(n)
 if(s.pen.length===strokes.length+1)return solveStudy(0)
 geometry('point-'+n)
}

// The reel can be scrubbed in either direction. All cues have a visual form.
function tideAt(t){return {bird:t%4===1,boat:t%3===2,sun:t>=12}}
function shoreline(){
 const t=s.second,{bird,boat,sun}=tideAt(t),x=42+t*5.1
 const sky=sun?'#ef9c65':'#c59676',water=sun?'#eca169':'#ac9c83'
 return `<svg class="pond" viewBox="0 0 380 158" aria-hidden="true" stroke="#252922" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
 <path fill="${sky}" d="M0 0h380v158H0z"/>
 <circle cx="97" cy="44" r="22" fill="#ffcd7d" stroke="#bc6f44"/>
 <path fill="#797462" transform="translate(${sun?105+(t-12)*3:t*1.4},0)" d="M14 58q-1-24 20-20 11-18 28-6 14-22 37-9 15-7 23 11 20-5 29 13 18-4 22 11Z"/>
 <path d="M0 65L52 52 85 60 145 45 173 54 235 41 277 57 336 37 380 52V85H0Z" fill="#596353"/>
 <path d="M0 73h380v85H0Z" fill="${water}"/>
 <g fill="none" stroke="#f9cd8c"><path d="M56 87h60m-75 9h34m5 9h60M61 118h53m-37 17h74M204 134h80m-59 8h79m-18-18h57"/></g>
 <g transform="translate(${boat?226+(t-2)*1.55:161},87)"><path fill="#855334" d="M-4 2L47-1 39 8H4Z"/><path d="M-2 5v-11h8v7" fill="#374137"/><path d="M-21 11h62m-87 4h36" fill="none"/></g>
 <path fill="#263f32" d="M0 85V62Q6 49 20 59 38 41 52 61 70 59 76 72 104 48 118 61 146 21 169 61 192 39 202 73 219 65 219 88L224 96 112 95 78 84Z"/>
 <path fill="#2e4939" d="M315 95q-1-24 13-21 8-36 24-19 11-36 28-19v60Z"/>
 <g transform="translate(${x},127)"><path d="M-23 0Q-19-14-5-8Q6-15 17-3L21 1Q3 8-23 0" fill="#20241f"/>
 ${bird?'<path d="M16 0C27-5 10-17 18-26Q24-33 27-25" stroke="#20241f" fill="none" stroke-width="5"/><path fill="#d54627" d="M25-25l8 5-4-7Z"/>':'<path d="M16 0q13-9 12 4" fill="none" stroke-width="5"/>'}
 <path d="M-36 4h76m-85 5h27m39 0h13" fill="none" stroke-width="1.2"/></g>
 </svg>`
}
function tideReadout(){
 const {bird,boat,sun}=tideAt(s.second)
 return shoreline()+'<div class="sightings">'+[[bird,'抬头','潜水'],[boat,'船头露出','船在树后'],[sun,'云散','云遮日']].map(([yes,a,b])=>'<span class="'+(yes?'lit':'')+'">'+(yes?'● '+a:'○ '+b)+'</span>').join('')+'</div>'
}
function wetland(){
 sheet('三垟湿地　 /　 作文书页边','等船的工夫',
  '<div class="muted">我想拍到云散后，天鹅抬头、船穿过树缝的那一秒。拖动下方的时间尺，可以把这段傍晚倒回去。</div>'+
  '<div id="still">'+tideReadout()+'</div>'+
  `<div class="scrub"><button data-do="secprev" aria-label="后退一秒">−</button><input id="seconds" aria-label="回放秒数" type="range" min="0" max="24" step="1" value="${s.second}"><button data-do="secnext" aria-label="前进一秒">＋</button><output id="now" for="seconds">${clockFace()}</output></div>`+
  '<div class="rhythms">天鹅从第 1 秒起，每 4 秒抬一次头。<br>船从第 2 秒起，每 3 秒经过一道树缝。<br>第 12 秒，云散了。</div>'+
  row(btn('boatplay','再听马达'),btn('timeit','定住这一秒',true))+
  puzzleHelp(1,'先在书上写下第 12 秒之后天鹅抬头的时刻，再看看船在哪一秒露头。'))
}
function clockFace(){return '00:'+String(s.second).padStart(2,'0')}
function seek(t){
 s.second=Math.min(24,Math.max(0,t))
 $('seconds').value=s.second;$('now').textContent=clockFace()
 $('still').innerHTML=tideReadout();no('');save()
}
document.addEventListener('input',e=>{if(e.target.id==='seconds')seek(Number(e.target.value))})

// A ticket punch is reversible until the conductor takes it.
const ticketShape=['01110','11011','11111','00100','01110']
function runs(bits){return bits.split(/0+/).filter(Boolean).map(part=>part.length).join(' ')||'0'}
function lineBits(bits,index,vertical){
 return Array.from({length:5},(_,k)=>bits[vertical?k*5+index:index*5+k]===1?'1':'0').join('')
}
const shapeBits=ticketShape.join('').split('').map(Number)
const margins=[false,true].map(v=>ticketShape.map((_,r)=>runs(lineBits(shapeBits,r,v))))
function punch(focus){
 let grid='<div class="punchboard"><span class="pin">✣</span>'
 function clue(i,v){
  const target=margins[Number(v)][i],right=target===runs(lineBits(s.holes,i,v))
  return `<span class="guide${right?' match':''}" aria-label="第${i+1}${v?'列':'行'}，${target}${right?'，满足':''}">${v?target.replace(' ','<br>'):target}</span>`
 }
 for(let i=0;i<5;i++)grid+=clue(i,true)
 for(let r=0;r<5;r++){
  grid+=clue(r,false)
  for(let c=0;c<5;c++){
   const i=5*r+c,h=s.holes[i]
   grid+=`<button class="hole h${h}" data-do="hole-${i}" aria-label="第${r+1}行第${c+1}列，${['空白','已打孔','已排除'][h]}">${h===2?'×':''}</button>`
  }
 }
 sheet('梦游列车　 /　 旅客联','雨泡过的车票',
  '<div class="muted">边上的数表示这一行或列连续的孔数。两组孔之间至少空一格。点一下打孔，再点标 ×，第三下清空。</div>'+
  grid+'</div><div class="meter">符合的数字会亮起。空白和 × 都不算孔。</div>'+
  row(btn('redo-2','换一张票'),btn('validate','交给检票员',true))+
  puzzleHelp(2,'第三行要打满五个孔。第二行的「2 2」之间只能空一格，再从上往下看每列。'))
}
function validTicket(){
 return margins.every((list,v)=>list.every((tag,i)=>tag===runs(lineBits(s.holes,i,v))))
}

// Each slip is opaque at two cells. Light only passes through all three.
const opaque=[[0,7],[2,8],[3,4]],litWindows=[1,5,6]
function shadows(j){
 return opaque[j].map(idx=>{
  for(let i=0;i<s.turns[j];i++)idx=(idx%3)*3+2-Math.floor(idx/3)
  return idx
 })
}
function projection(){
 const black=new Set(opaque.flatMap((_,j)=>shadows(j)))
 return Array.from({length:9},(_,j)=>j).filter(j=>!black.has(j))
}
function pane(lights,slip=false){
 const html=Array.from({length:9},(_,i)=>'<i class="'+(lights.includes(i)?'glow':'')+'"></i>').join('')
 return `<span class="pane${slip?' slip':''}">${html}</span>`
}
function expose(focus){
 const result=projection()
 const handles=['教室','湿地','站台'].map((name,j)=>`<button data-do="spin-${j}" aria-label="旋转${name}底片，遮住第${shadows(j).map(i=>i+1).join('、')}格">${pane(shadows(j),true)}<span>${name}　↻</span></button>`).join('')
 sheet('清华南区　 /　 二号床','灯还亮着',
  '<div class="muted">每张底片的边角有两个黑格。把三张叠在窗前，黑格会挡住光。点下方的底片旋转它，让右边的亮窗和左边一样。</div>'+
  `<div class="buildings"><div>${pane(litWindows)}对面红楼</div><b>＝</b><div>${pane(result)}底片透光</div></div>`+
  '<div class="negatives">'+handles+'</div>'+
  '<div class="meter" aria-live="polite">从左到右、从上到下编号 1 到 9<br>红楼亮着 2、6、7　 /　目前亮着 '+result.map(n=>n+1).join('、')+'</div>'+
  row(btn('redo-3','复位'),btn('develop','对着灯看',true))+
  puzzleHelp(3,'三张底片共有六个黑格。要只剩三扇亮窗，黑格不能重叠。先让湿地那张挡住右上和右下角。'),focus)
}
function postscript(){
 const fromEnding=outro?.next===returnToRoom
 sheet('四份补拍　 /　 相纸背面','给明年的我',
  '<div class="contact">'+[0,1,2,5].map((n,j)=>`<figure><img alt="${places[n]}" src="${pictures[n]}.webp"><figcaption>0${j+1}　${['下课前','云散后','梦醒前','人齐了'][j]}</figcaption></figure>`).join('')+'</div>'+
  p('合照洗了八张。分到最后，信封里多出来一张。')+
  p('有人在背后写了一行小字，「这张给明年的教练。到时候，换你跑过来。」')+
  (fromEnding?row(exitButton(),btn('close','再看合照')):row(btn('album','收好相纸',true))))
 if(fromEnding)startOutro(12,returnToRoom)
}
function puzzleAction(key,n,action){
 switch(key){
  case 'album':album();break
  case 'margin':if(extraCount()===4&&s.progress===5)postscript();break
  case 'study':openStudy(n);break
  case 'redo':{
   const field=['pen','second','holes','turns'][n]
   s[field]=freshPuzzles()[field]
   ;[geometry,wetland,punch,expose][n]();break
  }
  case 'point':lineTo(n);break
  case 'rub':if(s.pen.length>1)s.pen.pop();geometry('rub');break
  case 'secprev':seek(s.second-1);break
  case 'secnext':seek(s.second+1);break
  case 'boatplay':effect('wake');break
  case 'timeit':{
   const {bird,boat,sun}=tideAt(s.second)
   if(bird&&boat&&sun)solveStudy(1)
   else no(!sun?'太阳还在云里。试试后半段。':!bird?'天鹅还没抬头。':'船又绕到树后面去了。')
   break
  }
  case 'hole':s.holes[n]=(s.holes[n]+1)%3;punch(action);break
  case 'validate':if(validTicket())solveStudy(2);else no('检票员摇摇头，指了指票边还没亮起来的数字。');break
  case 'spin':s.turns[n]=(s.turns[n]+1)%4;expose(action);break
  case 'develop':
   if(projection().join(',')===litWindows.join(','))solveStudy(3)
   else no(projection().length>3?'黑格有重叠，漏进来的光太多了。':'灯的数量对了。再看看它们各在哪一层？')
   break
  default:return false
 }
 return true
}
