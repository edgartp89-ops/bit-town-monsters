const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const zoneNameEl = document.getElementById("zone-name");
const coordsEl = document.getElementById("coords");
const dialogBox = document.getElementById("dialog-box");
const dialogText = document.getElementById("dialog-text");

const TILE = 44;
const MAP_SIZE = 30;
const MOVE_SPEED = 0.0078;

const WILD_MONSTERS = [
  { name: "Voltix", type: "Eléctrico/Cyber" },
  { name: "Neoflora", type: "Bio/Luz" },
  { name: "Ferrobit", type: "Acero/Núcleo" },
  { name: "Pyrocore", type: "Plasma/Fuego" },
  { name: "Aqualink", type: "Hidro/Datos" }
];

// Edificios 2.5D con altura real, paleta vibrante y detalles
const BUILDINGS = [
  {
    id: "ayto",
    name: "AYUNTAMIENTO",
    x: 11, y: 2, w: 6, h: 3, height: 34,
    roofLight: "#3b82f6", roofDark: "#1d4ed8",
    wallLight: "#e2e8f0", wallDark: "#94a3b8",
    accent: "#fbbf24", glow: "#60a5fa",
    dialog: "AYUNTAMIENTO DE BIT TOWN · Año 1, Temporada 1. Alcalde actual: Vacante. Aquí se votarán leyes, impuestos y mejoras de hábitat."
  },
  {
    id: "lab",
    name: "CENTRO VÍNCULO",
    x: 21, y: 3, w: 5, h: 3, height: 28,
    roofLight: "#2dd4bf", roofDark: "#0f766e",
    wallLight: "#f0fdfa", wallDark: "#99f6e4",
    accent: "#38bdf8", glow: "#2dd4bf",
    dialog: "CENTRO DE VÍNCULO · Restaura la energía de tus Bit Town Monsters y consulta vuestro nivel de afinidad histórica."
  },
  {
    id: "gym",
    name: "GIMNASIO NEÓN",
    x: 20, y: 9, w: 6, h: 3, height: 32,
    roofLight: "#e879f9", roofDark: "#86198f",
    wallLight: "#3b0764", wallDark: "#1e1b4b",
    accent: "#f43f5e", glow: "#e879f9",
    dialog: "GIMNASIO NEÓN · Líder actual: Sin asignar. Compite en torneos locales para reclamar la primera medalla de temporada."
  },
  {
    id: "res1",
    name: "TORRE NORTE",
    x: 3, y: 9, w: 4, h: 3, height: 38,
    roofLight: "#64748b", roofDark: "#334155",
    wallLight: "#cbd5e1", wallDark: "#64748b",
    accent: "#38bdf8", glow: "#38bdf8",
    dialog: "Torre Residencial Norte. Los ciudadanos de este bloque valoran las inversiones en parques y energía limpia."
  },
  {
    id: "res2",
    name: "TORRE SUR",
    x: 3, y: 19, w: 4, h: 3, height: 36,
    roofLight: "#f59e0b", roofDark: "#b45309",
    wallLight: "#fef3c7", wallDark: "#d97706",
    accent: "#fbbf24", glow: "#f59e0b",
    dialog: "Torre Residencial Sur. Cerca del canal energético; muchos entrenadores novatos viven aquí."
  },
  {
    id: "res3",
    name: "TORRE ESTE",
    x: 21, y: 15, w: 4, h: 3, height: 34,
    roofLight: "#6366f1", roofDark: "#3730a3",
    wallLight: "#e0e7ff", wallDark: "#818cf8",
    accent: "#38bdf8", glow: "#818cf8",
    dialog: "Módulo Residencial Este. Sus ventanas dan directamente a la Reserva Salvaje del sector."
  },
  {
    id: "res4",
    name: "MERCADO BIT",
    x: 11, y: 24, w: 5, h: 3, height: 26,
    roofLight: "#fb923c", roofDark: "#c2410c",
    wallLight: "#ffedd5", wallDark: "#fdba74",
    accent: "#facc15", glow: "#fb923c",
    dialog: "MERCADO BIT · Próximamente podrás comprar cápsulas de captura, módulos de vínculo y objetos de temporada."
  }
];

