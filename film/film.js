'use strict'
const $ = id => document.getElementById(id)
const gameKey = 'feite.fourth-exposure.1'
const pictures = ['school','water','station','dorm','court','group']
const places = ['温州中学','三垟湿地','雨中的小站','清华南区','球场边','第四张底片']
const dates = ['高三教室 · 春','晚自习前 · 走廊','梦里 · 到站','206 寝室 · 二号床','十一月 · 北京','给明年的我']
const firstLines = [
 '高三那年，我就坐在倒计时牌底下。放学铃响过，风把桌上的书吹开了。',
 '作文素材摊在栏杆上。我往水面看，学校里那位老熟人，今天来了吗？',
 '八月，住进清华南区。夜里，一列烧煤的火车从二号床开了出去。下车的时候，雨还没停。',
 '火车开远了。床帘外面还在响，咚，咚。手机里有一段没听完的录音。',
 '「来，看镜头！三，二……」我坐得太远，摆摆手，让他们先拍。',
 '「好了。数吧！」　镜头里，有个人笑得眼镜都起雾了。'
]
const spots = [
 [['calendar','后墙的倒计时牌',95.7,21,8,21],['book','作文素材',14,76,24,19],['case','笔袋',81,76,21,17],['math','几何草稿',49,86,35,25],['wind','窗帘',9,26,17,45],['board','黑板',80,33,24,18]],
 [['swan','黑天鹅',34,71,13,15],['boat','树后的船',90,58,13,14],['light','落日',20.5,32,14,19],['reader','摊开的书',17,84,19,13],['island','树影',62,56,20,19]],
 [['hat','雨帽与车票',19,77,25,23],['signal','站台信号灯',46.8,48.5,10,19],['engine','蒸汽火车',81,42,24,38],['lamp','雨棚下的灯',45,14,16,18],['window','亮着灯的车窗',58,50,10,13]],
 [['ear','日记和耳机',16,87,24,19],['memo','手机录音',75,87,15,22],['prints','三张相片',52,88,24,16],['brick','对面的红楼',32,39,24,27],['curtain','床帘',91,30,13,40]],
 [['hand','伸出来的手',32,73,18,20],['space','留出的空位',51,60,17,33],['ball','篮球',7,88,14,20],['glasses','起雾的眼镜',92,51,14,19]],
 [['arrived','合照',53,45,28,44],['ride','滑板车',66,87,20,19]]
]
const paths = {
 camera:'M2 7h5l2-3h6l2 3h5v13H2ZM17 13a5 5 0 1 1-10 0 5 5 0 1 1 10 0M19 9h.1',
 home:'M20 12H4m7-7-7 7 7 7',hint:'M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9ZM10 21h4',
 loud:'M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4',mute:'M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m-5 0 5-5',
 eye:'M2 12Q12-3 22 12Q12 27 2 12ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 hide:'M2 8q10 13 20 0M6 12l-3 4m9-2v5m6-7 3 4',
 note:'M5 3h15v18H5zM3 7h4m-4 5h4m-4 5h4M10 8h7m-7 4h5',
 next:'M3 12h17m-7-7 7 7-7 7'
}
function icon(name) {return `<svg aria-hidden="true" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="${paths[name]}"/></svg>`}
const btn=(id,label,primary=false)=>`<button data-do="${id}" class="btn${primary?' primary':''}">${label}</button>`
const row=(...items)=>`<div class="row">${items.join('')}</div>`
const art=i=>`<img class="art" src="${pictures[i]}.webp" alt="${places[i]}">`
const tips=txt=>`<details class="details"><summary>需要一点提示</summary><p class="muted">${txt}</p></details>`
const p=txt=>'<p>'+txt+'</p>'
const stamp=txt=>'<span class="stamp">'+txt+'</span>'
function fresh(){
 return {...freshPuzzles(),started:false,sound:true,marks:true,scene:0,progress:0,calendar:false,book:false,turn:0,digits:[0,0,0],camera:false,
  swan:false,boat:false,bands:[3,1,4],clear:false,ticket:false,tracks:[0,2,3,1,3,0,2,3,2],green:false,
  echo:false,diary:false,prints:false,clips:[2,0,3,1],cut:false,wait:false,near:false,math:false,bit:false,colors:[0,0,0,0]}
}
function recover(){
 try{
  const d=JSON.parse(localStorage.getItem(gameKey))
  if(d&&Number.isInteger(d.progress)&&d.progress>=0&&d.progress<=5&&Number.isInteger(d.scene)&&d.scene>=0&&d.scene<=d.progress)return Object.assign(fresh(),d)
 }catch{}
 return fresh()
}
let s=recover(), pick=-1, visible=false, busy=false
function save(){try{localStorage.setItem(gameKey,JSON.stringify(s))}catch{}}
const music=new Audio('road.mp3'), endMusic=new Audio('dawn.mp3')
const trainMusic=new Audio('negative.mp3')
trainMusic.loop=music.loop=true
trainMusic.preload='none'
const fades=new Map()
function fadeMusic(track,target){
 if(typeof requestAnimationFrame==='undefined'){track.volume=target;if(target)startAudio(track);else track.pause();return}
 cancelAnimationFrame(fades.get(track))
 if(!target&&track.paused)return
 if(track.paused){track.volume=0;startAudio(track)}
 const start=performance.now(),from=track.volume
 function advance(t){
  const u=Math.max(0,Math.min(1,(t-start)/(target?850:620)))
  track.volume=Math.max(0,Math.min(1,from+(target-from)*(.5-.5*Math.cos(Math.PI*u))))
  if(u<1)fades.set(track,requestAnimationFrame(advance))
  else if(!target)track.pause()
 }
 fades.set(track,requestAnimationFrame(advance))
}
const fx={}
for(const id of ['breeze','wake','whistle','echo','click','intro','count','join','ready']){fx[id]=new Audio(id+'.mp3');fx[id].preload='none'}
function startAudio(a){a.play().catch(()=>{})}
function hush(){Object.values(fx).forEach(a=>a.pause())}
function effect(id){
 if(!s.sound||document.hidden)return
 hush()
 const a=fx[id]
 a.volume={click:.64,whistle:.23,echo:.65,breeze:.25,wake:.33,intro:.55,count:.48,join:.53,ready:.49}[id]
 a.currentTime=0;startAudio(a)
}
function mix(){
 const play=visible&&s.sound&&!document.hidden
 if(play){
  gameObjects.prime()
  fadeMusic(music,[.31,.28,0,.18,.15,0][s.scene])
  fadeMusic(trainMusic,s.scene===2 ? .24:0)
  fadeMusic(endMusic,s.scene===5&&!endMusic.ended ? .42:0)
 }else{
  for(const a of [music,trainMusic,endMusic]){
   if(typeof cancelAnimationFrame!=='undefined')cancelAnimationFrame(fades.get(a))
   a.pause()
  }
  gameObjects.stop();hush()
 }
 document.querySelectorAll('.audio').forEach(b=>{
  b.innerHTML=icon(s.sound?'loud':'mute')+'<span>'+(s.sound?'声音开':'声音关')+'</span>'
  b.setAttribute('aria-label',s.sound?'静音':'开启声音');b.setAttribute('aria-pressed',String(s.sound))
 })
}
document.addEventListener('visibilitychange',()=>{
 mix()
 if(!outro)return
 if(document.hidden)clearTimeout(outro.timer)
 else tickOutro()
})
window.addEventListener('pagehide',()=>{stopOutro();music.pause();trainMusic.pause();endMusic.pause();hush()})
document.addEventListener('cancel',stopOutro,true)
function sheet(tag,title,html,focus){
 stopOutro()
 const d=$('paper'),top=d.open?d.scrollTop:0
 const sketch=/三垟|取景器/.test(tag)?'swan':/梦游|检票|信号灯|车厢/.test(tag)?'train':/录音|北京|清华/.test(tag)?'dorm':/日记/.test(tag)?'ball':/笔袋/.test(tag)?'key':/几何|作文|倒计时|后墙|页边题/.test(tag)?'paper':'camera'
 $('sheet').dataset.sketch=sketch
 $('sheet').innerHTML=`<button class="close" data-do="close" aria-label="收起">×</button><div class="imprint">${gameObjects.sketch(sketch)}<div><div class="kicker">${tag}</div><h2 id="title">${title}</h2></div></div>${html}<div id="feedback" role="status"></div>`
 if(!d.open)d.showModal()
 d.scrollTop=focus?top:0
 if(focus)$('sheet').querySelector('[data-do="'+focus+'"]')?.focus({preventScroll:true})
}
function close(){stopOutro();if($('paper').open)$('paper').close()}
function no(txt){$('feedback').textContent=txt}
function say(txt){$('caption').textContent=txt}
function cover(){
 close();visible=false;$('cover').hidden=false;$('play').hidden=true
 $('begin').innerHTML=icon('camera')+(s.started?(s.progress===5?'重温底片':'继续游戏'):'开始游戏')
 $('again').hidden=!s.started
 $('album').hidden=!s.started
 $('album').innerHTML=icon('note')+'补拍册　'+extraCount()+'/4'
 if(location.protocol==='file:')document.querySelector('.escape').hidden=true
 mix()
}
function styleTools(){
 const ready=[s.camera,s.clear,s.green,s.cut,s.near,true][s.scene]&&!pending(s.scene),back=s.scene<Math.min(s.progress,4)
 $('shutter').className=ready||back?'active':''
 $('shutter').innerHTML=icon(back||s.scene===3?'next':'camera')+(back?'回到现在':['快门','快门','快门','下楼',s.near?'数吧':'快门','尾声'][s.scene])
 $('notes').innerHTML=icon('note')+'<span>手记</span>'
 $('notes').setAttribute('aria-label','手记与线索')
 $('eye').innerHTML=icon(s.marks?'eye':'hide');$('eye').setAttribute('aria-pressed',String(s.marks))
 $('props').className=s.marks?'':'quiet'
}
function draw(){
 const i=s.scene
 $('location').textContent=places[i];$('date').textContent=dates[i]
 const img=$('scene')
 if(img.getAttribute('src')!==pictures[i]+'.webp'){
  img.src=pictures[i]+'.webp';img.alt=places[i]+'，'+dates[i];img.classList.remove('fade');void img.offsetWidth;img.classList.add('fade')
 }
 $('props').innerHTML=(i===0?'<span class="number">37</span><span class="chalk">x₀　→　x₁　→　?</span>':'')+
 (i===2&&s.green?'<span style="position:absolute;left:46.78%;top:48.45%;width:1.1%;aspect-ratio:1;border-radius:50%;background:#92ea71;box-shadow:0 0 10px 3px #96e873ad;transform:translate(-50%,-50%)"></span>':'')+spots[i].map(([id,label,x,y,w,h])=>`<button class="spot${x>88?' edge':''}" data-do="${id}" aria-label="${label}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></button>`).join('')
 $('reel').innerHTML=[0,1,2,3].map(j=>{
  const done=j===3?s.progress===5:s.progress>j,here=j===Math.min(3,i)
  return `<button ${!done&&j>s.progress?'disabled':''} data-do="frame-${j}" aria-label="底片 ${j+1}，${done?'回看':here?'当前':'待曝光'}" class="${here?'selected':''}" ${done?'style="background-image:url('+pictures[j===3?5:j]+'.webp)"':''}>${done?'':'0'+(j+1)}</button>`
 }).join('')
 styleTools();mix();save()
}
function go(i,line){
 close();hush();pick=-1
 s.scene=i;s.progress=Math.max(s.progress,i);draw();say(line||firstLines[i])
 if(i===2)effect('whistle')
 if(i===3)effect('echo')
 if(i===4)effect('count')
 if(i<5){const pre=new Image();pre.src=pictures[i+1]+'.webp'}
}
function start(){
 visible=true;$('cover').hidden=true;$('play').hidden=false
 const first=!s.started;s.started=true
 go(s.scene)
 if(first){
  sheet('北京　 /　 12 月 31 日　 23:59','给明年的我',
   p('旧相机里还剩四格。旁边有一条录音，刚好一分钟。')+wave('00:00　/　01:00')+
   p('除了风声，只有人远远地喊了一句。')+p('「哎！先别数！」')+
   row(btn('open','把取景框凑到眼前',true)))
  effect('intro')
 }
}
function wave(label){
 const bars=Array.from({length:90},(_,k)=>{
  const a=(2+Math.abs(Math.sin(k*7.55)*6)+[10,18,52,70].reduce((t,n)=>t+(n===70?16:25)*Math.exp(-Math.abs(k-n)*.45),0))
  return 'M'+(k*4+1)+' '+(32-a)+'v'+(2*a)
 }).join('')
 return `<div class="soundwave"><svg viewBox="0 0 360 65"><path stroke="currentColor" stroke-width="2" d="${bars}"/><path id="cursor" stroke="#f4edc8" stroke-width="2" d="M0 0v64"/></svg>${label}</div>`
}
function hint(){
 if(pending(s.scene)&&canDevelop(s.scene))return puzzleHint(s.scene)
 const choices=[
  [!s.book?'先把桌上那本红色的《作文素材》翻开。':!s.calendar?'到黑板右边找一张能盖在方格上的纸。':!s.camera?'再翻开红书，转动纸片，让两个角标对齐。读出三个数，去试笔袋上的锁。':'按快门，带着第一张底片去走廊。','纸片的红三角要和右上角的黄三角重合。纵向从上往下读，密码是 3、7、2。'],
  [!s.swan?'找到水面那只黑天鹅。':!s.boat?'沿着树丛右边，看马达声是从哪儿来的。':!s.clear?'点夕阳调整取景器。对齐远山和岸线，注意有两枚拨轮会带动隔壁。':'水面平了，按快门。','把镜片复位后，从左到右分别拨动 2、2、4 次。再检查岸线。'],
  [!s.ticket?'看看长椅上的帽子，雨水打湿了下面的东西。':!s.green?'点远处的小红灯，把九块铁轨接成一条路。':'灯亮了。拍下雨里的站台。','从左上角进，先下到最底，再沿中列上去，最后从右列下来向右出站。'],
  [!s.diary?'日记旁的耳机还能用。看看里面写了什么。':!s.echo?'对面红楼的窗玻璃在震。听听第二声从哪里来。':!s.prints?'翻一翻被子上的相片，背面留着一行话。':!s.cut?'打开手机，按事情发生的顺序换好四段录音。':'循着拍球声下楼。','先有脚边的球声，再有楼的回声。拍照的人数到二时，才有人打断。'],
  [!s.wait?'先别急着按快门。看看他们伸过来的手。':!s.near?'往人群中间的空位去。':'人齐了。现在可以数了。','点手，再点空位，最后按「数吧」。'],
  ['点「尾声」听完那条录音。','点底片可以回到以前的场景。']
 ][s.scene]
 sheet('线索　 /　 0'+Math.min(4,s.scene+1),'下一步',p(choices[0])+tips(choices[1])+row(btn('close','回到画面',true)))
}
function notes(){
 const pages=[
  ['01　温中教室',s.camera?(s.extra[0]?'绕在纸上的快门线松开了。':'快门线缠在几何草稿上。'):s.calendar?'把打孔的日历纸叠在书页上。':'一天撕一张，撕到什么时候？'],
  ['02　三垟湿地',s.clear?(s.extra[1]?'先听见马达。过了好一会儿，船才出来。':'作文书页边记下了渔船出现的时刻。'):'黑天鹅，渔船，还有一层错开的倒影。'],
  ['03　梦里的站台',s.green?'始发站，二〇六寝室二号床。':s.ticket?'补好车票的检票孔，再去看信号灯。':'雨帽底下，压着一张车票。'],
  ['04　清华南区',s.cut?'教练，给你留着位置呢！':s.prints?'把相片对着红楼的窗户看。':'球落一次，听见两声。']
 ]
 const n=Number(s.math)+Number(s.bit)
 sheet('忘醒键　 /　 随身手记','底片背面',
  pages.slice(0,s.progress+1).map(([a,b])=>'<p><b>'+a+'</b><br>'+b+'</p>').join('')+
  row(btn('album','补拍册　'+extraCount()+' / 4',true))+
  '<div class="details muted">页边小题　'+n+' / 2　 ·　 不影响结局</div><div class="note-grid">'+
  (s.math?btn('board','✓　回访'):btn('frame-0','教室 · 黑板'))+
  (s.bit?btn('lamp','✓　信号'):s.progress>=2?btn('frame-2','站台 · 吊灯'):'<span class="muted">还有一页没到</span>')+'</div>'+
  row(btn('cover','封面'),btn('new','重新开始'),btn('hint','当前提示',true)))
}
function calendar(){
 sheet('温州中学　 /　 教室后墙','撕一张，少一天',
  '<div class="cut"><strong>距离高考还有</strong><div class="big">37</div>天</div>'+
  p(s.calendar?'昨天那张已经夹在作文书里了。':'我就坐在这块牌子底下。昨天撕下来的那张还吊在背面，纸上剪了三个小方孔。')+
  row(s.calendar?btn('book','翻开作文书',true):btn('take','取下打孔的旧纸',true)))
}
const codePage='8341695724201829'
function book(focus){
 s.book=true
 // Turn the stencil around the centre of the square, keeping its cut corner in view.
 const spin=i=>(i%4)*4+3-Math.floor(i/4)
 let holes=[1,7,10],mark=3
 for(let k=0;k<(s.turn+2)%4;k++){holes=holes.map(spin);mark=spin(mark)}
 const overlay=s.calendar
 let grid='<div class="grid" aria-label="封底方格">'
 for(let i=0;i<16;i++)grid+=`<b ${overlay&&!holes.includes(i)?'aria-hidden="true"':''} class="${overlay?(holes.includes(i)?'hole':'mask'):''} ${i===3?'mark':''}">${codePage[i]}</b>`
 grid+=overlay?`<i style="left:${(mark%4)*25}%;top:${Math.floor(mark/4)*25}%;width:25%;text-align:center" aria-label="红角">▲</i>`:''
 sheet('01　 /　 作文素材','封底的方格',p(overlay?'我把旧纸盖上去。旁边是自己的字迹，「红角叠黄角，从上往下读。」':'文章一句也背不出来。只记得，后墙撕下的纸，和这块方格恰好一样大。')+
  grid+'</div>'+row(overlay?btn('turn','转动纸片 ↻'):btn('calendar','去看后墙'),btn('case','查看笔袋',true))+
  (overlay?tips('右上是黄角。红三角和它重叠时，只读透出来的三个数字。'):''),focus)
}
function pencil(focus){
 if(s.camera&&pending(0))return sheet('01　 /　 笔袋','缠住的快门线',p('拉链开了。快门线一头卡在笔袋里，另一头居然钻进了草稿纸。我轻轻拽了一下。纸上的铅笔线，跟着动了。')+row(btn('math','摊开几何草稿',true)))
 if(s.camera)return sheet('01　 /　 温州中学','快门线',p('我把线接到相机上。取景框里，白窗帘正好鼓起来。')+row(btn('snap','拍下教室',true)))
 sheet('01　 /　 笔袋','拉链上的小锁',
  p('毕业以后才知道，这把锁用一根发卡就能捅开。可惜我今天只有一支笔。')+
  '<div class="dial">'+s.digits.map((n,i)=>`<button aria-label="第${i+1}位，${n}，点击加一" data-do="digit-${i}">${n}</button>`).join('')+'</div>'+
  '<div class="muted" style="text-align:center">点数字拨动锁轮</div>'+row(btn('book','翻开作文书'),btn('unlock','拉开拉链',true)),focus)
}

