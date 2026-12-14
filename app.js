const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const zoneNameEl = document.getElementById("zone-name");
const coordsEl = document.getElementById("coords");
const dialogBox = document.getElementById("dialog-box");
const dialogText = document.getElementById("dialog-text");
const objectiveEl = document.getElementById("objective");

const startMenuEl = document.getElementById("start-menu");
const menuItems = Array.from(document.querySelectorAll(".menu-item"));
const menuDetailEl = document.getElementById("menu-detail");
const menuCreditsEl = document.getElementById("menu-credits");
const btnStart = document.getElementById("btn-start");

const bitdexOverlayEl = document.getElementById("bitdex-overlay");
const bitdexListEl = document.getElementById("bitdex-list");
const bitdexCountEl = document.getElementById("bitdex-count");
const btnBitdexBack = document.getElementById("btn-bitdex-back");
const teamOverlayEl = document.getElementById("team-overlay");
const teamListEl = document.getElementById("team-list");
const teamCountEl = document.getElementById("team-count");
const btnTeamBack = document.getElementById("btn-team-back");

const bmonSheetEl = document.getElementById("bmon-sheet-overlay");
const sheetTitleEl = document.getElementById("sheet-title");
const sheetStageEl = document.getElementById("sheet-stage");
const sheetContentEl = document.getElementById("sheet-content");
const btnSheetBack = document.getElementById("btn-sheet-back");

const TILE = 44;
const MAP_SIZE = 70;
const MOVE_SPEED = 0.0085;
const SAVE_KEY = "bit_town_monsters_save_v2";

// BIT_DEX y calcBMonStats se cargan desde bmon-data.js

// --- Expansió Bit-Dex v28: 12 espècies noves ---
BIT_DEX.push(
  { num: 31, name: "Lunaris", type: "Luna / Psíquico", family: "Línea Lunaris", stage: "Fase 1/3", color: "#c084fc", wild: true,
    baseStats: { hp: 50, atk: 55, def: 45, spd: 60 },
    moves: [{ name: "Rayo Lunar", power: 45, type: "Luna" }, { name: "Onda Mental", power: 50, type: "Psíquico" }],
    desc: "Solo aparece de noche. Su cuerno capta la luz de la luna y la convierte en pulsos psíquicos." },
  { num: 32, name: "Seleneon", type: "Luna / Psíquico", family: "Línea Lunaris", stage: "Fase 2/3", color: "#a855f7", wild: false,
    baseStats: { hp: 72, atk: 80, def: 62, spd: 84 },
    moves: [{ name: "Eclipse Menor", power: 70, type: "Luna" }, { name: "Tormenta Psi", power: 78, type: "Psíquico" }],
    desc: "Sus anillos orbitales predicen el clima de Bit Town con una precisión inquietante." },
  { num: 33, name: "Noctaluna", type: "Luna / Psíquico", family: "Línea Lunaris", stage: "Fase 3/3", color: "#e879f9", wild: false,
    baseStats: { hp: 95, atk: 108, def: 82, spd: 110 },
    moves: [{ name: "Juicio Lunar", power: 100, type: "Luna" }, { name: "Singularidad", power: 112, type: "Psíquico" }],
    desc: "Deidad menor de la noche urbana. Dicen que quien la captura sueña en código binario." },
  { num: 34, name: "Magmite", type: "Magma / Tierra", family: "Línea Magmite", stage: "Fase 1/3", color: "#f97316", wild: true,
    baseStats: { hp: 58, atk: 60, def: 55, spd: 34 },
    moves: [{ name: "Salpicadura", power: 45, type: "Magma" }, { name: "Golpe Sísmico", power: 50, type: "Tierra" }],
    desc: "Nace en las tuberías geotérmicas bajo la ciudad. Huele a azufre y a aventura." },
  { num: 35, name: "Volcanix", type: "Magma / Tierra", family: "Línea Magmite", stage: "Fase 2/3", color: "#ea580c", wild: false,
    baseStats: { hp: 82, atk: 88, def: 76, spd: 48 },
    moves: [{ name: "Río de Lava", power: 75, type: "Magma" }, { name: "Terremoto Bit", power: 82, type: "Tierra" }],
    desc: "Su espalda es un volcán en miniatura que erupciona cuando se ríe." },
  { num: 36, name: "Calderon", type: "Magma / Tierra", family: "Línea Magmite", stage: "Fase 3/3", color: "#dc2626", wild: false,
    baseStats: { hp: 112, atk: 118, def: 100, spd: 58 },
    moves: [{ name: "Apocalipsis Ígneo", power: 108, type: "Magma" }, { name: "Falla Tectónica", power: 105, type: "Tierra" }],
    desc: "Caldera viviente. El Ayuntamiento le paga un sueldo por calentar tres distritos." },
  { num: 37, name: "Frostbyte", type: "Hielo / Datos", family: "Línea Frostbyte", stage: "Fase 1/3", color: "#7dd3fc", wild: true,
    baseStats: { hp: 46, atk: 52, def: 48, spd: 66 },
    moves: [{ name: "Congelar Proceso", power: 45, type: "Hielo" }, { name: "Error 404", power: 50, type: "Datos" }],
    desc: "Un copo de nieve con memoria RAM. Congela pantallas solo con mirarlas." },
  { num: 38, name: "Glaciaron", type: "Hielo / Datos", family: "Línea Frostbyte", stage: "Fase 2/3", color: "#38bdf8", wild: false,
    baseStats: { hp: 68, atk: 76, def: 70, spd: 88 },
    moves: [{ name: "Tormenta de Bits", power: 72, type: "Hielo" }, { name: "Pantalla Azul", power: 80, type: "Datos" }],
    desc: "Su aliento reinicia sistemas operativos y heladeras por igual." },
  { num: 39, name: "ZeroKelvin", type: "Hielo / Datos", family: "Línea Frostbyte", stage: "Fase 3/3", color: "#bae6fd", wild: false,
    baseStats: { hp: 90, atk: 104, def: 92, spd: 116 },
    moves: [{ name: "Cero Absoluto", power: 105, type: "Hielo" }, { name: "Borrado Total", power: 110, type: "Datos" }],
    desc: "Temperatura: cero absoluto. Actitud: también. El BMon más frío de Bit Town, en todos los sentidos." },
  { num: 40, name: "Sombrix", type: "Sombra / Veneno", family: "Línea Sombrix", stage: "Fase 1/3", color: "#64748b", wild: true,
    baseStats: { hp: 48, atk: 62, def: 40, spd: 74 },
    moves: [{ name: "Garra Umbría", power: 48, type: "Sombra" }, { name: "Toxina Neón", power: 45, type: "Veneno" }],
    desc: "Se esconde en los callejones entre neones. Solo se le ven los ojos… y la sonrisa." },
  { num: 41, name: "Venombyte", type: "Sombra / Veneno", family: "Línea Sombrix", stage: "Fase 2/3", color: "#475569", wild: false,
    baseStats: { hp: 70, atk: 90, def: 58, spd: 98 },
    moves: [{ name: "Emboscada", power: 78, type: "Sombra" }, { name: "Veneno Digital", power: 72, type: "Veneno" }],
    desc: "Su veneno no mata: hace que los BMon rivales olviden cómo atacar." },
  { num: 42, name: "Umbralord", type: "Sombra / Veneno", family: "Línea Sombrix", stage: "Fase 3/3", color: "#1e293b", wild: false,
    baseStats: { hp: 92, atk: 120, def: 78, spd: 124 },
    moves: [{ name: "Reino Umbrío", power: 110, type: "Sombra" }, { name: "Pandemia Bit", power: 100, type: "Veneno" }],
    desc: "Señor de los callejones. Hasta las farolas parpadean cuando pasa." }
);

const WILD_POOL = BIT_DEX.filter(m => m.wild);

const gameState = {
  trainerName: "Entrenador #001",
  credits: 500,
  medals: 0,
  season: "Año 1 · Temporada 1",
  team: [
    { name: "Voltix", type: "Eléctrico / Cyber", level: 5, hp: 19, maxHp: 19, bond: 18 }
  ],
  bag: [
    { name: "Bit-Cápsula", qty: 10, desc: "Captura criaturas salvajes" },
    { name: "Chip de Vínculo", qty: 2, desc: "+10% afinidad con tu compañero" },
    { name: "Nano-Poción", qty: 3, desc: "Restaura 20 HP en combate" }
  ],
  seen: ["Voltix"],
  questStage: 0,
  cityHappiness: 72,
  captures: 0
};

const QUEST_OBJECTIVES = [
  "Habla con Kael en la Plaza Central",
  "Ve a la Reserva Bio-Salvaje (noroeste) y camina por la hierba luminosa",
  "Captura tu primer Bit-Monster",
  "Vuelve con Kael para reclamar tu recompensa",
  "Explora Bit Town: gimnasio al oeste, Bio-Zoológico al este"
];

function updateObjective() {
  if (!objectiveEl) return;
  const stage = Math.min(gameState.questStage || 0, QUEST_OBJECTIVES.length - 1);
  objectiveEl.innerHTML = `<strong>OBJETIVO</strong><span>${QUEST_OBJECTIVES[stage]}</span>` +
    (stage === 0 ? `<small>Flechas/WASD: moverse · Botón A o Espacio: interactuar · START: menú</small>` : "");
}
window.updateObjective = updateObjective;

function setQuestStage(stage) {
  if ((gameState.questStage || 0) < stage) {
    gameState.questStage = stage;
    updateObjective();
    saveGame();
  }
}
window.setQuestStage = setQuestStage;

const BUILDINGS = [
  {
    id: "ayto", name: "AYUNTAMIENTO", style: "citadel", holo: "crown",
    x: 30, y: 7, w: 9, h: 4, height: 48,
    roof1: "#1e3a8a", roof2: "#0a1128", wall1: "#1e293b", wall2: "#070b16",
    neon: "#00f0ff", secondary: "#facc15", glowRGB: "0, 240, 255",
    dialog: "AYUNTAMIENTO CENTRAL · Año 1, Temporada 1. Alcalde: Vacante. Aquí se votan los impuestos, becas de entrenamiento y expansión de hábitats."
  },
  {
    id: "senate", name: "ARCHIVO HISTÓRICO", style: "citadel", holo: "diamond",
    x: 22, y: 12, w: 5, h: 3, height: 34,
    roof1: "#312e81", roof2: "#0f172a", wall1: "#1e1b4b", wall2: "#09081c",
    neon: "#818cf8", secondary: "#38bdf8", glowRGB: "129, 140, 248",
    dialog: "ARCHIVO HISTÓRICO · Registra cada temporada, campeones de gimnasio y mandatos de alcaldes para la posteridad."
  },
  {
    id: "med", name: "CENTRO MÉDICO", style: "medical", holo: "cross",
    x: 45, y: 10, w: 7, h: 4, height: 40,
    roof1: "#1e293b", roof2: "#0f172a", wall1: "#334155", wall2: "#0f172a",
    neon: "#ef4444", secondary: "#00f0ff", glowRGB: "239, 68, 68",
    dialog: "CENTRO MÉDICO CYBER · Curación instantánea para tus Bit Town Monsters. ¡Tu equipo ha recuperado toda su energía!",
    heals: true
  },
  {
    id: "lab", name: "CENTRO VÍNCULO", style: "lab", holo: "helix",
    x: 55, y: 11, w: 6, h: 3, height: 36,
    roof1: "#115e59", roof2: "#042f2e", wall1: "#134e4a", wall2: "#061a1c",
    neon: "#2dd4bf", secondary: "#38bdf8", glowRGB: "45, 212, 191",
    dialog: "CENTRO DE VÍNCULO · Analiza la sincronización neuronal entre entrenador y criatura a lo largo de las temporadas."
  },
  {
    id: "tech", name: "TORRE BIT-TECH", style: "citadel", holo: "antenna",
    x: 46, y: 19, w: 5, h: 3, height: 46,
    roof1: "#0c4a6e", roof2: "#082f49", wall1: "#1e293b", wall2: "#090d1a",
    neon: "#38bdf8", secondary: "#a855f7", glowRGB: "56, 189, 248",
    dialog: "TORRE BIT-TECH · Sede de desarrollo de Bit-Cápsulas y radares de especies raras."
  },
  {
    id: "gym", name: "GIMNASIO NEÓN", style: "gym", holo: "ring",
    x: 11, y: 22, w: 7, h: 4, height: 44,
    roof1: "#701a75", roof2: "#2e1065", wall1: "#3b0764", wall2: "#120524",
    neon: "#f43f5e", secondary: "#e879f9", glowRGB: "244, 63, 94",
    dialog: "GIMNASIO NEÓN · Arena oficial de Bit Town. Líder actual: Sin asignar. Compite aquí por la medalla de Temporada 1."
  },
  {
    id: "market", name: "MERCADO BIT", style: "commercial", holo: "diamond",
    x: 21, y: 24, w: 6, h: 3, height: 32,
    roof1: "#7c2d12", roof2: "#290e06", wall1: "#431407", wall2: "#140804",
    neon: "#facc15", secondary: "#fb923c", glowRGB: "250, 204, 21",
    dialog: "MERCADO BIT · Bazar de suministros, módulos de entrenamiento y objetos de temporada."
  },
  {
    id: "shop1", name: "CYBER-MART", style: "commercial", holo: "sign",
    x: 10, y: 37, w: 5, h: 3, height: 28,
    roof1: "#0369a1", roof2: "#082f49", wall1: "#0f172a", wall2: "#040814",
    neon: "#00f0ff", secondary: "#f472b6", glowRGB: "0, 240, 255",
    dialog: "CYBER-MART 24H · Bit-Cápsulas, Nano-Pociones y snacks energéticos para largas jornadas en la reserva."
  },
  {
    id: "arcade", name: "ARCADE NEÓN", style: "commercial", holo: "ring",
    x: 18, y: 37, w: 5, h: 3, height: 30,
    roof1: "#831843", roof2: "#3b0764", wall1: "#2e1065", wall2: "#0f051d",
    neon: "#ec4899", secondary: "#facc15", glowRGB: "236, 72, 153",
    dialog: "ARCADE NEÓN · Simuladores de combate retro y rankings semanales de entrenadores."
  },
  {
    id: "cafe", name: "CAFÉ HOLO", style: "commercial", holo: "sign",
    x: 25, y: 37, w: 4, h: 3, height: 26,
    roof1: "#713f12", roof2: "#271705", wall1: "#292524", wall2: "#0c0a09",
    neon: "#fb923c", secondary: "#38bdf8", glowRGB: "251, 146, 60",
    dialog: "CAFÉ HOLO · Punto de encuentro donde los entrenadores intercambian rumores sobre avistamientos raros."
  },
  {
    id: "zoo_main", name: "BIO-ZOOLÓGICO", style: "zoo", holo: "helix",
    x: 46, y: 37, w: 8, h: 4, height: 38,
    roof1: "#065f46", roof2: "#022c22", wall1: "#064e3b", wall2: "#021c16",
    neon: "#34d399", secondary: "#22d3ee", glowRGB: "52, 211, 153",
    dialog: "BIO-ZOOLÓGICO DE BIT TOWN · Cúpula principal de conservación. Aquí viven ejemplares raros rescatados de todos los biomas."
  },
  {
    id: "zoo_aqua", name: "DOMO ACUÁTICO", style: "zoo", holo: "ring",
    x: 57, y: 38, w: 6, h: 3, height: 32,
    roof1: "#0e7490", roof2: "#083344", wall1: "#164e63", wall2: "#051923",
    neon: "#22d3ee", secondary: "#a855f7", glowRGB: "34, 211, 238",
    dialog: "DOMO ACUÁTICO · Hábitat controlado para especies Hidro/Datos como Aqualink."
  },
  {
    id: "zoo_flora", name: "INVERNADERO BIO", style: "zoo", holo: "diamond",
    x: 47, y: 45, w: 6, h: 3, height: 30,
    roof1: "#3f6212", roof2: "#1a2e05", wall1: "#14532d", wall2: "#052e16",
    neon: "#a3e635", secondary: "#34d399", glowRGB: "163, 230, 53",
    dialog: "INVERNADERO BIO · Jardín botánico neón donde prosperan los Neoflora y especies simbióticas."
  },
  {
    id: "house1", name: "CASA MÓDULO A1", style: "house", holo: "antenna",
    x: 10, y: 48, w: 4, h: 3, height: 24,
    roof1: "#334155", roof2: "#0f172a", wall1: "#1e293b", wall2: "#090d1a",
    neon: "#38bdf8", secondary: "#facc15", glowRGB: "56, 189, 248",
    dialog: "Casa Módulo A1. En la puerta hay una pegatina del primer torneo de Bit Town."
  },
  {
    id: "house2", name: "CASA MÓDULO A2", style: "house", holo: "antenna",
    x: 16, y: 48, w: 4, h: 3, height: 26,
    roof1: "#4c1d95", roof2: "#1e1b4b", wall1: "#2e1065", wall2: "#0c061c",
    neon: "#c084fc", secondary: "#38bdf8", glowRGB: "192, 132, 252",
    dialog: "Casa Módulo A2. Hogar de una familia de criadores de criaturas eléctricas."
  },
  {
    id: "house3", name: "LOFT NEÓN B1", style: "house", holo: "antenna",
    x: 23, y: 48, w: 5, h: 3, height: 32,
    roof1: "#1e293b", roof2: "#0f172a", wall1: "#1e293b", wall2: "#090d1a",
    neon: "#f472b6", secondary: "#00f0ff", glowRGB: "244, 114, 182",
    dialog: "Loft Neón B1. Apartamentos modernos con vistas a la Avenida Central."
  },
  {
    id: "house4", name: "RESIDENCIA SUR", style: "house", holo: "antenna",
    x: 10, y: 56, w: 5, h: 3, height: 34,
    roof1: "#451a03", roof2: "#1c1917", wall1: "#292524", wall2: "#0c0a09",
    neon: "#fb923c", secondary: "#facc15", glowRGB: "251, 146, 60",
    dialog: "Residencia Sur. Los vecinos están debatiendo a quién votar en las primeras elecciones a la alcaldía."
  },
  {
    id: "house5", name: "CASA CÁPSULA C3", style: "house", holo: "antenna",
    x: 18, y: 56, w: 4, h: 3, height: 24,
    roof1: "#0f766e", roof2: "#042f2e", wall1: "#115e59", wall2: "#041c1b",
    neon: "#2dd4bf", secondary: "#facc15", glowRGB: "45, 212, 191",
    dialog: "Casa Cápsula C3. Vivienda compacta con jardín vertical en la azotea."
  },
  {
    id: "house6", name: "TIENDA BARRIO", style: "commercial", holo: "sign",
    x: 25, y: 56, w: 4, h: 3, height: 25,
    roof1: "#9a3412", roof2: "#431407", wall1: "#431407", wall2: "#1c0a04",
    neon: "#facc15", secondary: "#f43f5e", glowRGB: "250, 204, 21",
    dialog: "COMERCIO LOCAL SUR · Reparación de visores, baterías y accesorios para entrenadores."
  },
  {
    id: "house7", name: "TORRE MIRADOR", style: "house", holo: "antenna",
    x: 40, y: 54, w: 5, h: 3, height: 38,
    roof1: "#1e3a8a", roof2: "#0f172a", wall1: "#1e293b", wall2: "#070b16",
    neon: "#38bdf8", secondary: "#2dd4bf", glowRGB: "56, 189, 248",
    dialog: "Torre Mirador. Desde sus pisos altos se divisa toda la Reserva Salvaje del sureste."
  }
];

