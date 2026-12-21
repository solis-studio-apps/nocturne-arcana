/* 🌙 오라클 40장 카드 앞면 일러스트 (40종 개별 SVG + 주제별 테마 프레임) */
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
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5 - Math.PI / 2;
      s += `<circle cx="${(cx + Math.cos(a) * r * 0.55).toFixed(1)}" cy="${(cy + Math.sin(a) * r * 0.55).toFixed(1)}" r="${(r * 0.5).toFixed(1)}" fill="${petal}"${stroke ? ` stroke="${stroke}" stroke-width="0.8"` : ""}/>`;
    }
    s += `<circle cx="${cx}" cy="${cy}" r="${(r * 0.34).toFixed(1)}" fill="${center}"/>`;
    return s;
  }
  const T = {
    "달과 밤": { bg1: "#141538", bg2: "#232457", line: "#e8c97e", emblem: "☾" },
    "계절과 자연": { bg1: "#0f2b24", bg2: "#1b4639", line: "#a9d9b8", emblem: "❧" },
    "내면의 목소리": { bg1: "#2e1e3c", bg2: "#4a2f58", line: "#f0c0d8", emblem: "♡" },
    "길과 행동": { bg1: "#3d2a12", bg2: "#5e3f1a", line: "#f6d58e", emblem: "✦" }
  };

  const ART = {};

  /* ===== 1~10 달과 밤 ===== */
  ART[1] = `
    <circle cx="44" cy="78" r="23" fill="#f6e3a8"/>
    <circle cx="55" cy="72" r="21" fill="#232457"/>
    ${star(66, 56, 6, 2.2, 4, "#fff3c9")}
    <circle cx="28" cy="46" r="1.5" fill="#fff3c9"/>
    <circle cx="72" cy="86" r="1.4" fill="#fff3c9"/>
    <circle cx="24" cy="70" r="1.2" fill="#fff3c9"/>
    <circle cx="62" cy="104" r="1.3" fill="#fff3c9"/>
    <path d="M7 128 q18 -14 34 -2 t46 -6 V141 H7 Z" fill="#181a44"/>
    <path d="M22 134 h52" stroke="#e8c97e" stroke-width="1" opacity="0.4" stroke-linecap="round"/>
  `;
  ART[2] = `
    <circle cx="48" cy="80" r="24" fill="#f6e3a8"/>
    <rect x="10" y="50" width="38" height="62" fill="#232457"/>
    <path d="M62 70 l8 -4 M64 82 l9 0 M62 94 l8 4 M56 58 l6 -7" stroke="#fff3c9" stroke-width="2" stroke-linecap="round"/>
    ${cloud(26, 100, 0.78, "#3a3d7a", "#5a5fa8")}
    ${cloud(70, 116, 0.62, "#2f3270", "#5a5fa8")}
    <circle cx="24" cy="48" r="1.4" fill="#fff3c9"/>
    <circle cx="76" cy="50" r="1.4" fill="#fff3c9"/>
  `;
  ART[3] = `
    <circle cx="48" cy="78" r="34" fill="#f6e3a8" opacity="0.14"/>
    <circle cx="48" cy="78" r="27" fill="#fff3c9"/>
    <circle cx="38" cy="68" r="5" fill="#e6d3a0"/>
    <circle cx="56" cy="86" r="6.5" fill="#e6d3a0"/>
    <circle cx="60" cy="64" r="3" fill="#e6d3a0"/>
    <circle cx="40" cy="92" r="3" fill="#e6d3a0"/>
    <path d="M48 36 v-9 M22 48 l-6 -6 M74 48 l6 -6 M14 78 h-4 M82 78 h4 M26 108 l-6 6 M70 108 l6 6" stroke="#fff3c9" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
    <path d="M7 132 q18 -8 34 0 t46 -4 V141 H7 Z" fill="#181a44"/>
  `;
  ART[4] = `
    <circle cx="46" cy="74" r="23" fill="#f6e3a8"/>
    <rect x="46" y="44" width="42" height="62" fill="#232457"/>
    <path d="M36 56 q-10 10 -6 24" stroke="#fff3c9" stroke-width="1.4" fill="none" fill-opacity="0" opacity="0.6" stroke-linecap="round"/>
    <path d="M30 104 l5 8 l5 -8 Z" fill="#e8c97e" opacity="0.8"/>
    <circle cx="40" cy="118" r="2.4" fill="#e8c97e" opacity="0.8"/>
    <circle cx="28" cy="94" r="1.6" fill="#fff3c9"/>
    <circle cx="56" cy="110" r="1.4" fill="#fff3c9"/>
    <circle cx="70" cy="96" r="1.4" fill="#fff3c9"/>
    <path d="M7 132 q20 -8 38 0 t44 -2 V141 H7 Z" fill="#181a44"/>
  `;
  ART[5] = `
    <circle cx="62" cy="102" r="20" fill="#f6e3a8"/>
    <circle cx="69" cy="97" r="18" fill="#232457"/>
    ${star(26, 42, 4, 1.5, 4, "#fff3c9")}
    ${star(58, 54, 5, 1.8, 4, "#fff3c9")}
    ${star(76, 40, 3.5, 1.3, 4, "#fff3c9")}
    <circle cx="40" cy="64" r="1.6" fill="#fff3c9"/>
    <circle cx="20" cy="72" r="1.3" fill="#fff3c9"/>
    <circle cx="50" cy="82" r="1.3" fill="#fff3c9"/>
    <circle cx="34" cy="92" r="1.2" fill="#fff3c9"/>
    <circle cx="72" cy="70" r="1.5" fill="#fff3c9"/>
    <path d="M7 130 q16 -12 32 -2 t48 -6 V141 H7 Z" fill="#181a44"/>
  `;
  ART[6] = `
    <circle cx="48" cy="52" r="15" fill="none" stroke="#e8c97e" stroke-width="1.2" stroke-dasharray="2.5 3"/>
    <circle cx="30" cy="38" r="1.3" fill="#fff3c9"/>
    <circle cx="66" cy="40" r="1.5" fill="#fff3c9"/>
    <circle cx="72" cy="60" r="1.2" fill="#fff3c9"/>
    <path d="M7 122 Q30 102 48 106 Q68 110 89 120 V141 H7 Z" fill="#4a3524" stroke="#6b4f36" stroke-width="1"/>
    <ellipse cx="48" cy="122" rx="6" ry="8" fill="#c9973b" stroke="#8b5a14" stroke-width="1.2"/>
    <path d="M48 114 v-8" stroke="#7fd39a" stroke-width="2" stroke-linecap="round"/>
    <path d="M48 108 q-8 -2 -9 -8 q8 0 9 8 Z M48 108 q8 -2 9 -8 q-8 0 -9 8 Z" fill="#6fc08a"/>
    <circle cx="32" cy="118" r="1.4" fill="#8b6a4a"/>
    <circle cx="64" cy="120" r="1.6" fill="#8b6a4a"/>
    <circle cx="70" cy="112" r="1.2" fill="#8b6a4a"/>
  `;
  ART[7] = `
    <circle cx="48" cy="56" r="22" fill="#fff3c9" opacity="0.12"/>
    ${star(48, 56, 14, 4.2, 4, "#fff3c9")}
    ${star(48, 56, 9, 2.8, 4, "#fff3c9", 45)}
    <circle cx="48" cy="56" r="3" fill="#fffbe8"/>
    <path d="M60 78 Q56 92 66 100 Q74 106 80 118" fill="none" stroke="#e8c97e" stroke-width="1.6" stroke-dasharray="1 4" stroke-linecap="round"/>
    ${star(22, 84, 4, 1.4, 4, "#fff3c9")}
    ${star(76, 44, 3.5, 1.3, 4, "#fff3c9")}
    ${star(30, 112, 3.5, 1.3, 4, "#fff3c9")}
    <circle cx="28" cy="44" r="1.2" fill="#fff3c9"/>
    <circle cx="66" cy="30" r="1.2" fill="#fff3c9"/>
    <path d="M7 132 q20 -8 38 0 t44 -2 V141 H7 Z" fill="#181a44"/>
  `;
  ART[8] = `
    <circle cx="66" cy="44" r="15" fill="#f6e3a8"/>
    <circle cx="73" cy="39" r="13" fill="#232457"/>
    <path d="M7 141 L30 141 L40 104 L56 104 L66 141 Z" fill="#353b76"/>
    <path d="M40 104 L46 128" stroke="#fff3c9" stroke-width="1" opacity="0.5"/>
    <ellipse cx="48" cy="106" rx="9" ry="3" fill="#232457" opacity="0.6"/>
    <circle cx="48" cy="84" r="5" fill="#0f1030"/>
    <path d="M43 90 q5 -3 10 0 l2 16 h-14 Z" fill="#0f1030"/>
    <path d="M45 106 l-2 10 M51 106 l2 10" stroke="#0f1030" stroke-width="3" stroke-linecap="round"/>
    <path d="M18 60 l4 -4 M24 56 l4 -4" stroke="#fff3c9" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
  `;
  ART[9] = `
    <circle cx="48" cy="74" r="25" fill="#f6d58e"/>
    <circle cx="49" cy="75" r="22" fill="#a8442e"/>
    <circle cx="48" cy="74" r="25" fill="none" stroke="#f6d58e" stroke-width="1" opacity="0.5"/>
    <path d="M10 52 h8 M74 44 h8 M80 92 h-8 M16 100 h8" stroke="#fff3c9" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
    <circle cx="22" cy="40" r="1.4" fill="#fff3c9"/>
    <circle cx="76" cy="66" r="1.2" fill="#fff3c9"/>
    <circle cx="30" cy="114" r="1.3" fill="#fff3c9"/>
    <path d="M7 132 q20 -8 38 0 t44 -2 V141 H7 Z" fill="#181a44"/>
  `;
  ART[10] = `
    <rect x="7" y="21" width="82" height="22" fill="#141538"/>
    <rect x="7" y="43" width="82" height="22" fill="#1b2a60"/>
    <rect x="7" y="65" width="82" height="22" fill="#2a4684"/>
    <rect x="7" y="87" width="82" height="20" fill="#4a70a8"/>
    <rect x="7" y="107" width="82" height="10" fill="#8fb8dc"/>
    <circle cx="48" cy="118" r="12" fill="#ffe6b0" opacity="0.85"/>
    <path d="M7 118 q20 -8 34 -2 q14 6 24 -4 q12 -8 24 2 V141 H7 Z" fill="#10204a"/>
    <path d="M30 54 q4 -4 8 0 M40 50 q4 -4 8 0" stroke="#d6e4f8" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M64 70 q3 -3 6 0 M70 68 q3 -3 6 0" stroke="#d6e4f8" stroke-width="1.2" fill="none" stroke-linecap="round"/>
  `;

  /* ===== 11~20 계절과 자연 ===== */
  ART[11] = `
    <path d="M8 126 Q30 100 58 82 Q72 72 86 66" stroke="#7a5a3a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M40 94 q-8 8 -14 6 M62 78 q2 10 8 12 M52 86 q-4 -10 -2 -14" stroke="#7a5a3a" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    ${flower(62, 62, 12, "#f7b6c9", "#f6d58e", "#d37f9c")}
    ${flower(36, 92, 9, "#ffd6e2", "#f2c76b", "#d37f9c")}
    ${flower(74, 40, 8, "#f7b6c9", "#f6d58e", "#d37f9c")}
    <path d="M28 108 q-8 -6 -12 -2 q6 5 12 4 Z M70 84 q8 -6 12 -2 q-6 5 -12 4 Z" fill="#5fae7c"/>
    <circle cx="22" cy="72" r="4" fill="#f2a6bf" stroke="#c25f89" stroke-width="1"/>
    <path d="M22 76 v8" stroke="#7a5a3a" stroke-width="1.6"/>
    <circle cx="80" cy="104" r="1.6" fill="#ffd6e2"/>
    <circle cx="44" cy="120" r="1.4" fill="#ffd6e2"/>
  `;
  ART[12] = `
    <circle cx="66" cy="44" r="15" fill="#ffe38a"/>
    <circle cx="66" cy="44" r="22" fill="#ffe38a" opacity="0.22"/>
    <path d="M66 24 v-5 M84 44 h5 M80 30 l4 -4 M52 30 l-4 -4 M48 44 h-5" stroke="#ffe38a" stroke-width="2" stroke-linecap="round"/>
    <path d="M20 60 C36 54 46 62 40 76 C26 80 14 72 20 60 Z" fill="#3f8f5f"/>
    <path d="M30 88 C44 82 58 90 52 102 C38 106 24 100 30 88 Z" fill="#2f7a4f"/>
    <path d="M14 104 C24 98 36 104 32 114 C22 118 12 112 14 104 Z" fill="#4fa26e"/>
    <path d="M7 120 q10 -5 20 0 t20 0 t20 0 t22 0 V141 H7 Z" fill="#2a6f8f"/>
    <path d="M7 128 q10 -4 20 0 t20 0 t20 0 t22 0" stroke="#a8e0f4" stroke-width="1.4" fill="none"/>
    ${star(26, 128, 4, 1.4, 4, "#ffe38a")}
    ${star(58, 132, 3.5, 1.3, 4, "#ffe38a")}
    ${star(76, 124, 3.5, 1.3, 4, "#ffe38a")}
  `;
  ART[13] = `
    <path d="M8 60 Q30 48 52 60 Q70 70 88 58" stroke="#e6b85a" stroke-width="1.6" fill="none" opacity="0.5" stroke-linecap="round"/>
    <path d="M10 104 Q34 92 58 104 Q74 112 88 102" stroke="#e6b85a" stroke-width="1.6" fill="none" opacity="0.5" stroke-linecap="round"/>
    <g transform="translate(34 56) rotate(-22)">
      <path d="M0 -14 C10 -6 10 8 0 16 C-10 8 -10 -6 0 -14 Z" fill="#d9622b" stroke="#8f3412" stroke-width="1.1"/>
      <path d="M0 -10 V20" stroke="#8f3412" stroke-width="1.2"/>
    </g>
    <g transform="translate(62 82) rotate(28)">
      <path d="M0 -16 C11 -7 11 9 0 18 C-11 9 -11 -7 0 -16 Z" fill="#e6a53a" stroke="#9a6a14" stroke-width="1.1"/>
      <path d="M0 -11 V22" stroke="#9a6a14" stroke-width="1.2"/>
    </g>
    <g transform="translate(36 106) rotate(-48)">
      <path d="M0 -12 C8 -5 8 7 0 14 C-8 7 -8 -5 0 -12 Z" fill="#c9467a" stroke="#8f2e52" stroke-width="1.1"/>
      <path d="M0 -8 V18" stroke="#8f2e52" stroke-width="1.1"/>
    </g>
    <g transform="translate(72 48) rotate(48)">
      <path d="M0 -9 C6 -4 6 5 0 10 C-6 5 -6 -4 0 -9 Z" fill="#f2c76b" stroke="#9a6a14" stroke-width="1"/>
      <path d="M0 -6 V13" stroke="#9a6a14" stroke-width="1"/>
    </g>
    <path d="M18 124 h60" stroke="#7a5a3a" stroke-width="1.5" stroke-linecap="round" opacity="0.7"/>
  `;
  ART[14] = `
    <rect x="7" y="21" width="82" height="120" fill="#284b5c"/>
    <path d="M7 118 Q30 104 50 112 Q70 118 89 108 V141 H7 Z" fill="#e9f2f8"/>
    <path d="M56 114 V62 M56 82 L42 62 M56 74 L70 56 M56 94 L42 80 M42 62 L36 54 M70 56 L74 48 M56 82 L60 68" stroke="#4a3a30" stroke-width="3" stroke-linecap="round" fill="none"/>
    ${cloud(26, 52, 0.6, "#3a6274", "#5a879a")}
    <circle cx="24" cy="42" r="2" fill="#fff"/>
    <circle cx="38" cy="34" r="1.6" fill="#fff"/>
    <circle cx="70" cy="34" r="2.2" fill="#fff"/>
    <circle cx="78" cy="58" r="1.6" fill="#fff"/>
    <circle cx="20" cy="78" r="1.8" fill="#fff"/>
    <circle cx="34" cy="98" r="1.5" fill="#fff"/>
    <circle cx="68" cy="110" r="1.8" fill="#fff"/>
    <circle cx="80" cy="92" r="1.4" fill="#fff"/>
    <circle cx="44" cy="120" r="1.4" fill="#fff"/>
    <circle cx="62" cy="128" r="1.5" fill="#fff"/>
    <circle cx="30" cy="132" r="1.4" fill="#fff"/>
  `;
  ART[15] = `
    <circle cx="68" cy="42" r="11" fill="#f6e3a8"/>
    <path d="M7 96 q12 -12 24 0 t24 0 t24 0 t10 -4 V141 H7 Z" fill="#2c6a9a"/>
    <path d="M7 104 q12 -10 24 0 t24 0 t24 0 t10 -4" stroke="#a8d8f4" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M7 118 q14 -12 28 0 t28 0 t24 -2 V141 H7 Z" fill="#3f86b8"/>
    <path d="M7 124 q14 -10 28 0 t28 0 t24 -2" stroke="#d6efff" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M18 118 q6 -10 12 -2 q-6 -2 -8 4 Z" fill="#eaf7ff"/>
    <path d="M52 126 q6 -10 12 -2 q-6 -2 -8 4 Z" fill="#eaf7ff"/>
    <path d="M20 70 q8 -6 16 0 M46 58 q8 -6 16 0" stroke="#cfe9fa" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <circle cx="34" cy="46" r="1.4" fill="#fff"/>
    <circle cx="52" cy="38" r="1.2" fill="#fff"/>
  `;
  ART[16] = `
    <path d="M30 22 L40 22 L70 141 L48 141 Z" fill="#ffe9a8" opacity="0.09"/>
    <path d="M44 22 L58 22 L82 141 L38 141 Z" fill="#ffe9a8" opacity="0.08"/>
    <rect x="51" y="112" width="6" height="20" fill="#5d3517"/>
    <rect x="25" y="114" width="5" height="18" fill="#4a2a12"/>
    <rect x="74" y="118" width="4" height="14" fill="#4a2a12"/>
    <path d="M54 30 L68 62 H40 Z M54 48 L72 84 H36 Z M54 68 L78 112 H30 Z" fill="#2f8a68" stroke="#1a5a42" stroke-width="1.2"/>
    <path d="M54 30 L61 46 H47 Z" fill="#5fb892" opacity="0.8"/>
    <path d="M28 44 L38 72 H18 Z M28 62 L44 94 H12 Z M28 82 L50 120 H6 Z" fill="#1e6a50" stroke="#124a36" stroke-width="1.2"/>
    <path d="M76 56 L85 80 H67 Z M76 74 L88 100 H64 Z M76 94 L91 124 H61 Z" fill="#14503c" stroke="#0b3426" stroke-width="1.2"/>
    <path d="M6 132 H91" stroke="#0b2a20" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="38" cy="74" r="1.8" fill="#ffe9a8"/>
    <circle cx="66" cy="58" r="1.6" fill="#ffe9a8"/>
    <circle cx="48" cy="98" r="1.4" fill="#ffe9a8"/>
    <circle cx="74" cy="108" r="1.3" fill="#ffe9a8"/>
    <circle cx="20" cy="102" r="1.3" fill="#ffe9a8"/>
    <circle cx="60" cy="122" r="1.2" fill="#ffe9a8"/>
  `;
  ART[17] = `
    <circle cx="70" cy="44" r="10" fill="#ffe9a8"/>
    <path d="M7 132 L34 62 L48 92 L58 74 L89 132 Z" fill="#2f6a5a"/>
    <path d="M34 62 L26 82 L32 80 L36 88 L44 74 Z" fill="#e9f4ee"/>
    <path d="M7 132 L22 100 L36 116 L46 104 L62 132 Z" fill="#1b4a3c"/>
    <path d="M34 62 V48" stroke="#f6d58e" stroke-width="2"/>
    <circle cx="34" cy="44" r="4" fill="#ffe9a8"/>
    <circle cx="34" cy="52" r="2.6" fill="#3a2a12"/>
    <path d="M7 132 h82" stroke="#0b2a20" stroke-width="2"/>
    <path d="M14 70 q8 -5 16 0 M64 88 q8 -5 16 0" stroke="#cfe9dc" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  `;
  ART[18] = `
    <circle cx="72" cy="40" r="9" fill="#ffe9a8"/>
    <path d="M7 132 L24 72 L38 96 L48 78 L62 108 L74 60 L89 132 Z" fill="#1b4a3c"/>
    <path d="M24 72 L18 88 L23 86 L26 92 L32 80 Z" fill="#e9f4ee"/>
    <path d="M74 60 L69 74 L73 72 L76 78 L80 68 Z" fill="#e9f4ee"/>
    <path d="M46 72 C40 82 34 90 38 100 C42 110 60 114 62 122 C64 126 74 128 70 141 H86 C84 132 78 126 72 120 C64 112 58 108 56 100 C54 92 58 84 52 72 Z" fill="#6fb8d8" stroke="#a8dcf4" stroke-width="1.1"/>
    <path d="M49 80 C44 88 42 94 46 100 C50 106 62 112 64 120" stroke="#d6efff" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M7 134 h82" stroke="#0b2a20" stroke-width="2"/>
    <path d="M18 110 q6 -8 12 0 M78 112 q6 -8 12 0" stroke="#3f8f6a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M18 52 q6 -5 12 0 M60 50 q6 -5 12 0" stroke="#cfe9dc" stroke-width="1.4" fill="none" stroke-linecap="round" opacity="0.6"/>
  `;
  ART[19] = `
    <path d="M7 132 q14 -10 28 0 t28 0 t26 -4 V141 H7 Z" fill="#14503c"/>
    <path d="M22 122 v-26 M40 124 v-34 M58 124 v-28 M74 122 v-22" stroke="#4fa26e" stroke-width="2"/>
    <path d="M22 108 q-7 -5 -10 -2 q5 4 10 3 Z M40 106 q7 -5 10 -2 q-5 4 -10 3 Z M58 112 q-7 -5 -10 -2 q5 4 10 3 Z" fill="#6fc08a"/>
    ${flower(22, 92, 9, "#f7b6c9", "#f6d58e", "#c25f89")}
    ${flower(40, 84, 11, "#ffe38a", "#d9822b", "#c99a45")}
    ${flower(58, 92, 9, "#cbb2f0", "#f6d58e", "#8a6cc0")}
    ${flower(74, 96, 8, "#ffd6e2", "#f2c76b", "#c25f89")}
    <g transform="translate(60 52) rotate(-16)">
      <ellipse cx="-7" cy="-3" rx="8" ry="6" fill="#ffd0de" stroke="#f0a6c0" stroke-width="0.8" transform="rotate(-28 -7 -3)"/>
      <ellipse cx="7" cy="-3" rx="8" ry="6" fill="#ffd0de" stroke="#f0a6c0" stroke-width="0.8" transform="rotate(28 7 -3)"/>
      <ellipse cx="-5" cy="4" rx="5.5" ry="4.2" fill="#ffe9a8" stroke="#e6c27a" stroke-width="0.8"/>
      <ellipse cx="5" cy="4" rx="5.5" ry="4.2" fill="#ffe9a8" stroke="#e6c27a" stroke-width="0.8"/>
      <path d="M0 -7 V7" stroke="#3a2a12" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M0 -7 l-4 -5 M0 -7 l4 -5" stroke="#3a2a12" stroke-width="1" fill="none" stroke-linecap="round"/>
    </g>
    <circle cx="30" cy="58" r="2.4" fill="#ffe38a" stroke="#3a2a12" stroke-width="0.8"/>
    <path d="M32 56 q4 -4 6 -2 q-3 3 -6 4 Z" fill="#e9f4ee" opacity="0.8"/>
  `;
  ART[20] = `
    <path d="M14 124 A34 34 0 0 1 82 124" fill="none" stroke="#d96262" stroke-width="3.4"/>
    <path d="M18 124 A30 30 0 0 1 78 124" fill="none" stroke="#e6a53a" stroke-width="3.4"/>
    <path d="M22 124 A26 26 0 0 1 74 124" fill="none" stroke="#f2d76b" stroke-width="3.4"/>
    <path d="M26 124 A22 22 0 0 1 70 124" fill="none" stroke="#6fc08a" stroke-width="3.4"/>
    <path d="M30 124 A18 18 0 0 1 66 124" fill="none" stroke="#6fa8dc" stroke-width="3.4"/>
    <circle cx="16" cy="46" r="10" fill="#ffe9a8"/>
    <path d="M16 30 v-5 M30 46 h5 M26 34 l4 -4" stroke="#ffe9a8" stroke-width="1.8" stroke-linecap="round"/>
    ${cloud(34, 56, 0.85, "#3a3d6a", "#6a6fa8")}
    <path d="M54 54 l-2 8 M62 46 l-2 8 M70 54 l-2 8 M56 66 l-2 7" stroke="#a8d8f4" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M7 128 q16 -8 32 0 t50 -2 V141 H7 Z" fill="#14503c"/>
    <circle cx="40" cy="120" r="2" fill="#6fc08a"/>
  `;

  /* ===== 21~30 내면의 목소리 ===== */
  ART[21] = `
    <circle cx="48" cy="70" r="34" fill="#ffd9e8" opacity="0.1"/>
    <path d="M7 130 h82" stroke="#2e1a3c" stroke-width="3"/>
    <path d="M30 128 q0 -22 12 -22 q5 0 6 4 v18 Z" fill="#6fa8dc"/>
    <circle cx="40" cy="86" r="11" fill="#f8d9b8" stroke="#a9762a" stroke-width="1.2"/>
    <path d="M29 84 q2 -13 11 -13 q9 0 11 13 q-5 -6 -11 -6 q-6 0 -11 6 Z" fill="#5b3a2a"/>
    <circle cx="36" cy="87" r="1.4" fill="#2b1d42"/><circle cx="44" cy="87" r="1.4" fill="#2b1d42"/>
    <path d="M37 92 q3 3 6 0" stroke="#c9467a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <circle cx="64" cy="102" r="12" fill="#b98a55"/>
    <circle cx="54" cy="92" r="4.5" fill="#b98a55"/><circle cx="74" cy="92" r="4.5" fill="#b98a55"/>
    <circle cx="54" cy="92" r="2" fill="#e6c79c"/><circle cx="74" cy="92" r="2" fill="#e6c79c"/>
    <ellipse cx="64" cy="106" rx="5.5" ry="4.5" fill="#e6c79c"/>
    <circle cx="60" cy="100" r="1.4" fill="#2b1d42"/><circle cx="68" cy="100" r="1.4" fill="#2b1d42"/>
    <ellipse cx="64" cy="105" rx="1.6" ry="1.2" fill="#2b1d42"/>
    <path d="M50 126 q-6 2 -6 4 h12 q0 -3 -6 -4 Z M78 126 q6 2 6 4 h-12 q0 -3 6 -4 Z" fill="#b98a55"/>
    <ellipse cx="48" cy="126" rx="8" ry="3" fill="#b98a55"/>
  `;
  ART[22] = `
    <circle cx="48" cy="74" r="34" fill="#ffe9a8" opacity="0.1"/>
    <circle cx="48" cy="72" r="26" fill="#ffe9a8" opacity="0.14"/>
    <circle cx="48" cy="72" r="17" fill="#ffe9a8" opacity="0.2"/>
    <path d="M32 132 h32 v-6 h-32 Z" fill="#c9973b"/>
    <rect x="41" y="88" width="14" height="40" rx="3" fill="#fff2d0" stroke="#c99a45" stroke-width="1.2"/>
    <path d="M41 96 q7 4 14 0" stroke="#e6d3a0" stroke-width="1.4" fill="none"/>
    <path d="M48 84 v6" stroke="#3a2a12" stroke-width="1.6"/>
    <path d="M48 84 C41 76 44 66 48 58 C52 66 55 76 48 84 Z" fill="#ffd76a"/>
    <path d="M48 80 C44 74 46 68 48 64 C50 68 52 74 48 80 Z" fill="#fff6d0"/>
    <path d="M20 48 q6 -6 12 0 M64 44 q6 -6 12 0" stroke="#c9a8dc" stroke-width="1.4" fill="none" stroke-linecap="round" opacity="0.7"/>
  `;
  ART[23] = `
    <circle cx="48" cy="70" r="26" fill="#f7e9f4" stroke="#d4a656" stroke-width="3"/>
    <circle cx="48" cy="70" r="21" fill="none" stroke="#c9a8dc" stroke-width="0.8"/>
    <path d="M48 49 v4 M48 87 v4 M27 70 h4 M65 70 h4 M33 55 l3 3 M60 82 l3 3 M63 55 l-3 3 M36 82 l-3 3" stroke="#6b3f83" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M48 70 L36 60 M48 70 L60 78" stroke="#3a2560" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="48" cy="70" r="3" fill="#c9467a"/>
    <path d="M48 96 V116" stroke="#c9b48c" stroke-width="1.6"/>
    <circle cx="48" cy="118" r="5" fill="#f2c76b" stroke="#a9762a" stroke-width="1.2"/>
    <path d="M66 104 v10 M72 104 v10" stroke="#f0c0d8" stroke-width="2.6" stroke-linecap="round"/>
  `;
  ART[24] = `
    <path d="M26 128 V40 H56 V128 Z" fill="#1e1228"/>
    <path d="M32 122 V46 H56 V122 Z" fill="#2e1e3c"/>
    <path d="M56 44 L78 54 V122 L56 122 Z" fill="#ffd76a" opacity="0.22"/>
    <path d="M56 44 L78 56 V116 L56 124 Z" fill="none" stroke="#f6d58e" stroke-width="1.4"/>
    <path d="M34 124 L78 114 L86 124 L48 132 Z" fill="#ffd76a" opacity="0.5"/>
    <path d="M56 44 L86 58 V114 L56 124" fill="none" stroke="#f6d58e" stroke-width="0.8" opacity="0.5"/>
    <circle cx="70" cy="84" r="2.4" fill="#c9973b"/>
    <path d="M34 58 L52 64" stroke="#ffe9a8" stroke-width="1.4" stroke-linecap="round" opacity="0.6"/>
    <path d="M40 78 h10 M40 88 h10" stroke="#5d4070" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="48" cy="30" r="12" fill="#ffe9a8" opacity="0.16"/>
  `;
  ART[25] = `
    <rect x="22" y="42" width="52" height="66" rx="3" fill="#1c2a4a" stroke="#c9a8dc" stroke-width="3.2"/>
    <rect x="28" y="48" width="18" height="24" fill="#2a4170"/>
    <rect x="50" y="48" width="18" height="24" fill="#2a4170"/>
    <rect x="28" y="76" width="18" height="26" fill="#2a4170"/>
    <rect x="50" y="76" width="18" height="26" fill="#2a4170"/>
    <path d="M48 44 V106 M24 73 H72" stroke="#c9a8dc" stroke-width="2.4"/>
    <path d="M32 54 v10 M40 66 v6 M56 50 v12 M62 84 v10 M36 84 v4 M64 60 v6" stroke="#9fc3e0" stroke-width="1.6" stroke-linecap="round" opacity="0.8"/>
    <path d="M22 108 h52 v6 H22 Z" fill="#c9a8dc"/>
    <path d="M16 114 h64" stroke="#8a6ca0" stroke-width="2" stroke-linecap="round"/>
    <circle cx="32" cy="50" r="1.8" fill="#bfe0fa"/>
    <circle cx="58" cy="92" r="1.8" fill="#bfe0fa"/>
  `;
  ART[26] = `
    <path d="M7 96 Q28 82 48 96 Q68 110 89 94 V122 Q68 134 48 122 Q28 108 7 124 Z" fill="#6fb8d8"/>
    <path d="M7 100 Q28 86 48 100 Q68 114 89 98" stroke="#d6efff" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    <path d="M7 118 Q28 104 48 118 Q68 130 89 116" stroke="#a8d8f4" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <ellipse cx="48" cy="86" rx="17" ry="15" fill="#8a8aa0" stroke="#5d5d78" stroke-width="1.5"/>
    <ellipse cx="42" cy="80" rx="6" ry="4" fill="#a8a8bc" opacity="0.7"/>
    <path d="M28 86 q6 -8 12 -4 M56 92 q6 4 12 0" stroke="#d6efff" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <circle cx="70" cy="46" r="9" fill="#ffe9a8"/>
    <path d="M22 46 q8 -6 16 0 M58 60 q8 -6 16 0" stroke="#d9c8e8" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.6"/>
  `;
  ART[27] = `
    <circle cx="48" cy="80" r="34" fill="#ffe9a8" opacity="0.1"/>
    <path d="M24 122 h48" stroke="#c9a8dc" stroke-width="2.4" stroke-linecap="round"/>
    <ellipse cx="48" cy="118" rx="20" ry="4" fill="#f7e9f4" stroke="#c9a8dc" stroke-width="1.2"/>
    <path d="M32 84 h32 q0 28 -16 32 q-16 -4 -16 -32 Z" fill="#fff2e0" stroke="#c99a45" stroke-width="1.5"/>
    <path d="M64 90 q12 0 10 12 q-2 10 -12 8" fill="none" stroke="#c99a45" stroke-width="2.6"/>
    <ellipse cx="48" cy="86" rx="14" ry="3.4" fill="#c9853a"/>
    <path d="M40 76 q-5 -8 0 -14 q5 -6 0 -12 M48 74 q-5 -8 0 -14 q5 -6 0 -12 M56 76 q-5 -8 0 -14 q5 -6 0 -12" stroke="#f0c0d8" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M40 90 q8 4 16 0" stroke="#e6c79c" stroke-width="1.2" fill="none"/>
  `;
  ART[28] = `
    <circle cx="70" cy="42" r="9" fill="#ffe9a8"/>
    <path d="M7 100 h82 v10 H7 Z" fill="#8a8aa0" opacity="0.4"/>
    ${(() => {
      let s = "";
      const rows = [[34, 8], [46, 6], [58, 7], [70, 6], [80, 7]];
      rows.forEach((r, ri) => {
        for (let x = 14; x < 84; x += 13) {
          const off = ri % 2 ? 6 : 0;
          s += `<rect x="${x + off}" y="${r[0]}" width="12" height="9" rx="2.4" fill="${ri % 2 ? "#a8a8bc" : "#8f8fa6"}" stroke="#5d5d78" stroke-width="0.9"/>`;
        }
      });
      return s;
    })()}
    <path d="M7 128 q20 -8 40 0 t42 -2 V141 H7 Z" fill="#2e5a3c"/>
    <path d="M18 116 l4 -8 M78 114 l4 -8 M30 122 l3 -6" stroke="#6fc08a" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M14 58 q8 -5 16 0 M60 70 q8 -5 16 0" stroke="#d9c8e8" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.5"/>
  `;
  ART[29] = `
    <circle cx="48" cy="68" r="32" fill="#ffe9a8" opacity="0.12"/>
    <path d="M22 112 q10 16 26 16 q16 0 26 -16 l-8 0 q-8 10 -18 10 q-10 0 -18 -10 Z" fill="#f6d9b8" stroke="#a9762a" stroke-width="1.1"/>
    <circle cx="48" cy="68" r="26" fill="#f7e9f4" stroke="#d4a656" stroke-width="3"/>
    <circle cx="48" cy="68" r="21" fill="none" stroke="#c9a8dc" stroke-width="0.8"/>
    <path d="M48 48 v3 M48 85 v3 M28 68 h3 M65 68 h3 M34 54 l2 2 M60 80 l2 2 M62 54 l-2 2 M36 80 l-2 2" stroke="#6b3f83" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M48 50 L54 68 L48 86 L42 68 Z" fill="#c9467a"/>
    <path d="M48 86 L54 68 L48 50 Z" fill="#e56b9a"/>
    <path d="M48 50 L42 68 L48 86 Z" fill="#f2c76b"/>
    <circle cx="48" cy="68" r="3" fill="#fff2d0" stroke="#a9762a" stroke-width="0.8"/>
    <path d="M16 62 l5 1 M80 62 l-5 1" stroke="#ffe9a8" stroke-width="1.8" stroke-linecap="round"/>
  `;
  ART[30] = `
    <circle cx="48" cy="82" r="34" fill="#6fb8d8" opacity="0.16"/>
    <circle cx="48" cy="82" r="26" fill="#6fb8d8" opacity="0.2"/>
    <circle cx="48" cy="82" r="18" fill="#8fd0e8" opacity="0.35"/>
    <ellipse cx="48" cy="84" rx="12" ry="6" fill="#3f8f6a"/>
    <path d="M48 80 v-10" stroke="#3a2a12" stroke-width="2"/>
    <circle cx="48" cy="66" r="4" fill="#3a2a12"/>
    <path d="M44 76 q4 -4 8 0 l2 8 h-12 Z" fill="#3a2a12"/>
    <path d="M7 52 q10 10 20 0 t20 0 t20 0 t22 0" stroke="#4a7fa8" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M7 116 q10 10 20 0 t20 0 t20 0 t22 0" stroke="#4a7fa8" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M7 126 q10 8 20 0 t20 0 t20 0 t22 0" stroke="#a8d8f4" stroke-width="1.4" fill="none" stroke-linecap="round" opacity="0.7"/>
    <path d="M14 44 q6 -6 12 0 M70 42 q6 -6 12 0" stroke="#d6efff" stroke-width="1.4" fill="none" stroke-linecap="round" opacity="0.7"/>
  `;

  /* ===== 31~40 길과 행동 ===== */
  ART[31] = `
    <circle cx="48" cy="50" r="18" fill="#ffe9a8" opacity="0.16"/>
    <circle cx="48" cy="64" r="13" fill="#ffe9a8"/>
    <path d="M44 28 v-6 M28 38 l-4 -5 M68 38 l4 -5" stroke="#ffe9a8" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M7 76 Q26 64 44 70 Q66 76 89 62 V141 H7 Z" fill="#2a1c0c"/>
    <path d="M22 141 L41 86 L55 86 L76 141 Z" fill="#d9b678" stroke="#a9762a" stroke-width="1.2"/>
    <path d="M48 88 V138" stroke="#c9a35e" stroke-width="1" stroke-dasharray="5 5"/>
    <g fill="#5e3f1a">
      <ellipse cx="40" cy="128" rx="3" ry="5" transform="rotate(-12 40 128)"/>
      <ellipse cx="56" cy="120" rx="3" ry="5" transform="rotate(12 56 120)"/>
      <ellipse cx="42" cy="110" rx="2.8" ry="4.6" transform="rotate(-10 42 110)"/>
      <ellipse cx="54" cy="102" rx="2.8" ry="4.6" transform="rotate(10 54 102)"/>
      <ellipse cx="44" cy="94" rx="2.5" ry="4" transform="rotate(-8 44 94)"/>
      <ellipse cx="52" cy="88" rx="2.4" ry="3.8" transform="rotate(8 52 88)"/>
    </g>
    <path d="M22 84 l8 -2 M74 84 l-8 -2" stroke="#f6d58e" stroke-width="1.4" stroke-linecap="round" opacity="0.6"/>
  `;
  ART[32] = `
    <path d="M7 60 H89" stroke="#c9a35e" stroke-width="1.5"/>
    <path d="M26 60 H70 L52 120 Z" fill="#3a2a12" stroke="#6b4f24" stroke-width="1"/>
    <path d="M10 60 L26 60 L56 141 L26 141 Z" fill="#8a6a3a" stroke="#d9b678" stroke-width="1.1"/>
    <path d="M70 60 L86 60 L70 141 L40 141 Z" fill="#8a6a3a" stroke="#d9b678" stroke-width="1.1"/>
    <path d="M18 66 L38 134 M78 66 L58 134" stroke="#c9a35e" stroke-width="1.4" stroke-dasharray="3 4"/>
    <circle cx="48" cy="112" r="24" fill="#ffe9a8" opacity="0.16"/>
    <path d="M48 136 V126" stroke="#c9973b" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M48 100 v-7 q7 0 7 5" fill="none" stroke="#c9973b" stroke-width="1.8"/>
    <rect x="40" y="100" width="16" height="22" rx="3" fill="#ffd76a" stroke="#c9973b" stroke-width="1.4"/>
    <path d="M40 106 h16 M40 116 h16" stroke="#c9973b" stroke-width="1"/>
    <circle cx="48" cy="111" r="3.4" fill="#fffbe8"/>
    <path d="M18 54 l6 -3 M78 54 l-6 -3" stroke="#c9973b" stroke-width="1.6" stroke-linecap="round"/>
  `;
  ART[33] = `
    <circle cx="70" cy="40" r="10" fill="#ffe9a8"/>
    <path d="M7 104 q14 -8 28 0 t28 0 t26 -4 V141 H7 Z" fill="#2a4f7a"/>
    <path d="M7 112 q14 -6 28 0 t28 0 t26 -4" stroke="#a8d8f4" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M8 92 Q48 62 88 92" fill="none" stroke="#f6d58e" stroke-width="4"/>
    <path d="M8 92 Q48 66 88 92" fill="none" stroke="#fff2d0" stroke-width="1.2"/>
    <path d="M16 88 v8 M32 78 v8 M48 72 v8 M64 78 v8 M80 88 v8" stroke="#c9973b" stroke-width="2.4"/>
    <path d="M8 92 H88" stroke="#c9973b" stroke-width="2"/>
    <circle cx="48" cy="58" r="4" fill="#2a1c0c"/>
    <path d="M44 64 q4 -3 8 0 l2 10 h-12 Z" fill="#2a1c0c"/>
    <path d="M46 74 l-2 10 M50 74 l2 10" stroke="#2a1c0c" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M40 114 q8 -4 16 0 M42 122 q6 -3 12 0" stroke="#a8d8f4" stroke-width="1.4" fill="none" stroke-linecap="round" opacity="0.7"/>
  `;
  ART[34] = `
    <circle cx="48" cy="76" r="30" fill="#ffe9a8" opacity="0.1"/>
    <path d="M7 128 Q30 106 48 108 Q66 110 89 128 V141 H7 Z" fill="#4a3524"/>
    <ellipse cx="48" cy="118" rx="5" ry="6" fill="#c9973b" stroke="#8b5a14" stroke-width="1"/>
    <path d="M48 112 v-8" stroke="#7fd39a" stroke-width="2" stroke-linecap="round"/>
    <path d="M48 106 q-8 -2 -9 -8 q8 0 9 8 Z M48 106 q8 -2 9 -8 q-8 0 -9 8 Z" fill="#6fc08a"/>
    <path d="M30 108 q-12 10 -6 20 q10 2 18 -4 q-8 -4 -8 -10 Z" fill="#f6d9b8" stroke="#a9762a" stroke-width="1.1"/>
    <path d="M66 108 q12 10 6 20 q-10 2 -18 -4 q8 -4 8 -10 Z" fill="#f6d9b8" stroke="#a9762a" stroke-width="1.1"/>
    <path d="M26 118 q4 -6 8 -8 M70 118 q-4 -6 -8 -8" stroke="#c99a45" stroke-width="1" fill="none"/>
    <circle cx="30" cy="52" r="1.4" fill="#ffe9a8"/>
    <circle cx="66" cy="46" r="1.6" fill="#ffe9a8"/>
    <circle cx="56" cy="62" r="1.2" fill="#ffe9a8"/>
    <circle cx="32" cy="70" r="1.2" fill="#ffe9a8"/>
  `;
  ART[35] = `
    <rect x="7" y="21" width="82" height="30" fill="#1c1408"/>
    <circle cx="68" cy="34" r="6" fill="#ffe9a8"/>
    <path d="M7 52 H89 V141 H7 Z" fill="#2a4f6a"/>
    <path d="M7 52 q10 -4 20 0 t20 0 t20 0 t22 0" stroke="#a8d8f4" stroke-width="1.6" fill="none"/>
    <path d="M22 52 L26 44 L64 44 L68 52 Z" fill="#3a2a12"/>
    <path d="M30 44 V28 M44 44 V24 M58 44 V28" stroke="#3a2a12" stroke-width="2"/>
    <path d="M44 24 V44 L58 40 Z" fill="#f6d58e" opacity="0.8"/>
    <circle cx="44" cy="70" r="5" fill="none" stroke="#c9d8e8" stroke-width="2.6"/>
    <path d="M30 74 H58" stroke="#c9d8e8" stroke-width="3" stroke-linecap="round"/>
    <path d="M44 70 V120" stroke="#c9d8e8" stroke-width="4" stroke-linecap="round"/>
    <path d="M24 104 Q26 124 44 124 Q62 124 64 104" fill="none" stroke="#c9d8e8" stroke-width="4" stroke-linecap="round"/>
    <path d="M24 104 l-5 6 l8 1 Z M64 104 l5 6 l-8 1 Z" fill="#c9d8e8"/>
    <circle cx="26" cy="78" r="2" fill="none" stroke="#a8d8f4" stroke-width="1"/>
    <circle cx="20" cy="90" r="2.6" fill="none" stroke="#a8d8f4" stroke-width="1"/>
    <circle cx="68" cy="84" r="2.2" fill="none" stroke="#a8d8f4" stroke-width="1"/>
    <circle cx="74" cy="100" r="1.6" fill="none" stroke="#a8d8f4" stroke-width="1"/>
  `;
  ART[36] = `
    <circle cx="70" cy="42" r="12" fill="#ffe9a8"/>
    <circle cx="70" cy="42" r="19" fill="#ffe9a8" opacity="0.18"/>
    <path d="M48 84 C34 62 18 54 10 52 C22 68 32 78 44 92 Z" fill="#fff3dc" stroke="#c9973b" stroke-width="1.3"/>
    <path d="M48 84 C62 62 78 54 86 52 C74 68 64 78 52 92 Z" fill="#fff3dc" stroke="#c9973b" stroke-width="1.3"/>
    <path d="M18 60 C28 68 36 78 44 90 Z M78 60 C68 68 60 78 52 90 Z" fill="#c9973b" opacity="0.45"/>
    <ellipse cx="48" cy="90" rx="8" ry="13" fill="#fff3dc" stroke="#c9973b" stroke-width="1.3"/>
    <path d="M48 100 l-6 8 l6 -3 l6 3 Z" fill="#fff3dc" stroke="#c9973b" stroke-width="1"/>
    <circle cx="45" cy="80" r="1.3" fill="#3a2a12"/>
    <path d="M44 110 v10 M52 110 v10" stroke="#f6d58e" stroke-width="1.4" stroke-linecap="round" opacity="0.6"/>
    ${cloud(24, 122, 0.7, "#8a6a3a", "#c9a35e")}
    ${cloud(72, 126, 0.6, "#8a6a3a", "#c9a35e")}
  `;
  ART[37] = `
    <circle cx="48" cy="70" r="30" fill="#ffe9a8" opacity="0.1"/>
    <path d="M7 96 H30 a7 7 0 0 1 0 14 H7 Z" fill="#f6d9b8" stroke="#a9762a" stroke-width="1.2"/>
    <path d="M30 96 q14 -2 22 4 q6 5 0 10 q-10 6 -22 0 Z" fill="#f6d9b8" stroke="#a9762a" stroke-width="1.2"/>
    <path d="M41 102 h11 M41 106 h9" stroke="#a9762a" stroke-width="1" fill="none"/>
    <path d="M89 92 H66 a7 7 0 0 0 0 14 H89 Z" fill="#d9a87a" stroke="#7a4a24" stroke-width="1.2"/>
    <path d="M66 92 q-14 -2 -22 4 q-6 5 0 10 q10 6 22 0 Z" fill="#d9a87a" stroke="#7a4a24" stroke-width="1.2"/>
    <path d="M55 98 h-11 M55 102 h-9" stroke="#7a4a24" stroke-width="1" fill="none"/>
    <path d="M40 98 q8 -8 16 0 q-4 4 -8 2 q-4 2 -8 -2 Z" fill="#ecc49c" stroke="#a9762a" stroke-width="0.8"/>
    ${star(48, 54, 8, 3, 4, "#ffe9a8")}
    <circle cx="48" cy="54" r="2.4" fill="#fffbe8"/>
    <path d="M18 72 q6 -4 12 0 M66 72 q6 -4 12 0" stroke="#c9a35e" stroke-width="1.4" fill="none" stroke-linecap="round" opacity="0.6"/>
  `;
  ART[38] = `
    <circle cx="68" cy="42" r="9" fill="#ffe9a8"/>
    <path d="M7 118 H89" stroke="#c9a35e" stroke-width="2"/>
    <path d="M7 126 H89" stroke="#8a6a3a" stroke-width="1.4"/>
    <g transform="translate(34 76)">
      <ellipse cx="0" cy="10" rx="14" ry="12" fill="#d9c8b8" stroke="#8a6a3a" stroke-width="1.2"/>
      <circle cx="-10" cy="-6" r="8" fill="#e6d6c6" stroke="#8a6a3a" stroke-width="1.2"/>
      <path d="M-14 -12 q-2 -14 3 -14 q4 0 3 12 Z M-8 -14 q0 -13 5 -12 q4 1 0 13 Z" fill="#e6d6c6" stroke="#8a6a3a" stroke-width="1.1"/>
      <circle cx="-13" cy="-7" r="1.4" fill="#2a1c0c"/>
      <path d="M-3 20 l-4 8 M4 20 l4 8" stroke="#8a6a3a" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M18 4 l10 -4 M20 12 l10 -2" stroke="#f6d58e" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>
    </g>
    <g transform="translate(64 96)">
      <path d="M-16 8 q0 -22 16 -22 q16 0 16 22 Z" fill="#4f8a5a" stroke="#2c5a3a" stroke-width="1.2"/>
      <path d="M-10 -2 q10 -8 20 0 M-12 4 q12 -6 24 0" stroke="#8fc49a" stroke-width="1.2" fill="none"/>
      <circle cx="17" cy="-1" r="5.5" fill="#6aa870" stroke="#2c5a3a" stroke-width="1.2"/>
      <circle cx="20" cy="-2" r="1.2" fill="#2a1c0c"/>
      <path d="M-12 8 l-3 8 M8 8 l3 8" stroke="#2c5a3a" stroke-width="3" stroke-linecap="round"/>
    </g>
  `;
  ART[39] = `
    <circle cx="72" cy="40" r="11" fill="#ffe9a8"/>
    <path d="M72 22 v-5 M86 40 h5 M82 28 l4 -4" stroke="#ffe9a8" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M7 120 q20 -8 40 0 t42 -4 V141 H7 Z" fill="#6a4a14"/>
    <path d="M24 124 q2 -34 4 -56 M40 124 q0 -40 2 -70 M56 124 q2 -32 4 -56 M72 124 q2 -26 4 -44" stroke="#c9973b" stroke-width="2.4" fill="none"/>
    <g fill="#f2c76b" stroke="#a9762a" stroke-width="0.8">
      <ellipse cx="26" cy="74" rx="4" ry="6"/><ellipse cx="22" cy="86" rx="4" ry="6"/><ellipse cx="29" cy="90" rx="4" ry="6"/>
      <ellipse cx="42" cy="62" rx="4" ry="6"/><ellipse cx="38" cy="76" rx="4" ry="6"/><ellipse cx="46" cy="80" rx="4" ry="6"/><ellipse cx="41" cy="92" rx="4" ry="6"/>
      <ellipse cx="58" cy="74" rx="4" ry="6"/><ellipse cx="54" cy="86" rx="4" ry="6"/><ellipse cx="62" cy="90" rx="4" ry="6"/>
      <ellipse cx="74" cy="86" rx="4" ry="6"/><ellipse cx="70" cy="98" rx="4" ry="6"/><ellipse cx="78" cy="100" rx="4" ry="6"/>
    </g>
    <path d="M40 104 q10 8 20 0 l-4 14 h-12 Z" fill="#a9762a" stroke="#6b4320" stroke-width="1.2"/>
    <path d="M42 104 q8 6 16 0" stroke="#f6d58e" stroke-width="1.6" fill="none"/>
  `;
  ART[40] = `
    <circle cx="48" cy="78" r="32" fill="#ffe9a8" opacity="0.12"/>
    <path d="M32 94 A24 24 0 1 1 74 70" fill="none" stroke="#f6d58e" stroke-width="4" stroke-linecap="round"/>
    <path d="M65 60 L74 71 L83 60" fill="none" stroke="#f6d58e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M48 104 v-14" stroke="#7fd39a" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M48 94 q-10 -2 -11 -10 q10 0 11 10 Z M48 94 q10 -2 11 -10 q-10 0 -11 10 Z" fill="#6fc08a"/>
    <path d="M32 106 q8 8 16 8 q8 0 16 -8" stroke="#c9973b" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M7 122 q20 -8 40 0 t42 -2 V141 H7 Z" fill="#3a2a12"/>
    <path d="M40 124 L48 112 L56 124 Z" fill="#c9a35e"/>
    <circle cx="20" cy="42" r="1.6" fill="#ffe9a8"/>
    <circle cx="78" cy="48" r="1.4" fill="#ffe9a8"/>
    <circle cx="70" cy="32" r="1.2" fill="#ffe9a8"/>
  `;

  function frame(card, art) {
    const th = T[card.cat] || T["달과 밤"];
    const n = card.num;
    return `<svg viewBox="0 0 96 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" style="display:block;width:100%;height:auto;">
      <defs>
        <linearGradient id="og${n}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${th.bg1}"/><stop offset="1" stop-color="${th.bg2}"/>
        </linearGradient>
        <clipPath id="oc${n}"><rect x="7" y="21" width="82" height="120" rx="8"/></clipPath>
      </defs>
      <rect x="1" y="1" width="94" height="148" rx="11" fill="url(#og${n})" stroke="${th.line}" stroke-width="1.8"/>
      <rect x="4.5" y="4.5" width="87" height="141" rx="8.5" fill="none" stroke="${th.line}" stroke-width="0.6" opacity="0.65"/>
      <rect x="7" y="21" width="82" height="120" rx="8" fill="${th.bg2}" stroke="${th.line}" stroke-width="0.7"/>
      <g clip-path="url(#oc${n})">${art || ""}</g>
      <rect x="7" y="21" width="82" height="120" rx="8" fill="none" stroke="${th.line}" stroke-width="0.7" opacity="0.8"/>
      <text x="12" y="16.5" font-family="Pretendard, sans-serif" font-size="9.5" font-weight="800" fill="${th.line}">${n}</text>
      <text x="84" y="16.5" text-anchor="end" font-family="Pretendard, sans-serif" font-size="9" fill="${th.line}">${th.emblem}</text>
      <path d="M36 146 H60" stroke="${th.line}" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
    </svg>`;
  }

  window.ORACLE_ART = {
    svg: function (card) {
      if (!card) return "";
      return frame(card, ART[card.id] || "");
    }
  };
})();