function viewfinder(focus){
 if(!s.swan||!s.boat)return say(!s.swan?'取景框上画着一只弯脖子的鸟。去哪儿找它呢？':'还缺点什么。远处传来断断续续的马达声。')
 if(s.clear&&pending(1))return wetland()
 if(s.clear)return say('远山和水岸都对上了。再等一会儿，按下快门。')
 let strips='<div class="split">'
 for(let i=0;i<5;i++){
  const offset=(s.bands[i-1]||0)*11.25
  const style='style="background-position:'+i*25+'% '+offset+'cqw"'
  strips+=i===0||i===4?'<div '+style+'></div>':`<button data-do="band-${i-1}" aria-label="下移第${i}块镜片" ${style}></button>`
 }
 sheet('02　 /　 取景器','水面上的接缝',
  '<div class="muted">点中间三块镜片，让山脊和水岸连成一幅画。前两块会带着右边一块一起动。</div>'+
  strips+'</div>'+row(btn('align','复位'),btn('check','合焦',true))+tips('先接好左边，再接中间，最后是右边。每块走五格会回到原位。'),focus)
}
function trackPath(){
 // N E S W = 0 1 2 3. A bend turns clockwise from north to east.
 const seen=[],ends=['L','L','L','I','I','I','L','L','L']
 let index=0,entry=3
 while(index>=0&&index<=8&&!seen.includes(index)){
  const r=s.tracks[index],out=(r+(ends[index]==='I'?2:1))%4
  if(entry!==r&&entry!==out)break
  seen.push(index)
  const dir=entry===r?out:r
  if(dir===1&&index===8)return {seen,done:seen.length===9}
  if((dir===3&&index%3===0)||(dir===1&&index%3===2))break
  index+=[-3,1,3,-1][dir];entry=(dir+2)%4
 }
 return {seen,done:false}
}
function ticket(){
 s.ticket=true
 sheet('03　 /　 梦游列车','帽檐下的车票',
 '<div class="cut"><strong>206 寝室　→　雨中小站</strong><p class="muted">二号床　　单程　　限梦中当日</p><span class="stamp">途经九段　不得折返</span></div>'+
 p('帽子借给你挡雨了。鞋里进了水，二十个脚趾一起愉快地蠕动。')+
 row(pending(2)?btn('engine','借车头的检票钳',true):btn('signal','去信号灯下',true)))
}
function rails(focus){
 if(!s.ticket)return say('信号灯下卡着个检票口。长椅上好像有张纸。')
 if(pending(2))return punch()
 if(s.green)return say('雨里的一点红变成了绿。可以拍照了。')
 const path=trackPath()
 let board='<div class="rails">'
 for(let i=0;i<9;i++){
  const r=s.tracks[i],straight=i>=3&&i<=5
  const d=straight?'M40 0 V80':'M40 0 A40 40 0 0 0 80 40'
  board+=`<button class="${path.seen.includes(i)?'on':''}" data-do="rail-${i}" aria-label="第${i+1}段，${straight?['竖','横'][r%2]:['右上','右下','左下','左上'][r]}，旋转"><svg viewBox="0 0 80 80"><g transform="rotate(${r*90} 40 40)" fill="none" stroke="currentColor"><path d="${d}" stroke-width="29" stroke-dasharray="4 7" opacity=".64"/><path d="${d}" stroke-width="17"/><path d="${d}" stroke="#292b22" stroke-width="10"/></g></svg></button>`
 }
 sheet('03　 /　 信号灯','九段铁轨',
  '<div class="muted">点铁轨使它旋转。从左上进、右下出，亮起全部九段。</div>'+board+'</div><div class="rail-done">已通　'+path.seen.length+' / 9</div>'+
  row(btn('rerail','复位'),btn('depart','扳动道岔',true))+tips('三段直轨都是竖向的。第一段弯轨把列车往下送。'),focus)
}
function memo(focus){
 if(pending(3)&&canDevelop(3))return expose()
 if(s.cut)return sheet('04　 /　 给明年的我','「哎！先别数！」',p('耳机里，有人在喊我。那天我崴了右脚，每次下楼都得坐在台阶上，一级一级往下蹭。')+row(btn('snap','去球场',true)))
 const text=['脚边　·　重重的一声咚','楼那头　·　轻轻的一声咚','有人喊　·　「来，三，二……」','另一个人　·　「哎！先别数！」']
 if(!focus)effect('echo')
 if(!(s.diary&&s.echo&&s.prints)){
  return sheet('04　 /　 给明年的我','一条旧录音',wave('00:43　/　01:00')+p('录音断成了四截。倒回去听了一遍，我还以为是火车。')+
  '<div class="muted">'+[[s.diary,'耳机'],[s.echo,'对面的楼'],[s.prints,'照片背面']].map(([done,title])=>(done?'✓ ':'○　')+title).join('　　')+'</div>'+row(btn('close','去找剩下的线索',true)))
 }
 sheet('04　 /　 给明年的我','接回最后十七秒',
  '<div class="muted">先点一段，再点另一段，交换它们的位置。依次从上往下播放。</div><div class="strips">'+
  s.clips.map((clip,j)=>`<button data-do="clip-${j}" aria-pressed="${pick===j}" class="${pick===j?'chosen':''}"><span>0${j+1}</span>${text[clip]}</button>`).join('')+'</div>'+
  row(btn('echo','再听球声'),btn('listen','接好录音',true))+
  tips('只拍了一下球。大声在先，小声在后。等球停了，才有人提议合照。'),focus)
}

