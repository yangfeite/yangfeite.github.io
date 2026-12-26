// (height, x-centre, y-centre, x-width, y-width, slope of the ridge)
const hills = [
  [1.09, .92, -.52, .62, .94, .36],
  [.69, -1.28, -.46, .58, .84, -.18],
  [.32, 1.49, .78, .66, .68, -.26],
  [.24, -.98, 1.16, .78, .53, .25],
  [-.27, -.38, .45, .78, .73, -.58]
]
function evalField(x,y) {
  let z=0, gx=0, gy=0;
  for(const [a,c,d,w,h,s] of hills){
    const p=(x-c-s*(y-d))/w, q=(y-d)/h;
    const f=a*Math.exp(-p*p-q*q);
    z+=f; gx-=2*f*p/w; gy-=2*f*(q/h-s*p/w)
  }
  return {z,gx,gy}
}
function run(eta,n=12,x=.81,y=-.39) {
  const points=[];
  for(let k=0;k<=n;k++){
    const {z,gx,gy}=evalField(x,y);
    points.push({x,y,z,gx,gy}); x-=eta*gx; y-=eta*gy;
  }
  return points;
}

// The still surface is drawn once. The trajectory uses the same projection.
function project(x,y,z) {
  return [353+132*x-36*y,238+54*y+5*x-182*z]
}
function landscape(canvas,mode) {
  const W=720,H=360,D=3;
  canvas.width=W*D; canvas.height=H*D;
  const c=canvas.getContext('2d');
  c.scale(D,D);
  const study=mode==='study', scholar=mode==='scholar'
  const ink=scholar?[30,66,104]:study?[83,64,46]:[10,65,61]
  const middle=scholar?[111,144,174]:study?[172,141,98]:[98,152,136]
  const paper=scholar?[255,255,255]:study?[251,245,230]:[250,249,244]
  const lerp=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
  const rgb=(a,t=1)=>'rgba('+a.join(',')+','+t+')';
  const clamp=(x)=>Math.max(0,Math.min(1,x))
  const color=t=>rgb(t<.45?lerp(paper,middle,t/.45):lerp(middle,ink,(t-.45)/.55))
  function line(a,b,col,w=1){
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(...a);c.lineTo(...b);c.stroke()
  }
  // Fine, fading dots above the plotted portion of the field.
  for(let i=0;i<W;i+=14)for(let j=0;j<H;j+=14) {
    const a=.21*clamp((1-Math.pow((i-370)/320,2)-Math.pow((j-170)/183,2))*2)
    c.fillStyle=rgb(ink,a); c.fillRect(i,j,1.15,1.15)
  }
  const sky=c.createLinearGradient(0,29,0,97)
  sky.addColorStop(0,'#d85836');sky.addColorStop(1,'#ed8158')
  c.fillStyle=sky; c.beginPath();c.arc(298,64,32,0,Math.PI*2);c.fill()
  let seed=38274;
  function rnd(){seed=(seed*1664525+1013904223)>>>0; return seed/4294967296}
  c.save();c.clip()
  for(let k=0;k<3900;k++){
    c.fillStyle=rnd()>.5?'#fff6e320':'#7a24121a'; c.fillRect(265+66*rnd(),31+66*rnd(),.75,.75)
  }
  c.restore()
  // Paint strips in order of depth, shading the surface with its analytic gradient.
  const m=240,n=116,rows=[];
  for(let j=0;j<=n;j++) {
    const y=-2.22+j/n*4.25,row=[]
    for(let i=0;i<=m;i++){
      const x=-3+i/m*6, {z,gx,gy}=evalField(x,y)
      const [u,v]=project(x,y,z)
      const a=clamp(.5+.43*gx-.25*gy);
      const d=clamp((y+1.9)*1.03)
      const tone=clamp((.035+.12*d+.05*y+.40*a*a+.07*(1-z))*d+.026);
      row.push({u,v,tone,z})
    }
    rows.push(row)
  }
  const P=p=>[p.u,p.v];
  c.lineCap='round';c.lineJoin='round'
  for(let j=1;j<=n;j++){
    const last=rows[j-1],r=rows[j];
    // A horizontal colour ramp interpolates between the points on one slice.
    const g=c.createLinearGradient(r[0].u,0,r[m].u,0)
    for(let i=0;i<=m;i+=3)g.addColorStop(i/m,color(r[i].tone));
    c.fillStyle=g;c.beginPath();c.moveTo(...P(last[0]))
    for(let i=1;i<=m;i++)c.lineTo(last[i].u,last[i].v)
    for(let i=m;i>=0;i--)c.lineTo(r[i].u,r[i].v)
    c.closePath();c.fill()
    const depth=clamp(j/55)
    const alpha=(.035+.735*depth)*(scholar?.85:1);
    c.strokeStyle=rgb(ink,alpha);c.lineWidth=.77
    c.beginPath()
    for(let i=0;i<=m;i++) c.lineTo(...P(last[i]))
    c.stroke();
    for(let i=0;i<=m;i+=3){
      line(P(last[i]),P(r[i]),rgb(ink,(.035+.465*depth)),.59)
    }
  }
  // A veil of atmospheric haze at the four edges blends the plot into the page.
  c.globalCompositeOperation='destination-in'
  for(const [x,y,stops] of [[W,0,[[0,0],[.06,.1],[.18,.97],[.29,1],[.75,1],[.88,.83],[.967,.12],[1,0]]],[0,H,[[0,0],[.09,1],[.66,1],[.82,.84],[.932,.24],[.965,.02],[1,0]]]]){
    const g=c.createLinearGradient(0,0,x,y);
    for(const [at,a] of stops)g.addColorStop(at,'rgba(0,0,0,'+a+')')
    c.fillStyle=g;c.fillRect(0,0,W,H)
  }
  c.globalCompositeOperation='source-atop'
  for(let k=0;k<55000;k++){
    c.fillStyle=rnd()>.44?'#fefcf320':rgb(ink,.059);
    c.fillRect(W*rnd(),H*rnd(),.5+rnd(),.8)
  }
  c.globalCompositeOperation='source-over'
}
function traceSvg(points,step) {
  const screen=points.slice(0,step+1).map(p=>project(p.x,p.y,p.z));
  const path=screen.map(([x,y])=>x.toFixed(2)+','+y.toFixed(2)).join(' ')
  const start=screen[0], end=screen[step]
  const color='#db4d28'
  const label=(p,t,x,y,anchor)=>'<text x="'+(p[0]+x)+'" y="'+(p[1]+y)+'" text-anchor="'+anchor+'" fill="#18362f" stroke="var(--page)" stroke-width="4" paint-order="stroke" stroke-linejoin="round" style="font:italic 23px Times New Roman,serif">x<tspan dy="5" font-size="15" font-style="normal">'+t+'</tspan></text>'
  const side=end[0]>start[0]?1:-1
  const gap=screen.slice(0,-1).some(([x,y])=>Math.abs(x-end[0]-side*25)<24 && Math.abs(y-end[1]-12)<18)
  const offset=gap?39:19
  return '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="'+path+'" stroke="#fffbee" stroke-width="5.4" opacity=".95"/><polyline points="'+path+'" stroke="'+color+'" stroke-width="2.7"/></g>'+
  screen.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(i===step||!i?6.15:4.45)+'" fill="'+color+'" stroke="#fffaf0" stroke-width="1.7"/>').join('')+
  label(start,'0',-11,-9,'end')+(step?label(end,step,side*13,offset,side>0?'start':'end'):'')
}