const terrain = Array.from({ length: MAP_SIZE }, () => Array(MAP_SIZE).fill("."));
const buildingAt = Array.from({ length: MAP_SIZE }, () => Array(MAP_SIZE).fill(null));
const lamps = [];
const trees = [];
const flowers = [];

// Texturas procedurales pre-renderizadas para rendimiento 60fps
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
  patterns.asphalt = createNoiseTexture("#273244", [
    { color: "rgba(255,255,255,0.04)", count: 45, w: 2, h: 2 },
    { color: "rgba(0,0,0,0.12)", count: 50, w: 2, h: 2 }
  ]);
  patterns.plaza = createNoiseTexture("#3b4c66", [
    { color: "rgba(255,255,255,0.06)", count: 35, w: 3, h: 3 },
    { color: "rgba(15,23,42,0.12)", count: 30, w: 2, h: 2 }
  ]);
  patterns.grass = createNoiseTexture("#15803d", [
    { color: "#16a34a", count: 60, w: 3, h: 3 },
    { color: "#14532d", count: 40, w: 3, h: 2 },
    { color: "#4ade80", count: 16, w: 2, h: 2 }
  ]);
}

function initWorld() {
  for (let i = 0; i < MAP_SIZE; i++) {
    terrain[0][i] = "#";
    terrain[MAP_SIZE - 1][i] = "#";
    terrain[i][0] = "#";
    terrain[i][MAP_SIZE - 1] = "#";
  }

  // Avenida y Plaza Central
  for (let y = 5; y <= 23; y++) {
    for (let x = 10; x <= 17; x++) terrain[y][x] = ",";
  }
  for (let y = 13; y <= 14; y++) {
    for (let x = 1; x <= 28; x++) terrain[y][x] = ",";
  }

  // Reserva Salvaje Noroeste
  for (let y = 1; y <= 7; y++) {
    for (let x = 1; x <= 8 - Math.floor(y / 2); x++) terrain[y][x] = "G";
  }

  // Reserva Salvaje Sureste
  for (let y = 19; y <= 28; y++) {
    for (let x = 19 + Math.max(0, 23 - y); x <= 28; x++) terrain[y][x] = "G";
  }

  // Canales de agua
  for (let y = 15; y <= 17; y++) {
    for (let x = 2; x <= 7; x++) terrain[y][x] = "~";
  }
  for (let y = 24; y <= 27; y++) {
    for (let x = 2; x <= 8; x++) terrain[y][x] = "~";
  }

  // Flores luminosas en la hierba
  for (let y = 1; y < MAP_SIZE - 1; y++) {
    for (let x = 1; x < MAP_SIZE - 1; x++) {
      if (terrain[y][x] === "G" && Math.random() < 0.28) {
        flowers.push({
          x: x * TILE + 8 + Math.random() * 28,
          y: y * TILE + 8 + Math.random() * 28,
          color: ["#f472b6", "#facc15", "#38bdf8", "#fb7185"][Math.floor(Math.random() * 4)]
        });
      }
    }
  }

  for (const b of BUILDINGS) {
    for (let y = b.y; y < b.y + b.h; y++) {
      for (let x = b.x; x < b.x + b.w; x++) {
        buildingAt[y][x] = b;
      }
    }
  }

  const lampCoords = [
    [10, 6], [17, 6], [10, 11], [17, 11],
    [10, 16], [17, 16], [10, 22], [17, 22],
    [19, 12], [26, 12], [8, 12]
  ];
  for (const [lx, ly] of lampCoords) {
    terrain[ly][lx] = "P";
    lamps.push({ x: lx, y: ly });
  }

  const treeCoords = [
    [9, 2], [9, 4], [18, 2], [18, 4], [27, 2], [27, 5],
    [8, 9], [8, 11], [18, 9], [27, 9],
    [8, 16], [8, 18], [18, 16], [18, 19],
    [9, 24], [17, 24], [17, 27], [10, 27]
  ];
  for (const [tx, ty] of treeCoords) {
    if (!buildingAt[ty][tx] && terrain[ty][tx] === ".") {
      terrain[ty][tx] = "T";
      trees.push({ x: tx, y: ty, variant: (tx + ty) % 3 });
    }
  }
}

