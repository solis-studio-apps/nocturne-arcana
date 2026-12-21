/* 🃏 레노먼드 36장 카드 앞면 일러스트 (36종 개별 SVG) */
(function () {
  function star(cx, cy, R, r, n, fill, rot) {
    rot = rot || 0;
    let d = "";
    for (let i = 0; i < n * 2; i++) {
      const rad = ((i * 180 / n) - 90 + rot) * Math.PI / 180;
      const rr = i % 2 === 0 ? R : r;
      d += (i ? "L" : "M") + (cx + rr * Math.cos(rad)).toFixed(1) + " " + (cy + rr * Math.sin(rad)).toFixed(1);
    }
    return `<path d="${d}Z" fill="${fill}"/>`;
  }
  function cloud(cx, cy, s, fill, stroke) {
    return `<path d="M-24 10 a10 10 0 0 1 5 -19 a13 13 0 0 1 24 -5 a11 11 0 0 1 15 14 a8 8 0 0 1 -4 10 Z" transform="translate(${cx} ${cy}) scale(${s})" fill="${fill}" stroke="${stroke || "none"}" stroke-width="1.4"/>`;
  }
  function flower(cx, cy, r, petal, center, stroke) {
    let s = "";
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      s += `<circle cx="${(cx + Math.cos(a) * r * 0.55).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.55).toFixed(1)}" r="${(r * 0.5).toFixed(1)}" fill="${petal}"${stroke ? ` stroke="${stroke}" stroke-width="0.8"` : ""}/>`;
    }
    s += `<circle cx="${cx}" cy="${cy}" r="${(r * 0.36).toFixed(1)}" fill="${center}"/>`;
    return s;
  }
  function lily(cx, cy, r) {
    let s = "";
    for (let i = 0; i < 6; i++) {
      s += `<ellipse cx="${cx}" cy="${(cy - r * 0.62).toFixed(1)}" rx="${(r * 0.3).toFixed(1)}" ry="${(r * 0.62).toFixed(1)}" fill="#fffdf6" stroke="#c9b48c" stroke-width="0.7" transform="rotate(${i * 60} ${cx} ${cy})"/>`;
    }
    s += `<circle cx="${cx}" cy="${cy}" r="${(r * 0.22).toFixed(1)}" fill="#f2c76b"/>`;
    return s;
  }
  function mouse(cx, cy, s, flip) {
    return `<g transform="translate(${cx} ${cy}) scale(${flip ? -s : s} ${s})">
      <path d="M-14 6 q-12 2 -14 10 q10 0 14 -4" fill="none" stroke="#9a90b0" stroke-width="1.8" stroke-linecap="round"/>
      <ellipse cx="0" cy="2" rx="14" ry="9" fill="#a8a0bd" stroke="#6f6688" stroke-width="1.2"/>
      <circle cx="12" cy="-3" r="7" fill="#b9b1cc" stroke="#6f6688" stroke-width="1.2"/>
      <circle cx="7" cy="-9" r="4" fill="#b9b1cc" stroke="#6f6688" stroke-width="1"/>
      <circle cx="16" cy="-9" r="4" fill="#b9b1cc" stroke="#6f6688" stroke-width="1"/>
      <circle cx="7" cy="-9" r="1.8" fill="#e9a6bd"/>
      <circle cx="16" cy="-9" r="1.8" fill="#e9a6bd"/>
      <circle cx="14" cy="-4" r="1.4" fill="#2b1d42"/>
      <circle cx="20" cy="-1" r="1.4" fill="#c9467a"/>
      <path d="M22 -1 l6 -1 M22 1 l6 2" stroke="#6f6688" stroke-width="0.8"/>
    </g>`;
  }

  const ART = {};

  ART[1] = `
    <path d="M8 78 h13 M6 88 h11 M10 98 h10" stroke="#d9bd8a" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="50" cy="128" rx="34" ry="4" fill="#e6d3ab"/>
    <path d="M30 92 C20 88 16 96 12 104 C18 102 24 100 29 100 Z" fill="#e9dcc6" stroke="#b98a45" stroke-width="1"/>
    <path d="M34 100 L26 122 M42 101 L40 123" stroke="#e9dcc6" stroke-width="5" stroke-linecap="round"/>
    <path d="M26 122 h6 M40 123 h6" stroke="#6b4a2a" stroke-width="3" stroke-linecap="round"/>
    <path d="M58 99 L68 116 M64 96 L76 108" stroke="#efe4cf" stroke-width="5" stroke-linecap="round"/>
    <path d="M68 116 l5 2 M76 108 l5 1" stroke="#6b4a2a" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="48" cy="92" rx="20" ry="11" fill="#fffaf0" stroke="#b98a45" stroke-width="1.5"/>
    <path d="M60 86 L70 66 L79 70 L68 96 Z" fill="#fffaf0" stroke="#b98a45" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M69 67 C74 60 84 62 85 68 C86 73 80 76 76 75 Z" fill="#fffaf0" stroke="#b98a45" stroke-width="1.5"/>
    <path d="M70 62 l3 -7 l4 6 Z" fill="#fffaf0" stroke="#b98a45" stroke-width="1"/>
    <circle cx="79" cy="67" r="1.4" fill="#2b1d42"/>
    <path d="M67 64 q-7 6 -8 16" stroke="#7a5a3a" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M40 86 q10 -6 20 0 l-2 8 q-8 4 -16 0 Z" fill="#a8325c"/>
    <path d="M50 86 q-4 -14 2 -22 q6 -4 10 2 q2 8 -2 20 Z" fill="#3f4f8a"/>
    <path d="M50 68 q8 2 14 12 l-6 4 q-6 -8 -10 -10 Z" fill="#8f2e52"/>
    <circle cx="55" cy="58" r="5.5" fill="#f6d9b8" stroke="#8b5a14" stroke-width="1"/>
    <path d="M50 55 q5 -7 11 -1 q-4 -1 -5 3 Z" fill="#3a2560"/>
    <path d="M58 70 L70 72" stroke="#3f4f8a" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="68" y="64" width="14" height="10" rx="1.5" fill="#fff6e2" stroke="#a9762a" stroke-width="1" transform="rotate(-12 75 69)"/>
    <circle cx="75" cy="69" r="1.8" fill="#c9467a"/>
  `;

  ART[2] = `
    <ellipse cx="48" cy="130" rx="30" ry="5" fill="#dcebc9"/>
    <path d="M48 78 C46 96 42 112 38 128" stroke="#2f7a4f" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g stroke="#237a4a" stroke-width="1.4">
      <path d="M48 76 C41 70 31 65 32 55 C33 46 43 46 48 55 C53 46 63 46 64 55 C65 65 55 70 48 76 Z" fill="#48a868"/>
      <path d="M48 76 C41 70 31 65 32 55 C33 46 43 46 48 55 C53 46 63 46 64 55 C65 65 55 70 48 76 Z" fill="#57b877" transform="rotate(90 48 76)"/>
      <path d="M48 76 C41 70 31 65 32 55 C33 46 43 46 48 55 C53 46 63 46 64 55 C65 65 55 70 48 76 Z" fill="#48a868" transform="rotate(180 48 76)"/>
      <path d="M48 76 C41 70 31 65 32 55 C33 46 43 46 48 55 C53 46 63 46 64 55 C65 65 55 70 48 76 Z" fill="#57b877" transform="rotate(270 48 76)"/>
    </g>
    <path d="M48 58 V73 M48 79 V94 M32 76 H46 M50 76 H64" stroke="#c7ecd0" stroke-width="1.2"/>
    ${star(20, 46, 5, 1.6, 4, "#f2c76b")}
    ${star(76, 62, 4, 1.3, 4, "#f2c76b")}
    ${star(28, 104, 3.5, 1.2, 4, "#f2c76b")}
    <path d="M14 126 l4 -9 l3 9 M74 128 l4 -9 l3 9" stroke="#4c9862" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  `;

  ART[3] = `
    <circle cx="72" cy="40" r="8" fill="#f6d58e"/>
    <path d="M14 46 q6 -4 12 0 M60 52 q5 -4 10 0" stroke="#d9c9a8" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M10 112 q8 -6 16 0 t16 0 t16 0 t16 0 t12 0 V138 H10 Z" fill="#4a86c7"/>
    <path d="M10 120 q8 -5 16 0 t16 0 t16 0 t16 0 t12 0" stroke="#d6e9fb" stroke-width="1.5" fill="none"/>
    <path d="M10 130 q8 -5 16 0 t16 0 t16 0 t16 0 t12 0" stroke="#9cc4ec" stroke-width="1.2" fill="none"/>
    <path d="M22 102 L74 102 L66 118 Q48 124 30 118 Z" fill="#7a4a24" stroke="#4c2c12" stroke-width="1.5"/>
    <path d="M22 102 H74" stroke="#d4a656" stroke-width="2"/>
    <path d="M48 102 V38" stroke="#5b3a1e" stroke-width="2.5"/>
    <path d="M50 44 Q68 62 62 92 L50 96 Z" fill="#fff7e4" stroke="#c99a45" stroke-width="1.2"/>
    <path d="M46 52 Q30 68 34 92 L46 96 Z" fill="#f3e2bd" stroke="#c99a45" stroke-width="1.2"/>
    <path d="M48 38 l10 4 l-10 4 Z" fill="#c9467a"/>
    <path d="M10 102 H86" stroke="#8fbbe6" stroke-width="1"/>
  `;

  ART[4] = `
    <ellipse cx="48" cy="128" rx="34" ry="5" fill="#e4d3ae"/>
    <rect x="64" y="46" width="8" height="18" fill="#9a6b4a"/>
    <path d="M68 42 q-5 -6 0 -10 q5 -4 0 -10" stroke="#cbb9a0" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M14 76 L48 44 L82 76 Z" fill="#a4503a" stroke="#6e2f20" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M22 76 L48 52 L74 76" fill="none" stroke="#c9775a" stroke-width="1.5"/>
    <rect x="22" y="76" width="52" height="44" fill="#fff3d8" stroke="#a9762a" stroke-width="1.5"/>
    <rect x="42" y="94" width="14" height="26" rx="2" fill="#7a4a24"/>
    <circle cx="52" cy="108" r="1.5" fill="#f6d58e"/>
    <rect x="27" y="86" width="12" height="12" rx="1.5" fill="#ffe38a" stroke="#a9762a" stroke-width="1.2"/>
    <path d="M33 86 v12 M27 92 h12" stroke="#a9762a" stroke-width="1"/>
    <rect x="57" y="86" width="12" height="12" rx="1.5" fill="#ffe38a" stroke="#a9762a" stroke-width="1.2"/>
    <path d="M63 86 v12 M57 92 h12" stroke="#a9762a" stroke-width="1"/>
    <circle cx="18" cy="114" r="7" fill="#5da86f"/>
    <circle cx="80" cy="116" r="8" fill="#4c9862"/>
    <path d="M14 120 h68" stroke="#8b6a3a" stroke-width="2" stroke-linecap="round"/>
    <path d="M24 66 q6 -3 12 0" stroke="#c9775a" stroke-width="1.5" fill="none"/>
  `;

  ART[5] = `
    <ellipse cx="48" cy="126" rx="32" ry="6" fill="#d9c79c"/>
    <path d="M44 126 q-8 4 -14 6 M52 126 q8 4 14 6 M48 126 v8" stroke="#7a5a3a" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M42 126 L44 92 L40 80 L46 86 L48 74 L50 86 L56 80 L52 92 L54 126 Z" fill="#7a4a24" stroke="#4c2c12" stroke-width="1.2"/>
    <path d="M44 118 q4 -3 8 0 M44 106 q4 -3 8 0" stroke="#5d3517" stroke-width="1.2" fill="none"/>
    <circle cx="48" cy="62" r="20" fill="#3f8f5f"/>
    <circle cx="32" cy="72" r="14" fill="#4fa26e"/>
    <circle cx="64" cy="72" r="14" fill="#368253"/>
    <circle cx="48" cy="46" r="13" fill="#57ad77"/>
    <circle cx="38" cy="56" r="7" fill="#6fc08a" opacity="0.7"/>
    <path d="M30 126 q18 -8 36 0" stroke="#8b6a3a" stroke-width="1.5" fill="none"/>
    ${star(74, 42, 4, 1.3, 4, "#f2c76b")}
  `;

  ART[6] = `
    <circle cx="72" cy="46" r="11" fill="#f6d58e"/>
    <path d="M72 30 v-5 M86 46 h5 M82 35 l4 -4 M62 35 l-4 -4" stroke="#e6b85a" stroke-width="2" stroke-linecap="round"/>
    ${cloud(34, 72, 1.15, "#6a6088", "#3f385e")}
    ${cloud(58, 100, 1.0, "#fff6e0", "#c9b48c")}
    <path d="M18 86 q8 -6 18 -2" stroke="#9a90b8" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M52 116 q10 -5 20 0" stroke="#d9c9a8" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M22 122 q8 -5 16 0 t16 0 t16 0" stroke="#c9b48c" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  `;

  ART[7] = `
    <path d="M12 126 l4 -10 l3 10 M22 126 l3 -8 l3 8 M70 126 l4 -10 l3 10 M78 126 l3 -8 l3 8" stroke="#4c9862" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M26 120 C50 116 66 108 52 96 C38 84 30 76 44 66 C58 56 72 58 66 72" fill="none" stroke="#3f8f5f" stroke-width="9" stroke-linecap="round"/>
    <path d="M26 120 C50 116 66 108 52 96 C38 84 30 76 44 66 C58 56 72 58 66 72" fill="none" stroke="#8ed3a0" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="2 6"/>
    <ellipse cx="65" cy="74" rx="8.5" ry="6" fill="#3f8f5f" stroke="#237a4a" stroke-width="1.2" transform="rotate(18 65 74)"/>
    <circle cx="69" cy="72" r="1.6" fill="#ffe38a"/>
    <circle cx="69" cy="72" r="0.7" fill="#2b1d42"/>
    <path d="M73 78 q4 3 7 1 M73 78 q4 -1 7 0" stroke="#c9467a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M26 120 q-8 2 -12 8" stroke="#3f8f5f" stroke-width="3" fill="none" stroke-linecap="round"/>
  `;

  ART[8] = `
    <ellipse cx="48" cy="128" rx="30" ry="5" fill="#d9c79c"/>
    <path d="M34 40 L62 40 L72 56 L68 128 L28 128 L24 56 Z" fill="#5b3a2a" stroke="#2f1a10" stroke-width="2"/>
    <path d="M36 46 L60 46 L66 58 L62 122 L34 122 L30 58 Z" fill="#7a4f38"/>
    <path d="M36 52 L60 52" stroke="#9a6b4c" stroke-width="1.2"/>
    <path d="M48 58 V96 M40 70 H56" stroke="#d4a656" stroke-width="3" stroke-linecap="round"/>
    <path d="M24 72 q-6 4 0 8 M72 72 q6 4 0 8 M24 96 q-5 4 0 8 M72 96 q5 4 0 8" stroke="#d4a656" stroke-width="2" fill="none"/>
    <path d="M48 34 v-4" stroke="#c9b48c" stroke-width="1.5" stroke-linecap="round"/>
  `;

  ART[9] = `
    <path d="M34 86 L48 132 L62 86 Z" fill="#f7e7c6" stroke="#c99a45" stroke-width="1.5"/>
    <path d="M41 98 L55 98 M43 108 L53 108" stroke="#e0b86a" stroke-width="1.2"/>
    <path d="M48 88 V56 M39 88 V64 M57 88 V64" stroke="#3f8f5f" stroke-width="1.6"/>
    <path d="M40 78 q-8 -6 -12 -2 q6 5 12 4 Z M56 78 q8 -6 12 -2 q-6 5 -12 4 Z" fill="#4fa26e"/>
    ${flower(48, 50, 11, "#f08fb4", "#f6d58e", "#c25f89")}
    ${flower(35, 62, 9, "#f6d58e", "#c9822b", "#c99a45")}
    ${flower(61, 62, 9, "#b79ae0", "#f6d58e", "#8a6cc0")}
    ${flower(43, 74, 8, "#f5b0c9", "#f6d58e", "#c25f89")}
    ${flower(55, 76, 8, "#ffe38a", "#c9822b", "#c99a45")}
    <path d="M40 92 q8 8 16 0 q-8 7 -16 0 Z" fill="#e56b9a"/>
  `;

  ART[10] = `
    <ellipse cx="48" cy="130" rx="32" ry="4" fill="#e6d3ab"/>
    <path d="M14 126 q4 -34 8 -50 M22 126 q5 -26 10 -40 M30 126 q4 -18 8 -28" stroke="#c9973b" stroke-width="2" fill="none"/>
    <ellipse cx="22" cy="72" rx="3" ry="6" fill="#e6b85a" transform="rotate(-14 22 72)"/>
    <ellipse cx="32" cy="82" rx="3" ry="6" fill="#e6b85a" transform="rotate(-10 32 82)"/>
    <ellipse cx="38" cy="94" rx="2.6" ry="5" fill="#e6b85a" transform="rotate(-8 38 94)"/>
    <path d="M34 130 L64 66" stroke="#7a4a24" stroke-width="4" stroke-linecap="round"/>
    <path d="M64 66 C44 52 30 46 14 48 C32 58 48 68 60 74 Z" fill="#cdd5e4" stroke="#5d6a85" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M60 74 q6 -4 9 -9" stroke="#7a4a24" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M16 50 C32 54 46 62 58 70" stroke="#fff" stroke-width="1" fill="none" opacity="0.7"/>
  `;

  ART[11] = `
    <path d="M20 130 C36 102 46 76 42 40" stroke="#8a5a2e" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M76 130 C60 102 50 76 54 40" stroke="#6b4320" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M20 130 q-4 -10 2 -16 q8 4 6 14 Z" fill="#a9762a" stroke="#6b4320" stroke-width="1.2"/>
    <path d="M76 130 q4 -10 -2 -16 q-8 4 -6 14 Z" fill="#a9762a" stroke="#6b4320" stroke-width="1.2"/>
    <path d="M42 40 l-4 -10 M46 40 l2 -10 M54 40 l4 -10 M50 40 l-1 -11" stroke="#c9973b" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M28 62 l6 2 M68 62 l-6 2" stroke="#f2c76b" stroke-width="2" stroke-linecap="round"/>
    <path d="M40 88 l-8 2 M60 88 l8 2" stroke="#f2c76b" stroke-width="2" stroke-linecap="round"/>
    <path d="M30 116 l-8 -4 M70 116 l8 -4" stroke="#d9bd8a" stroke-width="1.8" stroke-linecap="round"/>
  `;

  ART[12] = `
    <path d="M8 98 Q48 86 88 96" stroke="#7a4a24" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M30 92 l-7 -9 M62 90 l7 -9" stroke="#7a4a24" stroke-width="2" stroke-linecap="round"/>
    <path d="M20 100 l-3 8 M74 100 l3 8" stroke="#7a4a24" stroke-width="1.6" stroke-linecap="round"/>
    <g>
      <path d="M20 78 q6 -12 20 -8 l-8 12 Z" fill="#8a5a2e"/>
      <ellipse cx="34" cy="80" rx="13" ry="9.5" fill="#c9754a" stroke="#7a3f1e" stroke-width="1.3"/>
      <circle cx="42" cy="68" r="6.5" fill="#d98a5c" stroke="#7a3f1e" stroke-width="1.2"/>
      <path d="M48 68 l8 2 l-8 3 Z" fill="#f2c76b" stroke="#a9762a" stroke-width="0.8"/>
      <circle cx="44" cy="67" r="1.3" fill="#2b1d42"/>
      <path d="M28 78 q6 -4 12 -1" stroke="#8a4a24" stroke-width="1.4" fill="none"/>
      <path d="M32 89 l-2 5 M38 89 l2 5" stroke="#7a3f1e" stroke-width="1.5" stroke-linecap="round"/>
    </g>
    <g>
      <path d="M76 78 q-6 -12 -20 -8 l8 12 Z" fill="#5f7d9e"/>
      <ellipse cx="62" cy="80" rx="13" ry="9.5" fill="#7fa6cf" stroke="#3f5f85" stroke-width="1.3"/>
      <circle cx="54" cy="68" r="6.5" fill="#9cc0e4" stroke="#3f5f85" stroke-width="1.2"/>
      <path d="M48 68 l-8 2 l8 3 Z" fill="#f2c76b" stroke="#a9762a" stroke-width="0.8"/>
      <circle cx="52" cy="67" r="1.3" fill="#2b1d42"/>
      <path d="M68 78 q-6 -4 -12 -1" stroke="#3f5f85" stroke-width="1.4" fill="none"/>
      <path d="M64 89 l-2 5 M58 89 l2 5" stroke="#3f5f85" stroke-width="1.5" stroke-linecap="round"/>
    </g>
    ${star(48, 52, 5.5, 1.8, 4, "#e56b9a")}
    <path d="M34 44 q4 -4 8 0 M54 44 q4 -4 8 0" stroke="#c9b48c" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  `;

  ART[13] = `
    <ellipse cx="48" cy="128" rx="26" ry="4" fill="#e4d3ae"/>
    <path d="M42 108 v14 M54 108 v14" stroke="#f0c8a0" stroke-width="6" stroke-linecap="round"/>
    <path d="M36 108 q0 -26 12 -26 q12 0 12 26 Z" fill="#6fa8dc" stroke="#3f6fa8" stroke-width="1.3"/>
    <path d="M38 90 L26 80 M58 90 L72 78" stroke="#f0c8a0" stroke-width="5" stroke-linecap="round"/>
    <circle cx="48" cy="66" r="15" fill="#f8d9b8" stroke="#a9762a" stroke-width="1.2"/>
    <path d="M33 64 q2 -18 15 -18 q13 0 15 18 q-6 -8 -15 -8 q-9 0 -15 8 Z" fill="#5b3a2a"/>
    <circle cx="43" cy="67" r="1.6" fill="#3a2560"/><circle cx="53" cy="67" r="1.6" fill="#3a2560"/>
    <path d="M44 74 q4 4 8 0" stroke="#c9467a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <circle cx="38" cy="72" r="2.2" fill="#f4a6bf" opacity="0.8"/><circle cx="58" cy="72" r="2.2" fill="#f4a6bf" opacity="0.8"/>
    ${star(76, 74, 8, 3.6, 5, "#f2c76b")}
    <circle cx="76" cy="74" r="2" fill="#fff6e0"/>
    <path d="M12 128 h72" stroke="#b99356" stroke-width="1.5" stroke-linecap="round"/>
  `;

  ART[14] = `
    <ellipse cx="48" cy="128" rx="30" ry="5" fill="#e4d3ae"/>
    <path d="M32 118 C10 112 8 92 24 80 C32 92 36 104 38 114 Z" fill="#e07b39" stroke="#a4501a" stroke-width="1.3"/>
    <path d="M24 80 C16 88 14 98 18 106 C24 94 28 88 24 80 Z" fill="#fff4e4"/>
    <path d="M34 124 q0 -36 14 -36 q14 0 14 36 Z" fill="#e07b39" stroke="#a4501a" stroke-width="1.3"/>
    <path d="M43 124 q4 -16 5 -16 q1 0 5 16 Z" fill="#fff4e4"/>
    <path d="M34 80 L36 56 L48 66 L60 56 L62 80 Q48 94 34 80 Z" fill="#e07b39" stroke="#a4501a" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M38 62 l2 -10 l8 7 Z M58 62 l-2 -10 l-8 7 Z" fill="#e07b39" stroke="#a4501a" stroke-width="1.1"/>
    <path d="M48 90 L41 80 H55 Z" fill="#fff4e4"/>
    <ellipse cx="48" cy="81" rx="2.4" ry="1.9" fill="#2b1d42"/>
    <circle cx="42" cy="74" r="1.6" fill="#2b1d42"/><circle cx="54" cy="74" r="1.6" fill="#2b1d42"/>
    <path d="M36 92 q0 12 6 16 M60 92 q0 12 -6 16" stroke="#a4501a" stroke-width="3" fill="none" stroke-linecap="round"/>
  `;

  ART[15] = `
    <ellipse cx="48" cy="130" rx="32" ry="5" fill="#d9c79c"/>
    <ellipse cx="36" cy="124" rx="8" ry="6" fill="#6b3f22"/>
    <ellipse cx="60" cy="124" rx="8" ry="6" fill="#6b3f22"/>
    <path d="M30 94 q-8 10 -2 18 M66 94 q8 10 2 18" stroke="#6b3f22" stroke-width="8" stroke-linecap="round" fill="none"/>
    <ellipse cx="48" cy="104" rx="20" ry="22" fill="#7a4a2a" stroke="#4c2c12" stroke-width="1.3"/>
    <circle cx="30" cy="52" r="6" fill="#7a4a2a" stroke="#4c2c12" stroke-width="1.2"/>
    <circle cx="66" cy="52" r="6" fill="#7a4a2a" stroke="#4c2c12" stroke-width="1.2"/>
    <circle cx="30" cy="52" r="3" fill="#c99778"/><circle cx="66" cy="52" r="3" fill="#c99778"/>
    <circle cx="48" cy="66" r="18" fill="#7a4a2a" stroke="#4c2c12" stroke-width="1.3"/>
    <ellipse cx="48" cy="73" rx="8" ry="6" fill="#c99778"/>
    <ellipse cx="48" cy="70" rx="2.6" ry="2" fill="#2b1d42"/>
    <path d="M48 72 v3 M44 76 q4 3 8 0" stroke="#2b1d42" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <circle cx="40" cy="62" r="1.8" fill="#2b1d42"/><circle cx="56" cy="62" r="1.8" fill="#2b1d42"/>
    <path d="M40 112 q8 5 16 0" stroke="#5d3517" stroke-width="1.5" fill="none"/>
  `;

  ART[16] = `
    <rect x="9" y="26" width="78" height="112" rx="8" fill="#1f1a44"/>
    ${star(48, 64, 16, 6.6, 5, "#f6d58e")}
    ${star(48, 64, 10, 4.2, 5, "#fff3c9")}
    <circle cx="20" cy="42" r="1.6" fill="#fff3c9"/>
    <circle cx="76" cy="38" r="2" fill="#ffe38a"/>
    <circle cx="66" cy="52" r="1.3" fill="#fff3c9"/>
    <circle cx="28" cy="56" r="1.3" fill="#fff3c9"/>
    <circle cx="78" cy="78" r="1.4" fill="#fff3c9"/>
    <circle cx="18" cy="86" r="1.8" fill="#ffe38a"/>
    <circle cx="30" cy="102" r="1.2" fill="#fff3c9"/>
    <circle cx="68" cy="96" r="1.5" fill="#fff3c9"/>
    ${star(24, 70, 4, 1.4, 4, "#ffe38a", 20)}
    ${star(72, 110, 4.5, 1.5, 4, "#ffe38a", 10)}
    <path d="M9 124 q14 -12 26 -2 t24 0 t28 -4 v20 a8 8 0 0 1 -8 8 h-62 a8 8 0 0 1 -8 -8 Z" fill="#2b2461"/>
  `;

  ART[17] = `
    <circle cx="22" cy="44" r="8" fill="#f6d58e"/>
    ${cloud(68, 40, 0.95, "#fff6e0", "#c9b48c")}
    <path d="M48 78 C42 62 28 50 14 48 C28 60 36 72 42 80 Z" fill="#fffaf0" stroke="#b98a45" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M48 78 C54 60 68 46 84 44 C70 58 62 70 56 82 Z" fill="#fffaf0" stroke="#b98a45" stroke-width="1.2" stroke-linejoin="round"/>
    <path d="M16 50 C26 56 34 66 40 78 Z" fill="#2b1d42" opacity="0.85"/>
    <path d="M82 46 C72 54 64 64 58 78 Z" fill="#2b1d42" opacity="0.85"/>
    <ellipse cx="48" cy="82" rx="14" ry="8" fill="#fffaf0" stroke="#b98a45" stroke-width="1.3" transform="rotate(-8 48 82)"/>
    <path d="M60 80 q10 -8 16 -14" stroke="#fffaf0" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="78" cy="64" r="4.5" fill="#fffaf0" stroke="#b98a45" stroke-width="1.2"/>
    <path d="M82 63 l11 3 l-11 3 Z" fill="#d9466f"/>
    <path d="M36 86 L22 108 M32 88 L14 104" stroke="#d9466f" stroke-width="2" stroke-linecap="round"/>
    <path d="M34 124 q14 -8 28 0 q-14 6 -28 0 Z" fill="#a9762a" stroke="#6b4320" stroke-width="1.2"/>
    <path d="M40 122 l6 -6 l6 6 M50 122 l6 -5" stroke="#7a4a24" stroke-width="1.2" fill="none" stroke-linecap="round"/>
  `;

  ART[18] = `
    <ellipse cx="48" cy="128" rx="28" ry="4" fill="#e4d3ae"/>
    <path d="M30 126 q0 -30 18 -30 q18 0 18 30 Z" fill="#b98a55" stroke="#8a5a2e" stroke-width="1.3"/>
    <path d="M42 126 q2 -18 6 -18 q4 0 6 18 Z" fill="#f3dfc0"/>
    <path d="M38 126 v-18 M58 126 v-18" stroke="#b98a55" stroke-width="6" stroke-linecap="round"/>
    <path d="M38 122 h-6 M58 122 h6" stroke="#8a5a2e" stroke-width="3" stroke-linecap="round"/>
    <path d="M33 68 q-9 10 -5 22 q7 -4 9 -14 Z" fill="#8a5a2e"/>
    <path d="M63 68 q9 10 5 22 q-7 -4 -9 -14 Z" fill="#8a5a2e"/>
    <circle cx="48" cy="74" r="16" fill="#b98a55" stroke="#8a5a2e" stroke-width="1.3"/>
    <ellipse cx="48" cy="82" rx="8" ry="7" fill="#f3dfc0"/>
    <ellipse cx="48" cy="78" rx="2.6" ry="2" fill="#2b1d42"/>
    <path d="M48 80 v3 M44 84 q4 4 8 0" stroke="#2b1d42" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M45 88 q3 5 6 0 q0 5 -3 7 q-3 -2 -3 -7 Z" fill="#e56b9a"/>
    <circle cx="41" cy="72" r="1.8" fill="#2b1d42"/><circle cx="55" cy="72" r="1.8" fill="#2b1d42"/>
    <path d="M36 92 q12 6 24 0" stroke="#c9467a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="48" cy="97" r="2.5" fill="#f2c76b"/>
  `;

  ART[19] = `
    ${cloud(20, 110, 0.75, "#e6ddc8", "#c9b48c")}
    ${cloud(74, 116, 0.7, "#e6ddc8", "#c9b48c")}
    <path d="M48 44 V28" stroke="#5b3a1e" stroke-width="2"/>
    <path d="M48 28 l12 4 l-12 4 Z" fill="#c9467a"/>
    <path d="M34 52 L34 126 H62 V52 Z" fill="#9a93ad" stroke="#5d5675" stroke-width="1.5"/>
    <path d="M32 52 v-8 h6 v5 h6 v-5 h8 v5 h6 v-5 h6 v8 Z" fill="#7f7896" stroke="#5d5675" stroke-width="1.2"/>
    <rect x="44" y="62" width="8" height="12" rx="4" fill="#ffe38a" stroke="#5d5675" stroke-width="1"/>
    <rect x="44" y="86" width="8" height="12" rx="4" fill="#ffe38a" stroke="#5d5675" stroke-width="1"/>
    <path d="M42 126 v-14 a6 6 0 0 1 12 0 v14 Z" fill="#5b3a2a"/>
    <path d="M34 76 h28 M34 100 h28" stroke="#b8b2c8" stroke-width="1" opacity="0.7"/>
    <path d="M34 44 h28" stroke="#d4a656" stroke-width="2"/>
    <path d="M14 128 h68" stroke="#8b6a3a" stroke-width="2" stroke-linecap="round"/>
  `;

  ART[20] = `
    <circle cx="74" cy="44" r="8" fill="#f6d58e"/>
    <path d="M74 30 v-5 M86 44 h4 M82 35 l3 -3" stroke="#e6b85a" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M12 106 V82 l5 -6 l5 6 v24 Z M22 106 V82 l5 -6 l5 6 v24 Z M32 106 V82 l5 -6 l5 6 v24 Z M62 106 V82 l5 -6 l5 6 v24 Z M72 106 V82 l5 -6 l5 6 v24 Z" fill="#f3e2bd" stroke="#b99356" stroke-width="1.2"/>
    <path d="M10 94 H86 M10 102 H86" stroke="#d9c79c" stroke-width="2.5"/>
    <ellipse cx="48" cy="98" rx="11" ry="4" fill="#8fc0ea" stroke="#5a8fc0" stroke-width="1.2"/>
    <path d="M48 96 q-9 -16 -2 -24 M48 96 q9 -16 2 -24 M48 96 v-18" stroke="#bfe0fa" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M46 102 h4 v8 h-4 Z" fill="#b99356"/>
    <path d="M24 96 v-14 M38 96 v-12 M58 96 v-12 M70 96 v-14" stroke="#3f8f5f" stroke-width="1.8"/>
    ${flower(24, 80, 6, "#f08fb4", "#f6d58e", "#c25f89")}
    ${flower(38, 82, 5.5, "#ffe38a", "#c9822b", "#c99a45")}
    ${flower(58, 82, 5.5, "#b79ae0", "#f6d58e", "#8a6cc0")}
    ${flower(70, 80, 6, "#f5b0c9", "#f6d58e", "#c25f89")}
    <path d="M14 126 h68" stroke="#8b6a3a" stroke-width="2" stroke-linecap="round"/>
  `;

  ART[21] = `
    <path d="M8 126 L38 52 L52 78 L62 62 L88 126 Z" fill="#6f7f9e" stroke="#3d4966" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M38 52 L30 68 L36 66 L40 72 L46 64 Z" fill="#fff"/>
    <path d="M62 62 L57 72 L62 70 L66 76 L70 68 Z" fill="#fff"/>
    <path d="M38 52 L48 126 M62 62 L76 126" stroke="#52607f" stroke-width="1.2" opacity="0.5"/>
    <path d="M12 92 q8 -5 16 0 M60 100 q8 -5 16 0 M20 108 q6 -4 12 0" stroke="#dbe4f4" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M8 126 H88" stroke="#3d4966" stroke-width="1.5"/>
  `;

  ART[22] = `
    <path d="M7 60 H89" stroke="#b99356" stroke-width="1.5"/>
    ${cloud(20, 44, 0.42, "#fff6e0", "#c9b48c")}
    ${cloud(74, 42, 0.38, "#fff6e0", "#c9b48c")}
    <path d="M26 60 H70 L52 120 Z" fill="#a7cf96" stroke="#6b9a5f" stroke-width="1"/>
    <path d="M10 60 L26 60 L56 141 L26 141 Z" fill="#efe0bb" stroke="#b99356" stroke-width="1.2"/>
    <path d="M70 60 L86 60 L70 141 L40 141 Z" fill="#efe0bb" stroke="#b99356" stroke-width="1.2"/>
    <path d="M18 66 L38 134 M78 66 L58 134" stroke="#d9c79c" stroke-width="1.4" stroke-dasharray="3 4"/>
    <path d="M48 124 V72" stroke="#7a4a24" stroke-width="3" stroke-linecap="round"/>
    <path d="M48 76 L30 70 V82 L48 88 Z" fill="#d4a656" stroke="#8b5a14" stroke-width="1"/>
    <path d="M48 94 L66 88 V100 L48 106 Z" fill="#e56b9a" stroke="#a8325c" stroke-width="1"/>
    <circle cx="48" cy="72" r="3" fill="#f2c76b" stroke="#8b5a14" stroke-width="0.8"/>
    <path d="M18 124 l4 -9 l3 9 M76 122 l4 -9 l3 9 M36 56 l4 -9 l3 9 M66 56 l4 -9 l3 9" stroke="#6b9a5f" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  `;

  ART[23] = `
    <path d="M10 128 q10 -6 20 0 M40 130 q10 -6 20 0 M72 128 q8 -5 14 0" stroke="#d9c79c" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${mouse(30, 100, 1.15, false)}
    ${mouse(60, 116, 1.0, true)}
    ${mouse(48, 80, 0.85, false)}
    <path d="M14 116 l8 -2 M74 98 l8 2 M12 46 q8 -4 16 0" stroke="#c9b48c" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <path d="M64 62 q8 4 14 0" stroke="#e6b85a" stroke-width="1.8" fill="none" stroke-linecap="round"/>
  `;

  ART[24] = `
    <g opacity="0.35">
      <circle cx="48" cy="80" r="34" fill="#f6a6c4"/>
      <circle cx="48" cy="80" r="26" fill="#ffd0de"/>
    </g>
    <path d="M48 118 C20 98 13 72 28 60 C38 51 46 58 48 66 C50 58 58 51 68 60 C83 72 76 98 48 118 Z" fill="#d9466f" stroke="#9c2547" stroke-width="1.6"/>
    <path d="M32 68 q4 -6 10 -4" stroke="#ffd0de" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    ${star(22, 44, 5, 1.6, 4, "#f2c76b")}
    ${star(76, 46, 4, 1.3, 4, "#f2c76b")}
    ${star(70, 112, 3.5, 1.2, 4, "#f2c76b")}
    <path d="M20 106 l-6 2 M78 100 l6 2 M14 72 l-6 -2" stroke="#f2c76b" stroke-width="2" stroke-linecap="round"/>
  `;

  ART[25] = `
    <circle cx="48" cy="98" r="23" fill="none" stroke="#d4a656" stroke-width="6.5"/>
    <circle cx="48" cy="98" r="23" fill="none" stroke="#f9e3ba" stroke-width="2"/>
    <path d="M40 80 q8 -6 16 0" stroke="#d4a656" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M40 44 L56 44 L62 54 L48 70 L34 54 Z" fill="#bfe0fa" stroke="#5d85b5" stroke-width="1.3"/>
    <path d="M34 54 H62 M48 44 L42 54 L48 70 L54 54 Z" stroke="#5d85b5" stroke-width="0.9" fill="none"/>
    <path d="M42 48 h10" stroke="#fff" stroke-width="1.4" opacity="0.8"/>
    ${star(22, 46, 5, 1.6, 4, "#f2c76b")}
    ${star(76, 68, 4, 1.3, 4, "#f2c76b")}
    ${star(76, 118, 3.5, 1.2, 4, "#f2c76b")}
    ${star(20, 100, 3.5, 1.2, 4, "#f2c76b")}
  `;

  ART[26] = `
    <rect x="22" y="42" width="54" height="80" rx="4" fill="#3f4f8a" stroke="#26325c" stroke-width="1.5"/>
    <rect x="18" y="46" width="11" height="76" rx="3" fill="#26325c"/>
    <path d="M76 44 h4 a2 2 0 0 1 2 2 v72 a2 2 0 0 1 -2 2 h-4 Z" fill="#fff6e2" stroke="#c9b48c" stroke-width="1"/>
    <path d="M78 48 v70" stroke="#d9c9a8" stroke-width="1"/>
    <rect x="36" y="56" width="26" height="42" rx="3" fill="none" stroke="#f2c76b" stroke-width="1.5"/>
    <circle cx="49" cy="77" r="8" fill="none" stroke="#f2c76b" stroke-width="1.5"/>
    <path d="M49 70 v14 M42 77 h14" stroke="#f2c76b" stroke-width="1"/>
    <rect x="64" y="74" width="14" height="8" rx="2" fill="#d4a656" stroke="#8b5a14" stroke-width="1"/>
    <path d="M26 48 v68" stroke="#5d6fa8" stroke-width="1.5"/>
    <path d="M32 50 l4 0" stroke="#f2c76b" stroke-width="2"/>
  `;

  ART[27] = `
    <rect x="20" y="34" width="56" height="50" rx="3" fill="#fffaf0" stroke="#c9b48c" stroke-width="1.2"/>
    <path d="M28 46 h40 M28 54 h40 M28 62 h26" stroke="#c9b48c" stroke-width="1.5" stroke-linecap="round"/>
    <rect x="16" y="66" width="64" height="44" rx="4" fill="#f7e7c6" stroke="#a9762a" stroke-width="1.5"/>
    <path d="M16 68 L48 92 L80 68" fill="none" stroke="#a9762a" stroke-width="1.5"/>
    <path d="M16 108 L38 88 M80 108 L58 88" stroke="#c9a35e" stroke-width="1.2"/>
    <circle cx="48" cy="92" r="8.5" fill="#c9467a" stroke="#8f2e52" stroke-width="1.2"/>
    ${star(48, 92, 4.2, 1.7, 5, "#ffe3ee")}
    <path d="M22 120 l6 -4 M74 120 l-6 -4" stroke="#c9b48c" stroke-width="1.5" stroke-linecap="round"/>
  `;

  ART[28] = `
    <ellipse cx="48" cy="130" rx="30" ry="4" fill="#e4d3ae"/>
    <path d="M20 128 q2 -30 28 -34 q26 4 28 34 Z" fill="#3f4f8a" stroke="#26325c" stroke-width="1.5"/>
    <path d="M40 96 L48 112 L56 96 Z" fill="#fffaf0"/>
    <path d="M48 98 l4 8 l-4 12 l-4 -12 Z" fill="#c9467a"/>
    <rect x="42" y="84" width="12" height="14" fill="#f0c8a0"/>
    <circle cx="48" cy="68" r="17" fill="#f6d9b8" stroke="#a9762a" stroke-width="1.2"/>
    <path d="M31 66 q-2 -20 17 -20 q19 0 17 20 q-4 -10 -17 -10 q-13 0 -17 10 Z" fill="#4a3428"/>
    <circle cx="42" cy="68" r="1.8" fill="#2b1d42"/><circle cx="54" cy="68" r="1.8" fill="#2b1d42"/>
    <path d="M42 78 q6 4 12 0" stroke="#8b5a14" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M37 73 q4 -2 8 0 M51 73 q4 -2 8 0" stroke="#4a3428" stroke-width="1.3" fill="none"/>
    <path d="M34 100 l14 8 M62 100 l-14 8" stroke="#26325c" stroke-width="1.2"/>
  `;

  ART[29] = `
    <ellipse cx="48" cy="130" rx="30" ry="4" fill="#e4d3ae"/>
    <path d="M30 64 a19 20 0 0 1 36 0 v34 q-6 5 -11 1 V72 h-14 v27 q-5 4 -11 -1 Z" fill="#5b3a2a"/>
    <path d="M20 128 q4 -28 28 -32 q24 4 28 32 Z" fill="#a8325c" stroke="#6e1f3c" stroke-width="1.5"/>
    <rect x="43" y="84" width="10" height="12" fill="#f0c8a0"/>
    <path d="M40 98 q8 8 16 0" stroke="#f2c76b" stroke-width="1.8" fill="none"/>
    <circle cx="48" cy="103" r="2" fill="#f2c76b"/>
    <circle cx="48" cy="68" r="16" fill="#f8d9b8" stroke="#a9762a" stroke-width="1.2"/>
    <path d="M32 66 q2 -19 16 -19 q14 0 16 19 q-6 -10 -16 -10 q-10 0 -16 10 Z" fill="#5b3a2a"/>
    <circle cx="42" cy="69" r="1.7" fill="#2b1d42"/><circle cx="54" cy="69" r="1.7" fill="#2b1d42"/>
    <path d="M43 78 q5 4 10 0" stroke="#c9467a" stroke-width="1.7" fill="none" stroke-linecap="round"/>
    <circle cx="38" cy="74" r="2.2" fill="#f4a6bf" opacity="0.8"/><circle cx="58" cy="74" r="2.2" fill="#f4a6bf" opacity="0.8"/>
  `;

  ART[30] = `
    <path d="M14 122 H82" stroke="#b99356" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M48 92 V56 M40 92 q-4 -20 -10 -26 M56 92 q4 -20 10 -26" stroke="#3f8f5f" stroke-width="2" fill="none"/>
    <path d="M42 80 q-10 -4 -12 -2 q4 6 12 6 Z M54 82 q10 -4 12 -2 q-4 6 -12 6 Z" fill="#4fa26e"/>
    <path d="M36 90 q-4 22 6 28 h12 q10 -6 6 -28 Z" fill="#cfe3f5" stroke="#6f93b8" stroke-width="1.5"/>
    <path d="M34 90 h28" stroke="#6f93b8" stroke-width="2.2"/>
    ${lily(48, 48, 9.5)}
    ${lily(29, 60, 8.5)}
    ${lily(67, 60, 8.5)}
    <path d="M24 116 q6 -4 12 0 M60 116 q6 -4 12 0" stroke="#c9b48c" stroke-width="1.4" fill="none"/>
  `;

  ART[31] = `
    ${(() => {
      let r = "";
      for (let i = 0; i < 16; i++) {
        const a = i * Math.PI / 8;
        const r1 = 23, r2 = i % 2 === 0 ? 38 : 31;
        r += `<line x1="${(48 + Math.cos(a) * r1).toFixed(1)}" y1="${(82 + Math.sin(a) * r1).toFixed(1)}" x2="${(48 + Math.cos(a) * r2).toFixed(1)}" y2="${(82 + Math.sin(a) * r2).toFixed(1)}" stroke="${i % 2 === 0 ? "#f2c76b" : "#e6a53a"}" stroke-width="${i % 2 === 0 ? 3.4 : 2}" stroke-linecap="round"/>`;
      }
      return r;
    })()}
    <circle cx="48" cy="82" r="21" fill="#f6c445" stroke="#d48d1e" stroke-width="2"/>
    <circle cx="48" cy="82" r="14" fill="#ffe38a" opacity="0.85"/>
    <path d="M40 78 q3 -4 6 0 M50 78 q3 -4 6 0" stroke="#8b5a14" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M41 88 q7 6 14 0" stroke="#8b5a14" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <circle cx="38" cy="85" r="2.2" fill="#f08fb4" opacity="0.75"/><circle cx="58" cy="85" r="2.2" fill="#f08fb4" opacity="0.75"/>
    ${cloud(20, 122, 0.7, "#fff6e0", "#c9b48c")}
    ${cloud(76, 124, 0.6, "#fff6e0", "#c9b48c")}
  `;

  ART[32] = `
    <rect x="9" y="26" width="78" height="112" rx="8" fill="#1e1a44"/>
    <circle cx="44" cy="70" r="23" fill="#f6e3a8"/>
    <circle cx="56" cy="65" r="21" fill="#1e1a44"/>
    <circle cx="24" cy="42" r="1.5" fill="#fff3c9"/>
    <circle cx="72" cy="40" r="1.8" fill="#ffe38a"/>
    <circle cx="76" cy="62" r="1.2" fill="#fff3c9"/>
    <circle cx="28" cy="70" r="1.2" fill="#fff3c9"/>
    ${star(70, 90, 4, 1.4, 4, "#ffe38a")}
    <path d="M9 116 q10 -5 20 0 t20 0 t20 0 t20 0 v14 a8 8 0 0 1 -8 8 h-64 a8 8 0 0 1 -8 -8 Z" fill="#2c3a78"/>
    <path d="M38 122 q9 -4 18 0 M42 129 q7 -3 14 0 M40 135 q8 -3 16 0" stroke="#f6e3a8" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="0.85"/>
  `;

  ART[33] = `
    <circle cx="32" cy="54" r="14" fill="none" stroke="#d4a656" stroke-width="6.5"/>
    <circle cx="32" cy="54" r="14" fill="none" stroke="#f9e3ba" stroke-width="2"/>
    <circle cx="32" cy="54" r="5" fill="none" stroke="#b9873a" stroke-width="2"/>
    <path d="M43 66 L74 116" stroke="#d4a656" stroke-width="7" stroke-linecap="round"/>
    <path d="M43 66 L74 116" stroke="#f9e3ba" stroke-width="2" stroke-linecap="round"/>
    <path d="M62 102 l11 -6 l4 6 l-6 3 l3 6 l-8 4 Z" fill="#d4a656" stroke="#a9762a" stroke-width="1"/>
    <path d="M71 115 l8 -4 l2 6 l-6 3 Z" fill="#d4a656" stroke="#a9762a" stroke-width="1"/>
    ${star(22, 92, 5, 1.7, 4, "#f2c76b")}
    ${star(76, 58, 4.5, 1.5, 4, "#f2c76b")}
    ${star(50, 42, 3.5, 1.2, 4, "#f2c76b")}
  `;

  ART[34] = `
    <path d="M10 112 q8 -5 16 0 t16 0 t16 0 t16 0 t12 0 V138 H10 Z" fill="#cfe6fb"/>
    <path d="M10 112 q8 -5 16 0 t16 0 t16 0 t16 0 t12 0" stroke="#6fa8dc" stroke-width="1.5" fill="none"/>
    <g transform="translate(54 82) scale(1.15)">
      <path d="M-18 0 C-10 -11 10 -12 20 0 C10 12 -10 11 -18 0 Z" fill="#5aa3e8" stroke="#2c6aa8" stroke-width="1.2"/>
      <path d="M-16 0 L-30 -9 L-25 0 L-30 9 Z" fill="#5aa3e8" stroke="#2c6aa8" stroke-width="1.2"/>
      <path d="M-4 -9 q5 -8 9 -2" fill="none" stroke="#2c6aa8" stroke-width="1.2"/>
      <path d="M0 10 q-4 6 -10 4" fill="none" stroke="#2c6aa8" stroke-width="1.2"/>
      <circle cx="12" cy="-2" r="1.8" fill="#1b1530"/>
      <path d="M-2 -5 q4 5 0 10 M-8 -6 q4 6 0 12" fill="none" stroke="#bfe0fa" stroke-width="1" opacity="0.8"/>
    </g>
    <g transform="translate(38 58) scale(0.8)">
      <path d="M-18 0 C-10 -11 10 -12 20 0 C10 12 -10 11 -18 0 Z" fill="#9fc3e0" stroke="#5d85b5" stroke-width="1.2"/>
      <path d="M-16 0 L-30 -9 L-25 0 L-30 9 Z" fill="#9fc3e0" stroke="#5d85b5" stroke-width="1.2"/>
      <circle cx="12" cy="-2" r="1.8" fill="#1b1530"/>
      <path d="M-2 -5 q4 5 0 10" fill="none" stroke="#fff" stroke-width="1" opacity="0.8"/>
    </g>
    <circle cx="72" cy="50" r="3" fill="none" stroke="#6fa8dc" stroke-width="1.2"/>
    <circle cx="78" cy="40" r="2" fill="none" stroke="#6fa8dc" stroke-width="1.2"/>
    <circle cx="22" cy="92" r="2.4" fill="none" stroke="#6fa8dc" stroke-width="1.2"/>
    <path d="M10 126 q8 -4 16 0 t16 0 t16 0 t16 0 t12 0" stroke="#8fbbe6" stroke-width="1.2" fill="none"/>
  `;

  ART[35] = `
    <circle cx="48" cy="36" r="7" fill="none" stroke="#4a5570" stroke-width="4"/>
    <path d="M32 50 H64" stroke="#4a5570" stroke-width="5" stroke-linecap="round"/>
    <path d="M20 96 Q22 122 48 122 Q74 122 76 96" fill="none" stroke="#4a5570" stroke-width="6" stroke-linecap="round"/>
    <path d="M20 96 l-7 8 l12 2 Z M76 96 l7 8 l-12 2 Z" fill="#4a5570"/>
    <path d="M48 42 V122" stroke="#4a5570" stroke-width="6" stroke-linecap="round"/>
    <path d="M48 45 V120" stroke="#8d99b8" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M32 50 H64" stroke="#8d99b8" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M48 29 q-12 -6 -6 -13 q6 -5 6 4" fill="none" stroke="#c9a35e" stroke-width="2" stroke-linecap="round"/>
    <path d="M10 128 q10 -5 20 0 t20 0 t20 0 t16 0" stroke="#6a7fa8" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  `;

  ART[36] = `
    <ellipse cx="48" cy="128" rx="28" ry="5" fill="#d9c79c"/>
    <path d="M48 30 v-6 M30 38 l-5 -6 M66 38 l5 -6 M20 52 l-6 -3 M76 52 l6 -3" stroke="#f2c76b" stroke-width="2" stroke-linecap="round"/>
    <path d="M14 128 Q48 116 82 128" stroke="#8b6a3a" stroke-width="2" fill="none"/>
    <path d="M42 44 H54 V70 H76 V82 H54 V128 H42 V82 H20 V70 H42 Z" fill="#7a4a24" stroke="#4c2c12" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M48 48 V124 M24 76 H72" stroke="#5d3517" stroke-width="1" opacity="0.65"/>
    <path d="M44 74 h8 v6 h-8 Z" fill="#f2c76b" opacity="0.75"/>
    <circle cx="48" cy="76" r="2.6" fill="#8f2e52"/>
    <path d="M34 96 q6 -8 12 -8 M62 96 q-6 -8 -12 -8" stroke="#c9973b" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  `;

  const SUIT_COLOR = { "♥": "#c9467a", "♦": "#c9467a", "♣": "#3a2560", "♠": "#3a2560" };

  function frame(card, art) {
    const playing = card.playing || "";
    const suit = playing.slice(-1);
    const rank = playing.slice(0, -1);
    const sc = SUIT_COLOR[suit] || "#3a2560";
    const num = card.num;
    return `<svg viewBox="0 0 96 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" style="display:block;width:100%;height:auto;">
      <rect x="1" y="1" width="94" height="148" rx="11" fill="#fffaf0" stroke="#c99a45" stroke-width="2"/>
      <rect x="4.5" y="4.5" width="87" height="141" rx="8" fill="#fdf4e0" stroke="#e6c583" stroke-width="0.9"/>
      <rect x="8" y="8" width="80" height="134" rx="6" fill="none" stroke="#ecd3a0" stroke-width="0.6" stroke-dasharray="1.5 2.2"/>
      <text x="13" y="20" font-family="Pretendard, sans-serif" font-size="11" font-weight="800" fill="#8b5a14">${num}</text>
      <text x="83" y="20" text-anchor="end" font-family="Pretendard, sans-serif" font-size="10" font-weight="800" fill="${sc}">${rank}${suit}</text>
      <g>${art || ""}</g>
    </svg>`;
  }

  window.LENORMAND_ART = {
    svg: function (card) {
      if (!card) return "";
      return frame(card, ART[card.id] || "");
    }
  };
})();
