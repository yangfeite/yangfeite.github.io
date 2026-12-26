'use strict'
// The island is drawn once and seen at different scales. Positions in 1440 x 810 stage units.
const tideScene=(()=>{
  const ink='#202534', smoke='#394153', coal='#292e3b', cloud='#c5c2b3',
    white='#f6efda', pale='#f8db9b', rust='#b6483d', red='#ca5342', blackRed='#783438',
    brass='#bc9055', wood='#8a5648', dark='#533c3a', lit='#ac7357', sea='#516478'
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
  const p=(d,f='none',w=2.4,c=ink)=>`<path d="${d}" fill="${f}" stroke="${w?c:'none'}" stroke-width="${w}"/>`
  const line=(d,w=1.7,c=ink)=>p(d,'none',w,c)
  const flat=(d,f)=>p(d,f,0)
  const g=(at,b,more='')=>`<g transform="${at}" ${more}>${b}</g>`
  const at=(x,y,b,scale=1,rot=0)=>g(`translate(${x} ${y}) rotate(${rot}) scale(${scale})`,b)
  const dot=(x,y,r,f,c='none',w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`
  const oval=(x,y,rx,ry,f,w=2.3,c=ink)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${w?c:'none'}" stroke-width="${w}"/>`
  const shadow=(x,y,rx,ry)=>oval(x,y,rx,ry,'#191929',0).replace('<ellipse','<ellipse opacity=".4"')
  const glass=(d,opacity=.25)=>`<path d="${d}" fill="${white}" opacity="${opacity}"/>`
  const hatch=(x,y,n,r=3.7,h=12)=>at(x,y,repeat(n,i=>line(`M${i*r} ${(i*7)%3}l-5 ${h-(i*3)%7}`,1.1)))
  const wrap=(b,box='0 0 1440 810')=>`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${box}" stroke-linejoin="round" stroke-linecap="round" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${b.replace(/fill="(#[a-f\d]{6})([a-f\d]{2})"/gi,(_,rgb,a)=>`fill="${rgb}" fill-opacity="${(parseInt(a,16)/255).toFixed(2)}"`)}</svg>`
  const bird=(x,y,k)=>at(x,y,flat('M-21-3Q-8-6 0 1Q3-7 18-11Q6-5 1 5Q-8-2-21-3Z',coal),k)
  const moon=(x,y,r)=>dot(x,y,r,'#ffefd0')+line(`M${x-r-18} ${y+9}l${r*.85} -1 M${x+r-3} ${y-5}h29`,1.6,'#fbead2')
  const tower=()=>{
    const island=flat('M-212 2l16-4 19 1 13-7 20-2 15-13 13 2 23-13 19 4 36-18 29 8 24-9 17 11 39 3 32 14 26 1 26 8 12 7 35 6-78 4-142-3-98 2Z','#393d51')
    const cottage=p('M19-39v-41l42-1 14 13-1 30-41-1z','#cfad94',2)+p('M17-74l11-16 36 2 14 17-46-1z',blackRed,2)+flat('M61-81l13 11v30H61Z','#866261')+flat('M38-64h9v9h-9zm18 4h6v22h-6z',ink)
    const shaft=p('M-26-37l10-131 34 1 9 129Z',cloud)+flat('M-20-112l41-1 2 27-45 1ZM-16-161l34 1 1 20-37-1Z',rust)+flat('M3-164l14 0 9 125-12 2Z','#27203e55')+flat('M-8-40l2-24h10l2 24Zm5-88h5v9h-5zM3-99H-2v8h5Z',ink)
    const lamp=p('M-21-166l-4-8 49-1-3 9zM-14-174v-25l28-1v26Z',coal)+flat('M-12-196h22v18h-22Z',pale)+line('M-7-198v21m14 0v-21M-25-175v-10h49v11M0-210v-12',1.6)+p('M-19-198Q-14-207-1-211L20-199Z',blackRed,2)+'<g class="tm-lantern">'+dot(0,-188,18,'#ffeac944')+dot(0,-188,11,'#ffeac9a6')+dot(0,-188,4,'#fffadf')+'</g>'
    return island+cottage+shaft+lamp+flat('M-104-12l43-16 23-3 39-12 11 4 42 3 12 8-30 1-24 14-45 0-6 7-51 1Z',coal)+line('M-119-8l36-9 3 1 12-4M-18-30l18-6 9 3 20 1M-216 6h118m86 1 127-1m6-1h55',1.7,'#98807b')
  }
  const sky=(dy=0,x=748,k=.86,sunX=1030,dawn=false)=>{
    const seaLine=dy+414
    return `<image x="0" y="${dy}" width="1440" height="810" preserveAspectRatio="none" xlink:href="tide/air.webp"/>`+
    (dawn?flat('M0 0h1440v810H0Z','#ffb79966'):'')+
    moon(sunX,seaLine-(dawn?41:243*k),dawn?48:42*k)+
    at(x,seaLine,tower(),k)+bird(x-190*k,seaLine-116*k,.57*k)+bird(x-160*k,seaLine-131*k,.39*k)+bird(x-217*k,seaLine-92*k,.4*k)+
    repeat(32,i=>{
      const dx=(i*41%23-11)*(i/9+1)
      return line(`M${sunX+dx} ${seaLine+7+(i*43%149)}l${3+i*11%25} ${i%3===1?1:0}`,i%3===2?2.3:1.3,'#ebc7a7')
    })
  }
  function paperBoat(x,y,k){
    return at(x,y, p('M-98-32l96 24 97-29-32 68-129 2Z','#b8ab9b')+
      p('M-47 0l45-63 50 62-34 9Z',white)+flat('M-2-61 42-7-6 1Z','#d3b79e')+
      p('M-98-32L65 31-67 34Z',white)+p('M-66 33L95-37 64 32Z','#e7d9b9')+line('M-5-12l67 41M-2-59l-3 50',1.6)+hatch(-62,26,5,4,6),k,-3)
  }

  function pane(day){
    // Windows open when the letter departs.
    let view=sky(-91,812,.51,624,day)
    if(day)view+=paperBoat(709,271,.79)+mothAt(651,146,1.05,2)+paperBoat(856,180,.19)+paperBoat(578,133,.14)
    return `<defs><clipPath id="tp-window"><path d="M483 63L965 62 964 436 485 435Z"/></clipPath></defs>`+
      p('M452 47L985 44 988 465 455 463Z',coal)+
      p('M462 50L980 48 977 452 466 454Z','#85858a')+
      p('M476 60L967 57 966 440 478 438Z',smoke)+
      `<g clip-path="url(#tp-window)">${view}</g>`+
      (day?p('M484 65L426 86 428 407 484 434ZM964 63l57 27-4 328-52 16Z','#ded1ae'):
        p('M701 60l14-1 1 380h-15ZM481 163l482-3v10l-482 4Z','#424252')+
        line('M705 173l-1 262M719 175v210',1,'#a59889')+
        dot(709,299,6,brass,ink)+p('M709 297l21-3 1 6-22 1z',brass,1.6)+
        glass('M513 178l32-1-30 100-17 2zM554 176l9 2-32 103-8-2zM940 174L888 356h-10l51-182z',.075))+
      p('M443 444l554-1 10 14-1 11-569 1v-13Z',wood)+
      p('M443 444l554-1 10 14-569-1Z','#ae8269',1.9)+
      line('M448 451l96-1m8 0h36m259 2 144-2M952 393l2-28',1.35)
  }
  function mailRack(s){
    const locked=!(s.open||s.sent)
    return at(95,165,
      flat('M0 561l-86-25 3-462L40 0h228v570Z','#1d263554')+
      p('M7 8L305 5l23 22-4 530L2 553Z',dark)+
      p('M308 19l16 8-1 514-13 5Z',wood)+
      p('M0 2L306 0l8 6-1 18L-1 27Z',wood)+
      line('M2 13L312 10M21 21l100-2m5 0h48',1.8)+
      p('M13 27L300 24l-1 490-288 4Z',ink,2)+
      repeat(18,i=>{
        const r=i/3|0,col=i%3,b= r>2,lock=i===13,handle=lock&&!locked
        const face=handle?'#b77b59':(col===2||i===13?'#955e4c':i%2?'#815244':'#78483f')
        const env=[0,2,4,5,6].includes(i)?at(9,i===5?26:18,p('M1 1L63 0l2 30-63 4Z',i===2?'#c69d79':'#dbc8ac',1.6)+line('M2 3l28 18 33-19',1.2),1,i===0?5:-9):''
        return at(17+94*col,31+80*r,
          (!b?env:'')+p(b?'M2 1h89l-1 75-89 1Z':'M1 34l89 1v42H1Z',face,1.8)+
          (handle?p('M1 12h89l12 14v56l-102 1Z',lit)+p('M1 12h89l12 14L0 27Z',coal):'')+
          (lock&&locked?
            p('M35 42v-9q0-21 20-12 5 2 5 11v10h-6V29q-9-12-13 3v10Z',cloud,2)+p('M29 39l35-1-1 26-34 1Z',brass)+dot(46,48,3,ink)+line('M46 48v9',3):
            at(26,b?(handle?39:17):41,p('M0 0h41l-1 14L0 15Z',brass,1.7)+flat('M4 4l32-1v7L4 11Z','#c8b8a3')+line('M9 7l13-1',1)+p('M12 26q7-12 18 0Z','#b28a61',1.6)))+
          (i%4===0?line('M5 70h16m47 3h17',1):'')
          ,1,((11*i)%5-2)*.25)
      })+
      p('M0 517l310-1 14 21-17 9-310-5Z',wood)+line('M1 529l309-2',1.6)+
      p('M7 1L4-14l163 3 5 11ZM16-15l4-15 94-1 21 16Z','#c49f7f')+line('M8-8h151M39-22h81M59 0l1-30m6 0L64 1',1.2)+
      at(207,-43,p('M0 3l64-6 4 40-65 6Z',cloud)+line('M1 4l37 17L64 0',1.7),.96,2)
    )
  }
  function postBox(sent){
    return at(1124,235,shadow(87,472,150,19)+
      p('M9 39L194 35 201 449 2 448Z',red,3)+
      flat('M9 52h24l-4 380-25 12Z',blackRed)+
      p('M-8 42L-7 15Q19-22 92-22Q160-24 206 9L210 39Z',rust,3)+
      p('M-10 39l219-2 2 15L-10 55Z',blackRed)+line('M-6 18l209-5M64-14q44-6 72 2',2)+
      p('M27 85L173 83l1 47-146 2Z',blackRed)+p('M34 95l133-2 1 23-133 1z','#201f29')+
      p('M20 83L181 80l5 13-170 2Z','#d67757')+
      (sent?'':line('M52 98h103',2,'#904639'))+
      p('M40 158l139-1 4 230-145 4Z',rust)+
      p('M42 163L32 164v31h10zm0 183H31v32h10Z',blackRed)+
      p('M64 197l89-3 2 59-92 2Z','#eddec1')+line('M80 212l56-2M80 233l20-1m12-1 26-1M83 240h31',1.5)+
      dot(163,308,7,brass,ink)+line('M163 305v5',2)+
      line('M79 295h55m-55 11h55m-28 0v36',5,'#f0d3ac')+
      p('M-2 414l206-4 1 38 9 6v17l-226 4v-18l10-11Z',coal)+line('M-10 458l221-4M4 447l191-4',2)+hatch(6,417,8,4,20)+
      line('M180 49l5 114M189 177v52M121 407l24-1',1.8,'#ef926d'))
  }


  function lamp(day){
    return at(530,509,
      shadow(0,13,90,13)+
      line('M-32 2Q-132-36-138 10T-176 41q-14-6-12-17',4)+
      p('M-61 4l12-13 95-3L60 2l-2 8-117 2Z',coal)+
      p('M-9-12l4-78-35-60 9-3 41 59-4 82Z',brass)+
      line('M-2-20l3-76-33-52',1.2)+dot(1,-93,11,coal,ink)+dot(1,-93,4,brass)+
      p('M-39-140Q-42-184 3-191l43-1 4 7-43 6q-37 8-38 38Z',brass)+
      line('M108-150v66',1.8)+dot(108,-84,4,brass,ink)+
      p('M-13-121Q-29-197 52-203q71-9 79 62Z','#385854',3)+
      p('M-16-124c19-12 120-25 149-18l2 12-151 17Z',day?cloud:pale,2.6)+
      line('M-1-150q2-22 31-37m8-2 22-4',2.3,'#8d9d83')+
      (day?'':oval(66,-126,34,7,'#fff1be',0)))
  }
  function desk(s){
    return p('M381 557l685-4 1 280-693 5Z',wood)+
      p('M390 611L1048 614 1046 779 389 778Z',dark)+
      p('M408 625L1033 630 1030 771 401 765Z','#70483e')+
      flat('M410 627l622 4-53 30-571 9Z','#4f3638')+
      line('M836 635v129M620 641l-3 124M520 685l77 1M809 728l-92 1m-11 1h-15m216 15 112-2',1.7)+
      p('M440 464L993 466l94 102-738 5Z',lit,3)+
      p('M349 572l737-4 1 29-738 5Z','#7b4d40',3)+
      line('M350 584l732-5M361 593l185-2m18 0h27M418 490l593-1M389 524l646-2M469 560l151-2m296-57 64 1M767 482h74',1.65)+
      (s.sent?'':flat('M523 392L654 373 907 550 687 572 420 547Z','#ffcf735a'))+
      lamp(s.sent)+
      at(925,499,
        shadow(13,19,48,7)+p('M-24 11l3-30 9-7-1-14 34-1 1 13 8 8 4 32-7 8-46 2Z',coal)+
        p('M-17-39v-8l42 1v8Z',brass)+p('M-14-9h32v20H-14Z',cloud,1.4)+line('M-8-4h14m-14 5 18 1',1)+
        p('M7-52Q29-145 90-164L75-129l-15 11 10-3q-8 25-32 38l8-2Q32-68 7-52Z','#ddd8c1')+
        line('M2-41q42-79 83-116M28-85l-1-13m16-11v-17m-13 37 16-11',1.4))+
      (s.letter?'':at(712,529,shadow(-1,5,101,22)+
        p('M-76-31l163 6 6 48-193-4Z',white)+flat('M-98 19l87-24 100 28Z','#d2bba2')+
        p('M-76-31L0 4l87-29Z','#fff4d6',2)+oval(0,1,17,10,red,2)+oval(0,0,10,6,rust,1.4)+line('M-5 0L0-3 6 0 1 3Z',1.3,pale),1,-4))
  }
  const mothAt=(x,y,k,tilt=0)=>at(x,y,`<g stroke="${ink}" fill="none">${tideArt.moth}</g>`,k,tilt)
  function office(s){
    const day=s.sent
    return flat('M0 0H1440V810H0Z',day?'#ae9380':'#535e72')+
      flat('M0 0l88 0 2 421 292 1 2 277H0ZM1092 0h348v703h-114l-12-511Z',day?'#8b7871':'#444e62')+
      p('M0 461L1440 465V696H0Z',day?'#796059':'#354154')+
      repeat(25,i=>line(`M${7+i*60} 474l${i%3-1} 209`,1.4))+
      p('M-5 451l1449 4v17L-4 468Z','#393744')+
      p('M-1 681l1444-1v138H-1Z',day?'#6d5351':'#36313b')+
      repeat(13,i=>line(`M${45+113*i} 682l${(i-6)*22} 132`,1.8))+line('M0 735l1440 1M0 794l1440 2',2)+
      line('M-12 57Q78 148 174 89T446 24M990-3Q1114 102 1438 62',3.6)+
      line('M-13 65Q78 166 175 99m772-119Q1158 175 1445 69',1.35)+
      at(1072,181,p('M-36-52l81 4-2 104-81 2Z','#d1c2a8')+dot(3,-43,4,ink)+
        line('M-27-28l44 4m-44 9 55 4m-54 3 46 4M-26 0l52 5m-52 2 22 2M1 36l32 1',1.15)+oval(-7,30,16,13,'none',1.4,rust),.88,-8)+
      pane(day)+
      (day?flat('M479 446L1012 447 1403 810 8 810Z','#ffdfa42b'):'')+
      mailRack(s)+postBox(day)+desk(s)+
      (!day?mothAt(1171,113,1.22,-24):'')
  }

  function pier(s){
    const low=s.low
    const shore=flat('M-4 442q381 22 695-5l749 23v155H-4Z','#8e807f')+
      flat('M-2 447Q223 468 525 449L245 487l-213 1ZM1400 456l-306 41-149-8 307-31ZM720 456c-377 41 212 36-43 95l-139 18 161-4c375-79-277-67 44-109Z','#b8bab6')+
      line('M36 483l131 2 157-24M585 561l31-8 103-17M770 505l135-6m105 2 55-3 60 3M312 540l173-9',2,'#dfbfab')+
      repeat(31,i=>at(443+(i*37%541),447+(i*29%115),flat('M-11 0l8-4 13 4z',smoke),.4+(i%5)*.28))
    const boards=p('M0 581L1440 579V811H0Z','#785954')+
      repeat(5,i=>line(`M0 ${591+i*i*12}L1440 ${588+i*i*12}`,2.3))+
      repeat(22,i=>line(`M${20+(i*207)%1431} ${619+(i*51)%180}l${14+(i*31)%99} -1m7 0h9`,1.35,coal))+
      line('M650 638l-10 59m-88 0-28 81m571-144 31 57m-718-99-12 43m475 142 2 34M881 589l2 12',2.2)
    const posts=[-14,446,1010,1445].map((x,i)=>at(x,581,
      p('M-22-124l45-1 4 133L-26 9Z',dark)+oval(0,-125,23,6,'#977360')+
      line('M15-105l-1 84M7-26l-1 21M-18-64l1 30',1.7)+
      p('M-26-103l51 1v22l-51-4Z','#9f8268')+hatch(-18,-101,8,5.6,17))).join('')
    const rope=line('M-5 486Q188 605 446 493Q686 576 1010 491Q1218 597 1454 477',9)+line('M-5 485Q188 604 446 492Q686 575 1010 490Q1218 596 1454 476',4.3,'#b09776')
    const scope=at(281,293,shadow(13,425,185,15)+
      p('M-17 51l-110 380 18 3L7 81l119 339 19-1L23 50Z',wood,3)+
      p('M-12 72h29l-2 274-21 2Z',dark)+
      line('M-4 83l-98 320M23 96l106 307M-62 313l70-32 85 29',2)+
      p('M-29 37h62l-1 38h-61Z',brass)+p('M-12-24h25l4 68h-31Z',coal)+
      g('rotate(-18)',
        p('M-180-12l65 1v25l-65 1Z',s.mounted?'#7295ab':smoke)+
        p('M-191-21h17l1 44h-18Z',coal)+p('M-126-25L41-30 44 26-125 24Z',brass)+
        p('M-4-35l182-5-2 73L-5 34Z','#aec0b0')+
        p('M1-32l163-6-1 69-160 2Z','#bd9259')+
        flat('M3 12l159 1v16L4 30ZM-123 8l115 2v12l-116-1Z','#8c694e')+
        p('M-17-42h18v83h-19zm174-4h22v84h-22zM-121-26h15v52h-15Z',coal)+
        line('M17-23l62-3m10 0 51-1M-94-15h35',3,'#debc7f')+
        oval(180,-4,10,42,'#32445b')+line('M183-29l2 23',2,'#9fb2b2'))+
      dot(0,4,22,coal,ink)+dot(0,4,13,brass,ink)+line('M-4 0L4 8',3))
    const bell=at(1205,227,shadow(99,437,77,13)+
      p('M102-164l39-4 15 602-51 3Z',wood)+
      p('M107-142l-87 90-14-10 94-100Z',dark)+
      p('M-45-172l227-3 1 23-229 6Z','#9b7158')+line('M-26-159l118-2m44 84 8 368M121 347l2 69')+
      line('M0-151v52',7)+p('M-13-86q-3-33 14-34 20 2 15 34',brass)+
      p('M-78 35C-35-4-70-90 1-90C56-92 54-22 64 19L82 39Z',brass,3)+
      flat('M18-84Q37-74 47 14l22 20H9q21-39 9-118Z','#91623e')+
      line('M-52 16h111M-15-79q-24 12-23 44',3)+
      dot(2,51,13,coal,ink)+p('M-82 29l162-2 6 19-170 4Z','#c49b64')+
      line('M3 58q-7 38 4 81',7,ink)+line('M3 58q-7 38 4 81',3,'#dcab77')+dot(7,143,9,rust,ink)+
      p('M0 148l-5 29 26-4-10-27Z',rust),1,low?2:0)
    return sky(-30,725,.91,912)+ (low?shore:'')+boards+rope+posts+scope+bell+
      (s.boat||low?'':shadow(692,704,119,10)+paperBoat(686,663,1.09))
  }


  // Each plant has its own stem curve, leaf silhouettes and spacing.
  function leaf(x,y,r,k=1,tone='#4c6965'){
    return at(x,y,p('M0 0C-29-22-21-71-3-115 11-76 36-41 17-13Q9-4 0 0Z',tone,1.65)+
      line('M0 6Q-5-51-3-88M0-38l10-24M-2-23l-11-20',1.05),k,r)
  }
  function green(s){
    const iron='#3d515a',darkLeaves='#344c4e'
    const frame=flat('M0 0H1440V810H0Z','#414e57')+
      sky(-46,1077,.56,931)+
      flat('M0 0H1440V578H0Z','#77a49e33')+
      repeat(7,i=>at(-61+i*260,0,p('M0-10L19-8 17 590H-2Z',iron,2)+line('M7 1l-2 563',1.25,'#819697')))+
      p('M0 108l1440-5v14L0 122ZM0 357l1440-3v9L0 367Z',iron)+
      p('M0 0l167 0L0 185ZM1270 0h170v166Z',iron)+
      p('M0 540l1440-8v250H0Z','#465157')+p('M0 534l1440-2v21L0 555Z',iron)+
      p('M0 717H1440V810H0Z','#41434b')+
      line('M200 717l-55 93M413 717l-34 93m735-88 51 89M0 760h1440',1.6)+
      glass('M859 122l68-1-76 229-66 2ZM940 121l14 1-76 229-15 1Z',.055)
    const stalks=at(8,542,
      line('M-5 5Q70-48 80-241Q87-399 175-491M33-208Q55-314 3-410M66-124Q139-295 284-378',4)+
      leaf(61,-96,-23,1.57)+leaf(78,-148,34,1.32,darkLeaves)+leaf(75,-234,-26,1.23)+
      leaf(89,-312,48,1.62)+leaf(102,-351,-18,1.24,darkLeaves)+leaf(154,-453,68,1.09)+
      leaf(189,-308,9,1.21)+leaf(247,-355,85,1.14,darkLeaves)+leaf(37,-177,-64,1.57)+
      leaf(67,-18,75,1.36,darkLeaves)+leaf(18,-23,18,1.52)+leaf(65,-61,-25,1.17,darkLeaves))
    const vine=at(1220,0,line('M37-2q-70 91 21 154 134 92 44 180M-27-21q-94 74-26 182Q-12 214-78 281',3)+
      leaf(4,62,232,.92)+leaf(21,123,95,1.11,darkLeaves)+leaf(95,180,227,.93)+leaf(137,217,64,1.07)+leaf(122,305,236,1,darkLeaves)+
      leaf(-62,132,232,.7)+leaf(-77,73,130,.83,darkLeaves)+leaf(-53,159,114,.74)+leaf(-52,244,213,.77)+
      leaf(-45,234,151,.62,darkLeaves)+leaf(-68,272,200,.91))
    const pot=at(383,588,p('M-33-12Q-55-119-52-144M12-9Q49-84 27-193','none',3)+
      leaf(-19,-68,-9,1.3)+leaf(-13,-28,-61,1.45)+leaf(25,-88,47,1.45,darkLeaves)+
      leaf(22,-120,7,1.46)+leaf(-43,-117,-44,1.57,darkLeaves)+
      p('M-90-17H66L42 122H-61Z',wood)+p('M-98-23l171-3 1 30-172 4Z',lit))
    const can=at(226,428,
      p('M-64 30C-183 19-146-97-66-64l1 12C-144-81-153 8-64 14Z',brass)+
      p('M-43-63C-84-195 71-198 54-65L38-62C55-182-66-172-28-63Z',brass)+
      p('M53 7L162-103l11 7L66 52Z',brass)+p('M150-91l23-23 24 22-34 16Z','#c6af7c')+
      oval(185,-103,21,8,brass).replace('<ellipse','<ellipse transform="rotate(43 185 -103)"')+
      line('M179-110l1 1m9 6 1 1m-5-1v1m8 4v2',2.2)+
      p('M-74-63H68L74 45Q4 61-77 47Z','#b68b57')+
      flat('M-74-52l26 1 1 96h-28Z','#8a6249')+
      p('M-79-70Q-25-87 72-70l-3 14q-72 9-147 0Z','#d5ad6c')+
      oval(-6,-72,48,5,coal)+line('M-77 38q81 11 148-1M-65-16l3-23',1.6)+hatch(49,19,4,5,15))
    const pedestal=at(220,487,shadow(0,239,117,14)+
      p('M-76 12l-12 221h21l16-223m91-1 23 219 20-1L66 4Z',wood)+p('M-80 139h149v16l-149 1Z',dark)+
      p('M-106-13l203-4 7 30-208 6Z',lit))
    const table=at(719,521,shadow(12,230,291,17)+
      p('M-215 0v222h22l6-169 382-4 10 174h22l-3-226Z',dark)+
      p('M-232 4l470-2-1 108-467 5Z',wood)+
      p('M-243-8l30-25 417-2 47 28 1 25-496 2Z',lit)+
      p('M-244-5H252L252 17l-496 1Z',dark)+
      p('M-108 33l219-3 2 61-223 2Z','#99634e')+
      line('M-90 81l57-2m49-1 67 1m56-25 47-1',1.55)+dot(0,61,11,brass,ink)+dot(-2,58,3,pale))
    const dome=at(719,503,
      oval(0,0,167,23,dark)+p('M-167-17l332 1 2 17Q4 34-166 3Z',dark)+oval(0,-15,167,21,wood)+oval(0,-15,152,14,coal)+
      (s.freed?'':p('M-147-12l3-190C-144-398 135-397 143-213l4 200q-129 19-294 1Z','#b3cbbb24',3)+
      glass('M-129-151L-129-212Q-126-291-52-322Q-111-277-108-200V-158ZM-125-142l10-12v22l-10 9Z',.36)+
      line('M117-223q9 28 5 115m0 24 1 30',2,'#e4dcc1')+
      oval(0,-356,17,12,brass)+p('M-25-340l14-11h20l18 12Z',dark)+
      mothAt(-126,-302,2.54)+line('M-116-12q115 11 206 3',1.2,cloud)))
    const basin=at(1206,433,shadow(1,294,160,18)+
      p('M-97 296l2-28 56-27 15-162 53-3 6 161 58 25v33Z','#a29986')+
      flat('M9 87l20-2 7 158 54 21-76 1-15-23Z','#746f6b')+
      p('M-140 12Q-108 93-6 96 105 96 141 10Z','#a49c89')+
      p('M-147-4h298v21q-121 45-297 3Z','#c6b699')+oval(2,0,149,23,'#d6c8ab')+
      oval(3,0,131,15,s.poured?'#657f83':'#625d60')+
      (s.poured?oval(44,0,25,9,white,0):'')+
      line('M-88 269l173-2m-118-28 58-3M-12 93l4 15-10 14m-89-89 8 11-1 10',2.2)+hatch(68,40,6,4,19))
    const front=at(1444,732,leaf(0,-4,-26,2.58,darkLeaves)+leaf(-40,10,-72,2,'#263e44')+leaf(-33,-6,-12,2.27)+leaf(-21,-76,-69,1.7)+leaf(-25,30,-82,2.5))
    return frame+stalks+vine+pot+pedestal+(s.can?'':can)+table+dome+basin+front
  }
  return {
    draw(s){return wrap(s.zone===0?office(s):s.zone===1?pier(s):green(s))},
    throughGlass(){return wrap(sky(-30,725,.91,912),'565 117 320 320')},
    specimen(){return wrap(green({}),'561 153 316 346')}
  }
})()
