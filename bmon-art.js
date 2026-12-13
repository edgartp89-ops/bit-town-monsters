// Motor procedural de 22 capas cyberpunk para los 30 Bit-Monsters (BMon)
function renderBMonSVG(b) {
  const uid = `bmon_${b.num}`;
  const stage = parseInt(b.stage.match(/\d+/)?.[0] || "1", 10);
  const maxStage = parseInt(b.stage.match(/\/(\d+)/)?.[1] || "3", 10);
  const evoRatio = stage / maxStage; // 0.2 a 1.0

  // Paleta derivada por familia
  const palettes = {
    "Línea Voltix":     { c1: "#38bdf8", c2: "#00f0ff", c3: "#facc15", dark: "#082f49", arch: "volt" },
    "Línea Neoflora":   { c1: "#10b981", c2: "#4ade80", c3: "#f472b6", dark: "#064e3b", arch: "flora" },
    "Línea Ferrobit":   { c1: "#64748b", c2: "#e2e8f0", c3: "#38bdf8", dark: "#1e293b", arch: "ferro" },
    "Línea Pyrocore":   { c1: "#f97316", c2: "#ef4444", c3: "#fde047", dark: "#431407", arch: "pyro" },
    "Línea Aqualink":   { c1: "#0284c7", c2: "#22d3ee", c3: "#a855f7", dark: "#082f49", arch: "aqua" },
    "Línea Umbrabyte":  { c1: "#7e22ce", c2: "#e879f9", c3: "#00f0ff", dark: "#1e1b4b", arch: "umbra" },
    "Línea Aeropixel":  { c1: "#38bdf8", c2: "#bae6fd", c3: "#818cf8", dark: "#0f172a", arch: "aero" },
    "Línea Crystalkin": { c1: "#ec4899", c2: "#f9a8d4", c3: "#38bdf8", dark: "#500724", arch: "crystal" },
    "Línea Nanoling":   { c1: "#eab308", c2: "#fde047", c3: "#2dd4bf", dark: "#422006", arch: "nano" }
  };

  const p = palettes[b.family] || palettes["Línea Voltix"];
  const scale = 0.78 + evoRatio * 0.24;

  // --- CAPAS TRASERAS SEGÚN ARQUETIPO (Capas 5-8) ---
  let backAppendages = "";
  let bodyShape = "";
  let frontDetails = "";
  let headGear = "";
  let weatherParticles = "";

  if (p.arch === "volt") {
    // Bobinas Tesla + cola rayo + orejas felinas cyber
    backAppendages = `
      <path d="M58 64 L78 46 L70 58 L88 40" fill="none" stroke="${p.c3}" stroke-width="${2 + stage}" stroke-linecap="round" filter="url(#glow_${uid})"/>
      ${stage >= 2 ? `<path d="M26 42 L14 28 L24 34 L18 18" fill="none" stroke="${p.c2}" stroke-width="2.5"/>` : ""}
      ${stage >= 3 ? `<circle cx="50" cy="50" r="36" fill="none" stroke="${p.c3}" stroke-width="1.5" stroke-dasharray="6 5" opacity="0.8"/>` : ""}
    `;
    bodyShape = `
      <path d="M32 68 Q28 48 50 42 Q72 48 68 68 Q60 78 50 76 Q40 78 32 68 Z" fill="url(#body_${uid})" stroke="${p.c2}" stroke-width="1.6"/>
      <polygon points="35,48 26,24 44,40" fill="${p.dark}" stroke="${p.c2}" stroke-width="1.4"/>
      <polygon points="65,48 74,24 56,40" fill="${p.dark}" stroke="${p.c2}" stroke-width="1.4"/>
    `;
    headGear = stage >= 2 ? `<polygon points="44,38 50,22 56,38" fill="${p.c3}" opacity="0.9"/>` : "";
    weatherParticles = `<path d="M18 68 L24 62 M76 70 L83 64 M22 22 L28 26" stroke="${p.c3}" stroke-width="1.6"/>`;
  } else if (p.arch === "flora") {
    // Pétalos solares + raíces neón + esporas
    const petals = 4 + stage * 2;
    let petalSVG = "";
    for (let i = 0; i < petals; i++) {
      const ang = (i * 360) / petals;
      petalSVG += `<ellipse cx="50" cy="24" rx="7" ry="16" fill="${i % 2 ? p.c2 : p.c3}" opacity="0.72" transform="rotate(${ang} 50 52)"/>`;
    }
    backAppendages = `
      ${petalSVG}
      <path d="M36 74 Q30 84 22 86 M50 76 L50 88 M64 74 Q70 84 78 86" stroke="${p.c1}" stroke-width="2.2" fill="none"/>
    `;
    bodyShape = `
      <ellipse cx="50" cy="56" rx="20" ry="18" fill="url(#body_${uid})" stroke="${p.c2}" stroke-width="1.6"/>
      <path d="M34 52 Q50 42 66 52" fill="none" stroke="${p.c3}" stroke-width="1.5"/>
    `;
    headGear = `<path d="M50 38 Q42 22 32 28 Q42 36 50 38 Q58 22 68 28 Q58 36 50 38 Z" fill="${p.c2}"/>`;
    weatherParticles = `<circle cx="20" cy="30" r="2.2" fill="${p.c3}"/><circle cx="80" cy="36" r="2.6" fill="${p.c2}"/><circle cx="76" cy="72" r="2" fill="${p.c3}"/>`;
  } else if (p.arch === "ferro") {
    // Escudos hexagonales + placas de acero mineral
    backAppendages = `
      <polygon points="50,14 78,30 78,66 50,82 22,66 22,30" fill="none" stroke="${p.c3}" stroke-width="${1 + stage * 0.6}" opacity="0.55"/>
      ${stage >= 3 ? `<rect x="14" y="40" width="12" height="24" rx="3" fill="${p.dark}" stroke="${p.c3}" stroke-width="1.5"/><rect x="74" y="40" width="12" height="24" rx="3" fill="${p.dark}" stroke="${p.c3}" stroke-width="1.5"/>` : ""}
    `;
    bodyShape = `
      <polygon points="50,28 72,42 68,72 50,80 32,72 28,42" fill="url(#body_${uid})" stroke="${p.c2}" stroke-width="2"/>
      <line x1="30" y1="54" x2="70" y2="54" stroke="${p.c3}" stroke-width="1.5"/>
    `;
    headGear = stage >= 2 ? `<polygon points="36,36 50,18 64,36" fill="${p.c1}" stroke="${p.c3}" stroke-width="1.4"/>` : "";
    weatherParticles = `<rect x="18" y="22" width="4" height="4" fill="${p.c3}" transform="rotate(45 20 24)"/><rect x="78" y="24" width="4" height="4" fill="${p.c2}" transform="rotate(45 80 26)"/>`;
  } else if (p.arch === "pyro") {
    // Llamaradas de plasma + reactor químico
    backAppendages = `
      <path d="M50 14 Q66 28 60 44 Q78 40 72 64 Q50 56 28 64 Q22 40 40 44 Q34 28 50 14 Z" fill="${p.c2}" opacity="0.6" filter="url(#glow_${uid})"/>
      ${stage >= 2 ? `<circle cx="50" cy="52" r="32" fill="none" stroke="${p.c3}" stroke-width="1.4" stroke-dasharray="10 4"/>` : ""}
    `;
    bodyShape = `
      <path d="M32 68 C26 48 38 34 50 34 C62 34 74 48 68 68 C62 78 38 78 32 68 Z" fill="url(#body_${uid})" stroke="${p.c3}" stroke-width="1.8"/>
    `;
    headGear = `<path d="M40 34 L45 18 L50 30 L55 18 L60 34" fill="${p.c3}" opacity="0.9"/>`;
    weatherParticles = `<circle cx="24" cy="26" r="2.5" fill="${p.c3}"/><circle cx="76" cy="22" r="2" fill="${p.c1}"/><circle cx="80" cy="64" r="2.2" fill="${p.c3}"/>`;
  } else if (p.arch === "aqua") {
    // Tentáculos de datos + ondas sonar + burbujas
    backAppendages = `
      <circle cx="50" cy="54" r="34" fill="none" stroke="${p.c2}" stroke-width="1.2" opacity="0.4"/>
      <path d="M36 68 Q32 82 26 88 M45 72 Q44 84 40 90 M55 72 Q56 84 60 90 M64 68 Q68 82 74 88" stroke="${p.c2}" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      ${stage >= 2 ? `<path d="M22 50 Q12 40 26 36 M78 50 Q88 40 74 36" stroke="${p.c3}" stroke-width="2.2" fill="none"/>` : ""}
    `;
    bodyShape = `
      <path d="M28 58 Q28 30 50 30 Q72 30 72 58 Q60 72 50 70 Q40 72 28 58 Z" fill="url(#body_${uid})" stroke="${p.c2}" stroke-width="1.7"/>
    `;
    headGear = `<ellipse cx="50" cy="34" rx="12" ry="5" fill="${p.c3}" opacity="0.65"/>`;
    weatherParticles = `<circle cx="22" cy="66" r="3" fill="none" stroke="${p.c2}" stroke-width="1.2"/><circle cx="78" cy="32" r="2.5" fill="none" stroke="${p.c2}" stroke-width="1.2"/>`;
  } else if (p.arch === "umbra") {
    // Alas espectrales de glitch + código
    backAppendages = `
      <path d="M34 52 L10 34 L18 54 L12 68 L36 62 Z" fill="${p.dark}" stroke="${p.c2}" stroke-width="1.5"/>
      <path d="M66 52 L90 34 L82 54 L88 68 L64 62 Z" fill="${p.dark}" stroke="${p.c2}" stroke-width="1.5"/>
      <rect x="14" y="24" width="14" height="2" fill="${p.c3}" opacity="0.7"/>
      <rect x="70" y="72" width="16" height="2" fill="${p.c2}" opacity="0.7"/>
    `;
    bodyShape = `
      <path d="M34 66 Q30 40 50 32 Q70 40 66 66 L58 78 L50 70 L42 78 Z" fill="url(#body_${uid})" stroke="${p.c2}" stroke-width="1.6"/>
    `;
    headGear = `<polygon points="36,36 30,20 44,32" fill="${p.c2}"/><polygon points="64,36 70,20 56,32" fill="${p.c2}"/>`;
    weatherParticles = `<rect x="20" y="74" width="6" height="2" fill="${p.c3}"/><rect x="74" y="24" width="6" height="2" fill="${p.c2}"/>`;
  } else if (p.arch === "aero") {
    // Alas turbina + anillos de viento meteorológico
    backAppendages = `
      <path d="M36 52 L8 28 L16 48 L12 56 L36 60 Z" fill="url(#body_${uid})" stroke="${p.c2}" stroke-width="1.5"/>
      <path d="M64 52 L92 28 L84 48 L88 56 L64 60 Z" fill="url(#body_${uid})" stroke="${p.c2}" stroke-width="1.5"/>
      <ellipse cx="50" cy="76" rx="${22 + stage * 4}" ry="6" fill="none" stroke="${p.c2}" stroke-width="1.5" opacity="0.65"/>
    `;
    bodyShape = `
      <polygon points="50,28 66,52 50,74 34,52" fill="url(#body_${uid})" stroke="${p.c2}" stroke-width="1.8"/>
    `;
    headGear = `<polygon points="44,32 50,16 56,32" fill="${p.c3}"/>`;
    weatherParticles = `<path d="M16 70 Q26 66 34 70 M68 24 Q78 20 86 24" stroke="${p.c2}" stroke-width="1.4" fill="none"/>`;
  } else if (p.arch === "crystal") {
    // Fragmentos de cuarzo flotantes + prisma central
    backAppendages = `
      <polygon points="20,40 26,28 30,42 24,50" fill="${p.c3}" opacity="0.8"/>
      <polygon points="80,40 74,28 70,42 76,50" fill="${p.c3}" opacity="0.8"/>
      ${stage >= 2 ? `<polygon points="50,10 56,22 50,30 44,22" fill="${p.c2}" filter="url(#glow_${uid})"/>` : ""}
    `;
    bodyShape = `
      <polygon points="50,28 70,48 60,76 40,76 30,48" fill="url(#body_${uid})" stroke="${p.c2}" stroke-width="1.8"/>
      <polyline points="30,48 50,56 70,48" fill="none" stroke="#ffffff" stroke-width="1.2" opacity="0.6"/>
      <line x1="50" y1="56" x2="50" y2="76" stroke="#ffffff" stroke-width="1.2" opacity="0.5"/>
    `;
    headGear = "";
    weatherParticles = `<polygon points="22,70 25,65 28,70 25,75" fill="${p.c2}"/><polygon points="75,68 78,63 81,68 78,73" fill="${p.c3}"/>`;
  } else {
    // Nanoling (Microorganismo / Químico / 5 fases evolutivas)
    const orbs = 2 + stage;
    let orbSVG = "";
    for (let i = 0; i < orbs; i++) {
      const ang = (i * 2 * Math.PI) / orbs;
      const ox = 50 + Math.cos(ang) * (24 + stage * 2.5);
      const oy = 52 + Math.sin(ang) * (20 + stage * 2);
      orbSVG += `<line x1="50" y1="52" x2="${ox}" y2="${oy}" stroke="${p.c3}" stroke-width="1.2" opacity="0.6"/>`;
      orbSVG += `<circle cx="${ox}" cy="${oy}" r="${3 + stage * 0.5}" fill="${i % 2 ? p.c2 : p.c3}" filter="url(#glow_${uid})"/>`;
    }
    backAppendages = `
      ${orbSVG}
      ${stage >= 4 ? `<circle cx="50" cy="52" r="36" fill="none" stroke="${p.c2}" stroke-width="1.6" stroke-dasharray="4 4"/>` : ""}
    `;
    bodyShape = `
      <path d="M32 54 Q30 34 50 34 Q70 34 68 54 Q70 72 50 72 Q30 72 32 54 Z" fill="url(#body_${uid})" stroke="${p.c2}" stroke-width="1.8"/>
    `;
    headGear = stage >= 3 ? `<polygon points="42,32 50,18 58,32" fill="${p.c3}" opacity="0.9"/>` : "";
    weatherParticles = `<circle cx="20" cy="30" r="2" fill="${p.c3}"/><circle cx="82" cy="70" r="2.2" fill="${p.c2}"/>`;
  }

  // Capa 15: Núcleo / Reactor pectoral (más complejo en evoluciones altas)
  frontDetails = `
    <circle cx="50" cy="60" r="${4.5 + stage * 0.7}" fill="${p.dark}" stroke="${p.c3}" stroke-width="1.4"/>
    <circle cx="50" cy="60" r="${2.2 + stage * 0.4}" fill="${p.c3}" filter="url(#glow_${uid})"/>
  `;

  // Ensamblaje de las 22 capas
  return `
  <svg viewBox="0 0 100 100" class="bmon-svg" aria-label="${b.name}">
    <defs>
      <!-- Capa 1: Degradado de fondo cyber -->
      <radialGradient id="bg_${uid}" cx="50%" cy="45%" r="60%">
        <stop offset="0%" stop-color="${p.c1}" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="#050814" stop-opacity="0.98"/>
      </radialGradient>
      <!-- Capa 2: Degradado metálico/orgánico del cuerpo -->
      <linearGradient id="body_${uid}" x1="20%" y1="15%" x2="85%" y2="85%">
        <stop offset="0%" stop-color="${p.c2}"/>
        <stop offset="52%" stop-color="${p.c1}"/>
        <stop offset="100%" stop-color="${p.dark}"/>
      </linearGradient>
      <!-- Capa 3: Filtro Bloom Neón -->
      <filter id="glow_${uid}" x="-35%" y="-35%" width="170%" height="170%">
        <feGaussianBlur stdDeviation="2.2" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
      <!-- Capa 4: Patrón de rejilla holográfica -->
      <pattern id="grid_${uid}" width="10" height="10" patternUnits="userSpaceOnUse">
        <path d="M 10 0 L 0 0 0 10" fill="none" stroke="${p.c2}" stroke-opacity="0.12" stroke-width="0.6"/>
      </pattern>
    </defs>

    <!-- Capa 5-6: Fondo oscuro + Rejilla cyber -->
    <rect width="100" height="100" rx="10" fill="url(#bg_${uid})"/>
    <rect width="100" height="100" rx="10" fill="url(#grid_${uid})"/>

    <!-- Capa 7: Plataforma holográfica base -->
    <ellipse cx="50" cy="83" rx="28" ry="6.5" fill="${p.c1}" opacity="0.22"/>
    <ellipse cx="50" cy="83" rx="22" ry="4" fill="none" stroke="${p.c2}" stroke-width="1" opacity="0.65"/>

    <!-- Capa 8: Anillo orbital evolutivo trasero -->
    ${stage >= 2 ? `<ellipse cx="50" cy="54" rx="40" ry="12" fill="none" stroke="${p.c2}" stroke-width="1" opacity="0.38" transform="rotate(-14 50 54)"/>` : ""}

    <!-- Grupo principal escalado según fase evolutiva -->
    <g transform="translate(50 52) scale(${scale}) translate(-50 -52)">
      <!-- Capas 9-11: Apéndices traseros (alas, bobinas, pétalos, escudos, órbitas) -->
      ${backAppendages}

      <!-- Capa 12: Sombra interna bajo el cuerpo -->
      <ellipse cx="50" cy="77" rx="16" ry="4" fill="#02040c" opacity="0.65"/>

      <!-- Capa 13: Silueta principal del BMon -->
      ${bodyShape}

      <!-- Capa 14: Costuras / Circuitos cibernéticos sobre el cuerpo -->
      <path d="M38 56 L44 60 M62 56 L56 60" stroke="#ffffff" stroke-width="1" opacity="0.45"/>

      <!-- Capa 15: Reactor / Núcleo pectoral -->
      ${frontDetails}

      <!-- Capa 16: Corona / Cuernos / Antenas evolutivas -->
      ${headGear}

      <!-- Capa 17-18: Visor cyberpunk + Ojos brillantes -->
      <rect x="37" y="42" width="26" height="8.5" rx="4" fill="#050814" stroke="${p.c2}" stroke-width="1.2"/>
      <circle cx="44" cy="46.2" r="2.3" fill="${p.c3}" filter="url(#glow_${uid})"/>
      <circle cx="56" cy="46.2" r="2.3" fill="${p.c3}" filter="url(#glow_${uid})"/>
      <circle cx="44.7" cy="45.5" r="0.8" fill="#ffffff"/>
      <circle cx="56.7" cy="45.5" r="0.8" fill="#ffffff"/>

      <!-- Capa 19: Reflejo especular superior -->
      <path d="M40 36 Q50 32 60 36" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" opacity="0.45"/>
    </g>

    <!-- Capa 20: Partículas elementales / meteorológicas / químicas -->
    <g filter="url(#glow_${uid})">${weatherParticles}</g>

    <!-- Capa 21: Scanlines holográficas sutiles -->
    <path d="M0 20 H100 M0 40 H100 M0 60 H100 M0 80 H100" stroke="#ffffff" stroke-opacity="0.05" stroke-width="1"/>

    <!-- Capa 22: Marco neón de rareza/fase -->
    <rect x="1" y="1" width="98" height="98" rx="9" fill="none" stroke="${p.c2}" stroke-opacity="0.55" stroke-width="1.4"/>
  </svg>`;
}
