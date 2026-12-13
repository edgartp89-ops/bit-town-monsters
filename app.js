const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const zoneNameEl = document.getElementById("zone-name");
const coordsEl = document.getElementById("coords");
const dialogBox = document.getElementById("dialog-box");
const dialogText = document.getElementById("dialog-text");

const startMenuEl = document.getElementById("start-menu");
const menuItems = Array.from(document.querySelectorAll(".menu-item"));
const menuDetailEl = document.getElementById("menu-detail");
const menuCreditsEl = document.getElementById("menu-credits");
const btnStart = document.getElementById("btn-start");

const bitdexOverlayEl = document.getElementById("bitdex-overlay");
const bitdexListEl = document.getElementById("bitdex-list");
const bitdexCountEl = document.getElementById("bitdex-count");
const btnBitdexBack = document.getElementById("btn-bitdex-back");

const TILE = 44;
const MAP_SIZE = 70;
const MOVE_SPEED = 0.0085;
const SAVE_KEY = "bit_town_monsters_save_v2";

// --- CATÁLOGO BIT-DEX: 30 BIT-MONSTERS (9 LÍNEAS EVOLUTIVAS CONSECUTIVAS) ---
const BIT_DEX = [
  // Línea 1: Voltix (3 fases)
  { num: 1, name: "Voltix", type: "Eléctrico / Cyber", family: "Línea Voltix", stage: "Fase 1/3", color: "#38bdf8", wild: true, desc: "Pequeño BMon cargado de estática urbana. Se alimenta de microcorrientes en las farolas de Bit Town." },
  { num: 2, name: "Voltrix", type: "Eléctrico / Cyber", family: "Línea Voltix", stage: "Fase 2/3", color: "#38bdf8", wild: false, desc: "Al evolucionar desarrolla bobinas dorsales que le permiten desplazarse a la velocidad de un pulso de fibra óptica." },
  { num: 3, name: "Voltitan", type: "Eléctrico / Cyber", family: "Línea Voltix", stage: "Fase 3/3", color: "#00f0ff", wild: false, desc: "Coloso energético capaz de abastecer un distrito entero durante un apagón si confía plenamente en su entrenador." },

  // Línea 2: Neoflora (3 fases)
  { num: 4, name: "Neoflora", type: "Bio / Luz", family: "Línea Neoflora", stage: "Fase 1/3", color: "#34d399", wild: true, desc: "Brote bioluminiscente nacido en la Reserva Salvaje. Sus pétalos brillan con más fuerza cuando siente afecto." },
  { num: 5, name: "Floravolt", type: "Bio / Luz", family: "Línea Neoflora", stage: "Fase 2/3", color: "#34d399", wild: false, desc: "Convierte la luz de los neones nocturnos en fotosíntesis pura, liberando esporas curativas a su alrededor." },
  { num: 6, name: "Solaraiz", type: "Bio / Luz", family: "Línea Neoflora", stage: "Fase 3/3", color: "#4ade80", wild: false, desc: "Guardián botánico de aura radiante. Sus raíces conectan con la red ecológica de la ciudad para purificar el aire." },

  // Línea 3: Ferrobit (4 fases)
  { num: 7, name: "Ferrobit", type: "Acero / Núcleo", family: "Línea Ferrobit", stage: "Fase 1/4", color: "#94a3b8", wild: true, desc: "BMon compacto recubierto de aleación reciclada. Suele esconderse cerca de torres residenciales y talleres." },
  { num: 8, name: "Ferronox", type: "Acero / Núcleo", family: "Línea Ferrobit", stage: "Fase 2/4", color: "#94a3b8", wild: false, desc: "Su coraza se refuerza con placas magnéticas que repelen ataques físicos con chispas metálicas." },
  { num: 9, name: "Titanbit", type: "Acero / Núcleo", family: "Línea Ferrobit", stage: "Fase 3/4", color: "#cbd5e1", wild: false, desc: "Acorazado pesado de paso firme. Muy valorado en combates de gimnasio por su resistencia casi inquebrantable." },
  { num: 10, name: "Aegisbit", type: "Acero / Núcleo", family: "Línea Ferrobit", stage: "Fase 4/4", color: "#e2e8f0", wild: false, desc: "Forma definitiva de defensa absoluta. Genera escudos holográficos capaces de proteger a todo un equipo." },

  // Línea 4: Pyrocore (3 fases)
  { num: 11, name: "Pyrocore", type: "Plasma / Fuego", family: "Línea Pyrocore", stage: "Fase 1/3", color: "#fb923c", wild: true, desc: "Núcleo térmico inquieto que chisporrotea al correr. Su temperatura sube cuando está emocionado por combatir." },
  { num: 12, name: "Ignipulso", type: "Plasma / Fuego", family: "Línea Pyrocore", stage: "Fase 2/3", color: "#f97316", wild: false, desc: "Propulsa llamaradas de plasma azulado desde sus brazos, dejando estelas incandescentes en el asfalto." },
  { num: 13, name: "Supernova", type: "Plasma / Fuego", family: "Línea Pyrocore", stage: "Fase 3/3", color: "#ef4444", wild: false, desc: "Encarnación de un reactor estelar en miniatura. Solo los entrenadores con alto vínculo controlan su potencia." },

  // Línea 5: Aqualink (3 fases)
  { num: 14, name: "Aqualink", type: "Hidro / Datos", family: "Línea Aqualink", stage: "Fase 1/3", color: "#22d3ee", wild: true, desc: "Criatura anfibia que nada por los canales energéticos. Transmite mensajes codificados mediante ondas en el agua." },
  { num: 15, name: "Hidronet", type: "Hidro / Datos", family: "Línea Aqualink", stage: "Fase 2/3", color: "#06b6d4", wild: false, desc: "Su cuerpo semilíquido refracta la luz de la ciudad para camuflarse y lanzar chorros de alta presión." },
  { num: 16, name: "Leviadat", type: "Hidro / Datos", family: "Línea Aqualink", stage: "Fase 3/3", color: "#0ea5e9", wild: false, desc: "Majestuoso leviatán digital que domina las corrientes profundas y procesa datos climáticos en tiempo real." },

  // Línea 6: Umbrabyte (3 fases)
  { num: 17, name: "Umbrabyte", type: "Sombra / Cyber", family: "Línea Umbrabyte", stage: "Fase 1/3", color: "#c084fc", wild: true, desc: "Travieso BMon nocturno que se desliza entre las sombras de los callejones y hace parpadear los carteles neón." },
  { num: 18, name: "Noctucode", type: "Sombra / Cyber", family: "Línea Umbrabyte", stage: "Fase 2/3", color: "#a855f7", wild: false, desc: "Teje ilusiones con código corrupto para desorientar a sus rivales antes de atacar desde la penumbra." },
  { num: 19, name: "Espectrobit", type: "Sombra / Cyber", family: "Línea Umbrabyte", stage: "Fase 3/3", color: "#d946ef", wild: false, desc: "Entidad fantasmal de alta frecuencia. Puede atravesar muros de datos y aparecer detrás de su objetivo." },

  // Línea 7: Aeropixel (3 fases)
  { num: 20, name: "Aeropixel", type: "Viento / Luz", family: "Línea Aeropixel", stage: "Fase 1/3", color: "#7dd3fc", wild: true, desc: "Ave cibernética ligera que planea entre los tejados de Bit Town siguiendo las corrientes térmicas." },
  { num: 21, name: "Ciclodron", type: "Viento / Luz", family: "Línea Aeropixel", stage: "Fase 2/3", color: "#38bdf8", wild: false, desc: "Sus alas generan turbinas silenciosas que le permiten ejecutar giros imposibles en pleno vuelo." },
  { num: 22, name: "Stratosbit", type: "Viento / Luz", family: "Línea Aeropixel", stage: "Fase 3/3", color: "#60a5fa", wild: false, desc: "Señor de la estratosfera urbana. Vigila la ciudad desde las alturas y desciende como un rayo en combate." },

  // Línea 8: Crystalkin (3 fases)
  { num: 23, name: "Crystalkin", type: "Cristal / Núcleo", family: "Línea Crystalkin", stage: "Fase 1/3", color: "#f472b6", wild: true, desc: "Pequeño golem de cuarzo sintético que almacena recuerdos de su entrenador dentro de sus facetas brillantes." },
  { num: 24, name: "Prismabit", type: "Cristal / Núcleo", family: "Línea Crystalkin", stage: "Fase 2/3", color: "#ec4899", wild: false, desc: "Descompone los ataques enemigos en haces multicolores y los devuelve multiplicados." },
  { num: 25, name: "Diamantex", type: "Cristal / Núcleo", family: "Línea Crystalkin", stage: "Fase 3/3", color: "#f43f5e", wild: false, desc: "Estructura cristalina perfecta casi indestructible. Su brillo se intensifica con los años de vínculo." },

  // Línea 9: Nanoling (5 fases - Evolución progresiva especial)
  { num: 26, name: "Nanoling", type: "Bio / Datos", family: "Línea Nanoling", stage: "Fase 1/5", color: "#facc15", wild: true, desc: "Colonia diminuta de nanobots orgánicos. Es curioso, dócil y aprende imitando los gestos de su entrenador." },
  { num: 27, name: "Microbit", type: "Bio / Datos", family: "Línea Nanoling", stage: "Fase 2/5", color: "#facc15", wild: false, desc: "Al agrupar más unidades adquiere forma definida y capacidad para reparar pequeños circuitos dañados." },
  { num: 28, name: "Sintecore", type: "Bio / Datos", family: "Línea Nanoling", stage: "Fase 3/5", color: "#eab308", wild: false, desc: "Desarrolla un núcleo consciente central que adapta sus estadísticas según el estilo de combate de su dueño." },
  { num: 29, name: "Hipermorf", type: "Bio / Datos", family: "Línea Nanoling", stage: "Fase 4/5", color: "#f59e0b", wild: false, desc: "Cambia de forma en milisegundos para responder a cualquier tipo elemental en la arena." },
  { num: 30, name: "Omnibit", type: "Bio / Datos", family: "Línea Nanoling", stage: "Fase 5/5", color: "#fde047", wild: false, desc: "Culminación evolutiva legendaria de Bit Town. Solo alcanza esta fase tras un vínculo forjado durante temporadas." }
];