const TREE_SPECIES = [
  { name: "Cyber-Sakura", light: "#f9a8d4", mid: "#ec4899", dark: "#831843", glow: "236, 72, 153", node: "#fbcfe8" },
  { name: "Volt-Cian",    light: "#67e8f9", mid: "#06b6d4", dark: "#164e63", glow: "6, 182, 212",  node: "#cffafe" },
  { name: "Bio-Esmeralda",light: "#86efac", mid: "#10b981", dark: "#064e3b", glow: "16, 185, 129", node: "#d1fae5" },
  { name: "Ámbar Solar",  light: "#fde047", mid: "#f59e0b", dark: "#78350f", glow: "245, 158, 11", node: "#fef9c3" }
];

const NPC_TEMPLATES = [
  { name: "Kael", role: "Guía Urbano", x: 32, y: 31, patrol: "horizontal", jacket: "#0284c7", hair: "#0f172a", visor: "#00f0ff", dialog: "KAEL: ¡Bienvenido a Bit Town! Al norte tienes el Ayuntamiento, al oeste los comercios y el Gimnasio, y al este el Bio-Zoológico." },
  { name: "Dra. Lyra", role: "Médico Cyber", x: 48, y: 15, patrol: "idle", jacket: "#f8fafc", hair: "#991b1b", visor: "#ef4444", dialog: "DRA. LYRA: Si tus monstruos sufren daño en la Reserva Salvaje, acércate al Centro Médico aquí detrás y los restauraremos gratis." },
  { name: "Vex", role: "Entrenador", x: 14, y: 27, patrol: "horizontal", jacket: "#9333ea", hair: "#1e1b4b", visor: "#f43f5e", dialog: "VEX: Nadie ha reclamado todavía el puesto de Líder del Gimnasio Neón. ¡El que gane la Temporada 1 hará historia en el servidor!" },
  { name: "Mina", role: "Comerciante", x: 23, y: 28, patrol: "idle", jacket: "#d97706", hair: "#451a03", visor: "#facc15", dialog: "MINA: En el Mercado Bit pronto abriremos subastas entre jugadores. Guarda tus créditos para los chips de vínculo." },
  { name: "Prof. Orin", role: "Zoólogo", x: 50, y: 42, patrol: "horizontal", jacket: "#059669", hair: "#e2e8f0", visor: "#34d399", dialog: "PROF. ORIN: En el Bio-Zoológico estudiamos las 42 especies registradas en la Bit-Dex. ¡Algunas como Nanoling tienen hasta 5 fases!" },
  { name: "Nora", role: "Ciudadana", x: 36, y: 14, patrol: "vertical", jacket: "#db2777", hair: "#1e1b4b", visor: "#f472b6", dialog: "NORA: Dicen que el próximo alcalde podrá bajar los impuestos del distrito comercial o invertir en mejorar la Reserva Salvaje." },
  { name: "Jax", role: "Gamer", x: 20, y: 41, patrol: "idle", jacket: "#4f46e5", hair: "#0f172a", visor: "#38bdf8", dialog: "JAX: Paso las noches en el Arcade Neón analizando estadísticas. ¿Sabías que Voltix es rapidísimo pero frágil contra Acero?" },
  { name: "Sora", role: "Exploradora", x: 18, y: 16, patrol: "vertical", jacket: "#0d9488", hair: "#312e81", visor: "#2dd4bf", dialog: "SORA: Justo al noroeste empieza la Reserva Bio-Salvaje. Camina por la hierba luminosa para combatir y capturar especies nuevas." },
  { name: "Dante", role: "Vecino", x: 15, y: 52, patrol: "horizontal", jacket: "#475569", hair: "#1c1917", visor: "#fb923c", dialog: "DANTE: El Barrio Residencial es tranquilo, pero por la noche los árboles Cyber-Sakura iluminan toda la calle." },
  { name: "Emi", role: "Barista", x: 27, y: 41, patrol: "idle", jacket: "#b45309", hair: "#78350f", visor: "#fde047", dialog: "EMI: ¿Un café sintético en el Café Holo? Aquí nos enteramos de todos los pactos políticos antes de las elecciones." },
  { name: "Ryu", role: "Ojeador", x: 52, y: 53, patrol: "horizontal", jacket: "#1d4ed8", hair: "#0f172a", visor: "#00f0ff", dialog: "RYU: En la Reserva Sureste he visto destellos de Pyrocore, Crystalkin y Aqualink. ¡Lleva suficientes Bit-Cápsulas!" },
  { name: "Tessa", role: "Ingeniera", x: 57, y: 16, patrol: "vertical", jacket: "#0891b2", hair: "#0f172a", visor: "#67e8f9", dialog: "TESSA: El Centro de Vínculo mide la lealtad real. Un monstruo que lleva temporadas contigo desbloquea ventajas únicas." },
  { name: "Zed", role: "Mensajero", x: 34, y: 44, patrol: "vertical", jacket: "#be123c", hair: "#1e293b", visor: "#fda4af", dialog: "ZED: Reparto paquetes por toda la Avenida Neón. Esta ciudad es enorme comparada con el viejo sector inicial." },
  { name: "Lia", role: "Botánica", x: 50, y: 49, patrol: "idle", jacket: "#15803d", hair: "#3f6212", visor: "#a3e635", dialog: "LIA: El Invernadero Bio mantiene vivas las esporas que atraen a los Neoflora. ¡Respeta el ecosistema!" },
  { name: "Marco", role: "Turista", x: 34, y: 20, patrol: "horizontal", jacket: "#6366f1", hair: "#334155", visor: "#c084fc", dialog: "MARCO: He venido desde otra región solo para ver el holograma del Ayuntamiento. ¡Es impresionante!" },
  { name: "Cora", role: "Veterana", x: 24, y: 60, patrol: "idle", jacket: "#334155", hair: "#94a3b8", visor: "#38bdf8", dialog: "CORA: Abre el menú con START y entra en la Bit-Dex para ver las fichas, animaciones y stats por nivel de los 42 BMon." },
  { name: "Iris", role: "Fotógrafa", x: 30, y: 36, patrol: "idle", jacket: "#be185d", hair: "#500724", visor: "#f9a8d4", dialog: "IRIS: La luz de Bit Town a esta hora es perfecta. ¿Has visto cómo se reflejan los neones en los charcos?" },
  { name: "Bruno", role: "Pescador", x: 44, y: 34, patrol: "vertical", jacket: "#0369a1", hair: "#0c4a6e", visor: "#7dd3fc", dialog: "BRUNO: En los canales del oeste pesqué una vez un Aqualink. Bueno… casi. Se me escapó por una cápsula." },
  { name: "Alba", role: "Estudiante", x: 28, y: 17, patrol: "horizontal", jacket: "#65a30d", hair: "#365314", visor: "#bef264", dialog: "ALBA: Estudio en el Archivo Histórico. ¿Sabías que la Bit-Dex ya registra 42 especies? ¡Y subiendo!" },
  { name: "Kai", role: "Repartidor", x: 39, y: 33, patrol: "vertical", jacket: "#b45309", hair: "#451a03", visor: "#fcd34d", dialog: "KAI: Entrego cápsulas a domicilio. Si te quedas sin, el Cyber-Mart vende packs de 5 por 50 créditos." },
  { name: "Noa", role: "Música", x: 24, y: 34, patrol: "idle", jacket: "#7c3aed", hair: "#2e1065", visor: "#c4b5fd", dialog: "NOA: Toco synthwave en el Café Holo los viernes. La ciudad entera suena como un sintetizador gigante." },
  { name: "Rocco", role: "Mecánico", x: 52, y: 34, patrol: "horizontal", jacket: "#57534e", hair: "#1c1917", visor: "#fbbf24", dialog: "ROCCO: Los Ferrobit me ayudan en el taller. Uno solo levanta un coche. Bueno, un coche pequeño." },
  { name: "Luna", role: "Astrónoma", x: 34, y: 58, patrol: "idle", jacket: "#312e81", hair: "#e0e7ff", visor: "#a5b4fc", dialog: "LUNA: Dicen que de noche aparece un Lunaris en la hierba. Todavía no lo he visto, pero sigo mirando." },
  { name: "Pau", role: "Jardinero", x: 14, y: 44, patrol: "horizontal", jacket: "#15803d", hair: "#052e16", visor: "#86efac", dialog: "PAU: Los árboles Cyber-Sakura florecen todo el año. La bioingeniería tiene sus ventajas." },
  { name: "Vera", role: "Detective", x: 58, y: 48, patrol: "vertical", jacket: "#334155", hair: "#020617", visor: "#94a3b8", dialog: "VERA: Investigo desapariciones de cápsulas en el mercado. Si ves un Sombrix sonriendo, avísame." },
  { name: "Oriol", role: "Chef", x: 44, y: 24, patrol: "idle", jacket: "#9a3412", hair: "#431407", visor: "#fdba74", dialog: "ORIOL: Mi plato estrella: ramen de plasma con huevo de Magmite. Pica dos veces." },
];

const npcs = [];
const terrain = Array.from({ length: MAP_SIZE }, () => Array(MAP_SIZE).fill("."));
const buildingAt = Array.from({ length: MAP_SIZE }, () => Array(MAP_SIZE).fill(null));
const lamps = [];
const trees = [];
const flowers = [];
const puddles = [];
const patterns = {};

function createNoiseTexture(baseColor, speckles, size = 64) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const g = c.getContext("2d");
  g.fillStyle = baseColor;
  g.fillRect(0, 0, size, size);

  for (const sp of speckles) {
    g.fillStyle = sp.color;
    for (let i = 0; i < sp.count; i++) {
      const x = Math.floor(Math.random() * size);
      const y = Math.floor(Math.random() * size);
      g.fillRect(x, y, sp.w || 2, sp.h || 2);
    }
  }
  return ctx.createPattern(c, "repeat");
}

function initPatterns() {
  patterns.asphalt = createNoiseTexture("#0b101d", [
    { color: "rgba(56, 189, 248, 0.04)", count: 35, w: 2, h: 2 },
    { color: "rgba(255, 255, 255, 0.025)", count: 35, w: 2, h: 2 },
    { color: "rgba(0, 0, 0, 0.28)", count: 50, w: 2, h: 2 }
  ]);
  patterns.plaza = createNoiseTexture("#131d33", [
    { color: "rgba(125, 211, 252, 0.06)", count: 28, w: 3, h: 3 },
    { color: "rgba(0, 0, 0, 0.22)", count: 30, w: 2, h: 2 }
  ]);
  patterns.grass = createNoiseTexture("#042a26", [
    { color: "#065f46", count: 55, w: 3, h: 3 },
    { color: "#022c22", count: 40, w: 3, h: 2 },
    { color: "#2dd4bf", count: 14, w: 2, h: 2 }
  ]);
}

function initWorld() {
  for (let i = 0; i < MAP_SIZE; i++) {
    terrain[0][i] = "#";
    terrain[MAP_SIZE - 1][i] = "#";
    terrain[i][0] = "#";
    terrain[i][MAP_SIZE - 1] = "#";
  }

  for (let y = 11; y <= 64; y++) {
    for (let x = 32; x <= 37; x++) terrain[y][x] = ",";
  }
  for (let y = 32; y <= 35; y++) {
    for (let x = 6; x <= 64; x++) terrain[y][x] = ",";
  }
  for (let y = 29; y <= 38; y++) {
    for (let x = 29; x <= 40; x++) terrain[y][x] = ",";
  }
  for (let x = 10; x <= 62; x++) {
    terrain[16][x] = ",";
    terrain[17][x] = ",";
    terrain[52][x] = ",";
    terrain[53][x] = ",";
  }

  for (let y = 2; y <= 18; y++) {
    for (let x = 2; x <= 17 - Math.floor(y * 0.4); x++) terrain[y][x] = "G";
  }
  for (let y = 51; y <= 67; y++) {
    for (let x = 51 + Math.max(0, 58 - y); x <= 67; x++) terrain[y][x] = "G";
  }

  for (let y = 20; y <= 24; y++) { for (let x = 3; x <= 8; x++) terrain[y][x] = "~"; }
  for (let y = 41; y <= 45; y++) { for (let x = 3; x <= 8; x++) terrain[y][x] = "~"; }
  for (let y = 42; y <= 46; y++) { for (let x = 56; x <= 63; x++) terrain[y][x] = "~"; }
  for (let y = 61; y <= 65; y++) { for (let x = 12; x <= 26; x++) terrain[y][x] = "~"; }

  for (const b of BUILDINGS) {
    for (let y = b.y; y < b.y + b.h; y++) {
      for (let x = b.x; x < b.x + b.w; x++) buildingAt[y][x] = b;
    }
  }

  const neonPalette = ["0, 240, 255", "236, 72, 153", "250, 204, 21", "45, 212, 191", "168, 85, 247"];
  for (let y = 14; y <= 62; y += 6) {
    if (y >= 29 && y <= 38) continue;
    const c1 = neonPalette[(y / 6) % neonPalette.length | 0];
    const c2 = neonPalette[((y / 6) + 1) % neonPalette.length | 0];
    if (!buildingAt[y][31]) { terrain[y][31] = "P"; lamps.push({ x: 31, y, rgb: c1 }); }
    if (!buildingAt[y][38]) { terrain[y][38] = "P"; lamps.push({ x: 38, y, rgb: c2 }); }
  }
  for (let x = 10; x <= 62; x += 7) {
    if (x >= 28 && x <= 41) continue;
    const c1 = neonPalette[x % neonPalette.length];
    if (!buildingAt[31][x] && terrain[31][x] === ".") { terrain[31][x] = "P"; lamps.push({ x, y: 31, rgb: c1 }); }
    if (!buildingAt[36][x] && terrain[36][x] === ".") { terrain[36][x] = "P"; lamps.push({ x, y: 36, rgb: c1 }); }
  }

  for (let y = 4; y < MAP_SIZE - 4; y += 3) {
    for (let x = 4; x < MAP_SIZE - 4; x += 3) {
      if (terrain[y][x] !== "." || buildingAt[y][x]) continue;
      if (buildingAt[y - 1]?.[x] || buildingAt[y + 1]?.[x] || buildingAt[y]?.[x - 1] || buildingAt[y]?.[x + 1]) continue;
      if (((x * 17 + y * 31) % 100) < 22) {
        terrain[y][x] = "T";
        trees.push({ x, y, species: TREE_SPECIES[(x + y) % TREE_SPECIES.length] });
      }
    }
  }

  for (let y = 1; y < MAP_SIZE - 1; y++) {
    for (let x = 1; x < MAP_SIZE - 1; x++) {
      if (terrain[y][x] === "G" && Math.random() < 0.25) {
        flowers.push({
          x: x * TILE + 8 + Math.random() * 28,
          y: y * TILE + 8 + Math.random() * 28,
          color: ["#f472b6", "#22d3ee", "#a3e635", "#c084fc"][Math.floor(Math.random() * 4)],
          phase: Math.random() * Math.PI * 2
        });
      }
      if ((terrain[y][x] === "." || terrain[y][x] === ",") && !buildingAt[y][x] && Math.random() < 0.03) {
        puddles.push({
          x: x * TILE + 10 + Math.random() * 20,
          y: y * TILE + 10 + Math.random() * 20,
          rx: 10 + Math.random() * 14,
          ry: 5 + Math.random() * 6,
          color: Math.random() > 0.5 ? "0, 240, 255" : "236, 72, 153"
        });
      }
    }
  }

  for (const tpl of NPC_TEMPLATES) {
    npcs.push({
      ...tpl,
      fromX: tpl.x, fromY: tpl.y,
      px: tpl.x * TILE, py: tpl.y * TILE,
      dir: "down", moving: false, moveProgress: 0, walkCycle: 0,
      waitTimer: 800 + Math.random() * 2000, patrolStep: 0
    });
  }
}

const particles = Array.from({ length: 75 }, () => ({
  x: Math.random() * MAP_SIZE * TILE,
  y: Math.random() * MAP_SIZE * TILE,
  vx: (Math.random() - 0.5) * 0.28,
  vy: -0.18 - Math.random() * 0.28,
  size: 1.6 + Math.random() * 2.2,
  color: ["#00f0ff", "#f472b6", "#34d399", "#facc15"][Math.floor(Math.random() * 4)]
}));

const rain = Array.from({ length: 50 }, () => ({
  x: Math.random() * 1200,
  y: Math.random() * 800,
  len: 10 + Math.random() * 12,
  speed: 0.45 + Math.random() * 0.35
}));

const SOLID_TERRAIN = new Set(["#", "~", "T", "P"]);

const player = {
  x: 34, y: 34, fromX: 34, fromY: 34,
  px: 34 * TILE, py: 34 * TILE,
  dir: "down", moving: false, moveProgress: 0, walkCycle: 0
};

const camera = { x: 34 * TILE, y: 34 * TILE };
let isDialogOpen = false;
let isMenuOpen = false;
let isBitDexOpen = false;
let isTeamOpen = false;
let isSheetOpen = false;
let menuIndex = 0;
let heldDir = null;
let indoor = null; // { building, returnX, returnY, furniture: [] }
const ROOM_W = 16, ROOM_H = 11;
let lastTime = 0;

