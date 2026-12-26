'use strict'
// Shared prop foley. One decoded recording, bounded simultaneous playback.
const gameObjects=(()=>{
 const url=new URL('objects.mp3',document.currentScript.src).href
 const cues={
  flip:[0,.303,.115],scribble:[1.5,.3,.061],latch:[3,.246,.27],punch:[4.5,.272,.23],
  wood:[6,.675,.19],tick:[7.5,.127,.175],gear:[9,.243,.20],stamp:[10.5,.325,.27],
  lens:[12,.317,.13],flow:[13.5,1.165,.118],tune:[15,.296,.085],zip:[16.5,.46,.13]
 }
 let ctx,promise,serial=0,el,timer,last=-200
 const playing=new Set()
 function stop(){
  serial++;clearTimeout(timer)
  for(const n of playing){try{n.stop()}catch{}}
  playing.clear()
  if(el)el.pause()
 }
 function load(){
  const Engine=window.AudioContext||window.webkitAudioContext
  if(location.protocol==='file:'||!Engine)return
  if(!ctx)ctx=new Engine()
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  if(!promise)promise=fetch(url).then(r=>r.arrayBuffer()).then(a=>ctx.decodeAudioData(a)).catch(()=>null)
  return promise
 }
 async function play(key){
  if(!cues[key]||document.hidden||performance.now()-last<43)return
  last=performance.now()
  const seq=++serial,[t,d,v]=cues[key]
  try{
   const audio=await load()
   if(seq!==serial||document.hidden||performance.now()-last>700)return
   if(!audio){
    if(!el)el=new Audio(url)
    clearTimeout(timer);el.volume=v;el.currentTime=t
    await el.play()
    if(seq===serial)timer=setTimeout(()=>el.pause(),d*1000)
    return
   }
   const node=ctx.createBufferSource(),gain=ctx.createGain()
   node.buffer=audio;gain.gain.value=v;node.connect(gain);gain.connect(ctx.destination)
   if(playing.size>=3)playing.values().next().value.stop()
   playing.add(node)
   node.onended=()=>{playing.delete(node);node.disconnect();gain.disconnect()}
   node.start(0,t,d)
  }catch{}
 }
 function prime(){try{load()}catch{}}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 window.addEventListener('pagehide',stop)
 const shapes={
 camera:'<path fill="#d1ac67" d="M9 20h13l5-8h18l5 8h12v31H9z"/><path fill="#364539" d="M9 26h53v19H9z"/><circle cx="35" cy="35" r="14" fill="#ddc18a"/><circle cx="35" cy="35" r="10" fill="#254245"/><path stroke="#eee4b1" d="M29 34q1-5 6-5"/><path d="M13 14h6v6h-6zM50 29h7" fill="#bd6241"/>',
 paper:'<path fill="#bc7342" d="M16 15l38-6 7 39-39 8z"/><path fill="#f6d9a1" d="M11 11l39 4 5 8-4 34-44-5z"/><path d="M50 15l-1 8h6M18 23l21 2M16 30l27 3M15 37l25 2M15 44l15 1"/><path fill="#973d28" d="M34 51l4-10L58 9l6 4-22 32z"/><path d="M38 41l4 4M54 15l6 4"/>',
 swan:'<path fill="#e4a253" stroke="none" d="M16 26a19 19 0 0 1 38 0z"/><path d="M4 27h61M8 52h28m4 0h20M14 57h32"/><path fill="#223334" d="M8 38q14 2 22-3t15 4c3-8-9-17-1-26q9-8 14 3l-4 4c-4-7-9-4-7 2 8 16 9 25-9 26Q19 50 8 38Z"/><path fill="#b44525" d="M54 20l10 3-6-8Z"/><path d="M19 40q9 4 19-1" stroke="#c7b287"/>',
 train:'<path fill="#d8ae6a" d="M8 18h22v24H8z"/><path fill="#385051" d="M7 15h24v5H7zM13 25h11v10H13zM30 28h22q8 0 8 14H30zM44 28l-3-11h11l-3 11z"/><path d="M47 13q11-7-3-9Q34 1 30 7q-11-4-14 4" fill="#ead0a2"/><path fill="#ab4e32" d="M5 41h54l7 9H5z"/><circle fill="#aa854c" cx="19" cy="48" r="9"/><circle fill="#aa854c" cx="43" cy="48" r="9"/><path d="M19 48h24M4 59h61"/>',
 dorm:'<path fill="#a05e43" d="M11 13h46v43H11z"/><path fill="#314849" d="M8 7h52v7H8zM16 20h9v7h-9zm27 0h9v7h-9zM16 32h9v7h-9zm13 0h9v7h-9zm0 12h9v7h-9zm14 0h9v7h-9z"/><path fill="#ffd574" d="M29 20h9v7h-9zm14 12h9v7h-9zM16 44h9v7h-9z"/><path d="M6 56h57"/>',
 ball:'<circle fill="#c16d42" cx="34" cy="32" r="24"/><path d="M25 10l18 44M12 41l44-18M10 26q17-1 18-17m12 46q-1-16 18-17"/>',
 radio:'<path d="M48 21L20 5M7 21Q4 17 16 17h38q10 0 9 7v23q0 6-6 6H10q-4 0-4-6Z" fill="#bd8a53"/><path fill="#30413e" d="M12 24h28v22H12z"/><path stroke="#cda669" d="M16 28v14m5-14v14m5-14v14m5-14v14m5-14v14"/><path fill="#ffe0a1" d="M45 25h12v6H45z"/><circle fill="#30453f" cx="51" cy="40" r="6"/><path d="M53 36l-2 4" stroke="#efdb9e"/>',
 lamp:'<path fill="#c2884d" d="M20 53q0-7 14-7l1-20h5l1 20q12 0 12 7z"/><path fill="#ffcd79" d="M17 25q21 19 39-3Z"/><path fill="#386150" d="M12 25Q12 7 35 7T60 25z"/><path d="M50 27v14M16 14q9-7 18-6" stroke="#e1bb71"/><circle cx="50" cy="42" r="2.3" fill="#dbaf61"/>',
 key:'<g transform="rotate(-32 35 32)"><path fill="#d4aa5e" fill-rule="evenodd" d="M27 29h34v12h-6v-6h-6v4h-5v-5H27a13 13 0 1 1 0-5ZM9 32a6 6 0 1 0 12 0 6 6 0 1 0-12 0Z"/><path d="M29 31h29" stroke="#fff0bb"/></g>',
 bell:'<path fill="#c08846" d="M27 14v-3a7 7 0 0 1 14 0v3Q53 17 52 36l8 10H8l8-10Q15 17 27 14Z"/><path d="M14 39h40M23 29q1-8 7-9" stroke="#f5d9a0" stroke-width="3"/><path d="M29 46q5 16 11 0M7 22l-3 7m57-7 3 7" fill="#bb7642"/>',
 moth:'<path fill="#f2daad" d="M34 25Q19 12 4 14q1 18 17 20-13 9-10 19 16 0 23-18 6 17 23 18 2-12-9-19 15-3 16-20-17-1-30 11z"/><path d="M34 38V23m0 2q-1-11-10-16m10 16Q37 12 44 9M21 34l13-5 14 5"/><circle fill="#ad5137" cx="17" cy="24" r="3"/><circle fill="#ad5137" cx="51" cy="24" r="3"/>',
 sea:'<path d="M20 49L28 20h12l8 29" fill="#edce93"/><path fill="#ae5038" d="M21 14l13-9 13 9ZM25 20h18v4H25zM26 32l16-6 1 6-18 7z"/><path fill="#fdd376" d="M27 14h14v6H27z"/><path d="M16 17H3m49 0h13M3 49q8-5 16 0t16 0 16 0 15 0M6 55q8-5 16 0t16 0 16 0" fill="none"/>'
 }
 function sketch(id){
  return `<svg class="prop-sketch" aria-hidden="true" viewBox="0 0 70 64" fill="none" stroke="#241e18" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="35" cy="55" rx="26" ry="3" fill="#462812" opacity=".18" stroke="none"/>${shapes[id]||shapes.paper}</svg>`
 }
 return {play,prime,stop,sketch}
})()