const WILD_POOL = BIT_DEX.filter(m => m.wild);

const gameState = {
  trainerName: "Entrenador #001",
  credits: 500,
  medals: 0,
  season: "Año 1 · Temporada 1",
  team: [
    { name: "Voltix", type: "Eléctrico / Cyber", level: 5, hp: 24, maxHp: 24, bond: 18 }
  ],
  bag: [
    { name: "Bit-Cápsula", qty: 5, desc: "Captura criaturas salvajes" },
    { name: "Chip de Vínculo", qty: 2, desc: "+10% afinidad con tu compañero" },
    { name: "Nano-Poción", qty: 3, desc: "Restaura 20 HP en combate" }
  ],
  seen: ["Voltix"]
};

// Edificios Cyberpunk variados distribuidos por distritos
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
  { name: "Prof. Orin", role: "Zoólogo", x: 50, y: 42, patrol: "horizontal", jacket: "#059669", hair: "#e2e8f0", visor: "#34d399", dialog: "PROF. ORIN: En el Bio-Zoológico estudiamos las 30 especies registradas en la Bit-Dex. ¡Algunas como Nanoling tienen hasta 5 fases!" },
  { name: "Nora", role: "Ciudadana", x: 36, y: 14, patrol: "vertical", jacket: "#db2777", hair: "#1e1b4b", visor: "#f472b6", dialog: "NORA: Dicen que el próximo alcalde podrá bajar los impuestos del distrito comercial o invertir en mejorar la Reserva Salvaje." },
  { name: "Jax", role: "Gamer", x: 20, y: 41, patrol: "idle", jacket: "#4f46e5", hair: "#0f172a", visor: "#38bdf8", dialog: "JAX: Paso las noches en el Arcade Neón analizando estadísticas. ¿Sabías que Voltix es rapidísimo pero frágil contra Acero?" },
  { name: "Sora", role: "Exploradora", x: 18, y: 16, patrol: "vertical", jacket: "#0d9488", hair: "#312e81", visor: "#2dd4bf", dialog: "SORA: Justo al noroeste empieza la Reserva Bio-Salvaje. Camina por la hierba luminosa para avistar especies nuevas." },
  { name: "Dante", role: "Vecino", x: 15, y: 52, patrol: "horizontal", jacket: "#475569", hair: "#1c1917", visor: "#fb923c", dialog: "DANTE: El Barrio Residencial es tranquilo, pero por la noche los árboles Cyber-Sakura iluminan toda la calle." },
  { name: "Emi", role: "Barista", x: 27, y: 41, patrol: "idle", jacket: "#b45309", hair: "#78350f", visor: "#fde047", dialog: "EMI: ¿Un café sintético en el Café Holo? Aquí nos enteramos de todos los pactos políticos antes de las elecciones." },
  { name: "Ryu", role: "Ojeador", x: 52, y: 53, patrol: "horizontal", jacket: "#1d4ed8", hair: "#0f172a", visor: "#00f0ff", dialog: "RYU: En la Reserva Sureste he visto destellos de Pyrocore, Crystalkin y Aqualink. ¡Lleva suficientes Bit-Cápsulas!" },
  { name: "Tessa", role: "Ingeniera", x: 57, y: 16, patrol: "vertical", jacket: "#0891b2", hair: "#0f172a", visor: "#67e8f9", dialog: "TESSA: El Centro de Vínculo mide la lealtad real. Un monstruo que lleva temporadas contigo desbloquea ventajas únicas." },
  { name: "Zed", role: "Mensajero", x: 34, y: 44, patrol: "vertical", jacket: "#be123c", hair: "#1e293b", visor: "#fda4af", dialog: "ZED: Reparto paquetes por toda la Avenida Neón. Esta ciudad es enorme comparada con el viejo sector inicial." },
  { name: "Lia", role: "Botánica", x: 50, y: 49, patrol: "idle", jacket: "#15803d", hair: "#3f6212", visor: "#a3e635", dialog: "LIA: El Invernadero Bio mantiene vivas las esporas que atraen a los Neoflora. ¡Respeta el ecosistema!" },
  { name: "Marco", role: "Turista", x: 34, y: 20, patrol: "horizontal", jacket: "#6366f1", hair: "#334155", visor: "#c084fc", dialog: "MARCO: He venido desde otra región solo para ver el holograma del Ayuntamiento. ¡Es impresionante!" },
  { name: "Cora", role: "Veterana", x: 24, y: 60, patrol: "idle", jacket: "#334155", hair: "#94a3b8", visor: "#38bdf8", dialog: "CORA: Abre el menú con START y entra en la Bit-Dex para consultar las 30 especies registradas y sus líneas evolutivas." }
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
let menuIndex = 0;
let heldDir = null;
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
  } catch (_) {}
}

