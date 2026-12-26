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