// --- GUARDADO LOCAL ---
function loadGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (typeof data.x === "number" && typeof data.y === "number") {
      player.x = data.x; player.y = data.y;
      player.fromX = data.x; player.fromY = data.y;
      player.px = data.x * TILE; player.py = data.y * TILE;
      player.dir = data.dir || "down";
      camera.x = player.px + TILE / 2;
      camera.y = player.py + TILE / 2;
    }
    if (data.gameState) Object.assign(gameState, data.gameState);
    if (typeof gameState.questStage !== "number") {
      gameState.questStage = gameState.team.length > 1 ? 3 : 0;
    }
    if (typeof gameState.cityHappiness !== "number") gameState.cityHappiness = 72;
    if (typeof gameState.captures !== "number") gameState.captures = Math.max(0, gameState.team.length - 1);
    for (const m of gameState.team) {
      const data = BIT_DEX.find(b => b.name === m.name);
      if (!data) continue;
      const stats = calcBMonStats(data, m.level, m.bond || 0);
      const wasFull = m.hp >= m.maxHp;
      m.maxHp = stats.hp;
      m.hp = wasFull ? m.maxHp : Math.min(m.hp, m.maxHp);
    }
  } catch (_) {}
}

window.addEventListener("beforeunload", () => saveGame());
document.addEventListener("visibilitychange", () => { if (document.hidden) saveGame(); });

function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      x: indoor ? indoor.returnX : player.x,
      y: indoor ? indoor.returnY : player.y,
      dir: indoor ? "down" : player.dir, gameState
    }));
    return true;
  } catch (_) {
    return false;
  }
}

// --- BIT-DEX Y FICHA INDIVIDUAL ---
function openBitDex() {
  isBitDexOpen = true;
  bitdexCountEl.textContent = `${gameState.seen.length}/${BIT_DEX.length} avistados`;
  bitdexListEl.innerHTML = BIT_DEX.map(b => {
    const seen = gameState.seen.includes(b.name);
    return `
      <article class="bmon-card${seen ? "" : " unseen"}" data-num="${b.num}" style="--bmon-color:${b.color}">
        <div class="bmon-avatar${seen ? "" : " silhouette"}">${renderBMonSVG(b)}</div>
        <div class="bmon-info">
          <div class="bmon-top">
            <div>
              <span class="bmon-id">#${String(b.num).padStart(3, "0")}</span>
              <span class="bmon-name">${seen ? b.name : "???"}</span>
            </div>
            <span class="bmon-stage">${seen ? b.stage : "Sin avistar"}</span>
          </div>
          <div class="bmon-meta">
            <span class="bmon-type">${seen ? b.type : "Tipo desconocido"}</span>
            <span class="bmon-family">${seen ? b.family : ""}</span>
            ${seen ? '<span class="bmon-seen">● AVISTADO</span>' : ""}
          </div>
          <p class="bmon-desc">${seen ? b.desc : "Aún no lo has avistado en Bit Town."}</p>
        </div>
      </article>
    `;
  }).join("");

  bitdexListEl.querySelectorAll(".bmon-card").forEach(card => {
    card.addEventListener("click", () => {
      if (!card.classList.contains("unseen")) openBMonSheet(parseInt(card.dataset.num, 10));
    });
  });

  bitdexListEl.scrollTop = 0;
  bitdexOverlayEl.classList.remove("hidden");
}

function closeBitDex() {
  isBitDexOpen = false;
  bitdexOverlayEl.classList.add("hidden");
}

function openBMonSheet(num, level = 5) {
  const b = BIT_DEX.find(item => item.num === num);
  if (!b) return;
  const seen = gameState.seen.includes(b.name);
  isSheetOpen = true;
  sheetTitleEl.textContent = `#${String(b.num).padStart(3, "0")} ${seen ? b.name.toUpperCase() : "???"}`;
  sheetStageEl.textContent = seen ? b.stage : "Sin avistar";

  const renderStats = (lv) => {
    const st = calcBMonStats(b, lv, 0);
    const pct = (val, max) => Math.min(100, Math.round((val / max) * 100));
    sheetContentEl.innerHTML = `
      <div class="sheet-hero">
        <div id="sheet-avatar" class="bmon-avatar-lg bmon-animated">${renderBMonSVG(b)}</div>
        <div class="sheet-summary">
          <span class="bmon-type" style="--bmon-color:${b.color};align-self:flex-start">${b.type}</span>
          <span class="bmon-family">${seen ? b.family : ""}</span>
          <p class="bmon-desc">${seen ? b.desc : "Aún no lo has avistado en Bit Town."}</p>
          <button id="btn-test-atk" class="btn-test-atk">⚡ Probar Ataque</button>
        </div>
      </div>

      <div class="level-control">
        <span class="level-badge">Nv. ${lv}</span>
        <input id="lv-slider" type="range" min="1" max="100" value="${lv}" />
      </div>

      <div class="stats-grid">
        <div class="stat-box">
          <div class="stat-label"><span>HP</span><span class="stat-val">${st.hp}</span></div>
          <div class="stat-bar"><div class="stat-fill hp" style="width:${pct(st.hp, 380)}%"></div></div>
        </div>
        <div class="stat-box">
          <div class="stat-label"><span>ATAQUE</span><span class="stat-val">${st.atk}</span></div>
          <div class="stat-bar"><div class="stat-fill atk" style="width:${pct(st.atk, 260)}%"></div></div>
        </div>
        <div class="stat-box">
          <div class="stat-label"><span>DEFENSA</span><span class="stat-val">${st.def}</span></div>
          <div class="stat-bar"><div class="stat-fill def" style="width:${pct(st.def, 280)}%"></div></div>
        </div>
        <div class="stat-box">
          <div class="stat-label"><span>VELOCIDAD</span><span class="stat-val">${st.spd}</span></div>
          <div class="stat-bar"><div class="stat-fill spd" style="width:${pct(st.spd, 270)}%"></div></div>
        </div>
      </div>

      <div class="detail-title" style="margin:2px 0 0">Movimientos de Combate</div>
      <div class="moves-list">
        ${b.moves.map(mv => `
          <div class="move-row">
            <strong>${mv.name}</strong>
            <span style="color:#38bdf8">${mv.type} · Pot. ${mv.power}</span>
          </div>
        `).join("")}
      </div>
    `;

    document.getElementById("lv-slider").addEventListener("input", e => {
      renderStats(parseInt(e.target.value, 10));
    });
    document.getElementById("btn-test-atk").addEventListener("click", () => {
      const av = document.getElementById("sheet-avatar");
      av.classList.remove("attacking");
      void av.offsetWidth;
      av.classList.add("attacking");
    });
  };

  renderStats(level);
  bmonSheetEl.classList.remove("hidden");
}

function closeBMonSheet() {
  isSheetOpen = false;
  bmonSheetEl.classList.add("hidden");
}


// --- PANTALLA D'EQUIP (v30) ---
function openTeam() {
  isTeamOpen = true;
  const pot = gameState.bag.find(i => i.name === "Nano-Poción");
  teamCountEl.textContent = `${gameState.team.length}/6 BMon · ${pot ? pot.qty : 0} Nano-Pociones`;
  teamListEl.innerHTML = gameState.team.map((m, idx) => {
    const data = BIT_DEX.find(b => b.name === m.name);
    const st = data ? calcBMonStats(data, m.level, m.bond || 0) : { atk: "-", def: "-", spd: "-" };
    const hpPct = Math.max(0, Math.min(100, (m.hp / m.maxHp) * 100));
    return `
      <article class="bmon-card" data-idx="${idx}" style="--bmon-color:${data ? data.color : "#38bdf8"}">
        <div class="bmon-avatar">${data ? renderBMonSVG(data) : ""}</div>
        <div class="bmon-info">
          <div class="bmon-top">
            <div>
              <span class="bmon-name">${m.name}</span>
              ${idx === 0 ? '<span class="bmon-seen">★ LÍDER</span>' : ""}
            </div>
            <span class="bmon-stage">Nv. ${m.level}</span>
          </div>
          <div class="bmon-meta">
            <span class="bmon-type">${m.type}</span>
            <span class="bmon-family">${data ? data.family + " · " + data.stage : ""}</span>
          </div>
          <div class="detail-row"><span>HP</span><span>${m.hp}/${m.maxHp}</span></div>
          <div class="stat-bar"><div class="stat-fill hp" style="width:${hpPct}%"></div></div>
          <div class="detail-row"><span>Vínculo</span><span style="color:#f472b6">${m.bond || 0}%</span></div>
          <div class="stat-bar"><div class="stat-fill bond" style="width:${m.bond || 0}%"></div></div>
          <div class="team-stats">
            <div class="team-stat"><b>${st.atk}</b><span>ATAQUE</span></div>
            <div class="team-stat"><b>${st.def}</b><span>DEFENSA</span></div>
            <div class="team-stat"><b>${st.spd}</b><span>VELOCIDAD</span></div>
            <div class="team-stat"><b>${m.level}</b><span>NIVEL</span></div>
          </div>
          ${data ? `<div class="moves-list" style="margin-top:8px">${data.moves.map(mv => `
            <div class="move-row"><strong>${mv.name}</strong><span style="color:#38bdf8">${mv.type} · Pot. ${mv.power}</span></div>`).join("")}</div>` : ""}
          <div class="team-actions">
            <button class="team-btn" data-act="sheet" data-idx="${idx}">📋 Ficha completa</button>
            ${idx > 0 ? `<button class="team-btn leader" data-act="leader" data-idx="${idx}">★ Hacer líder</button>` : ""}
            <button class="team-btn heal" data-act="potion" data-idx="${idx}" ${(!pot || pot.qty <= 0 || m.hp >= m.maxHp) ? "disabled" : ""}>🧪 Nano-Poción +20</button>
          </div>
        </div>
      </article>`;
  }).join("") + (gameState.team.length < 6
    ? `<p class="detail-hint" style="padding:10px">Te quedan ${6 - gameState.team.length} huecos. Captura más BMon en la hierba luminosa de la reserva.</p>` : "");

  teamListEl.querySelectorAll(".team-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.idx, 10);
      const m = gameState.team[idx];
      if (!m) return;
      if (btn.dataset.act === "sheet") {
        const data = BIT_DEX.find(b => b.name === m.name);
        if (data) openBMonSheet(data.num, m.level);
      } else if (btn.dataset.act === "leader") {
        gameState.team.splice(idx, 1);
        gameState.team.unshift(m);
        saveGame();
        openTeam();
      } else if (btn.dataset.act === "potion") {
        const pot2 = gameState.bag.find(i => i.name === "Nano-Poción");
        if (pot2 && pot2.qty > 0 && m.hp < m.maxHp) {
          pot2.qty -= 1;
          m.hp = Math.min(m.maxHp, m.hp + 20);
          saveGame();
          openTeam();
        }
      }
    });
  });
  teamListEl.querySelectorAll(".bmon-card").forEach(card => {
    card.addEventListener("click", () => {
      const m = gameState.team[parseInt(card.dataset.idx, 10)];
      const data = m && BIT_DEX.find(b => b.name === m.name);
      if (data) openBMonSheet(data.num, m.level);
    });
  });
  teamListEl.scrollTop = 0;
  teamOverlayEl.classList.remove("hidden");
}
function closeTeam() {
  isTeamOpen = false;
  teamOverlayEl.classList.add("hidden");
}

// --- MENÚ START ---
function toggleStartMenu() {
  if (window.isBattleOpen || isDialogOpen) return;
  if (isSheetOpen) closeBMonSheet();
  if (isTeamOpen) {
    closeTeam();
    closeStartMenu();
    return;
  }
  if (isBitDexOpen) {
    closeBitDex();
    closeStartMenu();
    return;
  }
  isMenuOpen = !isMenuOpen;
  heldDir = null;
  if (isMenuOpen) {
    startMenuEl.classList.remove("hidden");
    btnStart.classList.add("active");
    menuCreditsEl.textContent = `${gameState.credits} ₡`;
    updateMenuSelection();
  } else {
    closeStartMenu();
  }
}

function closeStartMenu() {
  isMenuOpen = false;
  startMenuEl.classList.add("hidden");
  btnStart.classList.remove("active");
}

function updateMenuSelection() {
  menuItems.forEach((item, idx) => item.classList.toggle("active", idx === menuIndex));
  const activeItem = menuItems[menuIndex];
  activeItem.scrollIntoView({ block: "nearest" });
  renderMenuDetail(activeItem.dataset.action);
}

function navigateMenu(dir) {
  if (isSheetOpen) return;
  if (isBitDexOpen || isTeamOpen) {
    const list = isTeamOpen ? teamListEl : bitdexListEl;
    if (dir === "up") list.scrollBy({ top: -120, behavior: "smooth" });
    if (dir === "down") list.scrollBy({ top: 120, behavior: "smooth" });
    return;
  }
  if (dir === "up") {
    menuIndex = (menuIndex - 1 + menuItems.length) % menuItems.length;
    updateMenuSelection();
  } else if (dir === "down") {
    menuIndex = (menuIndex + 1) % menuItems.length;
    updateMenuSelection();
  }
}

function renderMenuDetail(action) {
  if (action === "team") {
    const cards = gameState.team.map(m => `
      <div class="detail-card">
        <div class="detail-row"><strong>${m.name}</strong><span style="color:#38bdf8">Nv. ${m.level}</span></div>
        <div style="font-size:0.7rem;color:#94a3b8;margin-bottom:4px">${m.type}</div>
        <div class="detail-row"><span>HP</span><span>${m.hp}/${m.maxHp}</span></div>
        <div class="stat-bar"><div class="stat-fill hp" style="width:${(m.hp / m.maxHp) * 100}%"></div></div>
        <div class="detail-row"><span>Vínculo</span><span style="color:#f472b6">${m.bond}%</span></div>
        <div class="stat-bar"><div class="stat-fill bond" style="width:${m.bond}%"></div></div>
      </div>
    `).join("");
    menuDetailEl.innerHTML = `<div class="detail-title">Tu Equipo (${gameState.team.length}/6)</div>${cards}<p style="margin-top:8px;color:#00f0ff;font-weight:600">Pulsa A o toca EQUIPO para abrir la pantalla completa con stats.</p>`;
  } else if (action === "dex") {
    menuDetailEl.innerHTML = `
      <div class="detail-title">Bit-Dex · Gen 1</div>
      <div class="detail-card">
        <div class="detail-row"><span>Registrados</span><strong style="color:#00f0ff">${BIT_DEX.length} BMon</strong></div>
        <div class="detail-row"><span>Líneas evolutivas</span><span>13 familias</span></div>
        <div class="detail-row"><span>Avistados por ti</span><span style="color:#34d399">${gameState.seen.length}/${BIT_DEX.length}</span></div>
        <p style="margin-top:8px;color:#00f0ff;font-weight:600">Pulsa A o toca BIT-DEX para abrir el catálogo completo.</p>
      </div>
    `;
  } else if (action === "bag") {
    const rows = gameState.bag.map(it => `
      <div class="detail-card">
        <div class="detail-row"><strong>${it.name}</strong><span style="color:#facc15">x${it.qty}</span></div>
        <div style="font-size:0.7rem;color:#94a3b8">${it.desc}</div>
      </div>
    `).join("");
    menuDetailEl.innerHTML = `<div class="detail-title">Mochila</div>${rows}`;
  } else if (action === "city") {
    menuDetailEl.innerHTML = `
      <div class="detail-title">Estado de Bit Town</div>
      <div class="detail-card">
        <div class="detail-row"><span>Temporada</span><span style="color:#00f0ff">${gameState.season}</span></div>
        <div class="detail-row"><span>Alcalde</span><span style="color:#facc15">Vacante</span></div>
        <div class="detail-row"><span>Líder Gimnasio</span><span style="color:#f472b6">Sin asignar</span></div>
        <div class="detail-row"><span>Impuesto local</span><span>5%</span></div>
        <div class="detail-row"><span>Distritos</span><span style="color:#34d399">6 Activos</span></div>
        <div class="detail-row"><span>Felicidad</span><span style="color:#f472b6">${gameState.cityHappiness}%</span></div>
        <div class="detail-row"><span>Capturas registradas</span><span style="color:#34d399">${gameState.captures}</span></div>
      </div>
    `;
  } else if (action === "trainer") {
    menuDetailEl.innerHTML = `
      <div class="detail-title">Ficha de Entrenador</div>
      <div class="detail-card">
        <div class="detail-row"><span>ID</span><strong>${gameState.trainerName}</strong></div>
        <div class="detail-row"><span>Medallas T1</span><span style="color:#facc15">${gameState.medals}</span></div>
        <div class="detail-row"><span>Créditos</span><span style="color:#38bdf8">${gameState.credits} ₡</span></div>
        <div class="detail-row"><span>Posición</span><span>X:${player.x} Y:${player.y}</span></div>
      </div>
    `;
  } else if (action === "save") {
    menuDetailEl.innerHTML = `
      <div class="detail-title">Guardar Partida</div>
      <div class="detail-card">
        <p style="margin-bottom:6px">Guarda tu posición actual, equipo y avistamientos en este dispositivo.</p>
        <p style="color:#00f0ff;font-weight:600">Pulsa A para confirmar el guardado.</p>
      </div>
    `;
  } else if (action === "close") {
    menuDetailEl.innerHTML = `
      <div class="detail-title">Volver al juego</div>
      <p class="detail-hint">Pulsa A, B o START para cerrar el menú.</p>
    `;
  }
}

function executeMenuAction() {
  const action = menuItems[menuIndex].dataset.action;
  if (action === "team") {
    openTeam();
  } else if (action === "dex") {
    openBitDex();
  } else if (action === "save") {
    const ok = saveGame();
    closeStartMenu();
    showDialog(ok ? "Partida guardada correctamente en la memoria de Bit-OS." : "No se pudo guardar la partida en este navegador.");
  } else if (action === "close") {
    closeStartMenu();
  } else {
    renderMenuDetail(action);
  }
}

// --- LÓGICA DEL MUNDO Y COLISIONES ---
function resizeCanvas() {
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = Math.floor(rect.width);
  canvas.height = Math.floor(rect.height);
}

function showDialog(text) {
  dialogText.textContent = text;
  dialogBox.classList.remove("hidden");
  isDialogOpen = true;
  heldDir = null;
}