// Partículas de luz y nubes flotantes
const particles = Array.from({ length: 30 }, () => ({
  x: Math.random() * MAP_SIZE * TILE,
  y: Math.random() * MAP_SIZE * TILE,
  vx: (Math.random() - 0.5) * 0.25,
  vy: -0.15 - Math.random() * 0.2,
  size: 1.8 + Math.random() * 2,
  color: Math.random() > 0.5 ? "#fde047" : "#38bdf8"
}));

const clouds = Array.from({ length: 5 }, (_, i) => ({
  x: i * 320,
  y: 120 + i * 220,
  r: 130 + (i % 3) * 45,
  speed: 0.018 + (i % 2) * 0.01
}));

const SOLID_TERRAIN = new Set(["#", "~", "T", "P"]);

const player = {
  x: 13,
  y: 12,
  fromX: 13,
  fromY: 12,
  px: 13 * TILE,
  py: 12 * TILE,
  dir: "down",
  moving: false,
  moveProgress: 0,
  walkCycle: 0
};

const camera = {
  x: 13 * TILE,
  y: 12 * TILE
};

let isDialogOpen = false;
let heldDir = null;
let lastTime = 0;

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

function updateHUD() {
  coordsEl.textContent = `X:${player.x} Y:${player.y}`;
  const t = terrain[player.y][player.x];
  if (t === "G") zoneNameEl.textContent = "Reserva Salvaje";
  else if (t === ",") zoneNameEl.textContent = "Avenida Central";
  else zoneNameEl.textContent = "Distrito Bit Town";
}

function startStep(dir) {
  if (isDialogOpen || player.moving) return;

  player.dir = dir;
  let nx = player.x;
  let ny = player.y;
  if (dir === "up") ny--;
  if (dir === "down") ny++;
  if (dir === "left") nx--;
  if (dir === "right") nx++;

  if (nx < 0 || nx >= MAP_SIZE || ny < 0 || ny >= MAP_SIZE) return;
  if (SOLID_TERRAIN.has(terrain[ny][nx]) || buildingAt[ny][nx]) return;

  player.fromX = player.x;
  player.fromY = player.y;
  player.x = nx;
  player.y = ny;
  player.moving = true;
  player.moveProgress = 0;
}

function interact() {
  if (isDialogOpen) {
    closeDialog();
    return;
  }

  let fx = player.x;
  let fy = player.y;
  if (player.dir === "up") fy--;
  if (player.dir === "down") fy++;
  if (player.dir === "left") fx--;
  if (player.dir === "right") fx++;

  const b = buildingAt[fy]?.[fx];
  if (b) {
    showDialog(b.dialog);
    return;
  }

  const tile = terrain[fy]?.[fx];
  if (tile === "T") {
    showDialog("Árbol bio-lumínico: purifica la atmósfera de Bit Town y alimenta el ecosistema de la reserva.");
  } else if (tile === "P") {
    showDialog("Farola inteligente de Bit Town: proyecta luz cálida y recarga energía solar.");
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
        const m = WILD_MONSTERS[Math.floor(Math.random() * WILD_MONSTERS.length)];
        showDialog(`¡Un ${m.name} salvaje (${m.type}) saltó entre la bio-hierba! [Siguiente fase: pantalla de combate]`);
      } else if (heldDir) {
        startStep(heldDir);
      }
    } else {
      const t = player.moveProgress;
      player.px = (player.fromX + (player.x - player.fromX) * t) * TILE;
      player.py = (player.fromY + (player.y - player.fromY) * t) * TILE;
    }
  } else if (heldDir && !isDialogOpen) {
    startStep(heldDir);
  }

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

  for (const c of clouds) {
    c.x += c.speed * dt;
    if (c.x - c.r > MAP_SIZE * TILE) c.x = -c.r;
  }
}

