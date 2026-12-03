// Procedural disc artwork. Each motif draws a scene in a 400x400 box.
(function () {
  const lg = (id, stops, x2 = 0, y2 = 1) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops
      .map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}"/>`)
      .join('')}</linearGradient>`;

  function gear(cx, cy, r, teeth, color, hole) {
    const circ = 2 * Math.PI * r;
    const d = circ / teeth / 2;
    return `<g>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${r * 0.32}" stroke-dasharray="${d} ${d}"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.86}" fill="${color}"/>
      <circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="${r * 0.08}"/>
      <circle cx="${cx}" cy="${cy}" r="${r * (hole || 0.2)}" fill="rgba(0,0,0,.18)"/>
    </g>`;
  }

  const motifs = {
    mountains: (id) => ({
      defs: lg(id + 'a', ['#cfe9f7', '#8ec8ea', '#5aa9d6']) + lg(id + 'b', ['#3f9cc4', '#1f6f96']),
      body: `<rect width="400" height="400" fill="url(#${id}a)"/>
        <circle cx="290" cy="95" r="34" fill="#fff6dc" opacity=".9"/>
        <polygon points="0,230 70,120 130,190 200,80 270,170 330,110 400,200 400,260 0,260" fill="#8aa6c1"/>
        <polygon points="200,80 228,118 212,112 198,128 184,110 172,116" fill="#fff"/>
        <polygon points="70,120 92,152 78,148 66,160 56,142" fill="#fff"/>
        <polygon points="330,110 352,140 338,136 326,148 314,132" fill="#fff"/>
        <polygon points="0,270 90,170 160,240 240,150 320,230 400,180 400,290 0,290" fill="#4d7895"/>
        <polygon points="240,150 262,176 248,172 236,186 222,170" fill="#f4f8fb"/>
        <polygon points="90,170 108,192 96,190 86,200 76,188" fill="#f4f8fb"/>
        <rect y="285" width="400" height="115" fill="url(#${id}b)"/>
        <path d="M0 300 Q 100 290 200 302 T 400 296" stroke="#bfe6f5" stroke-width="3" fill="none" opacity=".6"/>
        ${Array.from({ length: 14 }, (_, i) => {
          const x = i * 30 + 5, h = 26 + (i % 3) * 10;
          return `<polygon points="${x},290 ${x + 10},${290 - h} ${x + 20},290" fill="#24543f"/>`;
        }).join('')}
        <path d="M60 340 l40 -6 l-8 10 z" fill="#f2b04a"/>`
    }),
    court: (id) => ({
      defs: lg(id + 'a', ['#20124a', '#5a2fc0', '#9a5cf0']) + lg(id + 'b', ['#4ee39a', '#1fae6a']),
      body: `<rect width="400" height="400" fill="url(#${id}a)"/>
        ${[0, 1, 2, 3].map(i => `<circle cx="200" cy="420" r="${140 + i * 60}" fill="none" stroke="#c8a8ff" stroke-opacity="${0.25 - i * 0.05}" stroke-width="2"/>`).join('')}
        <polygon points="120,170 280,170 380,400 20,400" fill="url(#${id}b)"/>
        <polygon points="120,170 280,170 380,400 20,400" fill="none" stroke="#fff" stroke-width="4"/>
        <line x1="200" y1="170" x2="200" y2="400" stroke="#fff" stroke-width="3"/>
        <line x1="95" y1="260" x2="305" y2="260" stroke="#fff" stroke-width="3"/>
        <rect x="70" y="222" width="260" height="22" fill="none" stroke="#fff" stroke-width="2" opacity=".9"/>
        <line x1="70" y1="233" x2="330" y2="233" stroke="#fff" stroke-width="1" opacity=".6"/>
        <circle cx="285" cy="110" r="26" fill="#e8ff4a" opacity=".25"/>
        <circle cx="285" cy="110" r="14" fill="#e8ff4a"/>
        <path d="M273 104 q12 6 24 0 M273 116 q12 -6 24 0" stroke="#fff" stroke-width="2" fill="none"/>
        <path d="M60 140 Q 170 40 271 108" stroke="#e8ff4a" stroke-width="2" stroke-dasharray="4 8" fill="none"/>`
    }),
    gears: (id) => ({
      defs: lg(id + 'a', ['#fff0c8', '#f2c46d', '#d98b2b']),
      body: `<rect width="400" height="400" fill="url(#${id}a)"/>
        ${[0, 1, 2, 3, 4].map(i => `<polygon points="400,0 ${120 + i * 60},400 ${150 + i * 60},400" fill="#fff" opacity=".18"/>`).join('')}
        ${gear(85, 95, 58, 14, '#b46a1d')}
        ${gear(330, 90, 46, 12, '#8f4f14')}
        ${gear(320, 320, 70, 16, '#a35b18')}
        ${gear(80, 315, 50, 12, '#c98428')}
        ${gear(200, 40, 30, 9, '#7d4310')}
        <circle cx="140" cy="200" r="6" fill="#fff8d8"/>
        <path d="M140 200 L260 120 L300 220 L360 180" stroke="#fff4b8" stroke-width="4" fill="none" stroke-linejoin="round" opacity=".9"/>`
    }),
    hall: (id) => ({
      defs: lg(id + 'a', ['#2a1a10', '#4a2c18', '#1a120c']),
      body: `<rect width="400" height="400" fill="url(#${id}a)"/>
        ${Array.from({ length: 9 }, (_, i) => {
          const r = 70 + i * 34;
          return `<path d="M ${200 - r} 420 A ${r} ${r * 0.55} 0 0 1 ${200 + r} 420" fill="none" stroke="${i % 2 ? '#b8763e' : '#d39a5e'}" stroke-width="${10 + i}" stroke-dasharray="${8 + i} 4"/>`;
        }).join('')}
        <path d="M-10 70 L410 20 L410 50 L-10 100 Z" fill="#7a3d16"/>
        <path d="M-10 120 L410 80 L410 100 L-10 140 Z" fill="#5c2d10"/>
        <ellipse cx="200" cy="330" rx="140" ry="40" fill="#ffd39a" opacity=".12"/>
        <circle cx="200" cy="170" r="60" fill="#ffcf8a" opacity=".08"/>`
    }),
    studio: (id) => ({
      defs: lg(id + 'a', ['#ff5aa8', '#a24cf0', '#3fd0ff'], 1, 1),
      body: `<rect width="400" height="400" fill="url(#${id}a)"/>
        <polygon points="200,-20 40,420 360,420" fill="#fff" opacity=".14"/>
        <polygon points="200,-20 120,420 280,420" fill="#fff" opacity=".14"/>
        <g transform="rotate(-18 200 200)">
          <rect x="-40" y="250" width="480" height="70" fill="#1b1030"/>
          ${Array.from({ length: 16 }, (_, i) => `<rect x="${-34 + i * 30}" y="256" width="14" height="8" rx="2" fill="#fff" opacity=".85"/><rect x="${-34 + i * 30}" y="306" width="14" height="8" rx="2" fill="#fff" opacity=".85"/>`).join('')}
          ${Array.from({ length: 6 }, (_, i) => `<rect x="${-20 + i * 82}" y="268" width="72" height="34" rx="3" fill="hsl(${300 + i * 25},90%,${65 + (i % 2) * 10}%)"/>`).join('')}
        </g>
        <circle cx="310" cy="90" r="22" fill="#fff" opacity=".85"/>
        <polygon points="303,78 303,102 323,90" fill="#a24cf0"/>`
    }),
    grid: (id) => ({
      defs: lg(id + 'a', ['#3a3f47', '#23272d']),
      body: `<rect width="400" height="400" fill="url(#${id}a)"/>
        ${Array.from({ length: 36 }, (_, k) => {
          const x = 50 + (k % 6) * 50, y = 50 + Math.floor(k / 6) * 50;
          return `<rect x="${x + 3}" y="${y + 3}" width="44" height="44" rx="6" fill="#454b55"/>`;
        }).join('')}
        <rect x="53" y="153" width="94" height="44" rx="10" fill="#ff5a4e"/>
        <rect x="203" y="53" width="44" height="94" rx="10" fill="#ffd23f"/>
        <rect x="253" y="203" width="44" height="144" rx="10" fill="#3fa7ff"/>
        <rect x="103" y="253" width="94" height="44" rx="10" fill="#2ec4a6"/>
        <rect x="303" y="53" width="44" height="94" rx="10" fill="#b78cff"/>
        <path d="M350 175 h40" stroke="#ffd23f" stroke-width="6" stroke-dasharray="8 6"/>
        <rect x="0" y="0" width="400" height="22" fill="#ffd23f"/>
        ${Array.from({ length: 12 }, (_, i) => `<polygon points="${i * 40},0 ${i * 40 + 20},0 ${i * 40},22 ${i * 40 - 20},22" fill="#23272d"/>`).join('')}`
    }),
    campus: (id) => ({
      defs: lg(id + 'a', ['#ffe6b0', '#ffd0a0', '#9fd8ff']) ,
      body: `<rect width="400" height="400" fill="url(#${id}a)"/>
        <circle cx="110" cy="110" r="40" fill="#fff1c2"/>
        <path d="M0 230 Q 100 170 200 220 T 400 200 V400 H0Z" fill="#8fd17c"/>
        <path d="M0 280 Q 120 230 240 280 T 400 270 V400 H0Z" fill="#5fae5e"/>
        <path d="M150 400 C 180 330 230 300 300 270" stroke="#f4e3c3" stroke-width="22" fill="none"/>
        <path d="M150 400 C 180 330 230 300 300 270" stroke="#fff" stroke-width="2" stroke-dasharray="8 8" fill="none"/>
        ${[[40, 250], [80, 262], [330, 240], [365, 250], [260, 205], [60, 330], [350, 330]].map(([x, y]) =>
          `<rect x="${x - 2}" y="${y}" width="4" height="18" fill="#6b4a2b"/><circle cx="${x}" cy="${y - 4}" r="14" fill="#3c8a45"/>`).join('')}
        <g transform="translate(220 300)">
          <circle cx="0" cy="0" r="12" fill="none" stroke="#222" stroke-width="3"/>
          <circle cx="36" cy="0" r="12" fill="none" stroke="#222" stroke-width="3"/>
          <path d="M0 0 L14 -18 L30 -18 L36 0 M14 -18 L18 0" stroke="#e8433a" stroke-width="3" fill="none"/>
        </g>
        <path d="M250 80 q12 -10 24 0 q12 -10 24 0" stroke="#fff" stroke-width="3" fill="none"/>`
    }),
    globe: (id) => ({
      defs: lg(id + 'a', ['#ffd6e0', '#ffe9b8'], 1, 1),
      body: `<rect width="400" height="400" fill="url(#${id}a)"/>
        <circle cx="260" cy="250" r="120" fill="#86cdf5"/>
        <path d="M190 180 q30 -20 60 0 q20 30 -10 50 q-40 10 -50 -20z M270 260 q40 -10 60 20 q-10 40 -50 40 q-30 -20 -10 -60z M180 280 q20 0 30 20 q-10 20 -30 10z" fill="#8fdc9a"/>
        <ellipse cx="260" cy="250" rx="120" ry="40" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
        <ellipse cx="260" cy="250" rx="50" ry="120" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
        <path d="M30 120 Q 150 20 300 90" stroke="#e05a86" stroke-width="3" stroke-dasharray="6 8" fill="none"/>
        <path d="M300 90 l-18 -4 l4 10 z" fill="#e05a86"/>
        <g transform="translate(90 290) rotate(-14)">
          <circle r="42" fill="none" stroke="#e05a86" stroke-width="3" stroke-dasharray="5 4"/>
          <circle r="32" fill="none" stroke="#e05a86" stroke-width="2"/>
        </g>
        ${[[70, 60], [100, 40], [130, 64]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#c9708b" opacity=".6"/>`).join('')}`
    }),
    orb: (id) => ({
      defs: lg(id + 'a', ['#0f3d3a', '#1f6b5e', '#2a8a75']) + `<radialGradient id="${id}g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".4" stop-color="#bff3e6" stop-opacity=".12"/><stop offset="1" stop-color="#bff3e6" stop-opacity=".05"/></radialGradient>`,
      body: `<rect width="400" height="400" fill="url(#${id}a)"/>
        ${Array.from({ length: 22 }, (_, i) => `<circle cx="${(i * 73) % 400}" cy="${(i * 131) % 400}" r="${1 + (i % 3)}" fill="#e7fff7" opacity=".6"/>`).join('')}
        <polygon points="150,330 250,330 270,380 130,380" fill="#7a4a28"/>
        <circle cx="200" cy="215" r="115" fill="url(#${id}g)" stroke="#d8fff4" stroke-opacity=".6" stroke-width="3"/>
        <polygon points="200,150 255,180 262,240 220,280 165,272 140,220 152,170" fill="#56b36e"/>
        <polygon points="200,150 255,180 215,205 152,170" fill="#7fd08a"/>
        <polygon points="215,205 262,240 220,280" fill="#3a8f58"/>
        <polygon points="165,272 140,220 215,205 220,280" fill="#4aa463"/>
        <polygon points="190,180 200,160 210,180" fill="#2f6e3f"/>
        <rect x="226" y="222" width="12" height="10" fill="#f4e1c1"/><polygon points="224,222 232,214 240,222" fill="#d4553f"/>`
    })
  };

  let counter = 0;
  window.discSVG = function (p) {
    const id = 'd' + counter++;
    const art = motifs[p.motif](id);
    const meta = `FOCUS ${p.focus.toUpperCase()} · SINCE ${p.since} · SCOPE ${p.scope.toUpperCase()} · `;
    const titleSize = p.disc.length > 11 ? 38 : 46;
    return `<svg viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        ${art.defs}
        <mask id="${id}m"><circle cx="200" cy="200" r="199" fill="#fff"/><circle cx="200" cy="200" r="27" fill="#000"/></mask>
        <path id="${id}tb" d="M 44 200 A 156 156 0 0 0 356 200"/>
        <path id="${id}tt" d="M 22 200 A 178 178 0 0 1 378 200"/>
        <radialGradient id="${id}hub" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e3e7ec"/><stop offset="1" stop-color="#b9c1ca"/></radialGradient>
      </defs>
      <g mask="url(#${id}m)">
        ${art.body}
        <circle cx="200" cy="200" r="74" fill="url(#${id}hub)"/>
        <circle cx="200" cy="200" r="66" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/>
        <circle cx="200" cy="200" r="56" fill="none" stroke="#a9b2bc" stroke-width="1.2"/>
        <circle cx="200" cy="200" r="48" fill="none" stroke="#fff" stroke-width="5" opacity=".8"/>
        <circle cx="200" cy="200" r="38" fill="#eef1f4" stroke="#c3cad2" stroke-width="1"/>
        <text class="d-title" font-size="${titleSize}"><textPath href="#${id}tb" startOffset="50%" text-anchor="middle">${p.disc}</textPath></text>
        <text class="d-meta"><textPath href="#${id}tt" startOffset="50%" text-anchor="middle">${meta}</textPath></text>
        <text class="d-name" x="200" y="112" text-anchor="middle">Manisha Baroliya</text>
      </g>
      <circle cx="200" cy="200" r="198.5" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="1.5"/>
      <circle cx="200" cy="200" r="27.5" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="1"/>
    </svg>`;
  };
})();
