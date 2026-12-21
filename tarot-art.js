/* 🃏 녹턴 아르카나 78장 카드 앞면 일러스트 (78종 개별 SVG · 벨벳·골드 프레임) */
(function () {
  const GOLD = "#f2cf84";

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

  function sparkle(cx, cy, s, fill, op) {
    return `<path d="M${cx} ${cy - s} Q${cx} ${cy} ${cx + s} ${cy} Q${cx} ${cy} ${cx} ${cy + s} Q${cx} ${cy} ${cx - s} ${cy} Q${cx} ${cy} ${cx} ${cy - s} Z" fill="${fill}"${op ? ` opacity="${op}"` : ""}/>`;
  }

  function crescent(cx, cy, r, fill, rot) {
    return `<path d="M${cx} ${cy - r} A ${r} ${r} 0 1 0 ${cx} ${cy + r} A ${(r * 0.8).toFixed(1)} ${(r * 0.8).toFixed(1)} 0 1 1 ${cx} ${cy - r} Z" fill="${fill}" transform="rotate(${rot || 0} ${cx} ${cy})"/>`;
  }

  function sun(cx, cy, r, fill, rays, rayColor) {
    let s = `<circle cx="${cx}" cy="${cy}" r="${(r * 1.8).toFixed(1)}" fill="${fill}" opacity="0.18"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
    if (rays) {
      for (let i = 0; i < rays; i++) {
        const a = i * 2 * Math.PI / rays;
        const x1 = cx + Math.cos(a) * r * 1.32, y1 = cy + Math.sin(a) * r * 1.32;
        const x2 = cx + Math.cos(a) * r * 1.8, y2 = cy + Math.sin(a) * r * 1.8;
        s += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${rayColor || fill}" stroke-width="1.6" stroke-linecap="round"/>`;
      }
    }
    return s;
  }

  function cloud(cx, cy, s, fill, stroke, op) {
    return `<path d="M-24 10 a10 10 0 0 1 5 -19 a13 13 0 0 1 24 -5 a11 11 0 0 1 15 14 a8 8 0 0 1 -4 10 Z" transform="translate(${cx} ${cy}) scale(${s})" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ""}${op ? ` opacity="${op}"` : ""}/>`;
  }

  function cup(x, y, s, fill, stroke, hi) {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-8.5 0 H8.5 Q8 8 0 11.5 Q-8 8 -8.5 0 Z" fill="${fill}" stroke="${stroke || "none"}" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M0 11.5 V17" stroke="${fill}" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M-5.5 18.5 Q0 15.5 5.5 18.5" fill="none" stroke="${fill}" stroke-width="2" stroke-linecap="round"/>
      <path d="M-5.4 3.2 Q-3 7.2 0 8.6" fill="none" stroke="${hi || "#ffffff"}" stroke-width="1.1" stroke-linecap="round" opacity="0.6"/>
    </g>`;
  }

  function sword(x, y, len, rot, blade, guard, s) {
    const k = s || 1;
    return `<g transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${k})">
      <path d="M0 ${-len} L3.4 ${-len + 6} V0 H-3.4 V${-len + 6} Z" fill="${blade}"/>
      <path d="M0 ${-len + 1} V-1" stroke="#ffffff" stroke-width="0.8" opacity="0.5"/>
      <rect x="-7" y="-1" width="14" height="2.6" rx="1.2" fill="${guard || blade}"/>
      <rect x="-1.3" y="1.6" width="2.6" height="5.4" rx="1" fill="${guard || blade}"/>
      <circle cx="0" cy="8.2" r="2" fill="${guard || blade}"/>
    </g>`;
  }

  function wand(x1, y1, x2, y2, col, leafCol, w) {
    const deg = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    let s = `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${col}" stroke-width="${w || 2.4}" stroke-linecap="round"/>`;
    if (leafCol !== false) {
      const lf = leafCol || "#8fd07f";
      s += `<g transform="translate(${x2} ${y2}) rotate(${deg})"><path d="M0 0 q5 -6 11 -3 q-4 5 -11 3 Z" fill="${lf}"/><path d="M1 1 q4 6 10 4 q-3 -6 -10 -4 Z" fill="${lf}"/><path d="M1 -1 l9 -3" stroke="${lf}" stroke-width="1.6" stroke-linecap="round"/></g>`;
    }
    return s;
  }

  function pentacle(x, y, r, fill, stroke, starFill) {
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke || "#8a5a1a"}" stroke-width="${(r * 0.14).toFixed(1)}"/>${star(x, y, r * 0.72, r * 0.3, 5, starFill || "#fff3c9")}<circle cx="${x}" cy="${y}" r="${(r * 0.84).toFixed(1)}" fill="none" stroke="${starFill || "#fff3c9"}" stroke-width="0.7" opacity="0.6"/>`;
  }

  function crown(x, y, s, fill, stroke, gem) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-11 0 L-13 -10 L-5.5 -4 L0 -13 L5.5 -4 L13 -10 L11 0 Z" fill="${fill}" stroke="${stroke || "#7a4a12"}" stroke-width="1.1" stroke-linejoin="round"/><rect x="-11" y="0" width="22" height="3.6" rx="1.6" fill="${fill}" stroke="${stroke || "#7a4a12"}" stroke-width="1"/><circle cx="0" cy="-13" r="1.8" fill="${gem || "#ff8fb3"}"/><circle cx="-13" cy="-10" r="1.5" fill="${gem || "#ff8fb3"}"/><circle cx="13" cy="-10" r="1.5" fill="${gem || "#ff8fb3"}"/></g>`;
  }

  function flame(x, y, s, c1, c2) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C-8 -6 -7 -15 0 -24 C2 -17 8 -14 7 -6 C6 -1 3 0 0 0 Z" fill="${c1}"/><path d="M0 -2 C-4 -6 -3 -11 0 -16 C2 -11 4 -8 3 -4 C2 -2 1 -2 0 -2 Z" fill="${c2 || "#ffe9a8"}"/></g>`;
  }

  function person(x, y, s, robe, skin, hair, arm) {
    let s2 = `<g transform="translate(${x} ${y}) scale(${s})">
      <path d="M-8 7 Q-10 26 -12 46 H12 Q10 26 8 7 Q0 3 -8 7 Z" fill="${robe}"/>
      <circle cx="0" cy="0" r="5" fill="${skin || "#f1c9a5"}"/>
      <path d="M-5.2 -0.8 a5.2 5.2 0 0 1 10.4 0 q-5.4 -3.6 -10.4 0 Z" fill="${hair || "#3a2a22"}"/>`;
    if (arm === "up") s2 += `<path d="M7 10 Q15 2 16 -8" stroke="${robe}" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="16" cy="-9" r="2.6" fill="${skin || "#f1c9a5"}"/>`;
    else if (arm === "upL") s2 += `<path d="M-7 10 Q-15 2 -16 -8" stroke="${robe}" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="-16" cy="-9" r="2.6" fill="${skin || "#f1c9a5"}"/>`;
    else if (arm === "both") s2 += `<path d="M7 10 Q15 2 16 -8 M-7 10 Q-15 2 -16 -8" stroke="${robe}" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="16" cy="-9" r="2.6" fill="${skin || "#f1c9a5"}"/><circle cx="-16" cy="-9" r="2.6" fill="${skin || "#f1c9a5"}"/>`;
    else s2 += `<path d="M8 11 Q13 22 11 32 M-8 11 Q-13 22 -11 32" stroke="${robe}" stroke-width="3.6" stroke-linecap="round" fill="none"/>`;
    return s2 + `</g>`;
  }

  function horse(x, y, s, body, mane, tack, pose) {
    const front = pose === "rear" ? "rotate(-22 0 0)" : "";
    const legs = pose === "gallop"
      ? "M-15 8 L-28 20 M-6 9 L-20 24 M10 9 L24 22 M17 8 L32 16"
      : pose === "rear"
        ? "M-14 6 L-20 26 M-5 8 L-2 26 M10 8 L20 -6 M16 6 L26 -14"
        : "M-14 8 L-16 27 M-4 9 L-4 27 M10 9 L10 27 M17 8 L19 27";
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <g transform="${front}">
        <path d="M-22 0 Q-24 -12 -8 -12 L12 -12 Q22 -12 22 -2 Q22 8 10 9 L-12 9 Q-22 8 -22 0 Z" fill="${body}"/>
        <path d="M12 -10 Q20 -22 22 -30 L32 -28 Q34 -22 28 -14 Q24 -8 18 -4 Z" fill="${body}"/>
        <path d="M25 -31 Q32 -36 39 -28 Q36 -24 30 -25 L25 -22 Z" fill="${body}"/>
        <path d="M14 -14 Q22 -24 26 -28" stroke="${mane || "#5a4030"}" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M-22 -2 Q-32 -6 -34 6 Q-28 4 -24 6" fill="${mane || "#5a4030"}"/>
        <path d="${legs}" stroke="${body}" stroke-width="4.2" stroke-linecap="round"/>
        <rect x="-6" y="-13" width="12" height="5" rx="2" fill="${tack || "#c9467a"}"/>
      </g>
    </g>`;
  }

  const ART = {};

  /* ===== 메이저 아르카나 0~21 ===== */
  ART[0] = `
    ${sun(26,42,10,"#ffe28a",12,"#ffe28a")}
    <path d="M6 100 L22 68 L34 88 L46 60 L60 92 L72 74 L90 98 V128 H6 Z" fill="#8d7cc2"/>
    <path d="M46 60 L52 70 L46 74 L40 70 Z M22 68 L28 78 L22 82 L16 78 Z M72 74 L77 82 L72 86 L67 82 Z" fill="#efe9ff" opacity="0.9"/>
    <path d="M40 142 V126 Q42 118 56 116 L90 113 V142 Z" fill="#8a5a36"/>
    <path d="M40 126 Q42 118 56 116 L90 113" fill="none" stroke="#d49a5c" stroke-width="1.6"/>
    <path d="M48 142 L50 130 M62 142 L62 126 M76 142 L76 122" stroke="#6e4526" stroke-width="1.4" opacity="0.7"/>
    <path d="M46 64 L76 82" stroke="#7a4a24" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="43" cy="62" r="7" fill="#c98a4a" stroke="#7a4a24" stroke-width="1.2"/>
    <path d="M38 58 q5 -4 10 0 M44 63 v-8" stroke="#7a4a24" stroke-width="1" fill="none"/>
    <path d="M58 76 Q54 88 54 100 L70 100 Q70 86 66 76 Z" fill="#3f9a6e"/>
    <path d="M56 78 L48 90 L58 94" fill="#c9467a"/>
    <path d="M58 100 L56 114 M66 100 L68 114" stroke="#f1c9a5" stroke-width="5" stroke-linecap="round"/>
    <path d="M52 114 h8 M64 114 h8" stroke="#7a4a24" stroke-width="3" stroke-linecap="round"/>
    <circle cx="62" cy="70" r="5.4" fill="#f1c9a5"/>
    <path d="M56 68 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#e0a84a"/>
    <path d="M66 86 l6 -4" stroke="#f1c9a5" stroke-width="3.4" stroke-linecap="round"/>
    <g transform="translate(74 82)"><circle r="3.6" fill="#fff6f0"/><circle cx="-3" cy="-1" r="2.6" fill="#fff6f0"/><circle cx="3" cy="-1" r="2.6" fill="#fff6f0"/><circle cy="2.4" r="2.6" fill="#fff6f0"/><circle r="1.4" fill="#ffd76e"/></g>
    <g transform="translate(44 116)">
      <ellipse cx="0" cy="2" rx="8" ry="4.6" fill="#fffaf2"/><circle cx="8" cy="-3" r="4.6" fill="#fffaf2"/>
      <path d="M5 -6 l-2 -4 l4 2 Z M11 -6 l2 -4 l-3 2 Z" fill="#fffaf2"/>
      <path d="M-7 4 l-3 6 M-1 5 l0 6 M5 4 l3 6" stroke="#fffaf2" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M-8 0 q-6 -4 -5 -9" stroke="#fffaf2" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <circle cx="10" cy="-4" r="1" fill="#3a2a22"/>
    </g>
    <path d="M12 132 q10 -5 20 0 M14 122 q6 -3 12 0" stroke="#d49a5c" stroke-width="1.2" fill="none" opacity="0.6" stroke-linecap="round"/>
    ${sparkle(74,32,3,"#fff3c9")}${sparkle(14,60,2.5,"#fff3c9")}
  `;

  ART[1] = `
    <path d="M6 142 V118 Q20 108 34 118 Q48 106 62 116 Q76 108 90 116 V142 Z" fill="#2f6b4a"/>
    <path d="M6 142 H90 V132 Q72 126 54 134 Q34 124 6 134 Z" fill="#22503a" opacity="0.7"/>
    <g fill="#e0557f"><circle cx="16" cy="126" r="4"/><circle cx="22" cy="134" r="3.6"/><circle cx="12" cy="138" r="3"/></g>
    <g fill="#fffaf0"><circle cx="58" cy="132" r="4"/><circle cx="66" cy="138" r="3.6"/><circle cx="52" cy="139" r="3"/></g>
    <path d="M16 130 v6 M22 137 v4 M60 136 v5" stroke="#3f9a6e" stroke-width="2" stroke-linecap="round"/>
    <path d="M48 38 c-5 -7 -14 -4 -14 1 s9 6 14 0 s14 -7 14 -1 s-9 7 -14 1 Z" fill="none" stroke="#ffd98a" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M40 72 H56 L60 118 H36 Z" fill="#fff6e8"/>
    <path d="M38 72 L32 104 L42 110 L44 72 Z M58 72 L64 104 L54 110 L52 72 Z" fill="#b52b3e"/>
    <path d="M44 86 h10 M42 100 h12" stroke="#d9c7a8" stroke-width="1.4"/>
    <circle cx="48" cy="62" r="6" fill="#f1c9a5"/>
    <path d="M42 60 q6 -9 12 0 q-6 -3 -12 0 Z" fill="#6b4226"/>
    <path d="M40 78 Q26 66 20 50" stroke="#fff6e8" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M56 78 Q62 92 60 106" stroke="#fff6e8" stroke-width="5" stroke-linecap="round" fill="none"/>
    <circle cx="19" cy="48" r="3.2" fill="#f1c9a5"/>
    <circle cx="60" cy="108" r="3.2" fill="#f1c9a5"/>
    <path d="M14 42 L26 58" stroke="#f2cf84" stroke-width="3" stroke-linecap="round"/>
    <circle cx="13" cy="40" r="2.6" fill="#ffe7a0"/>
    <rect x="22" y="112" width="52" height="7" rx="2" fill="#8c5a34" stroke="#5d3a1e" stroke-width="1.2"/>
    <rect x="26" y="119" width="4" height="14" fill="#5d3a1e"/><rect x="66" y="119" width="4" height="14" fill="#5d3a1e"/>
    ${cup(30,100,0.62,"#ffd76e","#8a5a1a")}
    ${pentacle(39,104,4.4,"#ffd76e","#8a5a1a")}
    ${sword(48,100,13,0,"#dfe6f5","#f2cf84",0.62)}
    ${wand(56,108,60,96,"#c98a4a","#8fd07f",1.8)}
    ${sparkle(72,46,3,"#fff3c9")}${sparkle(28,30,2.4,"#fff3c9")}
  `;

  ART[2] = `
    <rect x="6" y="20" width="84" height="122" fill="#1b2450"/>
    <rect x="10" y="30" width="15" height="104" fill="#171a2e" stroke="#3a3f60" stroke-width="1"/>
    <rect x="8" y="27" width="19" height="5" rx="1.5" fill="#22263f" stroke="#3a3f60" stroke-width="0.8"/>
    <rect x="71" y="30" width="15" height="104" fill="#e9e4f2" stroke="#a99cc4" stroke-width="1"/>
    <rect x="69" y="27" width="19" height="5" rx="1.5" fill="#f6f2fc" stroke="#a99cc4" stroke-width="0.8"/>
    <text x="17.5" y="48" text-anchor="middle" font-family="Georgia, serif" font-size="11" font-weight="700" fill="#f2cf84">B</text>
    <text x="78.5" y="48" text-anchor="middle" font-family="Georgia, serif" font-size="11" font-weight="700" fill="#4b386f">J</text>
    <rect x="25" y="30" width="46" height="80" fill="#243a72"/>
    <g fill="#c9467a"><circle cx="32" cy="42" r="2"/><circle cx="42" cy="38" r="2"/><circle cx="54" cy="42" r="2"/><circle cx="64" cy="38" r="2"/><circle cx="36" cy="54" r="2"/><circle cx="60" cy="54" r="2"/></g>
    <path d="M25 30 V110 M71 30 V110" stroke="#f2cf84" stroke-width="1" opacity="0.5"/>
    <path d="M32 72 Q48 56 64 72 L68 132 H28 Z" fill="#3e63c9"/>
    <path d="M40 66 L48 80 L56 66" fill="none" stroke="#fff6dc" stroke-width="2.6"/>
    <circle cx="48" cy="56" r="6.4" fill="#f1c9a5"/>
    <path d="M40 52 q8 -3 16 0 l-3 -7 q-5 3 -10 0 Z" fill="#f2cf84"/>
    <path d="M38 58 q-8 4 -10 14 M58 58 q8 4 10 14" stroke="#3e63c9" stroke-width="5" stroke-linecap="round" fill="none"/>
    <rect x="38" y="94" width="22" height="9" rx="4" fill="#fff6dc" stroke="#c99a45" stroke-width="1"/>
    <path d="M44 98 h10" stroke="#b98a45" stroke-width="1"/>
    ${crescent(48,128,9,"#ffe7a0",-90)}
    ${sparkle(30,26,2.4,"#fff3c9")}${sparkle(66,26,2.4,"#fff3c9")}
  `;

  ART[3] = `
    <path d="M6 142 V96 Q24 84 48 92 Q70 84 90 94 V142 Z" fill="#3f8f5f"/>
    <path d="M20 92 Q28 104 24 124 Q34 132 48 132 V142 H6 V110 Z" fill="#4aa3c9" opacity="0.85"/>
    <path d="M22 98 q4 10 0 20 M30 102 q4 8 2 16" stroke="#cdeeff" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <g fill="#2f7a4f"><ellipse cx="76" cy="90" rx="8" ry="12"/><ellipse cx="86" cy="98" rx="7" ry="10"/><ellipse cx="66" cy="98" rx="6" ry="9"/></g>
    <path d="M76 100 v14 M86 106 v8" stroke="#5d3a1e" stroke-width="2.4"/>
    <path d="M6 128 Q30 120 54 128 Q74 122 90 130 V142 H6 Z" fill="#e9b93f"/>
    <g stroke="#f6d76a" stroke-width="1.4" stroke-linecap="round">
      <path d="M14 140 q2 -10 1 -16 M22 140 q0 -10 2 -16 M30 140 q2 -9 0 -14 M62 140 q-1 -10 2 -16 M70 140 q2 -10 0 -15 M78 140 q0 -9 2 -14"/>
    </g>
    <rect x="30" y="94" width="42" height="20" rx="8" fill="#d9526f"/>
    <rect x="26" y="104" width="50" height="18" rx="7" fill="#c9467a"/>
    <path d="M36 72 Q48 62 60 72 L66 110 H30 Z" fill="#f3d7e4" stroke="#c9467a" stroke-width="1"/>
    <path d="M40 80 h16 M36 94 h24" stroke="#d9526f" stroke-width="1.2" opacity="0.7"/>
    <circle cx="48" cy="60" r="6.4" fill="#f1c9a5"/>
    <path d="M41 58 q7 -9 14 0 q-7 -4 -14 0 Z" fill="#8a5a2a"/>
    ${star(44,44,3,1.3,4,"#ffe38a")}${star(48,42,3.4,1.5,4,"#ffe38a")}${star(52,44,3,1.3,4,"#ffe38a")}${star(48,47,2.4,1,4,"#ffd76e")}
    <path d="M42 51 q6 -3 12 0" stroke="#f2cf84" stroke-width="2" fill="none"/>
    <path d="M58 76 L72 44" stroke="#f2cf84" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="73" cy="42" r="4.4" fill="#ffd76e" stroke="#8a5a1a" stroke-width="1"/>
    <path d="M60 78 Q68 74 72 66" stroke="#f1c9a5" stroke-width="3" fill="none" stroke-linecap="round"/>
    <g transform="translate(76 112)">
      <path d="M0 -12 C8 -12 10 -6 10 0 C10 8 2 12 0 14 C-2 12 -10 8 -10 0 C-10 -6 -8 -12 0 -12 Z" fill="#ffd0dc" stroke="#c9467a" stroke-width="1.4"/>
      <circle cx="0" cy="-1" r="3.4" fill="none" stroke="#c9467a" stroke-width="1.4"/>
      <path d="M0 2.4 V8 M-3 5 H3" stroke="#c9467a" stroke-width="1.4"/>
    </g>
    ${sparkle(18,50,3,"#fff3c9")}${sparkle(70,30,2.4,"#fff3c9")}
  `;

  ART[4] = `
    <path d="M6 142 V100 L22 72 L34 92 L48 66 L62 94 L74 78 L90 98 V142 Z" fill="#a85a3a"/>
    <path d="M22 72 L27 82 L22 86 L17 82 Z M48 66 L54 78 L48 82 L42 78 Z M74 78 L79 86 L74 90 L69 86 Z" fill="#d98a5a"/>
    <rect x="26" y="44" width="44" height="92" rx="5" fill="#8a8fa8" stroke="#5c617c" stroke-width="1.4"/>
    <rect x="32" y="52" width="32" height="76" rx="4" fill="#6d7391"/>
    <g fill="#c9cde0" stroke="#5c617c" stroke-width="1.1"><path d="M26 48 q-6 -4 -4 -10 q6 1 8 6 Z M70 48 q6 -4 4 -10 q-6 1 -8 6 Z M26 92 q-6 -4 -4 -10 q6 1 8 6 Z M70 92 q6 -4 4 -10 q-6 1 -8 6 Z"/></g>
    <path d="M34 74 H62 L66 124 H30 Z" fill="#9aa0b8"/>
    <path d="M36 74 L28 108 L42 118 L46 74 Z M60 74 L68 108 L54 118 L50 74 Z" fill="#c22f45"/>
    <path d="M38 86 h20 M36 100 h24" stroke="#7b819b" stroke-width="1.2"/>
    <circle cx="48" cy="62" r="6.4" fill="#f1c9a5"/>
    <path d="M42 66 q6 8 12 0 v5 q-6 4 -12 0 Z" fill="#e6e2dd"/>
    ${crown(48,56,0.62,"#f2cf84","#8a5a1a","#c9467a")}
    <path d="M64 116 V62" stroke="#f2cf84" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M64 46 a5 6 0 1 1 0.1 0 Z M56 56 H72" fill="none" stroke="#f2cf84" stroke-width="2.4"/>
    <path d="M60 86 Q68 80 66 70" stroke="#9aa0b8" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M34 86 Q26 80 30 72" stroke="#9aa0b8" stroke-width="4" stroke-linecap="round" fill="none"/>
    <circle cx="29" cy="68" r="6" fill="#ffd76e" stroke="#8a5a1a" stroke-width="1.2"/>
    <path d="M24 66 q5 4 10 0" stroke="#fff3c9" stroke-width="1" fill="none"/>
    ${sparkle(16,40,2.6,"#ffe7a0")}
  `;

  ART[5] = `
    <rect x="6" y="20" width="84" height="122" fill="#3a2a5c"/>
    <rect x="10" y="30" width="13" height="104" fill="#6d7190"/><rect x="73" y="30" width="13" height="104" fill="#6d7190"/>
    <rect x="8" y="27" width="17" height="5" rx="1.5" fill="#8a8fae"/><rect x="71" y="27" width="17" height="5" rx="1.5" fill="#8a8fae"/>
    <rect x="28" y="46" width="40" height="86" rx="5" fill="#8a8fae" stroke="#5c617c" stroke-width="1.3"/>
    <rect x="33" y="52" width="30" height="72" rx="4" fill="#a4a9c4"/>
    <path d="M36 72 H60 L64 124 H32 Z" fill="#c22f45"/>
    <path d="M40 86 h16 M38 100 h20" stroke="#f2cf84" stroke-width="1.4" opacity="0.8"/>
    <circle cx="48" cy="60" r="6.2" fill="#f1c9a5"/>
    <path d="M43 64 q5 6 10 0 v4 q-5 3 -10 0 Z" fill="#e6e2dd"/>
    <g fill="#f2cf84" stroke="#8a5a1a" stroke-width="0.9"><rect x="41" y="45" width="14" height="4" rx="1.4"/><rect x="42" y="40" width="12" height="4" rx="1.4"/><path d="M41 40 L44 34 L48 39 L52 34 L55 40 Z"/></g>
    <circle cx="48" cy="33" r="1.6" fill="#fff6dc"/>
    <path d="M58 80 Q68 76 68 66" stroke="#c22f45" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M64 60 l4 -7 M68 62 l0 -8 M72 64 l-1 -7" stroke="#f1c9a5" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M30 122 V50" stroke="#f2cf84" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M24 60 H36 M25 70 H35 M26 80 H34" stroke="#f2cf84" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M38 86 Q30 84 30 76" stroke="#c22f45" stroke-width="5" stroke-linecap="round" fill="none"/>
    <g fill="#c9b8e8"><path d="M22 130 Q22 120 28 120 Q34 120 34 130 Z"/><path d="M62 130 Q62 120 68 120 Q74 120 74 130 Z"/></g>
    <circle cx="28" cy="116" r="4" fill="#f1c9a5"/><circle cx="68" cy="116" r="4" fill="#f1c9a5"/>
    <path d="M24 118 q4 -4 8 0 M64 118 q4 -4 8 0" stroke="#6b4226" stroke-width="2" fill="none"/>
    <g stroke="#f2cf84" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M42 128 L54 138 M54 128 L42 138"/></g>
    <circle cx="41" cy="127" r="2.4" fill="none" stroke="#f2cf84" stroke-width="1.6"/><circle cx="55" cy="127" r="2.4" fill="none" stroke="#9fd8ff" stroke-width="1.6"/>
  `;

  ART[6] = `
    ${sun(48,44,13,"#ffe28a",14,"#ffe28a")}
    <path d="M40 34 Q24 26 18 40 Q28 42 40 44 Z M56 34 Q72 26 78 40 Q68 42 56 44 Z" fill="#d9526f"/>
    <path d="M42 42 Q48 38 54 42 L58 62 H38 Z" fill="#7a5cc9"/>
    <circle cx="48" cy="36" r="5.6" fill="#f1c9a5"/>
    <path d="M40 56 Q28 58 22 50 M56 56 Q68 58 74 50" stroke="#7a5cc9" stroke-width="4" stroke-linecap="round" fill="none"/>
    <path d="M40 30 q8 -6 16 0" stroke="#e0a84a" stroke-width="3" fill="none"/>
    <path d="M34 104 L48 70 L62 104 Z" fill="#8a7bc4"/><path d="M43 80 L48 70 L53 80 Z" fill="#e9e4ff"/>
    <path d="M6 112 Q28 102 48 108 Q68 102 90 112 V142 H6 Z" fill="#3f8f5f"/>
    <path d="M18 122 V78" stroke="#6b4226" stroke-width="4"/>
    <g fill="#3f9a6e"><ellipse cx="18" cy="70" rx="12" ry="14"/></g>
    ${flame(14,68,0.62,"#ff8a3c","#ffe08a")}${flame(24,62,0.58,"#ff5a3c","#ffd76e")}${flame(20,78,0.5,"#ff8a3c","#ffe08a")}
    <g fill="#e0557f"><circle cx="12" cy="62" r="2.4"/><circle cx="25" cy="72" r="2.4"/></g>
    <path d="M78 122 V78" stroke="#6b4226" stroke-width="4"/>
    <g fill="#3f9a6e"><ellipse cx="76" cy="70" rx="12" ry="14"/></g>
    <path d="M74 84 q10 -6 4 -14 q-8 -4 -4 -12" fill="none" stroke="#ffd76e" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="76" cy="62" r="2.4" fill="#ff6b6b"/><circle cx="84" cy="72" r="2.4" fill="#ff6b6b"/>
    <path d="M30 92 Q36 86 42 92 L44 122 H28 Z" fill="#c9467a"/>
    <circle cx="36" cy="84" r="5" fill="#f1c9a5"/>
    <path d="M31 83 q5 -6 10 0 q-5 -2 -10 0 Z" fill="#6b4226"/>
    <path d="M56 92 Q62 86 68 92 L72 122 H52 Z" fill="#3e8fc9"/>
    <circle cx="62" cy="84" r="5" fill="#f1c9a5"/>
    <path d="M57 84 q5 -7 10 -1 l2 6 q-6 -5 -12 -1 Z" fill="#b5651d"/>
    <path d="M42 98 l6 -2 M54 98 l-6 -2" stroke="#f1c9a5" stroke-width="2.6" stroke-linecap="round"/>
    ${sparkle(70,26,2.4,"#fff3c9")}${sparkle(24,28,2.4,"#fff3c9")}
  `;

  ART[7] = `
    <rect x="6" y="20" width="84" height="28" fill="#1e2a5c"/>
    ${sparkle(16,30,2.4,"#fff3c9")}${sparkle(30,26,2,"#fff3c9")}${sparkle(48,30,2.6,"#fff3c9")}${sparkle(66,26,2,"#fff3c9")}${sparkle(80,32,2.4,"#fff3c9")}
    <path d="M6 48 H90" stroke="#f2cf84" stroke-width="1.6"/>
    <rect x="6" y="84" width="84" height="20" fill="#8a8fae"/>
    <path d="M10 84 V74 h8 v10 M30 84 V70 h10 v14 M60 84 V76 h8 v8 M76 84 V72 h8 v12" fill="#a4a9c4"/>
    <rect x="6" y="104" width="84" height="38" fill="#2f6b9a"/>
    <path d="M12 112 q8 -3 16 0 M30 116 q8 -3 16 0 M60 112 q8 -3 16 0" stroke="#9fd8ff" stroke-width="1.2" fill="none" opacity="0.7"/>
    <path d="M30 48 V96 M66 48 V96" stroke="#f2cf84" stroke-width="2"/>
    <path d="M28 96 H68 L62 122 H34 Z" fill="#6d7391" stroke="#f2cf84" stroke-width="1.4"/>
    <path d="M36 102 H60 M38 112 H58" stroke="#f2cf84" stroke-width="1.2" opacity="0.8"/>
    <circle cx="48" cy="108" r="5" fill="none" stroke="#f2cf84" stroke-width="1.2"/><path d="M48 103 l2 4 l4 0" fill="none" stroke="#f2cf84" stroke-width="1.2"/>
    <path d="M40 74 H56 L58 98 H38 Z" fill="#9aa0b8"/>
    <path d="M40 74 L36 96 M56 74 L60 96" stroke="#c22f45" stroke-width="3"/>
    <circle cx="48" cy="64" r="5.6" fill="#f1c9a5"/>
    <path d="M41 60 l14 0 l2 -6 l-4 3 l-5 -5 l-5 5 l-4 -3 Z" fill="#f2cf84"/>
    <path d="M38 68 q-3 6 0 12 M58 68 q3 6 0 12" stroke="#f2cf84" stroke-width="2.4" fill="none"/>
    <path d="M60 78 L70 58" stroke="#f2cf84" stroke-width="2.6" stroke-linecap="round"/>
    ${star(71,56,4,1.6,4,"#ffe7a0")}
    <g transform="translate(22 124)">
      <path d="M-12 8 Q-12 -6 0 -6 Q10 -6 12 2 L18 4 Q20 10 14 10 H-12 Z" fill="#2a2438"/>
      <circle cx="-4" cy="-6" r="6" fill="#2a2438"/><path d="M-10 -10 l-4 -4 l6 2 Z M2 -10 l4 -4 l-6 2 Z" fill="#2a2438"/>
      <circle cx="-6" cy="-7" r="1.1" fill="#ffe7a0"/><circle cx="-1" cy="-7" r="1.1" fill="#ffe7a0"/>
    </g>
    <g transform="translate(70 124)">
      <path d="M-12 8 Q-12 -6 0 -6 Q10 -6 12 2 L18 4 Q20 10 14 10 H-12 Z" fill="#f6f1e6"/>
      <circle cx="-4" cy="-6" r="6" fill="#f6f1e6"/><path d="M-10 -10 l-4 -4 l6 2 Z M2 -10 l4 -4 l-6 2 Z" fill="#f6f1e6"/>
      <circle cx="-6" cy="-7" r="1.1" fill="#4b386f"/><circle cx="-1" cy="-7" r="1.1" fill="#4b386f"/>
    </g>
  `;

  ART[8] = `
    ${sun(66,40,10,"#ffe28a",12,"#ffe28a")}
    <path d="M6 142 V104 Q24 92 48 100 Q70 92 90 102 V142 Z" fill="#3f8f5f"/>
    <path d="M6 118 Q30 110 52 118 Q72 112 90 118 V142 H6 Z" fill="#2f7a4f"/>
    <path d="M36 40 c-5 -7 -14 -4 -14 1 s9 6 14 0 s14 -7 14 -1 s-9 7 -14 1 Z" fill="none" stroke="#ffe7a0" stroke-width="2.4" stroke-linecap="round"/>
    <g transform="translate(44 108)">
      <path d="M-20 6 Q-20 -10 0 -10 Q18 -10 20 2 Q22 14 8 14 H-14 Q-20 14 -20 6 Z" fill="#e09a3c"/>
      <path d="M-22 -2 q-10 2 -8 14 q8 4 12 -4 Z" fill="#b5651d"/>
      <path d="M16 -8 Q26 -14 30 -4 Q32 4 24 8 Q20 2 16 2 Z" fill="#b5651d"/>
      <circle cx="16" cy="4" r="10" fill="#e09a3c"/>
      <circle cx="20" cy="0" r="1.6" fill="#3a2a22"/><path d="M24 5 q3 2 0 4 q-3 0 -3 -2 Z" fill="#7a3a14"/>
      <path d="M-14 14 v8 M-4 14 v8 M8 14 v8 M16 14 v8" stroke="#e09a3c" stroke-width="4.4" stroke-linecap="round"/>
    </g>
    <path d="M30 72 Q36 64 42 72 L46 110 H26 Z" fill="#fffaf0" stroke="#d9c7a8" stroke-width="1"/>
    <circle cx="36" cy="64" r="5.4" fill="#f1c9a5"/>
    <path d="M31 63 q5 -7 10 0 q-5 -3 -10 0 Z" fill="#8a5a2a"/>
    <path d="M34 82 Q42 96 52 94" stroke="#f1c9a5" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M42 82 Q46 90 52 88" stroke="#f1c9a5" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M32 76 q10 24 26 14" stroke="#3f9a6e" stroke-width="2.2" fill="none" stroke-dasharray="1 4" stroke-linecap="round"/>
    <g fill="#ff8fb3"><circle cx="38" cy="86" r="2"/><circle cx="46" cy="92" r="2"/><circle cx="54" cy="94" r="2"/><circle cx="30" cy="96" r="2"/></g>
  `;

  ART[9] = `
    <rect x="6" y="20" width="84" height="122" fill="#1b2148"/>
    ${sparkle(20,34,2.4,"#fff3c9")}${sparkle(70,30,2,"#fff3c9")}${sparkle(80,60,2.4,"#fff3c9")}${sparkle(16,74,2,"#fff3c9")}
    <path d="M6 132 L28 88 L40 106 L50 92 L64 112 L74 98 L90 126 V142 H6 Z" fill="#3a4a80"/>
    <path d="M28 88 L34 98 L28 102 L22 98 Z M50 92 L55 100 L50 104 L45 100 Z M74 98 L78 104 L74 108 L70 104 Z" fill="#dfe8ff"/>
    <path d="M6 134 Q30 126 54 134 Q74 128 90 136 V142 H6 Z" fill="#5a6aa0"/>
    <path d="M40 70 Q48 62 58 70 L62 132 H36 Z" fill="#8a8fae"/>
    <path d="M40 78 Q48 74 58 78 M38 96 Q48 92 60 96" stroke="#6d7391" stroke-width="1.4" fill="none"/>
    <circle cx="49" cy="60" r="6" fill="#e8c9a8"/>
    <path d="M43 64 q6 12 12 0 q-2 10 -6 12 q-4 -2 -6 -12 Z" fill="#f2f0f5"/>
    <path d="M40 52 q9 -8 18 0 l-2 8 q-7 -4 -14 0 Z" fill="#8a8fae"/>
    <path d="M40 84 Q30 78 30 66" stroke="#8a8fae" stroke-width="5" stroke-linecap="round" fill="none"/>
    <circle cx="29" cy="60" r="13" fill="#ffe7a0" opacity="0.25"/>
    <path d="M22 54 h14 l-2 12 h-10 Z" fill="#ffe28a" stroke="#8a5a1a" stroke-width="1.2"/>
    <path d="M25 54 q4 -6 8 0" fill="none" stroke="#8a5a1a" stroke-width="1.4"/>
    ${star(29,60,3.8,1.6,6,"#fffbe8")}
    <path d="M66 128 L60 46" stroke="#c98a4a" stroke-width="3" stroke-linecap="round"/>
    <path d="M56 86 Q64 82 62 70" stroke="#8a8fae" stroke-width="5" stroke-linecap="round" fill="none"/>
  `;

  ART[10] = `
    <rect x="6" y="20" width="84" height="122" fill="#2a4a8a"/>
    ${cloud(20,40,0.55,"#dfe8ff","#9fb4e0",0.9)}${cloud(74,42,0.55,"#dfe8ff","#9fb4e0",0.9)}
    ${cloud(18,126,0.5,"#dfe8ff","#9fb4e0",0.9)}${cloud(76,124,0.5,"#dfe8ff","#9fb4e0",0.9)}
    <circle cx="48" cy="82" r="28" fill="#8a5a1a" stroke="#f2cf84" stroke-width="2.6"/>
    <circle cx="48" cy="82" r="23" fill="none" stroke="#ffd76e" stroke-width="1.6"/>
    <circle cx="48" cy="82" r="9" fill="#f2cf84" stroke="#8a5a1a" stroke-width="1.2"/>
    <g stroke="#f2cf84" stroke-width="1.8"><path d="M48 54 V73 M48 91 V110 M20 82 H39 M57 82 H76 M28 62 L42 76 M54 88 L68 102 M68 62 L54 76 M42 88 L28 102"/></g>
    <text x="48" y="61" text-anchor="middle" font-family="Georgia, serif" font-size="6.4" font-weight="700" fill="#ffe7a0">T</text>
    <text x="48" y="108" text-anchor="middle" font-family="Georgia, serif" font-size="6.4" font-weight="700" fill="#ffe7a0">A</text>
    <text x="24" y="84.4" text-anchor="middle" font-family="Georgia, serif" font-size="6.4" font-weight="700" fill="#ffe7a0">R</text>
    <text x="72" y="84.4" text-anchor="middle" font-family="Georgia, serif" font-size="6.4" font-weight="700" fill="#ffe7a0">O</text>
    <g transform="translate(48 46)">
      <path d="M-8 6 Q-8 -6 2 -6 L12 -4 Q14 4 8 6 Z" fill="#3e63c9"/>
      <circle cx="-4" cy="-6" r="5" fill="#3e63c9"/><path d="M-8 -10 l-4 -4 l6 2 Z M0 -10 l4 -4 l-6 2 Z" fill="#3e63c9"/>
      <path d="M8 2 L16 -12" stroke="#dfe6f5" stroke-width="2" stroke-linecap="round"/>
    </g>
    <path d="M24 100 q-10 8 -4 18 q6 8 12 2" fill="none" stroke="#8fd07f" stroke-width="3" stroke-linecap="round"/>
    <path d="M22 112 l6 -6 l2 4 Z" fill="#8fd07f"/>
    <g transform="translate(74 108)" fill="#2a2438">
      <path d="M-2 14 L0 -2 L6 -8 L12 -4 L8 2 L4 4 L4 14 Z"/>
      <circle cx="8" cy="-8" r="1.2" fill="#ffe7a0"/>
      <path d="M0 0 L-6 -10" stroke="#2a2438" stroke-width="2.4" stroke-linecap="round"/>
    </g>
    <g fill="#f6f1e6"><circle cx="16" cy="40" r="4"/><path d="M10 44 q6 -4 12 0 l2 6 h-16 Z"/><path d="M10 38 q-4 -8 2 -8 q4 0 4 6 Z M22 38 q4 -8 -2 -8 q-4 0 -4 6 Z" fill="#f2cf84"/></g>
    <path d="M70 36 q10 -6 14 4 q-8 2 -14 -4 Z M72 48 q8 4 14 -2 q-6 -6 -14 2 Z" fill="#ffe7a0"/>
    <g fill="#d9a05a"><path d="M10 126 q6 -8 14 -6 l6 8 h-20 Z"/><path d="M8 122 q-2 -6 4 -6 M14 120 l-2 -6" stroke="#f2cf84" stroke-width="1.6"/></g>
    <g transform="translate(72 122)"><circle cx="4" cy="-2" r="6" fill="#f2cf84"/><path d="M0 -6 q-6 -8 -2 -10 q4 0 4 8 Z M8 -6 q6 -8 2 -10 q-4 0 -4 8 Z" fill="#e09a3c"/><circle cx="2" cy="-2" r="1" fill="#3a2a22"/><circle cx="7" cy="-2" r="1" fill="#3a2a22"/></g>
  `;

  ART[11] = `
    <rect x="6" y="20" width="84" height="122" fill="#2a3a6a"/>
    <rect x="10" y="30" width="12" height="104" fill="#8a8fae"/><rect x="74" y="30" width="12" height="104" fill="#8a8fae"/>
    <path d="M22 30 H74 V76 Q60 84 48 74 Q36 84 22 76 Z" fill="#c22f45" opacity="0.85"/>
    <path d="M48 30 V74" stroke="#8a1f30" stroke-width="1.4"/>
    <rect x="34" y="60" width="28" height="72" rx="4" fill="#6d7391"/>
    <path d="M36 74 H60 L64 126 H32 Z" fill="#5a3a9a"/>
    <path d="M36 74 L30 110 L42 118 L46 74 Z M60 74 L66 110 L54 118 L50 74 Z" fill="#c22f45"/>
    <path d="M40 90 h16 M38 104 h20" stroke="#f2cf84" stroke-width="1.3" opacity="0.8"/>
    <circle cx="48" cy="64" r="6" fill="#f1c9a5"/>
    <rect x="41" y="54" width="14" height="4" rx="1" fill="#f2cf84"/>
    ${crown(48,54,0.55,"#f2cf84","#8a5a1a","#c9467a")}
    ${sword(66,84,40,0,"#eef2ff","#f2cf84",1)}
    <path d="M58 82 Q64 84 66 84" stroke="#5a3a9a" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M34 82 L22 56" stroke="#5a3a9a" stroke-width="5" stroke-linecap="round" fill="none"/>
    <g transform="translate(22 62)">
      <path d="M-16 -6 H16" stroke="#f2cf84" stroke-width="2"/>
      <path d="M-16 -6 L-16 0 M16 -6 L16 0" stroke="#f2cf84" stroke-width="1.2"/>
      <path d="M-22 8 Q-16 0 -10 8 Z M10 8 Q16 0 22 8 Z" fill="#ffd76e" stroke="#8a5a1a" stroke-width="1"/>
      <path d="M0 -10 V14" stroke="#f2cf84" stroke-width="2"/>
      <path d="M-8 14 H8" stroke="#f2cf84" stroke-width="2"/>
    </g>
    ${sparkle(48,36,2.4,"#fff3c9")}
  `;

  ART[12] = `
    <rect x="6" y="20" width="84" height="122" fill="#2f3f6e"/>
    <rect x="10" y="38" width="76" height="6" rx="2" fill="#8a5a34" stroke="#5d3a1e" stroke-width="1"/>
    <rect x="44" y="38" width="8" height="104" fill="#8a5a34" stroke="#5d3a1e" stroke-width="1"/>
    <path d="M12 34 q6 4 0 14 M84 34 q-6 4 0 14" stroke="#3f9a6e" stroke-width="2.4" fill="none"/>
    <circle cx="48" cy="100" r="12" fill="#ffe7a0" opacity="0.3"/>
    <circle cx="48" cy="100" r="12" fill="none" stroke="#ffe7a0" stroke-width="1.4"/>
    <path d="M48 44 V70" stroke="#c9467a" stroke-width="5" stroke-linecap="round"/>
    <path d="M48 70 L56 82 L52 94" stroke="#c9467a" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M38 82 Q48 72 58 82 L56 94 H40 Z" fill="#3e63c9"/>
    <path d="M40 80 Q30 78 26 88 M56 80 Q66 78 70 88" stroke="#3e63c9" stroke-width="4.4" stroke-linecap="round" fill="none"/>
    <circle cx="48" cy="98" r="5.4" fill="#f1c9a5"/>
    <path d="M43 98 q5 6 10 0" stroke="#e0a84a" stroke-width="2.4" fill="none"/>
    <circle cx="48" cy="44" r="2.4" fill="#f2cf84"/>
    ${sparkle(20,58,2.4,"#fff3c9")}${sparkle(76,56,2.4,"#fff3c9")}${sparkle(16,116,2,"#fff3c9")}${sparkle(78,120,2,"#fff3c9")}
  `;

  ART[13] = `
    <rect x="6" y="20" width="84" height="70" fill="#2a2448"/>
    ${sun(70,86,9,"#ffd76e",0)}
    <rect x="58" y="70" width="8" height="26" fill="#4a4460"/><rect x="78" y="72" width="8" height="24" fill="#4a4460"/>
    <path d="M58 70 h8 v-4 h-8 Z M78 72 h8 v-4 h-8 Z" fill="#4a4460"/>
    <path d="M6 96 H90 V142 H6 Z" fill="#3a6a8a"/>
    <path d="M6 100 q14 -4 28 0 t28 0 t28 0" stroke="#9fd8ff" stroke-width="1.2" fill="none" opacity="0.6"/>
    ${horse(46,94,0.92,"#f6f1e6","#c9c0d8","#2a2438",null)}
    <path d="M40 62 H54 L58 92 H38 Z" fill="#22203a" stroke="#f2cf84" stroke-width="1"/>
    <circle cx="47" cy="54" r="5.4" fill="#c9c0d8"/>
    <path d="M42 52 q5 -6 10 0 l1 -5 q-6 -3 -12 0 Z" fill="#22203a"/>
    <path d="M30 36 V104" stroke="#c98a4a" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M30 38 H56 V62 H30 Z" fill="#1a1830" stroke="#f2cf84" stroke-width="1"/>
    <circle cx="43" cy="50" r="6" fill="#f6f1e6"/><circle cx="43" cy="50" r="2" fill="#d9526f"/>
    <path d="M36 76 Q28 80 30 92" stroke="#22203a" stroke-width="4.4" stroke-linecap="round" fill="none"/>
    <path d="M10 132 Q18 124 28 130 L38 138 H20 Z" fill="#c9b8e8"/>
    <circle cx="12" cy="128" r="4" fill="#f1c9a5"/>
    <path d="M64 134 Q72 128 82 134 L88 140 H62 Z" fill="#d9526f"/>
    <circle cx="76" cy="128" r="4" fill="#ffe7a0"/>
    <path d="M60 128 l4 -6 l4 4" stroke="#ffe7a0" stroke-width="1.6" fill="none"/>
  `;

  ART[14] = `
    <rect x="6" y="20" width="84" height="122" fill="#2f5a8a"/>
    ${sun(72,44,8,"#ffe28a",10,"#ffe28a")}
    <path d="M6 98 L24 74 L34 88 L48 70 L66 94 L76 82 L90 98 V142 H6 Z" fill="#5a7ab0"/>
    <path d="M48 70 L53 80 L48 84 L43 80 Z M24 74 L28 82 L24 86 L20 82 Z" fill="#dfe8ff"/>
    <path d="M6 116 Q20 108 36 116 V142 H6 Z" fill="#3a8ab8"/>
    <path d="M36 142 V118 Q56 110 72 118 Q82 114 90 118 V142 Z" fill="#3f8f5f"/>
    <g fill="#8f7fd8"><ellipse cx="16" cy="104" rx="2.4" ry="5"/><ellipse cx="76" cy="110" rx="2.4" ry="5"/><ellipse cx="84" cy="116" rx="2.4" ry="5"/></g>
    <path d="M16 109 v10 M76 115 v10 M84 121 v8" stroke="#3f9a6e" stroke-width="2"/>
    <path d="M38 58 Q18 44 12 58 Q24 64 38 68 Z M58 58 Q78 44 84 58 Q72 64 58 68 Z" fill="#c22f45"/>
    <path d="M38 66 Q48 58 58 66 L64 120 H32 Z" fill="#fffaf0" stroke="#d9c7a8" stroke-width="1"/>
    <path d="M40 80 h16 M38 100 h20" stroke="#c9467a" stroke-width="1.2" opacity="0.7"/>
    <circle cx="48" cy="54" r="6" fill="#f1c9a5"/>
    <path d="M42 52 q6 -8 12 0 q-6 -3 -12 0 Z" fill="#e0a84a"/>
    <path d="M46 46 a5 5 0 0 1 4 0" stroke="#ffe7a0" stroke-width="1.6" fill="none"/>
    <path d="M38 70 Q30 74 32 82" stroke="#fffaf0" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M58 70 Q66 74 64 84" stroke="#fffaf0" stroke-width="5" stroke-linecap="round" fill="none"/>
    ${cup(32,76,0.62,"#ffd76e","#8a5a1a")}
    ${cup(64,84,0.62,"#ffd76e","#8a5a1a")}
    <path d="M34 84 q10 4 24 8" stroke="#bfe9ff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M42 120 L38 128 M54 120 L60 126" stroke="#f1c9a5" stroke-width="3.4" stroke-linecap="round"/>
    ${sparkle(24,44,2.4,"#fff3c9")}${sparkle(48,34,2.6,"#fff3c9")}
  `;

  ART[15] = `
    <rect x="6" y="20" width="84" height="122" fill="#1e1630"/>
    <circle cx="48" cy="60" r="26" fill="#5a1e3a" opacity="0.5"/>
    <path d="M38 52 Q18 30 10 48 Q20 54 22 64 Q30 58 38 66 Z M58 52 Q78 30 86 48 Q76 54 74 64 Q66 58 58 66 Z" fill="#6b2a4a" stroke="#c9467a" stroke-width="0.8"/>
    <path d="M36 60 H60 L64 96 H32 Z" fill="#4a2a5a" stroke="#c9467a" stroke-width="1"/>
    <circle cx="48" cy="52" r="9" fill="#5a2a3a"/>
    <path d="M40 46 Q32 32 30 40 Q36 42 42 50 Z M56 46 Q64 32 66 40 Q60 42 54 50 Z" fill="#c9a35e"/>
    ${star(48,46,3,1.3,5,"#ffe7a0")}
    <circle cx="44" cy="52" r="1.6" fill="#ffe7a0"/><circle cx="52" cy="52" r="1.6" fill="#ffe7a0"/>
    <path d="M36 70 Q24 76 24 88" stroke="#4a2a5a" stroke-width="5" stroke-linecap="round" fill="none"/>
    ${flame(24,92,0.7,"#ff8a3c","#ffe08a")}
    <path d="M60 70 Q70 66 72 56" stroke="#4a2a5a" stroke-width="5" stroke-linecap="round" fill="none"/>
    <rect x="34" y="98" width="28" height="8" rx="2" fill="#3a2448" stroke="#c9467a" stroke-width="1"/>
    <circle cx="48" cy="106" r="4" fill="none" stroke="#c9a35e" stroke-width="2"/>
    <path d="M48 110 Q40 118 34 116 M48 110 Q56 118 62 116" stroke="#c9a35e" stroke-width="2" fill="none" stroke-dasharray="2 1.6"/>
    <g fill="#c9a9c9"><circle cx="30" cy="118" r="4"/><path d="M24 122 q6 -4 12 0 l2 16 h-16 Z"/><path d="M26 128 q-6 4 -4 10 M34 128 q6 4 4 10" stroke="#c9a9c9" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
    <g fill="#c9a9c9"><circle cx="66" cy="118" r="4"/><path d="M60 122 q6 -4 12 0 l2 16 h-16 Z"/><path d="M62 128 q-6 4 -4 10 M70 128 q6 4 4 10" stroke="#c9a9c9" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
    <path d="M26 134 q-4 4 0 8 M70 134 q4 4 0 8" stroke="#ff8a3c" stroke-width="2" fill="none" stroke-linecap="round"/>
  `;

  ART[16] = `
    <rect x="6" y="20" width="84" height="122" fill="#1a1a38"/>
    ${cloud(24,38,0.62,"#2f2f5a","#4a4a80")}${cloud(72,44,0.6,"#2f2f5a","#4a4a80")}
    <path d="M66 24 L52 48 L62 50 L44 78" stroke="#ffe28a" stroke-width="3.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M66 24 L52 48 L62 50 L44 78" stroke="#fffbe8" stroke-width="1.2" fill="none" stroke-linejoin="round"/>
    <path d="M34 136 L36 78 H60 L62 136 Z" fill="#7a7396" stroke="#4a4460" stroke-width="1.4"/>
    <path d="M36 78 L32 74 H64 L60 78 Z" fill="#8a83a8"/>
    <rect x="44" y="96" width="8" height="40" rx="4" fill="#2a2448"/>
    <rect x="42" y="84" width="5" height="8" fill="#ffd76e"/><rect x="53" y="84" width="5" height="8" fill="#ffd76e"/>
    <path d="M42 104 q4 -8 8 0 q-4 8 -8 0 Z" fill="#ff8a3c"/><path d="M52 120 q4 -8 8 0 q-4 8 -8 0 Z" fill="#ffd76e"/>
    <g transform="translate(64 40) rotate(38)">${crown(0,0,0.7,"#ffd76e","#8a5a1a","#c9467a")}</g>
    <g transform="translate(24 96) rotate(150)"><circle cx="0" cy="-6" r="4" fill="#f1c9a5"/><path d="M-5 0 h10 l2 14 h-14 Z" fill="#c9467a"/></g>
    <g transform="translate(74 108) rotate(-160)"><circle cx="0" cy="-6" r="4" fill="#f1c9a5"/><path d="M-5 0 h10 l2 14 h-14 Z" fill="#3e8fc9"/></g>
    <path d="M6 142 L22 116 L34 124 L48 112 L64 124 L78 114 L90 136 V142 Z" fill="#3a3660"/>
    <path d="M22 116 L28 122 M78 114 L72 122" stroke="#5a5688" stroke-width="1.4"/>
    ${sparkle(18,58,2.4,"#ffe7a0")}${sparkle(80,70,2.4,"#ffe7a0")}
  `;

  ART[17] = `
    <rect x="6" y="20" width="84" height="122" fill="#1b2a5c"/>
    <circle cx="48" cy="50" r="16" fill="#ffe7a0" opacity="0.2"/>
    ${star(48,50,13,4.4,8,"#fff3c9")}
    <circle cx="48" cy="50" r="3.4" fill="#ffd76e"/>
    ${star(22,34,4.5,1.8,8,"#fff3c9")}${star(74,36,4.5,1.8,8,"#fff3c9")}${star(16,64,3.6,1.4,8,"#fff3c9")}${star(80,64,3.6,1.4,8,"#fff3c9")}${star(30,72,3,1.2,8,"#fff3c9")}${star(66,72,3,1.2,8,"#fff3c9")}${star(48,28,3.4,1.4,8,"#fff3c9")}
    <path d="M6 122 L24 96 L40 110 L56 92 L74 108 L90 98 V142 H6 Z" fill="#2a3a72"/>
    <path d="M6 122 Q22 114 40 122 V142 H6 Z" fill="#2f7ab0"/>
    <path d="M12 128 q8 -3 16 0 M10 136 q8 -3 16 0" stroke="#9fd8ff" stroke-width="1.2" fill="none"/>
    <path d="M40 142 V124 Q60 116 78 122 L90 118 V142 Z" fill="#2f7a55"/>
    <path d="M76 122 V98" stroke="#8a5a34" stroke-width="3"/>
    <ellipse cx="77" cy="92" rx="10" ry="8" fill="#3f9a6e"/>
    <path d="M84 86 q4 -4 8 0 q-4 4 -8 0 Z" fill="#ffe7a0"/>
    <path d="M36 92 Q44 86 52 92 L58 116 H30 Z" fill="#c9467a"/>
    <circle cx="44" cy="84" r="5.2" fill="#f1c9a5"/>
    <path d="M38 84 q6 -7 12 -1 q-6 -2 -12 1 Z" fill="#e0a84a"/>
    <path d="M30 96 Q20 96 16 106" stroke="#c9467a" stroke-width="4.4" stroke-linecap="round" fill="none"/>
    <path d="M54 96 Q64 100 66 110" stroke="#c9467a" stroke-width="4.4" stroke-linecap="round" fill="none"/>
    <path d="M10 104 h10 l-2 10 h-6 Z" fill="#3e8fc9" stroke="#dff3ff" stroke-width="1"/>
    <path d="M12 114 q2 8 6 12 M16 114 q-2 8 -4 12" stroke="#9fd8ff" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M62 108 h10 l-2 10 h-6 Z" fill="#3e8fc9" stroke="#dff3ff" stroke-width="1"/>
    <path d="M66 118 q2 8 4 12 M70 118 q2 8 6 10" stroke="#9fd8ff" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    ${sparkle(84,48,2.2,"#fff3c9")}${sparkle(12,48,2.2,"#fff3c9")}
  `;

  ART[18] = `
    <rect x="6" y="20" width="84" height="122" fill="#141c48"/>
    <circle cx="48" cy="46" r="20" fill="#ffe7a0" opacity="0.16"/>
    ${crescent(51,46,19,"#ffe7a0",0)}
    <circle cx="37" cy="42" r="1.6" fill="#8a6a2a"/><path d="M34 50 q4 4 8 0" stroke="#8a6a2a" stroke-width="1.4" fill="none"/>
    ${sparkle(70,30,2.4,"#fff3c9")}${sparkle(24,32,2.4,"#fff3c9")}${sparkle(80,52,2,"#fff3c9")}${sparkle(16,54,2,"#fff3c9")}
    <g fill="#ffe7a0"><circle cx="36" cy="68" r="1.6"/><circle cx="46" cy="72" r="1.6"/><circle cx="56" cy="68" r="1.6"/><circle cx="62" cy="74" r="1.4"/></g>
    <rect x="12" y="82" width="14" height="36" fill="#6d7391"/><path d="M12 82 l7 -8 l7 8 Z" fill="#5a6080"/>
    <rect x="70" y="82" width="14" height="36" fill="#6d7391"/><path d="M70 82 l7 -8 l7 8 Z" fill="#5a6080"/>
    <rect x="17" y="90" width="4" height="6" fill="#ffd76e"/><rect x="75" y="90" width="4" height="6" fill="#ffd76e"/>
    <path d="M6 142 V118 Q30 112 48 116 Q66 112 90 118 V142 Z" fill="#2a3368"/>
    <path d="M44 142 Q42 126 46 114 Q50 106 48 100 Q46 96 48 92" stroke="#8a8fc4" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>
    <g transform="translate(30 126)">
      <path d="M-10 4 Q-10 -6 0 -6 Q8 -6 10 0 L16 2 Q18 8 12 8 H-10 Z" fill="#b8b0d8"/>
      <circle cx="8" cy="-8" r="5" fill="#b8b0d8"/><path d="M4 -12 l-2 -5 l5 3 Z M12 -12 l2 -5 l-4 3 Z" fill="#b8b0d8"/>
      <path d="M-8 8 v6 M-2 8 v6 M4 8 v6" stroke="#b8b0d8" stroke-width="2.6" stroke-linecap="round"/>
    </g>
    <g transform="translate(66 126) scale(-1 1)">
      <path d="M-10 4 Q-10 -6 0 -6 Q8 -6 10 0 L16 2 Q18 8 12 8 H-10 Z" fill="#6d6588"/>
      <circle cx="8" cy="-8" r="5" fill="#6d6588"/><path d="M4 -12 l-2 -5 l5 3 Z M12 -12 l2 -5 l-4 3 Z" fill="#6d6588"/>
      <path d="M-8 8 v6 M-2 8 v6 M4 8 v6" stroke="#6d6588" stroke-width="2.6" stroke-linecap="round"/>
    </g>
    <g transform="translate(48 136)" fill="#e0663c">
      <ellipse cx="0" cy="0" rx="6" ry="4"/><path d="M-6 -2 l-6 -4 l1 5 Z M6 -2 l6 -4 l-1 5 Z"/>
      <path d="M-2 4 v5 M2 4 v5 M-5 3 l-3 4 M5 3 l3 4" stroke="#e0663c" stroke-width="1.6" stroke-linecap="round"/>
    </g>
  `;

  ART[19] = `
    <rect x="6" y="20" width="84" height="122" fill="#3a6ab0"/>
    ${sun(48,44,14,"#ffe28a",16,"#ffe28a")}
    <circle cx="43" cy="42" r="1.6" fill="#b57a1a"/><circle cx="53" cy="42" r="1.6" fill="#b57a1a"/>
    <path d="M42 49 q6 5 12 0" stroke="#b57a1a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M6 142 V104 H90 V142 Z" fill="#5a7ab0"/>
    <g fill="#3f9a6e"><path d="M12 104 q-4 -14 0 -22 M24 104 q4 -12 0 -22 M38 104 q-2 -14 2 -22 M60 104 q2 -12 -2 -22 M74 104 q-2 -14 2 -22 M84 104 q4 -12 0 -20" stroke="#3f9a6e" stroke-width="2.4" fill="none"/></g>
    <g fill="#ffd23c" stroke="#b57a1a" stroke-width="0.8"><circle cx="12" cy="80" r="5"/><circle cx="24" cy="80" r="5"/><circle cx="39" cy="80" r="5"/><circle cx="59" cy="80" r="5"/><circle cx="75" cy="80" r="5"/><circle cx="84" cy="82" r="5"/></g>
    <g fill="#7a4a14"><circle cx="12" cy="80" r="2.2"/><circle cx="24" cy="80" r="2.2"/><circle cx="39" cy="80" r="2.2"/><circle cx="59" cy="80" r="2.2"/><circle cx="75" cy="80" r="2.2"/><circle cx="84" cy="82" r="2.2"/></g>
    ${horse(44,104,0.72,"#fffaf2","#e6e2dd","#c9467a",null)}
    <path d="M40 78 H52 L56 104 H36 Z" fill="#f6d2a8"/>
    <circle cx="46" cy="70" r="5.4" fill="#f1c9a5"/>
    <path d="M40 68 q6 -7 12 0 q-6 -2 -12 0 Z" fill="#8a5a2a"/>
    <path d="M40 84 l-6 -6" stroke="#f6d2a8" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M62 54 V92" stroke="#8a5a34" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M62 56 q12 6 22 0 q-8 8 0 16 q-12 4 -22 -2 Z" fill="#e0557f" stroke="#c22f45" stroke-width="1"/>
    ${sparkle(20,32,2.6,"#fff3c9")}${sparkle(78,30,2.6,"#fff3c9")}
  `;

  ART[20] = `
    <rect x="6" y="20" width="84" height="122" fill="#2a4a8a"/>
    ${cloud(48,44,1.0,"#dfe8ff","#9fb4e0")}
    <path d="M38 36 Q22 24 14 36 Q26 42 38 46 Z M58 36 Q74 24 82 36 Q70 42 58 46 Z" fill="#fff6dc" stroke="#c99a45" stroke-width="1"/>
    <path d="M40 40 H56 L58 62 H38 Z" fill="#c9467a"/>
    <circle cx="48" cy="34" r="6" fill="#f1c9a5"/>
    <path d="M41 32 q7 -8 14 0" stroke="#e0a84a" stroke-width="3" fill="none"/>
    <path d="M42 38 L18 62 L22 68 L46 44 Z" fill="#f2cf84" stroke="#8a5a1a" stroke-width="1"/>
    <path d="M18 62 l-6 -2 l4 10 l6 -2 Z" fill="#ffd76e"/>
    <path d="M26 56 V92 H46 V60 Z" fill="#fffaf0" stroke="#c99a45" stroke-width="1"/>
    <path d="M36 60 V90 M28 72 H44" stroke="#c22f45" stroke-width="4"/>
    <path d="M6 142 V104 Q28 96 48 102 Q68 96 90 104 V142 Z" fill="#3a6a9a"/>
    <path d="M6 112 q14 -4 28 0 t28 0 t28 0" stroke="#9fd8ff" stroke-width="1.2" fill="none" opacity="0.6"/>
    <rect x="22" y="108" width="22" height="18" rx="2" fill="#5a4a7a" stroke="#c9a35e" stroke-width="1.2"/>
    <rect x="58" y="110" width="22" height="18" rx="2" fill="#5a4a7a" stroke="#c9a35e" stroke-width="1.2"/>
    <path d="M38 104 Q42 96 46 104 L48 120 H36 Z" fill="#c9b8e8"/><circle cx="42" cy="92" r="4.4" fill="#f1c9a5"/>
    <path d="M34 104 Q28 96 26 88 M50 102 Q56 96 58 88" stroke="#c9b8e8" stroke-width="3.6" stroke-linecap="round" fill="none"/>
    <path d="M58 104 Q62 96 66 104 L68 120 H56 Z" fill="#f6d2a8"/><circle cx="62" cy="92" r="4.4" fill="#f1c9a5"/>
    <path d="M54 104 Q48 98 46 90 M70 104 Q76 96 78 88" stroke="#f6d2a8" stroke-width="3.6" stroke-linecap="round" fill="none"/>
    ${sparkle(20,28,2.4,"#fff3c9")}${sparkle(78,28,2.4,"#fff3c9")}
  `;

  ART[21] = `
    <rect x="6" y="20" width="84" height="122" fill="#3a3a8a"/>
    ${cloud(20,36,0.5,"#e6dcff","#a99cd8",0.9)}${cloud(76,36,0.5,"#e6dcff","#a99cd8",0.9)}${cloud(18,128,0.5,"#e6dcff","#a99cd8",0.9)}${cloud(78,128,0.5,"#e6dcff","#a99cd8",0.9)}
    <ellipse cx="48" cy="82" rx="26" ry="34" fill="none" stroke="#3f9a6e" stroke-width="8"/>
    <ellipse cx="48" cy="82" rx="26" ry="34" fill="none" stroke="#8fd07f" stroke-width="2.4" stroke-dasharray="4 5"/>
    <path d="M44 48 L40 40 H52 L48 48 Z" fill="#c9467a"/><path d="M44 116 L40 124 H52 L48 116 Z" fill="#c9467a"/>
    <path d="M42 74 H54 L58 102 H38 Z" fill="#f6d2a8"/>
    <path d="M42 78 L30 70 M54 78 L66 72" stroke="#f6d2a8" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M30 70 L26 60 M66 72 L70 60" stroke="#c9467a" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="48" cy="66" r="5" fill="#f1c9a5"/>
    <path d="M43 64 q5 -6 10 0" stroke="#8a5a2a" stroke-width="2" fill="none"/>
    <path d="M44 102 L40 110 M52 102 L56 110" stroke="#f6d2a8" stroke-width="3.2" stroke-linecap="round"/>
    <g fill="#f6f1e6"><circle cx="14" cy="38" r="3.6"/><path d="M9 42 q5 -4 10 0 l2 6 h-14 Z"/><path d="M9 36 q-4 -8 2 -8 q4 0 4 6 Z M19 36 q4 -8 -2 -8 q-4 0 -4 6 Z" fill="#f2cf84"/></g>
    <path d="M72 32 q10 -6 14 4 q-8 2 -14 -4 Z M74 44 q8 4 14 -2 q-6 -6 -14 2 Z" fill="#ffe7a0"/>
    <g fill="#d9a05a"><path d="M8 130 q6 -8 14 -6 l6 8 h-20 Z"/><path d="M6 126 q-2 -6 4 -6 M12 124 l-2 -6" stroke="#f2cf84" stroke-width="1.6"/></g>
    <g transform="translate(74 128)"><circle cx="4" cy="-2" r="5" fill="#f2cf84"/><path d="M0 -6 q-6 -8 -2 -10 q4 0 4 8 Z M8 -6 q6 -8 2 -10 q-4 0 -4 8 Z" fill="#e09a3c"/></g>
  `;

  /* ===== 완드 (불 · 행동) 22~35 ===== */
  ART[22] = `
    <path d="M6 142 V112 Q24 102 46 110 Q68 102 90 112 V142 Z" fill="#3f6b4a"/>
    <path d="M6 126 Q28 118 50 124 Q72 118 90 126 V142 H6 Z" fill="#2f5a3c"/>
    <path d="M64 108 L74 96 L84 108 Z" fill="#8a7bc4"/>
    <rect x="68" y="88" width="12" height="14" fill="#c9b8e8"/><path d="M68 88 h3 v-4 h3 v4 h3 v-4 h3 v4 h0" fill="#c9b8e8"/>
    <path d="M44 112 Q54 120 48 142 H60 Q62 122 52 112 Z" fill="#5aa3d0" opacity="0.7"/>
    ${cloud(26,56,0.8,"#fff2d8","#e0b880")}
    <path d="M34 58 Q44 54 52 60 L56 64 L52 68 Q44 64 34 66 Z" fill="#f1c9a5"/>
    <path d="M52 60 l4 -4 M54 63 l5 -1 M53 66 l4 1" stroke="#c99a7a" stroke-width="1.2" stroke-linecap="round"/>
    ${wand(46,70,66,30,"#c98a4a","#8fd07f",3.2)}
    <path d="M60 44 q8 -8 14 -2 q-6 6 -14 2 Z M66 34 q-8 -4 -6 -12 q8 2 6 12 Z M74 40 q8 2 8 10 q-8 0 -8 -10 Z" fill="#8fd07f"/>
    <path d="M30 84 q4 -4 8 0 q-4 4 -8 0 Z M70 84 q4 -4 8 0 q-4 4 -8 0 Z M40 96 q4 -4 8 0 q-4 4 -8 0 Z" fill="#8fd07f" opacity="0.9"/>
    ${sparkle(20,34,2.6,"#fff3c9")}${sparkle(80,52,2.4,"#fff3c9")}
  `;

  ART[23] = `
    <rect x="6" y="20" width="84" height="122" fill="#6b2a28"/>
    ${sun(70,44,8,"#ffd76e",0)}
    <path d="M6 112 Q30 104 52 110 Q72 104 90 112 V142 H6 Z" fill="#3a6a8a"/>
    <path d="M6 120 q14 -3 28 0 t28 0 t28 0" stroke="#9fd8ff" stroke-width="1.2" fill="none" opacity="0.6"/>
    <path d="M6 142 V96 H40 V82 h6 v6 h10 v-6 h6 V96 h28 V142 Z" fill="#8a5a4a"/>
    <rect x="6" y="88" width="34" height="8" fill="#a86a52"/>
    <path d="M6 112 H90 M6 126 H90" stroke="#6e4436" stroke-width="1.2" opacity="0.7"/>
    ${wand(22,116,22,66,"#c98a4a","#8fd07f",2.6)}
    <path d="M46 78 Q54 72 62 78 L66 108 H42 Z" fill="#c9467a"/>
    <path d="M56 78 L68 86 L64 94" fill="#c9467a"/>
    <circle cx="54" cy="70" r="5.4" fill="#f1c9a5"/>
    <path d="M48 68 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#5a3a22"/>
    <path d="M60 82 Q66 88 66 96" stroke="#c9467a" stroke-width="4.4" stroke-linecap="round" fill="none"/>
    <circle cx="68" cy="94" r="5" fill="#3e8fc9" stroke="#ffd76e" stroke-width="1.2"/>
    <path d="M63 94 H73 M68 89 Q71 94 68 99 Q65 94 68 89 Z" fill="none" stroke="#ffd76e" stroke-width="0.8"/>
    ${wand(72,110,76,66,"#c98a4a","#8fd07f",2.6)}
    <path d="M14 104 l6 -6 l4 6 l-4 6 Z" fill="#ff8fb3"/><path d="M34 104 l-6 -6 l-4 6 l4 6 Z" fill="#fff6dc"/>
  `;

  ART[24] = `
    <rect x="6" y="20" width="84" height="122" fill="#8a3a2a"/>
    ${sun(66,42,9,"#ffd76e",10,"#ffd76e")}
    <path d="M6 92 H90 V112 H6 Z" fill="#e0a04a"/>
    <path d="M6 100 q10 -3 20 0 t20 0 t20 0 t20 0" stroke="#fff1c4" stroke-width="1.2" fill="none" opacity="0.7"/>
    <g fill="#fff6dc"><path d="M26 92 l4 -8 l4 8 Z M46 90 l5 -9 l5 9 Z M68 92 l4 -7 l4 7 Z"/></g>
    <path d="M22 94 h14 M42 92 h18 M64 94 h16" stroke="#8a3a2a" stroke-width="1.6"/>
    <path d="M6 142 V112 Q30 104 54 112 Q74 106 90 114 V142 Z" fill="#7a3a20"/>
    <path d="M6 126 Q30 118 56 126 Q74 122 90 128 V142 H6 Z" fill="#5a2a18"/>
    ${wand(56,128,58,62,"#e0a04a","#8fd07f",2.8)}
    ${wand(68,130,68,56,"#e0a04a","#8fd07f",2.8)}
    ${wand(80,128,78,62,"#e0a04a","#8fd07f",2.8)}
    <path d="M22 84 Q32 78 40 84 L44 118 H18 Z" fill="#c9467a"/>
    <path d="M32 84 L44 92 L40 100" fill="#c9467a"/>
    <circle cx="31" cy="74" r="5.4" fill="#f1c9a5"/>
    <path d="M25 72 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#5a3a22"/>
    <path d="M22 104 L22 122 M38 104 L38 122" stroke="#5a3a22" stroke-width="4.4" stroke-linecap="round"/>
    ${sparkle(20,38,2.4,"#fff3c9")}
  `;

  ART[25] = `
    <rect x="6" y="20" width="84" height="122" fill="#8a3a2a"/>
    <rect x="36" y="72" width="24" height="28" fill="#e0c9a8"/><path d="M36 72 h5 v-5 h4 v5 h6 v-5 h4 v5 h5 Z" fill="#e0c9a8"/>
    <rect x="44" y="84" width="8" height="16" rx="4" fill="#7a4a20"/>
    <path d="M24 100 L32 84 L40 100 Z M56 100 L64 84 L72 100 Z" fill="#c9a35e"/>
    <path d="M6 142 V108 Q30 100 54 108 Q74 102 90 110 V142 Z" fill="#3f7a4a"/>
    ${wand(16,132,18,44,"#e0a04a","#8fd07f",2.8)}
    ${wand(80,132,78,44,"#e0a04a","#8fd07f",2.8)}
    ${wand(30,132,32,56,"#e0a04a","#8fd07f",2.6)}
    ${wand(66,132,64,56,"#e0a04a","#8fd07f",2.6)}
    <path d="M18 52 Q48 70 78 52" stroke="#3f9a6e" stroke-width="3" fill="none"/>
    <path d="M18 52 Q48 56 78 52" stroke="#3f9a6e" stroke-width="2.4" fill="none" stroke-dasharray="2 3"/>
    <g fill="#ffd76e"><circle cx="30" cy="56" r="3"/><circle cx="42" cy="61" r="3"/><circle cx="54" cy="61" r="3"/><circle cx="66" cy="56" r="3"/></g>
    <g fill="#ff8fb3"><circle cx="24" cy="48" r="2.4"/><circle cx="48" cy="56" r="2.4"/><circle cx="72" cy="48" r="2.4"/></g>
    <path d="M34 98 Q40 92 46 98 L48 124 H32 Z" fill="#d9526f"/>
    <circle cx="40" cy="90" r="5" fill="#f1c9a5"/>
    <path d="M44 100 L54 84" stroke="#f1c9a5" stroke-width="3" stroke-linecap="round"/>
    <path d="M54 84 q-4 -6 2 -8 q4 2 2 8 Z" fill="#ffd76e"/>
    <path d="M54 98 Q60 92 66 98 L68 124 H52 Z" fill="#e09a3c"/>
    <circle cx="60" cy="90" r="5" fill="#f1c9a5"/>
    <path d="M56 100 L46 84" stroke="#f1c9a5" stroke-width="3" stroke-linecap="round"/>
    <path d="M46 84 q4 -6 -2 -8 q-4 2 -2 8 Z" fill="#ff8fb3"/>
    ${sparkle(48,30,2.6,"#fff3c9")}${sparkle(24,36,2.2,"#fff3c9")}${sparkle(72,36,2.2,"#fff3c9")}
  `;

  ART[26] = `
    <rect x="6" y="20" width="84" height="122" fill="#8a3a2a"/>
    <path d="M6 142 V110 Q30 102 54 110 Q74 104 90 112 V142 Z" fill="#4a7a52"/>
    ${person(18, 92, 0.62, "#3e8fc9", "#f1c9a5", "#5a3a22", "up")}
    ${person(34, 86, 0.62, "#e09a3c", "#f1c9a5", "#8a5a2a", "upL")}
    ${person(50, 82, 0.62, "#c9467a", "#f1c9a5", "#3a2a22", "up")}
    ${person(64, 88, 0.62, "#5a9a6e", "#f1c9a5", "#b5651d", "upL")}
    ${person(78, 94, 0.62, "#8a6cc9", "#f1c9a5", "#5a3a22", "up")}
    ${wand(10, 96, 40, 34, "#e0a04a", "#8fd07f", 2.4)}
    ${wand(24, 100, 44, 30, "#d98a4a", "#8fd07f", 2.4)}
    ${wand(86, 96, 56, 34, "#e0a04a", "#8fd07f", 2.4)}
    ${wand(74, 100, 54, 30, "#d98a4a", "#8fd07f", 2.4)}
    ${wand(50, 96, 50, 28, "#c98a4a", "#8fd07f", 2.4)}
    ${sparkle(24,44,2.2,"#fff3c9")}${sparkle(72,44,2.2,"#fff3c9")}
  `;

  ART[27] = `
    <rect x="6" y="20" width="84" height="122" fill="#8a3a2a"/>
    ${sun(70,42,8,"#ffd76e",0)}
    <path d="M6 142 V114 Q30 106 54 114 Q74 108 90 116 V142 Z" fill="#4a7a52"/>
    ${wand(14, 98, 16, 54, "#e0a04a", "#8fd07f", 2.2)}
    ${wand(22, 94, 24, 46, "#d98a4a", "#8fd07f", 2.2)}
    ${wand(76, 98, 78, 50, "#e0a04a", "#8fd07f", 2.2)}
    ${wand(85, 102, 87, 56, "#d98a4a", "#8fd07f", 2.2)}
    ${wand(66, 78, 70, 34, "#e0a04a", "#8fd07f", 2.2)}
    ${person(14, 104, 0.5, "#e09a3c", "#f1c9a5", "#5a3a22")}
    ${person(80, 104, 0.5, "#c9467a", "#f1c9a5", "#3a2a22")}
    ${horse(44, 100, 0.86, "#fffaf2", "#e6e2dd", "#c9467a", null)}
    <path d="M36 62 H50 L54 92 H34 Z" fill="#e09a3c"/>
    <circle cx="43" cy="54" r="5.2" fill="#f1c9a5"/>
    <path d="M37 52 q6 -7 12 0 q-6 -2 -12 0 Z" fill="#5a3a22"/>
    <path d="M50 66 L62 56" stroke="#f1c9a5" stroke-width="3" stroke-linecap="round"/>
    ${wand(56, 90, 68, 28, "#e0a04a", "#8fd07f", 2.8)}
    <circle cx="63" cy="52" r="9" fill="none" stroke="#3f9a6e" stroke-width="3.4"/>
    <path d="M56 46 q8 -6 14 2" stroke="#ffd76e" stroke-width="2" fill="none"/>
    <path d="M60 68 q6 -4 10 4 q-8 2 -10 -4 Z" fill="#c9467a"/>
    ${sparkle(24,40,2.4,"#fff3c9")}${sparkle(82,34,2.2,"#fff3c9")}
  `;

  ART[28] = `
    <rect x="6" y="20" width="84" height="122" fill="#8a3a2a"/>
    ${sun(68,40,8,"#ffd76e",8,"#ffd76e")}
    <path d="M6 142 V116 L30 92 L48 108 L66 94 L90 112 V142 Z" fill="#4a7a52"/>
    <path d="M6 126 Q30 118 54 126 Q74 120 90 128 V142 H6 Z" fill="#3a6a44"/>
    <path d="M36 70 Q44 64 52 70 L56 104 H32 Z" fill="#3e8fc9"/>
    <circle cx="44" cy="62" r="5.4" fill="#f1c9a5"/>
    <path d="M38 60 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#8a5a2a"/>
    <path d="M36 108 L34 122 M52 108 L54 122" stroke="#5a3a22" stroke-width="4.4" stroke-linecap="round"/>
    ${wand(36, 80, 66, 112, "#e0a04a", "#8fd07f", 2.8)}
    ${wand(54, 132, 58, 84, "#d98a4a", "#8fd07f", 2.6)}
    ${wand(64, 134, 68, 80, "#d98a4a", "#8fd07f", 2.6)}
    ${wand(72, 132, 78, 86, "#d98a4a", "#8fd07f", 2.6)}
    ${wand(46, 136, 40, 96, "#d98a4a", "#8fd07f", 2.6)}
    ${wand(58, 118, 46, 82, "#c98a4a", "#8fd07f", 2.6)}
    ${wand(70, 120, 62, 86, "#c98a4a", "#8fd07f", 2.6)}
  `;

  ART[29] = `
    <rect x="6" y="20" width="84" height="122" fill="#9a4a2a"/>
    <path d="M6 142 V116 Q30 104 54 114 Q74 106 90 116 V142 Z" fill="#4a7a52"/>
    <path d="M54 114 Q62 126 54 142 H66 Q72 126 64 114 Z" fill="#5aa3d0" opacity="0.85"/>
    <path d="M6 126 Q30 120 54 126" stroke="#3a6a44" stroke-width="2" fill="none"/>
    ${wand(12, 44, 44, 62, "#e0a04a", "#8fd07f", 2.4)}
    ${wand(22, 34, 54, 52, "#e0a04a", "#8fd07f", 2.4)}
    ${wand(32, 26, 64, 44, "#e0a04a", "#8fd07f", 2.4)}
    ${wand(44, 22, 76, 40, "#e0a04a", "#8fd07f", 2.4)}
    ${wand(16, 62, 48, 80, "#d98a4a", "#8fd07f", 2.4)}
    ${wand(28, 48, 60, 66, "#d98a4a", "#8fd07f", 2.4)}
    ${wand(40, 40, 72, 58, "#d98a4a", "#8fd07f", 2.4)}
    ${wand(52, 32, 84, 50, "#d98a4a", "#8fd07f", 2.4)}
    <path d="M10 54 h10 M24 42 h10 M38 32 h10 M58 80 h10" stroke="#fff1c4" stroke-width="1.2" opacity="0.7" stroke-linecap="round"/>
  `;

  ART[30] = `
    <rect x="6" y="20" width="84" height="122" fill="#8a3a2a"/>
    ${sun(66,38,8,"#ffd76e",0)}
    <path d="M6 142 V114 Q30 106 54 114 Q74 108 90 116 V142 Z" fill="#4a7a52"/>
    ${wand(54, 128, 54, 60, "#d98a4a", "#8fd07f", 2.4)}
    ${wand(62, 128, 62, 56, "#d98a4a", "#8fd07f", 2.4)}
    ${wand(70, 128, 70, 60, "#d98a4a", "#8fd07f", 2.4)}
    ${wand(78, 128, 78, 58, "#d98a4a", "#8fd07f", 2.4)}
    ${wand(58, 128, 58, 70, "#c98a4a", "#8fd07f", 2.2)}
    ${wand(66, 128, 66, 68, "#c98a4a", "#8fd07f", 2.2)}
    ${wand(74, 128, 74, 70, "#c98a4a", "#8fd07f", 2.2)}
    ${wand(82, 128, 82, 68, "#c98a4a", "#8fd07f", 2.2)}
    <path d="M22 76 Q32 68 42 76 L46 124 H18 Z" fill="#5a9a6e"/>
    <circle cx="32" cy="66" r="6" fill="#fff6dc"/>
    <path d="M27 62 q5 -5 10 0 M28 68 h8" stroke="#d9c7a8" stroke-width="1.4"/>
    <path d="M36 84 L48 72" stroke="#5a9a6e" stroke-width="4.4" stroke-linecap="round"/>
    ${wand(48, 128, 46, 48, "#e0a04a", "#8fd07f", 2.8)}
    <path d="M24 108 l4 16 M38 108 l-2 16" stroke="#3a2a22" stroke-width="3.4" stroke-linecap="round"/>
  `;

  ART[31] = `
    <rect x="6" y="20" width="84" height="122" fill="#8a3a2a"/>
    ${sun(16,36,7,"#ffd76e",0)}
    <path d="M6 142 V112 Q30 104 54 112 Q74 106 90 114 V142 Z" fill="#4a7a52"/>
    <rect x="64" y="92" width="22" height="20" fill="#e0c9a8"/><path d="M64 92 l11 -10 l11 10 Z" fill="#c9467a"/>
    <rect x="72" y="102" width="6" height="10" fill="#7a4a20"/>
    <path d="M28 74 Q38 66 48 74 L52 108 H24 Z" fill="#c9467a"/>
    <circle cx="42" cy="64" r="5.4" fill="#f1c9a5"/>
    <path d="M36 62 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#5a3a22"/>
    <path d="M28 108 L26 122 M46 108 L48 122" stroke="#5a3a22" stroke-width="4.4" stroke-linecap="round"/>
    ${wand(54, 96, 20, 44, "#e0a04a", "#8fd07f", 2.2)}
    ${wand(58, 96, 26, 36, "#d98a4a", "#8fd07f", 2.2)}
    ${wand(56, 98, 34, 34, "#e0a04a", "#8fd07f", 2.2)}
    ${wand(58, 98, 40, 30, "#d98a4a", "#8fd07f", 2.2)}
    ${wand(54, 94, 14, 52, "#e0a04a", "#8fd07f", 2.2)}
    ${wand(52, 98, 22, 56, "#d98a4a", "#8fd07f", 2.2)}
    ${wand(56, 94, 30, 42, "#e0a04a", "#8fd07f", 2.2)}
    ${wand(54, 100, 26, 64, "#d98a4a", "#8fd07f", 2.2)}
    ${wand(58, 100, 36, 50, "#e0a04a", "#8fd07f", 2.2)}
    ${wand(52, 96, 18, 62, "#d98a4a", "#8fd07f", 2.2)}
    <path d="M36 82 Q46 78 52 86" stroke="#f1c9a5" stroke-width="3" fill="none" stroke-linecap="round"/>
  `;

  ART[32] = `
    <rect x="6" y="20" width="84" height="122" fill="#c98a3a"/>
    <path d="M6 112 Q22 86 42 98 L44 112 Z" fill="#e0b05a"/>
    <path d="M44 112 Q64 92 90 100 V112 Z" fill="#d9a04a"/>
    <path d="M6 142 V112 H90 V142 Z" fill="#c9903a"/>
    <path d="M6 120 q20 -4 40 0 t44 0" stroke="#a86a2a" stroke-width="1.4" fill="none"/>
    <path d="M56 112 L70 88 L84 112 Z" fill="#a85a3a"/><path d="M70 88 L70 112 L84 112 Z" fill="#8a442a"/>
    <path d="M38 72 H52 L56 120 H34 Z" fill="#e09a3c"/>
    <path d="M38 72 L30 86 L36 94 L44 72 Z M52 72 L60 86 L54 94 L46 72 Z" fill="#c9467a"/>
    <path d="M40 84 h10 M38 100 h14" stroke="#ffd76e" stroke-width="1.2"/>
    <circle cx="45" cy="62" r="5.6" fill="#f1c9a5"/>
    <path d="M39 60 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#8a5a2a"/>
    <path d="M52 78 Q60 74 62 66" stroke="#e09a3c" stroke-width="4.4" stroke-linecap="round" fill="none"/>
    ${wand(60, 96, 66, 36, "#b5651d", "#8fd07f", 2.8)}
    <path d="M58 58 q-4 -8 2 -10 q4 2 2 10 Z" fill="#8fd07f"/>
    ${sparkle(24,42,2.4,"#fff3c9")}${sparkle(76,50,2.2,"#fff3c9")}
  `;

  ART[33] = `
    <rect x="6" y="20" width="84" height="122" fill="#a8422a"/>
    ${sun(20,36,7,"#ffd76e",0)}
    <path d="M6 142 V112 Q30 104 54 112 Q74 106 90 114 V142 Z" fill="#c98a3a"/>
    <path d="M6 126 L24 104 L40 120 L56 100 L74 116 L90 104 V142 H6 Z" fill="#a85a2a" opacity="0.7"/>
    ${horse(44, 94, 0.9, "#c96a2a", "#7a3a14", "#5a3a22", "rear")}
    <path d="M38 62 H52 L56 94 H34 Z" fill="#9aa0b8"/>
    <path d="M36 62 L30 88 L40 94 L44 62 Z" fill="#c9467a"/>
    <circle cx="45" cy="54" r="5.6" fill="#dfe6f5"/>
    <path d="M40 52 q5 -8 11 -1 l2 6 l-4 -2 Z" fill="#c9467a"/>
    <path d="M52 66 L64 54" stroke="#9aa0b8" stroke-width="4.4" stroke-linecap="round"/>
    ${wand(64, 56, 76, 26, "#e0a04a", "#8fd07f", 2.8)}
    ${sparkle(22,56,2.2,"#fff3c9")}${sparkle(80,42,2.2,"#fff3c9")}
  `;

  ART[34] = `
    <rect x="6" y="20" width="84" height="122" fill="#8a3a2a"/>
    <path d="M6 142 V110 Q30 102 54 110 Q74 104 90 112 V142 Z" fill="#c98a3a"/>
    <rect x="26" y="50" width="44" height="86" rx="5" fill="#8a4a20" stroke="#ffd76e" stroke-width="1.4"/>
    <path d="M26 56 q-6 -6 -2 -12 q6 2 8 8 Z M70 56 q6 -6 2 -12 q-6 2 -8 8 Z" fill="#ffd76e"/>
    <path d="M36 76 H60 L64 126 H32 Z" fill="#ffd76e"/>
    <path d="M36 76 L30 104 L42 112 L46 76 Z M60 76 L66 104 L54 112 L50 76 Z" fill="#e09a3c"/>
    <path d="M40 90 h16 M38 104 h20" stroke="#b57a1a" stroke-width="1.2" opacity="0.8"/>
    <circle cx="48" cy="66" r="6" fill="#f1c9a5"/>
    <path d="M41 64 q7 -9 14 0 q-7 -4 -14 0 Z" fill="#e0a84a"/>
    ${crown(48,58,0.62,"#ffd76e","#8a5a1a","#c9467a")}
    ${wand(64, 116, 68, 42, "#b5651d", "#8fd07f", 2.8)}
    <path d="M60 84 Q66 80 68 72" stroke="#f1c9a5" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M20 118 V88" stroke="#3f9a6e" stroke-width="2.4"/>
    <g fill="#ffd23c" stroke="#b57a1a" stroke-width="0.8"><circle cx="20" cy="82" r="5"/><circle cx="15" cy="79" r="3.6"/><circle cx="25" cy="79" r="3.6"/><circle cx="17" cy="87" r="3.6"/><circle cx="23" cy="87" r="3.6"/></g>
    <circle cx="20" cy="82" r="2.6" fill="#8a5a1a"/>
    <g transform="translate(24 128)" fill="#2a2030">
      <ellipse cx="0" cy="0" rx="8" ry="5"/><circle cx="7" cy="-6" r="4.6"/><path d="M4 -9 l-1 -4 l3 2 Z M10 -9 l2 -4 l-2 3 Z"/>
      <path d="M-8 2 q-6 -4 -4 -10" stroke="#2a2030" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <circle cx="8" cy="-6" r="1" fill="#ffd76e"/>
    </g>
  `;

  ART[35] = `
    <rect x="6" y="20" width="84" height="122" fill="#8a3a2a"/>
    <path d="M6 142 V112 Q30 104 54 112 Q74 106 90 114 V142 Z" fill="#c98a3a"/>
    <rect x="26" y="48" width="44" height="88" rx="5" fill="#6b2a1a" stroke="#ffd76e" stroke-width="1.4"/>
    <path d="M26 54 q-6 -8 0 -12 q6 4 6 10 Z M70 54 q6 -8 0 -12 q-6 4 -6 10 Z" fill="#ffd76e"/>
    <path d="M38 130 q6 -8 14 0 q6 -6 10 0 q-8 4 -14 2 q-4 2 -10 -2 Z" fill="#ff8a3c"/>
    <path d="M36 74 H60 L64 126 H32 Z" fill="#c9467a"/>
    <path d="M36 74 L28 106 L42 116 L46 74 Z M60 74 L68 106 L54 116 L50 74 Z" fill="#e09a3c"/>
    <path d="M40 90 h16 M38 104 h20" stroke="#ffd76e" stroke-width="1.3" opacity="0.8"/>
    <circle cx="48" cy="64" r="6" fill="#f1c9a5"/>
    <path d="M42 68 q6 8 12 0 v5 q-6 4 -12 0 Z" fill="#e0a84a"/>
    ${crown(48,58,0.64,"#ffd76e","#8a5a1a","#ff8fb3")}
    ${flame(48, 54, 0.5, "#ff8a3c", "#ffe08a")}
    ${wand(64, 116, 68, 60, "#b5651d", false, 2.8)}
    ${flame(68, 58, 0.62, "#ff8a3c", "#ffe08a")}
    <path d="M60 84 Q66 80 68 72" stroke="#c9467a" stroke-width="4.2" stroke-linecap="round" fill="none"/>
    <path d="M34 86 Q28 82 30 74" stroke="#c9467a" stroke-width="4.2" stroke-linecap="round" fill="none"/>
    <circle cx="29" cy="70" r="5.4" fill="#ffd76e" stroke="#8a5a1a" stroke-width="1.2"/>
    ${flame(20, 110, 0.5, "#ff8a3c", "#ffe08a")}${flame(78, 126, 0.5, "#ff8a3c", "#ffe08a")}
  `;

  /* ===== 컵 (물 · 감정) 36~49 ===== */
  ART[36] = `
    <rect x="6" y="20" width="84" height="122" fill="#17406a"/>
    <path d="M48 30 q-6 -6 -12 -2 q6 2 8 6 q-8 0 -10 4 q8 2 14 -2 q6 4 14 2 q-2 -4 -10 -4 q2 -4 8 -6 q-6 -4 -12 2 Z" fill="#fffaf2"/>
    <circle cx="48" cy="28" r="4" fill="#fffaf2"/>
    ${cloud(72,58,0.62,"#dfe8ff","#9fb4e0")}
    <path d="M66 58 Q56 54 48 60 L44 64 L48 68 Q56 64 66 66 Z" fill="#f1c9a5"/>
    ${cup(44,58,1.9,"#ffd76e","#a86a1a","#fff6dc")}
    <path d="M44 52 v6" stroke="#8a5a1a" stroke-width="1"/>
    <g stroke="#9fd8ff" stroke-width="1.8" fill="none" stroke-linecap="round">
      <path d="M38 62 q-6 20 0 40"/><path d="M41 66 q-2 18 0 36"/><path d="M44 68 v34"/><path d="M47 66 q2 18 0 36"/><path d="M50 62 q6 20 0 40"/>
    </g>
    <path d="M6 142 V110 Q28 102 50 110 Q70 104 90 112 V142 H6 Z" fill="#2f6a9a"/>
    <path d="M6 118 q14 -4 28 0 t28 0 t28 0" stroke="#9fd8ff" stroke-width="1.2" fill="none" opacity="0.6"/>
    <g fill="#3f9a6e"><ellipse cx="20" cy="128" rx="9" ry="3.4"/><ellipse cx="72" cy="124" rx="8" ry="3"/></g>
    <g fill="#ffb3d1"><ellipse cx="24" cy="122" rx="3" ry="6"/><ellipse cx="18" cy="123" rx="3" ry="5" transform="rotate(-30 18 123)"/><ellipse cx="30" cy="123" rx="3" ry="5" transform="rotate(30 30 123)"/></g>
    <g fill="#ffb3d1"><ellipse cx="70" cy="118" rx="2.6" ry="5"/><ellipse cx="76" cy="119" rx="2.6" ry="4.4" transform="rotate(30 76 119)"/></g>
    ${sparkle(20,40,2.6,"#fff3c9")}${sparkle(78,32,2.4,"#fff3c9")}
  `;

  ART[37] = `
    <rect x="6" y="20" width="84" height="122" fill="#1a4a78"/>
    <path d="M6 142 V112 Q30 104 54 112 Q74 106 90 114 V142 H6 Z" fill="#3f8a5f"/>
    <path d="M6 126 Q30 118 54 126 Q74 120 90 128 V142 H6 Z" fill="#2f6a4a"/>
    <path d="M72 106 l6 -6 l6 6 V114 H72 Z" fill="#e0d0b0"/>
    <path d="M48 46 V104" stroke="#c98a4a" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M48 50 q-10 -8 -14 -2 q8 4 14 2 Z M48 50 q10 -8 14 -2 q-8 4 -14 2 Z" fill="#ffe7a0"/>
    <circle cx="48" cy="52" r="4.4" fill="#ffd76e" stroke="#8a5a1a" stroke-width="1"/>
    <path d="M44 64 q-8 6 0 12 q8 6 0 12 q-8 6 0 12 M52 64 q8 6 0 12 q-8 6 0 12 q8 6 0 12" fill="none" stroke="#8fd07f" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M22 84 Q30 78 38 84 L42 124 H18 Z" fill="#e09a3c"/>
    <circle cx="30" cy="74" r="5.4" fill="#f1c9a5"/>
    <path d="M24 72 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#5a3a22"/>
    <path d="M54 84 Q62 78 70 84 L74 124 H50 Z" fill="#d9526f"/>
    <circle cx="62" cy="74" r="5.4" fill="#f1c9a5"/>
    <path d="M56 74 q6 -9 12 -1 l2 8 q-8 -5 -14 -1 Z" fill="#b5651d"/>
    <path d="M36 88 Q42 86 44 82" stroke="#f1c9a5" stroke-width="3" stroke-linecap="round"/>
    <path d="M56 88 Q50 86 48 82" stroke="#f1c9a5" stroke-width="3" stroke-linecap="round"/>
    ${cup(40,72,0.62,"#ffd76e","#8a5a1a")}
    ${cup(52,72,0.62,"#ffd76e","#8a5a1a")}
    <path d="M44 76 q4 -3 8 0" stroke="#be6b8a" stroke-width="2" fill="none"/>
    ${sparkle(48,38,2.6,"#fff3c9")}${sparkle(24,42,2.2,"#fff3c9")}${sparkle(72,42,2.2,"#fff3c9")}
  `;

  ART[38] = `
    <rect x="6" y="20" width="84" height="122" fill="#1a4a78"/>
    <path d="M6 142 V114 Q30 104 54 114 Q74 106 90 114 V142 H6 Z" fill="#3f8a5f"/>
    <path d="M6 128 Q30 120 54 128 Q74 122 90 130 V142 H6 Z" fill="#2f6a4a"/>
    <path d="M14 90 Q22 84 30 90 L34 132 H10 Z" fill="#e09a3c"/>
    <circle cx="22" cy="80" r="5.4" fill="#f1c9a5"/>
    <path d="M16 78 q6 -9 12 -1 l2 8 q-8 -5 -14 -1 Z" fill="#5a3a22"/>
    <path d="M40 84 Q48 78 56 84 L60 132 H36 Z" fill="#ffd76e"/>
    <circle cx="48" cy="74" r="5.4" fill="#f1c9a5"/>
    <path d="M42 72 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#e0a84a"/>
    <path d="M66 90 Q74 84 82 90 L86 132 H62 Z" fill="#c9467a"/>
    <circle cx="74" cy="80" r="5.4" fill="#f1c9a5"/>
    <path d="M68 78 q6 -9 12 -1 l2 8 q-8 -5 -14 -1 Z" fill="#3a2a22"/>
    <path d="M28 92 Q38 78 44 68" stroke="#e09a3c" stroke-width="3.6" stroke-linecap="round" fill="none"/>
    <path d="M44 84 V64" stroke="#ffd76e" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M68 92 Q58 78 52 68" stroke="#c9467a" stroke-width="3.6" stroke-linecap="round" fill="none"/>
    ${cup(42,52,0.72,"#ffd76e","#8a5a1a")}
    ${cup(48,42,0.78,"#ffe08a","#8a5a1a")}
    ${cup(54,52,0.72,"#ffd76e","#8a5a1a")}
    <g fill="#ff8fb3"><circle cx="18" cy="132" r="3.4"/><circle cx="30" cy="136" r="3"/><circle cx="70" cy="134" r="3.4"/><circle cx="80" cy="132" r="3"/></g>
    <g fill="#ffd23c"><circle cx="24" cy="136" r="2.6"/><circle cx="76" cy="138" r="2.6"/></g>
    <path d="M12 138 q8 -8 16 0 M72 140 q6 -8 12 -2" stroke="#3f9a6e" stroke-width="1.8" fill="none"/>
    ${sparkle(24,40,2.4,"#fff3c9")}${sparkle(72,40,2.4,"#fff3c9")}${sparkle(48,28,2.4,"#fff3c9")}
  `;

  ART[39] = `
    <rect x="6" y="20" width="84" height="122" fill="#1a4a78"/>
    <path d="M6 142 V112 Q30 104 54 112 Q74 106 90 114 V142 H6 Z" fill="#3f8a5f"/>
    <path d="M68 128 V84" stroke="#6b4226" stroke-width="5"/>
    <g fill="#2f7a55"><ellipse cx="68" cy="76" rx="18" ry="16"/><ellipse cx="60" cy="86" rx="10" ry="9"/><ellipse cx="76" cy="86" rx="10" ry="9"/></g>
    ${cloud(22,44,0.62,"#dfe8ff","#9fb4e0")}
    <path d="M26 46 Q34 44 38 50 L38 56 Q32 54 26 54 Z" fill="#f1c9a5"/>
    ${cup(40,50,0.6,"#ffd76e","#8a5a1a")}
    <path d="M40 86 Q48 80 56 86 L60 114 H36 Z" fill="#c9467a"/>
    <circle cx="48" cy="76" r="5.6" fill="#f1c9a5"/>
    <path d="M42 74 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#5a3a22"/>
    <ellipse cx="48" cy="118" rx="16" ry="7" fill="#3e8fc9"/>
    <path d="M40 112 L54 122 M56 112 L42 122" stroke="#3e8fc9" stroke-width="4" stroke-linecap="round"/>
    <path d="M40 92 Q32 96 32 104 M56 92 Q60 98 58 104" stroke="#c9467a" stroke-width="4.2" stroke-linecap="round" fill="none"/>
    ${cup(16,110,0.62,"#ffd76e","#8a5a1a")}
    ${cup(28,114,0.62,"#ffd76e","#8a5a1a")}
    ${cup(22,122,0.62,"#ffd76e","#8a5a1a")}
    ${sparkle(76,40,2.2,"#fff3c9")}
  `;

  ART[40] = `
    <rect x="6" y="20" width="84" height="122" fill="#1a4a78"/>
    <path d="M6 100 H90 V142 H6 Z" fill="#2f6a9a"/>
    <path d="M58 100 q8 -6 16 0 M62 108 q6 -4 12 0" stroke="#9fd8ff" stroke-width="1.2" fill="none" opacity="0.6"/>
    <path d="M64 92 L78 84 L90 92 Z" fill="#8a8fae"/><rect x="70" y="92" width="14" height="10" fill="#a4a9c4"/>
    <path d="M58 106 q10 -8 20 -2" stroke="#c9a35e" stroke-width="2.4" fill="none"/>
    <path d="M6 142 V106 Q26 98 46 104 Q60 102 72 108 L72 142 Z" fill="#4a5a5a"/>
    <path d="M6 130 Q26 122 50 130 V142 H6 Z" fill="#3a4a4a"/>
    <path d="M26 78 Q38 70 48 80 L54 130 H16 Z" fill="#2a2a3a"/>
    <circle cx="36" cy="70" r="5.6" fill="#f1c9a5"/>
    <path d="M28 68 Q36 56 46 66 L46 82 Q36 74 28 74 Z" fill="#2a2a3a"/>
    <g transform="translate(14 114) rotate(-90)">${cup(0,0,0.6,"#ffd76e","#8a5a1a")}</g>
    <g transform="translate(22 122) rotate(90)">${cup(0,0,0.6,"#ffd76e","#8a5a1a")}</g>
    <g transform="translate(36 128) rotate(180)">${cup(0,0,0.6,"#ffd76e","#8a5a1a")}</g>
    <path d="M14 120 q6 6 12 2 M26 130 q6 -4 10 2 M8 128 q4 4 10 2" stroke="#9fd8ff" stroke-width="1.8" fill="none" stroke-linecap="round"/>
    ${cup(62,108,0.66,"#ffd76e","#8a5a1a")}
    ${cup(74,104,0.66,"#ffd76e","#8a5a1a")}
    ${cloud(24,46,0.5,"#dfe8ff","#9fb4e0",0.8)}
  `;

  ART[41] = `
    <rect x="6" y="20" width="84" height="122" fill="#2a4a6a"/>
    <rect x="58" y="76" width="28" height="30" fill="#c9b8a0"/><path d="M58 76 l14 -12 l14 12 Z" fill="#8a5a4a"/>
    <rect x="66" y="88" width="6" height="8" fill="#6b4226"/><rect x="76" y="88" width="6" height="8" fill="#6b4226"/>
    <path d="M6 142 V106 H90 V142 Z" fill="#9a8a7a"/>
    <path d="M6 118 H90 M6 130 H90" stroke="#7a6a5a" stroke-width="1.2" opacity="0.6"/>
    <path d="M20 106 v36 M44 106 v36 M68 106 v36" stroke="#7a6a5a" stroke-width="1.2" opacity="0.5"/>
    <path d="M30 78 Q38 72 46 78 L50 122 H26 Z" fill="#c9467a"/>
    <circle cx="38" cy="68" r="5.6" fill="#f1c9a5"/>
    <path d="M32 66 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#8a5a2a"/>
    <path d="M46 88 Q56 86 60 92" stroke="#c9467a" stroke-width="4.6" stroke-linecap="round" fill="none"/>
    <path d="M56 94 Q62 88 68 94 L70 124 H54 Z" fill="#3e8fc9"/>
    <circle cx="62" cy="86" r="5" fill="#f1c9a5"/>
    <path d="M57 84 q5 -7 10 0 q-5 -2 -10 0 Z" fill="#b5651d"/>
    <path d="M58 100 Q54 96 52 94" stroke="#3e8fc9" stroke-width="4" stroke-linecap="round" fill="none"/>
    ${cup(54,76,0.72,"#ffd76e","#8a5a1a")}
    <g fill="#fffaf0"><circle cx="50" cy="72" r="2.6"/><circle cx="56" cy="70" r="2.6"/><circle cx="59" cy="74" r="2.4"/><circle cx="52" cy="75" r="2.2"/></g>
    ${cup(14,114,0.6,"#ffd76e","#8a5a1a")}
    ${cup(24,120,0.6,"#ffd76e","#8a5a1a")}
    ${cup(14,128,0.6,"#ffd76e","#8a5a1a")}
    ${cup(32,128,0.6,"#ffd76e","#8a5a1a")}
    ${cup(24,136,0.6,"#ffd76e","#8a5a1a")}
    <g fill="#fffaf0"><circle cx="14" cy="110" r="2.2"/><circle cx="24" cy="116" r="2.2"/><circle cx="14" cy="124" r="2.2"/><circle cx="32" cy="124" r="2.2"/><circle cx="24" cy="132" r="2.2"/></g>
    ${sparkle(20,40,2.4,"#fff3c9")}${sparkle(70,40,2.4,"#fff3c9")}
  `;

  ART[42] = `
    <rect x="6" y="20" width="84" height="122" fill="#241a4a"/>
    ${cloud(24,46,0.62,"#5a4a8a","#8a7ac0")}${cloud(72,46,0.62,"#5a4a8a","#8a7ac0")}
    ${cloud(24,76,0.62,"#5a4a8a","#8a7ac0")}${cloud(72,76,0.62,"#5a4a8a","#8a7ac0")}
    ${cloud(48,92,0.7,"#5a4a8a","#8a7ac0")}
    ${cup(24,42,0.62,"#ffd76e","#8a5a1a")}
    ${cup(48,40,0.62,"#ffe08a","#8a5a1a")}
    ${cup(72,42,0.62,"#ffd76e","#8a5a1a")}
    ${cup(20,74,0.62,"#ffd76e","#8a5a1a")}
    ${cup(48,70,0.62,"#ffe08a","#8a5a1a")}
    ${cup(76,74,0.62,"#ffd76e","#8a5a1a")}
    ${cup(48,98,0.72,"#ffe08a","#8a5a1a")}
    <path d="M22 36 l4 -6 l4 6 Z" fill="#c9b8e8"/><circle cx="48" cy="32" r="3.4" fill="#ff8fb3"/><path d="M70 34 q4 -4 8 0 q-4 4 -8 0 Z" fill="#8fd07f"/>
    <rect x="18" y="62" width="6" height="6" fill="#9fd8ff"/><path d="M46 60 q4 -6 6 0 q-4 4 -6 0 Z" fill="#ffd76e"/><path d="M72 64 q4 -4 10 0 q-2 6 -10 0 Z" fill="#c9b8e8"/>
    <circle cx="48" cy="86" r="5" fill="none" stroke="#8fd07f" stroke-width="2"/>
    <path d="M30 142 Q32 120 48 118 Q64 120 66 142 Z" fill="#140f2a"/>
    <circle cx="48" cy="112" r="7" fill="#140f2a"/>
    ${sparkle(12,32,2.2,"#fff3c9")}${sparkle(84,60,2.2,"#fff3c9")}${sparkle(12,96,2.2,"#fff3c9")}
  `;

  ART[43] = `
    <rect x="6" y="20" width="84" height="122" fill="#1a2450"/>
    <circle cx="66" cy="42" r="11" fill="#ffe7a0" opacity="0.25"/>
    <circle cx="66" cy="42" r="9" fill="#ffe7a0"/><circle cx="70" cy="40" r="8" fill="#2a3360"/>
    <path d="M6 112 L26 70 L40 92 L56 62 L74 96 L90 78 V122 H6 Z" fill="#2a3a72"/>
    <path d="M26 70 L32 80 L26 84 L20 80 Z M56 62 L62 74 L56 78 L50 74 Z" fill="#8a9ad0"/>
    <path d="M6 142 V112 H90 V142 Z" fill="#1e3a6a"/>
    <path d="M6 142 V120 Q28 110 54 120 Q74 112 90 120 V142 H6 Z" fill="#2a3360"/>
    <path d="M30 84 Q38 78 46 84 L50 124 H26 Z" fill="#c22f45"/>
    <circle cx="38" cy="74" r="5.4" fill="#f1c9a5"/>
    <path d="M32 72 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#5a3a22"/>
    <path d="M30 120 L26 132 M46 120 L50 132" stroke="#3a2a22" stroke-width="4" stroke-linecap="round"/>
    <path d="M46 90 L56 86" stroke="#c22f45" stroke-width="4.2" stroke-linecap="round"/>
    ${wand(56, 132, 62, 62, "#c98a4a", false, 2.6)}
    ${cup(20,106,0.56,"#ffd76e","#8a5a1a")}${cup(20,114,0.56,"#ffd76e","#8a5a1a")}${cup(20,122,0.56,"#ffd76e","#8a5a1a")}${cup(20,130,0.56,"#ffd76e","#8a5a1a")}
    ${cup(32,108,0.56,"#ffd76e","#8a5a1a")}${cup(32,116,0.56,"#ffd76e","#8a5a1a")}${cup(32,124,0.56,"#ffd76e","#8a5a1a")}${cup(32,132,0.56,"#ffd76e","#8a5a1a")}
    <path d="M16 116 h20 M16 132 h20" stroke="#8a5a1a" stroke-width="1.2" opacity="0.5"/>
    ${sparkle(18,36,2.2,"#fff3c9")}${sparkle(80,56,2.2,"#fff3c9")}
  `;

  ART[44] = `
    <rect x="6" y="20" width="84" height="122" fill="#1a4a78"/>
    <path d="M6 20 H90 V70 Q78 80 66 70 Q54 80 42 70 Q30 80 18 70 Q10 76 6 70 Z" fill="#2a5a9a"/>
    <path d="M22 20 V70 M40 20 V70 M60 20 V70 M78 20 V70" stroke="#1a4070" stroke-width="1.4" opacity="0.6"/>
    <rect x="14" y="102" width="60" height="10" rx="3" fill="#c98a4a" stroke="#7a4a20" stroke-width="1.2"/>
    <path d="M20 112 v18 M68 112 v18" stroke="#7a4a20" stroke-width="3.4"/>
    <path d="M26 78 Q38 70 50 78 L56 108 H22 Z" fill="#c9467a"/>
    <path d="M26 78 L22 98 L34 104 L36 78 Z M50 78 L56 96 L44 104 L42 78 Z" fill="#e09a3c"/>
    <circle cx="38" cy="68" r="6" fill="#f1c9a5"/>
    <path d="M32 66 q6 -9 12 -1 q-6 -2 -12 1 Z" fill="#3a2a22"/>
    <path d="M30 92 Q42 100 52 92" stroke="#c9467a" stroke-width="4.6" stroke-linecap="round" fill="none"/>
    <path d="M10 128 Q48 114 86 128 V142 H10 Z" fill="#3e6ab0"/>
    ${cup(14,116,0.5,"#ffd76e","#8a5a1a")}${cup(23,112,0.5,"#ffd76e","#8a5a1a")}${cup(32,108,0.5,"#ffd76e","#8a5a1a")}${cup(42,105,0.5,"#ffe08a","#8a5a1a")}${cup(54,105,0.5,"#ffe08a","#8a5a1a")}${cup(64,108,0.5,"#ffd76e","#8a5a1a")}${cup(73,112,0.5,"#ffd76e","#8a5a1a")}${cup(82,116,0.5,"#ffd76e","#8a5a1a")}${cup(48,120,0.5,"#ffe08a","#8a5a1a")}
    ${sparkle(48,36,2.4,"#fff3c9")}${sparkle(24,44,2,"#fff3c9")}${sparkle(72,44,2,"#fff3c9")}
  `;

  ART[45] = `
    <rect x="6" y="20" width="84" height="122" fill="#1a4a78"/>
    <path d="M10 96 Q48 22 86 96" fill="none" stroke="#ff8fb3" stroke-width="8" opacity="0.85"/>
    <path d="M16 98 Q48 34 80 98" fill="none" stroke="#ffd76e" stroke-width="7" opacity="0.9"/>
    <path d="M22 100 Q48 46 74 100" fill="none" stroke="#8fd07f" stroke-width="6" opacity="0.9"/>
    ${cup(16,74,0.44,"#ffd76e","#8a5a1a")}${cup(23,56,0.44,"#ffd76e","#8a5a1a")}${cup(32,42,0.44,"#ffe08a","#8a5a1a")}${cup(42,34,0.44,"#ffe08a","#8a5a1a")}${cup(53,34,0.44,"#ffe08a","#8a5a1a")}${cup(63,42,0.44,"#ffe08a","#8a5a1a")}${cup(72,56,0.44,"#ffd76e","#8a5a1a")}${cup(79,74,0.44,"#ffd76e","#8a5a1a")}${cup(28,80,0.44,"#ffd76e","#8a5a1a")}${cup(68,80,0.44,"#ffd76e","#8a5a1a")}
    <path d="M6 142 V110 Q30 100 54 110 Q74 102 90 112 V142 H6 Z" fill="#3f8a5f"/>
    <path d="M64 108 l8 -8 l8 8 V118 H64 Z" fill="#e0c9a8"/><path d="M64 108 l8 -8 l8 8 Z" fill="#c9467a"/>
    <path d="M34 116 Q42 124 36 142 H48 Q54 124 46 116 Z" fill="#5aa3d0" opacity="0.8"/>
    <path d="M26 98 Q34 92 42 98 L44 128 H24 Z" fill="#c9467a"/>
    <circle cx="34" cy="88" r="5.4" fill="#f1c9a5"/>
    <path d="M28 86 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#5a3a22"/>
    <path d="M50 98 Q58 92 66 98 L68 128 H48 Z" fill="#3e8fc9"/>
    <circle cx="58" cy="88" r="5.4" fill="#f1c9a5"/>
    <path d="M52 88 q6 -9 12 -1 l2 8 q-8 -5 -14 -1 Z" fill="#b5651d"/>
    <path d="M32 100 L22 86 M60 100 L70 86" stroke="#f1c9a5" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M14 122 Q20 116 26 122 L28 140 H12 Z" fill="#ffd76e"/>
    <circle cx="20" cy="114" r="4.6" fill="#f1c9a5"/>
    <path d="M26 124 L34 114 M14 124 L6 114" stroke="#f1c9a5" stroke-width="3" stroke-linecap="round"/>
    <path d="M74 122 Q80 116 86 122 L88 140 H72 Z" fill="#8fd07f"/>
    <circle cx="80" cy="114" r="4.6" fill="#f1c9a5"/>
    <path d="M74 124 L66 114 M86 124 L92 114" stroke="#f1c9a5" stroke-width="3" stroke-linecap="round"/>
  `;

  ART[46] = `
    <rect x="6" y="20" width="84" height="122" fill="#1a4a78"/>
    <path d="M6 96 H90 V118 H6 Z" fill="#2a6a9a"/>
    <path d="M6 102 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0" stroke="#9fd8ff" stroke-width="1.4" fill="none" opacity="0.8"/>
    <path d="M6 110 q8 -4 16 0 t16 0 t16 0 t16 0 t16 0" stroke="#9fd8ff" stroke-width="1.2" fill="none" opacity="0.6"/>
    <path d="M6 142 V118 Q30 108 54 118 Q74 110 90 118 V142 H6 Z" fill="#d9b87a"/>
    <path d="M34 74 H50 L54 124 H30 Z" fill="#c9467a"/>
    <path d="M34 74 L26 88 L32 96 L40 74 Z M50 74 L58 88 L52 96 L44 74 Z" fill="#3e8fc9"/>
    <path d="M36 88 h12 M34 104 h16" stroke="#ffd76e" stroke-width="1.2"/>
    <circle cx="42" cy="64" r="5.6" fill="#f1c9a5"/>
    <path d="M36 62 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#e0a84a"/>
    <path d="M34 84 Q28 90 30 96 M50 80 Q58 80 60 86" stroke="#c9467a" stroke-width="4.2" stroke-linecap="round" fill="none"/>
    ${cup(60,84,0.8,"#ffd76e","#8a5a1a")}
    <path d="M58 78 q6 -10 14 -6 q-2 8 -8 8 q-4 2 -6 -2 Z" fill="#8fd0ff"/>
    <circle cx="66" cy="74" r="1.2" fill="#1a2a4a"/>
    <path d="M57 104 q8 -5 14 0 M70 112 q6 -4 10 0" stroke="#9fd8ff" stroke-width="1.4" fill="none"/>
    ${sparkle(22,42,2.4,"#fff3c9")}${sparkle(74,48,2.2,"#fff3c9")}
  `;

  ART[47] = `
    <rect x="6" y="20" width="84" height="122" fill="#1a4a78"/>
    ${sun(22,38,7,"#ffe7a0",0)}
    <path d="M6 142 V110 Q30 100 54 108 Q74 102 90 110 V142 H6 Z" fill="#3f8a5f"/>
    <path d="M50 108 Q58 120 50 142 H62 Q68 120 60 108 Z" fill="#5aa3d0" opacity="0.85"/>
    ${horse(44, 98, 0.88, "#fffaf2", "#e6e2dd", "#c9467a", null)}
    <path d="M38 64 H52 L56 96 H34 Z" fill="#9aa0b8"/>
    <path d="M36 64 L30 90 L40 96 L44 64 Z" fill="#3e8fc9"/>
    <circle cx="45" cy="56" r="5.4" fill="#dfe6f5"/>
    <path d="M40 54 q5 -8 11 -1 l2 6 l-4 -2 Z" fill="#e09a3c"/>
    <path d="M50 64 Q58 62 60 68" stroke="#9aa0b8" stroke-width="4.2" stroke-linecap="round" fill="none"/>
    ${cup(62,64,0.8,"#ffd76e","#8a5a1a")}
    ${sparkle(78,34,2.2,"#fff3c9")}
  `;

  ART[48] = `
    <rect x="6" y="20" width="84" height="122" fill="#1a4a78"/>
    <path d="M6 142 V120 Q30 112 54 120 Q74 114 90 120 V142 H6 Z" fill="#2a6a9a"/>
    <path d="M6 128 q14 -4 28 0 t28 0 t28 0" stroke="#9fd8ff" stroke-width="1.2" fill="none" opacity="0.6"/>
    <rect x="24" y="50" width="48" height="82" rx="5" fill="#c9b8a0" stroke="#ffd76e" stroke-width="1.4"/>
    <path d="M24 54 q-6 -8 0 -12 q6 4 8 10 Z M72 54 q6 -8 0 -12 q-6 4 -8 10 Z" fill="#ffd76e"/>
    <path d="M36 76 H60 L64 126 H32 Z" fill="#dfe8ff"/>
    <path d="M36 76 L30 106 L42 114 L46 76 Z M60 76 L66 106 L54 114 L50 76 Z" fill="#3e8fc9"/>
    <path d="M40 90 h16 M38 104 h20" stroke="#3e6ab0" stroke-width="1.2" opacity="0.8"/>
    <circle cx="48" cy="66" r="6" fill="#f1c9a5"/>
    <path d="M41 64 q7 -9 14 0 q-7 -4 -14 0 Z" fill="#e0a84a"/>
    ${crown(48,58,0.62,"#ffd76e","#8a5a1a","#9fd8ff")}
    ${cup(56,78,0.86,"#ffd76e","#8a5a1a")}
    <path d="M49 76 q7 -8 14 0 Z" fill="#ffe08a" stroke="#8a5a1a" stroke-width="1"/>
    <circle cx="56" cy="70" r="2" fill="#9fd8ff"/>
    <path d="M54 92 q4 6 8 0" stroke="#9fd8ff" stroke-width="2" fill="none"/>
    <path d="M58 88 Q54 90 54 92" stroke="#f1c9a5" stroke-width="3" stroke-linecap="round"/>
    <circle cx="18" cy="132" r="5" fill="#e9d3b0"/><path d="M14 130 q4 -4 8 0" stroke="#c99a6a" stroke-width="1.2" fill="none"/>
    ${sparkle(18,40,2.2,"#fff3c9")}${sparkle(78,44,2.2,"#fff3c9")}
  `;

  ART[49] = `
    <rect x="6" y="20" width="84" height="122" fill="#1a4a78"/>
    <path d="M6 106 H90 V142 H6 Z" fill="#2a6a9a"/>
    <path d="M6 112 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0" stroke="#9fd8ff" stroke-width="1.4" fill="none"/>
    <path d="M6 124 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0" stroke="#9fd8ff" stroke-width="1.2" fill="none" opacity="0.7"/>
    <g fill="#fff6dc"><path d="M12 96 l4 -7 l4 7 Z M18 94 l5 -8 l5 8 Z"/></g>
    <path d="M8 98 h22" stroke="#c9467a" stroke-width="1.8"/>
    <rect x="24" y="46" width="48" height="84" rx="5" fill="#6d7391" stroke="#ffd76e" stroke-width="1.4"/>
    <path d="M24 52 q-6 -8 0 -12 q6 4 6 10 Z M72 52 q6 -8 0 -12 q-6 4 -6 10 Z" fill="#ffd76e"/>
    <path d="M36 74 H60 L64 124 H32 Z" fill="#3e63c9"/>
    <path d="M36 74 L28 104 L42 114 L46 74 Z M60 74 L68 104 L54 114 L50 74 Z" fill="#e09a3c"/>
    <path d="M40 88 h16 M38 102 h20" stroke="#ffd76e" stroke-width="1.2" opacity="0.8"/>
    <circle cx="48" cy="64" r="6" fill="#f1c9a5"/>
    <path d="M42 68 q6 8 12 0 v5 q-6 4 -12 0 Z" fill="#dfe8ff"/>
    ${crown(48,58,0.64,"#ffd76e","#8a5a1a","#c9467a")}
    <path d="M34 86 Q26 82 28 74" stroke="#3e63c9" stroke-width="4.2" stroke-linecap="round" fill="none"/>
    ${cup(26,70,0.62,"#ffd76e","#8a5a1a")}
    <path d="M62 88 L70 48" stroke="#ffd76e" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="71" cy="46" r="3.6" fill="#ffe08a"/>
    <g transform="translate(76 112) rotate(-20)">
      <path d="M-8 0 q8 -6 14 0 q-6 6 -14 0 Z" fill="#8fd0ff"/><path d="M6 0 l6 -4 v8 Z" fill="#8fd0ff"/>
      <circle cx="-4" cy="-1" r="1" fill="#1a2a4a"/>
    </g>
    ${sparkle(74,32,2.2,"#fff3c9")}${sparkle(18,36,2.2,"#fff3c9")}
  `;

  /* ===== 소드 (공기 · 생각) 50~63 ===== */
  ART[50] = `
    <rect x="6" y="20" width="84" height="122" fill="#232a4e"/>
    ${cloud(44,42,0.72,"#c9d2ea","#8a96bb")}
    <path d="M52 42 Q62 40 66 48 L64 54 Q56 52 50 50 Z" fill="#f1c9a5"/>
    ${sword(48, 96, 46, 0, "#eef2ff", "#f2cf84", 1)}
    <path d="M42 92 Q46 96 48 98" stroke="#c9d2ea" stroke-width="4.4" stroke-linecap="round"/>
    ${crown(48, 50, 0.7, "#ffd76e", "#8a5a1a", "#c9467a")}
    <path d="M40 50 Q26 46 18 58 M56 50 Q70 46 78 58" stroke="#3f9a6e" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <g fill="#8fd07f"><ellipse cx="28" cy="50" rx="3" ry="1.6" transform="rotate(-30 28 50)"/><ellipse cx="36" cy="46" rx="3" ry="1.6" transform="rotate(-30 36 46)"/><ellipse cx="68" cy="50" rx="3" ry="1.6" transform="rotate(30 68 50)"/><ellipse cx="60" cy="46" rx="3" ry="1.6" transform="rotate(30 60 46)"/></g>
    <g fill="#ffd76e"><ellipse cx="24" cy="56" rx="3" ry="1.6" transform="rotate(-40 24 56)"/><ellipse cx="72" cy="56" rx="3" ry="1.6" transform="rotate(40 72 56)"/></g>
    <path d="M6 142 L20 108 L32 124 L48 100 L64 126 L78 110 L90 128 V142 Z" fill="#3a446e"/>
    <path d="M48 100 L54 112 L48 116 L42 112 Z M20 108 L25 116 L20 120 L15 116 Z" fill="#c9d2ea"/>
    ${sparkle(20,36,2.4,"#fff3c9")}${sparkle(80,34,2.4,"#fff3c9")}${sparkle(72,86,2.2,"#fff3c9")}${sparkle(24,74,2.2,"#fff3c9")}
  `;

  ART[51] = `
    <rect x="6" y="20" width="84" height="122" fill="#232a4e"/>
    ${crescent(72, 40, 10, "#ffe7a0", 30)}
    ${sparkle(20,36,2.4,"#fff3c9")}${sparkle(36,28,2,"#fff3c9")}${sparkle(84,58,2,"#fff3c9")}
    <path d="M6 104 H90 V122 H6 Z" fill="#2a3a6a"/>
    <path d="M6 110 q8 -3 16 0 t16 0 t16 0 t16 0 t16 0" stroke="#9fb4e0" stroke-width="1.2" fill="none" opacity="0.7"/>
    <path d="M14 104 l8 -10 l10 4 l6 6 Z M64 104 l6 -8 l10 2 l4 6 Z" fill="#3a446e"/>
    <path d="M6 142 V122 H90 V142 Z" fill="#2a3358"/>
    <path d="M32 116 H64 L62 124 H34 Z" fill="#6d7391"/>
    <path d="M34 78 H62 L66 118 H30 Z" fill="#e9eef8"/>
    <path d="M36 88 h24 M34 102 h28" stroke="#b8c2dc" stroke-width="1.2"/>
    <circle cx="48" cy="68" r="6.4" fill="#f1c9a5"/>
    <rect x="41" y="65" width="14" height="4.4" rx="1.6" fill="#8a96bb"/>
    <path d="M42 61 q6 -5 12 0" fill="none" stroke="#3a2a22" stroke-width="3"/>
    ${sword(36, 102, 54, -36, "#eef2ff", "#f2cf84", 1)}
    ${sword(60, 102, 54, 36, "#eef2ff", "#f2cf84", 1)}
    <path d="M42 96 Q46 100 46 102 M54 96 Q50 100 50 102" stroke="#e9eef8" stroke-width="4.6" stroke-linecap="round" fill="none"/>
  `;

  ART[52] = `
    <rect x="6" y="20" width="84" height="122" fill="#2a3358"/>
    ${cloud(20,40,0.62,"#4a5580","#6a76a0")}${cloud(66,36,0.62,"#4a5580","#6a76a0")}
    <path d="M24 46 l-2 8 M34 44 l-2 8 M46 46 l-2 8 M58 40 l-2 8 M70 46 l-2 8 M80 44 l-2 8" stroke="#9fb4e0" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M48 118 C14 94 16 64 34 62 C42 61 46 68 48 72 C50 68 54 61 62 62 C80 64 82 94 48 118 Z" fill="#d9526f" stroke="#ff8fb3" stroke-width="1.4"/>
    <path d="M28 74 q4 -8 12 -6" stroke="#ffb3c4" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.8"/>
    ${sword(48, 58, 54, 180, "#eef2ff", "#f2cf84", 0.9)}
    ${sword(36, 62, 50, 200, "#eef2ff", "#f2cf84", 0.82)}
    ${sword(60, 62, 50, 160, "#eef2ff", "#f2cf84", 0.82)}
    <path d="M16 110 l-3 10 M80 106 l-3 10 M24 128 l-3 8 M72 128 l-3 8" stroke="#9fb4e0" stroke-width="1.2" opacity="0.6" stroke-linecap="round"/>
  `;

  ART[53] = `
    <rect x="6" y="20" width="84" height="122" fill="#232a4e"/>
    <path d="M64 30 H84 V58 H64 Z M64 30 q10 -8 20 0" fill="#3a4a8a" stroke="#c9a35e" stroke-width="1.4"/>
    <circle cx="74" cy="42" r="6" fill="#ffd76e"/><circle cx="68" cy="50" r="3" fill="#ff8fb3"/><circle cx="80" cy="50" r="3" fill="#8fd07f"/>
    ${sword(28, 44, 34, 180, "#eef2ff", "#f2cf84", 0.82)}
    ${sword(48, 44, 34, 180, "#eef2ff", "#f2cf84", 0.82)}
    ${sword(68, 44, 34, 180, "#eef2ff", "#f2cf84", 0.82)}
    <rect x="10" y="116" width="76" height="22" rx="3" fill="#3a446e" stroke="#6a76a0" stroke-width="1.2"/>
    <rect x="16" y="112" width="64" height="10" rx="4" fill="#5a6590"/>
    <circle cx="24" cy="108" r="4.6" fill="#c9d2ea"/>
    <path d="M28 104 H62 L70 112 H28 Z" fill="#8a96bb"/>
    <path d="M44 106 v6 M52 106 v6" stroke="#c9d2ea" stroke-width="1.6"/>
    ${sword(46, 128, 28, -90, "#eef2ff", "#f2cf84", 0.7)}
    <path d="M14 128 H18" stroke="#eef2ff" stroke-width="2" stroke-linecap="round"/>
  `;

  ART[54] = `
    <rect x="6" y="20" width="84" height="122" fill="#2a3358"/>
    ${cloud(24,40,0.6,"#4a5580","#6a76a0")}${cloud(70,36,0.6,"#4a5580","#6a76a0")}
    <path d="M6 96 H90 V116 H6 Z" fill="#2a3a6a"/>
    <path d="M6 102 q8 -3 16 0 t16 0 t16 0 t16 0 t16 0" stroke="#9fb4e0" stroke-width="1.2" fill="none" opacity="0.7"/>
    <path d="M6 142 V108 Q30 100 54 108 Q74 102 90 110 V142 H6 Z" fill="#3a446e"/>
    <path d="M28 76 Q38 68 48 76 L52 126 H24 Z" fill="#5a9a6e"/>
    <circle cx="38" cy="66" r="5.6" fill="#f1c9a5"/>
    <path d="M32 64 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#8a5a2a"/>
    <path d="M28 120 L24 134 M48 120 L52 134" stroke="#3a2a22" stroke-width="4" stroke-linecap="round"/>
    <path d="M46 86 Q52 84 54 90" stroke="#5a9a6e" stroke-width="4.4" stroke-linecap="round"/>
    ${sword(44, 96, 44, -18, "#eef2ff", "#f2cf84", 0.82)}
    ${sword(48, 94, 46, 0, "#eef2ff", "#f2cf84", 0.82)}
    ${sword(52, 96, 44, 18, "#eef2ff", "#f2cf84", 0.82)}
    <path d="M62 96 Q68 90 74 96 L76 118 H60 Z" fill="#6a76a0"/>
    <circle cx="68" cy="88" r="4.4" fill="#c9d2ea"/>
    <path d="M76 100 Q80 94 86 96 L88 114 H74 Z" fill="#8a96bb"/>
    <circle cx="82" cy="90" r="4" fill="#c9d2ea"/>
    <path d="M64 118 l-2 10 M72 118 l2 10 M78 114 l-2 10 M86 114 l2 10" stroke="#3a2a22" stroke-width="3" stroke-linecap="round"/>
    ${sword(82, 126, 28, -90, "#eef2ff", "#f2cf84", 0.7)}
    ${sword(84, 134, 28, -90, "#eef2ff", "#f2cf84", 0.7)}
  `;

  ART[55] = `
    <rect x="6" y="20" width="84" height="122" fill="#232a4e"/>
    <path d="M6 142 V100 H90 V142 Z" fill="#2a3a6a"/>
    <path d="M6 108 q8 -3 16 0 t16 0 t16 0 t16 0 t16 0 M6 124 q8 -3 16 0 t16 0 t16 0 t16 0 t16 0" stroke="#9fb4e0" stroke-width="1.2" fill="none" opacity="0.6"/>
    <path d="M6 100 L20 84 L36 100 Z M58 100 L72 86 L86 100 Z" fill="#3a446e"/>
    <path d="M16 120 Q48 132 82 120 L78 130 Q48 138 20 130 Z" fill="#8a5a34" stroke="#5d3a1e" stroke-width="1.2"/>
    <path d="M24 80 Q30 74 36 80 L38 116 H22 Z" fill="#4a5580"/>
    <circle cx="30" cy="72" r="5" fill="#c9d2ea"/>
    <path d="M34 86 L44 46" stroke="#c98a4a" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M34 88 Q42 90 44 96" stroke="#4a5580" stroke-width="4" stroke-linecap="round"/>
    <path d="M42 88 Q50 82 58 88 L60 120 H40 Z" fill="#6a76a0"/>
    <circle cx="50" cy="80" r="5" fill="#c9d2ea"/>
    <path d="M42 78 Q50 68 58 78 L58 90 Q50 84 42 86 Z" fill="#4a5580"/>
    <path d="M54 102 Q60 98 64 102 L64 120 H54 Z" fill="#8a96bb"/>
    <circle cx="59" cy="96" r="4.4" fill="#c9d2ea"/>
    ${sword(66, 118, 38, 0, "#eef2ff", "#f2cf84", 0.8)}
    ${sword(72, 118, 42, 0, "#eef2ff", "#f2cf84", 0.8)}
    ${sword(78, 118, 38, 0, "#eef2ff", "#f2cf84", 0.8)}
    ${sword(70, 116, 46, 6, "#eef2ff", "#f2cf84", 0.74)}
    ${sword(76, 116, 46, -6, "#eef2ff", "#f2cf84", 0.74)}
    ${sword(82, 116, 44, 4, "#eef2ff", "#f2cf84", 0.72)}
    ${sparkle(20,38,2.2,"#fff3c9")}${sparkle(74,32,2.2,"#fff3c9")}
  `;

  ART[56] = `
    <rect x="6" y="20" width="84" height="122" fill="#232a4e"/>
    <path d="M44 108 L56 84 L68 108 Z" fill="#c9467a"/><path d="M56 84 L68 108 H60 Z" fill="#a82f55"/>
    <path d="M64 110 L76 90 L88 110 Z" fill="#3e8fc9"/>
    <path d="M56 108 L52 108 L56 98 Z" fill="#2a3358"/>
    <path d="M6 142 V108 Q30 100 54 108 Q74 102 90 108 V142 H6 Z" fill="#3a446e"/>
    ${sword(72, 128, 38, 0, "#eef2ff", "#f2cf84", 0.8)}
    ${sword(82, 130, 36, 0, "#eef2ff", "#f2cf84", 0.8)}
    <path d="M22 76 Q34 68 44 76 L48 120 H18 Z" fill="#e09a3c"/>
    <circle cx="34" cy="66" r="5.6" fill="#f1c9a5"/>
    <path d="M24 68 q4 -10 14 -9 l4 8 q-10 -3 -18 1 Z" fill="#c9467a"/>
    <path d="M22 120 L16 134 M44 120 L50 134" stroke="#3a2a22" stroke-width="4" stroke-linecap="round"/>
    <path d="M42 86 Q52 84 58 80" stroke="#e09a3c" stroke-width="4.4" stroke-linecap="round"/>
    ${sword(52, 88, 40, 68, "#eef2ff", "#f2cf84", 0.72)}
    ${sword(50, 86, 40, 78, "#eef2ff", "#f2cf84", 0.72)}
    ${sword(48, 88, 40, 88, "#eef2ff", "#f2cf84", 0.72)}
    ${sword(54, 90, 38, 58, "#eef2ff", "#f2cf84", 0.7)}
    ${sword(46, 84, 38, 98, "#eef2ff", "#f2cf84", 0.7)}
    ${sparkle(20,38,2.2,"#fff3c9")}
  `;

  ART[57] = `
    <rect x="6" y="20" width="84" height="122" fill="#2a3358"/>
    <path d="M64 62 L76 46 L90 66 V76 H64 Z" fill="#3a446e"/>
    <rect x="72" y="42" width="10" height="22" fill="#4a5580"/><path d="M72 42 h3 v-4 h4 v4 h3 Z" fill="#4a5580"/>
    <path d="M6 142 V108 Q30 100 54 108 Q74 102 90 108 V142 H6 Z" fill="#3a446e"/>
    <path d="M6 124 q14 -4 28 0 t28 0 t28 0" stroke="#6a76a0" stroke-width="1.4" fill="none" opacity="0.7"/>
    <path d="M36 78 H60 L64 128 H32 Z" fill="#e9eef8"/>
    <path d="M40 90 h16 M38 104 h20" stroke="#b8c2dc" stroke-width="1.2"/>
    <circle cx="48" cy="68" r="6.4" fill="#f1c9a5"/>
    <rect x="41" y="65" width="14" height="4.4" rx="1.6" fill="#8a96bb"/>
    <path d="M42 61 q6 -5 12 0" fill="none" stroke="#3a2a22" stroke-width="3"/>
    <path d="M38 84 q10 6 20 0 M37 98 q11 5 22 0 M38 112 q10 4 20 0" stroke="#c9a35e" stroke-width="2.2" fill="none"/>
    ${sword(16, 122, 62, -8, "#eef2ff", "#f2cf84", 0.82)}
    ${sword(24, 132, 56, -4, "#eef2ff", "#f2cf84", 0.8)}
    ${sword(32, 140, 52, 0, "#eef2ff", "#f2cf84", 0.78)}
    ${sword(64, 140, 52, 0, "#eef2ff", "#f2cf84", 0.78)}
    ${sword(72, 132, 56, 4, "#eef2ff", "#f2cf84", 0.8)}
    ${sword(80, 122, 62, 8, "#eef2ff", "#f2cf84", 0.82)}
    ${sword(40, 128, 54, -2, "#eef2ff", "#f2cf84", 0.72)}
    ${sword(56, 128, 54, 2, "#eef2ff", "#f2cf84", 0.72)}
  `;

  ART[58] = `
    <rect x="6" y="20" width="84" height="122" fill="#1a1c38"/>
    ${sword(18, 58, 18, 0, "#c9d2ea", "#c9a35e", 0.62)}${sword(28, 58, 18, 0, "#c9d2ea", "#c9a35e", 0.62)}${sword(38, 58, 18, 0, "#c9d2ea", "#c9a35e", 0.62)}
    ${sword(58, 58, 18, 0, "#c9d2ea", "#c9a35e", 0.62)}${sword(68, 58, 18, 0, "#c9d2ea", "#c9a35e", 0.62)}${sword(78, 58, 18, 0, "#c9d2ea", "#c9a35e", 0.62)}
    ${sword(24, 84, 18, 0, "#c9d2ea", "#c9a35e", 0.62)}${sword(38, 84, 18, 0, "#c9d2ea", "#c9a35e", 0.62)}${sword(52, 84, 18, 0, "#c9d2ea", "#c9a35e", 0.62)}
    <rect x="8" y="112" width="80" height="30" rx="4" fill="#3a3a60" stroke="#6a6a9a" stroke-width="1.2"/>
    <rect x="30" y="118" width="56" height="22" rx="6" fill="#5a6a9a"/>
    <g fill="#ff8fb3"><circle cx="40" cy="126" r="3"/><circle cx="54" cy="132" r="3"/><circle cx="68" cy="124" r="3"/><circle cx="78" cy="134" r="3"/></g>
    <g fill="#c9467a"><rect x="48" y="122" width="4" height="4" transform="rotate(45 50 124)"/><rect x="72" y="130" width="4" height="4" transform="rotate(45 74 132)"/></g>
    <path d="M22 116 Q30 96 44 100 L48 124 H20 Z" fill="#e9eef8"/>
    <circle cx="36" cy="96" r="6" fill="#f1c9a5"/>
    <path d="M30 94 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#3a2a22"/>
    <path d="M42 106 Q36 100 34 94 M28 106 Q32 100 33 94" stroke="#f1c9a5" stroke-width="3" stroke-linecap="round" fill="none"/>
    ${crescent(82, 36, 6, "#ffe7a0", 30)}
  `;

  ART[59] = `
    <rect x="6" y="20" width="84" height="52" fill="#1a1c38"/>
    <rect x="6" y="72" width="84" height="20" fill="#ffd76e"/>
    <rect x="6" y="72" width="84" height="7" fill="#ffe7a0"/>
    <path d="M6 92 H90 V142 H6 Z" fill="#1a2448"/>
    <path d="M6 100 q8 -3 16 0 t16 0 t16 0 t16 0 t16 0" stroke="#9fb4e0" stroke-width="1.2" fill="none" opacity="0.6"/>
    <path d="M6 142 V106 Q30 98 54 106 Q74 100 90 106 V142 H6 Z" fill="#2a3358"/>
    <path d="M22 122 Q30 112 48 112 Q66 112 76 122 L78 130 H20 Z" fill="#c9d2ea"/>
    <circle cx="24" cy="120" r="5.4" fill="#f1c9a5"/>
    <path d="M18 118 q6 -6 12 -1 q-6 -1 -12 1 Z" fill="#3a2a22"/>
    ${sword(34, 116, 36, 0, "#eef2ff", "#f2cf84", 0.72)}
    ${sword(40, 114, 40, 0, "#eef2ff", "#f2cf84", 0.72)}
    ${sword(46, 112, 42, 0, "#eef2ff", "#f2cf84", 0.72)}
    ${sword(52, 112, 42, 0, "#eef2ff", "#f2cf84", 0.72)}
    ${sword(58, 113, 40, 0, "#eef2ff", "#f2cf84", 0.72)}
    ${sword(64, 114, 38, 0, "#eef2ff", "#f2cf84", 0.72)}
    ${sword(70, 116, 34, 0, "#eef2ff", "#f2cf84", 0.72)}
    ${sword(37, 116, 34, 0, "#eef2ff", "#f2cf84", 0.66)}
    ${sword(49, 112, 38, 0, "#eef2ff", "#f2cf84", 0.66)}
    ${sword(61, 114, 36, 0, "#eef2ff", "#f2cf84", 0.66)}
    ${sparkle(20,36,2.2,"#fff3c9")}${sparkle(70,30,2.2,"#fff3c9")}
  `;

  ART[60] = `
    <rect x="6" y="20" width="84" height="122" fill="#3a6a8a"/>
    ${cloud(24,40,0.62,"#dfe8ff","#9fb4e0")}${cloud(72,34,0.55,"#dfe8ff","#9fb4e0")}
    <path d="M26 52 q4 -4 8 0 M66 48 q4 -4 8 0" stroke="#2a3358" stroke-width="1.6" fill="none"/>
    <path d="M6 142 V112 Q30 100 54 112 Q74 104 90 114 V142 H6 Z" fill="#4a7a6a"/>
    <path d="M6 126 Q30 118 54 126 Q74 120 90 128 V142 H6 Z" fill="#3a6a5a"/>
    <path d="M34 74 H50 L54 124 H30 Z" fill="#c9467a"/>
    <path d="M34 74 L26 88 L32 96 L40 74 Z M50 74 L58 88 L52 96 L44 74 Z" fill="#e09a3c"/>
    <path d="M36 88 h12 M34 104 h16" stroke="#ffd76e" stroke-width="1.2"/>
    <circle cx="42" cy="64" r="5.6" fill="#f1c9a5"/>
    <path d="M36 62 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#e0a84a"/>
    <path d="M48 60 q8 2 10 8" stroke="#e0a84a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M34 84 Q28 90 34 96 M50 80 Q58 78 58 70" stroke="#c9467a" stroke-width="4.2" stroke-linecap="round" fill="none"/>
    ${sword(44, 110, 56, -6, "#eef2ff", "#f2cf84", 1)}
    <path d="M38 96 Q42 104 44 108 M50 96 Q46 104 44 108" stroke="#f1c9a5" stroke-width="3" stroke-linecap="round" fill="none"/>
    ${sparkle(20,58,2.2,"#fff3c9")}${sparkle(80,56,2.2,"#fff3c9")}
  `;

  ART[61] = `
    <rect x="6" y="20" width="84" height="122" fill="#3a6a8a"/>
    ${cloud(20,38,0.62,"#dfe8ff","#9fb4e0")}${cloud(70,32,0.62,"#dfe8ff","#9fb4e0")}${cloud(44,36,0.5,"#dfe8ff","#9fb4e0")}
    <g fill="#2f6a55"><path d="M10 98 q8 -6 14 0 q-6 6 -14 0 Z M12 110 q8 -6 14 0 q-6 6 -14 0 Z M74 96 q8 -6 14 0 q-6 6 -14 0 Z"/></g>
    <path d="M6 142 V112 Q30 102 54 112 Q74 104 90 114 V142 H6 Z" fill="#4a7a6a"/>
    ${horse(44, 96, 0.9, "#fffaf2", "#e6e2dd", "#c9467a", "gallop")}
    <path d="M38 62 H52 L56 94 H34 Z" fill="#9aa0b8"/>
    <path d="M34 60 Q20 52 14 58 Q24 62 34 68 Z" fill="#3e8fc9"/>
    <circle cx="45" cy="54" r="5.6" fill="#dfe6f5"/>
    <path d="M40 52 q5 -8 11 -1 l2 6 l-4 -2 Z" fill="#c9467a"/>
    <path d="M52 64 L62 54" stroke="#9aa0b8" stroke-width="4.4" stroke-linecap="round"/>
    ${sword(62, 54, 44, 26, "#eef2ff", "#f2cf84", 0.9)}
    <path d="M10 76 h14 M8 86 h10 M70 122 h16 M56 128 h14" stroke="#dfe8ff" stroke-width="1.4" opacity="0.6" stroke-linecap="round"/>
  `;

  ART[62] = `
    <rect x="6" y="20" width="84" height="122" fill="#3a5a8a"/>
    ${cloud(20,38,0.6,"#dfe8ff","#9fb4e0")}${cloud(74,34,0.55,"#dfe8ff","#9fb4e0")}
    <rect x="24" y="50" width="48" height="84" rx="5" fill="#6d7391" stroke="#eef2ff" stroke-width="1.4"/>
    <path d="M24 54 q-6 -10 2 -14 q6 6 6 14 Z M72 54 q6 -10 -2 -14 q-6 6 -6 14 Z" fill="#c9d2ea"/>
    <path d="M30 64 q4 -4 8 0 M60 64 q4 -4 8 0" stroke="#c9d2ea" stroke-width="1.6" fill="none"/>
    <path d="M38 76 H60 L64 126 H34 Z" fill="#dfe8ff"/>
    <path d="M38 76 L32 106 L44 114 L46 76 Z" fill="#5a6a9a"/>
    <path d="M40 90 h16 M38 104 h20" stroke="#8aa0c8" stroke-width="1.2"/>
    <circle cx="44" cy="64" r="6" fill="#f1c9a5"/>
    <path d="M38 62 q6 -9 14 -2 q-8 -1 -14 2 Z" fill="#3a2a22"/>
    ${crown(44,58,0.6,"#eef2ff","#5a6a9a","#3e8fc9")}
    ${sword(66, 98, 52, 0, "#eef2ff", "#f2cf84", 0.94)}
    <path d="M60 86 Q66 92 66 96" stroke="#dfe8ff" stroke-width="4.4" stroke-linecap="round" fill="none"/>
    <path d="M34 82 Q24 80 20 72" stroke="#dfe8ff" stroke-width="4.4" stroke-linecap="round" fill="none"/>
    <circle cx="19" cy="70" r="3" fill="#f1c9a5"/>
    <g transform="translate(20 104)"><path d="M0 0 q-8 -8 -10 -2 q2 8 10 2 Z M0 0 q8 -8 10 -2 q-2 8 -10 2 Z" fill="#ffb3d1"/><path d="M0 -2 v6" stroke="#3a2a22" stroke-width="1.2"/></g>
    ${sparkle(76,48,2.2,"#fff3c9")}
  `;

  ART[63] = `
    <rect x="6" y="20" width="84" height="122" fill="#3a5a8a"/>
    ${cloud(20,38,0.55,"#dfe8ff","#9fb4e0")}${cloud(74,34,0.55,"#dfe8ff","#9fb4e0")}
    <g transform="translate(20 58)"><path d="M0 0 q-8 -8 -10 -2 q2 8 10 2 Z M0 0 q8 -8 10 -2 q-2 8 -10 2 Z" fill="#ffb3d1"/><path d="M0 -2 v6" stroke="#3a2a22" stroke-width="1.2"/></g>
    <g transform="translate(78 52) scale(0.8)"><path d="M0 0 q-8 -8 -10 -2 q2 8 10 2 Z M0 0 q8 -8 10 -2 q-2 8 -10 2 Z" fill="#ffe08a"/><path d="M0 -2 v6" stroke="#3a2a22" stroke-width="1.2"/></g>
    <rect x="24" y="50" width="48" height="84" rx="5" fill="#5a6080" stroke="#eef2ff" stroke-width="1.4"/>
    <path d="M24 54 q-6 -10 2 -14 q6 6 6 14 Z M72 54 q6 -10 -2 -14 q-6 6 -6 14 Z" fill="#c9d2ea"/>
    <path d="M36 74 H60 L64 124 H32 Z" fill="#5a3a9a"/>
    <path d="M36 74 L28 104 L42 114 L46 74 Z M60 74 L68 104 L54 114 L50 74 Z" fill="#3e8fc9"/>
    <path d="M40 88 h16 M38 102 h20" stroke="#c9d2ea" stroke-width="1.2" opacity="0.8"/>
    <circle cx="48" cy="64" r="6" fill="#f1c9a5"/>
    <path d="M42 68 q6 8 12 0 v5 q-6 4 -12 0 Z" fill="#dfe8ff"/>
    ${crown(48,58,0.64,"#eef2ff","#5a6a9a","#3e8fc9")}
    ${sword(68, 104, 64, 0, "#eef2ff", "#f2cf84", 1)}
    <path d="M60 90 Q66 96 68 100" stroke="#5a3a9a" stroke-width="4.4" stroke-linecap="round" fill="none"/>
    <path d="M34 84 Q26 88 26 96" stroke="#5a3a9a" stroke-width="4.4" stroke-linecap="round" fill="none"/>
  `;

  /* ===== 펜타클 (흙 · 현실) 64~77 ===== */
  ART[64] = `
    <rect x="6" y="20" width="84" height="122" fill="#1f4a36"/>
    <path d="M6 104 L24 78 L38 96 L54 72 L70 98 L82 84 L90 100 V142 H6 Z" fill="#2a5a40"/>
    <path d="M54 72 L59 82 L54 86 L49 82 Z M24 78 L28 86 L24 90 L20 86 Z" fill="#c9e8d0"/>
    <path d="M6 142 V118 Q30 108 54 118 Q74 110 90 118 V142 H6 Z" fill="#3f8a5a"/>
    <g fill="#2f7a4f"><circle cx="14" cy="122" r="8"/><circle cx="28" cy="118" r="9"/><circle cx="68" cy="118" r="9"/><circle cx="82" cy="124" r="8"/></g>
    <g fill="#fffaf0"><circle cx="12" cy="118" r="3"/><circle cx="30" cy="110" r="3"/><circle cx="70" cy="110" r="3"/><circle cx="84" cy="118" r="3"/></g>
    <g fill="#ffb3d1"><circle cx="20" cy="112" r="2.6"/><circle cx="76" cy="114" r="2.6"/><circle cx="6" cy="128" r="2.6"/><circle cx="88" cy="130" r="2.6"/></g>
    <path d="M22 104 Q48 60 74 104" fill="none" stroke="#3f9a6e" stroke-width="5"/>
    <g fill="#ffb3d1"><circle cx="30" cy="82" r="2.6"/><circle cx="40" cy="70" r="2.6"/><circle cx="56" cy="70" r="2.6"/><circle cx="66" cy="82" r="2.6"/></g>
    ${cloud(20,52,0.62,"#dfe8ff","#9fb4e0")}
    <path d="M28 54 Q38 48 46 54 L48 60 Q40 62 30 60 Z" fill="#f1c9a5"/>
    ${pentacle(50, 64, 17, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${sparkle(22,32,2.4,"#fff3c9")}${sparkle(78,36,2.4,"#fff3c9")}
  `;

  ART[65] = `
    <rect x="6" y="20" width="84" height="122" fill="#1f4a36"/>
    <path d="M6 110 H90 V142 H6 Z" fill="#2a6a9a"/>
    <path d="M6 112 q8 -8 16 0 t16 0 t16 0 t16 0 t16 0 V122 H6 Z" fill="#3a8ab8"/>
    <path d="M6 126 q8 -8 16 0 t16 0 t16 0 t16 0 t16 0 V138 H6 Z" fill="#2a6a9a"/>
    <g fill="#fff6dc"><path d="M12 104 l3 -6 l3 6 Z M18 102 l4 -7 l4 7 Z"/></g>
    <path d="M10 106 h14" stroke="#c9467a" stroke-width="1.8"/>
    <g fill="#fff6dc"><path d="M66 100 l4 -7 l4 7 Z M74 98 l5 -8 l5 8 Z"/></g>
    <path d="M64 102 h18" stroke="#e09a3c" stroke-width="1.8"/>
    <path d="M34 72 Q48 62 62 72 L66 124 H30 Z" fill="#c9467a"/>
    <path d="M34 72 L26 104 L40 114 L46 72 Z M62 72 L70 104 L56 114 L50 72 Z" fill="#e09a3c"/>
    <circle cx="48" cy="62" r="6.4" fill="#f1c9a5"/>
    <path d="M38 54 H58 L54 42 H42 Z" fill="#c9467a"/>
    <path d="M40 72 L32 60 M56 72 L64 60" stroke="#c9467a" stroke-width="5" stroke-linecap="round"/>
    <path d="M22 70 C22 54 42 54 48 70 C54 86 74 86 74 70 C74 54 54 54 48 70 C42 86 22 86 22 70 Z" fill="none" stroke="#8fd07f" stroke-width="3"/>
    ${pentacle(26, 58, 10, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(70, 56, 10, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${sparkle(20,34,2.2,"#fff3c9")}${sparkle(78,34,2.2,"#fff3c9")}
  `;

  ART[66] = `
    <rect x="6" y="20" width="84" height="122" fill="#3a2a4a"/>
    <path d="M10 110 V58 Q48 26 86 58 V110 Z" fill="#6a5a7a" stroke="#c9a35e" stroke-width="1.6"/>
    <path d="M18 110 V62 Q48 36 78 62 V110 Z" fill="#2a2240"/>
    ${pentacle(32, 58, 8.5, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(48, 50, 8.5, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(64, 58, 8.5, "#ffd76e", "#8a5a1a", "#fff6dc")}
    <rect x="10" y="108" width="26" height="8" rx="2" fill="#8a5a34"/>
    <path d="M12 116 v14 M34 116 v14" stroke="#5d3a1e" stroke-width="3"/>
    <path d="M14 84 Q22 78 30 84 L32 110 H12 Z" fill="#e09a3c"/>
    <circle cx="22" cy="76" r="5" fill="#f1c9a5"/>
    <path d="M16 74 q6 -7 12 -1 q-6 -2 -12 1 Z" fill="#5a3a22"/>
    <path d="M28 88 L40 82" stroke="#e09a3c" stroke-width="4" stroke-linecap="round"/>
    <path d="M40 82 l6 -4 M40 82 l4 6" stroke="#c9d2ea" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M46 86 Q54 80 60 86 L62 122 H44 Z" fill="#8a5a9a"/>
    <circle cx="53" cy="78" r="5" fill="#f1c9a5"/>
    <path d="M47 76 q6 -7 12 0" stroke="#e0e0e0" stroke-width="2.6" fill="none"/>
    <path d="M62 90 Q70 84 78 90 L80 122 H60 Z" fill="#c9a35e"/>
    <circle cx="70" cy="82" r="5" fill="#f1c9a5"/>
    <path d="M64 80 q6 -7 12 -1 q-6 -2 -12 1 Z" fill="#3a2a22"/>
    <rect x="56" y="96" width="16" height="12" fill="#fff6dc" transform="rotate(-8 64 102)"/>
    <path d="M60 100 h8 M60 104 h8" stroke="#8a5a1a" stroke-width="1"/>
    <path d="M6 142 V122 H90 V142 Z" fill="#4a3a5a"/>
  `;

  ART[67] = `
    <rect x="6" y="20" width="84" height="122" fill="#1f4a36"/>
    <rect x="8" y="90" width="14" height="30" fill="#2a5a40"/><rect x="24" y="82" width="12" height="38" fill="#3a6a4a"/>
    <rect x="64" y="84" width="14" height="36" fill="#3a6a4a"/><rect x="78" y="92" width="10" height="28" fill="#2a5a40"/>
    <path d="M8 90 l7 -6 l7 6 M24 82 l6 -5 l6 5 M64 84 l7 -5 l7 5" fill="#2a5a40"/>
    <rect x="30" y="60" width="36" height="62" rx="4" fill="#6d6391"/>
    <path d="M34 80 H62 L66 124 H30 Z" fill="#c9467a"/>
    <path d="M34 80 L28 104 L40 112 L44 80 Z M62 80 L68 104 L56 112 L52 80 Z" fill="#5a9a6e"/>
    <circle cx="48" cy="70" r="6" fill="#f1c9a5"/>
    ${crown(48, 62, 0.62, "#ffd76e", "#8a5a1a", "#c9467a")}
    ${pentacle(48, 96, 11, "#ffd76e", "#8a5a1a", "#fff6dc")}
    <path d="M38 94 Q44 90 48 92 M58 94 Q52 90 48 92" stroke="#c9467a" stroke-width="4" stroke-linecap="round"/>
    ${pentacle(48, 42, 9, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(30, 128, 8, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(66, 128, 8, "#ffd76e", "#8a5a1a", "#fff6dc")}
    <path d="M38 124 L30 124 M58 124 L66 124" stroke="#f1c9a5" stroke-width="3" stroke-linecap="round"/>
    <path d="M6 142 V134 H90 V142 Z" fill="#14382a"/>
    ${sparkle(20,40,2.2,"#fff3c9")}${sparkle(76,44,2.2,"#fff3c9")}
  `;

  ART[68] = `
    <rect x="6" y="20" width="84" height="122" fill="#1a2a4a"/>
    <path d="M6 142 V112 Q30 104 54 112 Q74 106 90 114 V142 H6 Z" fill="#a8b8d8"/>
    <path d="M6 126 Q30 118 54 126 Q74 120 90 128 V142 H6 Z" fill="#8a9cc4"/>
    <circle cx="74" cy="62" r="24" fill="#ffd76e" opacity="0.14"/>
    <path d="M60 44 Q74 30 88 44 V88 H60 Z" fill="#1a2444" stroke="#ffd76e" stroke-width="1.8"/>
    <g><circle cx="74" cy="54" r="4" fill="#ffd76e"/><circle cx="66" cy="68" r="3.4" fill="#ffd76e"/><circle cx="82" cy="68" r="3.4" fill="#ffd76e"/><circle cx="74" cy="78" r="3.4" fill="#ffd76e"/><circle cx="74" cy="66" r="3.4" fill="#ffd76e"/></g>
    ${pentacle(74, 54, 4.4, "#ffd76e", "#8a5a1a", "#5a3a14")}
    ${pentacle(66, 68, 3.8, "#ffd76e", "#8a5a1a", "#5a3a14")}
    ${pentacle(82, 68, 3.8, "#ffd76e", "#8a5a1a", "#5a3a14")}
    ${pentacle(74, 78, 3.8, "#ffd76e", "#8a5a1a", "#5a3a14")}
    ${pentacle(74, 64, 3.8, "#ffd76e", "#8a5a1a", "#5a3a14")}
    <path d="M60 44 Q74 30 88 44" fill="none" stroke="#ffd76e" stroke-width="2"/>
    <path d="M18 82 Q30 76 40 84 L44 128 H14 Z" fill="#7a5a4a"/>
    <circle cx="30" cy="74" r="5.4" fill="#f1c9a5"/>
    <path d="M23 72 Q30 62 38 72 L38 82 Q30 78 23 80 Z" fill="#8a6a5a"/>
    <path d="M24 100 l12 8 M38 98 l-12 8" stroke="#c9b8a8" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M16 128 L14 138 M42 128 L44 138" stroke="#5a3a2a" stroke-width="4" stroke-linecap="round"/>
    <path d="M20 100 L14 128" stroke="#5a3a2a" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M54 90 Q62 84 70 90 L72 124 H52 Z" fill="#5a6a8a"/>
    <circle cx="62" cy="82" r="5" fill="#f1c9a5"/>
    <path d="M55 80 Q62 70 69 80 L70 88 Q62 84 55 86 Z" fill="#6a7a9a"/>
    <path d="M56 124 L54 136 M70 124 L72 136" stroke="#3a4a6a" stroke-width="3.6" stroke-linecap="round"/>
    <g fill="#fffaf0"><circle cx="16" cy="36" r="1.6"/><circle cx="34" cy="44" r="1.4"/><circle cx="48" cy="34" r="1.6"/><circle cx="24" cy="56" r="1.4"/><circle cx="44" cy="56" r="1.4"/><circle cx="10" cy="70" r="1.4"/><circle cx="86" cy="100" r="1.4"/><circle cx="50" cy="76" r="1.4"/></g>
  `;

  ART[69] = `
    <rect x="6" y="20" width="84" height="122" fill="#1f4a36"/>
    <path d="M6 142 V114 Q30 106 54 114 Q74 108 90 116 V142 H6 Z" fill="#3f8a5a"/>
    <path d="M36 70 H60 L64 122 H32 Z" fill="#c9467a"/>
    <path d="M36 70 L28 102 L42 112 L46 70 Z M60 70 L68 102 L54 112 L50 70 Z" fill="#e09a3c"/>
    <path d="M40 84 h16 M38 100 h20" stroke="#ffd76e" stroke-width="1.2" opacity="0.8"/>
    <circle cx="48" cy="60" r="6.4" fill="#f1c9a5"/>
    <path d="M42 68 q6 8 12 0 v5 q-6 4 -12 0 Z" fill="#5a3a22"/>
    ${crown(48, 54, 0.6, "#ffd76e", "#8a5a1a", "#c9467a")}
    <path d="M36 84 L22 62" stroke="#c9467a" stroke-width="4.4" stroke-linecap="round"/>
    <g transform="translate(22 66)">
      <path d="M-15 -4 H15" stroke="#ffd76e" stroke-width="2"/>
      <path d="M-15 -4 L-15 2 M15 -4 L15 2" stroke="#ffd76e" stroke-width="1.2"/>
      <path d="M-21 10 Q-15 2 -9 10 Z M9 10 Q15 2 21 10 Z" fill="#ffd76e" stroke="#8a5a1a" stroke-width="1"/>
      <path d="M0 -8 V16 M-7 16 H7" stroke="#ffd76e" stroke-width="2"/>
    </g>
    ${pentacle(15, 72, 3.2, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(29, 72, 3.2, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(60, 74, 4.4, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(58, 88, 4.4, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(58, 100, 4.4, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(63, 113, 4.4, "#ffd76e", "#8a5a1a", "#fff6dc")}
    <path d="M16 118 Q24 112 32 118 L34 138 H14 Z" fill="#5a9a6e"/>
    <circle cx="24" cy="110" r="4.6" fill="#f1c9a5"/>
    <path d="M28 122 L38 114" stroke="#5a9a6e" stroke-width="3.6" stroke-linecap="round"/>
    <path d="M62 118 Q70 112 78 118 L80 138 H60 Z" fill="#6a7a9a"/>
    <circle cx="70" cy="110" r="4.6" fill="#f1c9a5"/>
    <path d="M66 122 L56 114" stroke="#6a7a9a" stroke-width="3.6" stroke-linecap="round"/>
    ${sparkle(20,36,2.2,"#fff3c9")}${sparkle(74,34,2.2,"#fff3c9")}
  `;

  ART[70] = `
    <rect x="6" y="20" width="84" height="122" fill="#1f4a36"/>
    ${sun(22,38,7,"#ffe7a0",0)}
    <path d="M6 142 V112 Q30 102 54 112 Q74 104 90 114 V142 H6 Z" fill="#3f8a5a"/>
    <path d="M6 128 Q30 120 54 128 Q74 122 90 130 V142 H6 Z" fill="#2f6a44"/>
    <path d="M58 128 Q50 108 60 88 Q70 74 84 86 Q94 102 86 128 Z" fill="#2f7a4f"/>
    <path d="M62 100 q8 -8 16 0 M60 114 q10 -8 20 0" stroke="#3f9a6e" stroke-width="2" fill="none"/>
    ${pentacle(64, 96, 6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(76, 92, 6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(70, 108, 6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(82, 106, 6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(62, 120, 6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(76, 122, 6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(86, 120, 5.6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    <path d="M22 76 Q32 70 40 76 L44 122 H18 Z" fill="#5a9a6e"/>
    <circle cx="30" cy="68" r="5.4" fill="#f1c9a5"/>
    <path d="M24 66 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#8a5a2a"/>
    <path d="M22 122 L20 134 M42 122 L44 134" stroke="#5a3a22" stroke-width="4" stroke-linecap="round"/>
    <path d="M40 88 L50 76" stroke="#5a9a6e" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M50 130 L54 56" stroke="#c98a4a" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M46 56 h14 l-4 4 h-10 Z" fill="#c9d2ea"/>
    ${sparkle(60,34,2.2,"#fff3c9")}${sparkle(82,44,2.2,"#fff3c9")}
  `;

  ART[71] = `
    <rect x="6" y="20" width="84" height="122" fill="#1f4a36"/>
    <path d="M40 108 L52 88 L64 108 Z" fill="#3a6a4a"/>
    <rect x="56" y="94" width="10" height="14" fill="#c9b8a0"/><path d="M56 94 l5 -5 l5 5 Z" fill="#c9467a"/>
    <path d="M6 142 V112 Q30 104 54 112 Q74 106 90 114 V142 H6 Z" fill="#3f8a5a"/>
    <rect x="22" y="110" width="34" height="8" rx="2" fill="#8a5a34"/>
    <path d="M24 118 v12 M52 118 v12" stroke="#5d3a1e" stroke-width="3"/>
    <path d="M26 82 Q36 76 44 82 L48 110 H24 Z" fill="#c9467a"/>
    <circle cx="36" cy="74" r="5.4" fill="#f1c9a5"/>
    <path d="M30 72 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#5a3a22"/>
    <path d="M26 96 L44 90" stroke="#c9467a" stroke-width="4.4" stroke-linecap="round"/>
    <path d="M44 90 l8 -4" stroke="#c98a4a" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="50" y="82" width="10" height="6" rx="1" fill="#c9d2ea" transform="rotate(-20 55 85)"/>
    ${pentacle(50, 104, 7, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(60, 124, 5.4, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(72, 50, 6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(72, 66, 6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(72, 82, 6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(72, 98, 6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(72, 114, 6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(72, 130, 6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    <path d="M66 44 v94" stroke="#8a5a1a" stroke-width="1.6" opacity="0.5"/>
    ${sparkle(20,38,2.2,"#fff3c9")}
  `;

  ART[72] = `
    <rect x="6" y="20" width="84" height="122" fill="#1f4a36"/>
    ${sun(70,38,7,"#ffe7a0",0)}
    <path d="M6 142 V110 Q30 100 54 110 Q74 102 90 112 V142 H6 Z" fill="#3f8a5a"/>
    <path d="M6 128 Q30 120 54 128 Q74 122 90 130 V142 H6 Z" fill="#2f6a44"/>
    <g fill="#2f7a4f"><circle cx="16" cy="96" r="10"/><circle cx="30" cy="92" r="9"/><circle cx="80" cy="96" r="10"/></g>
    ${pentacle(14, 78, 5.4, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(26, 88, 5.4, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(14, 100, 5.4, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(24, 112, 5.4, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(80, 78, 5.4, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(84, 90, 5.4, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(78, 102, 5.4, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(16, 118, 5.4, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(82, 114, 5.4, "#ffd76e", "#8a5a1a", "#fff6dc")}
    <path d="M36 78 H56 L62 130 H30 Z" fill="#c9467a"/>
    <path d="M36 78 L30 108 L42 118 L46 78 Z M56 78 L62 104 L52 114 L50 78 Z" fill="#e09a3c"/>
    <path d="M38 92 h16 M36 108 h20" stroke="#ffd76e" stroke-width="1.2" opacity="0.8"/>
    <circle cx="46" cy="68" r="6" fill="#f1c9a5"/>
    <path d="M40 66 q6 -9 14 -2 q-8 -1 -14 2 Z" fill="#6b4226"/>
    <path d="M38 84 Q28 82 26 74" stroke="#c9467a" stroke-width="4.4" stroke-linecap="round" fill="none"/>
    <g transform="translate(24 70)">
      <path d="M-6 0 Q0 -8 6 -2 Q2 4 -6 0 Z" fill="#8a5a34"/>
      <circle cx="5" cy="-4" r="3" fill="#8a5a34"/><path d="M8 -4 l4 1 l-3 2 Z" fill="#ffd76e"/>
      <path d="M-4 2 l-2 6 M4 0 l2 6" stroke="#5a3a22" stroke-width="1.6"/>
    </g>
    <g transform="translate(74 132)">
      <circle cx="0" cy="-4" r="5" fill="#c9a35e" stroke="#8a5a1a" stroke-width="1"/>
      <path d="M0 -4 a2 2 0 1 0 2 2" fill="none" stroke="#8a5a1a" stroke-width="1"/>
      <path d="M-5 2 H8 q4 0 4 2 H-5 Z" fill="#dfe8c0"/>
    </g>
  `;

  ART[73] = `
    <rect x="6" y="20" width="84" height="122" fill="#1f4a36"/>
    <path d="M14 96 V56 Q48 28 82 56 V96 Z" fill="#8a7a5a" stroke="#c9a35e" stroke-width="1.6"/>
    <path d="M24 96 V60 Q48 40 72 60 V96 Z" fill="#2a4a3a"/>
    <path d="M30 96 V62 Q48 46 66 62 V96 Z" fill="#1a3a2a"/>
    ${pentacle(24, 50, 5.6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(32, 42, 5.6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(42, 36, 5.6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(54, 36, 5.6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(64, 42, 5.6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(72, 50, 5.6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(20, 66, 5.6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(76, 66, 5.6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(20, 82, 5.6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${pentacle(76, 82, 5.6, "#ffd76e", "#8a5a1a", "#fff6dc")}
    <path d="M6 142 V112 Q30 102 54 112 Q74 104 90 114 V142 H6 Z" fill="#3f8a5a"/>
    <path d="M6 128 Q30 120 54 128 Q74 122 90 130 V142 H6 Z" fill="#2f6a44"/>
    <rect x="10" y="112" width="28" height="14" rx="3" fill="#6b4226"/>
    <path d="M14 88 Q24 82 32 88 L36 116 H12 Z" fill="#8a5a9a"/>
    <circle cx="24" cy="80" r="5.4" fill="#f1c9a5"/>
    <path d="M19 84 q5 8 10 0 v4 q-5 3 -10 0 Z" fill="#e0e0e0"/>
    <path d="M17 78 q7 -6 14 0" stroke="#c9c9c9" stroke-width="2" fill="none"/>
    <path d="M32 92 L44 94" stroke="#8a5a9a" stroke-width="4" stroke-linecap="round"/>
    <path d="M46 96 l8 -4 M46 100 l8 4" stroke="#8a5a9a" stroke-width="3.6" stroke-linecap="round"/>
    <g transform="translate(44 122)" fill="#c99a5a">
      <ellipse cx="0" cy="0" rx="7" ry="4"/><circle cx="7" cy="-3" r="4"/><path d="M3 -6 l-1 -4 l3 2 Z M9 -6 l3 -3 l-2 4 Z"/>
      <path d="M-6 3 l-2 6 M0 3 l0 6 M5 3 l2 6" stroke="#c99a5a" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M-7 0 q-5 -3 -4 -7" stroke="#c99a5a" stroke-width="2" fill="none" stroke-linecap="round"/>
    </g>
    <path d="M62 92 Q68 86 74 92 L76 126 H60 Z" fill="#c9467a"/>
    <circle cx="68" cy="84" r="4.8" fill="#f1c9a5"/>
    <path d="M74 96 Q80 90 86 96 L88 126 H72 Z" fill="#3e8fc9"/>
    <circle cx="80" cy="88" r="4.8" fill="#f1c9a5"/>
    <path d="M50 108 Q54 104 58 108 L58 124 H50 Z" fill="#ffd76e"/>
    <circle cx="54" cy="102" r="3.8" fill="#f1c9a5"/>
    ${sparkle(48,24,2.2,"#fff3c9")}
  `;

  ART[74] = `
    <rect x="6" y="20" width="84" height="122" fill="#3a6a9a"/>
    <path d="M6 142 V104 Q30 96 54 104 Q74 98 90 106 V142 H6 Z" fill="#3f8a5a"/>
    <path d="M6 118 Q30 110 54 118 Q74 112 90 120 V142 H6 Z" fill="#2f7a4f"/>
    <g stroke="#256040" stroke-width="1.4" fill="none" opacity="0.7"><path d="M10 132 q20 -6 40 0 q18 5 36 0 M16 124 q18 -5 36 0 q16 4 32 0"/></g>
    <g fill="#2f7a4f"><ellipse cx="14" cy="96" rx="8" ry="10"/><ellipse cx="82" cy="94" rx="8" ry="10"/></g>
    <path d="M14 104 v6 M82 102 v6" stroke="#6b4226" stroke-width="2.4"/>
    <path d="M32 76 H50 L54 126 H28 Z" fill="#c9467a"/>
    <path d="M32 76 L24 90 L30 98 L38 76 Z M50 76 L58 90 L52 98 L44 76 Z" fill="#e09a3c"/>
    <path d="M34 90 h14 M32 106 h18" stroke="#ffd76e" stroke-width="1.2"/>
    <circle cx="41" cy="66" r="5.6" fill="#f1c9a5"/>
    <path d="M35 64 q6 -8 12 -1 q-6 -2 -12 1 Z" fill="#5a3a22"/>
    <path d="M47 56 q8 -2 12 4 l-4 4 q-4 -4 -8 -2 Z" fill="#3e8fc9"/>
    <path d="M34 88 Q42 82 50 76 M48 88 Q54 82 54 76" stroke="#c9467a" stroke-width="4.2" stroke-linecap="round" fill="none"/>
    ${pentacle(56, 66, 10, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${sparkle(24,40,2.2,"#fff3c9")}${sparkle(74,40,2.2,"#fff3c9")}
  `;

  ART[75] = `
    <rect x="6" y="20" width="84" height="122" fill="#3a6a9a"/>
    ${sun(22,38,7,"#ffe7a0",0)}
    <path d="M6 142 V108 Q30 100 54 108 Q74 102 90 110 V142 H6 Z" fill="#8a6a3a"/>
    <g stroke="#6b4a24" stroke-width="1.4" fill="none" opacity="0.8"><path d="M8 116 q20 -6 40 0 q18 5 36 0 M12 126 q18 -5 36 0 q16 4 32 0 M8 136 q20 -5 40 0 q18 4 36 0"/></g>
    <g fill="#2f7a4f"><ellipse cx="12" cy="100" rx="7" ry="8"/><ellipse cx="84" cy="98" rx="7" ry="8"/></g>
    ${horse(44, 100, 0.88, "#2a2440", "#4a3a60", "#c9467a", null)}
    <path d="M38 64 H52 L56 96 H34 Z" fill="#9aa0b8"/>
    <path d="M36 64 L30 90 L40 96 L44 64 Z" fill="#2a5a4a"/>
    <circle cx="45" cy="56" r="5.4" fill="#dfe6f5"/>
    <path d="M40 54 q5 -8 11 -1 l2 6 l-4 -2 Z" fill="#2a5a4a"/>
    <path d="M50 66 Q58 66 60 72" stroke="#9aa0b8" stroke-width="4.2" stroke-linecap="round" fill="none"/>
    ${pentacle(64, 72, 9, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${sparkle(78,36,2.2,"#fff3c9")}
  `;

  ART[76] = `
    <rect x="6" y="20" width="84" height="122" fill="#1f4a36"/>
    <g fill="#2f7a4f"><circle cx="12" cy="70" r="12"/><circle cx="84" cy="70" r="12"/><circle cx="14" cy="120" r="12"/><circle cx="82" cy="120" r="12"/></g>
    <g fill="#ffb3d1"><circle cx="10" cy="62" r="3"/><circle cx="20" cy="72" r="3"/><circle cx="80" cy="62" r="3"/><circle cx="88" cy="74" r="3"/><circle cx="10" cy="112" r="3"/><circle cx="86" cy="112" r="3"/></g>
    <g fill="#fffaf0"><circle cx="16" cy="64" r="2.4"/><circle cx="82" cy="76" r="2.4"/><circle cx="16" cy="124" r="2.4"/><circle cx="80" cy="126" r="2.4"/></g>
    <rect x="26" y="48" width="44" height="84" rx="5" fill="#6d6391" stroke="#ffd76e" stroke-width="1.4"/>
    <path d="M26 52 q-6 -8 0 -12 q6 4 8 10 Z M70 52 q6 -8 0 -12 q-6 4 -8 10 Z" fill="#ffd76e"/>
    <path d="M36 74 H60 L64 124 H32 Z" fill="#e09a3c"/>
    <path d="M36 74 L28 104 L42 114 L46 74 Z M60 74 L68 104 L54 114 L50 74 Z" fill="#c9467a"/>
    <path d="M40 88 h16 M38 102 h20" stroke="#ffd76e" stroke-width="1.2" opacity="0.8"/>
    <circle cx="48" cy="64" r="6" fill="#f1c9a5"/>
    <path d="M41 62 q7 -9 14 0 q-7 -4 -14 0 Z" fill="#6b4226"/>
    ${crown(48, 56, 0.62, "#ffd76e", "#8a5a1a", "#8fd07f")}
    ${pentacle(48, 94, 11, "#ffd76e", "#8a5a1a", "#fff6dc")}
    <path d="M38 92 Q44 88 48 90 M58 92 Q52 88 48 90" stroke="#e09a3c" stroke-width="4" stroke-linecap="round"/>
    <path d="M64 110 L74 96" stroke="#ffd76e" stroke-width="2.4" stroke-linecap="round"/>
    <g transform="translate(22 130)">
      <ellipse cx="0" cy="0" rx="7" ry="5" fill="#dfe4ec"/><circle cx="6" cy="-4" r="4" fill="#dfe4ec"/>
      <path d="M4 -8 q-1 -7 3 -8 q2 3 -1 8 Z M8 -8 q2 -7 5 -7 q0 4 -3 8 Z" fill="#dfe4ec"/>
      <circle cx="8" cy="-4" r="0.9" fill="#c9467a"/>
    </g>
    <path d="M6 142 V134 H90 V142 Z" fill="#14382a"/>
  `;

  ART[77] = `
    <rect x="6" y="20" width="84" height="122" fill="#1f4a36"/>
    <path d="M6 100 V70 h8 v6 h8 v-6 h8 V100 Z M72 100 V70 h8 v6 h8 v-6 h8 V100 Z" fill="#2a4a3a"/>
    <rect x="6" y="100" width="84" height="42" fill="#1a3a2a"/>
    <path d="M10 104 Q20 112 32 108 M86 104 Q76 112 64 108" stroke="#6b4226" stroke-width="2.4" fill="none"/>
    <g fill="#8a5cc9"><circle cx="14" cy="110" r="2.6"/><circle cx="20" cy="114" r="2.6"/><circle cx="26" cy="112" r="2.6"/><circle cx="82" cy="110" r="2.6"/><circle cx="76" cy="114" r="2.6"/><circle cx="70" cy="112" r="2.6"/></g>
    <rect x="26" y="46" width="44" height="86" rx="5" fill="#5a4a3a" stroke="#ffd76e" stroke-width="1.4"/>
    <g fill="#c9a35e" stroke="#6b4a24" stroke-width="0.9"><path d="M26 50 q-8 -2 -6 -10 q8 2 10 8 Z M70 50 q8 -2 6 -10 q-8 2 -10 8 Z"/></g>
    <path d="M36 72 H60 L64 124 H32 Z" fill="#c9467a"/>
    <path d="M36 72 L28 102 L42 112 L46 72 Z M60 72 L68 102 L54 112 L50 72 Z" fill="#2f7a4f"/>
    <path d="M40 86 h16 M38 100 h20" stroke="#ffd76e" stroke-width="1.2" opacity="0.8"/>
    <circle cx="48" cy="62" r="6" fill="#f1c9a5"/>
    <path d="M42 66 q6 8 12 0 v5 q-6 4 -12 0 Z" fill="#5a3a22"/>
    ${crown(48, 56, 0.64, "#ffd76e", "#8a5a1a", "#c9467a")}
    <path d="M64 118 L70 52" stroke="#ffd76e" stroke-width="2.6" stroke-linecap="round"/>
    <circle cx="70.5" cy="49" r="4" fill="#ffe08a" stroke="#8a5a1a" stroke-width="1"/>
    <path d="M60 86 Q66 82 68 74" stroke="#c9467a" stroke-width="4.2" stroke-linecap="round" fill="none"/>
    <path d="M34 86 Q28 82 30 76" stroke="#c9467a" stroke-width="4.2" stroke-linecap="round" fill="none"/>
    ${pentacle(28, 74, 8.5, "#ffd76e", "#8a5a1a", "#fff6dc")}
    ${sparkle(16,36,2.2,"#fff3c9")}${sparkle(80,36,2.2,"#fff3c9")}
  `;

  /* ===== 프레임 · 테마 · 내보내기 ===== */
  const THEME = {
    major:     { f1: "#2a1548", f2: "#46246e", s1: "#2c1b5e", s2: "#6b3fa0", ln: "#f2cf84" },
    wands:     { f1: "#3a1622", f2: "#63271a", s1: "#5c2320", s2: "#d1703a", ln: "#f6d18e" },
    cups:      { f1: "#12233d", f2: "#1d3c60", s1: "#16385f", s2: "#3a7fb4", ln: "#f2d59c" },
    swords:    { f1: "#191f38", f2: "#2e375c", s1: "#2a3359", s2: "#7e8db6", ln: "#e6e2d0" },
    pentacles: { f1: "#11261e", f2: "#1d4231", s1: "#1a4030", s2: "#4b8a63", ln: "#f2d489" }
  };

  function emblem(kind, x, y, color) {
    if (kind === "wands") {
      return `<path d="M${x} ${y - 6.4} C${x + 4} ${y - 2} ${x + 4} ${y + 2} ${x} ${y + 5.4} C${x - 4} ${y + 2} ${x - 4} ${y - 2} ${x} ${y - 6.4} Z" fill="${color}"/><path d="M${x} ${y + 0.8} C${x + 2} ${y + 2} ${x + 2} ${y + 4} ${x} ${y + 5.2} C${x - 2} ${y + 4} ${x - 2} ${y + 2} ${x} ${y + 0.8} Z" fill="#fff1c4"/>`;
    }
    if (kind === "cups") {
      return `<path d="M${x - 5.4} ${y - 4.4} H${x + 5.4} Q${x + 5.2} ${y + 2.2} ${x} ${y + 3.4} Q${x - 5.2} ${y + 2.2} ${x - 5.4} ${y - 4.4} Z M${x} ${y + 3.4} V${y + 6.2} M${x - 4} ${y + 6.4} H${x + 4}" fill="${color}" stroke="${color}" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>`;
    }
    if (kind === "swords") {
      return `<path d="M${x} ${y - 7.4} L${x + 2} ${y - 1.6} V${y + 2.6} H${x - 2} V${y - 1.6} Z" fill="${color}"/><path d="M${x - 4.2} ${y + 2.8} H${x + 4.2} M${x} ${y + 2.8} V${y + 6.8}" stroke="${color}" stroke-width="1.5" stroke-linecap="round"/>`;
    }
    if (kind === "pentacles") {
      return `<circle cx="${x}" cy="${y}" r="5.8" fill="none" stroke="${color}" stroke-width="1.4"/>${star(x, y, 4.4, 1.9, 5, color)}`;
    }
    return `${star(x, y, 6, 2.4, 4, color)}<circle cx="${x}" cy="${y}" r="1.5" fill="#fff6dc"/>`;
  }

  function frame(card, art) {
    const id = card.id;
    const th = THEME[card.arcana] || THEME.major;
    const num = String(card.num == null ? "" : card.num);
    const fs = num.length >= 5 ? 8 : (num.length >= 4 ? 8.6 : 9.6);
    return `<svg viewBox="0 0 96 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${card.name || ""}" style="display:block;width:100%;height:auto;">
      <defs>
        <linearGradient id="taf${id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${th.f1}"/><stop offset="1" stop-color="${th.f2}"/>
        </linearGradient>
        <linearGradient id="tas${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${th.s1}"/><stop offset="1" stop-color="${th.s2}"/>
        </linearGradient>
        <clipPath id="tac${id}"><rect x="6.5" y="20.5" width="83" height="121.5" rx="8"/></clipPath>
      </defs>
      <rect x="1" y="1" width="94" height="148" rx="11" fill="url(#taf${id})" stroke="${th.ln}" stroke-width="1.8"/>
      <rect x="4.2" y="4.2" width="87.6" height="141.6" rx="8.6" fill="none" stroke="${th.ln}" stroke-width="0.55" opacity="0.55"/>
      <rect x="6.5" y="20.5" width="83" height="121.5" rx="8" fill="url(#tas${id})" stroke="${th.ln}" stroke-width="0.7"/>
      <g clip-path="url(#tac${id})">${art || ""}</g>
      <rect x="6.5" y="20.5" width="83" height="121.5" rx="8" fill="none" stroke="${th.ln}" stroke-width="0.8" opacity="0.9"/>
      <text x="12" y="16.6" font-family="Pretendard, sans-serif" font-size="${fs}" font-weight="800" fill="${th.ln}" letter-spacing="0.3">${num}</text>
      ${emblem(card.arcana, 81.5, 13.4, th.ln)}
      <path d="M40 146.6 H54.5" stroke="${th.ln}" stroke-width="1.1" stroke-linecap="round" opacity="0.65"/>
      <circle cx="57" cy="146.6" r="1.1" fill="${th.ln}"/>
    </svg>`;
  }

  window.TAROT_ART = {
    svg: function (card) {
      if (!card) return "";
      return frame(card, ART[card.id] || "");
    }
  };
  window.getTarotCardSvg = function (card) {
    return window.TAROT_ART.svg(card);
  };
})();