function drawGroundTile(x, y, type, t) {
  const px = x * TILE;
  const py = y * TILE;

  if (type === "." || type === "T" || type === "P") {
    ctx.fillStyle = patterns.asphalt;
    ctx.fillRect(px, py, TILE, TILE);

    // Línea discontinua sutil en calles
    if (y === 12 && x % 2 === 0 && x > 1 && x < 28) {
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      ctx.fillRect(px + 10, py + TILE - 3, 24, 2);
    }
  } else if (type === ",") {
    ctx.fillStyle = patterns.plaza;
    ctx.fillRect(px, py, TILE, TILE);

    // Baldosas con bisel 3D (luz arriba-izquierda, sombra abajo-derecha)
    ctx.fillStyle = "rgba(255, 255, 255, 0.09)";
    ctx.fillRect(px + 1, py + 1, TILE - 2, 2);
    ctx.fillRect(px + 1, py + 1, 2, TILE - 2);
    ctx.fillStyle = "rgba(15, 23, 42, 0.22)";
    ctx.fillRect(px + 1, py + TILE - 2, TILE - 2, 2);
    ctx.fillRect(px + TILE - 2, py + 1, 2, TILE - 2);

    // Bordillo elevado con sombra al contactar con asfalto
    if (terrain[y]?.[x - 1] === ".") {
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(px, py, 3, TILE);
    }
    if (terrain[y]?.[x + 1] === ".") {
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(px + TILE - 3, py, 3, TILE);
    }
    if (terrain[y - 1]?.[x] === ".") {
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(px, py, TILE, 3);
    }
    if (terrain[y + 1]?.[x] === ".") {
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(px, py + TILE - 4, TILE, 4);
    }

    // Paso de peatones en el cruce central
    if ((x === 10 || x === 17) && (y === 13 || y === 14)) {
      ctx.fillStyle = "rgba(241, 245, 249, 0.55)";
      for (let i = 4; i < TILE - 4; i += 10) {
        ctx.fillRect(px + 6, py + i, TILE - 12, 5);
      }
    }
  } else if (type === "G") {
    ctx.fillStyle = patterns.grass;
    ctx.fillRect(px, py, TILE, TILE);

    // Sombra de profundidad en bordes de la hierba
    if (terrain[y - 1]?.[x] !== "G") {
      ctx.fillStyle = "rgba(0,0,0,0.25)";
      ctx.fillRect(px, py, TILE, 5);
    }

    // Mechones de hierba 3D animados
    const sway = Math.sin(t * 0.0028 + x * 0.8 + y * 0.6) * 2.2;
    ctx.fillStyle = "#22c55e";
    ctx.beginPath();
    ctx.moveTo(px + 7, py + 24);
    ctx.lineTo(px + 10 + sway, py + 8);
    ctx.lineTo(px + 14, py + 24);
    ctx.moveTo(px + 25, py + 36);
    ctx.lineTo(px + 29 - sway, py + 19);
    ctx.lineTo(px + 33, py + 36);
    ctx.fill();

    ctx.fillStyle = "#86efac";
    ctx.beginPath();
    ctx.moveTo(px + 18, py + 30);
    ctx.lineTo(px + 20 + sway, py + 15);
    ctx.lineTo(px + 23, py + 30);
    ctx.fill();
  } else if (type === "~") {
    // Agua con profundidad real (turquesa en orillas, azul profundo al centro)
    const isEdge =
      terrain[y - 1]?.[x] !== "~" ||
      terrain[y + 1]?.[x] !== "~" ||
      terrain[y]?.[x - 1] !== "~" ||
      terrain[y]?.[x + 1] !== "~";

    const grad = ctx.createLinearGradient(px, py, px + TILE, py + TILE);
    grad.addColorStop(0, isEdge ? "#06b6d4" : "#0284c7");
    grad.addColorStop(1, isEdge ? "#0891b2" : "#0369a1");
    ctx.fillStyle = grad;
    ctx.fillRect(px, py, TILE, TILE);

    // Cáusticas / reflejos animados
    const w = Math.sin(t * 0.0035 + x + y) * 5;
    ctx.fillStyle = "rgba(224, 242, 254, 0.45)";
    ctx.beginPath();
    ctx.roundRect(px + 8 + w, py + 11, 16, 3, 2);
    ctx.roundRect(px + 14 - w, py + 28, 14, 3, 2);
    ctx.fill();

    // Muro de contención y espuma en el borde superior
    if (terrain[y - 1]?.[x] !== "~") {
      ctx.fillStyle = "#475569";
      ctx.fillRect(px, py, TILE, 7);
      ctx.fillStyle = "rgba(0,0,0,0.35)";
      ctx.fillRect(px, py + 7, TILE, 5);
      ctx.fillStyle = "rgba(255,255,255,0.5)";
      ctx.fillRect(px + 4, py + 9 + Math.sin(t * 0.005 + x) * 1.2, TILE - 8, 2);
    }
    if (terrain[y + 1]?.[x] !== "~") {
      ctx.fillStyle = "#64748b";
      ctx.fillRect(px, py + TILE - 4, TILE, 4);
    }
  } else if (type === "#") {
    // Muro perimetral con relieve 3D
    const grad = ctx.createLinearGradient(px, py, px, py + TILE);
    grad.addColorStop(0, "#475569");
    grad.addColorStop(0.5, "#334155");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(px, py, TILE, TILE);
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(px, py, TILE, 3);
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(px + 6, py + TILE - 6, TILE - 12, 2);
  }
}

