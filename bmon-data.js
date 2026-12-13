// Catálogo de los 30 BMon con stats base, movimientos y cálculo por nivel
const BIT_DEX = [
  // Línea 1: Voltix (Rápido / Atacante especial)
  { num: 1, name: "Voltix", type: "Eléctrico / Cyber", family: "Línea Voltix", stage: "Fase 1/3", color: "#38bdf8", wild: true,
    baseStats: { hp: 45, atk: 58, def: 40, spd: 72 },
    moves: [{ name: "Chispa Bit", power: 40, type: "Eléctrico" }, { name: "Pulso Estático", power: 55, type: "Cyber" }],
    desc: "Pequeño BMon cargado de estática urbana. Se alimenta de microcorrientes en las farolas de Bit Town." },
  { num: 2, name: "Voltrix", type: "Eléctrico / Cyber", family: "Línea Voltix", stage: "Fase 2/3", color: "#38bdf8", wild: false,
    baseStats: { hp: 65, atk: 82, def: 58, spd: 96 },
    moves: [{ name: "Arco Tesla", power: 65, type: "Eléctrico" }, { name: "Sobrecarga", power: 80, type: "Cyber" }],
    desc: "Al evolucionar desarrolla bobinas dorsales que le permiten desplazarse a la velocidad de un pulso de fibra óptica." },
  { num: 3, name: "Voltitan", type: "Eléctrico / Cyber", family: "Línea Voltix", stage: "Fase 3/3", color: "#00f0ff", wild: false,
    baseStats: { hp: 88, atk: 112, def: 78, spd: 118 },
    moves: [{ name: "Tormenta Neón", power: 95, type: "Eléctrico" }, { name: "Rayo Fibra", power: 110, type: "Cyber" }],
    desc: "Coloso energético capaz de abastecer un distrito entero durante un apagón si confía plenamente en su entrenador." },

  // Línea 2: Neoflora (Equilibrado / Aguante)
  { num: 4, name: "Neoflora", type: "Bio / Luz", family: "Línea Neoflora", stage: "Fase 1/3", color: "#34d399", wild: true,
    baseStats: { hp: 55, atk: 48, def: 52, spd: 46 },
    moves: [{ name: "Espora Neón", power: 40, type: "Bio" }, { name: "Destello Solar", power: 50, type: "Luz" }],
    desc: "Brote bioluminiscente nacido en la Reserva Salvaje. Sus pétalos brillan con más fuerza cuando siente afecto." },
  { num: 5, name: "Floravolt", type: "Bio / Luz", family: "Línea Neoflora", stage: "Fase 2/3", color: "#34d399", wild: false,
    baseStats: { hp: 78, atk: 70, def: 74, spd: 65 },
    moves: [{ name: "Látigo Bio", power: 65, type: "Bio" }, { name: "Fotosíntesis", power: 75, type: "Luz" }],
    desc: "Convierte la luz de los neones nocturnos en fotosíntesis pura, liberando esporas curativas a su alrededor." },
  { num: 6, name: "Solaraiz", type: "Bio / Luz", family: "Línea Neoflora", stage: "Fase 3/3", color: "#4ade80", wild: false,
    baseStats: { hp: 105, atk: 92, def: 98, spd: 82 },
    moves: [{ name: "Raíz Cuántica", power: 90, type: "Bio" }, { name: "Haz Estelar", power: 105, type: "Luz" }],
    desc: "Guardián botánico de aura radiante. Sus raíces conectan con la red ecológica de la ciudad para purificar el aire." },

  // Línea 3: Ferrobit (Tanque / 4 fases)
  { num: 7, name: "Ferrobit", type: "Acero / Núcleo", family: "Línea Ferrobit", stage: "Fase 1/4", color: "#94a3b8", wild: true,
    baseStats: { hp: 52, atk: 50, def: 70, spd: 32 },
    moves: [{ name: "Impacto Metal", power: 45, type: "Acero" }, { name: "Escudo Bit", power: 40, type: "Núcleo" }],
    desc: "BMon compacto recubierto de aleación reciclada. Suele esconderse cerca de torres residenciales y talleres." },
  { num: 8, name: "Ferronox", type: "Acero / Núcleo", family: "Línea Ferrobit", stage: "Fase 2/4", color: "#94a3b8", wild: false,
    baseStats: { hp: 70, atk: 68, def: 92, spd: 44 },
    moves: [{ name: "Plancha Magnética", power: 65, type: "Acero" }, { name: "Pulso Férreo", power: 70, type: "Núcleo" }],
    desc: "Su coraza se refuerza con placas magnéticas que repelen ataques físicos con chispas metálicas." },
  { num: 9, name: "Titanbit", type: "Acero / Núcleo", family: "Línea Ferrobit", stage: "Fase 3/4", color: "#cbd5e1", wild: false,
    baseStats: { hp: 92, atk: 88, def: 115, spd: 54 },
    moves: [{ name: "Ariete Titanio", power: 88, type: "Acero" }, { name: "Muro Holo", power: 80, type: "Núcleo" }],
    desc: "Acorazado pesado de paso firme. Muy valorado en combates de gimnasio por su resistencia casi inquebrantable." },
  { num: 10, name: "Aegisbit", type: "Acero / Núcleo", family: "Línea Ferrobit", stage: "Fase 4/4", color: "#e2e8f0", wild: false,
    baseStats: { hp: 115, atk: 102, def: 138, spd: 62 },
    moves: [{ name: "Bastión Final", power: 105, type: "Acero" }, { name: "Cañón Núcleo", power: 115, type: "Núcleo" }],
    desc: "Forma definitiva de defensa absoluta. Genera escudos holográficos capaces de proteger a todo un equipo." },

  // Línea 4: Pyrocore (Atacante ofensivo)
  { num: 11, name: "Pyrocore", type: "Plasma / Fuego", family: "Línea Pyrocore", stage: "Fase 1/3", color: "#fb923c", wild: true,
    baseStats: { hp: 48, atk: 64, def: 42, spd: 58 },
    moves: [{ name: "Ascua Plasma", power: 45, type: "Plasma" }, { name: "Llama Viva", power: 55, type: "Fuego" }],
    desc: "Núcleo térmico inquieto que chisporrotea al correr. Su temperatura sube cuando está emocionado por combatir." },
  { num: 12, name: "Ignipulso", type: "Plasma / Fuego", family: "Línea Pyrocore", stage: "Fase 2/3", color: "#f97316", wild: false,
    baseStats: { hp: 70, atk: 90, def: 60, spd: 80 },
    moves: [{ name: "Lanza Plasma", power: 75, type: "Plasma" }, { name: "Estela Ígnea", power: 82, type: "Fuego" }],
    desc: "Propulsa llamaradas de plasma azulado desde sus brazos, dejando estelas incandescentes en el asfalto." },
  { num: 13, name: "Supernova", type: "Plasma / Fuego", family: "Línea Pyrocore", stage: "Fase 3/3", color: "#ef4444", wild: false,
    baseStats: { hp: 92, atk: 122, def: 78, spd: 102 },
    moves: [{ name: "Fusión Estelar", power: 105, type: "Plasma" }, { name: "Erupción Cyber", power: 115, type: "Fuego" }],
    desc: "Encarnación de un reactor estelar en miniatura. Solo los entrenadores con alto vínculo controlan su potencia." },

  // Línea 5: Aqualink (Versátil / Control)
  { num: 14, name: "Aqualink", type: "Hidro / Datos", family: "Línea Aqualink", stage: "Fase 1/3", color: "#22d3ee", wild: true,
    baseStats: { hp: 54, atk: 50, def: 52, spd: 55 },
    moves: [{ name: "Chorro Bit", power: 42, type: "Hidro" }, { name: "Onda Sonar", power: 50, type: "Datos" }],
    desc: "Criatura anfibia que nada por los canales energéticos. Transmite mensajes codificados mediante ondas en el agua." },
  { num: 15, name: "Hidronet", type: "Hidro / Datos", family: "Línea Aqualink", stage: "Fase 2/3", color: "#06b6d4", wild: false,
    baseStats: { hp: 78, atk: 74, def: 75, spd: 76 },
    moves: [{ name: "Presión Red", power: 70, type: "Hidro" }, { name: "Flujo Datos", power: 76, type: "Datos" }],
    desc: "Su cuerpo semilíquido refracta la luz de la ciudad para camuflarse y lanzar chorros de alta presión." },
  { num: 16, name: "Leviadat", type: "Hidro / Datos", family: "Línea Aqualink", stage: "Fase 3/3", color: "#0ea5e9", wild: false,
    baseStats: { hp: 108, atk: 98, def: 96, spd: 94 },
    moves: [{ name: "Tsunami Digital", power: 98, type: "Hidro" }, { name: "Marea Abisal", power: 108, type: "Datos" }],
    desc: "Majestuoso leviatán digital que domina las corrientes profundas y procesa datos climáticos en tiempo real." },

  // Línea 6: Umbrabyte (Asesino / Veloz)
  { num: 17, name: "Umbrabyte", type: "Sombra / Cyber", family: "Línea Umbrabyte", stage: "Fase 1/3", color: "#c084fc", wild: true,
    baseStats: { hp: 44, atk: 62, def: 38, spd: 68 },
    moves: [{ name: "Corte Glitch", power: 45, type: "Sombra" }, { name: "Error 404", power: 55, type: "Cyber" }],
    desc: "Travieso BMon nocturno que se desliza entre las sombras de los callejones y hace parpadear los carteles neón." },
  { num: 18, name: "Noctucode", type: "Sombra / Cyber", family: "Línea Umbrabyte", stage: "Fase 2/3", color: "#a855f7", wild: false,
    baseStats: { hp: 64, atk: 88, def: 56, spd: 92 },
    moves: [{ name: "Ilusión Oscura", power: 72, type: "Sombra" }, { name: "Código Roto", power: 82, type: "Cyber" }],
    desc: "Teje ilusiones con código corrupto para desorientar a sus rivales antes de atacar desde la penumbra." },
  { num: 19, name: "Espectrobit", type: "Sombra / Cyber", family: "Línea Umbrabyte", stage: "Fase 3/3", color: "#d946ef", wild: false,
    baseStats: { hp: 84, atk: 118, def: 74, spd: 120 },
    moves: [{ name: "Velo Espectral", power: 96, type: "Sombra" }, { name: "Colapso Red", power: 112, type: "Cyber" }],
    desc: "Entidad fantasmal de alta frecuencia. Puede atravesar muros de datos y aparecer detrás de su objetivo." },

  // Línea 7: Aeropixel (Velocidad extrema)
  { num: 20, name: "Aeropixel", type: "Viento / Luz", family: "Línea Aeropixel", stage: "Fase 1/3", color: "#7dd3fc", wild: true,
    baseStats: { hp: 46, atk: 52, def: 42, spd: 76 },
    moves: [{ name: "Ráfaga Pixel", power: 42, type: "Viento" }, { name: "Brillo Aéreo", power: 50, type: "Luz" }],
    desc: "Ave cibernética ligera que planea entre los tejados de Bit Town siguiendo las corrientes térmicas." },
  { num: 21, name: "Ciclodron", type: "Viento / Luz", family: "Línea Aeropixel", stage: "Fase 2/3", color: "#38bdf8", wild: false,
    baseStats: { hp: 68, atk: 76, def: 62, spd: 104 },
    moves: [{ name: "Turbina Viento", power: 70, type: "Viento" }, { name: "Picado Láser", power: 80, type: "Luz" }],
    desc: "Sus alas generan turbinas silenciosas que le permiten ejecutar giros imposibles en pleno vuelo." },
  { num: 22, name: "Stratosbit", type: "Viento / Luz", family: "Línea Aeropixel", stage: "Fase 3/3", color: "#60a5fa", wild: false,
    baseStats: { hp: 90, atk: 102, def: 80, spd: 132 },
    moves: [{ name: "Huracán Neón", power: 98, type: "Viento" }, { name: "Caída Orbital", power: 110, type: "Luz" }],
    desc: "Señor de la estratosfera urbana. Vigila la ciudad desde las alturas y desciende como un rayo en combate." },

  // Línea 8: Crystalkin (Defensa y contraataque)
  { num: 23, name: "Crystalkin", type: "Cristal / Núcleo", family: "Línea Crystalkin", stage: "Fase 1/3", color: "#f472b6", wild: true,
    baseStats: { hp: 56, atk: 48, def: 66, spd: 38 },
    moves: [{ name: "Arista Cuarzo", power: 44, type: "Cristal" }, { name: "Reflejo Bit", power: 52, type: "Núcleo" }],
    desc: "Pequeño golem de cuarzo sintético que almacena recuerdos de su entrenador dentro de sus facetas brillantes." },
  { num: 24, name: "Prismabit", type: "Cristal / Núcleo", family: "Línea Crystalkin", stage: "Fase 2/3", color: "#ec4899", wild: false,
    baseStats: { hp: 80, atk: 72, def: 94, spd: 56 },
    moves: [{ name: "Haz Prisma", power: 72, type: "Cristal" }, { name: "Refracción", power: 78, type: "Núcleo" }],
    desc: "Descompone los ataques enemigos en haces multicolores y los devuelve multiplicados." },
  { num: 25, name: "Diamantex", type: "Cristal / Núcleo", family: "Línea Crystalkin", stage: "Fase 3/3", color: "#f43f5e", wild: false,
    baseStats: { hp: 106, atk: 98, def: 126, spd: 72 },
    moves: [{ name: "Destello Puro", power: 96, type: "Cristal" }, { name: "Juicio Cuarzo", power: 112, type: "Núcleo" }],
    desc: "Estructura cristalina perfecta casi indestructible. Su brillo se intensifica con los años de vínculo." },

  // Línea 9: Nanoling (5 fases - Crecimiento progresivo hasta legendario)
  { num: 26, name: "Nanoling", type: "Bio / Datos", family: "Línea Nanoling", stage: "Fase 1/5", color: "#facc15", wild: true,
    baseStats: { hp: 38, atk: 38, def: 38, spd: 42 },
    moves: [{ name: "Nano-Toque", power: 35, type: "Bio" }, { name: "Escaneo", power: 40, type: "Datos" }],
    desc: "Colonia diminuta de nanobots orgánicos. Es curioso, dócil y aprende imitando los gestos de su entrenador." },
  { num: 27, name: "Microbit", type: "Bio / Datos", family: "Línea Nanoling", stage: "Fase 2/5", color: "#facc15", wild: false,
    baseStats: { hp: 56, atk: 56, def: 56, spd: 60 },
    moves: [{ name: "Enjambre Bit", power: 52, type: "Bio" }, { name: "Parche Datos", power: 58, type: "Datos" }],
    desc: "Al agrupar más unidades adquiere forma definida y capacidad para reparar pequeños circuitos dañados." },
  { num: 28, name: "Sintecore", type: "Bio / Datos", family: "Línea Nanoling", stage: "Fase 3/5", color: "#eab308", wild: false,
    baseStats: { hp: 78, atk: 78, def: 78, spd: 82 },
    moves: [{ name: "Síntesis", power: 74, type: "Bio" }, { name: "Núcleo Adapt", power: 80, type: "Datos" }],
    desc: "Desarrolla un núcleo consciente central que adapta sus estadísticas según el estilo de combate de su dueño." },
  { num: 29, name: "Hipermorf", type: "Bio / Datos", family: "Línea Nanoling", stage: "Fase 4/5", color: "#f59e0b", wild: false,
    baseStats: { hp: 100, atk: 104, def: 98, spd: 106 },
    moves: [{ name: "Mutación Pro", power: 94, type: "Bio" }, { name: "Compilación", power: 100, type: "Datos" }],
    desc: "Cambia de forma en milisegundos para responder a cualquier tipo elemental en la arena." },
  { num: 30, name: "Omnibit", type: "Bio / Datos", family: "Línea Nanoling", stage: "Fase 5/5", color: "#fde047", wild: false,
    baseStats: { hp: 126, atk: 126, def: 120, spd: 124 },
    moves: [{ name: "Génesis Bit", power: 115, type: "Bio" }, { name: "Singularidad", power: 125, type: "Datos" }],
    desc: "Culminación evolutiva legendaria de Bit Town. Solo alcanza esta fase tras un vínculo forjado durante temporadas." }
];

// Fórmula oficial de stats por nivel (Nv. 1 a 100) preparada para combates
function calcBMonStats(bmon, level = 5, bond = 0) {
  const lv = Math.max(1, Math.min(100, Math.floor(level)));
  const bondBonus = 1 + (Math.min(100, bond) * 0.001); // Hasta +10% por vínculo máximo
  const s = bmon.baseStats;

  return {
    level: lv,
    hp:  Math.floor((((2 * s.hp) * lv) / 100 + lv + 10) * bondBonus),
    atk: Math.floor((((2 * s.atk) * lv) / 100 + 5) * bondBonus),
    def: Math.floor((((2 * s.def) * lv) / 100 + 5) * bondBonus),
    spd: Math.floor((((2 * s.spd) * lv) / 100 + 5) * bondBonus)
  };
}