function maths(){
 if(s.math)return sheet('页边题　 /　 01', '又回到了原地',stamp('一维回访')+
  p('在同一个可微函数上，回到同一点时，读到的导数必须一致。即使两次去的方向不一样。')+
  p('研究一阶方法的下界时，我得问一句：这些散落的回答，真能同时出自同一个函数吗？')+row(btn('close','合上笔记',true)))
 sheet('页边题　 /　 可选','黑板上多了一行字',
  p('沿一条起伏的小路，我走了个来回。相同的位置，坡度应该一样。有一条记录和同一处的另两次记录对不上。')+
  '<div class="cut"><svg viewBox="0 0 320 65" aria-label="从位置0到2，回到0，经过负1，再回到0"><path d="M24 39H296M102 34v10m58-10v10m58-10v10m58-10v10M160 34q58-56 116 0M276 45q-58 34-116 0M160 34q-29-32-58 0" fill="none" stroke="#884c33" stroke-width="1.8"/><g font-size="14" text-anchor="middle"><text x="102" y="60">−1</text><text x="160" y="60">0</text><text x="276" y="60">2</text></g></svg></div>'+
  '<div class="muted">点出记错的那一行。左边是位置，右边是坡度。</div><div class="note-grid">'+
  ['0　 /　−1','2　 /　+3','0　 /　+1','−1　 /　−3','0　 /　−1'].map((label,i)=>btn('slope-'+i,label)).join('')+'</div>')
}
function bit(focus){
 if(s.bit)return sheet('页边题　 /　 02','两种灯就够了',stamp('决策与信息')+
 p('四种天气，两种选择。只告诉我走哪边，就足够选到每种天气里更快的路。')+
 p('要认清四种天气得用两个二进制位。要做对这里的决定，最少只要一位。')+row(btn('close','合上笔记',true)))
 const costs=[['晴',2,5],['小雨',7,3],['雾',6,4],['大风',3,8]]
 sheet('页边题　 /　 可选','站长只准点一盏灯',p('乘客看不到天气，只能看灯选左路或右路。同一种灯得走同一边。怎样分配两种灯，才能始终选到耗时短的路？')+
  '<div class="muted">点每行切换信号。中间两列是左、右路程的分钟数。</div><div class="strips">'+costs.map(([d,l,r],i)=>`<button data-do="color-${i}"><b style="width:25%">${d}</b>左 ${l}　　 右 ${r}<span style="margin-left:auto">${s.colors[i]?'●':'○'}</span></button>`).join('')+'</div>'+row(btn('test','试灯',true))+
  tips('更快的路在同一边，就可以使用同一盏灯。'),focus)
}
function frame(i){
 if(i===3&&s.progress===5)return sheet('04　 /　 底片','最后一格',row(btn('go-3','寝室'),btn('go-4','球场'),btn('go-5','合照',true)))
 if(i>s.progress)return
 if(i===s.scene&&s.scene===s.progress)return hint()
 if(i===3&&s.progress>=4)return sheet('04　 /　 曝光前','回到哪一刻？',row(btn('go-3','寝室'),btn('go-4','球场',true)))
 go(i,i<s.progress?'翻回了这一格底片。可以继续找小题，或按「回到现在」。':undefined)
}
function done(i){
 const title=['一天少一张','一条船的工夫','始发站',''][i]
 const line=['那天想拍倒计时牌，洗出来才发现，最亮的地方是窗帘。','奇怪。我那么着急想毕业，居然有空等一条船。','窗外又响了一声。车票背面，写着「今天我要逃出今天。」'][i]
 sheet('底片　 /　 0'+(i+1),title,art(i)+p(line)+row(btn('go-'+(i+1),['去走廊','合上书，入梦','拉开床帘'][i],true)))
}
function snap(){
 if(s.scene<Math.min(s.progress,4))return go(s.progress)
 if(s.scene===5)return ending()
 if(s.scene===4&&s.progress===5)return go(5)
 if(s.scene===4&&!s.near)return say(s.wait?'他们留了一个空位。再往前一点儿。':'「哎！先别数！」有人朝我伸出手。')
 if(pending(s.scene)&&canDevelop(s.scene))return openStudy(s.scene)
 if(s.scene===3)return s.cut?go(4):memo()
 if(![s.camera,s.clear,s.green,true,s.near][s.scene])return hint()
 const i=s.scene
 close()
 if(i===4){
  busy=true;effect('ready')
  const label=document.createElement('span');label.id='endhead';$('props').append(label)
  label.textContent='好了。数吧！'
  ;['三','二','一'].forEach((num,k)=>setTimeout(()=>label.textContent=num,1680+k*630))
  setTimeout(()=>{
   busy=false;endMusic.currentTime=0;go(5);burn()
   // Only a newly taken photo starts the sequence. Replaying a save stays interactive.
   startOutro(4,ending)
  },3570)
 }else{burn();done(i)}
}
function burn(){
 effect('click');$('flash').classList.remove('burn');void $('flash').offsetWidth;$('flash').classList.add('burn')
}
let outro=null
function stopOutro(){
 if(outro)clearTimeout(outro.timer)
 outro=null
}
function startOutro(seconds,next){
 stopOutro()
 outro={seconds,next}
 tickOutro()
}
function tickOutro(){
 const step=outro
 if(!step||document.hidden)return
 if(step.seconds===0){
  stopOutro()
  step.next()
  return
 }
 if(step.next===returnToRoom)$('returnTime').textContent=step.seconds+' 秒'
 step.timer=setTimeout(()=>{
  if(outro!==step||document.hidden)return
  step.seconds--
  tickOutro()
 },1000)
}
function exitButton(){
 const label=location.protocol==='file:'?'回到封面':'回到忘醒键'
 return btn('exit','<span><span id="returnTime"></span>后自动'+label+'</span>',true)
}
function returnToRoom(){
 stopOutro();save()
 if(location.protocol==='file:')return cover()
 visible=false;mix()
 location.replace('../#room')
}
function ending(){
 effect('breeze')
 sheet('北京　 /　 00:00','给明年的我',p('去年写《梦想家》，我用了好几段写八字胡上的两朵蘑菇。写到他们，就一句，「参加班级的篮球训练和比赛」。')+
 p('没写他们在那儿等了多久。')+wave('01:00　/　01:00')+p('今年，还是让他听听风吧。')+
 '<div class="muted">底片 4 / 4　 ·　 补拍 '+extraCount()+' / 4　 ·　 页边小题 '+(Number(s.math)+Number(s.bit))+' / 2</div>'+
 row(exitButton(),extraCount()===4?btn('margin','读相纸背面'):btn('album','补拍册'),btn('notes','翻手记'),btn('close','再看合照')))
 startOutro(16,returnToRoom)
}

