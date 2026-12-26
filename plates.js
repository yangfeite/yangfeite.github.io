// Vector illustrations, all in local viewBox coordinates.
const pointsString = pts => pts.map(([x,y])=>x.toFixed(2)+','+y.toFixed(2)).join(' ')
const disc = (x,y,r=3,col='currentColor') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="none"/>`
const piece = (pts,colour='currentColor',weight=1)=>`<polyline points="${pointsString(pts)}" stroke="${colour}" stroke-width="${weight}"/>`
const accent = '#d84e27'
const many = (n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
// Payoff difference Δ(x,y) = x − g(y). Its level curves are horizontal translations.
function boundaryArt(){
  const curve=offset=>`M${153+offset} -5 C${425+offset} 93 ${3+offset} 118 ${255+offset} 225`
  const left=`<path d="${curve(0)} H0 V-5Z" fill="currentColor" opacity=".085" stroke="none"/>`
  const contours=many(35,i=>`<path d="${curve(15*(i-17))}" opacity="${.83-Math.abs(i-17)*.035}"/>`)
  const dots=[[71,56],[113,121],[184,83],[145,169],[317,52],[305,145],[259,109],[358,172]]
  return left+contours+`<path d="${curve(0)}" stroke="${accent}" stroke-width="3.1"/>`+
    dots.map(([x,y],i)=>disc(x,y,5.8,'#faf9f4')+disc(x,y,4,i<4?'currentColor':accent)).join('')
}
function plate(which){
  let art=''
  // Polar construction with a polygonal path and its successive radii.
  if(which==='rays'){
    const center=[207,108],radial=(r,t)=>[center[0]+r*Math.cos(t),center[1]+r*Math.sin(t)]
    const path=[[-165,1],[147,.88],[31,.76],[-69,.64],[194,.50],[79,.38],[8,.26],[-134,.14]].map(([a,s])=>radial(128*s,a*Math.PI/180))
    art=`<g stroke-width=".85" opacity=".64">${many(18,i=>`<circle cx="207" cy="108" r="${i*8+8}" opacity="${1-i*.033}"/>`)}
      <g stroke-dasharray="2 4">${many(24,i=>piece([center,radial(170,i*Math.PI/12)],'currentColor',.9))}</g></g>
      ${piece(path,'currentColor',1.9)}
      ${path.map(p=>disc(...p,5.6,'#fff9e9')+disc(...p,4,accent)).join('')}${disc(...center,3)}`
  } else if(which==='branches'){
    // A binary tree with a single distinguished history.
    const pos=(k,j)=>[38+68*k,110+(j+.5-2**(k-1))*202/2**k]
    art=disc(...pos(0,0),4.2)
    let hi=''
    for(let k=1;k<=5;k++)for(let j=0;j<2**k;j++){
      const [a,b]=pos(k-1,j>>1),[x,y]=pos(k,j)
      const hot=j===(21>>(5-k))
      const fragment=`<path d="M${a} ${b} C${a+33} ${b} ${x-37} ${y} ${x} ${y}" stroke-width="${hot?2.8:1.85-k*.19}"/>${disc(x,y,hot?4.1:4.4-.59*k)}`
      if(hot)hi+=fragment
      else art+=fragment
    }
    art=`<g opacity=".82">${art}</g><g stroke="${accent}" color="${accent}">${hi}${disc(...pos(0,0),4.6)}</g>`
  } else if(which==='boundary'){
    art=boundaryArt()
  } else {
    art=many(61,i=>`<ellipse transform="rotate(${-39+1.4*i} 210 110)" cx="210" cy="110" rx="${135-i*.39}" ry="${43+i*.62}" stroke-width=".83" opacity="${.55+.44*Math.sin(i*.05)}"/>`)
    art+=`<ellipse transform="rotate(-19.4 210 110)" cx="210" cy="110" rx="129.54" ry="51.68" stroke="${accent}" stroke-width="2.3"/>`
    art+=disc(332.18,66.97,6.2,'#fff9e9')+disc(332.18,66.97,4.6,accent)
  }
  return `<div class="plate ${which}" aria-hidden="true"><svg viewBox="0 0 420 220" fill="none" stroke="currentColor" stroke-linejoin="round">${art}</svg></div>`
}

// The two drawings deliberately keep the surviving lines in the same place.
function sketch(busy){
  const A=[119,56], B=[301,56], C=[67,184], D=[353,184], O=[210,105.78]
  const help=busy?`<g stroke="currentColor" opacity=".45" stroke-width=".8">
    <circle cx="210" cy="152.89" r="132.93"/><circle cx="119" cy="56" r="182"/>
    <circle cx="301" cy="56" r="182"/><circle cx="210" cy="105.78" r="103.73"/>
    <circle cx="151" cy="132" r="99"/><circle cx="245" cy="98" r="87"/>
    <path d="M119 56L67 184 210 56 353 184 301 56 210 184Z M210 7V227M28 105.78H392M58 75L353 184M67 184L361 77M210 184L67 11M210 184L353 11"/>
    <path d="M119 56V184M301 56V184" stroke-dasharray="3 4"/></g>
    <g fill="currentColor" stroke="none" font-size="13" opacity=".83"><text x="216" y="50">M</text><text x="216" y="200">N</text><text x="110" y="200">P</text><text x="295" y="200">Q</text></g>`:''
  const text=tr(busy?'First sketch with many auxiliary lines':'Two similar triangles, drawn in four strokes',busy?'带有许多辅助线的初稿':'用四条线重画的两个相似三角形')
  return `<svg class="sketch" role="img" aria-label="${text}" viewBox="0 0 420 230" fill="none" stroke="currentColor">
    ${help}${piece([A,B,C,D,A],'currentColor',1.75)}
    ${[A,B,C,D,O].map(([x,y],i)=>disc(x,y,i===4?4:2.8,i===4?accent:'currentColor')+`<text fill="currentColor" stroke="none" font-size="17" x="${x+[-17,6,-16,7,-6][i]}" y="${y+[-6,-6,14,14,-10][i]}">${'ABCDO'[i]}</text>`).join('')}</svg>`
}
function shiftDrawing(swapped=false) {
  const cells=[]
  for(let i=0;i<7;i++)for(let j=0;j<3;j++){
    const a=(i===3&&j===2),b=(i===5&&j===0)
    const color=a||b?((a!==swapped)?accent:'var(--green)'):['#d2dcd0','#f0ebdf','#e1e7e0'][(i*3+j*2+Math.floor(i/2))%3]
    cells.push(`<rect x="${41+49*i}" y="${51+44*j}" width="42" height="38" rx="2" fill="${color}"/>`)
  }
  return `<svg class="schedule" viewBox="0 0 420 220" aria-hidden="true">${cells.join('')}
  <g text-anchor="middle" font-size="15" fill="currentColor">${tr('M T W T F S S','一 二 三 四 五 六 日').split(' ').map((d,i)=>`<text x="${62+49*i}" y="35">${d}</text>`).join('')}</g>
  <path d="M209 158 C282 157 245 70 307 70" stroke="currentColor" stroke-width="1.7" fill="none" stroke-dasharray="4 4"/>${disc(209,158,4,'white')}${disc(307,70,4,'white')}</svg>`
}
function annotation(id){
  const xyAxes='<path d="M9 104H252M132 11V121" opacity=".4"/>'
  if(id==='turn')return `<svg viewBox="0 0 260 142" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8">
    <path d="M8 108H252" opacity=".5"/><path d="M30 108L61 23m-10 6 10-6 3 12 M169 108L231 67m-12-1 12 1-5 12"/>
    <path d="M61 23V108M231 67V108" opacity=".62" stroke-width="1" stroke-dasharray="3 4"/>
    <path d="M30 108H61M169 108H231" stroke="${accent}" stroke-width="3"/>${disc(30,108,3)}${disc(169,108,3)}
    <g fill="currentColor" stroke="none" font-size="17"><text x="25" y="131">y</text><text x="164" y="131">x</text></g></svg>`
  if(id==='step')return `<svg viewBox="0 0 260 132" aria-hidden="true" fill="none" stroke="currentColor">${xyAxes}<path d="M27 12 Q132 196 237 12" stroke-width="1.65"/>
    <path d="M222 36.4L114 101.3M222 36.4V104M114 101.3V104" stroke="${accent}" stroke-dasharray="4 3"/>${disc(222,36.4,4,accent)}${disc(114,101.3,4,accent)}
    <g fill="currentColor" stroke="none" font-size="15"><text x="210" y="123">1</text><text x="81" y="123">−0.2</text></g></svg>`
  if(id==='observation')return `<svg viewBox="0 0 260 145" aria-hidden="true" fill="none" stroke="currentColor">
    <path d="M7 79H253M165 6V139" opacity=".5"/>${[.42,.62,1].map((a,i)=>piece(Array.from({length:90},(_,k)=>{let x=(k-66)/20;return [165+x*46,79-46*(x+a*x*x/2)]}),['#698da2','#bb6b31','currentColor'][i],1.7)).join('')}
    <path d="M116 128L229 15" stroke-dasharray="3 3"/>${disc(165,79,4,accent)}</svg>`
  return plate(lookup(id).art)
}