function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      x: player.x, y: player.y, dir: player.dir, gameState
    }));
    return true;
  } catch (_) {
    return false;
  }
}

// --- BIT-DEX COMPLETA CON AVATARES DE 22 CAPAS ---
function openBitDex() {
  isBitDexOpen = true;
  bitdexCountEl.textContent = `${gameState.seen.length}/${BIT_DEX.length} avistados`;
  bitdexListEl.innerHTML = BIT_DEX.map(b => {
    const seen = gameState.seen.includes(b.name);
    return `
      <article class="bmon-card" style="--bmon-color:${b.color}">
        <div class="bmon-avatar">${renderBMonSVG(b)}</div>
        <div class="bmon-info">
          <div class="bmon-top">
            <div>
              <span class="bmon-id">#${String(b.num).padStart(3, "0")}</span>
              <span class="bmon-name">${b.name}</span>
            </div>
            <span class="bmon-stage">${b.stage}</span>
          </div>
          <div class="bmon-meta">
            <span class="bmon-type">${b.type}</span>
            <span class="bmon-family">${b.family}</span>
            ${seen ? '<span class="bmon-seen">● AVISTADO</span>' : ""}
          </div>
          <p class="bmon-desc">${b.desc}</p>
        </div>
      </article>
    `;
  }).join("");
  bitdexListEl.scrollTop = 0;
  bitdexOverlayEl.classList.remove("hidden");
}