function closeDialog() {
  dialogBox.classList.add("hidden");
  isDialogOpen = false;
}

function getDistrictName(x, y) {
  if (terrain[y][x] === "G") return "Reserva Bio-Salvaje";
  if (y <= 18 && x >= 22 && x <= 42) return "Centro Cívico";
  if (y <= 25 && x > 42) return "Distrito Médico & Tech";
  if (y >= 20 && y <= 44 && x < 29) return "Distrito Comercial";
  if (y >= 34 && y <= 51 && x > 42) return "Bio-Zoológico";
  if (y > 45 && x <= 48) return "Barrio Residencial";
  if (x >= 29 && x <= 40 && y >= 29 && y <= 38) return "Plaza Central";
  return "Avenida Neón";
}

function updateHUD() {
  coordsEl.textContent = `X:${player.x} Y:${player.y}`;
  zoneNameEl.textContent = indoor ? indoor.building.name : getDistrictName(player.x, player.y);
  if (terrain[player.y] && terrain[player.y][player.x] === "G" && gameState.questStage === 1) setQuestStage(2);
  updateObjective();
}

function isTileBlocked(x, y, ignoreNpc = null) {
  if (indoor) {
    if (x < 1 || x >= ROOM_W - 1 || y < 2 || y >= ROOM_H) return true;
    if (x === 8 && y === 3) return true; // encarregat
    return indoor.furniture.some(f => x >= f.x && x < f.x + f.w && y >= f.y && y < f.y + f.h);
  }
  if (x < 0 || x >= MAP_SIZE || y < 0 || y >= MAP_SIZE) return true;
  if (SOLID_TERRAIN.has(terrain[y][x]) || buildingAt[y][x]) return true;
  for (const n of npcs) {
    if (n !== ignoreNpc && n.x === x && n.y === y) return true;
  }
  return false;
}

function startStep(dir) {
  if (window.isBattleOpen || isDialogOpen || isMenuOpen || isBitDexOpen || isSheetOpen || player.moving) return;

  player.dir = dir;
  let nx = player.x;
  let ny = player.y;
  if (dir === "up") ny--;
  if (dir === "down") ny++;
  if (dir === "left") nx--;
  if (dir === "right") nx++;

  if (isTileBlocked(nx, ny)) return;

  player.fromX = player.x;
  player.fromY = player.y;
  player.x = nx;
  player.y = ny;
  player.moving = true;
  player.moveProgress = 0;
}


// --- INTERIORS VISITABLES (v27) ---
function roomFurniture(b) {
  const F = [];
  const add = (x, y, w, h, kind) => F.push({ x, y, w, h, kind });
  if (b.style === "commercial") {
    add(2, 2, 5, 1, "counter"); add(10, 2, 4, 1, "shelf");
    add(2, 5, 1, 3, "shelf"); add(13, 5, 1, 3, "shelf");
    add(6, 6, 4, 1, "table");
  } else if (b.style === "medical") {
    add(2, 2, 4, 1, "counter"); add(10, 2, 4, 2, "machine");
    add(2, 6, 3, 1, "bed"); add(11, 6, 3, 1, "bed");
    add(7, 4, 2, 1, "plant");
  } else if (b.style === "gym") {
    add(5, 3, 6, 4, "arena"); add(2, 2, 2, 1, "machine"); add(12, 2, 2, 1, "machine");
  } else if (b.style === "zoo") {
    add(2, 2, 4, 2, "tank"); add(10, 2, 4, 2, "tank");
    add(2, 7, 3, 1, "plant"); add(11, 7, 3, 1, "plant"); add(7, 5, 2, 1, "table");
  } else if (b.style === "house") {
    add(2, 3, 4, 1, "sofa"); add(11, 2, 3, 1, "tv");
    add(3, 7, 3, 1, "table"); add(11, 7, 3, 1, "bed"); add(7, 3, 2, 1, "plant");
  } else if (b.style === "lab") {
    add(2, 2, 5, 1, "machine"); add(10, 2, 4, 1, "machine");
    add(4, 6, 8, 1, "table"); add(13, 5, 1, 3, "shelf");
  } else { // citadel i altres
    add(6, 2, 4, 1, "counter"); add(2, 4, 1, 4, "shelf"); add(13, 4, 1, 4, "shelf");
    add(5, 7, 6, 1, "table");
  }
  return F;
}

function enterBuilding(b) {
  indoor = { building: b, returnX: player.x, returnY: player.y, furniture: roomFurniture(b) };
  player.x = 7; player.y = ROOM_H - 2;
  player.fromX = player.x; player.fromY = player.y;
  player.px = player.x * TILE; player.py = player.y * TILE;
  player.dir = "up"; player.moving = false;
  camera.x = ROOM_W * TILE / 2; camera.y = ROOM_H * TILE / 2;
  heldDir = null;
  if (b.heals) gameState.team.forEach(m => { m.hp = m.maxHp; });
  zoneNameEl.textContent = b.name;
  showDialog(`${b.name} · Interior. ${b.heals ? "Tu equipo ha recuperado toda su energía. " : ""}Sal por la alfombra luminosa de abajo.`);
}

function exitBuilding() {
  if (!indoor) return;
  player.x = indoor.returnX; player.y = indoor.returnY;
  player.fromX = player.x; player.fromY = player.y;
  player.px = player.x * TILE; player.py = player.y * TILE;
  player.dir = "down"; player.moving = false;
  camera.x = player.px + TILE / 2; camera.y = player.py + TILE / 2;
  indoor = null;
  heldDir = null;
  updateHUD();
}


const NPC_EXTRA_LINES = {
  "Kael": ["KAEL: Consejo de guía: debilita al BMon salvaje antes de lanzar la cápsula. Con poca vida, la probabilidad se dispara.",
           "KAEL: ¿Has entrado ya en algún edificio? Pulsa A frente a una puerta. El Café Holo es mi favorito."],
  "Dra. Lyra": ["DRA. LYRA: Entra en el Centro Médico cuando quieras: curamos a tu equipo gratis, sin preguntas."],
  "Vex": ["VEX: Cuando el gimnasio tenga líder, quiero ser el primero en retarlo. O serlo yo, lo que llegue antes."],
  "Mina": ["MINA: En el Mercado Bit y el Cyber-Mart venden packs de 5 Bit-Cápsulas por 50 créditos. Habla con el encargado dentro."],
  "Prof. Orin": ["PROF. ORIN: Entran especies nuevas en la Bit-Dex cada temporada. ¡Ya vamos por 42!"],
  "Sora": ["SORA: Últimamente veo destellos morados en la hierba de noche… ¿Lunaris? ¿Sombrix? Sea lo que sea, lleva cápsulas."],
  "Jax": ["JAX: Mi récord en el Arcade es de 12 victorias seguidas. El truco: Frostbyte y paciencia."],
  "Iris": ["IRIS: Si capturas un Noctaluna, déjame fotografiarlo. Sería la foto del año."],
  "Luna": ["LUNA: La luna sobre Bit Town parece un ojo de BMon gigante. Quizá lo sea."],
  "Vera": ["VERA: Todo caso empieza con una cápsula vacía y una sonrisa en la oscuridad."],
};


// --- ACTIVITATS ALS EDIFICIS (v29) ---
function addItem(name, qty, desc) {
  let it = gameState.bag.find(i => i.name === name);
  if (!it) { it = { name, qty: 0, desc }; gameState.bag.push(it); }
  it.qty += qty;
  return it;
}
function healTeam(frac) {
  gameState.team.forEach(m => { m.hp = Math.min(m.maxHp, m.hp + Math.ceil(m.maxHp * frac)); });
}
function attendantAction(b) {
  indoor.talks = (indoor.talks || 0) + 1;
  const lead = gameState.team[0];
  const pay = (cost) => {
    if (gameState.credits < cost) return false;
    gameState.credits -= cost;
    return true;
  };
  let msg = b.dialog;

  if (b.style === "commercial") {
    const offers = [
      { name: "Bit-Cápsula", qty: 5, cost: 50, desc: "Captura criaturas salvajes" },
      { name: "Nano-Poción", qty: 2, cost: 30, desc: "Restaura 20 HP en combate" },
      { name: "Chip de Vínculo", qty: 1, cost: 80, desc: "+10% afinidad con tu compañero" },
    ];
    const offer = offers[(indoor.talks - 1) % offers.length];
    if (pay(offer.cost)) {
      const it = addItem(offer.name, offer.qty, offer.desc);
      msg = `ENCARGADO: ¡${offer.qty}× ${offer.name} por ${offer.cost} ₡! Ahora tienes ${it.qty}. Te quedan ${gameState.credits} ₡. Habla otra vez para ver otra oferta.`;
    } else {
      msg = `ENCARGADO: Hoy ofrezco ${offer.qty}× ${offer.name} por ${offer.cost} ₡, pero tienes ${gameState.credits} ₡. Gana créditos en la reserva y vuelve.`;
    }
  } else if (b.id === "gym") {
    if (pay(40)) {
      lead.level += 1;
      lead.bond = Math.min(100, (lead.bond || 0) + 3);
      const data = BIT_DEX.find(x => x.name === lead.name);
      if (data) {
        const stats = calcBMonStats(data, lead.level, lead.bond);
        lead.hp += Math.max(0, stats.hp - lead.maxHp);
        lead.maxHp = stats.hp;
      }
      msg = `ENTRENADOR DEL GIMNASIO: Sesión intensa completada por 40 ₡. ¡${lead.name} sube al nivel ${lead.level}! Su vínculo también crece.`;
    } else {
      msg = `ENTRENADOR DEL GIMNASIO: Una sesión de entrenamiento cuesta 40 ₡ y tienes ${gameState.credits} ₡. Vuelve cuando puedas pagarla.`;
    }
  } else if (b.id === "lab") {
    if (pay(30)) {
      gameState.team.forEach(m => { m.bond = Math.min(100, (m.bond || 0) + 8); });
      msg = `CIENTÍFICA: Sincronización neuronal completada por 30 ₡. El vínculo de todo tu equipo sube +8. Se nota que os queréis.`;
    } else {
      msg = `CIENTÍFICA: La sesión de vínculo cuesta 30 ₡. Tu equipo lo vale, créeme.`;
    }
  } else if (b.style === "zoo") {
    gameState.cityHappiness = Math.min(100, (gameState.cityHappiness || 72) + 2);
    if (lead) lead.bond = Math.min(100, (lead.bond || 0) + 5);
    msg = `CUIDADOR: Gracias por visitar y ayudar con los BMon rescatados. La felicidad de la ciudad sube a ${gameState.cityHappiness}% y ${lead ? lead.name : "tu equipo"} gana vínculo.`;
  } else if (b.id === "cafe") {
    if (indoor.talks % 2 === 1) {
      if (pay(20)) {
        healTeam(0.5);
        msg = `BARISTA: Café de plasma y descanso por 20 ₡. Tu equipo recupera la mitad de su energía. ¿Te cuento un rumor? Habla otra vez.`;
      } else {
        msg = `BARISTA: El café cuesta 20 ₡, pero el rumor es gratis: hablan de un Sombrix sonriendo en los callejones del sur.`;
      }
    } else {
      const rumors = [
        "BARISTA: Rumor del día: de noche, en la hierba, aparece un BMon lunar que nadie ha capturado aún.",
        "BARISTA: Dicen que el líder del gimnasio se decidirá en un torneo de Temporada 1. Prepárate.",
        "BARISTA: Un cliente juró ver un Frostbyte congelando una farola. Yo le creo.",
      ];
      msg = rumors[indoor.talks % rumors.length];
    }
  } else if (b.id === "arcade") {
    if (pay(20)) {
      if (Math.random() < 0.45) {
        gameState.credits += 50;
        msg = `ARCADE: ¡Partida ganadora! Apostaste 20 ₡ y te llevas 50 ₡. Saldo: ${gameState.credits} ₡. ¿Otra?`;
      } else {
        msg = `ARCADE: Derrota por un pelo… Pierdes los 20 ₡ de la partida. Saldo: ${gameState.credits} ₡. La revancha te espera.`;
      }
    } else {
      msg = `ARCADE: Cada partida cuesta 20 ₡. Sin créditos no hay gloria, entrenador.`;
    }
  } else if (b.id === "ayto") {
    gameState.cityHappiness = Math.min(100, (gameState.cityHappiness || 72) + 1);
    const proposals = [
      "FUNCIONARIO: Has votado bajar los impuestos del distrito comercial. La ciudad está un poco más feliz.",
      "FUNCIONARIO: Has votado invertir en la Reserva Salvaje. Los BMon te lo agradecen.",
      "FUNCIONARIO: Has votado más farolas de plasma. Bit Town brillará aún más.",
    ];
    msg = proposals[indoor.talks % proposals.length] + ` Felicidad: ${gameState.cityHappiness}%.`;
  } else if (b.id === "senate") {
    const sp = BIT_DEX[Math.floor(Math.random() * BIT_DEX.length)];
    msg = `ARCHIVERA: Ficha Nº${sp.num}: ${sp.name} (${sp.type}). ${sp.desc}`;
  } else if (b.id === "tech") {
    if (pay(100)) {
      const it = addItem("Chip de Vínculo", 1, "+10% afinidad con tu compañero");
      msg = `INGENIERA: Chip de Vínculo de última generación por 100 ₡. Tienes ${it.qty} en la mochila.`;
    } else {
      const unseen = WILD_POOL.filter(m => !gameState.seen.includes(m.name));
      msg = unseen.length
        ? `INGENIERA: Nuestro radar detecta especies que aún no has visto, como ${unseen[0].name}. Busca en la hierba luminosa. Y si ahorras 100 ₡, te vendo un Chip de Vínculo.`
        : `INGENIERA: ¡Has avistado todas las especies salvajes del radar! Impresionante.`;
    }
  } else if (b.style === "medical") {
    healTeam(1);
    const pot = gameState.bag.find(i => i.name === "Nano-Poción");
    if (!pot || pot.qty < 2) {
      addItem("Nano-Poción", 1, "Restaura 20 HP en combate");
      msg = `ENFERMERA: Equipo curado al completo. Y toma una Nano-Poción gratis, por si la reserva se pone fea.`;
    } else {
      msg = `ENFERMERA: Equipo curado al completo. Cuidaos ahí fuera.`;
    }
  } else if (b.style === "house") {
    healTeam(1);
    msg = indoor.talks % 2 === 1
      ? `VECINO: Pasa, descansa un rato. Tu equipo recupera toda su energía. En Bit Town nos cuidamos entre todos.`
      : `VECINO: ¿Has visto las noticias? Hablan de especies nuevas en la reserva. La Bit-Dex ya va por 42.`;
  }
  saveGame();
  showDialog(msg);
}

function interact() {
  if (window.isBattleOpen || isBitDexOpen || isSheetOpen) return;
  if (isMenuOpen) { executeMenuAction(); return; }
  if (isDialogOpen) { closeDialog(); return; }

  let fx = player.x;
  let fy = player.y;
  if (player.dir === "up") fy--;
  if (player.dir === "down") fy++;
  if (player.dir === "left") fx--;
  if (player.dir === "right") fx++;

  const npc = npcs.find(n => n.x === fx && n.y === fy);
  if (npc) {
    const opp = { up: "down", down: "up", left: "right", right: "left" };
    npc.dir = opp[player.dir];
    if (npc.name === "Kael" && gameState.questStage === 0) {
      setQuestStage(1);
      showDialog("KAEL: ¡Bienvenido a Bit Town! Tu primera misión: ve a la Reserva Bio-Salvaje, al noroeste, camina por la hierba luminosa y captura tu primer Bit-Monster. Vuelve a verme cuando lo tengas.");
    } else if (npc.name === "Kael" && (gameState.questStage === 1 || gameState.questStage === 2)) {
      // Sin tienda todavía: Kael repone cápsulas para que la primera misión nunca quede bloqueada.
      let caps = gameState.bag.find(i => i.name === "Bit-Cápsula");
      if (!caps) {
        caps = { name: "Bit-Cápsula", qty: 0, desc: "Captura criaturas salvajes" };
        gameState.bag.push(caps);
      }
      if (caps.qty < 3) {
        caps.qty = 3;
        saveGame();
        showDialog("KAEL: Veo que te quedan pocas Bit-Cápsulas. Toma, te las repongo hasta 3. Debilita al BMon antes de lanzar una y la probabilidad subirá.");
      } else {
        showDialog("KAEL: La Reserva Bio-Salvaje está al noroeste. Camina por la hierba luminosa, debilita a un BMon y lánzale una Bit-Cápsula. Si te quedas sin cápsulas, vuelve a verme.");
      }
    } else if (npc.name === "Kael" && gameState.questStage === 3) {
      gameState.credits += 100;
      setQuestStage(4);
      showDialog("KAEL: ¡Lo conseguiste! Tu captura ya está registrada en el Bio-Zoológo y la ciudad está un poco más feliz. Toma 100 ₡ de recompensa. El gimnasio te espera al oeste.");
    } else {
      npc.talks = (npc.talks || 0) + 1;
      const extra = NPC_EXTRA_LINES[npc.name] || [];
      const lines = [npc.dialog, ...extra];
      showDialog(lines[(npc.talks - 1) % lines.length]);
    }
    return;
  }

  if (indoor) {
    if (fx === 8 && fy === 3) {
      attendantAction(indoor.building);
      return;
    }
    const furn = indoor.furniture.find(f => fx >= f.x && fx < f.x + f.w && fy >= f.y && fy < f.y + f.h);
    if (furn) { showDialog(`Interior de ${indoor.building.name}: mobiliario cyber en perfecto estado.`); return; }
    return;
  }

  const b = buildingAt[fy]?.[fx];
  if (b) {
    enterBuilding(b);
    return;
  }

  const tile = terrain[fy]?.[fx];
  if (tile === "T") {
    const tr = trees.find(item => item.x === fx && item.y === fy);
    const sp = tr ? tr.species.name : "bio-lumínico";
    showDialog(`Árbol ${sp}: bioingeniería de Bit Town que purifica la atmósfera y genera luz ambiental.`);
  } else if (tile === "P") {
    showDialog("Farola de plasma de Bit Town: alimentada por la red central del Ayuntamiento.");
  }
}

