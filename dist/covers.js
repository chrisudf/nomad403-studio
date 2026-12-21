// Scalable, language-neutral cover illustrations for Selected work.
function projectArt(kind) {
  const repeat = (count, draw) => Array.from({length:count},(_,i)=>draw(i)).join('')
  const scene = (light,dark,drawing) => `<svg viewBox="0 0 1000 516" aria-hidden="true" preserveAspectRatio="xMidYMid slice" font-family="Helvetica Neue, Arial, sans-serif">
  <defs>
    <radialGradient id="${kind}-bg" cx=".47" cy=".44" r=".75"><stop stop-color="${light}"/><stop offset="1" stop-color="${dark}"/></radialGradient>
    <pattern id="${kind}-grid" width="52" height="52" patternUnits="userSpaceOnUse"><path d="M52 0H0V52" stroke="white" stroke-opacity=".075" fill="none" stroke-width="2"/></pattern>
  </defs>
  <rect width="1000" height="516" fill="url(#${kind}-bg)"/><rect width="1000" height="516" fill="url(#${kind}-grid)"/>
  ${drawing}</svg>`
  if(kind==='filing') return scene('#573797','#100a24',`
    <defs>
      <linearGradient id="sheet" x2=".6" y2="1"><stop stop-color="#fffdff"/><stop offset="1" stop-color="#ad98ff"/></linearGradient>
      <linearGradient id="lens" x2=".4" y2="1"><stop stop-color="#e5d9ff"/><stop offset=".29" stop-color="#7056c1"/><stop offset=".52" stop-color="#3f2887"/><stop offset=".83" stop-color="#efeaff"/><stop offset="1" stop-color="#987dfa"/></linearGradient>
      <linearGradient id="beam"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".52" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <filter id="haze" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="13"/></filter>
      <clipPath id="glass"><circle cx="621" cy="258" r="132"/></clipPath>
    </defs>
    <g transform="rotate(-10 480 280)" fill="#27194f">
      ${repeat(3,i=>`<rect x="${154+31*i}" y="${106-16*i}" width="478" height="592" rx="16" fill="#271944" fill-opacity=".72" stroke="#a088f8" stroke-width="2"/>`)}
      <rect x="247" y="58" width="478" height="572" rx="14" fill="url(#sheet)"/>
      <text x="290" y="124" font-size="24" font-weight="600" letter-spacing="5">FORM</text>
      <text x="282" y="234" font-weight="700" font-size="116" letter-spacing="-7">10-K</text>
      <path d="M290 261H682" stroke="#241144" stroke-width="3"/>
      ${repeat(11,i=>`<rect x="290" y="${289+i*22}" width="${[382,355,395,308][i%4]}" height="7" rx="2" opacity=".46"/>`)}
    </g>
    <path d="M721 356l132 125" stroke="#120926" stroke-width="56" stroke-linecap="round"/>
    <path d="M718 349l131 125" stroke="url(#lens)" stroke-width="47" stroke-linecap="round"/>
    <circle cx="621" cy="258" r="155" fill="#150838" opacity=".58" filter="url(#haze)"/>
    <g clip-path="url(#glass)">
      <circle cx="621" cy="258" r="133" fill="#291651"/>
      <g transform="rotate(-10 621 258)">
        ${repeat(9,i=>`<rect x="460" y="${128+31*i}" width="${i%3===0?230:320}" height="10" rx="3" fill="#b2a4f4" opacity=".38"/>`)}
        <rect x="468" y="212" width="301" height="74" rx="5" fill="#8956ff"/>
        <path stroke="white" stroke-width="11" d="M505 233h222M505 265h150"/>
      </g>
    </g>
    <circle cx="621" cy="258" r="139" fill="none" stroke="url(#lens)" stroke-width="19"/>
    <circle cx="621" cy="258" r="130" fill="none" stroke="#d9d0ff" stroke-width="3"/>
    <path d="M70 330H931" stroke="#9f6eff" stroke-width="32" filter="url(#haze)"/>
    <path d="M70 330H931" stroke="url(#beam)" stroke-width="4"/>
    <path d="M102 211V160H153M887 211V160H836M102 349V400H153M887 349V400H836" fill="none" stroke="#ddceff" stroke-width="3"/>
  `)
  if(kind==='tax') return scene('#884520','#1c120e',`
    <defs>
      <linearGradient id="folder" x2=".3" y2="1"><stop stop-color="#ffd891"/><stop offset=".3" stop-color="#ffb24d"/><stop offset="1" stop-color="#ed6f1e"/></linearGradient>
      <linearGradient id="paper" x2=".1" y2="1"><stop stop-color="#fffdf6"/><stop offset="1" stop-color="#b9a58a"/></linearGradient>
      <pattern id="rib" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0V5" stroke="#4b2606" opacity=".18" stroke-width="1.7"/></pattern>
    </defs>
    <g transform="rotate(7 515 308)">
      <path d="M201 520V145Q201 125 222 125H374L430 167H764Q786 167 786 191V535" fill="#ff8c2c" stroke="#ffb240" stroke-width="4"/>
      <g transform="rotate(-21 481 327)"><rect x="281" y="55" width="395" height="406" rx="11" fill="url(#paper)"/>
        ${repeat(6,i=>`<path d="M315 ${97+i*26}h310" stroke="#947d64" stroke-width="6"/>`)}
      </g>
      <g transform="rotate(-9 493 348)">
        <rect x="296" y="35" width="422" height="408" rx="8" fill="#fff9e9"/>
        <text x="335" y="101" fill="#412718" font-weight="bold" font-size="33" letter-spacing="-1">2025 / 26</text>
        ${repeat(4,i=>`<path d="M336 ${131+i*28}h210m65 0h65" stroke="#8e755a" opacity=".74" stroke-width="9"/>`)}
      </g>
      <path d="M211 572L146 236Q140 212 167 212H403Q421 212 435 226L467 257H800Q820 257 824 279L878 570Z" fill="url(#folder)" stroke="#ffdc8e" stroke-width="4"/>
      <path d="M211 572L146 236Q140 212 167 212H403Q421 212 435 226L467 257H800Q820 257 824 279L878 570Z" fill="url(#rib)"/>
      <g transform="translate(242 312) skewX(10)" fill="#331809">
        <text y="97" font-size="126" font-weight="bold" letter-spacing="-8">TAX</text>
        ${repeat(55,i=>`<rect y="124" x="${i*5}" width="${1+(i*7%4)}" height="31"/>`)}
      </g>
      <g transform="translate(690 358) rotate(-17)">
        <circle r="83" fill="#2c170a"/><circle r="73" fill="none" stroke="#ffb24d" stroke-width="2"/>
        <path d="M-39 -1L-10 28 40 -25" stroke="#ffc165" stroke-width="15" fill="none"/>
      </g>
    </g>
  `)
  if(kind==='rate') return scene('#144cc2','#040e26',`
    <defs>
      <linearGradient id="arc"><stop stop-color="#67f7ff"/><stop offset="1" stop-color="#fcffff"/></linearGradient>
      <radialGradient id="dot"><stop stop-color="#6cfaff"/><stop offset="1" stop-color="#41dbff" stop-opacity="0"/></radialGradient>
    </defs>
    <g fill="none" stroke="#8abfff">
      ${repeat(4,i=>`<circle cx="500" cy="443" r="${350+36*i}" opacity=".18"/>`)}
      <path d="M159 443A341 341 0 0 1 841 443" stroke-width="21" opacity=".3"/>
      <path d="M159 443A341 341 0 0 1 741 202" stroke="url(#arc)" stroke-width="21"/>
      ${repeat(81,i=>`<path transform="rotate(${(i-40)*2.25} 500 443)" d="M500 68v-${i%8===0?30:13}" stroke="${i<=60?'#c7ffff':'#81adff'}" stroke-width="${i%8===0?4:2}"/>`)}
    </g>
    <circle cx="741" cy="202" r="72" fill="url(#dot)"/><circle cx="741" cy="202" r="19" fill="white"/>
    <g text-anchor="middle" fill="#efffff">
      <path d="M462 245V214L500 184 538 214V245H511V224H489V245Z" fill="none" stroke="#96faff" stroke-width="7" stroke-linejoin="round"/>
      <text x="494" y="374" font-size="121" font-weight="600" letter-spacing="-6">5.89%</text>
      <text x="500" y="437" font-family="monospace" font-size="26" letter-spacing="5" fill="#9cf6ff">${t('HOME LOAN','住房贷款')}</text>
    </g>
  `)
  if(kind==='copilot') return scene('#a62a68','#230a1a',`
    <defs>
      <linearGradient id="tag" x2=".5" y2="1"><stop stop-color="#fff6fa"/><stop offset="1" stop-color="#ffb3d1"/></linearGradient>
      <linearGradient id="spark" x2=".6" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#ff7fb4"/></linearGradient>
    </defs>
    <g transform="rotate(-8 330 280)">
      <path d="M150 148L236 74Q250 62 268 62H470Q492 62 492 84V500Q492 522 470 522H172Q150 522 150 500Z" fill="#5c1439" transform="translate(16 18)" opacity=".7"/>
      <path d="M150 148L236 74Q250 62 268 62H470Q492 62 492 84V500Q492 522 470 522H172Q150 522 150 500Z" fill="url(#tag)"/>
      <circle cx="254" cy="130" r="19" fill="#5c1439"/>
      <path d="M254 130Q190 20 60 40" fill="none" stroke="#ffd3e5" stroke-width="5"/>
      <g fill="none" stroke="#a62a68" stroke-width="10" stroke-linejoin="round" stroke-linecap="round">
        <path d="M242 262H400L416 440H226Z"/><path d="M282 292V244Q282 202 321 202T360 244V292"/>
      </g>
    </g>
    <g>
      <rect x="560" y="116" width="350" height="284" rx="22" fill="#2b0c1f" stroke="#ff9cc6" stroke-width="3"/>
      <rect x="594" y="154" width="176" height="20" rx="6" fill="#fff"/>
      ${repeat(5,i=>`<rect x="594" y="${204+i*31}" width="${[280,262,284,238,132][i]}" height="11" rx="4" fill="#ffb3d1" opacity="${i===4?1:.55}"/>`)}
      <path d="M740 318V346" stroke="#fff" stroke-width="5"/>
    </g>
    <path d="M900 52Q908 108 964 116 908 124 900 180 892 124 836 116 892 108 900 52Z" fill="url(#spark)"/>
    <path d="M820 44Q824 68 848 72 824 76 820 100 816 76 792 72 816 68 820 44Z" fill="#ffc1da"/>
  `)
  if(kind==='cgt') return scene('#0d6f68','#04191a',`
    <defs>
      <linearGradient id="ledger" x2=".3" y2="1"><stop stop-color="#f7fffc"/><stop offset="1" stop-color="#a5dccd"/></linearGradient>
    </defs>
    <g transform="rotate(6 640 280)">
      <rect x="452" y="72" width="412" height="520" rx="14" fill="#06302f" opacity=".7" transform="translate(16 18)"/>
      <rect x="452" y="72" width="412" height="520" rx="14" fill="url(#ledger)"/>
      <text x="488" y="146" font-size="52" font-weight="700" letter-spacing="-2" fill="#0a3b38">CGT</text>
      <path d="M488 174H828" stroke="#0a3b38" stroke-width="4"/>
      ${repeat(7,i=>`<rect x="488" y="${204+i*42}" width="${[128,96,142,110,88,134,102][i]}" height="12" rx="4" fill="#0a3b38" opacity=".5"/><rect x="${[716,738,704,728,748,712,734][i]}" y="${204+i*42}" width="${[112,90,124,100,80,116,94][i]}" height="12" rx="4" fill="${i===1||i===4?'#e2533f':'#0c8a74'}"/>`)}
    </g>
    <g fill="none" stroke-linecap="round">
      <path d="M96 392L176 312 238 350 330 214 408 262" stroke="#04191a" stroke-width="26" opacity=".45"/>
      <path d="M96 392L176 312 238 350 330 214 408 262" stroke="#7dffdc" stroke-width="11" stroke-linejoin="round"/>
    </g>
    ${[[176,312],[330,214]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17" fill="#04191a" stroke="#fff" stroke-width="7"/>`).join('')}
    <path d="M176 340V440H330V242" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/>
    <text x="96" y="150" font-family="monospace" font-size="40" letter-spacing="2" fill="#b9fff0">USD → AUD</text>
  `)
  throw new Error('Unknown project illustration: '+kind)
}
