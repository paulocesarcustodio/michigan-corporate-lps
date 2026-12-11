import AnimatedArtwork from './AnimatedArtwork';

export function InvestmentVisual() {
  return (
    <AnimatedArtwork className="audience-artwork-investment">
      <svg viewBox="0 0 360 230" focusable="false" fill="none">
        <defs>
          <linearGradient id="roi-gold" x1="64" y1="62" x2="293" y2="156" gradientUnits="userSpaceOnUse">
            <stop stopColor="#a68448" /><stop offset=".47" stopColor="#f0dbaf" /><stop offset="1" stopColor="#c4a065" />
          </linearGradient>
          <radialGradient id="roi-budget" cx=".3" cy=".2" r=".9">
            <stop stopColor="#273953" /><stop offset="1" stopColor="#101c33" />
          </radialGradient>
          <linearGradient id="roi-area" x1="0" y1="87" x2="0" y2="152" gradientUnits="userSpaceOnUse">
            <stop stopColor="#d7b878" stopOpacity=".24" /><stop offset="1" stopColor="#d7b878" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="roi-rule"><stop stopColor="#8597b2" stopOpacity="0" /><stop offset=".45" stopColor="#8597b2" stopOpacity=".35" /><stop offset="1" stopColor="#8597b2" stopOpacity="0" /></linearGradient>
        </defs>

        <path d="M106 63C142 20 235 22 278 66" stroke="#657590" strokeOpacity=".3" strokeWidth="1.2" />
        <path d="M278 156C265 211 139 215 107 155" stroke="#657590" strokeOpacity=".3" strokeWidth="1.2" />
        <g stroke="url(#roi-gold)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="m270 65 8 1-1-8" /><path d="m107 163 0-8 8 1" />
        </g>
        <g className="art-flow" stroke="#e6cb95" strokeWidth="2.3" strokeLinecap="round" strokeDasharray="13 87">
          <path d="M106 63C142 20 235 22 278 66" pathLength="100" />
          <path d="M278 156C265 211 139 215 107 155" pathLength="100" />
        </g>

        <circle cx="105" cy="111" r="43" fill="url(#roi-budget)" stroke="url(#roi-gold)" strokeWidth="1.4" />
        <path d="M70 98A36 36 0 0 1 120 77" stroke="#ead4a5" strokeOpacity=".45" strokeLinecap="round" />
        <text x="105" y="125" textAnchor="middle" fill="#f0dfbb" className="art-currency">R$</text>
        <text x="105" y="180" textAnchor="middle" className="art-label">INVESTIMENTO</text>

        <path d="M210 153H313M210 125H313M210 97H313" stroke="url(#roi-rule)" strokeWidth=".8" />
        <path d="M216 148C230 147 237 135 247 130S261 134 269 123S287 96 301 88V154H216Z" fill="url(#roi-area)" />
        <path d="M216 148C230 147 237 135 247 130S261 134 269 123S287 96 301 88" stroke="#b6a47f" strokeOpacity=".25" strokeWidth="2.6" strokeLinecap="round" />
        <path className="art-growth" d="M216 148C230 147 237 135 247 130S261 134 269 123S287 96 301 88" pathLength="100" stroke="url(#roi-gold)" strokeWidth="2.8" strokeLinecap="round" />
        <circle className="art-result-halo" cx="301" cy="88" r="10" stroke="#e8c98c" strokeWidth="1" />
        <circle cx="301" cy="88" r="3.5" fill="#e8c98c" />
        <text x="263" y="180" textAnchor="middle" className="art-label">RESULTADO</text>
      </svg>
      <span className="audience-artwork-caption">Investir. Medir. Comprovar.</span>
    </AnimatedArtwork>
  );
}

function Profile({ x, index }) {
  return (
    <g transform={`translate(${x} 152)`}>
      <circle r="26" fill="url(#people-node)" stroke="#7689a6" strokeOpacity=".5" />
      <g stroke="#b9c6d8" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cy="-7" r="6.5" fill="#23334b" />
        <path d="M-12 13v-2C-12 3-6 1 0 1s12 2 12 10v2" fill="#23334b" />
      </g>
      <g className={`art-focus art-focus-${index}`}>
        <circle r="32" stroke="#e8cd98" strokeWidth="1.6" />
        <path d="M-12 13v-2C-12 3-6 1 0 1s12 2 12 10v2" fill="#b9995f" fillOpacity=".16" stroke="#e8cd98" strokeWidth="1.7" strokeLinecap="round" />
        <circle cy="-7" r="6.5" fill="#b9995f" fillOpacity=".16" stroke="#e8cd98" strokeWidth="1.7" />
        <circle cx="23" cy="-23" r="7" fill="#d6b779" />
        <path d="m20-23 2 2 4-4" stroke="#152139" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
}

export function PeopleVisual() {
  return (
    <AnimatedArtwork className="audience-artwork-people">
      <svg viewBox="0 0 360 230" focusable="false" fill="none">
        <defs>
          <radialGradient id="people-node" cx=".3" cy=".15" r=".9"><stop stopColor="#2c3c55" /><stop offset="1" stopColor="#101c33" /></radialGradient>
          <linearGradient id="people-bubble" x1="142" y1="35" x2="215" y2="94" gradientUnits="userSpaceOnUse"><stop stopColor="#33415a" /><stop offset="1" stopColor="#152039" /></linearGradient>
          <linearGradient id="people-arc"><stop stopColor="#8497b6" stopOpacity="0" /><stop offset=".5" stopColor="#8497b6" stopOpacity=".35" /><stop offset="1" stopColor="#8497b6" stopOpacity="0" /></linearGradient>
        </defs>
        <path d="M47 152C47 203 313 203 313 152" stroke="url(#people-arc)" strokeWidth=".8" />
        <g stroke="#647897" strokeWidth="1.3" strokeOpacity=".4">
          <path d="M160 85C132 95 79 95 79 120" /><path d="M180 91V120" /><path d="M202 85C230 95 281 95 281 120" />
        </g>
        <g stroke="#dec28b" strokeWidth="1.6" strokeLinecap="round">
          <path className="art-focus art-focus-0" d="M160 85C132 95 79 95 79 120" />
          <path className="art-focus art-focus-1" d="M180 91V120" />
          <path className="art-focus art-focus-2" d="M202 85C230 95 281 95 281 120" />
        </g>
        <path d="M155 34H205Q218 34 218 47V73Q218 86 205 86H184L167 99V86H155Q142 86 142 73V47Q142 34 155 34Z" fill="url(#people-bubble)" stroke="#dcc18c" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M151 45Q152 42 157 42H193" stroke="#ebd4a5" strokeOpacity=".25" strokeLinecap="round" />
        <text x="180" y="69" textAnchor="middle" fill="#f0dfbb" className="art-language">EN</text>
        <Profile x={79} index={0} /><Profile x={180} index={1} /><Profile x={281} index={2} />
      </svg>
      <span className="audience-artwork-caption">Diagnóstico. Foco. Desenvolvimento.</span>
    </AnimatedArtwork>
  );
}