function updateNPCs(dt) {
  if (window.isBattleOpen || isDialogOpen || isMenuOpen || isBitDexOpen || isSheetOpen) return;

  for (const n of npcs) {
    if (n.patrol === "idle") continue;

    if (n.moving) {
      n.moveProgress += dt * 0.0042;
      n.walkCycle += dt * 0.012;
      if (n.moveProgress >= 1) {
        n.moving = false;
        n.moveProgress = 0;
        n.px = n.x * TILE;
        n.py = n.y * TILE;
        n.waitTimer = 1400 + Math.random() * 2200;
      } else {
        const t = n.moveProgress;
        n.px = (n.fromX + (n.x - n.fromX) * t) * TILE;
        n.py = (n.fromY + (n.y - n.fromY) * t) * TILE;
      }
    } else {
      n.waitTimer -= dt;
      if (n.waitTimer <= 0) {
        const dirs = n.patrol === "horizontal" ? ["left", "right"] : ["up", "down"];
        const dir = dirs[n.patrolStep % 2];
        let nx = n.x, ny = n.y;
        if (dir === "up") ny--;
        if (dir === "down") ny++;
        if (dir === "left") nx--;
        if (dir === "right") nx++;

        if (!isTileBlocked(nx, ny, n) && !(nx === player.x && ny === player.y)) {
          n.dir = dir;
          n.fromX = n.x;
          n.fromY = n.y;
          n.x = nx;
          n.y = ny;
          n.moving = true;
          n.moveProgress = 0;
          n.patrolStep++;
        } else {
          n.patrolStep++;
          n.waitTimer = 1000;
        }
      }
    }
  }
}

function update(dt) {
  if (player.moving) {
    player.moveProgress += dt * MOVE_SPEED;
    player.walkCycle += dt * 0.016;

    if (player.moveProgress >= 1) {
      player.moving = false;
      player.moveProgress = 0;
      player.px = player.x * TILE;
      player.py = player.y * TILE;
      updateHUD();
      saveGame(); // autoguardat local a cada pas

      if (indoor && player.y === ROOM_H - 1 && (player.x === 7 || player.x === 8)) {
        exitBuilding();
      } else if (!indoor && terrain[player.y][player.x] === "G" && Math.random() < 0.16) {
        heldDir = null;
        const m = WILD_POOL[Math.floor(Math.random() * WILD_POOL.length)];
        startWildBattle(m);
      } else if (heldDir && !window.isBattleOpen && !isMenuOpen && !isBitDexOpen && !isSheetOpen) {
        startStep(heldDir);
      }
    } else {
      const t = player.moveProgress;
      player.px = (player.fromX + (player.x - player.fromX) * t) * TILE;
      player.py = (player.fromY + (player.y - player.fromY) * t) * TILE;
    }
  } else if (heldDir && !window.isBattleOpen && !isDialogOpen && !isMenuOpen && !isBitDexOpen && !isSheetOpen) {
    startStep(heldDir);
  }

  if (!indoor) updateNPCs(dt);

  const targetCamX = player.px + TILE / 2;
  const targetCamY = player.py + TILE / 2;
  camera.x += (targetCamX - camera.x) * Math.min(1, dt * 0.012);
  camera.y += (targetCamY - camera.y) * Math.min(1, dt * 0.012);

  for (const p of particles) {
    p.x += p.vx * dt * 0.06;
    p.y += p.vy * dt * 0.06;
    if (p.y < 0) p.y = MAP_SIZE * TILE;
    if (p.x < 0) p.x = MAP_SIZE * TILE;
    if (p.x > MAP_SIZE * TILE) p.x = 0;
  }

  for (const r of rain) {
    r.y += r.speed * dt;
    r.x -= r.speed * dt * 0.18;
    if (r.y > canvas.height + 20) {
      r.y = -20;
      r.x = Math.random() * (canvas.width + 120);
    }
  }
}