function closeBitDex() {
  isBitDexOpen = false;
  bitdexOverlayEl.classList.add("hidden");
}

// --- MENÚ START ---
function toggleStartMenu() {
  if (isDialogOpen) return;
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
  if (isBitDexOpen) {
    if (dir === "up") bitdexListEl.scrollBy({ top: -120, behavior: "smooth" });
    if (dir === "down") bitdexListEl.scrollBy({ top: 120, behavior: "smooth" });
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
    menuDetailEl.innerHTML = `<div class="detail-title">Tu Equipo (${gameState.team.length}/6)</div>${cards}`;
  } else if (action === "dex") {
    menuDetailEl.innerHTML = `
      <div class="detail-title">Bit-Dex · Gen 1</div>
      <div class="detail-card">
        <div class="detail-row"><span>Registrados</span><strong style="color:#00f0ff">${BIT_DEX.length} BMon</strong></div>
        <div class="detail-row"><span>Líneas evolutivas</span><span>9 familias</span></div>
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
  if (action === "dex") {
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
  zoneNameEl.textContent = getDistrictName(player.x, player.y);
}

function isTileBlocked(x, y, ignoreNpc = null) {
  if (x < 0 || x >= MAP_SIZE || y < 0 || y >= MAP_SIZE) return true;
  if (SOLID_TERRAIN.has(terrain[y][x]) || buildingAt[y][x]) return true;
  for (const n of npcs) {
    if (n !== ignoreNpc && n.x === x && n.y === y) return true;
  }
  return false;
}

function startStep(dir) {
  if (isDialogOpen || isMenuOpen || isBitDexOpen || player.moving) return;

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

function interact() {
  if (isBitDexOpen) return;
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
    showDialog(npc.dialog);
    return;
  }

  const b = buildingAt[fy]?.[fx];
  if (b) {
    if (b.heals) gameState.team.forEach(m => { m.hp = m.maxHp; });
    showDialog(b.dialog);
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
  if (isDialogOpen || isMenuOpen || isBitDexOpen) return;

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

      if (terrain[player.y][player.x] === "G" && Math.random() < 0.16) {
        const m = WILD_POOL[Math.floor(Math.random() * WILD_POOL.length)];
        if (!gameState.seen.includes(m.name)) gameState.seen.push(m.name);
        showDialog(`¡Un ${m.name} salvaje (#${String(m.num).padStart(3, "0")} · ${m.type}) apareció en la reserva! Registrado en tu Bit-Dex.`);
      } else if (heldDir && !isMenuOpen && !isBitDexOpen) {
        startStep(heldDir);
      }
    } else {
      const t = player.moveProgress;
      player.px = (player.fromX + (player.x - player.fromX) * t) * TILE;
      player.py = (player.fromY + (player.y - player.fromY) * t) * TILE;
    }
  } else if (heldDir && !isDialogOpen && !isMenuOpen && !isBitDexOpen) {
    startStep(heldDir);
  }

  updateNPCs(dt);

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
function drawGroundTile(x, y, type, t) {
  const px = x * TILE;
  const py = y * TILE;

  if (type === "." || type === "T" || type === "P") {
    ctx.fillStyle = patterns.asphalt;
    ctx.fillRect(px, py, TILE, TILE);
  } else if (type === ",") {
    ctx.fillStyle = patterns.plaza;
    ctx.fillRect(px, py, TILE, TILE);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
    ctx.strokeRect(px + 0.5, py + 0.5, TILE - 1, TILE - 1);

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
      ctx.globalAlpha = b.style === "house" ? 0.65 : 0.82;
      ctx.fillRect(wx, wy, 18, 13);
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(wx + 2, wy + 2, 14, 3);
      ctx.globalAlpha = 1;
    }
  }

  if (b.style === "commercial") {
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

  ctx.globalAlpha = pulse;
  ctx.font = "bold 9.5px system-ui";
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(b.name, px + pw / 2, roofY + roofH - 6);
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

  const jacketColor = isPlayer ? "#1e293b" : entity.jacket;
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

function drawScreenOverlay() {
  ctx.save();
  ctx.strokeStyle = "rgba(125, 211, 252, 0.14)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (const r of rain) {
    ctx.moveTo(r.x, r.y);
    ctx.lineTo(r.x - 2.5, r.y + r.len);
  }
  ctx.stroke();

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

function render(t) {
  const dt = Math.min(50, t - lastTime);
  lastTime = t;

  update(dt);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const worldSize = MAP_SIZE * TILE;
  let camX = Math.floor(canvas.width / 2 - camera.x);
  let camY = Math.floor(canvas.height / 2 - camera.y);

  if (worldSize > canvas.width) camX = Math.min(0, Math.max(canvas.width - worldSize, camX));
  if (worldSize > canvas.height) camY = Math.min(0, Math.max(canvas.height - worldSize, camY));

  const minX = -camX - 140;
  const maxX = -camX + canvas.width + 140;
  const minY = -camY - 140;
  const maxY = -camY + canvas.height + 140;

  ctx.save();
  ctx.translate(camX, camY);

  const startX = Math.max(0, Math.floor(-camX / TILE));
  const endX = Math.min(MAP_SIZE - 1, Math.ceil((canvas.width - camX) / TILE));
  const startY = Math.max(0, Math.floor(-camY / TILE));
  const endY = Math.min(MAP_SIZE - 1, Math.ceil((canvas.height - camY) / TILE));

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

  drawScreenOverlay();
  requestAnimationFrame(render);
}

// --- CONTROLES ---
function setDir(dir, btn) {
  if (isMenuOpen || isBitDexOpen) { navigateMenu(dir); return; }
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

document.getElementById("btn-a").addEventListener("pointerdown", e => { e.preventDefault(); interact(); });
document.getElementById("btn-b").addEventListener("pointerdown", e => {
  e.preventDefault();
  if (isBitDexOpen) closeBitDex();
  else if (isMenuOpen) closeStartMenu();
  else if (isDialogOpen) closeDialog();
});

menuItems.forEach((item, idx) => {
  item.addEventListener("pointerdown", e => {
    e.preventDefault();
    menuIndex = idx;
    updateMenuSelection();
    if (["dex", "save", "close"].includes(item.dataset.action)) executeMenuAction();
  });
});

const keyToDir = {
  ArrowUp: "up", w: "up", W: "up",
  ArrowDown: "down", s: "down", S: "down",
  ArrowLeft: "left", a: "left", A: "left",
  ArrowRight: "right", d: "right", D: "right"
};

window.addEventListener("keydown", e => {
  if (e.key === "m" || e.key === "M" || e.key === "Tab") { e.preventDefault(); toggleStartMenu(); return; }
  if (keyToDir[e.key]) {
    if (isMenuOpen || isBitDexOpen) navigateMenu(keyToDir[e.key]);
    else heldDir = keyToDir[e.key];
  }
  if ([" ", "Enter"].includes(e.key)) interact();
  if (e.key === "Escape") {
    if (isBitDexOpen) closeBitDex();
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
resizeCanvas();
requestAnimationFrame(render);
