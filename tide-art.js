'use strict'
// Pen-and-ink pieces shared by the inventory, the letter and the puzzles.
const tideArt=(()=>{
  const ink='#202534',paper='#e9dec0',red='#ae4037',brass='#bb8b56',teal='#536b80'
  const wrap=(body,box='0 0 100 100',w=2.2)=>`<svg viewBox="${box}" fill="none" stroke="${ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${body}</svg>`
  const wing=`<path fill="#f6efda" d="M49 45C34 30 26 22 7 25 4 38 19 56 29 55 19 63 35 72 31 90 44 76 42 65 50 54"/>
    <path stroke-width=".8" d="M49 47Q17 25 7 29M49 50Q20 39 9 34M50 53 28 55M46 53Q36 58 30 66M43 54Q37 66 36 75M40 44Q26 34 14 46M29 54Q33 50 35 48"/>
    <path fill="#95a4b1" d="M50 45Q27 16 7 25q18 1 43 23Z"/>
    <circle fill="${red}" cx="29" cy="38" r="4.2"/><circle stroke="none" fill="${paper}" cx="29" cy="38" r="1.5"/>
    <circle fill="${red}" cx="36" cy="60" r="3.7"/><path fill="#95a4b1" d="M50 43Q48 30 34 20q11-1 16 23Z"/>`
  const moth=`<g stroke-width="1.35">${wing}<g transform="translate(100 0) scale(-1 1)">${wing}</g>
    <path fill="#cbbaa3" d="M50 41q-7 1-3 13l3 13 3-13q4-12-3-13Z"/><path stroke-width="1" d="M47 53h6m-5 4h4m-4 4h4"/></g>`
  const stamps=`<path d="M14 8h72v84H14Z" fill="#ebe5d8" stroke-dasharray="4 3"/><path d="M20 14h60v72H20Z" fill="${red}"/><path d="M23 17h54v66H23Z" stroke="#dac495" stroke-width="1.2"/><circle cx="50" cy="46" r="24" fill="${teal}" stroke="${paper}"/><g transform="translate(17 15) scale(.66)">${moth}</g><path stroke="${paper}" d="M31 76h38"/>`
  const pieces={
    letter:`<g transform="rotate(-9 50 50)"><rect fill="${paper}" x="6" y="21" width="88" height="58" rx="2"/><path d="M7 78 46 46Q50 42 54 46L93 78M7 22 46 54Q50 57 54 54L93 22" fill="#f6efdc"/><circle fill="${red}" cx="50" cy="54" r="11"/><path stroke="#ec9158" d="m45 54 5-5 5 5-5 5Z"/></g>`,
    boat:`<path fill="#dcc8a6" d="M8 33 47 45 93 28 78 70 25 76Z"/><path fill="#faf3e2" d="M27 55 47 19 73 52M8 33 78 70 25 76ZM93 28 25 76 78 70Z"/><path d="m47 19 4 36 27 15" stroke-width="1.4"/>`,
    lens:`<circle cx="50" cy="50" r="39" fill="#7b4924"/><circle cx="50" cy="48" r="38" fill="${brass}"/><circle cx="50" cy="48" r="31" fill="${teal}"/><path d="M27 40Q31 24 50 24M60 72l10-8" stroke="#ffffce" stroke-width="3"/><path d="M49 33 53 44 64 48 53 52 49 63 45 52 34 48 45 44Z" fill="${paper}"/>`,
    can:`<path fill="${brass}" d="M25 42C11 4 56 3 57 37L51 38C48 11 19 16 31 40ZM62 59 86 30 90 34 64 77M10 67Q-6 43 21 43V49Q2 48 14 64Z"/><path fill="${brass}" d="M14 42Q41 34 66 42V79Q54 88 14 82Z"/><path fill="#d6b47a" d="M12 39Q39 29 67 39v6q-25 7-55 0ZM10 78q30 4 58-1v6q-20 6-58 1ZM79 32Q79 24 88 21L98 33Q94 41 88 40Z"/><path stroke-width="1" d="M21 50v25M25 50v24M57 50v23M61 50v23M37 36v-6h7v6M88 27l3 4"/>`,
    drop:`<path d="M50 10Q39 31 22 54A30 30 0 1 0 77 53Z" fill="#93b3c3"/><path d="M32 60Q29 73 44 77" stroke="#fff5c7" stroke-width="5"/>`,
    moth,stamp:stamps,
    bell:`<path fill="${brass}" d="M44 21C25 24 30 51 18 61H82C69 49 77 23 56 21M43 21V11H57V21ZM15 61H85V69H15ZM43 69a7 7 0 0 0 14 0Z"/><path d="M28 55H72M39 26Q35 31 35 40M49 77v19" stroke-width="3"/>`
  }
  const symbols=[
    '<path d="M50 9V22M50 78V91M9 50H22M78 50H91M21 21l9 9M70 70l9 9M21 79l9-9M70 30l9-9"/><circle cx="50" cy="50" r="20"/>',
    '<path d="M64 15C2 6 3 94 64 85Q21 50 64 15Z"/><path d="m69 30 3 12 12 3-12 3-3 12-3-12-12-3 12-3Z" fill="currentColor" stroke="none"/>',
    '<path d="M24 70Q7 23 81 13Q86 91 24 70ZM15 86 62 34M33 65H52M43 54V40"/>',
    '<path d="M50 10 24 53a28 28 0 1 0 52 0ZM32 59Q31 73 43 75"/>'
  ]
  const phases=['<path d="M50 16a34 34 0 0 0 0 68Z" fill="currentColor"/>','<circle cx="50" cy="50" r="30" fill="currentColor"/>','<path d="M50 16a34 34 0 0 1 0 68Z" fill="currentColor"/>']
  const black=(shape)=>wrap(`<g stroke="currentColor" stroke-width="5">${shape}</g>`)
  const glyphs={
    exit:'<path d="M4 21h17M6 21V3h12v18M6 3l8 3v15m-3-8h.2"/>',
    eye:'<path d="M1 12Q12-3 23 12 12 27 1 12Z"/><circle cx="12" cy="12" r="4"/>',
    mute:'<path d="M4 9h3l5-5v16l-5-5H4Zm12 1 5 5m-5 0 5-5"/>',
    sound:'<path d="M4 9h3l5-5v16l-5-5H4Zm12-1q4 4 0 8m3-11q7 7 0 14"/>',
    hint:'<path d="M7 8a5 5 0 1 1 8 4c-2 1-3 2-3 4m0 4v.1"/><circle cx="12" cy="20" r=".6"/>',
    restart:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>',
    left:'<path d="m15 4-8 8 8 8"/>',right:'<path d="m9 4 8 8-8 8"/>',
    close:'<path d="m5 5 14 14M5 19 19 5"/>',
    bag:'<path d="M3 7h18v13H3ZM8 7V4h8v3M3 11l9 3 9-3M12 12v4"/>'
  }
  return {
    item:k=>wrap(pieces[k]), moth,
    phase:n=>black(phases[n]+'<circle cx="50" cy="50" r="35"/>'),
    sign:n=>black(symbols[n]),
    mark:id=>wrap('<g stroke="currentColor">'+glyphs[id]+'</g>','0 0 24 24',1.65),
    dots:n=>`<span class="tm-dots" aria-label="${n}">${'<i></i>'.repeat(n)}</span>`,
    disc(turns){
      // Concentric sections of the same drawing rotate independently.
      return wrap(`<defs>
        ${[48,33,18].map((r,i)=>`<clipPath id="moon-ring-${i}"><circle cx="50" cy="50" r="${r}"/></clipPath>`).join('')}
        </defs><circle cx="50" cy="50" r="49.5" fill="#ba925b" stroke-width=".6"/>
        ${turns.map((n,i)=>`<g clip-path="url(#moon-ring-${i})">
          <g style="transform:rotate(${n*90}deg)" class="tm-segment">
          <rect width="100" height="100" fill="#4f6979"/><circle cx="50" cy="50" r="39" fill="#aa9474" stroke="${paper}" stroke-width=".5"/>
          <path d="M50 0V20M48 5l2-2 2 2m-4 14 2-2 2 2" stroke="#fff2c4" stroke-width="1.5"/>
          <g transform="translate(3 0) scale(.94)">${moth}</g>
          </g></g><circle cx="50" cy="50" r="${[48,33,18][i]}" stroke="#202534" stroke-width=".65"/>`).join('')}`)
    }
  }
})()