// --- RENDERIZADO CYBERPUNK ---
function tileHash(x, y, salt = 0) {
  let h = (x * 374761393 + y * 668265263 + salt * 974634211) | 0;
  h = (h ^ (h >> 13)) | 0;
  h = Math.imul(h, 1274126177);
  return ((h ^ (h >> 16)) >>> 0) / 4294967295;
}
function drawGroundTile(x, y, type, t) {
  const px = x * TILE;
  const py = y * TILE;

  if (type === "." || type === "T" || type === "P") {
    ctx.fillStyle = patterns.asphalt;
    ctx.fillRect(px, py, TILE, TILE);
    // pegats, esquerdes i juntes de l'asfalt mullat
    const h1 = tileHash(x, y, 1), h2 = tileHash(x, y, 2);
    if (h1 > 0.72) {
      ctx.fillStyle = "rgba(2, 6, 16, 0.5)";
      ctx.beginPath();
      ctx.ellipse(px + 8 + h2 * 24, py + 10 + h1 * 20, 7 + h2 * 8, 4 + h1 * 4, h2, 0, Math.PI * 2);
      ctx.fill();
    }
    if (h2 > 0.8) {
      ctx.strokeStyle = "rgba(148, 163, 184, 0.16)";
      ctx.beginPath();
      ctx.moveTo(px + 4, py + 8 + h1 * 20);
      ctx.lineTo(px + 16, py + 18 + h2 * 8);
      ctx.lineTo(px + 26, py + 14 + h1 * 12);
      ctx.lineTo(px + 37, py + 24);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(56, 189, 248, 0.045)";
    ctx.strokeRect(px + 0.5, py + 0.5, TILE - 1, TILE - 1);
  } else if (type === ",") {
    ctx.fillStyle = patterns.plaza;
    ctx.fillRect(px, py, TILE, TILE);
    // taulell altern i traces de circuit a la plaça
    if ((x + y) % 2 === 0) {
      ctx.fillStyle = "rgba(125, 211, 252, 0.045)";
      ctx.fillRect(px, py, TILE, TILE);
    }
    ctx.strokeStyle = "rgba(56, 189, 248, 0.10)";
    ctx.strokeRect(px + 0.5, py + 0.5, TILE - 1, TILE - 1);
    if (tileHash(x, y, 3) > 0.78) {
      ctx.strokeStyle = "rgba(0, 240, 255, 0.20)";
      ctx.beginPath();
      ctx.moveTo(px + 6, py + TILE - 6);
      ctx.lineTo(px + 6, py + 18);
      ctx.lineTo(px + 24, py + 18);
      ctx.stroke();
      ctx.fillStyle = "rgba(0, 240, 255, 0.5)";
      ctx.beginPath();
      ctx.arc(px + 24, py + 18, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    const pulse = 0.25 + Math.sin(t * 0.004 - y * 0.4) * 0.16;
    if (x === 34 || x === 35) {
      ctx.fillStyle = `rgba(0, 240, 255, ${pulse})`;
      ctx.fillRect(px + (x === 34 ? TILE - 2 : 0), py, 2, TILE);
    }
    if (y === 33 || y === 34) {
      ctx.fillStyle = `rgba(236, 72, 153, ${pulse * 0.85})`;
      ctx.fillRect(px, py + (y === 33 ? TILE - 2 : 0), TILE, 2);
    }

    if (terrain[y]?.[x - 1] === ".") { ctx.fillStyle = "rgba(0, 240, 255, 0.5)"; ctx.fillRect(px, py, 2.5, TILE); }
    if (terrain[y]?.[x + 1] === ".") { ctx.fillStyle = "rgba(236, 72, 153, 0.5)"; ctx.fillRect(px + TILE - 2.5, py, 2.5, TILE); }
    if (terrain[y - 1]?.[x] === ".") { ctx.fillStyle = "rgba(0, 240, 255, 0.4)"; ctx.fillRect(px, py, TILE, 2.5); }
    if (terrain[y + 1]?.[x] === ".") { ctx.fillStyle = "rgba(236, 72, 153, 0.4)"; ctx.fillRect(px, py + TILE - 2.5, TILE, 2.5); }
  } else if (type === "G") {
    ctx.fillStyle = patterns.grass;
    ctx.fillRect(px, py, TILE, TILE);

    const sway = Math.sin(t * 0.003 + x * 0.8 + y * 0.6) * 2.4;
    ctx.fillStyle = "#10b981";
    ctx.beginPath();
    ctx.moveTo(px + 7, py + 24);
    ctx.lineTo(px + 10 + sway, py + 8);
    ctx.lineTo(px + 14, py + 24);
    ctx.moveTo(px + 25, py + 36);
    ctx.lineTo(px + 29 - sway, py + 18);
    ctx.lineTo(px + 33, py + 36);
    ctx.fill();

    ctx.fillStyle = "#2dd4bf";
    ctx.beginPath();
    ctx.moveTo(px + 18, py + 30);
    ctx.lineTo(px + 20 + sway, py + 13);
    ctx.lineTo(px + 23, py + 30);
    ctx.fill();
    ctx.fillStyle = "#059669";
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const bx = px + 5 + tileHash(x, y, 10 + i) * 30;
      const by = py + 16 + tileHash(x, y, 20 + i) * 20;
      ctx.moveTo(bx, by + 8);
      ctx.lineTo(bx + 2 + sway * 0.7, by - 6);
      ctx.lineTo(bx + 4, by + 8);
    }
    ctx.fill();
    if (tileHash(x, y, 30) > 0.55) {
      const sp = 0.4 + Math.sin(t * 0.004 + x * 2 + y) * 0.35;
      ctx.fillStyle = `rgba(163, 230, 53, ${sp})`;
      ctx.beginPath();
      ctx.arc(px + 8 + tileHash(x, y, 31) * 24, py + 8 + tileHash(x, y, 32) * 22, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (type === "~") {
    const grad = ctx.createLinearGradient(px, py, px + TILE, py + TILE);
    grad.addColorStop(0, "#082f49");
    grad.addColorStop(1, "#0c4a6e");
    ctx.fillStyle = grad;
    ctx.fillRect(px, py, TILE, TILE);

    const w = Math.sin(t * 0.004 + x + y) * 5;
    ctx.fillStyle = "rgba(0, 240, 255, 0.55)";
    ctx.beginPath();
    ctx.roundRect(px + 7 + w, py + 11, 16, 2.5, 2);
    ctx.fill();
    ctx.fillStyle = "rgba(236, 72, 153, 0.35)";
    ctx.beginPath();
    ctx.roundRect(px + 14 - w, py + 28, 14, 2.5, 2);
    ctx.fill();

    if (tileHash(x, y, 40) > 0.6) {
      const tw = 0.25 + Math.abs(Math.sin(t * 0.005 + x * 3 + y * 2)) * 0.55;
      ctx.fillStyle = `rgba(224, 242, 254, ${tw})`;
      ctx.fillRect(px + 6 + tileHash(x, y, 41) * 26, py + 8 + tileHash(x, y, 42) * 24, 3, 1.6);
    }
    if (terrain[y - 1]?.[x] !== "~") {
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(px, py, TILE, 6);
      ctx.fillStyle = "#00f0ff";
      ctx.fillRect(px, py + 6, TILE, 2);
    }
    if (terrain[y + 1]?.[x] !== "~") {
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(px, py + TILE - 4, TILE, 4);
    }
  } else if (type === "#") {
    const grad = ctx.createLinearGradient(px, py, px, py + TILE);
    grad.addColorStop(0, "#1e293b");
    grad.addColorStop(1, "#060914");
    ctx.fillStyle = grad;
    ctx.fillRect(px, py, TILE, TILE);
    ctx.fillStyle = "#00f0ff";
    ctx.fillRect(px + 4, py + TILE - 5, TILE - 8, 2);
    for (let i = 0; i < 3; i++) {
      if (tileHash(x, y, 50 + i) > 0.45) {
        ctx.fillStyle = tileHash(x, y, 60 + i) > 0.5 ? "rgba(0,240,255,0.65)" : "rgba(244,114,182,0.6)";
        ctx.fillRect(px + 6 + i * 11, py + 7 + tileHash(x, y, 70 + i) * 14, 5, 7);
      }
    }
  }
}

function drawHoloSymbol(b, cx, cy, t) {
  const bob = Math.sin(t * 0.004) * 4;
  const pulse = 0.65 + Math.sin(t * 0.006) * 0.25;
  const hy = cy + bob;

  ctx.save();
  ctx.globalAlpha = pulse;
  ctx.strokeStyle = b.neon;
  ctx.fillStyle = b.neon;
  ctx.lineWidth = 2;

  const beam = ctx.createLinearGradient(cx, cy + 16, cx, hy - 16);
  beam.addColorStop(0, `rgba(${b.glowRGB}, 0.45)`);
  beam.addColorStop(1, `rgba(${b.glowRGB}, 0)`);
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(cx - 10, cy + 16);
  ctx.lineTo(cx + 10, cy + 16);
  ctx.lineTo(cx + 28, hy - 18);
  ctx.lineTo(cx - 28, hy - 18);
  ctx.closePath();
  ctx.fill();

  if (b.holo === "crown") {
    ctx.beginPath();
    ctx.moveTo(cx - 16, hy + 4);
    ctx.lineTo(cx - 12, hy - 10);
    ctx.lineTo(cx - 4, hy - 2);
    ctx.lineTo(cx, hy - 14);
    ctx.lineTo(cx + 4, hy - 2);
    ctx.lineTo(cx + 12, hy - 10);
    ctx.lineTo(cx + 16, hy + 4);
    ctx.closePath();
    ctx.stroke();
  } else if (b.holo === "cross") {
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(cx - 4, hy - 14, 8, 24);
    ctx.fillRect(cx - 12, hy - 6, 24, 8);
    ctx.strokeStyle = "#ffffff";
    ctx.strokeRect(cx - 4, hy - 14, 8, 24);
  } else if (b.holo === "ring") {
    const r = 12 + Math.sin(t * 0.005) * 2;
    ctx.beginPath();
    ctx.ellipse(cx, hy - 2, r + 5, r * 0.55, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = b.secondary;
    ctx.beginPath();
    ctx.arc(cx, hy - 2, 5, 0, Math.PI * 2);
    ctx.stroke();
  } else if (b.holo === "helix") {
    for (let i = -1; i <= 1; i++) {
      const ox = Math.sin(t * 0.005 + i) * 10;
      ctx.fillStyle = i % 2 === 0 ? b.neon : b.secondary;
      ctx.beginPath();
      ctx.arc(cx + ox, hy - 2 + i * 6, 3.2, 0, Math.PI * 2);
      ctx.arc(cx - ox, hy - 2 + i * 6, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (b.holo === "diamond") {
    ctx.beginPath();
    ctx.moveTo(cx, hy - 13);
    ctx.lineTo(cx + 12, hy - 2);
    ctx.lineTo(cx, hy + 9);
    ctx.lineTo(cx - 12, hy - 2);
    ctx.closePath();
    ctx.stroke();
  } else if (b.holo === "sign") {
    ctx.fillStyle = "rgba(5, 8, 20, 0.75)";
    ctx.fillRect(cx - 22, hy - 10, 44, 14);
    ctx.strokeRect(cx - 22, hy - 10, 44, 14);
    ctx.fillStyle = b.secondary;
    ctx.fillRect(cx - 16, hy - 5, 32, 4);
  } else if (b.holo === "antenna") {
    ctx.strokeStyle = "#94a3b8";
    ctx.beginPath();
    ctx.moveTo(cx, cy + 14);
    ctx.lineTo(cx, cy - 8);
    ctx.stroke();
    ctx.fillStyle = b.neon;
    ctx.beginPath();
    ctx.arc(cx, cy - 9, 3 + Math.sin(t * 0.008) * 1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawBuilding(b, t) {
  const px = b.x * TILE;
  const py = b.y * TILE;
  const pw = b.w * TILE;
  const ph = b.h * TILE;
  const lift = b.height;
  const roofY = py - lift;
  const roofH = Math.floor(ph * 0.54);
  const wallY = roofY + roofH;
  const wallH = (py + ph) - wallY;

  ctx.fillStyle = "rgba(2, 4, 12, 0.65)";
  ctx.beginPath();
  ctx.moveTo(px + pw, py);
  ctx.lineTo(px + pw + 26, py + 22);
  ctx.lineTo(px + pw + 26, py + ph + 18);
  ctx.lineTo(px + 18, py + ph + 18);
  ctx.lineTo(px, py + ph);
  ctx.closePath();
  ctx.fill();

  // cara lateral dreta: volum 3D de l'edifici
  const depth = 20;
  const sideGrad = ctx.createLinearGradient(px + pw, wallY, px + pw + depth, wallY - depth);
  sideGrad.addColorStop(0, b.wall2);
  sideGrad.addColorStop(1, "#04060f");
  ctx.fillStyle = sideGrad;
  ctx.beginPath();
  ctx.moveTo(px + pw, wallY);
  ctx.lineTo(px + pw + depth, wallY - depth);
  ctx.lineTo(px + pw + depth, py + ph - depth);
  ctx.lineTo(px + pw, py + ph);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = b.neon;
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  ctx.moveTo(px + pw + depth, wallY - depth);
  ctx.lineTo(px + pw + depth, py + ph - depth);
  ctx.stroke();
  ctx.globalAlpha = 1;
  // finestres a la cara lateral
  for (let wy = wallY + 16; wy < py + ph - 22; wy += 24) {
    ctx.fillStyle = b.secondary;
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.moveTo(px + pw + 5, wy - 5);
    ctx.lineTo(px + pw + depth - 4, wy - depth + 3);
    ctx.lineTo(px + pw + depth - 4, wy - depth + 13);
    ctx.lineTo(px + pw + 5, wy + 5);
    ctx.closePath();
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const wallGrad = ctx.createLinearGradient(px, wallY, px + pw, wallY + wallH);
  wallGrad.addColorStop(0, b.wall1);
  wallGrad.addColorStop(1, b.wall2);
  ctx.fillStyle = wallGrad;
  ctx.beginPath();
  ctx.roundRect(px, wallY, pw, wallH, [0, 0, 5, 5]);
  ctx.fill();

  ctx.fillStyle = b.neon;
  ctx.fillRect(px + 2, wallY + 4, 2.5, wallH - 12);
  ctx.fillRect(px + pw - 4.5, wallY + 4, 2.5, wallH - 12);
  // cornisa i columnes amb relleu
  const corG = ctx.createLinearGradient(px, wallY, px, wallY + 9);
  corG.addColorStop(0, "#3b4d78"); corG.addColorStop(1, "#101a30");
  ctx.fillStyle = corG;
  ctx.fillRect(px - 3, wallY, pw + 6, 8);
  ctx.fillStyle = b.secondary;
  ctx.globalAlpha = 0.8;
  ctx.fillRect(px - 3, wallY + 8, pw + 6, 2);
  ctx.globalAlpha = 1;
  for (let cxp = px + 12; cxp < px + pw - 8; cxp += 44) {
    const colG = ctx.createLinearGradient(cxp, wallY, cxp + 9, wallY);
    colG.addColorStop(0, "rgba(255,255,255,0.20)");
    colG.addColorStop(0.5, "rgba(255,255,255,0.03)");
    colG.addColorStop(1, "rgba(0,0,0,0.45)");
    ctx.fillStyle = colG;
    ctx.fillRect(cxp, wallY + 10, 9, wallH - 18);
  }
  // rètol perpendicular tipus carrer de neó
  const bladeX = px + pw + depth - 6;
  const bladeY = wallY + 14;
  ctx.fillStyle = "rgba(5,8,20,0.92)";
  ctx.beginPath(); ctx.roundRect(bladeX, bladeY, 13, 54, 4); ctx.fill();
  ctx.strokeStyle = b.neon; ctx.stroke();
  ctx.shadowColor = b.neon; ctx.shadowBlur = 8;
  ctx.fillStyle = b.neon;
  for (let i = 0; i < 4; i++) ctx.fillRect(bladeX + 3.5, bladeY + 7 + i * 12, 6, 7);
  ctx.shadowBlur = 0;

  if (b.style === "commercial" || b.style === "gym") {
    ctx.fillStyle = "#050814";
    ctx.fillRect(px + pw + 2, wallY + 6, 10, wallH - 18);
    ctx.strokeStyle = b.secondary;
    ctx.strokeRect(px + pw + 2, wallY + 6, 10, wallH - 18);
    ctx.fillStyle = b.neon;
    for (let vy = wallY + 12; vy < py + ph - 18; vy += 9) {
      ctx.fillRect(px + pw + 5, vy, 4, 5);
    }
  }

  const cols = Math.max(2, b.w - 1);
  const gap = pw / (cols + 1);
  for (let row = 0; row < 2; row++) {
    const wy = wallY + 14 + row * 24;
    if (wy + 15 > py + ph - 10) continue;
    for (let i = 1; i <= cols; i++) {
      const wx = px + i * gap - 9;
      if (row === 1 && Math.abs(wx + 9 - (px + pw / 2)) < 26) continue;

      const isAlt = (i + row + b.x) % 3 === 0;
      const winColor = isAlt ? b.secondary : b.neon;

      ctx.fillStyle = "#040712";
      ctx.fillRect(wx - 1.5, wy - 1.5, 21, 16);
      ctx.fillStyle = winColor;
      const flicker = tileHash(b.x + i * 7, b.y + row * 13, 80) > 0.86
        ? 0.45 + Math.abs(Math.sin(t * 0.02 + i)) * 0.5 : 1;
      ctx.globalAlpha = (b.style === "house" ? 0.65 : 0.82) * flicker;
      ctx.fillRect(wx, wy, 18, 13);
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(wx + 2, wy + 2, 14, 3);
      ctx.globalAlpha = 1;
    }
  }

  if (b.style === "commercial") {
    // tendal de ratlles neon sobre l'aparador
    for (let ax = px + 6; ax < px + pw - 12; ax += 12) {
      ctx.fillStyle = ((ax / 12) | 0) % 2 ? b.secondary : "#0f172a";
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      ctx.moveTo(ax, py + ph - 38);
      ctx.lineTo(ax + 12, py + ph - 38);
      ctx.lineTo(ax + 10, py + ph - 30);
      ctx.lineTo(ax + 2, py + ph - 30);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = b.secondary;
    ctx.globalAlpha = 0.85;
    ctx.fillRect(px + 6, py + ph - 33, pw - 12, 5);
    ctx.globalAlpha = 1;
  }

  const doorW = 34;
  const doorH = 28;
  const doorX = px + pw / 2 - doorW / 2;
  const doorY = py + ph - doorH;

  const spill = ctx.createLinearGradient(doorX, py + ph, doorX, py + ph + 28);
  spill.addColorStop(0, `rgba(${b.glowRGB}, 0.5)`);
  spill.addColorStop(1, `rgba(${b.glowRGB}, 0)`);
  ctx.fillStyle = spill;
  ctx.beginPath();
  ctx.moveTo(doorX, py + ph);
  ctx.lineTo(doorX + doorW, py + ph);
  ctx.lineTo(doorX + doorW + 14, py + ph + 28);
  ctx.lineTo(doorX - 14, py + ph + 28);
  ctx.closePath();
  ctx.fill();

  const doorGrad = ctx.createLinearGradient(doorX, doorY, doorX, doorY + doorH);
  doorGrad.addColorStop(0, "#ffffff");
  doorGrad.addColorStop(0.25, b.neon);
  doorGrad.addColorStop(1, "#090d1a");
  ctx.fillStyle = doorGrad;
  ctx.beginPath();
  ctx.roundRect(doorX, doorY, doorW, doorH, [6, 6, 0, 0]);
  ctx.fill();
  ctx.strokeStyle = b.neon;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.lineWidth = 1;

  const roofGrad = ctx.createLinearGradient(px, roofY, px + pw, roofY + roofH);
  roofGrad.addColorStop(0, b.roof1);
  roofGrad.addColorStop(1, b.roof2);
  ctx.fillStyle = roofGrad;
  ctx.beginPath();
  ctx.roundRect(px - 4, roofY, pw + 8, roofH, 8);
  ctx.fill();

  ctx.strokeStyle = b.neon;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.lineWidth = 1;

  // cara superior del terrat en perspectiva
  const topGrad = ctx.createLinearGradient(px, roofY - depth, px + pw, roofY);
  topGrad.addColorStop(0, b.roof1);
  topGrad.addColorStop(1, b.roof2);
  ctx.fillStyle = topGrad;
  ctx.globalAlpha = 0.92;
  ctx.beginPath();
  ctx.moveTo(px - 4, roofY + 4);
  ctx.lineTo(px - 4 + depth, roofY + 4 - depth);
  ctx.lineTo(px + pw + 4 + depth, roofY + 4 - depth);
  ctx.lineTo(px + pw + 4, roofY + 4);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = b.neon;
  ctx.globalAlpha = 0.8;
  ctx.stroke();
  ctx.globalAlpha = 1;
  // unitats de clima i panells al terrat
  ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
  ctx.fillRect(px + 14, roofY - depth + 8, 26, 9);
  ctx.strokeStyle = "rgba(148, 163, 184, 0.6)";
  ctx.strokeRect(px + 14, roofY - depth + 8, 26, 9);
  ctx.fillStyle = "rgba(56, 189, 248, 0.35)";
  ctx.fillRect(px + pw - 52, roofY - depth + 7, 34, 8);

  if (b.style === "zoo") {
    const domeGrad = ctx.createRadialGradient(px + pw / 2 - 14, roofY + 12, 4, px + pw / 2, roofY + roofH / 2, pw * 0.42);
    domeGrad.addColorStop(0, "rgba(167, 243, 208, 0.7)");
    domeGrad.addColorStop(0.5, `rgba(${b.glowRGB}, 0.35)`);
    domeGrad.addColorStop(1, "rgba(6, 78, 59, 0.6)");
    ctx.fillStyle = domeGrad;
    ctx.beginPath();
    ctx.ellipse(px + pw / 2, roofY + roofH / 2 - 4, pw * 0.4, roofH * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#a7f3d0";
    ctx.stroke();
  } else if (b.style === "house") {
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(px + 10, roofY + 10, 18, 12);
    ctx.strokeStyle = "#475569";
    ctx.strokeRect(px + 10, roofY + 10, 18, 12);
    ctx.fillStyle = "rgba(56, 189, 248, 0.35)";
    ctx.fillRect(px + pw - 34, roofY + 10, 22, 12);
  } else {
    ctx.fillStyle = "rgba(4, 7, 18, 0.45)";
    ctx.beginPath();
    ctx.roundRect(px + 6, roofY + 8, pw - 12, roofH - 22, 5);
    ctx.fill();
    ctx.strokeStyle = b.secondary;
    ctx.globalAlpha = 0.45;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  const pulse = 0.84 + Math.sin(t * 0.005) * 0.16;
  const labelW = Math.min(pw - 8, 124);
  ctx.fillStyle = "#050814";
  ctx.beginPath();
  ctx.roundRect(px + pw / 2 - labelW / 2, roofY + roofH - 17, labelW, 16, 4);
  ctx.fill();
  ctx.strokeStyle = b.neon;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.lineWidth = 1;

  // antena amb balisa al terrat
  if (tileHash(b.x, b.y, 90) > 0.35) {
    const anx = px + pw - 16;
    ctx.strokeStyle = "#64748b";
    ctx.beginPath();
    ctx.moveTo(anx, roofY + 8);
    ctx.lineTo(anx, roofY - 14);
    ctx.stroke();
    ctx.fillStyle = Math.sin(t * 0.006 + b.x) > 0 ? "#ef4444" : "rgba(239,68,68,0.25)";
    ctx.beginPath();
    ctx.arc(anx, roofY - 16, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = pulse;
  ctx.shadowColor = b.neon;
  ctx.shadowBlur = 9;
  ctx.font = "bold 9.5px system-ui";
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(b.name, px + pw / 2, roofY + roofH - 6);
  ctx.shadowBlur = 0;
  ctx.globalAlpha = 1;

  drawHoloSymbol(b, px + pw / 2, roofY + 12, t);
}

function drawTree(tr, t) {
  const cx = tr.x * TILE + TILE / 2;
  const cy = tr.y * TILE + TILE / 2;
  const sp = tr.species;
  const sway = Math.sin(t * 0.0024 + tr.x) * 1.6;

  ctx.fillStyle = "rgba(2, 4, 12, 0.55)";
  ctx.beginPath();
  ctx.ellipse(cx + 8, cy + 16, 17, 7.5, 0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#1e1b2e";
  ctx.fillRect(cx - 4, cy - 2, 8, 17);
  ctx.fillStyle = sp.mid;
  ctx.globalAlpha = 0.7;
  ctx.fillRect(cx - 1, cy, 2, 13);
  ctx.globalAlpha = 1;

  const clusters = [
    { ox: -10, oy: -4, r: 12 },
    { ox: 10, oy: -3, r: 12 },
    { ox: 0, oy: -13, r: 15 }
  ];

  for (const cl of clusters) {
    const gx = cx + cl.ox + sway;
    const gy = cy + cl.oy;
    const g = ctx.createRadialGradient(gx - cl.r * 0.3, gy - cl.r * 0.3, 2, gx, gy, cl.r);
    g.addColorStop(0, sp.light);
    g.addColorStop(0.55, sp.mid);
    g.addColorStop(1, sp.dark);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(gx, gy, cl.r, 0, Math.PI * 2);
    ctx.fill();
  }

  const blink = 0.55 + Math.sin(t * 0.005 + tr.x + tr.y) * 0.45;
  ctx.fillStyle = sp.node;
  ctx.globalAlpha = blink;
  ctx.beginPath();
  ctx.arc(cx - 7 + sway, cy - 12, 2.2, 0, Math.PI * 2);
  ctx.arc(cx + 8 + sway, cy - 5, 2, 0, Math.PI * 2);
  ctx.arc(cx + 1 + sway, cy - 18, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawLamp(l) {
  const cx = l.x * TILE + TILE / 2;
  const cy = l.y * TILE + TILE / 2;

  ctx.fillStyle = "rgba(0,0,0,0.5)";
  ctx.beginPath();
  ctx.ellipse(cx + 7, cy + 14, 9, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#1e293b";
  ctx.fillRect(cx - 2.5, cy - 24, 5, 38);
  ctx.fillStyle = `rgb(${l.rgb})`;
  ctx.fillRect(cx - 1, cy - 18, 2, 20);
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(cx - 5, cy + 10, 10, 5);

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(cx, cy - 25, 4.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = `rgb(${l.rgb})`;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.lineWidth = 1;
}

function drawHumanoid(entity, isPlayer) {
  const cx = entity.px + TILE / 2;
  const cy = entity.py + TILE / 2;
  const swing = entity.moving ? Math.sin(entity.walkCycle * 2) * 4 : 0;
  const bob = entity.moving ? Math.abs(Math.sin(entity.walkCycle * 2)) * 2.5 : 0;

  ctx.fillStyle = "rgba(2, 4, 12, 0.65)";
  ctx.beginPath();
  ctx.ellipse(cx + 2, cy + 16, 12, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  // reflex sobre l'asfalt mullat
  const refl = ctx.createLinearGradient(cx, cy + 16, cx, cy + 34);
  refl.addColorStop(0, isPlayer ? "rgba(0,240,255,0.30)" : "rgba(148,197,255,0.20)");
  refl.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = refl;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 24, 8, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  if (isPlayer) {
    ctx.strokeStyle = "rgba(0, 240, 255, 0.9)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, cy + 17, 15, 6.5, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 1;
  }

  ctx.strokeStyle = "#04060e";
  ctx.lineWidth = 1.4;
  ctx.fillStyle = "#0f172a";
  ctx.fillRect(cx - 6, cy + 5 + swing * 0.5, 4.8, 10);
  ctx.fillRect(cx + 1.2, cy + 5 - swing * 0.5, 4.8, 10);

  ctx.fillStyle = "#1e293b";
  ctx.fillRect(cx - 6.8, cy + 13 + swing * 0.5, 6, 3.5);
  ctx.fillRect(cx + 0.8, cy + 13 - swing * 0.5, 6, 3.5);
  ctx.fillStyle = isPlayer ? "#00f0ff" : entity.visor;
  ctx.fillRect(cx - 6.8, cy + 15.5 + swing * 0.5, 6, 1.4);
  ctx.fillRect(cx + 0.8, cy + 15.5 - swing * 0.5, 6, 1.4);

  if (isPlayer && entity.dir !== "down") {
    ctx.fillStyle = "#0f172a";
    const bx = entity.dir === "left" ? cx + 4 : entity.dir === "right" ? cx - 10 : cx - 6.5;
    ctx.beginPath();
    ctx.roundRect(bx, cy - 7 - bob, 13, 13, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f472b6";
    ctx.fillRect(bx + 3, cy - 4 - bob, 7, 3);
  }

  const jacketColor = isPlayer ? "#155e75" : entity.jacket;
  const jacket = ctx.createLinearGradient(cx - 9, cy - 8 - bob, cx + 9, cy + 8 - bob);
  jacket.addColorStop(0, jacketColor);
  jacket.addColorStop(1, "#090d1a");
  ctx.fillStyle = jacket;
  ctx.beginPath();
  ctx.roundRect(cx - 9, cy - 7 - bob, 18, 14, 4.5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = isPlayer ? "#00f0ff" : entity.visor;
  ctx.fillRect(cx - 8, cy - 6 - bob, 16, 2);
  if (entity.dir === "down") {
    ctx.fillStyle = isPlayer ? "#f472b6" : "#e2e8f0";
    ctx.fillRect(cx - 2, cy - 4 - bob, 4, 10);
  }

  ctx.fillStyle = jacketColor;
  ctx.fillRect(cx - 12, cy - 5 - bob - swing * 0.6, 3.8, 9.5);
  ctx.fillRect(cx + 8.2, cy - 5 - bob + swing * 0.6, 3.8, 9.5);

  const skin = ctx.createRadialGradient(cx - 3, cy - 16 - bob, 1, cx, cy - 14 - bob, 9);
  skin.addColorStop(0, "#fde2cc");
  skin.addColorStop(1, "#d99b76");
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(cx, cy - 14 - bob, 8.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = isPlayer ? "#0f172a" : entity.hair;
  ctx.beginPath();
  ctx.arc(cx, cy - 16 - bob, 9, Math.PI * 0.92, Math.PI * 2.08);
  ctx.fill();
  ctx.fillRect(cx - 8.8, cy - 18 - bob, 17.6, 4.5);

  ctx.fillStyle = isPlayer ? "#00f0ff" : entity.visor;
  if (entity.dir === "down") ctx.fillRect(cx - 6, cy - 13.5 - bob, 12, 3);
  else if (entity.dir === "left") ctx.fillRect(cx - 8.2, cy - 13.5 - bob, 6, 3);
  else if (entity.dir === "right") ctx.fillRect(cx + 2.2, cy - 13.5 - bob, 6, 3);
  ctx.lineWidth = 1;
}

function drawBloomAndAtmosphere(t, minX, maxX, minY, maxY) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  for (const l of lamps) {
    const cx = l.x * TILE + TILE / 2;
    const cy = l.y * TILE + TILE / 2 - 18;
    if (cx < minX || cx > maxX || cy < minY || cy > maxY) continue;
    const r = 90 + Math.sin(t * 0.003 + l.x) * 6;
    const rad = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    rad.addColorStop(0, `rgba(${l.rgb}, 0.34)`);
    rad.addColorStop(0.5, `rgba(${l.rgb}, 0.1)`);
    rad.addColorStop(1, `rgba(${l.rgb}, 0)`);
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const b of BUILDINGS) {
    const cx = (b.x + b.w / 2) * TILE;
    const cy = (b.y + b.h / 2) * TILE - 10;
    if (cx < minX - 120 || cx > maxX + 120 || cy < minY - 120 || cy > maxY + 120) continue;
    const r = Math.max(b.w, b.h) * TILE * 0.72;
    const rad = ctx.createRadialGradient(cx, cy, 10, cx, cy, r);
    rad.addColorStop(0, `rgba(${b.glowRGB}, 0.22)`);
    rad.addColorStop(1, `rgba(${b.glowRGB}, 0)`);
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const tr of trees) {
    const cx = tr.x * TILE + TILE / 2;
    const cy = tr.y * TILE + TILE / 2 - 6;
    if (cx < minX || cx > maxX || cy < minY || cy > maxY) continue;
    const rad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 42);
    rad.addColorStop(0, `rgba(${tr.species.glow}, 0.24)`);
    rad.addColorStop(1, `rgba(${tr.species.glow}, 0)`);
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx.fill();
  }

  // bancs de boira que travessen la ciutat
  for (let i = 0; i < 5; i++) {
    const fx = minX + ((t * 0.012 * (1 + i * 0.23) + i * 431) % (maxX - minX + 420)) - 210;
    const fy = minY + ((i * 197) % Math.max(1, maxY - minY));
    const fog = ctx.createRadialGradient(fx, fy, 8, fx, fy, 190);
    fog.addColorStop(0, "rgba(148, 197, 255, 0.055)");
    fog.addColorStop(1, "rgba(148, 197, 255, 0)");
    ctx.fillStyle = fog;
    ctx.beginPath();
    ctx.ellipse(fx, fy, 210, 52, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // bancs de boira que travessen la ciutat
  for (let i = 0; i < 5; i++) {
    const fx = minX + ((t * 0.012 * (1 + i * 0.23) + i * 431) % (maxX - minX + 420)) - 210;
    const fy = minY + ((i * 197) % Math.max(1, maxY - minY));
    const fog = ctx.createRadialGradient(fx, fy, 8, fx, fy, 190);
    fog.addColorStop(0, "rgba(148, 197, 255, 0.055)");
    fog.addColorStop(1, "rgba(148, 197, 255, 0)");
    ctx.fillStyle = fog;
    ctx.beginPath();
    ctx.ellipse(fx, fy, 210, 52, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const p of particles) {
    if (p.x < minX || p.x > maxX || p.y < minY || p.y > maxY) continue;
    ctx.fillStyle = p.color;
    ctx.globalAlpha = 0.65;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawScreenOverlay(t = 0) {
  ctx.save();
  ctx.strokeStyle = "rgba(125, 211, 252, 0.14)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (const r of indoor ? [] : rain) {
    ctx.moveTo(r.x, r.y);
    ctx.lineTo(r.x - 2.5, r.y + r.len);
  }
  ctx.stroke();

  // esquitxos on la pluja toca el terra
  ctx.strokeStyle = "rgba(165, 243, 252, 0.30)";
  for (let i = 0; i < (indoor ? 0 : 26); i++) {
    const bucket = Math.floor(t / 420);
    const sx = tileHash(i, bucket, 5) * canvas.width;
    const sy = tileHash(i, bucket, 6) * canvas.height;
    const phase = (t % 420) / 420;
    ctx.globalAlpha = (1 - phase) * 0.7;
    ctx.beginPath();
    ctx.ellipse(sx, sy, 2 + phase * 7, 1 + phase * 2.6, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // gradació cyberpunk: cian a dalt, magenta a baix
  const grade = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grade.addColorStop(0, "rgba(0, 180, 255, 0.055)");
  grade.addColorStop(0.55, "rgba(0, 0, 0, 0)");
  grade.addColorStop(1, "rgba(255, 0, 170, 0.05)");
  ctx.fillStyle = grade;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const vig = ctx.createRadialGradient(
    canvas.width / 2, canvas.height / 2, Math.min(canvas.width, canvas.height) * 0.35,
    canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) * 0.78
  );
  vig.addColorStop(0, "rgba(0, 0, 0, 0)");
  vig.addColorStop(1, "rgba(3, 5, 14, 0.55)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.restore();
}


// --- DIBUIX D'INTERIORS 3.5D ---
function drawInterior(t) {
  const b = indoor.building;
  const W = ROOM_W * TILE, H = ROOM_H * TILE;

  // terra reflectant amb taulell i reflex de la paret del fons
  for (let y = 0; y < ROOM_H; y++) {
    for (let x = 0; x < ROOM_W; x++) {
      const px = x * TILE, py = y * TILE;
      const g = ctx.createLinearGradient(px, py, px, py + TILE);
      if ((x + y) % 2 === 0) { g.addColorStop(0, "#16213d"); g.addColorStop(1, "#0b1226"); }
      else { g.addColorStop(0, "#101a33"); g.addColorStop(1, "#080f20"); }
      ctx.fillStyle = g;
      ctx.fillRect(px, py, TILE, TILE);
      ctx.strokeStyle = "rgba(56,189,248,0.10)";
      ctx.strokeRect(px + 0.5, py + 0.5, TILE - 1, TILE - 1);
    }
  }
  const floorGlow = ctx.createLinearGradient(0, TILE * 2, 0, H);
  floorGlow.addColorStop(0, `rgba(${b.glowRGB}, 0.20)`);
  floorGlow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = floorGlow;
  ctx.fillRect(0, TILE * 2, W, H - TILE * 2);

  // paret del fons amb finestres a la ciutat i pantalla amb el nom
  const wallG = ctx.createLinearGradient(0, 0, 0, TILE * 2);
  wallG.addColorStop(0, b.wall1);
  wallG.addColorStop(1, b.wall2);
  ctx.fillStyle = wallG;
  ctx.fillRect(0, 0, W, TILE * 2);
  for (let i = 0; i < 5; i++) {
    const wx = 36 + i * (W - 72) / 4 - 34;
    const winG = ctx.createLinearGradient(wx, 10, wx, 74);
    winG.addColorStop(0, "#0b2a4a");
    winG.addColorStop(1, "#123a5e");
    ctx.fillStyle = winG;
    ctx.beginPath(); ctx.roundRect(wx, 10, 68, 62, 6); ctx.fill();
    ctx.strokeStyle = b.neon; ctx.globalAlpha = 0.7; ctx.stroke(); ctx.globalAlpha = 1;
    for (let k = 0; k < 6; k++) {
      ctx.fillStyle = tileHash(i, k, 7) > 0.5 ? "rgba(0,240,255,0.8)" : "rgba(244,114,182,0.75)";
      ctx.fillRect(wx + 6 + tileHash(i, k, 8) * 52, 16 + tileHash(i, k, 9) * 44, 4, 6);
    }
    ctx.fillStyle = "rgba(255,255,255,0.10)";
    ctx.beginPath();
    ctx.moveTo(wx + 8, 72); ctx.lineTo(wx + 30, 10); ctx.lineTo(wx + 44, 10); ctx.lineTo(wx + 22, 72);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = "rgba(5,8,20,0.88)";
  ctx.beginPath(); ctx.roundRect(W / 2 - 130, TILE * 2 - 30, 260, 24, 6); ctx.fill();
  ctx.strokeStyle = b.neon; ctx.stroke();
  ctx.shadowColor = b.neon; ctx.shadowBlur = 10;
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 14px system-ui";
  ctx.textAlign = "center";
  ctx.fillText(b.name, W / 2, TILE * 2 - 13);
  ctx.shadowBlur = 0;

  // parets laterals en perspectiva
  for (const side of [0, 1]) {
    const x0 = side ? W : 0;
    const g = ctx.createLinearGradient(x0, 0, x0 + (side ? -TILE : TILE), 0);
    g.addColorStop(0, "rgba(2,4,12,0.85)");
    g.addColorStop(1, "rgba(2,4,12,0)");
    ctx.fillStyle = g;
    ctx.fillRect(side ? W - TILE : 0, 0, TILE, H);
    ctx.fillStyle = b.neon;
    ctx.globalAlpha = 0.75;
    ctx.fillRect(side ? W - 4 : 0, TILE * 2, 4, H - TILE * 2);
    ctx.globalAlpha = 1;
  }

  // catifa central i alfombra de sortida
  ctx.fillStyle = `rgba(${b.glowRGB}, 0.13)`;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 70, H);
  ctx.lineTo(W / 2 - 34, TILE * 3.4);
  ctx.lineTo(W / 2 + 34, TILE * 3.4);
  ctx.lineTo(W / 2 + 70, H);
  ctx.closePath(); ctx.fill();
  const pulse = 0.55 + Math.sin(t * 0.006) * 0.3;
  ctx.fillStyle = `rgba(52, 211, 153, ${pulse})`;
  ctx.beginPath(); ctx.roundRect(7 * TILE + 4, (ROOM_H - 1) * TILE + 8, TILE * 2 - 8, TILE - 14, 8); ctx.fill();
  ctx.fillStyle = "#052e22";
  ctx.font = "bold 13px system-ui";
  ctx.fillText("SALIDA ↓", W / 2, (ROOM_H - 1) * TILE + 28);

  // mobles amb volum: cara superior, frontal i ombra
  for (const f of indoor.furniture) {
    const fx = f.x * TILE, fy = f.y * TILE, fw = f.w * TILE, fh = f.h * TILE;
    ctx.fillStyle = "rgba(2,4,12,0.6)";
    ctx.beginPath(); ctx.ellipse(fx + fw / 2 + 6, fy + fh + 4, fw / 2, 9, 0, 0, Math.PI * 2); ctx.fill();
    const lift = 16;
    const frontG = ctx.createLinearGradient(fx, fy, fx, fy + fh);
    frontG.addColorStop(0, "#24365e"); frontG.addColorStop(1, "#0d1528");
    ctx.fillStyle = frontG;
    ctx.beginPath(); ctx.roundRect(fx + 2, fy - lift + 10, fw - 4, fh + lift - 12, 5); ctx.fill();
    const topG = ctx.createLinearGradient(fx, fy - lift, fx + fw, fy);
    topG.addColorStop(0, "#38548f"); topG.addColorStop(1, "#1c2c50");
    ctx.fillStyle = topG;
    ctx.beginPath();
    ctx.moveTo(fx + 2, fy - lift + 12);
    ctx.lineTo(fx + 12, fy - lift);
    ctx.lineTo(fx + fw - 2, fy - lift);
    ctx.lineTo(fx + fw - 12, fy - lift + 12);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = b.neon; ctx.globalAlpha = 0.65;
    ctx.beginPath(); ctx.moveTo(fx + 2, fy - lift + 12); ctx.lineTo(fx + fw - 12, fy - lift + 12); ctx.stroke();
    ctx.globalAlpha = 1;

    if (f.kind === "shelf") {
      for (let r = 0; r < 3; r++) for (let i = 0; i < f.w * 3; i++) {
        ctx.fillStyle = ["#00f0ff", "#f472b6", "#facc15", "#34d399"][(i + r) % 4];
        ctx.globalAlpha = 0.85;
        ctx.fillRect(fx + 8 + i * 13, fy - 2 + r * 13, 8, 10);
      }
      ctx.globalAlpha = 1;
    } else if (f.kind === "machine") {
      ctx.fillStyle = "#04121f";
      ctx.fillRect(fx + 10, fy - 6, fw - 20, fh - 16);
      ctx.strokeStyle = b.secondary; ctx.strokeRect(fx + 10, fy - 6, fw - 20, fh - 16);
      ctx.strokeStyle = "#34d399";
      ctx.beginPath();
      for (let i = 0; i <= 10; i++) {
        const xx = fx + 14 + i * (fw - 28) / 10;
        const yy = fy + fh / 2 - 8 + Math.sin(t * 0.008 + i * 1.4) * 7;
        i === 0 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy);
      }
      ctx.stroke();
    } else if (f.kind === "tank") {
      const tg = ctx.createLinearGradient(fx, fy - lift, fx, fy + fh);
      tg.addColorStop(0, "rgba(34,211,238,0.45)");
      tg.addColorStop(1, "rgba(8,47,73,0.75)");
      ctx.fillStyle = tg;
      ctx.beginPath(); ctx.roundRect(fx + 5, fy - lift + 3, fw - 10, fh + lift - 8, 8); ctx.fill();
      ctx.strokeStyle = "#67e8f9"; ctx.stroke();
      const bob = Math.sin(t * 0.004 + fx) * 5;
      ctx.fillStyle = "rgba(224,242,254,0.9)";
      ctx.beginPath(); ctx.ellipse(fx + fw / 2, fy + fh / 2 + bob, 17, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(fx + fw / 2 + 15, fy + fh / 2 + bob);
      ctx.lineTo(fx + fw / 2 + 27, fy + fh / 2 - 8 + bob);
      ctx.lineTo(fx + fw / 2 + 27, fy + fh / 2 + 8 + bob);
      ctx.closePath(); ctx.fill();
    } else if (f.kind === "arena") {
      ctx.strokeStyle = b.neon; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(fx + fw / 2, fy + fh / 2, fw / 2 - 12, fh / 2 - 8, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = b.secondary; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(fx + fw / 2, fy + fh / 2, fw / 4, fh / 4, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 1;
    } else if (f.kind === "plant") {
      for (let i = 0; i < 5; i++) {
        const gx = fx + 14 + i * (fw - 28) / 4;
        const sway = Math.sin(t * 0.003 + i + fx) * 3;
        ctx.strokeStyle = "#10b981"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(gx, fy + fh - 6);
        ctx.quadraticCurveTo(gx + sway, fy + 8, gx + sway * 1.6, fy - 12);
        ctx.stroke(); ctx.lineWidth = 1;
        ctx.fillStyle = "#a3e635";
        ctx.beginPath(); ctx.arc(gx + sway * 1.6, fy - 13, 3.4, 0, Math.PI * 2); ctx.fill();
      }
    } else if (f.kind === "sofa" || f.kind === "bed") {
      ctx.fillStyle = b.secondary; ctx.globalAlpha = 0.8;
      ctx.beginPath(); ctx.roundRect(fx + 8, fy - 4, fw - 16, 13, 6); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath(); ctx.roundRect(fx + 12, fy + 12, 26, 11, 4); ctx.fill();
    } else if (f.kind === "tv") {
      ctx.fillStyle = "#020617";
      ctx.fillRect(fx + 8, fy - 14, fw - 16, fh + 4);
      ctx.strokeStyle = b.neon; ctx.strokeRect(fx + 8, fy - 14, fw - 16, fh + 4);
      ctx.fillStyle = `rgba(${b.glowRGB}, ${0.5 + Math.sin(t * 0.01) * 0.2})`;
      ctx.fillRect(fx + 13, fy - 9, fw - 26, fh - 6);
    }
  }

  // encarregat darrere el taulell
  drawHumanoid({ px: 8 * TILE, py: 3 * TILE, dir: "down", moving: false, walkCycle: 0,
    jacket: "#1e3a5f", hair: "#0f172a", visor: b.neon }, false);
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "bold 11px system-ui";
  ctx.fillText("!", 8 * TILE + TILE / 2, 3 * TILE - 22 + Math.sin(t * 0.006) * 3);

  drawHumanoid(player, true);

  // llum ambiental interior
  const amb = ctx.createRadialGradient(W / 2, H * 0.32, 40, W / 2, H * 0.32, W * 0.72);
  amb.addColorStop(0, `rgba(${b.glowRGB}, 0.13)`);
  amb.addColorStop(1, "rgba(0,0,0,0.28)");
  ctx.fillStyle = amb;
  ctx.fillRect(0, 0, W, H);
}

function render(t) {
  const dt = Math.min(50, t - lastTime);
  lastTime = t;

  update(dt);
  // cel nocturn amb lluna i skyline llunyà en parallax
  const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
  sky.addColorStop(0, "#070d24");
  sky.addColorStop(0.6, "#0a1230");
  sky.addColorStop(1, "#12082b");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (!indoor) {
    const moonX = canvas.width * 0.82 - (camera.x * 0.02 % 60);
    const moonG = ctx.createRadialGradient(moonX, 64, 6, moonX, 64, 90);
    moonG.addColorStop(0, "rgba(224,242,254,0.9)");
    moonG.addColorStop(0.25, "rgba(165,243,252,0.35)");
    moonG.addColorStop(1, "rgba(165,243,252,0)");
    ctx.fillStyle = moonG;
    ctx.beginPath(); ctx.arc(moonX, 64, 90, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e0f2fe";
    ctx.beginPath(); ctx.arc(moonX, 64, 21, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(148,197,255,0.5)";
    ctx.beginPath(); ctx.arc(moonX - 7, 58, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(moonX + 8, 72, 3.2, 0, Math.PI * 2); ctx.fill();
    // torres llunyanes
    const off = -(camera.x * 0.14 % 92);
    for (let i = -1; i < canvas.width / 92 + 2; i++) {
      const bx = off + i * 92;
      const bh = 90 + tileHash(i + Math.floor(camera.x * 0.14 / 92), 3, 11) * 150;
      ctx.fillStyle = "rgba(10,16,38,0.92)";
      ctx.fillRect(bx, canvas.height * 0.42 - bh, 64, bh);
      for (let wy = 0; wy < bh - 16; wy += 15) {
        for (let wx = 0; wx < 3; wx++) {
          if (tileHash(i * 7 + wx, wy, 12) > 0.55) {
            ctx.fillStyle = tileHash(i, wy + wx, 13) > 0.5 ? "rgba(0,240,255,0.55)" : "rgba(244,114,182,0.5)";
            ctx.fillRect(bx + 9 + wx * 19, canvas.height * 0.42 - bh + 10 + wy, 7, 9);
          }
        }
      }
      ctx.fillStyle = Math.sin(t * 0.005 + i * 2) > 0 ? "rgba(239,68,68,0.9)" : "rgba(239,68,68,0.25)";
      ctx.beginPath(); ctx.arc(bx + 32, canvas.height * 0.42 - bh - 5, 2.6, 0, Math.PI * 2); ctx.fill();
    }
  }

  const worldSize = MAP_SIZE * TILE;
  const viewScale = canvas.width < canvas.height ? 0.70 : 0.78;
  const viewW = canvas.width / viewScale;
  const viewH = canvas.height / viewScale;
  let camX = Math.floor(viewW / 2 - camera.x);
  let camY = Math.floor(viewH / 2 - camera.y);

  if (worldSize > viewW) camX = Math.min(0, Math.max(viewW - worldSize, camX));
  if (worldSize > viewH) camY = Math.min(0, Math.max(viewH - worldSize, camY));

  const minX = -camX - 160;
  const maxX = -camX + viewW + 160;
  const minY = -camY - 160;
  const maxY = -camY + viewH + 160;

  ctx.save();
  ctx.scale(viewScale, viewScale);
  ctx.translate(camX, camY);

  if (indoor) {
    drawInterior(t);
    ctx.restore();
    drawScreenOverlay(t);
    requestAnimationFrame(render);
    return;
  }

  const startX = Math.max(0, Math.floor(-camX / TILE));
  const endX = Math.min(MAP_SIZE - 1, Math.ceil((viewW - camX) / TILE));
  const startY = Math.max(0, Math.floor(-camY / TILE));
  const endY = Math.min(MAP_SIZE - 1, Math.ceil((viewH - camY) / TILE));

  for (let y = startY; y <= endY; y++) {
    for (let x = startX; x <= endX; x++) drawGroundTile(x, y, terrain[y][x], t);
  }

  for (const pd of puddles) {
    if (pd.x < minX || pd.x > maxX || pd.y < minY || pd.y > maxY) continue;
    const g = ctx.createRadialGradient(pd.x, pd.y, 1, pd.x, pd.y, pd.rx);
    g.addColorStop(0, `rgba(${pd.color}, 0.24)`);
    g.addColorStop(1, "rgba(6, 12, 28, 0.45)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(pd.x, pd.y, pd.rx, pd.ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(pd.x, pd.y, pd.rx, pd.ry, 0, 0, Math.PI * 2);
    ctx.clip();
    for (let i = -2; i <= 2; i++) {
      const wob = Math.sin(t * 0.006 + pd.x * 0.05 + i * 1.7) * 2.2;
      ctx.fillStyle = `rgba(${pd.color}, ${0.30 - Math.abs(i) * 0.06})`;
      ctx.fillRect(pd.x + i * 7 + wob - 1.2, pd.y - pd.ry, 2.4, pd.ry * 2);
    }
    ctx.restore();
  }

  for (const f of flowers) {
    if (f.x < minX || f.x > maxX || f.y < minY || f.y > maxY) continue;
    const glow = 0.65 + Math.sin(t * 0.004 + f.phase) * 0.35;
    ctx.fillStyle = f.color;
    ctx.globalAlpha = glow;
    ctx.beginPath();
    ctx.arc(f.x, f.y, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  const renderables = [];
  for (const b of BUILDINGS) {
    const bx = b.x * TILE, by = b.y * TILE;
    if (bx + b.w * TILE < minX - 60 || bx > maxX + 60 || by + b.h * TILE < minY - 60 || by > maxY + 60) continue;
    renderables.push({ sortY: (b.y + b.h) * TILE, draw: () => drawBuilding(b, t) });
  }
  for (const tr of trees) {
    const tx = tr.x * TILE, ty = tr.y * TILE;
    if (tx < minX || tx > maxX || ty < minY || ty > maxY) continue;
    renderables.push({ sortY: (tr.y + 0.9) * TILE, draw: () => drawTree(tr, t) });
  }
  for (const l of lamps) {
    const lx = l.x * TILE, ly = l.y * TILE;
    if (lx < minX || lx > maxX || ly < minY || ly > maxY) continue;
    renderables.push({ sortY: (l.y + 0.85) * TILE, draw: () => drawLamp(l) });
  }
  for (const n of npcs) {
    if (n.px < minX || n.px > maxX || n.py < minY || n.py > maxY) continue;
    renderables.push({ sortY: n.py + TILE * 0.92, draw: () => drawHumanoid(n, false) });
  }
  renderables.push({ sortY: player.py + TILE * 0.92, draw: () => drawHumanoid(player, true) });

  renderables.sort((a, b) => a.sortY - b.sortY);
  for (const item of renderables) item.draw();

  drawBloomAndAtmosphere(t, minX, maxX, minY, maxY);
  ctx.restore();

  drawScreenOverlay(t);
  requestAnimationFrame(render);
}

// --- CONTROLES ---
function setDir(dir, btn) {
  if (window.isBattleOpen) return;
  if (isMenuOpen || isBitDexOpen || isSheetOpen || isTeamOpen) { navigateMenu(dir); return; }
  heldDir = dir;
  document.querySelectorAll(".btn-dir.active").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
}

function clearDir() {
  heldDir = null;
  document.querySelectorAll(".btn-dir.active").forEach(b => b.classList.remove("active"));
}

document.querySelectorAll(".btn-dir").forEach(btn => {
  const dir = btn.dataset.dir;
  btn.addEventListener("pointerdown", e => { e.preventDefault(); setDir(dir, btn); });
  btn.addEventListener("pointerup", clearDir);
  btn.addEventListener("pointerleave", clearDir);
  btn.addEventListener("pointercancel", clearDir);
});

btnStart.addEventListener("pointerdown", e => { e.preventDefault(); toggleStartMenu(); });
btnBitdexBack.addEventListener("pointerdown", e => { e.preventDefault(); closeBitDex(); });
btnTeamBack.addEventListener("pointerdown", e => { e.preventDefault(); closeTeam(); });
btnSheetBack.addEventListener("pointerdown", e => { e.preventDefault(); closeBMonSheet(); });

document.getElementById("btn-a").addEventListener("pointerdown", e => { e.preventDefault(); interact(); });
document.getElementById("btn-b").addEventListener("pointerdown", e => {
  e.preventDefault();
  if (window.isBattleOpen) return;
  if (isSheetOpen) closeBMonSheet();
  else if (isTeamOpen) closeTeam();
  else if (isBitDexOpen) closeBitDex();
  else if (isMenuOpen) closeStartMenu();
  else if (isDialogOpen) closeDialog();
});

menuItems.forEach((item, idx) => {
  item.addEventListener("pointerdown", e => {
    e.preventDefault();
    menuIndex = idx;
    updateMenuSelection();
    if (["team", "dex", "save", "close"].includes(item.dataset.action)) executeMenuAction();
  });
});

const keyToDir = {
  ArrowUp: "up", w: "up", W: "up",
  ArrowDown: "down", s: "down", S: "down",
  ArrowLeft: "left", a: "left", A: "left",
  ArrowRight: "right", d: "right", D: "right"
};

window.addEventListener("keydown", e => {
  if (window.isBattleOpen) return;
  if (e.key === "m" || e.key === "M" || e.key === "Tab") { e.preventDefault(); toggleStartMenu(); return; }
  if (keyToDir[e.key]) {
    if (isMenuOpen || isBitDexOpen || isSheetOpen) navigateMenu(keyToDir[e.key]);
    else heldDir = keyToDir[e.key];
  }
  if ([" ", "Enter"].includes(e.key)) interact();
  if (e.key === "Escape") {
    if (isSheetOpen) closeBMonSheet();
    else if (isTeamOpen) closeTeam();
  else if (isBitDexOpen) closeBitDex();
    else if (isMenuOpen) closeStartMenu();
    else if (isDialogOpen) closeDialog();
  }
});

window.addEventListener("keyup", e => {
  if (keyToDir[e.key] && heldDir === keyToDir[e.key]) heldDir = null;
});

window.addEventListener("resize", resizeCanvas);

initPatterns();
initWorld();
loadGame();
updateHUD();
updateObjective();
resizeCanvas();
requestAnimationFrame(render);

/* --- Música chiptune cyber (v19): tema de ciutat i tema de batalla --- */
(() => {
  const btn = document.getElementById("btn-music");
  let ctx = null, master = null, echoSend = null, timer = null;
  let mode = "town", step = 0, nextTime = 0;
  let enabled = true;
  try { enabled = localStorage.getItem("btm-music-v2") !== "off"; } catch (e) {}

  const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
  // Acords per compàs (notes MIDI): ciutat Am–F–C–G, batalla Am–Am–F–E
  const TOWN = [
    { bass: 38, arp: [50, 57, 60, 64] },  // Dm9
    { bass: 46, arp: [53, 57, 62, 65] },  // Bbmaj7
    { bass: 41, arp: [53, 57, 60, 64] },  // Fmaj7
    { bass: 45, arp: [52, 55, 61, 64] },  // A7
    { bass: 43, arp: [50, 55, 58, 62] },  // Gm9
    { bass: 38, arp: [50, 57, 60, 65] },  // Dm9
    { bass: 39, arp: [51, 55, 58, 62] },  // Ebmaj7
    { bass: 45, arp: [52, 55, 61, 67] },  // A7
    { bass: 38, arp: [50, 57, 60, 64] },  // Dm9 (secció B)
    { bass: 46, arp: [53, 57, 62, 65] },  // Bbmaj7
    { bass: 43, arp: [50, 55, 58, 65] },  // Gm9
    { bass: 45, arp: [52, 55, 61, 64] },  // A7
    { bass: 41, arp: [53, 57, 60, 64] },  // Fmaj7
    { bass: 39, arp: [51, 55, 58, 62] },  // Ebmaj7
    { bass: 45, arp: [52, 55, 61, 67] },  // A7
    { bass: 38, arp: [50, 57, 62, 65] },  // Dm9
  ];
  const BATTLE = [
    { bass: 40, arp: [52, 55, 59, 64] },  // Em
    { bass: 40, arp: [52, 55, 59, 67] },  // Em
    { bass: 36, arp: [48, 52, 55, 59] },  // C
    { bass: 38, arp: [50, 54, 57, 62] },  // D
    { bass: 40, arp: [52, 55, 59, 64] },  // Em
    { bass: 43, arp: [50, 55, 59, 62] },  // G
    { bass: 45, arp: [52, 57, 60, 64] },  // Am
    { bass: 47, arp: [51, 54, 57, 63] },  // B7
    { bass: 40, arp: [52, 55, 59, 64] },  // Em (secció B)
    { bass: 36, arp: [48, 52, 55, 59] },  // C
    { bass: 43, arp: [50, 55, 59, 62] },  // G
    { bass: 38, arp: [50, 54, 57, 62] },  // D
    { bass: 40, arp: [52, 55, 59, 67] },  // Em
    { bass: 45, arp: [52, 57, 60, 64] },  // Am
    { bass: 47, arp: [51, 54, 57, 63] },  // B7
    { bass: 40, arp: [52, 55, 59, 64] },  // Em
  ];

  function ensureCtx() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = 0.24;
      const comp = ctx.createDynamicsCompressor();
      master.connect(comp).connect(ctx.destination);
      const delay = ctx.createDelay(1.0);
      delay.delayTime.value = 0.31;
      const fb = ctx.createGain(); fb.gain.value = 0.38;
      const damp = ctx.createBiquadFilter(); damp.type = "lowpass"; damp.frequency.value = 2400;
      const wet = ctx.createGain(); wet.gain.value = 0.5;
      delay.connect(damp).connect(fb).connect(delay);
      delay.connect(wet).connect(master);
      echoSend = ctx.createGain(); echoSend.gain.value = 1;
      echoSend.connect(delay);
      window.__btmAudioCtx = ctx;
    }
    if (ctx.state === "suspended") ctx.resume();
  }

  function tone(freq, t, dur, type, vol, echo = 0) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(master);
    if (echo > 0 && echoSend) { const eg = ctx.createGain(); eg.gain.value = echo; g.connect(eg).connect(echoSend); }
    o.start(t); o.stop(t + dur + 0.02);
  }


  function pad(freq, t, dur, vol, cutoff = 850) {
    const f = ctx.createBiquadFilter();
    f.type = "lowpass"; f.Q.value = 0.8;
    f.frequency.setValueAtTime(cutoff * 0.6, t);
    f.frequency.linearRampToValueAtTime(cutoff * 1.5, t + dur * 0.55);
    f.frequency.linearRampToValueAtTime(cutoff * 0.7, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    f.connect(g).connect(master);
    [-6, 5].forEach((cents) => {
      const o = ctx.createOscillator();
      o.type = "sawtooth"; o.frequency.value = freq; o.detune.value = cents;
      o.connect(f); o.start(t); o.stop(t + dur + 0.05);
    });
  }

  function hat(t, vol) {
    const len = Math.floor(ctx.sampleRate * 0.03);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 7000;
    const g = ctx.createGain(); g.gain.value = vol;
    src.connect(f).connect(g).connect(master);
    src.start(t);
  }


  function kickDrum(t, vol) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.11);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    o.connect(g).connect(master);
    o.start(t); o.stop(t + 0.18);
  }
  function snare(t, vol) {
    const len = Math.floor(ctx.sampleRate * 0.12);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.6);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1900; f.Q.value = 0.8;
    const g = ctx.createGain(); g.gain.value = vol;
    src.connect(f).connect(g).connect(master);
    src.start(t);
  }

  // Melodies de 16 compassos: secció A (pregunta-resposta) i secció B (més aguda)
  const MELODY_TOWN = [
    [0,0,74,6],[0,8,77,4],[0,12,76,4],
    [1,0,74,8],[1,10,70,6],
    [2,0,72,6],[2,8,77,4],[2,12,81,4],
    [3,0,79,6],[3,8,76,8],
    [4,0,74,6],[4,8,79,4],[4,12,77,4],
    [5,0,74,10],[5,12,72,4],
    [6,0,75,6],[6,8,79,4],[6,12,82,4],
    [7,0,81,6],[7,8,76,8],
    [8,0,81,6],[8,8,79,4],[8,12,77,4],
    [9,0,74,6],[9,8,77,8],
    [10,0,79,6],[10,8,82,4],[10,12,79,4],
    [11,0,76,6],[11,8,73,8],
    [12,0,77,6],[12,8,81,4],[12,12,84,4],
    [13,0,82,8],[13,10,79,6],
    [14,0,81,6],[14,8,76,4],[14,12,73,4],
    [15,0,74,14],
  ];
  const MELODY_BATTLE = [
    [0,0,76,3],[0,4,79,3],[0,8,83,3],[0,12,79,4],
    [1,0,76,3],[1,6,74,3],[1,10,71,6],
    [2,0,72,3],[2,4,76,3],[2,8,79,3],[2,12,76,4],
    [3,0,74,3],[3,6,78,4],[3,12,81,4],
    [4,0,83,3],[4,4,79,3],[4,8,76,3],[4,12,79,4],
    [5,0,74,3],[5,6,79,4],[5,12,83,4],
    [6,0,81,3],[6,4,76,3],[6,8,72,3],[6,12,76,4],
    [7,0,75,3],[7,6,78,4],[7,12,83,4],
    [8,0,88,3],[8,4,83,3],[8,8,79,3],[8,12,83,4],
    [9,0,84,3],[9,6,79,4],[9,12,76,4],
    [10,0,83,3],[10,4,79,3],[10,8,74,3],[10,12,79,4],
    [11,0,81,3],[11,6,78,4],[11,12,74,4],
    [12,0,76,3],[12,4,83,3],[12,8,88,3],[12,12,83,4],
    [13,0,81,3],[13,6,84,4],[13,12,81,4],
    [14,0,78,3],[14,4,83,3],[14,8,87,3],[14,12,83,4],
    [15,0,88,6],[15,8,83,8],
  ];

  function scheduleStep(s, t) {
    const battle = mode === "battle";
    const chords = battle ? BATTLE : TOWN;
    const bar = Math.floor(s / 16) % 16;
    const st = s % 16;
    const chord = chords[bar];
    const spb = 60 / (battle ? 128 : 96) / 4;
    const barDur = spb * 16;

    // Coixí synthwave
    if (st === 0) chord.arp.forEach((n) => pad(midi(n), t, barDur * 1.05, battle ? 0.040 : 0.050, 650 + (bar % 4) * 260 + (bar >= 8 ? 350 : 0)));

    // Melodia composta amb eco, no un arpegi repetit
    const phrase = battle ? MELODY_BATTLE : MELODY_TOWN;
    for (const [b, ps, note, len] of phrase) {
      if (b === bar && ps === st) {
        tone(midi(note), t, spb * len, "triangle", battle ? 0.16 : 0.15, 0.55);
        tone(midi(note + 12), t, spb * len * 0.7, "sine", 0.045, 0.4);
      }
    }

    // Contramelodia: arpegi lluminós només a la secció B
    if (bar >= 8 && st % 2 === 0) {
      const seq = [0, 1, 2, 3, 2, 1];
      const n = chord.arp[seq[(st / 2) % seq.length]] + 12;
      tone(midi(n), t, spb * 1.8, "sine", battle ? 0.055 : 0.05, 0.65);
    }

    // Baix electrònic sincopat: fonamental, quinta i octava
    const bassPattern = battle
      ? [[0,0],[3,0],[6,12],[8,0],[11,7],[14,12]]
      : [[0,0],[6,0],[8,7],[11,0],[14,12]];
    for (const [ps, off] of bassPattern) {
      if (ps === st) {
        tone(midi(chord.bass + off), t, spb * 2.4, "sawtooth", battle ? 0.11 : 0.075);
        tone(midi(chord.bass + off - 12), t, spb * 2.4, "sine", 0.22);
      }
    }

    // Bateria: bombo, caixa i xarleston amb variació per compàs
    if (st === 0 || st === 8 || (battle && st === 10)) kickDrum(t, battle ? 0.55 : 0.42);
    if (st === 4 || st === 12) snare(t, battle ? 0.20 : 0.13);
    if (st % 2 === 0) hat(t, st % 4 === 2 ? 0.075 : 0.04);
    if (bar % 2 === 1 && st === 15) hat(t, 0.09);
    if (bar % 4 === 3 && (st === 12 || st === 14 || st === 15)) snare(t, 0.10 + (st - 12) * 0.04);
    if (bar === 15 && st === 14) kickDrum(t, 0.5);
  }

  function tick() {
    if (nextTime < ctx.currentTime - 0.1) nextTime = ctx.currentTime + 0.05;
    const spb = 60 / (mode === "battle" ? 128 : 96) / 4;
    while (nextTime < ctx.currentTime + 0.14) {
      scheduleStep(step, nextTime);
      step = (step + 1) % 256;
      nextTime += spb;
    }
  }

  function start() {
    if (!enabled || timer) return;
    ensureCtx();
    const begin = () => {
      if (!enabled || timer) return;
      step = 0;
      nextTime = ctx.currentTime + 0.08;
      timer = setInterval(tick, 40);
    };
    if (ctx.state === "running") begin();
    else ctx.resume().then(begin).catch(() => {});
  }
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }
  function paintBtn() {
    if (btn) btn.textContent = enabled ? "♪ ON" : "♪ OFF";
  }

  window.setMusicMode = (m) => {
    if (m === mode) return;
    mode = m;
    step = 0;
    if (ctx && timer) nextTime = Math.max(nextTime, ctx.currentTime + 0.05);
  };

  if (btn) btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (enabled && !timer) { start(); paintBtn(); return; }
    enabled = !enabled;
    try { localStorage.setItem("btm-music-v2", enabled ? "on" : "off"); } catch (e) {}
    paintBtn();
    if (enabled) start(); else stop();
  });
  paintBtn();

  // Els navegadors exigeixen un gest: la música arrenca amb el primer toc o tecla
  const kick = (e) => {
    if (e.target === btn) return;
    if (ctx && ctx.state === "suspended") ctx.resume();
    start();
  };
  window.addEventListener("pointerdown", kick);
  window.addEventListener("keydown", kick);
})();