function act(action){
 if(busy)return
 const [key,arg]=action.split('-'),n=Number(arg)
 if(visible&&s.sound){
  const tone={book:'flip',calendar:'flip',case:'zip',digit:'tick',turn:'flip',take:'flip',unlock:'latch',math:'scribble',point:'scribble',rub:'flip',board:'scribble',slope:'tick',band:'lens',check:'latch',reader:'flip',hat:'flip',hole:'punch',validate:'stamp',rail:'gear',lamp:'latch',color:'tick',spin:'lens',develop:'stamp',prints:'flip',clip:'tick',ear:'latch',memo:'tick',frame:'flip',notes:'flip',album:'flip',study:'flip',secprev:'tick',secnext:'tick',timeit:'latch',test:'latch',margin:'flip',listen:'gear'}[key]
  if(tone)gameObjects.play(tone)
 }
 if(puzzleAction(key,n,action)){save();return}
 switch(key){
  case 'start':start();break
  case 'exit':returnToRoom();break
  case 'cover':cover();break
  case 'about':sheet('忘醒键　 /　 02','第四张底片',p('取材于《梦想家》与《梦想家·最后一分钟》。相机、锁和轨道机关是为游戏虚构的。')+p('四个场景，八道主线谜题。完成一组后，按快门留下底片。拍过的场景可以在补拍册里补解新题。眼睛图标可收起光点。进度自动保存在本机浏览器中。')+p('配乐《黄昏里的取景框》《驶入梦里》《我也在这里》。球场对白沿用短片的合成配音。静音也能完成全部谜题。')+row(btn('close','返回',true)));break
  case 'new':sheet('重新装卷','从头开始？',p('这会清除这台设备上本游戏的进度和两道页边题的记录。')+row(btn('close','保留进度'),btn('reset','重新开始',true)));break
  case 'reset':s={...fresh(),sound:s.sound,marks:s.marks};trainMusic.currentTime=endMusic.currentTime=music.currentTime=0;start();break
  case 'sound':s.sound=!s.sound;mix();break
  case 'eye':s.marks=!s.marks;styleTools();say(s.marks?'已标出可探索的位置。':'已收起光点。仍然可以直接点画里的物件。');break
  case 'hint':hint();break
  case 'notes':notes();break
  case 'open':close();say('点画面里的小光圈找线索。后墙上那张纸还没撕下来。');break
  case 'close':close();break
  case 'snap':snap();break
  case 'frame':frame(n);break
  case 'go':go(n);break
  case 'calendar':calendar();break
  case 'take':s.calendar=true;book();break
  case 'book':book();break
  case 'turn':s.turn=(s.turn+1)%4;book(action);break
  case 'wind':effect('breeze');say('热风把窗帘兜成一只帆。再往外一点儿，就是三垟。');break
  case 'math':
   if(s.camera)openStudy(0)
   else say('这张草稿纸怎么抽不动？有根细线一直通到笔袋里。')
   break
  case 'case':pencil();break
  case 'digit':s.digits[n]=(s.digits[n]+1)%10;pencil(action);break
  case 'unlock':
   if(s.digits.join('')!=='372')no('锁轮卡住了。回书上看看，两个角标对齐了吗？')
   else{s.camera=true;styleTools();pencil()}break
  case 'board':maths();break
  case 'slope':if(n!==2)no('再看看走到 0 的三次记录。');else{s.math=true;maths()}break
  case 'swan':s.swan=true;say('黑天鹅来学校刷脸了。'+(s.boat?'夕阳在镜片里裂成了几块。':'水面忽然皱了。树后面好像有什么东西。'));break
  case 'reader':if(s.clear)openStudy(1);else say('装模作样翻到第三页。先把取景框的水岸拼好，再看页边记下的时间。');break
  case 'island':effect('wake');say('马达声先从树后面绕出来了。顺着水痕往右看。');break
  case 'boat':effect('wake');s.boat=true;say('突、突、突。船从树后面转出来了。'+(s.swan?'把取景器对准落日。':'水面上还有一个黑色的影子。'));break
  case 'light':viewfinder();break
  case 'band':
   for(let j=n;j<=Math.min(n+1,2);j++)s.bands[j]=(s.bands[j]+1)%5
   viewfinder(action);break
  case 'align':s.bands=fresh().bands;viewfinder(action);break
  case 'check':
   if(s.bands.some(v=>v!==0))no('还有一处水岸断着。从最左边的接缝开始看。')
   else{s.clear=true;close();styleTools();effect('wake');say('终于合上了。什么时候拍最合适？栏杆上那本书里，我好像记过。')}break
  case 'hat':ticket();break
  case 'engine':
   if(s.ticket)openStudy(2)
   else{effect('whistle');say('车厢里怎么会有一股苏式红烧肉的味道？长椅上还压着我的车票。')}
   break
  case 'window':sheet('车厢　 /　 对面那位先生','两朵小蘑菇',
  '<svg class="mush" viewBox="0 0 200 88" stroke="#22291e" stroke-width="2"><path fill="#423e31" d="M100 54C74 25 45 84 22 40Q15 81 62 80Q87 79 100 67Q115 82 143 80Q184 78 177 40Q161 76 132 53Q111 41 100 54Z"/><g fill="#f9e8c4"><path d="M23 47l-4-20 7-1 4 21zM174 47l-1-22 7 1-1 20Z"/><path d="M6 30Q5 0 32 11Q39 14 41 24Z M159 24Q164 4 184 10Q195 14 194 31Z"/></g></svg>'+
  p('他跟着车厢点头。八字胡两头那两朵小蘑菇，也跟着点头。')+row(btn('close','点头致意',true)));break
  case 'signal':rails();break
  case 'rail':s.tracks[n]=(s.tracks[n]+1)%4;rails(action);break
  case 'rerail':s.tracks=fresh().tracks;rails(action);break
  case 'depart':
   if(!trackPath().done)no('道岔没有扣上。亮起的那段铁轨要一路连到出口。')
   else{s.green=true;draw();close();effect('whistle');say('绿灯亮了。快门线另一头，连着寝室的床帘。')}break
  case 'lamp':bit();break
  case 'color':s.colors[n]=1-s.colors[n];bit(action);break
  case 'test':if(['0110','1001'].includes(s.colors.join(''))){s.bit=true;bit()}else no('同一盏灯下，有人得往左走，有人却得往右走。');break
  case 'curtain':say('早八。吃饭。上课。睡觉。我想再挂一块倒计时牌。可这回，往哪天数呢？');break
  case 'ear':s.diary=true;styleTools();effect('echo');sheet('十一月　 /　 旧日记','只拍了一下',p('我把手机搁在长椅上，想录几下拍球的声音。')+wave('咚　　·　　咚')+p('我明明只拍了一下，耳机里怎么有两声？')+row(btn('close','看看窗外',true)));break
  case 'brick':s.echo=true;styleTools();effect('echo');say('轻一些的第二声，是从对面弹回来的。红楼里亮着三扇窗，和相片的边角一样。');break
  case 'prints':s.prints=true;styleTools();if(canDevelop(3)&&pending(3)){expose();break}sheet('底片背面　 /　 01 — 03','被子上的照片',
   '<div class="strips">'+['晚自习前，风掀开一页。','马达响了。再等等。','球停了，有人说，来拍张合照吧。'].map((line,j)=>`<button data-do="frame-${j}"><img src="${pictures[j]}.webp" alt="">${line}</button>`).join('')+'</div>'+p('最后一张底片还是空的。')+row(canDevelop(3)?btn('study-3','看底片边角'):btn('close','收好照片'),btn('memo','打开手机',true)));break
  case 'memo':pick=-1;memo();break
  case 'echo':effect('echo');no('咚。　　咚。　第二声轻得多。');break
  case 'clip':
   if(pick===-1)pick=n
   else{[s.clips[n],s.clips[pick]]=[s.clips[pick],s.clips[n]];pick=-1}
   memo(action);break
  case 'listen':
   if(s.clips.join('')!=='0123')no('录音倒回了起点。球声和回声挨着吗？谁先开口？')
   else{s.cut=true;styleTools();memo()}break
  case 'ball':effect('echo');say('球在地上落了一次。隔着整个球场，红楼轻轻应了一声。');break
  case 'glasses':say('他们还在等。有人笑着笑着，呼出的白气糊住了眼镜。');break
  case 'hand':effect('join');s.wait=true;say('「教练，你倒是过来啊！给你留着位置呢！」　他指了指人群中间。');break
  case 'space':
   if(!s.wait)return say('人群里有个空位。左边抱球的同学正朝我招手。')
   s.near=true;styleTools();say('我扶着栏杆，一点一点挪了过去。有人把折叠椅搬了过来。这回轮到我说了。');break
  case 'ride':say('那年穿着正装，踩滑板车去参加未央从游节。这事我逢人就讲。');break
  case 'arrived':ending();break
 }
 save()
}
document.addEventListener('click',event=>{
 const b=event.target.closest('button[data-do]')
 if(b&&!b.disabled)act(b.dataset.do)
 if(event.target===$('paper'))close()
})
$('home').innerHTML=icon('home')
$('hint').innerHTML=icon('hint')+'<span>提示</span>'
$('hint').setAttribute('aria-label','提示')
cover()
