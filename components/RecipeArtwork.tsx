import type { RecipeDesign } from "@/lib/recipe-design";

export default function RecipeArtwork({ design, label, compact = false }: { design: RecipeDesign; label: string; compact?: boolean }) {
  const { art, ink, accent, to } = design;
  return (
    <div className={`recipe-artwork${compact ? " is-compact" : ""}`} data-pattern={design.pattern}>
      <div className="artwork-heading"><span>{design.place}</span><span>MANNA / TABLE</span></div>
      <svg viewBox="0 0 600 380" fill="none" aria-hidden="true" className="dish-illustration">
        <ellipse cx="305" cy="320" rx="185" ry="22" fill={ink} opacity=".09" />
        <circle cx="300" cy="186" r="151" fill="#fffaf0" fillOpacity=".75" stroke={ink} strokeOpacity=".3" />
        <circle cx="300" cy="186" r="132" stroke={ink} strokeOpacity=".18" />
        <circle cx="300" cy="186" r="117" fill={to} fillOpacity=".18" />


        {art === "shippoku" && <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M256 65c-13-14 14-20 3-34m41 27c-17-20 13-26 0-44m41 51c-11-13 13-18 4-31" stroke={ink} strokeWidth="3.5" opacity=".47"/>
          <path d="M248 282v17c0 18 104 18 104 0v-17Z" fill="#38557b" stroke={ink} strokeWidth="4"/>
          <path d="M164 157c2 91 59 141 136 141s134-50 136-141Z" fill="#233653" stroke={ink} strokeWidth="4"/>
          <path d="M182 212c28 48 90 64 145 56 32-5 68-22 88-50-41 47-180 49-233-6Z" fill="#537ca1"/>
          <path d="M204 237c44 48 149 50 192 0" stroke="#ffda94" strokeWidth="3"/>
          <path d="M202 234q16 13 41 20m12 3 10 2" stroke="#b1d3db" strokeWidth="4"/>
          <ellipse cx="300" cy="157" rx="136" ry="86" fill="#fff9e7" stroke={ink} strokeWidth="4"/>
          <ellipse cx="300" cy="157" rx="128" ry="78" stroke="#41698a" strokeWidth="3"/>
          <ellipse cx="300" cy="160" rx="119" ry="69" fill="#cc762d" stroke="#974522" strokeWidth="3"/>
          <path d="M195 145q15-34 75-43m80 3q36 11 48 30m-156 76q41 19 99 7m45-17 11-8" stroke="#ffc75c" strokeWidth="4"/>
          {[
            "M205 172c-20-41 90-57 118-30s-23 69-66 58-32-54 12-47 97 50 128 23",
            "M248 136C297 77 414 125 391 164S306 191 322 156 388 143 370 172 323 215 269 207",
            "M208 170c18 46 98 17 76-18s-93 3-56 26S303 129 347 155C371 169 327 201 282 198",
          ].map((d) => <g key={d}>
            <path d={d} stroke="#ab5c28" strokeWidth="15"/>
            <path d={d} stroke="#ffefbc" strokeWidth="11"/>
            <path d={d} stroke="#fffdf0" strokeWidth="4" transform="translate(0 -2)"/>
          </g>)}
          {[[253,120,-15],[231,167,17]].map(([x,y,r]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${r}) scale(.89)`}>
              <path d="M-24-8 5-19 25-8v21L-4 23l-20-12Z" fill="#edcb88" stroke="#ad6935" strokeWidth="2.5"/>
              <path d="M-23-8-4 3v18l-19-11Z" fill="#fff0ca"/>
              <path d="M-23-8 5-18 24-8-4 3Z" fill="#fffdf0"/>
              <path d="m5 7 5-2m4 5 2-1" stroke="#fff3c3" strokeWidth="3"/>
            </g>
          ))}
          {[[325,121,-22],[344,132,-13],[255,179,22]].map(([x,y,r]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${r}) scale(.89)`}>
              <path d="M-29-7-17-9-9-8 2-10 16-8 28-9 30 7 13 9-6 8-26 10Z" fill="#eda132" stroke="#a04b1f" strokeWidth="2.5"/>
              <path d="m-23-3 8-1m8 3 3-2m7 5 7-1m6-5 6 1" stroke="#ffdf79" strokeWidth="4"/>
            </g>
          ))}
          {[[239,142,24],[263,129,-13],[318,179,-25]].map(([x,y,r]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${r}) scale(.89)`}>
              <rect x="-25" y="-9" width="50" height="18" rx="4" fill="#dfdfb4" stroke="#aa8046" strokeWidth="2"/>
              <rect x="-24" y="-8" width="46" height="11" rx="3" fill="#fffde7"/>
            </g>
          ))}
          {[[263,155,-19],[292,118,27],[326,151,-20],[281,188,19]].map(([x,y,r]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${r}) scale(.89)`}>
              <rect x="-23" y="-7" width="46" height="14" rx="3" fill="#ee5727" stroke={to} strokeWidth="2.5"/>
              <path d="M-17-3H9m5 0h3" stroke="#ff9c43" strokeWidth="3.5"/>
            </g>
          ))}
          {[[279,144,-30],[315,146,15],[292,163,26],[310,166,-17],[298,139,-20],[301,151,40],[255,198,-30],[367,121,35],[232,166,16],[376,188,12]].map(([x,y,r]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${r}) scale(.89)`}>
              <ellipse rx="10" ry="7" stroke="#45652f" strokeWidth="6"/>
              <ellipse cy="-2" rx="10" ry="7" stroke="#a5c84a" strokeWidth="3"/>
            </g>
          ))}
        </g>}
        {art === "jiaozi" && <g strokeLinecap="round" strokeLinejoin="round">
          {[[194,145,-63,.9],[198,143,-23,1]].map(([x,y,angle,size]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
              <path d="M-7 17Q-9-5-25-20q-13-9-4-19-10-14 1-20-3-12 10-14 4-12 15-6 9-11 17 0 14-2 14 13 13 7 2 20 7 13-7 19Q10-15 7 17Z" fill="#bdc965" stroke="#707f36" strokeWidth="2.5"/>
              <path d="M-7 17Q-6-9-22-31L-6-20-9-50 0-32 9-60 6-24 23-38Q8-17 7 17Z" fill="#fff1b6"/>
              <path d="M0 9V-68m0 27-19-16M1-48l18-14" stroke="#fff5c5" strokeWidth="3"/>
            </g>
          ))}
          <circle cx="300" cy="186" r="132" fill={to} stroke={ink} strokeWidth="3"/>
          <circle cx="300" cy="186" r="124" stroke="#ffe2a7" strokeDasharray="7 9" strokeWidth="3"/>
          <circle cx="300" cy="186" r="115" fill="#692b44" stroke="#ffdeab" strokeWidth="2"/>
          {[[265,122,-28,.94],[350,132,32,1],[228,190,-61,.97],[374,208,56,.93],[317,187,6,1.11],[273,246,26,1],[339,254,-26,.85]].map(([x,y,angle,size]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
              <ellipse cy="18" rx="41" ry="18" fill={ink} opacity=".5"/>
              <path d="M-49 9Q-42 0-36-14q2-8 11-7 6-10 15-7 8-7 18-1 9-4 16 6 9-1 12 10 6 14 13 20 3 8-13 6C25 34-23 35-36 14Q-52 18-49 9Z" fill={design.from} stroke="#8d5037" strokeWidth="2.6"/>
              <path d="M-44 10Q-33 2-27-5C-3-23 22-18 45 8L35 7C24 33-22 34-34 9Z" fill="#e2b376"/>
              <path d="M-34 6C-21-18 19-24 34 5 28 26-24 30-34 6Z" fill="#ffe6b3"/>
              <path d="M-36-13q-3 11 4 14m7-22q-4 12 4 16m11-23q-4 10 4 16m14-17q5 11-2 17m18-11q4 12-5 16m17-6Q37-4 31 0" stroke="#c08e5b" strokeWidth="2.5"/>
              <path d="M-24 5q8-9 22-10m8 0 5 1" stroke="#fffdf0" strokeWidth="4"/>
            </g>
          ))}
          <g transform="translate(173 265)">
            <circle cy="5" r="46" fill={ink} opacity=".22"/>
            <circle r="44" fill="#fff8e1" stroke={ink} strokeWidth="3"/>
            <circle r="37" stroke={to} strokeWidth="2"/>
            <circle r="31" fill="#60292d" stroke="#c8763b" strokeWidth="3"/>
            <path d="M-25-5q3-13 15-17M18 15l4-6" stroke="#f29855" strokeWidth="3"/>
            <path d="m-16 5 23-17M-9 13 14-8M-6-13 7 15M-11-5 15 7" stroke="#ffdf86" strokeWidth="3"/>
          </g>
        </g>}
        {art === "cioppino" && <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M151 163C153 240 202 289 278 289S403 240 405 163Z" fill="#446378" stroke={ink} strokeWidth="4"/>
          <path d="M179 228q25 41 94 45m14 0 16-2" stroke="#769aa8" strokeWidth="5"/>
          <ellipse cx="278" cy="163" rx="127" ry="87" fill="#fff9e7" stroke={ink} strokeWidth="4"/>
          <ellipse cx="278" cy="163" rx="119" ry="79" stroke="#6c949c" strokeWidth="3"/>
          <ellipse cx="278" cy="166" rx="110" ry="71" fill={to} stroke="#94362a" strokeWidth="3"/>
          <path d="M177 161c18-45 77-64 139-52 41 10 70 32 62 66-7 33-61 56-117 51-54-7-91-32-84-65Z" fill="#d95230"/>
          <path d="M183 151q10-19 25-22m108-16q44 17 49 38m-105 72q19 6 43-2M242 111l15-4m-56 91 14 9" stroke="#ffab57" strokeWidth="4"/>
          {[[226,146,-22,1],[322,159,14,.96],[260,202,9,.85]].map(([x,y,r,s]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
              <path d="M-32-9l8-7 5 1 3-3q18-5 34 0L32-9 29 7l-11 9-4-1-5 4-11-1-4 2-23-6Z" fill="#e8b682" stroke="#a33e26" strokeWidth="2.5"/>
              <path d="m-31-9 8-6 5 2 3-4q15-5 33 0l12 8-11 10-6-1-5 4-11-2-4 3-18-5Z" fill="#fff9df"/>
              <path d="M-15-15q-2 11 8 19v13M-2-18q-1 11 9 21L5 16M11-16q-1 9 8 16l-1 13" stroke="#dab58e" strokeWidth="2.5"/>
              <path d="m-23 4 10 4m11 0 3 1m8 0 5-2m9-5 2-2" stroke="#fff1c8" strokeWidth="3.5"/>
            </g>
          ))}
          {[[210,184,38],[282,125,-24],[340,196,153]].map(([x,y,r]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
              <path d="M19-5C26-25-9-32-22-12-36 12-5 33 14 17 21 11 19 7 14 8 1 13-10 5-4-3Q0-7 7 0T19-5Z" fill="#ff9371" stroke="#a23124" strokeWidth="2.8"/>
              <path d="M7-21Q0-15 4-5M-9-21q-4 9 5 15m-18-5q6 7 14 7M-24 2q6 3 14 0m-7 12 8-7m4 13 3-9m8 8-2-7" stroke="#ffe2bd" strokeWidth="4"/>
            </g>
          ))}
          {[[268,164,-15],[304,201,27],[341,131,18]].map(([x,y,r]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
              <path d="m-17-4 23 5m-15-9 24 5m-28 8 16 4m-8-6 23 2" stroke="#ffac87" strokeWidth="5"/>
              <path d="m-18-5 24 4m-16-7 23 4m-25 8 14 4m-9-7 23 3" stroke="#fff3da" strokeWidth="2.5"/>
            </g>
          ))}
          {[[241,155,-11],[300,142,30],[284,189,40],[359,174,-40],[225,206,-88]].map(([x,y,r]) => (
            <path key={x} transform={`translate(${x} ${y}) rotate(${r})`} d="M0 3Q-13 7-13-4l8 1q-4-6 2-10 6 1 6 9l7-3Q12 3 0 3Z" fill="#84a342" stroke="#465e2d" strokeWidth="1.7"/>
          ))}
          <path d="M244 77c-12-13 11-17 2-30m36 23c-11-14 10-20 0-31m35 37c-10-9 10-18 3-25" stroke={ink} strokeWidth="3" opacity=".45"/>
          {[[383,234,-41],[404,265,-22]].map(([x,y,r]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
              <path d="M-51-7C-52-44 58-43 51-4l-3 21q-2 11-19 12l-66-4q-15-1-14-14Z" fill="#a8592b" stroke="#70351e" strokeWidth="3"/>
              <path d="M-47-7C-45-40 53-38 46-4l-2 12q-2 10-14 10l-66-3q-14-1-11-22Z" fill="#f8cf86" stroke="#cc7f35" strokeWidth="4"/>
              <path d="m-35-7 5-2m11-7 5-1m11 20 6-3m12-17 10 2m7 18 3-2" stroke="#d6954a" strokeWidth="5"/>
              <path d="m-30 6 12-19m2 20 16-26m0 28 15-25m0 26 14-22" stroke="#af692f" strokeWidth="3" opacity=".65"/>
            </g>
          ))}
          <g transform="rotate(7 479 194)" stroke={ink} opacity=".76">
            <path d="M479 166v112" strokeWidth="6"/>
            <ellipse cx="479" cy="143" rx="16" ry="26" fill="#9baeb9" strokeWidth="2.5"/>
            <path d="M470 147q-1-13 5-18" stroke="#fff7df" strokeWidth="3.5"/>
          </g>
        </g>}
        {art === "bourguignon" && <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M163 159q-36-6-32 13t41 16m221-29q37-6 33 13t-43 16" stroke={ink} strokeWidth="10"/>
          <path d="M155 164l6 59c5 35 62 54 117 54s112-19 117-54l6-59Z" fill={to} stroke={ink} strokeWidth="4"/>
          <path d="M171 222q7 23 50 32m14 3 18 2" stroke="#cc7067" strokeWidth="6"/>
          <ellipse cx="278" cy="163" rx="123" ry="75" fill="#efcc9d" stroke={ink} strokeWidth="5"/>
          <ellipse cx="278" cy="166" rx="114" ry="65" fill="#74322f" stroke="#aa6243" strokeWidth="3"/>
          <path d="M180 165q10-23 35-31m102 84q31-5 47-24m-135 14 18 5" stroke="#cb7350" strokeWidth="3"/>
          {[[225,150,-13],[277,124,8],[335,154,17],[285,177,-18],[240,192,12]].map(([x,y,tilt]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
              <path d="M-21-9l21-8 21 7 2 19-17 11-24-5Z" fill="#8e452e" stroke="#512225" strokeWidth="2.5"/>
              <path d="m-21-9 21-8 21 7-17 10Z" fill="#c57950"/>
              <path d="m4 0 17-10 2 19-17 11Z" fill="#64312b"/>
              <path d="m-10-8 11-4m-14 14 9 3m-7 2 8 3" stroke="#e29a6a" strokeWidth="2.5"/>
            </g>
          ))}
          {[[197,180,-28],[261,149,23],[299,210,4],[362,171,35]].map(([x,y,tilt]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
              <path d="M-13-3v7c0 11 26 11 26 0v-7" fill="#c4542d" stroke="#923829" strokeWidth="2"/>
              <ellipse cy="-3" rx="13" ry="8" fill="#ed873b"/>
              <ellipse cy="-3" rx="6" ry="3.5" fill="#f5ab56"/>
            </g>
          ))}
          {[[231,119,32],[311,143,-22],[341,191,28]].map(([x,y,tilt]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`} stroke="#95563e" strokeWidth="2">
              <path d="M-7-2h14l2 12q-10 6-18 0Z" fill="#f8e6ce"/>
              <path d="M-17 0c0-21 34-21 34 0q-15 8-34 0Z" fill="#e3b57d"/>
              <path d="M-10-5q3-5 10-5" stroke="#f8e6ce" strokeWidth="3"/>
            </g>
          ))}
          <path d="M201 150q-9 10 2 17m113-51q8 16 23 13m-56 80q-16 3-26-5" stroke="#f2cc93" strokeWidth="5"/>
          <path d="m212 197 12 7m52-56 12-8m26 49 11 5m-65-37-9 8" stroke="#d78268" strokeWidth="7"/>
          <path d="m212 195 12 7m52-56 12-8m26 49 11 5m-65-37-9 8" stroke="#f3c096" strokeWidth="2"/>
          <path d="M272 160q-11-22-37-19 7 22 37 19 14-22 32-17-7 18-32 17Z" fill="#a3ae63" stroke="#637440" strokeWidth="2"/>
          {[[374,238,-38],[405,264,-20]].map(([x,y,tilt]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
              <ellipse cy="5" rx="42" ry="23" fill="#ab582f" stroke="#804228" strokeWidth="2"/>
              <ellipse cy="-3" rx="42" ry="22" fill="#f6d49b" stroke="#c17a3b" strokeWidth="4"/>
              <path d="m-28-5 4-2m6 12 3-2M-7-13l5 2M1 5l7 1m5-14 4-1m9 10 4-3" stroke="#dda76e" strokeWidth="4"/>
            </g>
          ))}
        </g>}
        {art === "west-lake-fritters" && <g strokeLinecap="round" strokeLinejoin="round">
          {[[219,151,-48],[260,125,-11],[359,173,45]].map(([x,y,tilt]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
              <path d="M0 30q-9-8-16-24-13 2-16-8 1-8-5-14-2-12 10-14 0-14 11-13 5-14 16-8 13-10 18 3 14-3 16 8 12 1 9 12 10 10-2 17 5 11-9 14Q18 17 0 30Z" fill="#9fb969" stroke="#708a49" strokeWidth="2"/>
              <path d="M0 25q-2-24 3-62m-3 47L-20-10m20 7 24-18" stroke="#d6dc99" strokeWidth="3"/>
            </g>
          ))}
          {[[314,149,15],[254,208,-18]].map(([x,y,tilt]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
              <path d="M-59-6l9-8-4-7 12-2 6-10 10 1 4-8 16 4 10-5 8 7 12-2 5 6 13 3-1 5 15 6-4 8 8 6-5 8 3 5-12 5-5 10-13-1-8 9-9-3-13 5-10-5-12 1-8-7-15 1 1-9-11-2 3-10-9-5Z" fill={design.mid} stroke="#b67d37" strokeWidth="2.5"/>
              <path d="m-60-12 107 25m-87-41 79 55m-102-13 110-35m-85 58 66-70m-60-4 48 76m-84-49 119-1" stroke="#c68b3b" strokeWidth="4"/>
              <path d="m-67 9 102-38m-92 46 109-25m-95-29 87 54m-69 6 64-62m-100 26 110 18" stroke="#f8cf72" strokeWidth="5"/>
              {[[5,-11,8],[-7,10,-14]].map(([sx,sy,angle]) => (
                <g key={sx} transform={`translate(${sx} ${sy}) rotate(${angle}) scale(.68)`}>
                  <path d="M-38 5q-17-12-9-32 4 6 12 6 1-7 5-10 6 12 2 26Z" fill={to} stroke="#a6503b" strokeWidth="2"/>
                  <path d="M-35-6C-28 12-2 21 13 9 26-1 17-14 9-15 6-22 14-29 24-25 46-18 45 4 31 19 10 40-25 28-35 8Z" fill="#eb9473" stroke="#ac593f" strokeWidth="3"/>
                  <path d="M20-24q-4 5-3 10m17-3q-6 1-12 7m15 4q-10-3-15 1m7 21q-1-7-7-12M12 26q2-8-1-13m-19 10 4-8" stroke="#fbd3a1" strokeWidth="4"/>
                </g>
              ))}
            </g>
          ))}
          <path d="M346 233q4 29 41 30 37 0 43-29Z" fill="#d7e4d8" stroke={ink} strokeWidth="2"/>
          <ellipse cx="388" cy="232" rx="42" ry="19" fill="#f7f1d9" stroke={ink} strokeWidth="2.5"/>
          <ellipse cx="388" cy="233" rx="35" ry="13" fill="#c8833f"/>
          <path d="m372 231 5-2m11 9 4-2m7-7 5-1" stroke="#ab4936" strokeWidth="3"/>
          <path d="m379 235 2 1m7-7 3 1" stroke="#f8dca2" strokeWidth="3"/>
        </g>}
        {art === "escalade-soup" && <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M171 171Q158 145 144 157q-13 15 28 37m213-22q15-26 29-15 10 12-27 32" stroke={ink} strokeWidth="8"/>
          <path d="M170 167q-15 36-1 69 19 42 106 44 95 3 115-47 10-28-4-66Z" fill={to} stroke={ink} strokeWidth="4"/>
          <path d="M179 217q6 32 44 42" stroke="#d78155" strokeWidth="6"/>
          <ellipse cx="278" cy="166" rx="109" ry="49" fill="#673c35" stroke={ink} strokeWidth="4"/>
          <ellipse cx="278" cy="164" rx="102" ry="42" fill="#eab578" stroke="#c08252" strokeWidth="3"/>
          <path d="M189 164q20-27 55-25m65 53q32-5 47-17m-107 10 17 3" stroke="#f9d597" strokeWidth="3"/>
          {[[219,165,-20],[283,140,8],[320,173,-18]].map(([x,y,tilt]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
              <ellipse rx="12" ry="8" fill="#d67b3c" stroke="#a75d34" strokeWidth="2"/>
              <path d="m-4 1 4-3 4 1" stroke="#f4a958" strokeWidth="2"/>
            </g>
          ))}
          <path d="m243 145 16-6 8 10-4 7-15-1Zm24 35 15-5 9 7-6 8-13-1Zm69-28 12-6 8 6-2 7-11 2Z" fill="#fae4b2" stroke="#c49b65" strokeWidth="2"/>
          <path d="m224 177 6-6 8 3 6-6 12 3-9 8-10-1-8 5Zm70-15 10-9 10 3 9-5 9 4-14 8-9-2-9 5Z" fill="#c3c98b" stroke="#969e6c" strokeWidth="1.5"/>
          <path d="M218 184q8-15 20-11l9-5m50-14q9-8 17-4l9-4m-71 16q6-6 12-3" stroke="#738453" strokeWidth="5"/>
          <path d="M239 108q-8-10 0-21t1-19m42 31q-9-11-2-22t0-20" stroke="#8d776f" strokeOpacity=".6" strokeWidth="3"/>
          <g transform="rotate(9 466 202)" stroke={ink} strokeOpacity=".72">
            <ellipse cx="466" cy="145" rx="13" ry="22" fill="#baa99b" strokeWidth="2"/>
            <path d="M466 166v109" strokeWidth="5"/>
          </g>
          <g transform="translate(373 245) rotate(-24)">
            <path d="M-46-13q-1-13 15-19 31-12 64 1 17 7 16 18l-4 24q-2 9-13 11-34 5-66-2-11-2-12-11Z" fill="#ba7a43" stroke="#79492f" strokeWidth="3"/>
            <path d="M-41-13q0-11 14-15 30-10 56 1 13 5 14 14l-3 18q-1 6-9 7-32 5-62-1-9-2-10-8Z" fill="#efd395" stroke="#cb9a5b" strokeWidth="2"/>
            <path d="M-34-12q7-9 17-7 8-7 17-3 15-3 29 5 9 5 6 15-3 6-12 5l-6 3-14-2-9 3-18-5-10 1q-9-3-4-15Z" fill="#f4cd68"/>
            <path d="m-23-7 7-2m21-5 8 1m3 9 6-2m-28 6 5-1" stroke="#c98a42" strokeWidth="3"/>
          </g>
        </g>}
        {art === "buri-daikon" && <g strokeLinecap="round" strokeLinejoin="round">
          <circle cx="300" cy="186" r="135" fill="#e9edf0" stroke={to} strokeWidth="4"/>
          <circle cx="300" cy="186" r="126" stroke={to} strokeWidth="3" strokeDasharray="2 9"/>
          <circle cx="300" cy="186" r="116" fill="#dec29a" stroke="#829bac" strokeWidth="2"/>
          <ellipse cx="301" cy="190" rx="109" ry="105" fill="#9a542a"/>
          <path d="M209 168q13-43 43-55m107 3q28 20 31 44m-125 109q37 15 76-1" stroke="#d69044" strokeWidth="4"/>
          {[[249,166,135],[333,138,-104],[351,200,-33],[267,228,27]].map(([x,y,tilt]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
              <path d="M-45-4v11a45 40 0 0 0 90 0V-4Z" fill="#cb8e4b" stroke="#90562e" strokeWidth="2"/>
              <path d="M-45-4a45 39 0 0 0 90 0Z" fill="#f0d5a2" stroke="#e3ab63" strokeWidth="3"/>
              <path d="M-35 1q6 22 30 26m10 0 8-2" stroke="#fff0cb" strokeWidth="3"/>
            </g>
          ))}
          {[[267,149,-23],[319,215,16]].map(([x,y,tilt]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
              <path d="M-53-23Q-5-39 44-19L57 7 46 32Q0 23-43 31L-57 2Z" fill="#ac602f" stroke="#733c25" strokeWidth="3"/>
              <path d="M-53-23Q-5-39 44-19L54 4Q9-11-54 1Z" fill="#566370" stroke="#474c52" strokeWidth="2"/>
              <path d="M-40-19q31-9 68-1m-62 6 21-3" stroke="#a2afb1" strokeWidth="3"/>
              <path d="M-54 1Q-5-10 54 4L40 21Q-1 11-43 21Z" fill="#dc9954"/>
              <path d="M-35 3l8 12m13-15 5 13M7 0l1 13M29 2l-2 13" stroke="#f0c187" strokeWidth="3"/>
            </g>
          ))}
          <path d="m272 183 62 13m-56 1 48-23m-31-3 21 33m-42-13 53-4m-42-13 44 24" stroke="#b46f2d" strokeWidth="6"/>
          <path d="m272 181 62 13m-56 1 48-23m-31-3 21 33m-42-13 53-4m-42-13 44 24" stroke="#ffe7a2" strokeWidth="4"/>
        </g>}
        {art === "arancine" && <g strokeLinecap="round" strokeLinejoin="round">
          <circle cx="300" cy="187" r="134" fill="#faf4e5" stroke="#6e969a" strokeWidth="4"/>
          <circle cx="300" cy="187" r="123" stroke="#a2b8ac" strokeWidth="2"/>
          {[[344,111,12],[357,129,28]].map(([x,y,tilt]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
              <path d="M-44-6Q-31 49 10 38 42 29 45-6Z" fill="#ed9c35" stroke="#ce762e" strokeWidth="2.5"/>
              <path d="M-36-5Q-24 38 8 31 34 23 38-5Zm9 20L-1-4l3 35M19 24-1-4" stroke="#fff0c7" strokeWidth="3"/>
            </g>
          ))}
          <path d="M331 116q16-8 35 3m-23 12q18-8 33 1" stroke="#b87f93" strokeWidth="3"/>
          <g transform="translate(250 170) rotate(-32)">
            <path d="M-67 13C-73-13-48-43-17-48 19-57 56-39 67-15 77 9 54 37 20 47-16 59-54 43-67 13Z" fill="#d99a3d" stroke="#a66a32" strokeWidth="3"/>
            <path d="M-57 13q13 33 51 31 47-1 63-25" stroke="#bd7c32" strokeWidth="5"/>
            <path d="M-46-14q13-19 39-23" stroke="#edc16d" strokeWidth="6"/>
            {[[-47,6],[-34,-9],[-23,19],[-12,-22],[3,-9],[16,24],[28,-24],[42,4],[0,35]].map(([x,y]) => (
              <path key={x} transform={`translate(${x} ${y})`} d="m-3 2 5-3m4 8 2-2" stroke="#b87935" strokeWidth="3"/>
            ))}
          </g>
          <g transform="translate(329 220) rotate(-16)">
            <path d="M-78 0q-2-43 54-54 55-13 94 18 28 23 7 54-37 46-104 36Q-71 51-78 0Z" fill="#bd7c35" stroke="#a46832" strokeWidth="3"/>
            <ellipse cx="-1" cy="-4" rx="76" ry="49" fill="#f8edce" stroke="#e7b65d" strokeWidth="6"/>
            <path d="M-42 1q-7-15 13-22 12-6 23-2 13-11 30-6 23 3 25 18-1 14-19 19-15 10-29 6-27 8-43-13Z" fill="#e9c786" stroke="#d8b77d" strokeWidth="2"/>
            <path d="m-30-13 16-6 9 9-17 8Zm20 18 15-5 7 9-15 6Zm26-19 15-3 7 8-15 5Z" fill="#d6998d" stroke="#be8378" strokeWidth="1.5"/>
            <path d="m-16 3 14-8 9 3 3 9-16 5Zm24-22 9-5 11 4 1 5-16 3Z" fill="#fff7df"/>
            {[[-56,-15,-39],[-37,-32,-18],[-11,-37,-9],[33,-32,17],[56,-9,-35],[48,13,-26],[21,27,-13],[-10,32,7],[-37,23,12],[-58,7,35]].map(([x,y,tilt]) => (
              <ellipse key={x} cx={x} cy={y} rx="5" ry="2" transform={`rotate(${tilt} ${x} ${y})`} fill="#fffaf0" stroke="#e4d8b5" strokeWidth="1"/>
            ))}
          </g>
          <path d="m248 263 5-2m5 11 3-3m-18 2 2 1m38 9 5-1m8 5 3-3" stroke="#c78c43" strokeWidth="3"/>
        </g>}
        {art === "copper-hotpot" && <g strokeLinecap="round" strokeLinejoin="round">
          <path d="m251 234-13 36q48 25 96 0l-14-36Z" fill="#995643" stroke={ink} strokeWidth="3"/>
          <ellipse cx="286" cy="271" rx="49" ry="10" fill={to} stroke="#7d473a" strokeWidth="3"/>
          <path d="M159 176c6 53 45 77 126 79 81 0 121-26 127-79Z" fill={to} stroke="#713f33" strokeWidth="4"/>
          <path d="M178 202q14 24 53 34m11 3 14 3" stroke="#dc976c" strokeWidth="6"/>
          <ellipse cx="285" cy="174" rx="128" ry="52" fill="#d59b72" stroke="#7c4737" strokeWidth="4"/>
          <ellipse cx="285" cy="172" rx="118" ry="44" fill="#ead59d" stroke="#b27c51" strokeWidth="2"/>
          {[[208,162,-53],[224,148,-31],[237,149,-13]].map(([x,y,tilt]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
              <path d="M-4 17q-3-10-16-23-8-7-2-13-1-10 9-10 6-8 12-2 12-4 14 6 9 3 5 12-10 17-14 30Z" fill="#c2c478" stroke="#979452" strokeWidth="2"/>
              <path d="m0 15-5-31m4 19-12-11m11 5 8-10" stroke="#fff0b9" strokeWidth="3"/>
            </g>
          ))}
          {[0,1,2,3].map((row) => <path key={row} transform={`translate(0 ${row * 5})`} d="M326 155c10-13 17 13 28 0s21-5 30 3" stroke="#faf0cf" strokeWidth="3"/>)}
          <path d="M245 170c14-16 19-57 23-93h36c4 35 7 70 23 93-2 18-75 20-82 0Z" fill="#bc7652" stroke="#784332" strokeWidth="3"/>
          <path d="M269 151q5-26 8-60" stroke="#e8ae7b" strokeWidth="7"/>
          <ellipse cx="286" cy="77" rx="20" ry="7" fill="#69483b" stroke="#dea17a" strokeWidth="4"/>
          {[[220,185,14],[259,198,3],[334,188,-22]].map(([x,y,tilt]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
              <path d="M-17-7q7-8 15-2t17-1l5 10q-11-2-18 5t-21-1Z" fill="#bb8b77" stroke="#946653" strokeWidth="2"/>
              <path d="M-11-4q8-3 13 2t11-1" stroke="#f4d6ae" strokeWidth="3"/>
            </g>
          ))}
          <path d="M389 244q6 29 41 29t40-29Z" fill="#d4be99" stroke="#91735b" strokeWidth="2"/>
          <ellipse cx="430" cy="244" rx="41" ry="16" fill="#f8eed8" stroke="#91735b" strokeWidth="2"/>
          <ellipse cx="430" cy="245" rx="34" ry="11" fill="#bb925f"/>
          <path d="m419 242 4 1m9 5 3-2m7-3 4 1" stroke="#ecd3a2" strokeWidth="2"/>
        </g>}
        {art === "oyster-rice" && <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M180 166h-21q-15 0-15 11t15 11h20m238-22h18q14 0 14 11t-14 11h-17" stroke="#57483f" strokeWidth="9"/>
          <path d="M175 172q4 70 46 87 75 32 153-1 42-19 45-86Z" fill="#80634e" stroke="#54483f" strokeWidth="4"/>
          <path d="M193 209q10 32 40 42" stroke="#a98b6d" strokeWidth="5"/>
          <ellipse cx="297" cy="170" rx="122" ry="59" fill="#594c42" stroke="#443f39" strokeWidth="4"/>
          <ellipse cx="297" cy="169" rx="112" ry="50" fill="#f4e6cd" stroke="#bdab8b" strokeWidth="2"/>
          {[[216,160],[232,184],[253,142],[291,131],[312,151],[340,136],[373,157],[354,185],[306,204],[265,197],[250,169]].map(([x,y]) => (
            <path key={x} transform={`translate(${x} ${y})`} d="m-4 1 4-3m4 6 5-2" stroke="#d8c6a6" strokeWidth="3"/>
          ))}
          <path d="m238 155 39 17-3 5-39-17Zm53-18 43 9-1 5-44-8Zm43 39 45-11 1 6-43 11Zm-76 17 46-10 1 5-44 12Z" fill="#fff6df" stroke="#c8c5a7" strokeWidth="1.5"/>
          {[[236,168,-18],[285,146,16],[348,155,-20],[295,188,14],[365,182,-9]].map(([x,y,tilt]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
              <path d="M-20-3q1-9 11-11 12-7 19-1 12-1 13 9 4 7-3 10-2 6-9 5-6 5-13 2-7 2-12-4-7-2-6-10Z" fill="#e1d9c5" stroke="#7b7d73" strokeWidth="2"/>
              <path d="M-12-4q15-14 22-2" stroke="#fbf2dd" strokeWidth="4"/>
              <path d="M-7 7q4-3 8 0t7-2 7-3" stroke="#93938a" strokeWidth="2"/>
            </g>
          ))}
          <g transform="rotate(-8 468 191)" stroke={ink} opacity=".7">
            <ellipse cx="468" cy="140" rx="11" ry="20" fill="#c0c3b9" strokeWidth="2"/>
            <path d="M468 160v106" strokeWidth="5"/>
          </g>
        </g>}
        {art === "gruenkohl" && <g strokeLinecap="round" strokeLinejoin="round">
          <path d="M186 183q-8-21 12-31-3-21 19-24 9-23 29-14 17-19 36-6 19-14 36-2 25-10 34 13 28-6 31 18 28 7 15 30 20 15 2 33 10 19-12 28-4 25-29 18-15 20-32 9-21 18-40 1-23 13-35-6-27 6-33-15-25 2-24-23-24-9-9-29Z" fill="#647044" stroke="#435335" strokeWidth="3"/>
          {[[216,164],[250,133],[302,125],[354,143],[377,179],[339,220],[285,234],[241,218],[205,193],[292,185]].map(([x,y]) => (
            <path key={x} transform={`translate(${x} ${y})`} d="m-12 3 6-7 5 6 6-10 7 5m-7 8 6-2" stroke="#9aa06c" strokeWidth="4"/>
          ))}
          {[[222,226,-18],[245,253,14],[194,249,31]].map(([x,y,tilt]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(${tilt})`}>
              <path d="M-24-4q0-14 16-19 15-6 28 5 10 15-2 28-15 13-34 4-11-5-8-18Z" fill="#eaca88" stroke="#af854a" strokeWidth="3"/>
              <path d="M-15-7q6-9 18-10" stroke="#f8e4b3" strokeWidth="4"/>
            </g>
          ))}
          <g transform="rotate(-21 310 182)">
            <path d="m235 169-7-7-5 5 9 9m151 5 9 6 3-6-9-6" fill={to} stroke="#694137" strokeWidth="2"/>
            <path d="M235 161C269 137 337 134 381 161c19 12 12 40-8 41-6 0-12-3-18-6-30-16-68-14-96 1-22 13-43-20-24-36Z" fill={to} stroke="#713e33" strokeWidth="4"/>
            <path d="M245 166q45-27 99-12" stroke="#d58b67" strokeWidth="7"/>
            <path d="m265 157 5 10m18-16 5 10m21-13 5 9m22-5 4 8" stroke="#874737" strokeWidth="3"/>
          </g>
        </g>}
        {art === "bagna-cauda" && <g strokeLinejoin="round" strokeLinecap="round">
          {[[-12, 12, -49], [0, 2, -23], [12, 0, 3]].map(([x, y, tilt]) => (
            <g key={tilt} transform={`translate(${221 + x} ${174 + y}) rotate(${tilt})`}>
              <path d="M-7 22Q-13-3-26-25Q-33-33-24-40Q-26-50-16-51Q-11-62-1-54Q8-60 15-50Q27-49 23-39Q30-32 21-22Q10 1 7 22Z" fill="#e3dfa4" stroke="#a9a768" strokeWidth="2"/>
              <path d="M0 18Q1-12-5-45m6 28 12-15m-13 3-12-12" stroke="#faf1cf" strokeWidth="5"/>
            </g>
          ))}
          <path d="M272 215H351L357 260Q314 278 266 260Z" fill={to} stroke={accent} strokeWidth="3"/>
          <path d="M292 263v-9a18 18 0 0 1 36 0v9" fill="#754432"/>
          <path d="M309 259q-9-5 0-18q9 9 5 17Z" fill="#efbc72"/>
          <path d="M238 172Q242 229 296 239Q364 249 382 173Z" fill={to} stroke={accent} strokeWidth="4"/>
          <ellipse cx="310" cy="171" rx="73" ry="33" fill="#cc8a62" stroke={accent} strokeWidth="3"/>
          <ellipse cx="310" cy="172" rx="63" ry="24" fill="#a97c42"/>
          <path d="M260 173q16-15 39-12m21 20q22 1 36-9m-61 9 6 1m21-18 9 1" stroke="#e5bc73" strokeWidth="4"/>
          <path d="M188 232q8-20 28-20q19 3 25 20q3 14-16 20q-22 9-36-1q-5-7-1-19Z" fill="#d6ad73" stroke="#ac8454" strokeWidth="2"/>
          <path d="M201 228q9-12 19-9" stroke="#eed4a1" strokeWidth="4"/>
          <path d="M350 113q30-30 45-16q13 14-12 32l-19 13Z" fill="#faf1cf" stroke="#b4a47b" strokeWidth="2"/>
          <ellipse cx="378" cy="115" rx="10" ry="8" transform="rotate(-32 378 115)" fill="#e4ad57"/>
        </g>}
        {art === "miso-katsu" && <g>
          <g stroke="#a8ad76" strokeWidth="5" strokeLinecap="round">
            {[0,1,2,3,4,5].map(i => <path key={i} d={`M${302+i*9} 168q17-40 46-37m-48 32q41-6 51-27`}/>)}
          </g>
          <g transform="rotate(-13 294 200)">
            <path d="M185 205Q185 164 232 151Q296 134 350 155Q395 176 389 211Q381 245 327 249Q230 262 193 232Z" fill="#d99d51" stroke="#996235" strokeWidth="4"/>
            <path d="M286 153Q338 143 368 169Q390 187 380 204Q364 219 349 208Q336 195 320 205Q299 217 291 200Q282 184 270 180Z" fill="#804533"/>
            <path d="m230 160-12 81m51-91-9 99m52-99-7 98m49-89-7 83" stroke="#fff0c7" strokeWidth="6"/>
            <path d="m202 198 7-5m26-17 8 3m-3 39 8-3m17 18 8-3m40-7 8-4m40-32 7 3" stroke="#9c6738" strokeWidth="3" strokeLinecap="round"/>
          </g>
        </g>}
        {art === "labskaus" && <g>
          <path d="M181 213Q172 183 204 165Q220 133 256 141Q283 122 316 147Q351 150 358 184Q378 223 332 242Q235 273 181 213Z" fill="#b96678" stroke="#8a465e" strokeWidth="3"/>
          <path d="m202 193 16 7m22 29 26-3m34-60 18 5m-30 59 25-8" stroke="#de91a0" strokeWidth="5" strokeLinecap="round"/>
          <path d="M215 178Q203 158 229 145Q241 121 267 131Q292 116 310 140Q337 158 322 178Q315 201 284 196Q244 212 215 178Z" fill="#fff6dc" stroke="#dbbb89" strokeWidth="3"/>
          <ellipse cx="268" cy="158" rx="24" ry="19" fill="#e6a834"/>
          {[[350,185],[359,206],[354,228]].map(([x,y]) => <g key={y} transform={`translate(${x} ${y}) rotate(-22)`}>
            <ellipse rx="24" ry="10" fill="#abb180" stroke="#747d50" strokeWidth="3"/>
            <path d="m-10 0 5-2m9 3 6-3" stroke="#e4dcb0" strokeWidth="3"/>
          </g>)}
        </g>}
        {art === "aligot" && <g>
          <ellipse cx="294" cy="221" rx="117" ry="57" fill="#c69f75" opacity=".3"/>
          <path d="M180 216Q174 189 208 178Q226 149 267 157Q296 162 310 127L347 88L361 97Q327 138 324 171Q352 180 355 205Q356 244 275 252Q208 254 180 216Z" fill="#f4df9e" stroke="#bb9764" strokeWidth="3"/>
          <path d="M200 212Q252 242 306 209M222 188Q272 202 297 178M303 162Q325 136 339 108" stroke="#fff2c6" strokeWidth="6" strokeLinecap="round"/>
          <path d="M340 94q-13-12 3-21l18 2 39-35 8 8-39 37q-5 25-29 9Z" fill="#ad7953" stroke="#76513f" strokeWidth="2"/>
          <path d="M330 242Q375 233 389 185" stroke="#884b38" strokeWidth="35" strokeLinecap="round"/>
          <path d="M330 238Q369 230 383 185" stroke="#c97e53" strokeWidth="26" strokeLinecap="round"/>
          <path d="m338 226 8 15m10-27 10 12m1-31 13 8" stroke="#844a35" strokeWidth="4"/>
        </g>}
        {art === "lion-head" && <g>
          <ellipse cx="300" cy="201" rx="133" ry="104" fill="#eee1c6" stroke="#8c9998" strokeWidth="4" />
          <ellipse cx="300" cy="195" rx="120" ry="88" fill="#d5c4a1" />
          {[[220,180,-35],[367,172,30],[241,250,-65],[356,251,55]].map(([x,y,angle]) => <g key={x} transform={`translate(${x} ${y}) rotate(${angle})`}>
            <path d="M-22 33Q-43-12-24-41Q-7-56 0-41Q19-54 30-32Q42 0 18 36Z" fill="#c6ce9a" stroke="#8e9c73" strokeWidth="2" />
            <path d="M0 32Q-4 0 0-36M0 6l-19-18M0-8l19-16" stroke="#f8efce" strokeWidth="5" strokeLinecap="round" />
          </g>)}
          {[[266,160],[334,162],[266,224],[334,226]].map(([x,y]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <ellipse cy="10" rx="36" ry="30" fill="#8e6d51" opacity=".24" />
            <path d="M-34 6Q-40-19-20-30Q0-43 24-27Q41-13 33 12Q21 34-4 33Q-29 30-34 6Z" fill="#bb9570" stroke="#8f7055" strokeWidth="2" />
            <path d="M-24-10Q-12-27 6-23M-20 15l8 4M15 9l5-7" stroke="#ead0aa" strokeWidth="4" strokeLinecap="round" />
            <path d="m-8-8 6 4m11 15 5 2" stroke="#71815c" strokeWidth="3" strokeLinecap="round" />
          </g>)}
          <path d="M259 87q-12-12 0-24m40 20q-12-12 0-24m40 28q-12-12 0-24" stroke="#9eaaaa" strokeWidth="4" strokeLinecap="round" opacity=".6" />
        </g>}

        {art === "pumpkin-oyaki" && <g>
          <ellipse cx="287" cy="201" rx="137" ry="102" fill="#f6eee4" stroke="#a98d8c" strokeWidth="3"/>
          <ellipse cx="287" cy="201" rx="125" ry="91" stroke="#cab9aa" strokeWidth="2"/>
          {[[235,172,-12],[322,157,15]].map(([x,y,angle]) => <g key={x} transform={`translate(${x} ${y}) rotate(${angle})`}>
            <ellipse cx="2" cy="14" rx="50" ry="32" fill="#9b7560" opacity=".16"/>
            <path d="M-48 3C-52-20-34-36-5-38S46-30 49-5C56 20 28 35 0 35S-46 26-48 3Z" fill="#efcf98" stroke="#ac8055" strokeWidth="2.5"/>
            <path d="M-38-9C-34-27-19-27-9-24S5-30 15-25 32-25 35-11 23 2 22 7 7 12-2 9-17 14-27 6-42 3-38-9Z" fill="#c89859"/>
            <path d="m-21-22 10-3m-17 17 7 3m20-11 8-4m6 20 5-3" stroke="#af793d" strokeWidth="3" strokeLinecap="round"/>
            <path d="M-37 10q10 16 32 17" stroke="#f8e6c6" strokeWidth="4" strokeLinecap="round"/>
          </g>)}
          <g transform="translate(281 232) rotate(-9)">
            <path d="M-71 8q5-50 52-62 53-10 83 28l7 30-18 28-107 4Z" fill="#ddb27a" stroke="#a77950" strokeWidth="3"/>
            <path d="M-68 5Q-5-32 64-10q11 16 2 35Q2 52-60 34Z" fill="#f9e4ba" stroke="#b48858" strokeWidth="2"/>
            <path d="M-58 10q60-31 116-12l2 20q-60 24-116 9Z" fill="#e7a044"/>
            <path d="m-45 10 18-7 13 10-20 6Zm51-8 16-3 12 8-22 7Z" fill="#f5bd67"/>
            <path d="m-35-27 16-8m12-2 11-2m17-1 9 3" stroke="#bb884e" strokeWidth="5" strokeLinecap="round"/>
          </g>
          <g transform="translate(408 218)">
            <ellipse cy="20" rx="43" ry="33" fill="#8f6355"/><ellipse cy="8" rx="47" ry="37" fill="#704b47"/>
            <ellipse cy="7" rx="41" ry="31" fill="#d5b878" stroke="#e3cba2" strokeWidth="2"/>
            <path d="m-25 4 15-9 13 8-13 11Zm24 12 17-10 12 8-15 11Z" fill="#fff3d7"/>
            <path d="m-15 17 5 3m23-26 6 2m-23 1 5-3" stroke="#668052" strokeWidth="3" strokeLinecap="round"/>
          </g>
        </g>}
        {art === "clam-chowder" && <g>
          <circle cx="300" cy="186" r="143" fill="#f9f5e9" stroke="#63879a" strokeWidth="6"/>
          <circle cx="300" cy="186" r="130" stroke="#9ab2bf" strokeWidth="2"/>
          <circle cx="300" cy="186" r="120" fill="#eadbb9"/>
          <path d="M191 178q24-90 110-103 95 12 115 104-15 102-116 124-95-19-109-125Z" fill="#f5e8ca"/>
          <path d="M207 135q30-44 81-47m28 201q55-9 80-53" stroke="#fff9e9" strokeWidth="6" strokeLinecap="round"/>
          {[[234,137,-12],[322,117,14],[369,177,-9],[267,212,14],[323,260,-8],[216,233,-15]].map(([x,y,r]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="m-18-15 30-5 9 29-32 9Z" fill="#e2bf77" stroke="#c9aa6c" strokeWidth="1.5"/>
            <path d="m-18-15 30-5 1 24-24 14Z" fill="#f8df9d"/>
            <path d="m-12-10 18-4" stroke="#fff0c7" strokeWidth="3" strokeLinecap="round"/>
          </g>)}
          {[[287,147,-18],[343,214,20],[244,270,12],[222,185,-20],[318,187,14]].map(([x,y,r]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-19 3q-6-17 7-21 11-4 16 7 16-8 21 4 3 15-13 22-24 6-31-12Z" fill="#bc9f89" stroke="#826f62" strokeWidth="2"/>
            <path d="M-13 1q-3-12 6-11 5 1 7 10 14-8 16-1 2 10-11 11-13 3-18-9Z" fill="#e7cbb1"/>
          </g>)}
          <path d="m268 105 14 5-4 8-15-4Zm81 43 16 5-3 9-17-5Zm-73 86 14-4 4 8-15 4Zm61 41 17-5 3 8-17 6Z" fill="#a5644d"/>
          <path d="m273 108 5 2m77 43 5 2m-76 84 5-1m53 44 7-2" stroke="#e9b596" strokeWidth="2"/>
          <path d="m250 167 6-5m44 77 6-4m70-18 5 4m-135-17 7 3m63-98 4-5m35 138 5 4" stroke="#64805c" strokeWidth="4" strokeLinecap="round"/>
          <g transform="translate(427 268) rotate(32)">
            <path d="M-31-42q31-19 62 0l7 73q-34 23-76 0Z" fill="#bc8450" stroke="#916441" strokeWidth="2"/>
            <path d="M-24-35q24-14 48 0l6 60q-29 15-60 0Z" fill="#ecd4a2"/>
            <path d="m-18-23 34 4m-32 14 34 4m-33 14 34 4" stroke="#b9935d" strokeWidth="4" strokeLinecap="round"/>
            <circle cx="-10" cy="-11" r="2" fill="#c5a373"/><circle cx="12" cy="17" r="2.5" fill="#c5a373"/>
          </g>
        </g>}

        {art === "radish-cake" && <g>
          <circle cx="300" cy="186" r="142" fill="#fcf4e7" stroke="#ad6250" strokeWidth="5"/>
          <circle cx="300" cy="186" r="127" stroke="#d3a38c" strokeWidth="2"/>
          {Array.from({ length: 20 }, (_, i) => <path key={i} d="m296 53 4-3 4 3-4 3Z" fill="#b76951" transform={`rotate(${i * 18} 300 186)`}/>)}
          {[[233,143,-14],[320,130,10],[364,194,18],[273,205,-9],[221,255,8]].map(([x,y,r]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="m-47-21 89-9 4 58-84 8Z" fill="#e7d5b3" stroke="#a88960" strokeWidth="2"/>
            <path d="m-47-21 89-9-1 41-85 9Z" fill="#dfb575" stroke="#ad8150" strokeWidth="2"/>
            <path d="m-44 20 85-9 5 17-84 8Z" fill="#f4e6ca"/>
            <path d="m-34-11 26-6m18 2 21-3m-60 16 18-3m21 7 19-3" stroke="#f3d6a1" strokeWidth="4" strokeLinecap="round"/>
            <path d="m-21-7 6 3m23-13 5 4m12 12 5 2m-28 12 5-3" stroke="#a15e42" strokeWidth="4" strokeLinecap="round"/>
            <path d="m-31 25 6-1m19-2 7-1m16-1 9-1" stroke="#bea88a" strokeWidth="2" strokeLinecap="round"/>
          </g>)}
          <g transform="translate(350 268) rotate(12)">
            <path d="M-45 1q-3-25 22-29 13-16 32-7 26-1 30 21 17 20-3 34-14 16-34 8-34 11-47-9Z" fill="#fffbed" stroke="#dcc5a2" strokeWidth="2"/>
            <ellipse cx="1" cy="-2" rx="22" ry="19" fill="#edbb50"/>
            <path d="M-9-11q10-8 20 0" stroke="#f8d88e" strokeWidth="4" strokeLinecap="round"/>
          </g>
          <g transform="translate(397 244) rotate(36)">
            <path d="M0 33q-31-29-20-47 22-21 23 13 3-32 21-14 11 21-24 48Z" fill="#788b59" stroke="#526b46" strokeWidth="2"/>
            <path d="M0 34 2-1m-2 32-12-29M1 28 16 3" stroke="#d4d8a7" strokeWidth="5" strokeLinecap="round"/>
          </g>
          <path d="m244 123 8 3m42 41 4-8m31 43 8 3m-90 22 5-6" stroke="#6b8252" strokeWidth="4" strokeLinecap="round"/>
        </g>}

        {art === "fruit-mochi" && <g>
          <circle cx="300" cy="186" r="142" fill="#fff7ed" stroke="#c78d98" strokeWidth="4"/>
          <circle cx="300" cy="186" r="125" stroke="#e1b5ba" strokeWidth="2"/>
          <path d="M181 253q115 29 238-2l-14 26q-111 29-212-1Z" fill="#e8ccd1" opacity=".7"/>
          <ellipse cx="252" cy="146" rx="56" ry="15" fill="#c99896" opacity=".2"/>
          <path d="M198 144c-9-28 8-62 47-64 35-3 66 24 63 55-2 31-99 39-110 9Z" fill="#fffaf2" stroke="#d8b6ac" strokeWidth="2.5"/>
          <path d="M216 115q10-22 34-22" stroke="#ffffff" strokeWidth="7" strokeLinecap="round"/>
          <path d="M210 150q43 10 85-4" stroke="#efdfd3" strokeWidth="4" strokeLinecap="round"/>
          <g transform="translate(346 169) rotate(12)">
            <path d="M-61 29q-9-76 59-81 65-1 63 81c-22 19-97 19-122 0Z" fill="#fffaf2" stroke="#d5ada7" strokeWidth="3"/>
            <path d="M-47 25q-5-61 45-65 48-2 48 65c-25 12-67 12-93 0Z" fill="#875453"/>
            <path d="M-34 17q-9-22 2-39 15-18 31-3 17-16 31 1 13 16 2 40L0 32Z" fill="#d75e6d" stroke="#b44757" strokeWidth="2"/>
            <path d="M-1-23q-9 21 1 46 12-25-1-46Z" fill="#f6bac0"/>
            {[[ -22,-7],[-21,8],[-14,17],[20,-7],[21,8],[14,17]].map(([x,y]) => <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="1.8" ry="3" fill="#f8d2a6"/>)}
          </g>
          <g transform="translate(252 244) rotate(-9)">
            <path d="M-64 24q-7-78 60-80 68-1 66 80c-23 17-100 19-126 0Z" fill="#fffaf2" stroke="#d5ada7" strokeWidth="3"/>
            <path d="M-49 20q-5-60 46-64 51-1 50 64c-27 13-69 13-96 0Z" fill="#875453"/>
            <path d="M-34 10q-10-23 2-39 13-17 29-3 20-14 33 4 12 18 0 39L-2 31Z" fill="#df6576" stroke="#bc495f" strokeWidth="2"/>
            <path d="M-3-29q-10 25 1 53 13-26-1-53Z" fill="#f8b9c3"/>
            {[[-23,-11],[-22,3],[-14,15],[20,-10],[21,4],[13,16]].map(([x,y]) => <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="1.8" ry="3" fill="#ffe1ac"/>)}
          </g>
          <path d="M355 249q-20-17-25 6-2 18 23 35 24-14 23-34-4-23-21-7Z" fill="#cf5367" stroke="#b34455" strokeWidth="2"/>
          <path d="m355 250-18-14 16 4 7-11 1 13 14-3-12 11" fill="#758662"/>
          <path d="m342 262 2 4m12-3 1 4m10-6-1 4m-11 9 1 4" stroke="#f8d6a1" strokeWidth="2.5" strokeLinecap="round"/>
        </g>}

        {art === "dubai-mochi" && <g>
          <circle cx="300" cy="186" r="142" fill="#faf0db" stroke="#a58761" strokeWidth="4"/>
          <circle cx="300" cy="186" r="125" stroke="#c9b78c" strokeWidth="2"/>
          <ellipse cx="261" cy="151" rx="63" ry="18" fill="#614638" opacity=".15"/>
          <path d="M199 147c-6-37 17-68 57-69 46-2 71 32 65 65-5 33-110 38-122 4Z" fill="#9b735d" stroke="#6d4a39" strokeWidth="3"/>
          <path d="M219 111q12-19 36-19" stroke="#bd9475" strokeWidth="6" strokeLinecap="round"/>
          <path d="M219 89q10 35 8 69m16-76q11 39 6 81m17-80q11 38 7 77m17-65q8 29 5 55" stroke="#55372c" strokeWidth="5" strokeLinecap="round"/>
          {[[352,181,13],[259,251,-13]].map(([x,y,r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-65 24q-7-81 64-82 67-2 65 82c-21 19-106 19-129 0Z" fill="#a67b62" stroke="#6d4a39" strokeWidth="3"/>
            <path d="M-49 20q-3-61 48-64 50-1 49 64c-23 13-75 13-97 0Z" fill="#93a064" stroke="#76834d" strokeWidth="2"/>
            <path d="m-32-8 17-8m11-14 18 8m13 5-11 14m-41 2 17 8m14-13 14 8m-46 6 5 14m20-10 15 12m13-17 10 8m-65 3 11-9" stroke="#d3c48b" strokeWidth="3" strokeLinecap="round"/>
            <path d="m-22-22 11 5m18-14 9 4m-45 25 9 2m21-5 10-4m-5 25 10-2m17-12 2 9" stroke="#667347" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M-38-42q-1 8-4 14m33-25 1 9m29-6 3 11m26 3 4 14" stroke="#55372c" strokeWidth="4" strokeLinecap="round"/>
          </g>)}
          {[[349,278,-35],[378,261,20],[208,199,-10]].map(([x,y,r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <ellipse rx="9" ry="15" fill="#d8c7a2" stroke="#ab926e" strokeWidth="2"/>
            <path d="M0-12q-9 13 0 24 10-12 0-24Z" fill="#8d9b5b"/>
          </g>)}
          <path d="m323 291 12-4m52-52 12 2m-183-24 12 3" stroke="#c3a671" strokeWidth="3" strokeLinecap="round"/>
        </g>}

        {art === "papet-vaudois" && <g>
          <circle cx="300" cy="186" r="142" fill="#fbf3e4" stroke="#668b9e" strokeWidth="5"/>
          <circle cx="300" cy="186" r="126" stroke="#a0bcc6" strokeWidth="2"/>
          <path d="M205 97q23-13 45-3m109 198q22-12 40-3M177 204q3 22 17 36m215-126q12 12 17 28" stroke="#759bab" strokeWidth="4" strokeLinecap="round"/>
          <path d="M198 162q10-39 50-44 34-21 71-6 43-9 68 24 34 22 25 60 5 40-35 62-39 28-80 18-51 11-78-19-32-27-21-60Z" fill="#dbd4aa" stroke="#b8af82" strokeWidth="2"/>
          {[[229,160,-15],[275,136,20],[347,138,-10],[380,184,15],[349,244,30],[274,251,-20],[222,221,15],[286,191,-12],[322,211,35]].map(([x,y,r]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="m-18-14 29-6 14 20-9 22-29-3-12-17Z" fill="#eee1b6" stroke="#c8b887" strokeWidth="2"/>
            <path d="m-18-14 7 16 27-3-5-19m-22 22-2 17" stroke="#d8c89a" strokeWidth="2"/>
            <path d="m-12-11 19-4" stroke="#fff1d0" strokeWidth="4" strokeLinecap="round"/>
          </g>)}
          {[[220,185,-22],[258,153,35],[321,133,5],[372,215,-30],[310,257,12],[246,238,-25],[282,213,30],[341,174,55]].map(([x,y,r]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-19-4q16-15 36 0v13q-19-9-36 1Z" fill="#91a475" stroke="#6c835b" strokeWidth="1.5"/>
            <path d="M-15 0q13-8 28 1m-25 5q12-5 24 0" stroke="#c5cd9c" strokeWidth="2" strokeLinecap="round"/>
          </g>)}
          <g transform="rotate(-24 302 187)">
            <path d="M235 168q58-40 123-1c15 10 12 36-8 41q-45-28-96-1c-25 9-43-22-19-39Z" fill="#a7644e" stroke="#754b3e" strokeWidth="3"/>
            <path d="M244 174q46-27 100-1" stroke="#d39570" strokeWidth="7" strokeLinecap="round"/>
            <path d="m261 168-4 20m28-26-3 19m27-18 2 18m22-11 3 17" stroke="#80513e" strokeWidth="3" strokeLinecap="round"/>
            <ellipse cx="352" cy="190" rx="17" ry="21" transform="rotate(-20 352 190)" fill="#cc9a7f" stroke="#845443" strokeWidth="3"/>
            <path d="m346 181 4 3m9 5-4 3m-7 8 4 2m1-24 5 2" stroke="#eed2ad" strokeWidth="4" strokeLinecap="round"/>
          </g>
          <g transform="translate(320 232) rotate(-24)">
            <path d="M-24-10v18c2 22 44 24 48 0v-18" fill="#a6634d" stroke="#754b3e" strokeWidth="2"/>
            <ellipse cy="-10" rx="24" ry="18" fill="#d2a083" stroke="#845443" strokeWidth="3"/>
            <path d="m-14-13 5 3m9-10 4 3m9 6-4 4m-15 5 5 2" stroke="#f1d9b4" strokeWidth="4" strokeLinecap="round"/>
          </g>
          <path d="M243 66c-12-14 10-20-1-34m51 26c-12-14 10-20-1-34m51 42c-12-14 10-20-1-34" stroke="#7395a4" strokeWidth="3" strokeLinecap="round" opacity=".65"/>
        </g>}

        {art === "broccoli-pasta" && <g>
          <circle cx="300" cy="186" r="141" fill="#faf3e3" stroke="#769da9" strokeWidth="5"/>
          <circle cx="300" cy="186" r="124" stroke="#a4bec3" strokeWidth="2"/>
          {Array.from({ length: 20 }, (_, i) => <path key={i} d="m296 53 4-3 4 3-4 3Z" fill="#648f9d" transform={`rotate(${i * 18} 300 186)`}/>)}
          <ellipse cx="300" cy="194" rx="111" ry="93" fill="#d7c98c" opacity=".4"/>
          {[[231,129,-25],[284,119,12],[345,130,35],[380,169,70],[360,217,-15],[329,262,18],[264,263,-25],[218,220,30],[221,173,-40],[280,177,25],[318,217,-30],[286,220,50],[331,162,-15]].map(([x,y,r]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-24 5q-10-31 17-34 34-7 37 24Q25 16 2 22-15 21-24 5Z" fill="#e6c785" stroke="#bfa16b" strokeWidth="2"/>
            <path d="M-17 4q21 13 40-7Q21 14 2 17-12 17-17 4Z" fill="#b79a62"/>
            <path d="M-16-7q-4-15 9-17m0 14q-1-13 8-14m-1 16q4-12 10-11m-3 15 11-8" stroke="#f6dfa6" strokeWidth="3" strokeLinecap="round"/>
          </g>)}
          {[[249,151,-25],[336,118,20],[374,205,60],[294,251,-15],[225,249,-35],[242,195,-60],[316,187,15]].map(([x,y,r]) => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="m-5 27 1-29 10-3 5 30Z" fill="#a6b77b" stroke="#6c8854" strokeWidth="2"/>
            <path d="m0 12-13-16m18 15 12-17" stroke="#a6b77b" strokeWidth="5"/>
            <path d="M-25-6q-10-17 5-21 0-15 15-13 13-12 23 2 17-4 19 11 15 12 0 24-8 10-21 2-14 12-24-5Z" fill="#65814d" stroke="#4a693c" strokeWidth="2"/>
            <path d="M-21-17q4-9 10-4m7-10q7-7 12 1m10 7q8-2 10 5m-26 8q7-6 13 0" stroke="#90a866" strokeWidth="4" strokeLinecap="round"/>
          </g>)}
          {[[260,124],[304,144],[353,180],[270,203],[341,237],[244,240],[304,282],[209,185],[356,148],[290,165],[316,232],[236,112],[386,228],[270,277],[202,213],[331,143]].map(([x,y],i) => <g key={`${x}-${y}`} fill={i % 2 ? "#b88b47" : "#c99e54"}>
            <path d={`m${x} ${y} 6-2 3 5-5 3Z`}/><circle cx={x + 10} cy={y + 6} r="2"/>
          </g>)}
          <path d="m268 143 4 2m77 63 5-2m-41 44 4 2m-75-35 3-3" stroke="#b35e43" strokeWidth="3" strokeLinecap="round"/>
          <path d="M395 269a26 26 0 0 1 43-11l-29 32Z" fill="#f0d46e" stroke="#c4a54c" strokeWidth="2"/>
          <path d="m410 283 20-24m-22 17 9-22" stroke="#fff0b4" strokeWidth="2"/>
        </g>}

        {art === "rice-steamed-pork" && <g>
          <ellipse cx="300" cy="208" rx="147" ry="111" fill="#ba8c58" stroke="#805c3b" strokeWidth="3"/>
          <path d="M157 197v36c0 63 286 63 286 0v-36" fill="#d3aa70" stroke="#805c3b" strokeWidth="3"/>
          {Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${168 + i * 19} 232v24`} stroke="#b28450" strokeWidth="3"/>)}
          <ellipse cx="300" cy="188" rx="147" ry="110" fill="#e3c38f" stroke="#9c7149" strokeWidth="4"/>
          <ellipse cx="300" cy="187" rx="126" ry="92" fill="#fff3dd" stroke="#be9665" strokeWidth="3"/>
          {[[211,189,-28],[235,243,-12],[300,260,4],[368,241,28],[393,186,60]].map(([x,y,r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-26-16q28-12 50 1v15q-25 37-50-1Z" fill="#9b5c73" stroke="#774356" strokeWidth="2"/>
            <path d="M-22-13q24-9 42 1v12q-20 26-42-1Z" fill="#edbf65"/>
            <path d="m-13-4 17-3m-8 15 10-3" stroke="#f8d88e" strokeWidth="4" strokeLinecap="round"/>
          </g>)}
          {[[239,148,-25],[291,135,-10],[344,150,15],[258,197,-17],[313,200,10],[356,205,22]].map(([x,y,r],index) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-23-24q22-9 46 0l3 40q-19 18-51 3Z" fill="#b47a51" stroke="#8a5a3b" strokeWidth="2"/>
            <path d="M-19-9q18 8 38 0m-38 18q16 9 39 0" stroke="#ead1a2" strokeWidth="7"/>
            <path d="M-23-24q22-9 46 0l3 40q-19 18-51 3Z" fill="#d6ac73" fillOpacity=".45"/>
            {Array.from({ length: 15 }, (_, i) => <ellipse key={i} cx={-18 + (i % 5) * 8} cy={-18 + Math.floor(i / 5) * 14 + (i % 2) * 3} rx="2.2" ry="3.3" transform={`rotate(${index * 12} ${-18 + (i % 5) * 8} ${-18 + Math.floor(i / 5) * 14 + (i % 2) * 3})`} fill={i % 3 === 0 ? "#f0d49e" : "#b98b50"}/>)}
          </g>)}
          <path d="m249 119 9-4m45 53 8 3m28 52 8-4m-62 13 8 2m83-57 6 4" stroke="#63764a" strokeWidth="5" strokeLinecap="round"/>
          <path d="M249 76c-18-19 13-23-2-43m52 34c-18-19 13-23-2-43m54 52c-18-19 13-23-2-43" stroke="#9c7f6a" strokeWidth="3" opacity=".6" strokeLinecap="round"/>
          <path d="M179 284q121 52 242 0" stroke="#e6c48d" strokeWidth="5"/>
        </g>}

        {art === "buckwheat-galette" && <g>
          <circle cx="300" cy="186" r="139" fill="#f5efdf" stroke="#708e9a" strokeWidth="4"/>
          <g transform="rotate(-9 300 190)">
            <rect x="186" y="82" width="228" height="216" rx="9" fill="#a7825e" stroke="#785b44" strokeWidth="2.5"/>
            <rect x="211" y="107" width="178" height="166" rx="10" fill="#e9ce87"/>
            <path d="m223 125 62-12 12 67-69 18Zm84-4 65 13-14 65-59-14Zm-71 78 73-9 9 63-68 8Zm87-7 50 13-8 47-49 3Z" fill="#c98e7c" stroke="#ac7164" strokeWidth="2"/>
            <path d="m231 136 39-9m51 11 35 7m-104 64 40-5m43 17 16 5" stroke="#e4b6a1" strokeWidth="4" strokeLinecap="round"/>
            <path d="m186 82 228 0-31 38-166-2Z" fill="#b79772" stroke="#80654c" strokeWidth="2"/>
            <path d="m186 82 34 35 0 147-34 34Z" fill="#c1a27a" stroke="#80654c" strokeWidth="2"/>
            <path d="m414 82-33 38-1 145 34 33Z" fill="#ad8b66" stroke="#80654c" strokeWidth="2"/>
            <path d="m186 298 34-36 160 0 34 36Z" fill="#b4936c" stroke="#80654c" strokeWidth="2"/>
            {Array.from({ length: 24 }, (_, i) => {
              const side = i % 4;
              const along = 229 + Math.floor(i / 4) * 27;
              const x = side === 0 || side === 2 ? along : side === 1 ? 201 : 399;
              const y = side === 1 || side === 3 ? along - 108 : side === 0 ? 99 : 281;
              return <circle key={i} cx={x} cy={y} r={i % 3 + 1.6} fill="#715a46" opacity=".65"/>;
            })}
            <path d="M247 158q-5-30 25-27 20-21 42-4 34-8 38 21 30 13 14 38 14 28-13 39-5 30-35 24-26 17-44-4-35 6-34-27-24-22-2-42Z" fill="#fff7de" stroke="#e6d9b5" strokeWidth="2"/>
            <circle cx="303" cy="184" r="31" fill="#e7b843" stroke="#c99931" strokeWidth="2"/>
            <path d="M281 180q3-17 20-19" stroke="#f3d477" strokeWidth="5" strokeLinecap="round"/>
            <path d="m265 213 5 2m72-53 4-2m-47 57 3 2m23-75 4 1m-48 62 3-1" stroke="#5c5348" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="m237 246 9-5m110 0 9 4m-33 13 6-4" stroke="#6d8656" strokeWidth="3" strokeLinecap="round"/>
          </g>
          <path d="m410 264 15-15 8 17 15-6-1 20 11 6-16 9 1 12-20-5-8 11-10-17Z" fill="#82966a" stroke="#5b7351" strokeWidth="2"/>
          <path d="m415 298 14-31m-8 17 17-5m-15 2-5-10" stroke="#bdc69b" strokeWidth="2"/>
        </g>}

        {art === "cabbage-rolls" && <g>
          <ellipse cx="300" cy="190" rx="125" ry="113" fill="#fcf0d9" stroke="#7797a4" strokeWidth="4"/>
          <path d="M206 139q31-46 95-41 88 7 106 67 17 56-47 96-65 37-122 1-57-38-32-123Z" fill="#ad784b"/>
          <path d="M218 147q18-33 53-37m71 153q29-10 46-36" stroke="#cf9f66" strokeWidth="5" strokeLinecap="round"/>
          {[[268,155,-28],[316,220,-25]].map(([x,y,r])=><g key={x+":"+y} transform={`translate(${x} ${y}) rotate(${r})`}>
            <rect x="-54" y="-29" width="108" height="58" rx="26" fill="#e6dfab" stroke="#9d985f" strokeWidth="2.5"/>
            <path d="M-38-21q29 4 64 37M-38 16q16-24 49-38m-18 24 43-7m-38 10 22 17m-34-5-15 3" stroke="#b5b276" strokeWidth="2" strokeLinecap="round"/>
            <path d="M-18-26q-1 29 16 54m13-55q0 21 21 46" stroke="#f4edc9" strokeWidth="5" strokeLinecap="round"/>
            <path d="m-38-9 16 5m24-16 10 4m13 31 13-4m-55 13 12 2" stroke="#b58a42" strokeWidth="6" strokeLinecap="round"/>
            <path d="M-45-5q-8 9 1 17m85-22q7 10-1 18" stroke="#d0c68a" strokeWidth="3" strokeLinecap="round"/>
          </g>)}
          <g transform="translate(355 135) rotate(25)">
            <path d="M-23-17 11-24q18 7 17 28L-6 22Z" fill="#e5dca5" stroke="#aaa36c" strokeWidth="2"/>
            <ellipse cx="-9" cy="3" rx="23" ry="25" fill="#eee5be" stroke="#b8b078" strokeWidth="3"/>
            <ellipse cx="-9" cy="3" rx="17" ry="19" fill="#a98460"/>
            <path d="m-16-7 5 2m6-5 4 3m-23 10 5 3m14 1 4 2m-15 6 6 3m-7-7 4-1" stroke="#d8bd92" strokeWidth="4" strokeLinecap="round"/>
            <path d="m6-18 10 8m-4-1 10 6" stroke="#f7efd0" strokeWidth="3"/>
          </g>
          {[[211,232,-10],[241,273,17],[376,247,-20]].map(([x,y,r])=><g key={x+":"+y} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-21-10q8-17 26-13 23 5 19 25-5 24-25 24-24-2-20-36Z" fill="#ead093" stroke="#ba985b" strokeWidth="2"/>
            <path d="m-14-9 11-7 14 9-3 15-20 3Z" fill="#f7e4b5"/>
            <path d="m-8-9 7-2m7 19 5-2" stroke="#fff0cb" strokeWidth="3" strokeLinecap="round"/>
          </g>)}
          <path d="m269 258 9-7m53-144 8 4m-123 83 9 4m133 4 9-5m-20 80 9-2" stroke="#688355" strokeWidth="4" strokeLinecap="round"/>
          <path d="m282 103 7 2m-26 168 6 3m116-83 8 4" stroke="#e2be83" strokeWidth="4" strokeLinecap="round"/>
        </g>}

        {art === "kiritanpo" && <g>
          <path d="M179 163h-21q-10 0-10 11v28q0 11 10 11h21m242-50h21q10 0 10 11v28q0 11-10 11h-21" stroke="#584237" strokeWidth="13" strokeLinejoin="round"/>
          <ellipse cx="300" cy="190" rx="130" ry="118" fill="#645043" stroke="#42352d" strokeWidth="3"/>
          <ellipse cx="300" cy="188" rx="119" ry="108" fill="#b78348" stroke="#e3caa0" strokeWidth="4"/>
          <path d="M205 214q28 56 99 64 64 2 96-62" stroke="#d7a965" strokeWidth="5" strokeLinecap="round"/>
          {[[270,113,16],[322,256,-20],[374,196,40],[280,205,-38]].map(([x,y,r])=><g key={x+":"+y} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="m-20-13 14-7 27 11 5 16-18 14-29-8Z" fill="#e9d6ad" stroke="#a47745" strokeWidth="2"/>
            <path d="m-13-7 20 6m-21 3 24 6" stroke="#f8e9c6" strokeWidth="3" strokeLinecap="round"/>
          </g>)}
          {[[224,219,-24],[278,256,30],[330,193,-15]].map(([x,y,r])=><g key={x+":"+y} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="m-14-14 29 25m-24-30 29 25m-38-9 29 25" stroke="#ead2a1" strokeWidth="5" strokeLinecap="round"/>
            <path d="m-14-14 29 25m-24-30 29 25" stroke="#9b693d" strokeWidth="1.3" strokeLinecap="round"/>
          </g>)}
          {[[228,137,-24],[296,153,24],[241,194,-14],[317,231,35]].map(([x,y,r])=><g key={x+":"+y} transform={`translate(${x} ${y}) rotate(${r})`}>
            <rect x="-28" y="-16" width="56" height="32" rx="12" fill="#f9ebc9" stroke="#b98236" strokeWidth="2"/>
            <path d="M-16-10h28m-28 20h28" stroke="#ce984c" strokeWidth="4" strokeLinecap="round"/>
            <ellipse cx="21" rx="6" ry="13" fill="#fff5d9" stroke="#dfc395" strokeWidth="1.5"/>
            <path d="m-14-4 4 2m4-3 3 2m-13 6 3 1m10-2 4 2m-1-10 4 1m-6 7 3 1m-21-2 3 1m30-5 2 1m-1 7 2 1" stroke="#d8c5a1" strokeWidth="2" strokeLinecap="round"/>
          </g>)}
          {[[341,121,-25],[378,167,26],[354,267,-10]].map(([x,y,r])=><g key={x+":"+y} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-4 0q2 17-5 25h13q5-13 3-25" fill="#e9d7b6" stroke="#a0805f" strokeWidth="1.5"/>
            <path d="M-23 2q3-28 25-25 17 2 21 25Z" fill="#93704e" stroke="#654d36" strokeWidth="2"/>
            <path d="M-15 0h31m-23-14 12 8" stroke="#c1a079" strokeWidth="2" strokeLinecap="round"/>
          </g>)}
          <g transform="translate(373 219) rotate(24)">
            <path d="M-9 25-13-30M0 28 2-38M9 26 17-25" stroke="#b8cb81" strokeWidth="4" strokeLinecap="round"/>
            <path d="m-13-13-10-9m11 3 10-8M2-20l-11-9m11 3 11-8m1 25 12-9m-10 3-9-9" stroke="#567143" strokeWidth="4" strokeLinecap="round"/>
            <path d="m-22-22-7-2m7 2-2-7m28-3 7-4m-3 5 6 1m9 10 6-4m-5 4 6 3" stroke="#75914f" strokeWidth="4" strokeLinecap="round"/>
          </g>
          <path d="m203 169 8-10m88 130 10-2m34-80 10-8m-67-93 8-5" stroke="#dce0a6" strokeWidth="7" strokeLinecap="round"/>
          <path d="M252 61q-8-9 0-19m48 17q-8-9 0-19m48 21q-8-9 0-19" stroke="#fff8e7" strokeWidth="4" strokeLinecap="round" opacity=".75"/>
        </g>}

        {art === "shrimp-etouffee" && <g>
          <ellipse cx="300" cy="188" rx="120" ry="109" fill="#e7dbc0" stroke="#829da5" strokeWidth="4"/>
          <path d="M274 84q80-7 121 68 34 63-22 112-45 42-113 15-42-18-47-74-7-81 61-121Z" fill="#a96738"/>
          <path d="M316 103q57 7 73 64 14 49-21 82-24 23-64 21" stroke="#c58748" strokeWidth="10" strokeLinecap="round"/>
          <path d="M221 111q-43 33-38 92 5 57 50 71 34 9 55-20 14-23 5-63-6-30-2-62-5-35-36-33Z" fill="#fff1d3" stroke="#d8c497" strokeWidth="2"/>
          {Array.from({ length: 33 }, (_, i) => {
            const angle = i * 2.39996;
            const radius = 42 * Math.sqrt((i + 1) / 34);
            const x = 240 + Math.cos(angle) * radius;
            const y = 187 + Math.sin(angle) * radius * 1.7;
            return <path key={i} d="M-3 0h6" transform={`translate(${x} ${y}) rotate(${i * 29})`} stroke={i % 3 ? "#e6d5ac" : "#fffaf0"} strokeWidth="3" strokeLinecap="round"/>;
          })}
          {[[318,127,-30],[365,167,34],[318,199,-5],[360,239,60],[291,263,18]].map(([x,y,r])=><g key={x+":"+y} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M12-18C-12-30-31-3-18 14-9 26 10 22 14 9" stroke="#914c35" strokeWidth="16" strokeLinecap="round"/>
            <path d="M12-18C-12-30-31-3-18 14-9 26 10 22 14 9" stroke="#edaa7f" strokeWidth="12" strokeLinecap="round"/>
            <path d="m7-19-4 8m-15-7 6 8m-15 4 9 2m-8 10 8-3m2 13 3-8" stroke="#c77652" strokeWidth="2" strokeLinecap="round"/>
            <path d="m14 7 5 7 11-1-7-10-7-2Z" fill="#cb7955"/>
            <path d="M-12-15q-9 5-9 14" stroke="#ffe0b4" strokeWidth="3" strokeLinecap="round"/>
          </g>)}
          {[[292,103],[389,208],[323,236],[345,285],[280,229],[346,150],[292,160]].map(([x,y])=><g key={x+":"+y} transform={`translate(${x} ${y})`}>
            <path d="m-6-4 11 1-2 9-10-2Z" fill="#718755"/>
            <path d="m10 8 8-2 1 7-7 1Z" fill="#dcb377"/>
          </g>)}
          <path d="m310 164 8 4m39 41 7-6m-50 83 8-4m64-156 4 6" stroke="#54794f" strokeWidth="4" strokeLinecap="round"/>
          <path d="M161 251a36 36 0 0 0 43 48Z" fill="#f5d16d" stroke="#e0b853" strokeWidth="3"/>
          <path d="m167 256 30 35m-27-27 5 20m4-13 13 14" stroke="#fff2b3" strokeWidth="3" strokeLinecap="round"/>
        </g>}
        {art === "alpine-macaroni" && <g>
          <ellipse cx="300" cy="189" rx="121" ry="107" fill="#ead8a9" stroke="#d2b886" strokeWidth="4"/>
          {Array.from({ length: 26 }, (_, i) => {
            const angle = i * 2.39996;
            const radius = 94 * Math.sqrt((i + 1) / 27);
            const x = 300 + Math.cos(angle) * radius;
            const y = 183 + Math.sin(angle) * radius * .85;
            return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 47})`}>
              <path d="M-11-10q-16 17 7 27" stroke="#bd9554" strokeWidth="13" strokeLinecap="round"/>
              <path d="M-11-11q-16 17 7 27" stroke="#f5df9d" strokeWidth="10" strokeLinecap="round"/>
              <ellipse cx="-11" cy="-11" rx="5" ry="3" fill="#b9965b"/>
              <ellipse cx="-4" cy="16" rx="5" ry="3" fill="#c5a364"/>
            </g>;
          })}
          {[[232,146,-10],[328,122,20],[365,209,-10],[271,247,12],[216,204,-18]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="m-15-13 24-2 9 21-25 8-12-15Z" fill="#e7ce97" stroke="#bf9f69" strokeWidth="2"/>
            <path d="m-15-13 24-2 4 10-29 4Z" fill="#fff0c5"/>
          </g>)}
          {[[277,144,-20],[321,185,25],[256,214,15],[344,236,-15],[301,260,10],[365,156,35]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-21-9q-6 22 17 25t26-16" stroke="#925328" strokeWidth="6" strokeLinecap="round"/>
            <path d="M-20-9q-4 17 16 21t22-13" stroke="#c68d42" strokeWidth="3" strokeLinecap="round"/>
          </g>)}
          <circle cx="174" cy="275" r="38" fill="#f8eee0" stroke="#a87571" strokeWidth="3"/>
          <circle cx="174" cy="275" r="30" fill="#e4ba70"/>
          <path d="M157 269q9-8 25-2m-29 12q12 10 31 1m-10-20 13 3" stroke="#f3d69b" strokeWidth="4" strokeLinecap="round"/>
          <path d="M414 247q-19-15-27 2-9 21 7 39 10 10 20 1 9 9 20-2 15-18 5-37-9-15-25-3Z" fill="#b55751" stroke="#8e4743" strokeWidth="2"/>
          <path d="m414 247 3-17" stroke="#71503b" strokeWidth="4" strokeLinecap="round"/>
          <path d="M418 235q10-12 24-7-9 14-24 7Z" fill="#89946c"/>
          <path d="M397 252q-7 8-2 20" stroke="#da8b74" strokeWidth="4" strokeLinecap="round"/>
        </g>}
        {art === "cha-ca" && <g>
          <ellipse cx="300" cy="187" rx="119" ry="112" fill="#8daab4" stroke="#597c8d" strokeWidth="4"/>
          <path d="M300 100q51-24 82 22 39 46 13 102-30 58-71 44-29-10-30-54-6-65 6-114Z" fill="#eee2bd"/>
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${310+i*4} ${105+i*3}q${38-i*2} 5 ${42-i*2} 35t-${22+i} 31 ${8+i} 38q25 19 4 39`} stroke={i%3 ? "#fff6d8" : "#d9c99c"} strokeWidth="3" strokeLinecap="round"/>)}
          {[[233,128,-18],[273,191,16],[241,253,-14]].map(([x,y,r])=><g key={x+":"+y} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-39-21q36-17 77-2l-3 39q-32 20-70 2Z" fill="#d6a740" stroke="#9a732f" strokeWidth="3"/>
            <path d="M-34-17q32-10 63-2l-2 21q-31 13-60 1Z" fill="#edc25b"/>
            <path d="M-35 12q34 13 70-2l-1 8q-30 18-65 2Z" fill="#778e94"/>
            <path d="m-19-15-6 25m23-29-4 32m23-31-4 28" stroke="#bc8a32" strokeWidth="3" strokeLinecap="round"/>
            <path d="m-28-10 12-3m15-1 13 2" stroke="#ffe08b" strokeWidth="4" strokeLinecap="round"/>
          </g>)}
          {[[217,173,-28],[280,113,20],[294,248,-20],[342,269,24]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M0 23V-23m0 8-16-8m16 13 16-9M0 1l-21-8m21 17 20-9M0 18l-16-6" stroke="#4b704d" strokeWidth="3" strokeLinecap="round"/>
            <path d="m-16-23-3-6m5 7 3-8m27 11 4-6m-7 8-1-6m-21 27-7-4m7 6-1 5m37-14 6-3m-6 5 3 6" stroke="#719657" strokeWidth="2" strokeLinecap="round"/>
          </g>)}
          <path d="m206 208 12-27m82-24 13-20m-41 147 20-17m71-42 20-3" stroke="#d6dc9d" strokeWidth="7" strokeLinecap="round"/>
          {[[351,129,-20],[373,165,25],[324,225,15],[351,246,-20],[276,145,35],[312,283,-10]].map(([x,y,r])=><g key={x+":"+y} transform={`translate(${x} ${y}) rotate(${r})`}>
            <ellipse rx="7" ry="4" fill="#c48a44" stroke="#a16b33" strokeWidth="1.5"/>
            <path d="M-4 0h8" stroke="#edbd79" strokeWidth="2" strokeLinecap="round"/>
          </g>)}
          <path d="m357 188 16 9m-50-83 8 6m-95 118 11-3" stroke="#b3573f" strokeWidth="4" strokeLinecap="round"/>
          <circle cx="177" cy="282" r="28" fill="#f6edd7" stroke="#597c8d" strokeWidth="3"/>
          <circle cx="177" cy="282" r="21" fill="#bb8152"/>
          <path d="m170 276 5 3m8 6 5-3" stroke="#d76744" strokeWidth="4" strokeLinecap="round"/>
        </g>}
        {art === "pumpkin-risotto" && <g>
          <path d="M191 184q-4-72 73-96 70-20 125 47 48 63-13 126-66 57-137 14-48-29-48-91Z" fill="#dca248" stroke="#f0c870" strokeWidth="6"/>
          <path d="M211 173q-4-41 42-62m111 19q26 27 28 55m-33 76q-36 22-69 14m-54-23-17-28" stroke="#efc56c" strokeWidth="8" strokeLinecap="round"/>
          {Array.from({ length: 68 }, (_, i) => {
            const angle = i * 2.39996;
            const radius = 102 * Math.sqrt((i + 1) / 69);
            const x = 300 + Math.cos(angle) * radius;
            const y = 185 + Math.sin(angle) * radius * .88;
            return <ellipse key={i} cx={x} cy={y} rx="6.5" ry="2.8" transform={`rotate(${i * 37} ${x} ${y})`} fill={i % 3 ? "#f7d992" : "#bb7e35"} opacity={i % 3 ? ".92" : ".55"}/>;
          })}
          {[[241,139,-18],[335,117,20],[368,217,-12],[282,251,12],[218,211,-25]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="m-15-13 23-4 12 20-26 10-15-14Z" fill="#de8536" stroke="#b9742f" strokeWidth="2"/>
            <path d="m-15-13 21-2 8 10-25 5Z" fill="#f2b856"/>
            <path d="m-11 0 4 13 27-10-6-8Z" fill="#e99c40"/>
          </g>)}
          {[[286,120],[228,178],[313,209],[351,170],[334,262],[266,217]].map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}>
            <path d="M-10-7q5-8 13-3l9 6-3 10-13 4-9-9Z" fill="#8d593a" stroke="#724b33" strokeWidth="2"/>
            <path d="m-6-4 6-1m3 5 3 2m-9 2 1 2" stroke="#bd8a55" strokeWidth="3" strokeLinecap="round"/>
          </g>)}
          <path d="m274 162 18-8 11 9-20 8Zm51 72 17-4 9 7-19 5Zm-64-34 12-9 9 4-12 9Z" fill="#fff0ca"/>
          <path d="m282 149 8-5m-25 92 8-4m85-88 7 4m-45 122 7 3m-53-86 7 2m59 15 8-3" stroke="#788052" strokeWidth="4" strokeLinecap="round"/>
          <path d="M444 249q13 10 0 24L402 321" stroke="#6e6660" strokeWidth="9" strokeLinecap="round"/>
          <ellipse cx="452" cy="240" rx="15" ry="24" transform="rotate(38 452 240)" fill="#b7aea0" stroke="#7e756b" strokeWidth="3"/>
          <path d="m445 228 8-7" stroke="#e6dfd0" strokeWidth="4" strokeLinecap="round"/>
        </g>}
        {art === "crab-curry" && <g>
          <ellipse cx="300" cy="189" rx="118" ry="108" fill="#d3a243" stroke="#e8c875" strokeWidth="5"/>
          <path d="M219 204q-28-26-5-49t58-18 46-25 58 38-8 47 11 45-61 31-54-10-45-59Z" fill="#e7bd60"/>
          <path d="M235 210q-22-21-14-41m56-35q23-13 40-9m47 96q-8 26-32 28m-61 0-19-8" stroke="#f6d990" strokeWidth="7" strokeLinecap="round"/>
          {[[258,157,-25],[330,224,30]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="m-31-4-27-17-14 8m38 23-30-3-14 21m48-2-27 9-2 22m83-43 26-17 15 8m-39 21 30-3 14 21m-48-2 27 9 2 22" stroke="#b75a3b" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M-41 12q-3-40 14-49 31-14 52 0 22 16 16 49Z" fill="#d87a48" stroke="#a74c31" strokeWidth="3"/>
            <path d="M-30 2q0-25 22-31m16-3q12 2 19 15" stroke="#efaa6e" strokeWidth="5" strokeLinecap="round"/>
            <path d="M-40 12h81l-7 16-60 3Z" fill="#f2dcc1" stroke="#b6754f" strokeWidth="3"/>
            <path d="m-21 18 1 10m12-12 2 14m12-14 2 12m11-13 3 11" stroke="#d2b393" strokeWidth="3"/>
          </g>)}
          {[[376,140,30],[216,255,-28]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-9 32-15 9q-18-17-8-34l13 14 3-25q22 10 25 29L8 18 9 33Z" fill="#da8051" stroke="#a95136" strokeWidth="3" strokeLinejoin="round"/>
            <path d="M-10 2q8 8 15 3m-2 16 1 8" stroke="#f1b079" strokeWidth="4" strokeLinecap="round"/>
          </g>)}
          {[[288,103,-18],[201,184,30],[389,226,25],[273,274,-20]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M0 16V-17m0 10q-22-21-22-3 1 15 22 13m0-4q22-20 22-3-1 16-22 13" stroke="#6d8549" strokeWidth="3" fill="#819b56" strokeLinecap="round"/>
          </g>)}
          <path d="M319 114q15 3 24 15m-103 85q12 13 28 12m84 48q16-4 22-15" stroke="#bd4d32" strokeWidth="7" strokeLinecap="round"/>
          <path d="m287 189 10 5m-7 35 10-4m19-48 8 2m-94 54 9 1" stroke="#f7e1a1" strokeWidth="5" strokeLinecap="round"/>
        </g>}
        {art === "imoni" && <g>
          <path d="M177 174h-35q-17 0-17 16t17 16h35m246-32h35q17 0 17 16t-17 16h-35" stroke="#586d78" strokeWidth="12"/>
          <circle cx="300" cy="186" r="128" fill="#718c9a" stroke="#495f6c" strokeWidth="6"/>
          <circle cx="300" cy="186" r="113" fill="#ab7954" stroke="#d4b083" strokeWidth="5"/>
          <path d="M203 168q5-37 34-51m108 151q26-13 38-43" stroke="#e6c393" strokeWidth="5" strokeLinecap="round"/>
          {[[253,115,-15],[355,174,25],[262,245,-25],[357,245,20]].map(([x,y,r])=><g key={x+":"+y} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-25-13q4-14 18-12l29 10q13 9 7 20l-22 10q-13 3-22-7Z" fill="#8a6253" stroke="#62483c" strokeWidth="2"/>
            <path d="M-18-8q10 4 22 1t18 9m-27 9 9-5" stroke="#c59a7e" strokeWidth="4" strokeLinecap="round"/>
          </g>)}
          {[[211,191,-15],[322,111,18],[331,256,-20]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-17-13 12-17 24-2 14 20-14 14-23 0Z" fill="#b4aaa1" stroke="#8c8078" strokeWidth="3"/>
            <path d="m-9-5 1 1m12-4 1 1m6 10 1 1m-14 3 1 1m-9-2 1 1" stroke="#72675f" strokeWidth="3" strokeLinecap="round"/>
          </g>)}
          {[[263,159,-18],[345,209,22],[264,265,-12],[372,137,15]].map(([x,y,r])=><g key={x+":"+y} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-25-8q0-23 22-24 27-2 30 21l-3 24q-8 18-27 17-24-2-24-24Z" fill="#e9d9bc" stroke="#c3a77f" strokeWidth="3"/>
            <path d="M-17-6q-1-17 17-19" stroke="#fff1d7" strokeWidth="6" strokeLinecap="round"/>
            <path d="m-12 11 3 5m19-2 3-5" stroke="#cbb08b" strokeWidth="2" strokeLinecap="round"/>
          </g>)}
          {[[224,138,-35],[312,181,30],[312,281,-30],[384,221,35]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-8-18h16v34q-8 7-16 0Z" fill="#d5d8b0" stroke="#8b9d74" strokeWidth="2"/>
            <ellipse cy="-18" rx="8" ry="5" fill="#f1eaca" stroke="#8b9d74" strokeWidth="2"/>
            <path d="M-3-9v22m6-24v20" stroke="#b0bc8f" strokeWidth="2"/>
          </g>)}
          <path d="M265 42q-10-12 0-26m35 27q-10-12 0-26m35 32q-10-12 0-26" stroke="#f9edda" strokeWidth="4" strokeLinecap="round" opacity=".9"/>
        </g>}
        {art === "sundae-bokkeum" && <g>
          <path d="M168 172h-28q-15 0-15 15t15 15h28m264-30h28q15 0 15 15t-15 15h-28" stroke="#51433e" strokeWidth="12"/>
          <circle cx="300" cy="186" r="128" fill="#55423a" stroke="#352f2d" strokeWidth="7"/>
          <circle cx="300" cy="186" r="115" fill="#b66549" stroke="#d19770" strokeWidth="3"/>
          <path d="M214 197q-14-55 48-61t85 56-79 15 20 56 89-51m-156-52q36-44 82-17t10 67-65 13 24-29 60 20" stroke="#e6b47c" strokeWidth="6" strokeLinecap="round"/>
          {[[221,147,-25],[356,135,30],[340,245,-15],[244,247,25]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-23-14 14-18 26 13-15 22Z" fill="#d9c78f" stroke="#f0dfaf" strokeWidth="3"/>
            <path d="m-16-8 31 17m-30-2 14 8m-2-26 7 8" stroke="#b9af73" strokeWidth="2"/>
          </g>)}
          {[[254,119,-24],[327,145,18],[220,202,-20],[300,214,26],[375,198,-18],[297,275,-25]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <ellipse cy="7" rx="26" ry="22" fill="#463332"/>
            <ellipse rx="26" ry="22" fill="#67504b" stroke="#392d2c" strokeWidth="4"/>
            <path d="m-15-7 9-5m8-1 10 5m-24 7 8 6m7-2 9-5m-12 10 5 3" stroke="#bb9681" strokeWidth="3" strokeLinecap="round"/>
            <path d="m-10-15 7-2m18 8 4 6" stroke="#a97c65" strokeWidth="2" strokeLinecap="round"/>
          </g>)}
          {[[287,103,-25],[248,220,30],[357,260,-18]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M0-29Q-30-12-21 8L0 27 21 8Q30-12 0-29Z" fill="#6e8151" stroke="#4b623c" strokeWidth="2"/>
            <path d="M0-20v42m0-11-12-10M0-1l13-11m-13 4-10-8" stroke="#a6b17b" strokeWidth="2"/>
          </g>)}
          <path d="m273 166 6 2m64 35 5-3m-112 30 6 2m46 3 5-2m-17-87 6 3m57 92 6 2" stroke="#efcba1" strokeWidth="3" strokeLinecap="round"/>
          <path d="M264 47q-9-11 1-23m31 20q-8-12 2-24m33 30q-8-11 1-22" stroke="#fff4dc" strokeWidth="4" strokeLinecap="round" opacity=".85"/>
        </g>}
        {art === "bread-dumplings" && <g>
          <ellipse cx="300" cy="195" rx="116" ry="99" fill="#ccb28e" stroke="#b49a78" strokeWidth="2"/>
          <path d="M208 198q-5-40 32-60m98 128q32-9 47-44" stroke="#f0ddba" strokeWidth="6" strokeLinecap="round"/>
          {[[248,144,41],[338,163,40],[290,234,43]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y})`}>
            <ellipse cy="6" rx={r+2} ry={r-1} fill="#a8885f" opacity=".25"/>
            <circle r={r} fill="#dfc795" stroke="#b89662" strokeWidth="3"/>
            <path d={`M${-r+11} 1q-1-${r-13} ${r-3}-${r-13}`} stroke="#f4e3b8" strokeWidth="6" strokeLinecap="round"/>
            <path d="m-16-8 8-4m16-7 7 4m-27 30 8 4m18-12 7-4" stroke="#b39763" strokeWidth="4" strokeLinecap="round"/>
            <path d="m-4-21 5 4m-17 22 5-2m21 15 5-3" stroke="#7c8860" strokeWidth="3" strokeLinecap="round"/>
          </g>)}
          {[[212,208,-22],[305,105,24],[377,214,28],[237,264,-32],[359,265,22]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-6-1h12l5 24h-22Z" fill="#e0c9a2" stroke="#a88a67" strokeWidth="2"/>
            <path d="M-23 1q-3-27 23-27t23 27Z" fill="#a98766" stroke="#87694f" strokeWidth="2"/>
            <path d="M-15-8q5-12 18-10" stroke="#cfb28b" strokeWidth="4" strokeLinecap="round"/>
            <path d="m-15 1 9 8m5-8 1 11m7-11 9 5" stroke="#b79a78" strokeWidth="2"/>
          </g>)}
          <g transform="translate(406 290) rotate(18)">
            <path d="M-28-12q-8-37 27-40 32 3 28 36l-8 29-43-1Z" fill="#d4b77f" stroke="#ad8c57" strokeWidth="3"/>
            <ellipse rx="28" ry="25" fill="#f0dfb3" stroke="#b79b69" strokeWidth="3"/>
            <path d="m-14-9 7-5m12-1 9 5m-20 18 8 4m11-5 5-6" stroke="#c3a472" strokeWidth="5" strokeLinecap="round"/>
            <path d="m-5-3 4 2m-15 13 5-3m17-18 3 4" stroke="#829066" strokeWidth="3" strokeLinecap="round"/>
          </g>
          <path d="m314 198 8-3m-92-26 6 3m88 73 7 3m43-65 6-4" stroke="#78865b" strokeWidth="3" strokeLinecap="round"/>
        </g>}
        {art === "lotus-rib-soup" && <g>
          <circle cx="300" cy="186" r="119" fill="#8399a6" stroke="#596f7e" strokeWidth="3"/>
          <circle cx="300" cy="186" r="106" fill="#d4b7a8" stroke="#ebd6c2" strokeWidth="5"/>
          <path d="M209 172q-1-37 37-56m101 143q28-11 39-42" stroke="#f4e1c9" strokeWidth="5" strokeLinecap="round"/>
          {[[285,130,-18],[352,191,25],[259,235,-22]].map(([x,y,r])=><g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-30-16q2-15 24-16l27 4q15 9 13 25l-5 22q-10 13-32 9l-25-10Z" fill="#ab8070" stroke="#835f52" strokeWidth="3"/>
            <path d="M-23-9q20-11 44 1m-43 16q15 10 35 5" stroke="#c9a28d" strokeWidth="5" strokeLinecap="round"/>
            <path d="m-5-20 12 2 1 37-12 2Z" fill="#f0dec9" stroke="#d1b69e" strokeWidth="2"/>
            <ellipse cx="2" cy="19" rx="8" ry="5" fill="#f4e5ce" stroke="#d1b69e" strokeWidth="2"/>
          </g>)}
          {[[235,165,-22],[337,119,28],[304,205,15],[349,259,-30]].map(([x,y,r])=><g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <ellipse cy="6" rx="31" ry="26" fill="#caa99e" stroke="#aa8a83" strokeWidth="2"/>
            <ellipse rx="31" ry="26" fill="#f0dccb" stroke="#bc9990" strokeWidth="2"/>
            {[[0,-14],[15,-9],[17,7],[0,15],[-16,8],[-15,-9]].map(([hx,hy])=><ellipse key={`${hx}-${hy}`} cx={hx} cy={hy} rx="5" ry="7" transform={`rotate(${hx*2} ${hx} ${hy})`} fill="#bf9a8d"/>)}
            <ellipse rx="4" ry="5" fill="#caa596"/>
            <path d="M-21-15q5-6 11-7" stroke="#fff1df" strokeWidth="3" strokeLinecap="round"/>
          </g>)}
          <path d="m270 178 10-5m51-17 9 3m-24 80 10-3m-97-31 8 3" stroke="#778d75" strokeWidth="4" strokeLinecap="round"/>
          <g transform="translate(431 274)">
            <path d="M-47-5q3 46 47 48T47-5Z" fill="#a1b4bd" stroke="#657f8e" strokeWidth="3"/>
            <ellipse cy="-5" rx="47" ry="22" fill="#e3d4bc" stroke="#657f8e" strokeWidth="3"/>
            <path d="M-40-7q3-17 20-16 7-16 24-12 15-7 25 9 14 3 12 19-33 22-81 0Z" fill="#fff3dd"/>
            <path d="m-22-12 7-3m17-9 7 2m13 9 6 3m-37 7 8 2m20-1 6-2" stroke="#d8c7aa" strokeWidth="3" strokeLinecap="round"/>
          </g>
          <path d="M268 69q-10-12 0-26m42 22q-8-12 2-27m34 37q-8-12 2-25" stroke="#fdf6e9" strokeWidth="4" strokeLinecap="round" opacity=".8"/>
        </g>}
        {art === "apple-cream-chicken" && <g>
          <ellipse cx="300" cy="191" rx="112" ry="97" fill="#ecd5ae" stroke="#d4b78c" strokeWidth="3"/>
          <path d="M211 182q14-53 63-59m-42 129q58 45 118 2" stroke="#fff0d1" strokeWidth="8" strokeLinecap="round"/>
          {[[264,144,-18],[335,164,21],[273,226,15],[352,230,-24]].map(([x,y,r])=><g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-32-17q5-20 29-16 23-6 34 12 10 16-3 31-9 18-36 13-26 2-28-16-8-14 4-24Z" fill="#c49361" stroke="#9c6b43" strokeWidth="3"/>
            <path d="M-23-12q22-15 45 1m-47 12q23 13 44 2" stroke="#e4bd83" strokeWidth="5" strokeLinecap="round"/>
            <path d="m-19-3 12-6m16 11 13-5m-24 19 9-3" stroke="#ab7444" strokeWidth="3" strokeLinecap="round"/>
          </g>)}
          {[[216,204,-25],[300,103,70],[386,186,160],[309,278,90]].map(([x,y,r])=><g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-13-32Q-43 6-8 35 15 38 23 27 1 7-13-32Z" fill="#b76251" stroke="#934738" strokeWidth="2"/>
            <path d="M-11-24Q-31 6-5 29 6 29 14 25-1 6-11-24Z" fill="#f0cd8d"/>
            <path d="M-14-8q-7 18 9 26" stroke="#d6a265" strokeWidth="4" strokeLinecap="round"/>
          </g>)}
          {[[232,114,-30],[308,195,30],[236,268,20],[372,132,30]].map(([x,y,r])=><g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-6-1h12l5 21h-22Z" fill="#d6bd93" stroke="#aa8b68" strokeWidth="2"/>
            <path d="M-20 1q-3-24 20-24t20 24Z" fill="#c3a17b" stroke="#997553" strokeWidth="2"/>
            <path d="M-13-7q4-11 17-10" stroke="#edcfaa" strokeWidth="3" strokeLinecap="round"/>
          </g>)}
          <g transform="translate(409 285) rotate(28)"><path d="M-29-35q28-23 52 0l5 61q-23 20-59 0Z" fill="#b58451" stroke="#8f633a" strokeWidth="3"/><path d="M-21-29q20-17 37 0l4 50q-17 14-44 0Z" fill="#edcf98"/>{[[-11,-17],[5,-5],[-8,12]].map(([x,y])=><ellipse key={x} cx={x} cy={y} rx="4" ry="3" fill="#c3a06a"/>)}</g>
          <path d="m253 191 6-4m73-67 6 4m-34 129 6-4m63-50 5 3" stroke="#8b9663" strokeWidth="3" strokeLinecap="round"/>
        </g>}
        {art === "ribollita" && <g>
          <path d="M190 160h-25q-17 0-17 21t17 21h25m220-42h25q17 0 17 21t-17 21h-25" stroke="#aa7050" strokeWidth="11" />
          <circle cx="300" cy="186" r="116" fill="#b77d5b" stroke="#8e5e42" strokeWidth="3"/><circle cx="300" cy="186" r="101" fill="#d6b989" stroke="#e9cda7" strokeWidth="5"/>
          {[[246,139,-20],[303,113,30],[370,170,-30],[337,256,15],[243,238,-15],[294,204,35]].map(([x,y,r])=><g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-18-7q-12-14 1-20 8-10 16 1 16-3 20 10l-6 25-19 14-10-16q-16-1-8-14Z" fill="#788257" stroke="#596545" strokeWidth="2"/><path d="m-2-18 5 33m-4-19 11-6m-9 17-11-8" stroke="#a5ad79" strokeWidth="3" strokeLinecap="round"/></g>)}
          {[[273,134,25],[332,140,-30],[231,190,40],[329,192,15],[275,238,-25],[351,223,45],[298,270,-15],[291,168,35]].map(([x,y,r])=><g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-10-4C-12-19 11-18 13-3S-8 20-10 5Q-4 0-10-4Z" fill="#f2e1b8" stroke="#b69c6c" strokeWidth="2"/><path d="m2-9 4 6" stroke="#fff1d1" strokeWidth="3" strokeLinecap="round"/></g>)}
          {[[258,174,-12],[318,228,20],[361,142,-25]].map(([x,y,r])=><g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-16-12 12-17 19 8 2 18-17 10Z" fill="#dac394" stroke="#ad8d5a" strokeWidth="3"/><path d="m-7-4 6-3m3 13 5-2" stroke="#f0dbaf" strokeWidth="4" strokeLinecap="round"/></g>)}
          {[[250,211],[318,164],[333,276],[219,162],[302,143]].map(([x,y])=><rect key={x} x={x-6} y={y-5} width="12" height="11" rx="3" transform={`rotate(20 ${x} ${y})`} fill="#d3915c"/>)}
          <path d="M229 162q-6-28 27-43M339 247q28-11 35-37" stroke="#b69642" strokeWidth="4" strokeLinecap="round"/>
          <g transform="translate(166 283) rotate(-22)"><path d="M-39-8q3-34 41-34t40 34v27h-81Z" fill="#b78652" stroke="#90653d" strokeWidth="3"/><path d="M-31-6q3-25 33-25t31 25v18h-64Z" fill="#e9d2a4"/>{[[-19,-5],[1,-19],[19,-4],[0,5]].map(([x,y])=><ellipse key={x} cx={x} cy={y} rx="4" ry="3" fill="#c7aa75"/>)}</g>
          <path d="M266 63q-12-17 0-31m35 27q-12-17 0-31m35 38q-12-17 0-31" stroke="#fff7e9" strokeWidth="4" strokeLinecap="round" opacity=".8"/>
        </g>}
        {art === "fried-chicken" && <g>
          {[[250,136,-20],[324,172,24],[257,233,-35],[354,244,15]].map(([x,y,r])=><g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-45-18q-8-19 14-23 8-17 26-7 20-9 31 8 22 1 22 24 12 17-4 33-2 20-24 22-16 13-34 1-24 3-31-17-16-14 0-41Z" fill="#c18a43" stroke="#95632c" strokeWidth="3"/>
            <path d="m-28-25 12-9 9 7 18-6 5 13 18 5-9 12 9 15-14 8-12-5-10 15-12-8-16 1 5-17-15-7 12-9Z" fill="#dca653"/>
            {[[0,-20],[-23,-3],[22,3],[-7,17],[21,-23],[-28,19],[17,25]].map(([cx,cy])=><path key={`${cx}-${cy}`} d="m-4-1 5-4 5 6-7 4Z" transform={`translate(${cx} ${cy})`} fill="#edc578"/>)}
            <path d="m-34-14 6 3m24-28 3 7m24 23 5-4m-28 29 6-1m-24-5 4-6" stroke="#a56d30" strokeWidth="3" strokeLinecap="round"/>
          </g>)}
          <g transform="translate(397 112)"><circle r="40" fill="#d6c1a0" stroke="#aa8c63" strokeWidth="3"/><circle r="33" fill="#f0e3c8"/><path d="m-20-9 30 5m-29 12 28-7m-20 17 26-7m-13-26 13 13m-34-3 15 21" stroke="#b2ba86" strokeWidth="5" strokeLinecap="round"/><path d="m-17 2 26 6m-13-24 12 10m-4 22 8-12" stroke="#d59662" strokeWidth="3" strokeLinecap="round"/></g>
          <path d="m182 284 10 3m213-51 6 4m-202-52 7-4m119 111 9-2" stroke="#c69247" strokeWidth="5" strokeLinecap="round"/>
        </g>}
        {art === "buffalo-wings" && <g>
          {[[246,125,-25],[290,163,25],[238,215,-35]].map(([x,y,r])=><g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-38-13Q-36-29-8-25L29-19Q47-16 41 4L29 19Q7 27-19 19L-36 11Q-44 1-38-13Z" fill="#c3653f" stroke="#974931" strokeWidth="3"/><path d="M-26-9Q0-16 29-8M-23 9Q2 16 23 7" stroke="#e49b65" strokeWidth="5" strokeLinecap="round"/><path d="M-22 0 23 1" stroke="#ac4e32" strokeWidth="3" strokeLinecap="round"/></g>)}
          {[[318,119,-25],[332,229,40],[280,277,90]].map(([x,y,r])=><g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-10 9Q-38 6-35-19-31-43-7-39 18-42 24-19 27 1 9 11L8 36Q-2 48-13 37Z" fill="#bb5738" stroke="#8f402d" strokeWidth="3"/><path d="M-24-19q5-17 20-11M-4 5l1 27" stroke="#e19661" strokeWidth="6" strokeLinecap="round"/><path d="m9-21 3 13" stroke="#d37b4d" strokeWidth="4" strokeLinecap="round"/></g>)}
          <g transform="translate(376 179) rotate(16)">{[-16,0,16].map((x)=><g key={x}><rect x={x-6} y="-43" width="12" height="86" rx="5" fill="#acbf7c" stroke="#809957" strokeWidth="2"/><path d={`M${x-1}-36v71`} stroke="#dce1aa" strokeWidth="3"/></g>)}</g>
          <g transform="translate(401 267)"><circle r="40" fill="#d8c1a7" stroke="#a9896e" strokeWidth="3"/><circle r="33" fill="#f2e9d7"/><path d="m-15-13 6 4m15-11 4 6m8 10-6 3m-20 15 7-2m-21-9 4 6m20 7 5-3" stroke="#879a91" strokeWidth="4" strokeLinecap="round"/><path d="M-22 0q5-22 29-21" stroke="#fff8e9" strokeWidth="4" strokeLinecap="round"/></g>
        </g>}
        {art === "quesadilla" && <g>
          {[[275,165,-15],[316,213,18],[252,239,-40]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-68 24Q-62-38 5-67L64 34Q-1 53-68 24Z" fill="#c29054" stroke="#976a3b" strokeWidth="3"/><path d="M-66 19Q-59-42 6-72L67 28Q-2 47-66 19Z" fill="#e8c88b" stroke="#bd955b" strokeWidth="2"/><path d="M-59 25q63 26 117 6" stroke="#f5e1a2" strokeWidth="6"/><path d="m-34-8 11-5m15-28 7 3m17 33 12-3m-51 28 8 2m31 5 6-2" stroke="#b1854b" strokeWidth="5" strokeLinecap="round"/><path d="m-28 33 8 2m24 2 10-1m21-1 6-1" stroke="#897449" strokeWidth="3" strokeLinecap="round"/></g>)}
          <g transform="translate(383 116)"><circle r="39" fill="#edddbb" stroke="#ba996c" strokeWidth="3"/><circle r="31" fill="#bd624c"/>{[[-14,-9],[4,-17],[16,3],[-4,12],[-17,10]].map(([x,y])=><rect key={x} x={x-5} y={y-4} width="10" height="8" rx="2" fill="#e29870"/>)}<path d="m-6-4 10 6m-18 11 6-4m21-16-5 5" stroke="#718953" strokeWidth="3" strokeLinecap="round"/></g>
          <path d="M198 118q-24-14-33 6 16 15 33-6Zm13 163q-28-6-29 16 21 8 29-16Z" fill="#85915b"/>
        </g>}
        {art === "chipotle-bowl" && <g>
          <circle cx="300" cy="186" r="114" fill="#a45f4b" stroke="#7e4235" strokeWidth="3"/><circle cx="300" cy="186" r="102" fill="#f1e7ce"/>
          {Array.from({length:21},(_,i)=><ellipse key={i} cx={233+(i*19)%73} cy={122+(i*23)%105} rx="5" ry="2" transform={`rotate(${i*29} ${233+(i*19)%73} ${122+(i*23)%105})`} fill="#d4c39f"/>)}
          {[[244,233,-15],[266,245,30],[286,259,-20],[230,252,15],[256,266,-20],[289,232,10]].map(([x,y,r])=><path key={`${x}-${y}`} d="M-9-4C-12-16 10-14 11-3S-7 15-9 4Q-3 0-9-4Z" transform={`translate(${x} ${y}) rotate(${r})`} fill="#67473f" stroke="#9e7360" strokeWidth="2"/>)}
          {[[324,124,-20],[355,145,15],[310,154,30],[340,182,-15],[370,180,10],[318,203,-25]].map(([x,y,r])=><g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}><rect x="-16" y="-13" width="32" height="26" rx="7" fill="#b87748" stroke="#8a5032" strokeWidth="2"/><path d="m-9-7 4 15m7-17 4 16" stroke="#d8a46b" strokeWidth="3"/><path d="m-11 5 21-3" stroke="#a35438" strokeWidth="3"/></g>)}
          {[[325,240],[350,260],[375,225]].map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}><path d="M0-20q-23 1-21 17-8 18 12 24 19 8 29-12 5-18-20-29Z" fill="#9aaa6b" stroke="#788b50" strokeWidth="2"/><path d="M-10 12 8-12m-5 10 11 4" stroke="#d3d8a0" strokeWidth="3"/></g>)}
          {[[251,105],[274,115],[231,125],[273,140]].map(([x,y])=><rect key={`${x}-${y}`} x={x-8} y={y-7} width="16" height="14" rx="3" fill="#c16b54" stroke="#a64f3a" strokeWidth="2"/>)}
          <g transform="translate(398 273) rotate(-35)"><path d="M-29 0H29a29 29 0 0 1-58 0Z" fill="#d8dca0" stroke="#879b55" strokeWidth="5"/><path d="M0 2v22M-2 2-19 16M2 2 19 16" stroke="#f3edc8" strokeWidth="3"/></g>
        </g>}
        {art === "calabacitas" && <g>
          <path d="M191 151h-23q-16 0-16 18v25q0 18 16 18h23m218-61h23q16 0 16 18v25q0 18-16 18h-23" stroke="#835d43" strokeWidth="10" />
          <circle cx="300" cy="181" r="117" fill="#936747" stroke="#b78b63" strokeWidth="5" />
          <circle cx="300" cy="181" r="105" fill="#cf9e60" />
          {[[250,122,-30],[316,112,25],[369,159,80],[337,229,-20],[251,219,35],[221,165,-75],[291,173,140]].map(([x,y,r])=><g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-25-4H25a25 25 0 0 1-50 0Z" fill="#cbd18b" stroke="#71824d" strokeWidth="5"/><path d="m-12 3 5 5m12-5 5 5" stroke="#f1e7af" strokeWidth="4" strokeLinecap="round"/></g>)}
          {[[275,135],[351,130],[317,151],[244,182],[360,201],[278,229],[300,258],[229,149],[332,187],[268,196],[303,213],[326,265]].map(([x,y])=><g key={`${x}-${y}`} transform={`translate(${x} ${y})`}><ellipse rx="7" ry="5" fill="#f2ce62" stroke="#bb8d36" strokeWidth="1.5"/><ellipse cx="9" cy="10" rx="6" ry="4" fill="#f7d777"/></g>)}
          {[[288,113,20],[361,231,-15],[222,207,25],[321,204,-20],[267,269,30]].map(([x,y,r])=><rect key={x} x={x-9} y={y-8} width="18" height="16" rx="4" fill="#bf654b" stroke="#a6533d" strokeWidth="2" transform={`rotate(${r} ${x} ${y})`}/>)}
          <path d="m254 156 20 7m60 6 18-7m-62 28 19 5m-67 40 17 7m66 9 15-5" stroke="#f7e3a9" strokeWidth="6" strokeLinecap="round"/>
          <path d="m233 127 5 14m112 15 13 5m-87 55 6 13m51 18 9-5" stroke="#617647" strokeWidth="5" strokeLinecap="round"/>
          <g transform="translate(418 282) rotate(-18)"><ellipse rx="63" ry="34" fill="#d7b478" stroke="#aa8051" strokeWidth="2"/><path d="M-58-2Q0-53 58-2L43 21Q0 38-43 21Z" fill="#f0d6a0" stroke="#bb955d" strokeWidth="2"/><path d="m-30-7 7-3m22 19 9 1m15-13 7 3m-44 14 5 2" stroke="#c49858" strokeWidth="4" strokeLinecap="round"/></g>
          <g transform="translate(167 277)"><ellipse rx="48" ry="34" fill="#f1ddba" stroke="#b89264" strokeWidth="3"/><ellipse rx="39" ry="25" fill="#a97050"/>{[[-23,-6,-30],[-6,-14,20],[14,-9,-15],[25,5,30],[5,11,-20],[-18,11,20]].map(([x,y,r])=><path key={x} d="M-7-3C-9-13 8-12 9-2S-5 12-7 3Q-3 0-7-3Z" transform={`translate(${x} ${y}) rotate(${r})`} fill="#7c4338" stroke="#bd7c5c" strokeWidth="2"/>)}</g>
        </g>}
        {art === "salmon-chanchan" && <g>
          <path d="M190 153h-26q-17 0-17 18v28q0 18 17 18h26m220-64h26q17 0 17 18v28q0 18-17 18h-26" stroke="#58696d" strokeWidth="11" />
          <circle cx="300" cy="186" r="118" fill="#485c60" stroke="#71858a" strokeWidth="5" />
          <circle cx="300" cy="186" r="106" fill="#a88058" />
          {[[247,118,-15],[320,111,30],[374,160,-30],[360,242,20],[288,270,-10],[220,220,30],[224,163,-35]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-27-12q18-26 51-3l-5 35q-32 7-48-8Z" fill="#c6cd94" stroke="#899567" strokeWidth="2"/><path d="m-18-10 31 25m-14-12 15-8m-17 8-4 11" stroke="#e7e5b9" strokeWidth="3" strokeLinecap="round"/></g>)}
          {[[253,255,-22],[374,211,32],[347,127,5]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-7-3-11 22q10 8 17-1L4-3" fill="#e1cfb0"/><path d="M-21-3q3-27 24-21 15 3 18 23-21 9-42-2Z" fill="#a78a6c" stroke="#79654f" strokeWidth="2"/></g>)}
          {[[271,154,-20],[316,219,18]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-54-29q47-17 107-1l-5 55q-47 18-102-2Z" fill="#d58b73" stroke="#a96955" strokeWidth="3"/><path d="m-40-27 17 54m7-60 17 62m9-59 14 54m10-48 9 41" stroke="#f4c4a5" strokeWidth="4"/><path d="m-34-10 18-4m14 10 21-7m-18 22 16-3" stroke="#bb925a" strokeWidth="7" strokeLinecap="round"/><path d="M-54 23q50 18 102 2" stroke="#6b7877" strokeWidth="4"/></g>)}
          <rect x="266" y="137" width="23" height="16" rx="3" transform="rotate(-15 276 145)" fill="#f1d388" stroke="#d7b26b" strokeWidth="2" />
          <path d="m208 181 21 11m59-88 18 7m55 169 14-17m-143-31 13 6" stroke="#df985e" strokeWidth="6" strokeLinecap="round" />
          <path d="M266 76q-12-17 0-31m34 26q-12-17 0-31m34 37q-12-17 0-31" stroke="#fff7e5" strokeWidth="4" strokeLinecap="round" opacity=".85" />
        </g>}
        {art === "barley-soup" && <g>
          <circle cx="300" cy="186" r="113" fill="#708b93" stroke="#42606b" strokeWidth="3"/>
          <circle cx="300" cy="186" r="101" fill="#e4d6b8" stroke="#fff4d8" strokeWidth="5"/>
          <path d="M234 148q69-54 130 1M223 210q56 70 131 28" stroke="#f8edd5" strokeWidth="6" strokeLinecap="round" opacity=".7"/>
          {[[245,153,25],[288,127,-20],[336,139,35],[368,176,-35],[325,174,10],[275,174,-15],[229,199,40],[266,218,-30],[310,231,20],[350,218,-15],[298,270,-40],[261,253,15],[321,202,35]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx="10" ry="5" fill="#f3e4c1" stroke="#baa176" strokeWidth="1.5"/><path d="M-5 0H5" stroke="#d2bb8c" strokeWidth="1.4"/></g>)}
          {[[252,182],[303,153],[341,250],[226,231],[361,200]].map(([x,y])=><rect key={x} x={x} y={y} width="17" height="16" rx="4" transform={`rotate(15 ${x} ${y})`} fill="#d69255" stroke="#bf7844" strokeWidth="2"/>)}
          {[[276,145],[333,222],[281,238],[350,164]].map(([x,y])=><circle key={x} cx={x} cy={y} r="9" stroke="#829579" strokeWidth="5"/>)}
          <path d="m248 211 12 4m47-29 10-4m-7 65 11 3" stroke="#a97560" strokeWidth="7" strokeLinecap="round"/>
          <g transform="translate(137 230) rotate(-25)"><rect x="-30" y="-52" width="61" height="108" rx="26" fill="#b78b58" stroke="#916b43" strokeWidth="3"/><rect x="-23" y="-45" width="47" height="94" rx="21" fill="#e7cca0"/><path d="M-17-18 17-28M-17 8 17-2M-16 34 17 24" stroke="#fff0d2" strokeWidth="7" strokeLinecap="round"/></g>
          <ellipse cx="475" cy="149" rx="18" ry="29" fill="#b8c8cb" stroke="#647e87" strokeWidth="3"/><path d="M475 178v104" stroke="#647e87" strokeWidth="10" strokeLinecap="round"/>
        </g>}
        {art === "onion-tart" && <g>
          <path d="M300 188 407 214A111 111 0 1 0 330 295Z" fill="#ba874a" stroke="#8f6439" strokeWidth="3"/>
          <path d="M300 188 396 210A99 99 0 1 0 327 283Z" fill="#dfbd7b" stroke="#efd59c" strokeWidth="6"/>
          {[[239,135,-22],[302,113,20],[354,139,-14],[231,196,30],[277,161,-20],[290,250,8],[235,243,-25]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx="22" ry="12" stroke="#b79257" strokeWidth="4"/><ellipse rx="12" ry="6" stroke="#f3dca5" strokeWidth="3"/></g>)}
          {[[263,121],[337,170],[219,165],[264,219],[303,280],[372,178]].map(([x,y])=><rect key={x} x={x} y={y} width="14" height="10" rx="3" transform={`rotate(20 ${x} ${y})`} fill="#a96f51" stroke="#c4936c" strokeWidth="2"/>)}
          <g transform="translate(28 23)"><path d="M306 198 408 224q-14 60-67 77l-35-91Z" fill="#bb8b52" stroke="#8f6439" strokeWidth="3"/><path d="M306 189 408 216q-14 58-67 76Z" fill="#dfbd7b" stroke="#eed49c" strokeWidth="5"/><path d="M341 222q36-12 37 13-9 26-27 9" stroke="#b79257" strokeWidth="4"/><path d="M339 241q14-9 22 4" stroke="#f3dca5" strokeWidth="3"/><rect x="360" y="256" width="13" height="9" rx="3" fill="#a96f51"/></g>
          <path d="m254 181 8-3m79-61 8 4m-82 153 9-3m108-28 8 4" stroke="#7e835b" strokeWidth="3" strokeLinecap="round"/>
        </g>}
        {art === "apple-pancakes" && <g>
          {[231,207,183].map((y,i)=><g key={y}><path d={`M217 ${y-4}v14c0 48 166 48 166 0v-14Z`} fill={i%2?"#c99560":"#ba804e"} stroke="#95643e" strokeWidth="2"/><ellipse cx="300" cy={y-4} rx="83" ry="35" fill="#e0b477" stroke="#a67446" strokeWidth="2"/><ellipse cx="300" cy={y-7} rx="66" ry="25" fill="#edcc92"/></g>)}
          {[[264,169,-28],[292,154,-7],[323,157,18],[347,176,38]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-16-27Q-38 12-2 36 27 13 16-27Z" fill="#b55d4a" stroke="#914536" strokeWidth="2"/><path d="M-11-23Q-28 10-2 29 20 10 11-23Z" fill="#f5deae"/><path d="M-2-16V21" stroke="#deb98b" strokeWidth="2"/></g>)}
          <path d="M354 134q23-25 39-2-23 18-39 2Z" fill="#899369"/>
          {[[244,187],[281,193],[340,201],[325,133],[302,216]].map(([x,y])=><ellipse key={x} cx={x} cy={y} rx="4" ry="2" fill="#a87b4c"/>)}
          <g transform="translate(206 262) rotate(-25)"><path d="M-24-19Q-39 15 1 33 34 8 24-19Z" fill="#bd6752"/><path d="M-17-15Q-29 12 1 26 26 7 17-15Z" fill="#f4dfb4"/></g>
        </g>}
        {art === "ginseng-soup" && <g>
          <circle cx="300" cy="189" r="113" fill="#c0b28c"/><circle cx="300" cy="189" r="101" fill="#e9ddbe"/>
          {[[253,150,-24],[341,219,12],[274,253,-16]].map(([x,y,r])=><rect key={x} x={x-20} y={y-14} width="40" height="28" rx="4" fill="#f6ecd3" stroke="#c8bc9a" strokeWidth="2" transform={`rotate(${r} ${x} ${y})`}/>)}
          {[[258,195,-18],[277,171,-28],[301,217,22],[265,231,18],[324,178,-5]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-27-10q25-9 54 3l-3 16q-24 8-51-4Z" fill="#d4ba93" stroke="#b39670" strokeWidth="2"/><path d="m-22-3 41 6m-34 2 27 3" stroke="#eee0bf" strokeWidth="3" strokeLinecap="round"/></g>)}
          <g transform="translate(342 140) rotate(24)"><path d="M-6-22v17c-19 5-13 30 1 42L-9 65m8-30 18 24m-8-57 16 12m-38 0-17 12" stroke="#b9a16e" strokeWidth="8" strokeLinecap="round"/><path d="m-10 4 19 0m-19 11 20 0m-18 10 13 1M-9 60l-12 10m35-15 13 7" stroke="#ead5a4" strokeWidth="2" strokeLinecap="round"/></g>
          {[[230,175],[281,118],[366,190],[319,264],[223,222]].map(([x,y])=><ellipse key={x} cx={x} cy={y} rx="7" ry="4" fill="#8c9c6c" stroke="#c6d09b" strokeWidth="2"/>)}
        </g>}
        {art === "chili-tteok" && <g>
          <ellipse cx="300" cy="192" rx="109" ry="89" fill="#dcab83" opacity=".5"/>
          {[[249,133,-35],[299,126,8],[344,143,34],[372,191,68],[325,195,-25],[274,179,-52],[229,208,32],[277,233,4],[335,256,68],[303,277,-10]].map(([x,y,r],i)=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><rect x="-14" y="-34" width="28" height="68" rx="13" fill={i%2?"#c86643":"#b55539"} stroke="#97482f" strokeWidth="2"/><path d="M-6-21V18" stroke="#e69462" strokeWidth="5" strokeLinecap="round"/><ellipse cy="-26" rx="8" ry="4" fill="#edb57c"/></g>)}
          {[[266,134],[347,179],[308,225],[246,228],[330,253],[289,172],[372,214],[274,265]].map(([x,y])=><ellipse key={x} cx={x} cy={y} rx="3.5" ry="1.8" transform={`rotate(-25 ${x} ${y})`} fill="#f2d7a0"/>)}
          <path d="m227 167 14 5m89-52 11 8m-51 137 10-5m42-38 12 5" stroke="#8c9b67" strokeWidth="5" strokeLinecap="round"/>
        </g>}
        {art === "crab-custard" && <g>
          <circle cx="300" cy="189" r="112" fill="#86a5b1" stroke="#5e8493" strokeWidth="2"/><circle cx="300" cy="189" r="99" fill="#edd497"/><circle cx="300" cy="189" r="90" stroke="#f8e5b5" strokeWidth="3"/>
          {[[255,151,-32],[303,139,8],[350,174,30],[322,218,-22],[269,237,16]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-25-7q24-12 50 3l-3 15q-23 8-46-6Z" fill="#d38974" stroke="#b47160" strokeWidth="2"/><path d="m-19-1 36 5m-28 2 23 3" stroke="#fae6c9" strokeWidth="4" strokeLinecap="round"/></g>)}
          {[[236,192],[285,182],[349,230],[307,263],[333,121]].map(([x,y])=><ellipse key={x} cx={x} cy={y} rx="6" ry="3" fill="#819466" stroke="#acba83" strokeWidth="2"/>)}
          <path d="M269 81q-11-18 0-33m31 29q-11-18 0-33m31 37q-11-18 0-33" stroke="#f5eddc" strokeWidth="4" strokeLinecap="round" opacity=".8"/>
        </g>}
        {art === "persimmon-curry" && <g>
          <circle cx="300" cy="189" r="112" fill="#ddcba9"/><circle cx="300" cy="189" r="101" fill="#f4ebd5"/>
          <path d="M315 92c103 16 118 145 19 192-29 13-61 4-57-17 5-29 36-35 20-68-19-38-15-79 18-107Z" fill="#ad7946"/>
          {Array.from({length:18},(_,i)=><ellipse key={i} cx={218+(i*19)%68} cy={137+(i*29)%106} rx="5" ry="2" transform={`rotate(${i*19} ${218+(i*19)%68} ${137+(i*29)%106})`} fill="#dacaab"/>)}
          {[[324,128,18],[371,178,-16],[318,239,30]].map(([x,y,r])=><rect key={x} x={x-16} y={y-14} width="32" height="28" rx="6" transform={`rotate(${r} ${x} ${y})`} fill="#dc954e" stroke="#f4bd76" strokeWidth="3"/>)}
          {[[341,178],[351,227],[313,190]].map(([x,y])=><path key={x} d={`M${x-12} ${y-12}q13-8 26 6l-5 23-25-8Z`} fill="#dcc49c" stroke="#ba986f" strokeWidth="2"/>)}
          <path d="m278 111 15-5m77 107 10 11m-72 52 13-4" stroke="#7d8256" strokeWidth="4" strokeLinecap="round"/>
        </g>}
        {art === "chestnut-yullan" && <g>
          {[[260,132],[337,132],[228,210],[302,220],[376,210]].map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}><path d="M0-37C-8-22-36-12-32 17q3 27 33 28c27 0 37-17 32-35C27-8 9-22 0-37Z" fill="#d3b58b" stroke="#a48763" strokeWidth="2"/><path d="M-31 20q30-12 62 0-1 26-31 25-27 0-31-25Z" fill="#eee0bb"/>{[[-20,27],[-6,23],[9,29],[21,24],[-11,35],[6,38]].map(([a,b])=><path key={`${a}-${b}`} d={`m${a} ${b} 3-2`} stroke="#c6ad79" strokeWidth="2" strokeLinecap="round"/>)}<path d="M-10-18q-10 9-10 20" stroke="#e4cea9" strokeWidth="4" strokeLinecap="round"/></g>)}
        </g>}
        {art === "oyster-jeon" && <g>
          {[[251,129,-25],[324,128,18],[370,185,-16],[294,192,24],[224,205,-12],[265,262,10],[339,258,-25]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-32 0c-4-29 26-39 48-28 31 8 27 42 5 54-27 15-55 3-53-26Z" fill="#e2bf6f" stroke="#b48a42" strokeWidth="3"/><path d="M-19-5c0-17 20-20 32-9 17 11 8 34-10 34-14 0-22-10-22-25Z" fill="#d6d1b9" stroke="#9b9d8d" strokeWidth="2"/><path d="m-20-15 11 3m14 17 12-7m-25 19 8 2" stroke="#7d8a5a" strokeWidth="3" strokeLinecap="round"/></g>)}
        </g>}
        {art === "spinach-soup" && <g>
          <circle cx="300" cy="189" r="112" fill="#a0a881"/><circle cx="300" cy="189" r="101" fill="#b99b6c"/>
          {[[249,153,-20],[331,130,15],[351,231,-12],[272,253,24]].map(([x,y,r])=><rect key={x} x={x-19} y={y-16} width="38" height="32" rx="5" fill="#f3e9cf" stroke="#d7c7a6" strokeWidth="2" transform={`rotate(${r} ${x} ${y})`}/>)}
          {[[292,145,-25],[255,208,40],[335,193,-40],[300,252,65]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0-36C-40-15-19 21 0 34 24 13 34-13 0-36Z" fill="#75855a" stroke="#566644" strokeWidth="2"/><path d="M0-24v53m0-24L-12-7M0 15 13 2" stroke="#a0ad76" strokeWidth="2"/></g>)}
          <path d="m225 175 10-5m134 2 11 5m-43 87 10-4" stroke="#b6c18b" strokeWidth="5" strokeLinecap="round"/>
        </g>}
        {art === "yuja-salmon" && <g>
          {[[269,145,-22],[326,218,18]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-58-31q51-20 114 0l-6 60q-49 17-103-2Z" fill="#d78f72" stroke="#a76550" strokeWidth="3"/><path d="m-41-31 19 61m4-68 18 72m7-71 16 66m8-60 12 51" stroke="#f2c9ab" strokeWidth="4"/><path d="m-31-11 15-6m18 21 15-6m6-17 13 7" stroke="#d8b954" strokeWidth="5" strokeLinecap="round"/></g>)}
          <g transform="translate(215 229) rotate(-25)"><path d="M-29-6H29a29 29 0 0 1-58 0Z" fill="#ebd47a" stroke="#bfa44f" strokeWidth="3"/><path d="m0-4-19 15M0-4v24M0-4l20 15" stroke="#fff2ba" strokeWidth="3"/></g>
          {[[360,116],[383,147],[256,272]].map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}><path d="M0 2v23" stroke="#9aac74" strokeWidth="7"/><circle cx="-10" r="12" fill="#839361"/><circle cx="10" r="12" fill="#839361"/><circle cy="-10" r="14" fill="#758858"/></g>)}
        </g>}
        {art === "fig-toast" && <g>
          {[[253,175,-18],[344,209,18]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><rect x="-47" y="-70" width="94" height="140" rx="22" fill="#bf8c55" stroke="#956d45" strokeWidth="3"/><rect x="-37" y="-58" width="74" height="117" rx="16" fill="#f4e7cc"/>{[-28,27].map(y=><g key={y} transform={`translate(0 ${y})`}><path d="M0-28C-13-5-28 0-25 18q25 25 50 0C28 0 13-5 0-28Z" fill="#967080" stroke="#6d4f65" strokeWidth="2"/><path d="M0-20C-9-2-21 3-18 16q18 17 36 0C21 3 9-2 0-20Z" fill="#d494a0"/>{[[-9,4],[8,7],[-6,16],[5,-4],[6,18]].map(([a,b])=><path key={`${a}-${b}`} d={`m${a} ${b} 1 3`} stroke="#f8d9b0" strokeWidth="2" strokeLinecap="round"/>)}</g>)}</g>)}
          <path d="m220 263 10-7 8 8-10 7Zm158-139 10-7 8 8-10 7Z" fill="#987052"/><path d="M300 100q13-22 32-7-13 21-32 7Z" fill="#88966c"/>
        </g>}
        {art === "octopus-soup" && <g>
          <circle cx="300" cy="189" r="112" fill="#99b4b1"/><circle cx="300" cy="189" r="101" fill="#e1dfc8"/>
          {[[250,149,25],[345,216,-15],[276,250,-30]].map(([x,y,r])=><rect key={x} x={x-18} y={y-13} width="36" height="26" rx="4" fill="#f7eed5" stroke="#c6c4a6" strokeWidth="2" transform={`rotate(${r} ${x} ${y})`}/>)}
          <path d="M292 136c-20-15-44 8-23 30 22 21 60-4 76 24s-14 54-32 36c-14-15 9-31 15-13M285 177c-49-25-84 1-60 28 20 22 52-14 62 20s-22 54-36 32M305 170c20-43 64-35 65-10s-31 32-37 15" stroke="#99736a" strokeWidth="13" strokeLinecap="round"/>
          {[[269,163],[340,182],[327,227],[231,204],[284,229],[361,171]].map(([x,y])=><circle key={x} cx={x} cy={y} r="3.5" fill="#e4c7b7"/>)}
          <path d="m306 111 25 52m-16-48-12 41m-67 81 35-47m-43 41 29-51m79 59-36 26" stroke="#7f936b" strokeWidth="5" strokeLinecap="round"/>
        </g>}
        {art === "cockle-rice" && <g>
          <circle cx="300" cy="189" r="111" fill="#a78b6a"/><circle cx="300" cy="189" r="100" fill="#f3e7cc"/>
          {Array.from({length:20},(_,i)=><ellipse key={i} cx={233+(i*31)%128} cy={133+(i*23)%118} rx="5" ry="2" fill="#dacaab" transform={`rotate(${i*29} ${233+(i*31)%128} ${133+(i*23)%118})`}/>)}
          {[[251,146,-30],[285,128,12],[321,148,37],[247,185,12],[287,174,-20],[276,211,35],[232,215,-12]].map(([x,y,r])=><g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-15 2c-6-19 21-25 30-7s-15 32-26 18Z" fill="#b27b56" stroke="#855638" strokeWidth="2"/><path d="M-7-5q17-12 15 7-4 14-14 7" stroke="#dfaa75" strokeWidth="5" strokeLinecap="round"/></g>)}
          <path d="m341 167 20 37m-8-42 20 34m-32-24 20 37m-26-7 30 22m-30-14 29 23" stroke="#7d905e" strokeWidth="6" strokeLinecap="round"/>
          <path d="m310 237 25 15m-32-5 23 15m3-32 27 15m-33-2 27 15" stroke="#4e5040" strokeWidth="5" strokeLinecap="round"/>
          {[[294,149],[267,179],[316,201],[242,224],[320,256]].map(([x,y])=><ellipse key={x} cx={x} cy={y} rx="3" ry="1.5" fill="#e8cd91"/>)}
        </g>}
        {art === "berry-duck" && <g>
          <path d="M214 189c-36 44 25 94 107 77s106-60 72-81c-43-27-84 42-130 16-28-16-37-27-49-12Z" fill="#8a415d" opacity=".9"/>
          {[[238,155,-24],[270,167,-18],[303,179,-12],[336,191,-6],[367,203,0]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx="23" ry="47" fill="#b17b59" stroke="#85573e" strokeWidth="3"/><ellipse cy="-2" rx="16" ry="36" fill="#d7a48b"/><path d="M-12-27q15-10 25 0" stroke="#efd2aa" strokeWidth="5" strokeLinecap="round"/></g>)}
          {[[224,242],[244,258],[260,238]].map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}>{[[-5,-5],[5,-5],[0,5],[-7,4],[7,4],[0,-11]].map(([a,b])=><circle key={`${a}-${b}`} cx={a} cy={b} r="5" fill="#61354b" stroke="#a96b88"/>)}</g>)}
          <path d="M337 112q18-38 46-11-15 30-46 11Zm26 17q34-15 40 16-34 12-40-16Z" fill="#81966a"/>
        </g>}
        {art === "cheese-jeon" && <g>
          {[[252,143,-15],[341,142,12],[238,220,-22],[326,226,18]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx="43" ry="36" fill="#d8aa58" stroke="#ae7b40" strokeWidth="3"/><ellipse cy="-3" rx="34" ry="25" fill="#ecc97b"/><path d="m-22-11 12-5m18 5 14 7m-30 12 13 6" stroke="#ba884b" strokeWidth="5" strokeLinecap="round"/></g>)}
          <path d="m314 208 30-10 12 54-33 5Z" fill="#f5de9d"/><path d="m319 213 24-8m-22 18 26-9m-23 22 25-10m-22 19 23-9" stroke="#fff3c8" strokeWidth="4" strokeLinecap="round"/>
          <g transform="translate(388 247) rotate(-25)"><ellipse rx="22" ry="34" fill="#9e607b"/><ellipse rx="17" ry="28" fill="#edc97d"/></g>
          <path d="m220 119 10-5m75 151 12-6m57-83 9-5" stroke="#87945b" strokeWidth="4" strokeLinecap="round"/>
        </g>}
        {art === "shiitake-japchae" && <g>
          <ellipse cx="300" cy="192" rx="105" ry="86" fill="#b9976c"/>
          {Array.from({length:17},(_,i)=><path key={i} d={`M${220+i*8} ${143+(i%4)*13}C${379-i*5} ${102+i*8} ${208+i*7} ${265-i*3} ${380-i*8} ${217+(i%3)*11}`} stroke={i%2?"#ddc49c":"#96734f"} strokeWidth="4" strokeLinecap="round"/>)}
          {[[246,146,-30],[348,147,25],[299,213,-12],[361,227,30]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-5 0v25h10V0" fill="#e6d9bb" stroke="#a28b6d" strokeWidth="2"/><path d="M-26 3Q0-38 26 3q-23 12-52 0Z" fill="#82624b" stroke="#644e3d" strokeWidth="2"/><path d="m-11-6 22-2M0-19l1 19" stroke="#d1b99b" strokeWidth="3" strokeLinecap="round"/></g>)}
          <path d="m234 189 23 18m56-78 20 22m-18 103 21-11m-107-20 14 11" stroke="#d39b63" strokeWidth="6" strokeLinecap="round"/>
          <path d="m262 252 25-13m-55-75 26 8m72 16 25-17m-68-24 12 23" stroke="#77835b" strokeWidth="7" strokeLinecap="round"/>
        </g>}
        {art === "apple-pork-rolls" && <g>
          {[[247,150,-28],[319,139,14],[275,226,-15],[348,210,22]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><rect x="-25" y="-25" width="50" height="67" rx="20" fill="#b47b59" stroke="#86593e" strokeWidth="3"/><ellipse cy="-21" rx="25" ry="21" fill="#d6aa86" stroke="#86593e" strokeWidth="3"/><ellipse cy="-21" rx="17" ry="14" fill="#efd9a7"/><path d="m-9-26 17 3m-16 7 17-2" stroke="#bd735b" strokeWidth="4" strokeLinecap="round"/><path d="M-17 4q17 9 34 0m-31 14q14 7 28 0" stroke="#9c674a" strokeWidth="3"/></g>)}
          <path d="M370 105q-3-15 8-22" stroke="#765941" strokeWidth="4" strokeLinecap="round"/><path d="M376 96q18-18 32-4-18 20-32 4Z" fill="#8c9c73"/>
          <path d="M370 109c-38-20-43 42-11 56 17 4 40-32 32-47-6-12-13-15-21-9Z" fill="#b96859" stroke="#915247" strokeWidth="2"/><path d="M370 111q-27 6-10 47 24-20 10-47Z" fill="#f1dda7"/>
          <path d="m229 248-13 18m85 10 17-8m73-70 13 5" stroke="#81926b" strokeWidth="5" strokeLinecap="round"/>
        </g>}
        {art === "jujube-porridge" && <g>
          <circle cx="300" cy="188" r="109" fill="#ad7865"/><circle cx="300" cy="188" r="98" fill="#c9966e"/>
          <path d="M245 175c-5-33 97-44 105-7s-72 58-88 27 47-43 62-19-18 37-32 24" stroke="#dfb58d" strokeWidth="8" strokeLinecap="round"/>
          {[[214,284,-30],[247,291,23],[380,98,18]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx="14" ry="21" fill="#934d3b" stroke="#673b30" strokeWidth="2"/><path d="M-5-12q-5 8-4 18" stroke="#be7955" strokeWidth="3" strokeLinecap="round"/></g>)}
          <path d="M156 152v140" stroke={ink} strokeWidth="4" strokeLinecap="round" opacity=".6"/><ellipse cx="156" cy="132" rx="14" ry="23" stroke={ink} strokeWidth="3" opacity=".6"/>
        </g>}
        {art === "garlic-chicken" && <g>
          {[[266,157,-22],[332,216,22]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-51-28Q-26-53 22-42c44 2 51 51 20 71-27 20-88 16-94-10Z" fill="#c99a57" stroke="#8b6039" strokeWidth="3"/><path d="m-31-21 54 6m-58 14 59 5m-46 12 37 5" stroke="#956139" strokeWidth="5" strokeLinecap="round"/><path d="M-37-27q26-16 44-8" stroke="#e8c688" strokeWidth="5" strokeLinecap="round"/></g>)}
          {[[225,236,-45],[239,259,10],[370,123,25],[386,151,65],[281,104,-10],[362,265,30]].map(([x,y,r])=><path key={x} transform={`translate(${x} ${y}) rotate(${r})`} d="M0-17C-21-9-17 18-2 17 15 16 17 0 0-17Z" fill="#ecd7a6" stroke="#b8955c" strokeWidth="2"/>)}
          <path d="m208 166 20 24m127-12 22-6m-89 87 15-9" stroke="#839065" strokeWidth="5" strokeLinecap="round"/>
        </g>}
        {art === "perilla-kalguksu" && <g>
          <circle cx="300" cy="188" r="111" fill="#a0aa80"/><circle cx="300" cy="188" r="101" fill="#e4d9ba"/>
          {Array.from({length:10},(_,i)=><path key={i} d={`M${234+i*10} 141C${355-i*5} ${113+i*12} ${211+i*11} ${253-i*5} ${362-i*6} 239`} stroke={i%2?"#f9edce":"#e8d3a6"} strokeWidth="5" strokeLinecap="round"/>)}
          {[[251,148,-27],[347,217,25],[267,247,-8]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0 26C-36 0-26-26-10-19 0-34 28-24 23-7 40 4 13 22 0 26Z" fill="#b7c08d" stroke="#96a270" strokeWidth="2"/><path d="M0 23 0-15m0 19-15-13M0 12 15-9" stroke="#f8eed0" strokeWidth="4" strokeLinecap="round"/></g>)}
          {[[312,132,25],[359,175,-20]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-4 0v25h9V0" fill="#e5d7b8"/><path d="M-20 1Q0-28 20 1Z" fill="#a59072"/></g>)}
          {Array.from({length:22},(_,i)=><circle key={i} cx={234+(i*37)%130} cy={137+(i*23)%113} r="1.5" fill="#9c9074"/>)}
        </g>}
        {art === "grape-salad" && <g>
          {[[230,165,-35],[328,136,40],[359,213,65],[277,243,-20]].map(([x,y,r])=><path key={x} transform={`translate(${x} ${y}) rotate(${r})`} d="M0-36C-42-24-30 19 0 37 34 13 39-25 0-36Z" fill="#8c9c70" stroke="#718455" strokeWidth="2"/>)}
          {[[251,142],[296,128],[346,164],[236,209],[316,241],[366,219],[286,186],[272,258]].map(([x,y],i)=><g key={x} transform={`translate(${x} ${y}) rotate(${i*27})`}><ellipse rx="17" ry="22" fill="#805881" stroke="#66446e" strokeWidth="2"/>{i%2===0?<ellipse rx="12" ry="16" fill="#d7b4c6"/>:<path d="M-7-12q-7 8-5 15" stroke="#bb91b6" strokeWidth="4" strokeLinecap="round"/>}</g>)}
          {[[279,145],[337,202],[274,224]].map(([x,y])=><path key={x} transform={`translate(${x} ${y})`} d="M-22 1Q-31-17-11-18 3-31 17-14 35-7 23 10 11 25-9 16-24 19-22 1Z" fill="#fff4dd" stroke="#d4cab1" strokeWidth="2"/>)}
          {[[218,179],[330,267],[362,141],[286,111]].map(([x,y])=><path key={x} transform={`translate(${x} ${y})`} d="M-8-5 0-11 9-4 7 8-4 10-9 2Z" fill="#b78c5f" stroke="#896647" strokeWidth="2"/>)}
          <path d="M396 269q11-27 35-14l11 29q-21 24-43 10Z" fill="#cba06a" stroke="#9f784b" strokeWidth="3"/>
        </g>}
        {art === "lentil-stew" && <g>
          <circle cx="300" cy="188" r="115" fill="#8b6860" stroke="#634c45" strokeWidth="3"/><circle cx="300" cy="188" r="101" fill="#c1a077"/>
          <path d="M188 157h-17v62h17m224-62h17v62h-17" stroke="#8b6860" strokeWidth="13" strokeLinejoin="round"/>
          {Array.from({length:66},(_,i)=>{const a=i*2.4,r=18+Math.sqrt(i/66)*74;return <ellipse key={i} cx={300+Math.cos(a)*r} cy={188+Math.sin(a)*r} rx="7" ry="4" transform={`rotate(${i*29} ${300+Math.cos(a)*r} ${188+Math.sin(a)*r})`} fill={i%3===0?"#a7956d":i%3===1?"#8c8260":"#b6a17b"} stroke="#766b52" strokeWidth="1"/>;})}
          {[[267,141,-24],[327,175,25],[274,219,-14],[343,237,34]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx="29" ry="21" fill="#9c5e43" stroke="#74442e" strokeWidth="3"/><ellipse rx="22" ry="15" fill="#cf9e78"/><path d="m-12-5 5 3m9-6 4 2m-9 10 5 3m9-1 3-2" stroke="#e9c5a3" strokeWidth="3" strokeLinecap="round"/></g>)}
          {[[233,183],[330,132],[315,247],[368,194]].map(([x,y])=><rect key={x} x={x} y={y} width="12" height="12" rx="3" fill="#d69b5d" transform={`rotate(20 ${x} ${y})`}/>)}
          <path d="m298 133 8 4m-70 85 10-5m81-5 9-3" stroke="#718064" strokeWidth="5" strokeLinecap="round"/>
          <path d="M396 84q30-13 43 12l8 34q-23 20-41 1Z" fill="#c79b62" stroke="#9c794d" strokeWidth="3"/><path d="m406 93 22 16m-19-5 23 16" stroke="#f2ddb2" strokeWidth="6" strokeLinecap="round"/>
        </g>}
        {art === "chestnut-pasta" && <g>
          <ellipse cx="300" cy="192" rx="107" ry="88" fill="#eee1ba"/>
          {Array.from({length:12},(_,i)=><path key={i} d={`M${218+i*5} ${142+i*8}C${385-i*4} ${95+i*10} ${226+i*4} ${259-i*5} ${374-i*3} ${211+i*3}`} stroke={i%2?"#d4b779":"#f7edca"} strokeWidth="5" strokeLinecap="round"/>)}
          {[[243,151,-25],[339,138,20],[330,234,-15],[263,229,28]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M0-20Q-33 1-23 18q22 17 46-1Q31 0 0-20Z" fill="#b58b55" stroke="#8e693e" strokeWidth="2"/><path d="M-20 11q21-10 41 0-5 19-23 15T-20 11Z" fill="#efcf8b"/><path d="m-5-8-8 9" stroke="#e3c086" strokeWidth="4" strokeLinecap="round"/></g>)}
          {[[228,190,-20],[366,189,32]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-17 1q0-26 17-26T17 1Z" fill="#b59a7c"/><path d="M-4 0h8v19h-8Z" fill="#d8c9a9"/></g>)}
          <path d="m293 143 9 4m-7 87 9-4m-63-26 8-4m100-41 7 3" stroke="#7e8d65" strokeWidth="4" strokeLinecap="round"/>
        </g>}
        {art === "salt-shrimp" && <g>
          <ellipse cx="300" cy="188" rx="112" ry="101" fill="#fbf5e6" stroke="#a6bec2" strokeWidth="4"/>
          {Array.from({length:28},(_,i)=><circle key={i} cx={213+(i*37)%176} cy={112+(i*29)%148} r={i%3+1} fill="#d9d4c5"/>)}
          {[[259,143,-28],[330,162,15],[270,222,-10],[343,231,26]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M18-23C-7-37-32-17-27 8c5 24 34 30 48 12L7 9C-4 21-17 7-11-6c4-8 13-8 22-2Z" fill="#e99d7e" stroke="#bc735b" strokeWidth="2"/>
            <path d="m18-23 17-9-9 25-15-1M9 9l21-1-9 15Z" fill="#d48064" stroke="#bc735b" strokeWidth="2"/>
            <path d="m-16-20 8 10m-18 4 14 2m-11 17 13-5m-1 17 5-11m37-41 16-9m-15 13 21-3" stroke="#ac6653" strokeWidth="2" strokeLinecap="round"/><circle cx="25" cy="-21" r="2" fill="#553e33"/>
          </g>)}
          <path d="M351 95l43 42q-40 22-43-42Z" fill="#e9c96d" stroke="#bf9d46" strokeWidth="2"/><path d="m359 106 25 26m-25-26 7 34" stroke="#fff0b5" strokeWidth="2"/>
        </g>}
        {art === "ginger-pork" && <g>
          <circle cx="300" cy="188" r="108" fill="#7f9695"/><circle cx="300" cy="188" r="98" fill="#f4e9ce"/>
          {Array.from({length:26},(_,i)=><ellipse key={i} cx={223+(i*29)%153} cy={118+(i*31)%144} rx="5" ry="2" transform={`rotate(${i*17} ${223+(i*29)%153} ${118+(i*31)%144})`} fill="#d4c6a3"/>)}
          {[[263,155,-22],[322,143,14],[278,199,26],[345,185,-30],[321,230,10]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-33-14Q-9-26 29-17l7 25Q9 27-31 17Z" fill="#b8875b" stroke="#8e623e" strokeWidth="2"/><path d="M-25-6Q-3-14 27-7m-51 17Q0 3 26 11" stroke="#dab381" strokeWidth="4" strokeLinecap="round"/></g>)}
          {[[256,186,-20],[335,209,35],[302,159,8]].map(([x,y,r])=><path key={x} transform={`translate(${x} ${y}) rotate(${r})`} d="M-18-7Q-2 19 22-4" stroke="#edd2a0" strokeWidth="6" strokeLinecap="round"/>)}
          <path d="m269 148 9 5m35 60 11-3m-68 23 8-7m67-77 6 7" stroke="#748967" strokeWidth="5" strokeLinecap="round"/>
          <ellipse cx="374" cy="267" rx="22" ry="13" fill="#eed499" stroke="#b79058" strokeWidth="3"/><path d="m361 264 25 5m-22-9 22 5" stroke="#d4b575" strokeWidth="2"/>
        </g>}
        {art === "apple-crumble" && <g>
          <rect x="197" y="105" width="207" height="175" rx="35" fill="#a85f4e" stroke="#7e4d40" strokeWidth="3"/>
          <path d="M197 163h-16v56h16m207-56h16v56h-16" stroke="#a85f4e" strokeWidth="12" strokeLinejoin="round"/>
          <rect x="209" y="117" width="183" height="151" rx="27" fill="#f3e2ba"/>
          {[0,1,2,3,4].map(i=><path key={i} d={`M${222+i*31} 140q-17 54 5 105`} stroke={i%2?"#d5a464":"#e8c58c"} strokeWidth="20" strokeLinecap="round"/>)}
          {Array.from({length:39},(_,i)=><path key={i} transform={`translate(${225+(i*37)%150} ${133+(i*23)%115}) rotate(${i*29})`} d="M-8-4 1-8 8-2 5 7-6 5Z" fill={i%3===0?"#b8864c":i%3===1?"#dab477":"#edcc90"} stroke="#c6a069" strokeWidth="1"/>)}
          <path d="M355 80q32-8 57 24-42 18-57-24Z" fill="#eed5a3" stroke="#b56450" strokeWidth="6"/><path d="m366 87 29 14" stroke="#f9e8c6" strokeWidth="4"/>
        </g>}
        {art === "ongsimi" && <g>
          <circle cx="300" cy="186" r="111" fill="#789398"/><circle cx="300" cy="186" r="102" fill="#dfd5b6"/>
          {[[247,139],[299,126],[351,153],[248,203],[301,187],[352,217],[290,250]].map(([x,y])=><g key={x+y}><ellipse cx={x} cy={y} rx="22" ry="20" fill="#f5eddb" stroke="#bbae91" strokeWidth="2"/><path d={`M${x-10} ${y-8}q8-7 17-3`} stroke="#fffbed" strokeWidth="4" strokeLinecap="round"/></g>)}
          {[[273,165,-20],[331,247,30],[227,241,-10]].map(([x,y,r])=><path key={x} d="M-16-8h32q0 25-32 0Z" transform={`translate(${x} ${y}) rotate(${r})`} fill="#a6b584" stroke="#789364" strokeWidth="3"/>)}
          <path d="m315 155 13-4m-55 70 16 5m66-51 9-5" stroke="#66856a" strokeWidth="5" strokeLinecap="round"/>
        </g>}
        {art === "cabbage-jeon" && <g>
          {[[270,164,-27],[337,211,20]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
            <ellipse rx="64" ry="83" fill="#c5ad7d" stroke="#927c58" strokeWidth="3"/><ellipse rx="57" ry="76" fill="#d6c49a"/>
            <path d="M0 61C-28 26-42-27-19-53-5-70 13-63 24-49 47-21 26 24 0 61Z" fill="#a5ad75" stroke="#829260" strokeWidth="2"/>
            <path d="M0 57 1-48m-2 16-19-13M0-15l23-22M0 5l-24-22M0 22l25-30M0 38l-17-14" stroke="#f2e6bd" strokeWidth="5" strokeLinecap="round"/>
            <path d="m-43-25 8-6m68 40 8-7m-72 44 7 3" stroke="#a88856" strokeWidth="4" strokeLinecap="round"/>
          </g>)}
        </g>}
        {art === "deodeok-gui" && <g transform="rotate(-19 300 186)">
          {[[249,172],[289,166],[332,178],[372,191]].map(([x,y],i)=><g key={x} transform={`translate(${x} ${y}) rotate(${i%2?5:-3})`}>
            <path d="M-13-65Q-24-24-17 35L0 65l15-26q11-68-4-104Z" fill="#b96547" stroke="#80462f" strokeWidth="2"/>
            <path d="M-5-54q-8 52 5 103M6-47q5 35-3 64" stroke="#dfad72" strokeWidth="3" strokeLinecap="round"/>
            <path d="m-14-21 25-3m-23 28 21-2m-15 22 13-2" stroke="#874a32" strokeWidth="4" strokeLinecap="round"/>
          </g>)}
          <path d="m255 148 13 7m41 68 12-5m19-86 13 4" stroke="#789064" strokeWidth="5" strokeLinecap="round"/>
          {[[269,189],[308,162],[344,220],[359,183],[285,136]].map(([x,y])=><ellipse key={x} cx={x} cy={y} rx="3" ry="1.5" transform={`rotate(25 ${x} ${y})`} fill="#fae1a5"/>)}
        </g>}
        {art === "corn-soup" && <g>
          <circle cx="300" cy="186" r="110" fill="#bd9f66"/><circle cx="300" cy="186" r="101" fill="#f1e4b7"/>
          <path d="M238 175c-7-42 121-57 124-8s-91 71-104 28 68-58 78-19-39 51-53 23" stroke="#fcf1d0" strokeWidth="9" strokeLinecap="round"/>
          {[[259,151],[279,143],[300,154],[271,170],[324,229],[342,219],[342,239],[361,230]].map(([x,y],i)=><path key={x+y} d="M-6-7q9-6 13 3l-2 10q-9 5-13-3Z" transform={`translate(${x} ${y}) rotate(${i*23})`} fill={i%2?"#e6cf91":"#fff2cb"} stroke="#c8af78" strokeWidth="1.5"/>)}
          <path d="M449 182v101" stroke={ink} strokeWidth="4" strokeLinecap="round" opacity=".6"/><ellipse cx="449" cy="159" rx="13" ry="25" stroke={ink} strokeWidth="3" opacity=".6"/>
        </g>}
        {art === "sweet-potato-chicken" && <g>
          <circle cx="300" cy="186" r="109" fill="#b38456"/><circle cx="300" cy="186" r="98" fill="#8d593e"/>
          {[[239,150,-12],[301,125,18],[330,211,-18],[250,225,20],[371,178,12]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><rect x="-23" y="-17" width="46" height="34" rx="12" fill="#c68f59" stroke="#714831" strokeWidth="2"/><path d="m-12-6 15-3m-8 18 15-3" stroke="#e3b87a" strokeWidth="3" strokeLinecap="round"/></g>)}
          {[[277,174,-28],[340,147,22],[300,252,58]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><ellipse rx="23" ry="32" fill="#93566b"/><ellipse rx="17" ry="26" fill="#edc365"/><path d="M-4-17q-10 15 0 32" stroke="#f8dda0" strokeWidth="4" strokeLinecap="round"/></g>)}
          <path d="m227 191 16-5m105 52 20-7m-79-95 12 4" stroke="#84966a" strokeWidth="6" strokeLinecap="round"/>
        </g>}
        {art === "pear-shrimp" && <g>
          {[[244,136,-38],[307,124,8],[357,166,48],[295,248,82],[235,217,8]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-17-26Q33-4 17 31-20 15-17-26Z" fill="#fbf2ce" stroke="#c4a35d" strokeWidth="3"/><path d="M-8-14 9 18" stroke="#fffbea" strokeWidth="4" strokeLinecap="round"/></g>)}
          {[[278,181,-15],[346,227,50],[236,175,-55]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M14-20C-28-36-36 28 5 23l-3-13C-16 16-17-7 7-6Z" fill="#eaa08a" stroke="#be715d" strokeWidth="2"/><path d="m-5-23-5 12m-16 1 12 4m-9 18 11-6" stroke="#fff0d9" strokeWidth="3"/><path d="m9-8 20-10-4 15Z" fill="#c87762"/></g>)}
          <path d="m261 226 11-24m55-20 8-25m-20 77 15-19" stroke="#75966c" strokeWidth="5" strokeLinecap="round"/><path d="m239 252 20-4m94-57 10 17m-88-67 12-9" stroke="#bb6953" strokeWidth="4" strokeLinecap="round"/>
        </g>}
        {art === "pine-noodles" && <g>
          <circle cx="300" cy="186" r="111" fill="#809397"/><circle cx="300" cy="186" r="101" fill="#f0e4c6"/>
          {Array.from({length:11},(_,i)=><path key={i} d={`M${230+i*10} 141C${351-i*5} ${114+i*12} ${210+i*12} ${248-i*6} ${363-i*6} 235`} stroke={i%2?"#b4a285":"#d2c3a5"} strokeWidth="4" strokeLinecap="round"/>)}
          <path d="m274 155 40 63m-29-70 44 62m-30-64 37 54" stroke="#758b65" strokeWidth="5" strokeLinecap="round"/>
          {[[242,169,-20],[337,148,30],[349,215,-30],[270,238,15],[295,187,30]].map(([x,y,r])=><path key={x} transform={`translate(${x} ${y}) rotate(${r})`} d="M0-9C-8-1-5 9 0 10 5 9 8-1 0-9Z" fill="#fcf0ce" stroke="#b4a07a" strokeWidth="1.5"/>)}
        </g>}
        {art === "tofu-hotpot" && <g>
          <path d="M191 172h-15v28h15m218-28h15v28h-15" stroke="#726257" strokeWidth="7" strokeLinejoin="round"/>
          <circle cx="300" cy="186" r="110" fill="#726257"/><circle cx="300" cy="186" r="100" fill="#d9be92"/>
          {[[239,142,-18],[305,132,10],[338,215,22],[253,227,-12]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><rect x="-24" y="-20" width="48" height="40" rx="3" fill="#fff2d7" stroke="#bfa887" strokeWidth="2"/><path d="M-18 13h36" stroke="#e4d2af" strokeWidth="3"/></g>)}
          {[[355,154,25],[285,191,-25],[301,254,12]].map(([x,y,r])=><g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-5-3H5l4 22H-9Z" fill="#ecdbbb"/><path d="M-24-2C-21-28 22-28 24-2q-24 13-48 0Z" fill="#917359"/><path d="m-10-10 10-5 11 5M0-19v15" stroke="#ead4b2" strokeWidth="2"/></g>)}
          <path d="m219 195 20 6m75-28 20 7m-10 45 14-6m-71 47 13-6" stroke="#839369" strokeWidth="6" strokeLinecap="round"/>
        </g>}
        {art === "pork-noodles" && <g><circle cx="300" cy="186" r="109" fill="#f7e5bb"/>{Array.from({length:8},(_,i)=><path key={i} d={`M${231+i*12} 143C${350-i*6} ${113+i*13} ${205+i*13} ${245-i*7} ${357-i*5} 243`} stroke="#fff8db" strokeWidth="5" strokeLinecap="round"/>)}{[0,1,2].map(i=><g key={i} transform={`translate(${235+i*46} ${133+i*3}) rotate(-18)`}><rect width="42" height="80" rx="11" fill="#aa7e59"/><rect x="5" y="5" width="32" height="70" rx="9" fill="#edcfac"/><path d="M10 28h22m-22 17h22m-22 14h22" stroke="#c09472" strokeWidth="6"/></g>)}<path d="m251 252 17-8m35 5 15 7m-34-30 10-10" stroke="#6e855a" strokeWidth="6" strokeLinecap="round"/></g>}
        {art === "fish-stew" && <g><circle cx="300" cy="185" r="113" fill="#566060"/><circle cx="300" cy="185" r="101" fill="#a84f30"/>{[0,1,2].map(i=><g key={i} transform={`translate(${231+i*47} ${139+i%2*15}) rotate(-12)`}><path d="M0 0h40v93H0Z" fill="#d4dbcc" stroke="#889b97" strokeWidth="3"/><path d="M10 0v93m20-93v93" stroke="#f0ebd5" strokeWidth="4"/><path d="M0 32h40m-40 28h40" stroke="#c17b55" strokeWidth="8"/></g>)}<path d="m235 254 28-7m61-123 23-8m11 135 18-10" stroke="#8d9a55" strokeWidth="7" strokeLinecap="round"/></g>}
        {art === "grilled-fish" && <g>{[0,1,2].map(i=><g key={i} transform={`translate(${230+i*68} 185) rotate(${i===1?8:-12})`}><path d="M0-88C-42-48-35 26 0 63 34 22 40-53 0-88Z" fill={i===1?"#d9cbaa":"#a7b9ae"} stroke="#647771" strokeWidth="3"/><path d="M0 60-17 91 0 82 17 91Z" fill="#79938d"/><path d="m-20-20 38 9m-35 12 32 9m-26 12 20 5" stroke="#ac804c" strokeWidth="6" strokeLinecap="round"/><path d="M0-64v118" stroke="#f5dfaa" strokeWidth="2"/><circle cx="9" cy="-58" r="3" fill={ink}/></g>)}</g>}
        {art === "citrus" && <g><path d="M225 124h150l-16 148q-60 34-118 0Z" fill="#fff8e7" stroke="#9c7140" strokeWidth="3"/><path d="m234 170 8 82q60 30 116 0l9-82Z" fill="#f8edcd"/><path d="m237 190 4 33q58 28 119 0l4-33q-62 20-127 0Z" fill="#efa243"/><path d="m243 254 2 17q57 28 113-1l1-17q-57 28-116 1Z" fill="#c6a176"/><ellipse cx="300" cy="127" rx="75" ry="22" fill="#e89739"/><path d="M262 122q34-34 67 0-32 31-67 0Z" fill="#ffcd77" stroke="#fff2c7" strokeWidth="2"/><path d="m296 107 1 30m-22-18 44 9m-39 8 34-22" stroke="#fff2c7" strokeWidth="2"/><circle cx="395" cy="243" r="31" fill="#eea13c"/><path d="m392 211 6-13m-1 6q16-19 26-7-7 12-26 7" stroke="#668657" strokeWidth="4" strokeLinecap="round"/></g>}
        {art === "gnocchi" && <g>
          <ellipse cx="300" cy="188" rx="106" ry="89" fill="#eac483" fillOpacity=".55" />
          {[[250, 136, -25], [302, 124, 12], [350, 151, 32], [237, 185, 16], [292, 177, -18], [344, 205, -10], [262, 230, 24], [315, 243, -25]].map(([x, y, angle]) => (
            <g key={x + y} transform={`translate(${x} ${y}) rotate(${angle})`}>
              <rect x="-22" y="-16" width="44" height="32" rx="13" fill="#e5a24d" stroke="#ac6c32" strokeWidth="2" />
              <path d="M-11-11q5 11 0 22M0-12q5 12 0 24M11-11q5 11 0 22" stroke="#f5cc7b" strokeWidth="3" strokeLinecap="round" />
            </g>
          ))}
          <path d="m271 151 17-7m-51 63 15 5m77-44 12-10m-49 54 14 6" stroke="#708052" strokeWidth="5" strokeLinecap="round" />
          <path d="m273 128 7 4m37 21 8-2m-58 47 9 3m47 30 8-4m-67 19 8-3" stroke="#fff2cf" strokeWidth="4" strokeLinecap="round" />
        </g>}
        {art === "rice" && <g>
          {Array.from({ length: 50 }, (_, i) => { const angle = i * 2.399; const radius = 16 + Math.sqrt(i) * 13; return <ellipse key={i} cx={300 + Math.cos(angle) * radius} cy={188 + Math.sin(angle) * radius * .83} rx="9" ry="3.5" transform={`rotate(${i * 23} ${300 + Math.cos(angle) * radius} ${188 + Math.sin(angle) * radius * .83})`} fill="#fff9df" stroke="#c4a982" strokeWidth=".7" />; })}
          {[[252, 158, -22], [332, 212, 30], [337, 134, 14]].map(([x, y, r]) => <g key={x + y} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-9 0H9L14 48Q0 56-14 48Z" fill="#e9d8ba" stroke={accent} strokeWidth="2"/><path d="M-41 0C-44-42 40-42 42 0Q0 21-41 0Z" fill={accent}/><path d="M-20-9 0-16 21-8M0-25V-2" stroke="#e8ceb0" strokeWidth="3" strokeLinecap="round"/></g>)}
          <path d="m224 243 27-9m84-71 21 9m-67 86 25-13" stroke="#728257" strokeWidth="7" strokeLinecap="round"/>
        </g>}
        {art === "steak" && <g transform="rotate(-18 300 190)"><path d="M213 133C239 101 293 139 334 118S408 154 392 211 329 259 273 249 174 188 213 133Z" fill="#ae7152" stroke={accent} strokeWidth="9"/><path d="m232 145 118 74m-111-42 79 48m-55-91 96 63" stroke={ink} strokeWidth="7" strokeLinecap="round" opacity=".55"/><path d="m274 167 31-5 6 28-31 5Z" fill="#f3d285"/><path d="M204 251q35-39 60-10M357 104q35-19 45 12" stroke="#7b8c5b" strokeWidth="8" strokeLinecap="round"/></g>}
        {(art === "bowl" || art === "noodles") && <g><circle cx="300" cy="186" r="104" fill={to}/><circle cx="300" cy="186" r="94" fill="#d9ad69" fillOpacity=".65"/>{art === "noodles" ? Array.from({length:8},(_,i)=><path key={i} d={`M${228+i*12} 134 C${330-i*6} ${110+i*13}, ${210+i*13} ${245-i*7}, ${359-i*6} 239`} stroke="#f9e5ac" strokeWidth="5" strokeLinecap="round"/>) : Array.from({length:12},(_,i)=><rect key={i} x={225+(i*37)%128} y={128+(i*23)%106} width="26" height="20" rx="7" transform={`rotate(${i*17} ${238+(i*37)%128} ${138+(i*23)%106})`} fill={i%3===0 ? "#dfb35f" : i%3===1 ? "#b97558" : "#f3dbad"}/>)}<path d="m233 187 28 14m62 36 27-11m-54-90-27-10" stroke="#6c8252" strokeWidth="9" strokeLinecap="round"/><path d="m261 225 20-7m-15-48 11-4" stroke="#ae5336" strokeWidth="7" strokeLinecap="round"/></g>}
        {(art === "minchi" || art === "loco") && <g><ellipse cx="300" cy="190" rx="103" ry="84" fill="#fbedd0"/><ellipse cx="300" cy="188" rx="92" ry="66" fill="#8b5d42"/>{art === "minchi" && Array.from({length:16},(_,i)=><rect key={i} x={226+(i*41)%132} y={133+(i*23)%94} width="17" height="16" rx="3" fill={i%2 ? "#8a5740" : "#d4aa65"}/>)}<path d="M284 140c40-35 84 6 75 38 21 40-26 70-60 44-45 10-57-54-15-82Z" fill="#fff6dc"/><circle cx="316" cy="181" r="27" fill="#dba145"/></g>}
        {art === "bread" && <g transform="rotate(-25 300 185)"><rect x="202" y="127" width="198" height="121" rx="49" fill="#bc874d" stroke={accent} strokeWidth="3"/><path d="M220 190h162" stroke="#648253" strokeWidth="15"/><path d="M221 199h158" stroke="#c26d4d" strokeWidth="8"/><path d="M203 181c8-95 182-94 197 0" fill="#e8ba73"/><path d="m248 138 15 32m26-43 15 34m28-30 15 28" stroke="#fff0c4" strokeWidth="8" strokeLinecap="round"/></g>}
        {art === "toast" && <g transform="rotate(-15 300 186)"><rect x="207" y="121" width="186" height="147" rx="24" fill="#ac7544"/><rect x="213" y="114" width="174" height="137" rx="19" fill="#e9b975"/><rect x="220" y="108" width="160" height="126" rx="16" fill="#f6dc96" stroke="#b58b50" strokeWidth="5"/>{[0,1,2,3,4,5].map(i=><ellipse key={i} cx={245+(i*29)%112} cy={135+(i*31)%75} rx="10" ry="6" fill="#ae7445"/>)}</g>}
        {art === "potato" && <g><ellipse cx="300" cy="189" rx="105" ry="88" fill="#ca984c" stroke={accent} strokeWidth="3"/>{Array.from({length:22},(_,i)=><path key={i} d={`m${228+(i*37)%140} ${126+(i*19)%115} 27 13`} stroke={i%3===0 ? accent : "#f2d995"} strokeWidth="4" strokeLinecap="round"/>)}<path d="m305 148-12 91m-1-59-24-9m31 34 28-11" stroke="#6a8052" strokeWidth="5"/></g>}
        {art === "dessert" && <g><path d="m206 165 91-51 106 54-9 80-94 31-90-40Z" fill="#cd9957" stroke={accent} strokeWidth="3"/><path d="m214 176 87 38 91-36-3 34-88 34-87-35Z" fill="#fbebcb"/><path d="m206 165 94 42 103-39-106-54Z" fill="#a46a42"/><path d="m238 158 65 27 63-23-66-28Z" fill="#e8bf77"/><path d="m246 160 11-4m49 6 12 6m13-22 10 4" stroke={accent} strokeWidth="6" strokeLinecap="round"/></g>}
        {art === "tart" && <g><path d="m218 160 13 91q69 51 139 0l13-91Z" fill="#b77c45"/><ellipse cx="300" cy="164" rx="91" ry="75" fill="#e0ab60" stroke="#a26a36" strokeWidth="6"/><ellipse cx="300" cy="164" rx="73" ry="58" fill="#f4d388"/>{[0,1,2,3,4,5,6].map(i=><ellipse key={i} cx={259+(i*29)%88} cy={130+(i*19)%61} rx={i%2 ? 11 : 7} ry="5" transform={`rotate(${i*31} ${259+(i*29)%88} ${130+(i*19)%61})`} fill="#855038"/>)}</g>}
        {art === "drink" && <g><path d="M226 140h136l-14 119q-55 35-108 0Z" fill="#fff1d9" stroke={accent} strokeWidth="4"/><path d="M364 155c74-17 65 87-11 69" stroke={accent} strokeWidth="12"/><ellipse cx="294" cy="142" rx="67" ry="24" fill="#a97240" stroke={accent} strokeWidth="4"/><path d="M268 104q-23-23 0-48m43 48q-23-23 0-48" stroke={ink} strokeOpacity=".4" strokeWidth="3" strokeLinecap="round"/></g>}
        {art !== "cioppino" && art !== "escalade-soup" && art !== "oyster-rice" && art !== "barley-soup" && art !== "corn-soup" && art !== "jujube-porridge" && (["shippoku", "jiaozi", "west-lake-fritters", "buri-daikon", "copper-hotpot", "salmon-chanchan", "ginseng-soup", "chili-tteok", "crab-custard", "oyster-jeon", "spinach-soup", "octopus-soup", "cockle-rice", "rice", "bowl", "noodles", "sweet-potato-chicken", "pear-shrimp", "pine-noodles", "tofu-hotpot", "ongsimi", "cabbage-jeon", "deodeok-gui", "salt-shrimp", "ginger-pork", "perilla-kalguksu"].includes(art) ? <path d="M453 113 486 283M466 107 500 279" stroke={ink} strokeWidth="4" strokeLinecap="round" opacity=".6"/> : <path d="M458 132v152m-10-166v31q10 18 20 0v-31m-10 0v38m34-38v166m0-166q30 55 0 72" stroke={ink} strokeWidth="4" strokeLinecap="round" opacity=".6"/>)}
      </svg>
      <div className="artwork-caption"><strong>{label}</strong><span>{design.caption}</span></div>
    </div>
  );
}