function drawBuilding(b, t) {
  const px = b.x * TILE;
  const py = b.y * TILE;
  const pw = b.w * TILE;
  const ph = b.h * TILE;
  const lift = b.height; // Altura 2.5D hacia arriba
  const roofY = py - lift;
  const roofH = Math.floor(ph * 0.55);
  const wallY = roofY + roofH;
  const wallH = (py + ph) - wallY;

  // 1. Sombra proyectada diagonal (luz desde arriba-izquierda)
  ctx.fillStyle = "rgba(5, 10, 22, 0.48)";
  ctx.beginPath();
  ctx.moveTo(px + pw, py);
  ctx.lineTo(px + pw + 26, py + 22);
  ctx.lineTo(px + pw + 26, py + ph + 18);
  ctx.lineTo(px + 18, py + ph + 18);
  ctx.lineTo(px, py + ph);
  ctx.closePath();
  ctx.fill();

  // Oclusión ambiental en la base del edificio
  const ao = ctx.createLinearGradient(px, py + ph, px, py + ph + 10);
  ao.addColorStop(0, "rgba(0,0,0,0.45)");
  ao.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = ao;
  ctx.fillRect(px - 2, py + ph, pw + 4, 10);

  // 2. Fachada frontal con volumen y sombreado lateral
  const wallGrad = ctx.createLinearGradient(px, wallY, px + pw, wallY + wallH);
  wallGrad.addColorStop(0, b.wallLight);
  wallGrad.addColorStop(0.75, b.wallDark);
  wallGrad.addColorStop(1, "#1e293b");
  ctx.fillStyle = wallGrad;
  ctx.beginPath();
  ctx.roundRect(px, wallY, pw, wallH, [0, 0, 5, 5]);
  ctx.fill();

  // Zócalo oscuro inferior
  ctx.fillStyle = "rgba(15, 23, 42, 0.45)";
  ctx.fillRect(px, py + ph - 10, pw, 10);

  // Sombra bajo la cornisa del tejado
  ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
  ctx.fillRect(px, wallY, pw, 7);

  // Ventanas con reflejo diagonal de cristal
  const cols = Math.max(2, b.w - 1);
  const gap = pw / (cols + 1);
  for (let row = 0; row < 2; row++) {
    const wy = wallY + 14 + row * 24;
    if (wy + 16 > py + ph - 12) continue;
    for (let i = 1; i <= cols; i++) {
      const wx = px + i * gap - 9;
      if (row === 1 && Math.abs(wx + 9 - (px + pw / 2)) < 26) continue;

      // Marco ventana
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(wx - 1.5, wy - 1.5, 21, 17);
      // Cristal
      const winGrad = ctx.createLinearGradient(wx, wy, wx + 18, wy + 14);
      winGrad.addColorStop(0, "#7dd3fc");
      winGrad.addColorStop(0.5, "#0284c7");
      winGrad.addColorStop(1, "#0c4a6e");
      ctx.fillStyle = winGrad;
      ctx.fillRect(wx, wy, 18, 14);
      // Brillo diagonal
      ctx.fillStyle = "rgba(255,255,255,0.45)";
      ctx.beginPath();
      ctx.moveTo(wx + 2, wy + 14);
      ctx.lineTo(wx + 9, wy);
      ctx.lineTo(wx + 13, wy);
      ctx.lineTo(wx + 6, wy + 14);
      ctx.fill();
    }
  }

  // Entrada con escalón y puerta automática brillante
  const doorW = 32;
  const doorH = 28;
  const doorX = px + pw / 2 - doorW / 2;
  const doorY = py + ph - doorH;

  // Escalón de entrada
  ctx.fillStyle = "#cbd5e1";
  ctx.fillRect(doorX - 5, py + ph - 3, doorW + 10, 5);

  const doorGrad = ctx.createLinearGradient(doorX, doorY, doorX, doorY + doorH);
  doorGrad.addColorStop(0, b.accent);
  doorGrad.addColorStop(1, "#0f172a");
  ctx.fillStyle = doorGrad;
  ctx.beginPath();
  ctx.roundRect(doorX, doorY, doorW, doorH, [6, 6, 0, 0]);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(doorX + 1, doorY + 1, doorW - 2, doorH - 2);
  ctx.lineWidth = 1;

  // 3. Tejado biselado 2.5D
  const roofGrad = ctx.createLinearGradient(px, roofY, px + pw, roofY + roofH);
  roofGrad.addColorStop(0, b.roofLight);
  roofGrad.addColorStop(1, b.roofDark);
  ctx.fillStyle = roofGrad;
  ctx.beginPath();
  ctx.roundRect(px - 4, roofY, pw + 8, roofH, 8);
  ctx.fill();

  // Luz superior-izquierda en la cornisa del tejado
  ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(px + 2, roofY + 1);
  ctx.lineTo(px + pw - 2, roofY + 1);
  ctx.stroke();

  // Panel interior del tejado (azotea con relieve)
  ctx.fillStyle = "rgba(15, 23, 42, 0.25)";
  ctx.beginPath();
  ctx.roundRect(px + 6, roofY + 8, pw - 12, roofH - 20, 5);
  ctx.fill();
  ctx.strokeStyle = b.accent;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.lineWidth = 1;

  // Paneles solares / ventilación en el techo
  ctx.fillStyle = "rgba(56, 189, 248, 0.45)";
  ctx.fillRect(px + 14, roofY + 13, 22, 12);
  ctx.fillRect(px + pw - 36, roofY + 13, 22, 12);

  // Rótulo luminoso en el borde del tejado
  const pulse = 0.8 + Math.sin(t * 0.004) * 0.2;
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.roundRect(px + pw / 2 - 54, roofY + roofH - 18, 108, 16, 4);
  ctx.fill();
  ctx.strokeStyle = b.accent;
  ctx.stroke();

  ctx.globalAlpha = pulse;
  ctx.font = "bold 10px system-ui";
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(b.name, px + pw / 2, roofY + roofH - 7);
  ctx.globalAlpha = 1;
}

function drawTree(tr, t) {
  const cx = tr.x * TILE + TILE / 2;
  const cy = tr.y * TILE + TILE / 2;
  const sway = Math.sin(t * 0.0022 + tr.x) * 1.5;

  // Sombra diagonal alargada
  ctx.fillStyle = "rgba(5, 10, 22, 0.42)";
  ctx.beginPath();
  ctx.ellipse(cx + 10, cy + 16, 18, 8, 0.2, 0, Math.PI * 2);
  ctx.fill();

  // Tronco con sombreado cilíndrico
  const trunkGrad = ctx.createLinearGradient(cx - 5, cy, cx + 5, cy);
  trunkGrad.addColorStop(0, "#92400e");
  trunkGrad.addColorStop(0.6, "#78350f");
  trunkGrad.addColorStop(1, "#451a03");
  ctx.fillStyle = trunkGrad;
  ctx.fillRect(cx - 4.5, cy - 2, 9, 18);

  // Copa volumétrica en 3 esferas sombreadas
  const palettes = [
    ["#86efac", "#22c55e", "#14532d"],
    ["#5eead4", "#14b8a6", "#134e4a"],
    ["#bef264", "#65a30d", "#365314"]
  ];
  const [cLight, cMid, cDark] = palettes[tr.variant];

  const clusters = [
    { ox: -9, oy: -4, r: 12 },
    { ox: 9, oy: -3, r: 12 },
    { ox: 0, oy: -13, r: 15 }
  ];

  for (const cl of clusters) {
    const gx = cx + cl.ox + sway;
    const gy = cy + cl.oy;
    const g = ctx.createRadialGradient(gx - cl.r * 0.35, gy - cl.r * 0.35, 2, gx, gy, cl.r);
    g.addColorStop(0, cLight);
    g.addColorStop(0.55, cMid);
    g.addColorStop(1, cDark);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(gx, gy, cl.r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawLamp(lx, ly) {
  const cx = lx * TILE + TILE / 2;
  const cy = ly * TILE + TILE / 2;

  // Sombra
  ctx.fillStyle = "rgba(0,0,0,0.4)";
  ctx.beginPath();
  ctx.ellipse(cx + 8, cy + 14, 10, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // Poste metálico
  ctx.fillStyle = "#334155";
  ctx.fillRect(cx - 2.5, cy - 22, 5, 36);
  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(cx - 2.5, cy - 22, 2, 36);
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(cx - 5, cy + 10, 10, 5);

  // Cabezal y foco cálido/cyan
  ctx.fillStyle = "#e0f2fe";
  ctx.beginPath();
  ctx.arc(cx, cy - 23, 5, 0, Math.PI * 2);
  ctx.fill();
}

function drawPlayer() {
  const cx = player.px + TILE / 2;
  const cy = player.py + TILE / 2;
  const swing = player.moving ? Math.sin(player.walkCycle * 2) * 4 : 0;
  const bob = player.moving ? Math.abs(Math.sin(player.walkCycle * 2)) * 2.5 : 0;

  // Sombra proyectada en el suelo
  ctx.fillStyle = "rgba(5, 10, 22, 0.5)";
  ctx.beginPath();
  ctx.ellipse(cx + 3, cy + 16, 12, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Piernas y deportivas con contorno limpio
  ctx.strokeStyle = "#0f172a";
  ctx.lineWidth = 1.4;
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(cx - 6, cy + 5 + swing * 0.5, 4.8, 10);
  ctx.fillRect(cx + 1.2, cy + 5 - swing * 0.5, 4.8, 10);

  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(cx - 6.8, cy + 13 + swing * 0.5, 6, 3.5);
  ctx.fillRect(cx + 0.8, cy + 13 - swing * 0.5, 6, 3.5);

  // Mochila futurista
  if (player.dir !== "down") {
    ctx.fillStyle = "#1e293b";
    const bx = player.dir === "left" ? cx + 4 : player.dir === "right" ? cx - 10 : cx - 6.5;
    ctx.beginPath();
    ctx.roundRect(bx, cy - 7 - bob, 13, 13, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(bx + 3, cy - 4 - bob, 7, 2.5);
  }

  // Chaqueta con volumen y luz direccional
  const jacket = ctx.createLinearGradient(cx - 9, cy - 8 - bob, cx + 9, cy + 8 - bob);
  jacket.addColorStop(0, "#38bdf8");
  jacket.addColorStop(0.5, "#0284c7");
  jacket.addColorStop(1, "#1e3a8a");
  ctx.fillStyle = jacket;
  ctx.beginPath();
  ctx.roundRect(cx - 9, cy - 7 - bob, 18, 14, 4.5);
  ctx.fill();
  ctx.stroke();

  if (player.dir === "down") {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(cx - 2.5, cy - 6 - bob, 5, 12);
  }

  // Brazos animados
  ctx.fillStyle = "#0284c7";
  ctx.fillRect(cx - 12, cy - 5 - bob - swing * 0.6, 3.8, 9.5);
  ctx.fillRect(cx + 8.2, cy - 5 - bob + swing * 0.6, 3.8, 9.5);

  // Cabeza con sombreado facial suave
  const skin = ctx.createRadialGradient(cx - 3, cy - 16 - bob, 1, cx, cy - 14 - bob, 9);
  skin.addColorStop(0, "#fde2cc");
  skin.addColorStop(1, "#e2a882");
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(cx, cy - 14 - bob, 8.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Pelo con brillo superior
  ctx.fillStyle = "#1e1b4b";
  ctx.beginPath();
  ctx.arc(cx, cy - 16 - bob, 9, Math.PI * 0.92, Math.PI * 2.08);
  ctx.fill();
  ctx.fillRect(cx - 8.8, cy - 18 - bob, 17.6, 4.5);
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fillRect(cx - 5, cy - 22 - bob, 8, 2);

  // Ojos expresivos
  ctx.fillStyle = "#0f172a";
  if (player.dir === "down") {
    ctx.fillRect(cx - 4.2, cy - 13.5 - bob, 2.4, 3.2);
    ctx.fillRect(cx + 1.8, cy - 13.5 - bob, 2.4, 3.2);
  } else if (player.dir === "left") {
    ctx.fillRect(cx - 6.2, cy - 13.5 - bob, 2.4, 3.2);
  } else if (player.dir === "right") {
    ctx.fillRect(cx + 3.8, cy - 13.5 - bob, 2.4, 3.2);
  }
  ctx.lineWidth = 1;
}

function drawAtmosphere() {
  // Sombras suaves de nubes cruzando el mapa
  ctx.save();
  for (const c of clouds) {
    const g = ctx.createRadialGradient(c.x, c.y, 10, c.x, c.y, c.r);
    g.addColorStop(0, "rgba(15, 23, 42, 0.14)");
    g.addColorStop(1, "rgba(15, 23, 42, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Luces de farolas y edificios (modo aditivo)
  ctx.globalCompositeOperation = "lighter";
  for (const l of lamps) {
    const cx = l.x * TILE + TILE / 2;
    const cy = l.y * TILE + TILE / 2 - 16;
    const rad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 85);
    rad.addColorStop(0, "rgba(125, 211, 252, 0.25)");
    rad.addColorStop(1, "rgba(125, 211, 252, 0)");
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(cx, cy, 85, 0, Math.PI * 2);
    ctx.fill();
  }

  // Partículas luminosas
  for (const p of particles) {
    ctx.fillStyle = p.color;
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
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

  ctx.save();
  ctx.translate(camX, camY);

  const startX = Math.max(0, Math.floor(-camX / TILE));
  const endX = Math.min(MAP_SIZE - 1, Math.ceil((canvas.width - camX) / TILE));
  const startY = Math.max(0, Math.floor(-camY / TILE));
  const endY = Math.min(MAP_SIZE - 1, Math.ceil((canvas.height - camY) / TILE));

  // 1. Terreno
  for (let y = startY; y <= endY; y++) {
    for (let x = startX; x <= endX; x++) {
      drawGroundTile(x, y, terrain[y][x], t);
    }
  }

  // Flores sobre la hierba
  for (const f of flowers) {
    ctx.fillStyle = f.color;
    ctx.beginPath();
    ctx.arc(f.x, f.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Entidades ordenadas por profundidad (Y-sorting)
  const renderables = [];
  for (const b of BUILDINGS) {
    renderables.push({ sortY: (b.y + b.h) * TILE, draw: () => drawBuilding(b, t) });
  }
  for (const tr of trees) {
    renderables.push({ sortY: (tr.y + 0.9) * TILE, draw: () => drawTree(tr, t) });
  }
  for (const l of lamps) {
    renderables.push({ sortY: (l.y + 0.85) * TILE, draw: () => drawLamp(l.x, l.y) });
  }
  renderables.push({ sortY: player.py + TILE * 0.92, draw: () => drawPlayer() });

  renderables.sort((a, b) => a.sortY - b.sortY);
  for (const item of renderables) item.draw();

  // 3. Atmósfera, nubes e iluminación
  drawAtmosphere();
  ctx.restore();

  requestAnimationFrame(render);
}

// Controles táctiles
function setDir(dir, btn) {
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
  btn.addEventListener("pointerdown", e => {
    e.preventDefault();
    setDir(dir, btn);
  });
  btn.addEventListener("pointerup", clearDir);
  btn.addEventListener("pointerleave", clearDir);
  btn.addEventListener("pointercancel", clearDir);
});

document.getElementById("btn-a").addEventListener("pointerdown", e => {
  e.preventDefault();
  interact();
});

document.getElementById("btn-b").addEventListener("pointerdown", e => {
  e.preventDefault();
  if (isDialogOpen) closeDialog();
});

const keyToDir = {
  ArrowUp: "up", w: "up", W: "up",
  ArrowDown: "down", s: "down", S: "down",
  ArrowLeft: "left", a: "left", A: "left",
  ArrowRight: "right", d: "right", D: "right"
};

window.addEventListener("keydown", e => {
  if (keyToDir[e.key]) heldDir = keyToDir[e.key];
  if ([" ", "Enter"].includes(e.key)) interact();
  if (e.key === "Escape" && isDialogOpen) closeDialog();
});

window.addEventListener("keyup", e => {
  if (keyToDir[e.key] && heldDir === keyToDir[e.key]) heldDir = null;
});

window.addEventListener("resize", resizeCanvas);

initPatterns();
initWorld();
updateHUD();
resizeCanvas();
requestAnimationFrame(render);
