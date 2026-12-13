const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const zoneNameEl = document.getElementById("zone-name");
const coordsEl = document.getElementById("coords");
const dialogBox = document.getElementById("dialog-box");
const dialogText = document.getElementById("dialog-text");

const TILE = 44;
const MAP_SIZE = 30;
const MOVE_SPEED = 0.0075; // Velocidad de paso suave (por ms)

const WILD_MONSTERS = [
  { name: "Voltix", type: "Eléctrico/Cyber" },
  { name: "Neoflora", type: "Bio/Luz" },
  { name: "Ferrobit", type: "Acero/Núcleo" },
  { name: "Pyrocore", type: "Plasma/Fuego" },
  { name: "Aqualink", type: "Hidro/Datos" }
];

// Edificios unificados 2.5D
const BUILDINGS = [
  {
    id: "ayto",
    name: "AYUNTAMIENTO",
    x: 11, y: 2, w: 6, h: 3,
    roof1: "#2563eb", roof2: "#1e40af", wall: "#172554",
    accent: "#fbbf24", glow: "rgba(59, 130, 246, 0.45)",
    dialog: "AYUNTAMIENTO DE BIT TOWN · Año 1, Temporada 1. Alcalde actual: Vacante. Aquí se votarán leyes, impuestos y mejoras de hábitat."
  },
  {
    id: "lab",
    name: "CENTRO VÍNCULO",
    x: 21, y: 3, w: 5, h: 3,
    roof1: "#14b8a6", roof2: "#0f766e", wall: "#134e4a",
    accent: "#5eead4", glow: "rgba(20, 184, 166, 0.45)",
    dialog: "CENTRO DE VÍNCULO · Restaura la energía de tus Bit Town Monsters y consulta vuestro nivel de afinidad histórica."
  },
  {
    id: "gym",
    name: "GIMNASIO NEÓN",
    x: 20, y: 9, w: 6, h: 3,
    roof1: "#c026d3", roof2: "#7e22ce", wall: "#3b0764",
    accent: "#f472b6", glow: "rgba(192, 38, 211, 0.5)",
    dialog: "GIMNASIO NEÓN · Líder actual: Sin asignar. Compite en torneos locales para reclamar la primera medalla de temporada."
  },
  {
    id: "res1",
    name: "TORRE NORTE",
    x: 3, y: 9, w: 4, h: 3,
    roof1: "#475569", roof2: "#334155", wall: "#1e293b",
    accent: "#38bdf8", glow: "rgba(56, 189, 248, 0.3)",
    dialog: "Torre Residencial Norte. Los ciudadanos de este bloque valoran las inversiones en parques y energía limpia."
  },
  {
    id: "res2",
    name: "TORRE SUR",
    x: 3, y: 19, w: 4, h: 3,
    roof1: "#475569", roof2: "#334155", wall: "#1e293b",
    accent: "#f59e0b", glow: "rgba(245, 158, 11, 0.3)",
    dialog: "Torre Residencial Sur. Cerca del canal energético; muchos entrenadores novatos viven aquí."
  },
  {
    id: "res3",
    name: "TORRE ESTE",
    x: 21, y: 15, w: 4, h: 3,
    roof1: "#475569", roof2: "#334155", wall: "#1e293b",
    accent: "#38bdf8", glow: "rgba(56, 189, 248, 0.3)",
    dialog: "Módulo Residencial Este. Sus ventanas dan directamente a la Reserva Salvaje del sector."
  },
  {
    id: "res4",
    name: "MERCADO BIT",
    x: 11, y: 24, w: 5, h: 3,
    roof1: "#ea580c", roof2: "#9a3412", wall: "#431407",
    accent: "#fde047", glow: "rgba(234, 88, 12, 0.45)",
    dialog: "MERCADO BIT · Próximamente podrás comprar cápsulas de captura, módulos de vínculo y objetos de temporada."
  }
];

// Generación estructurada del terreno 30x30
const terrain = Array.from({ length: MAP_SIZE }, () => Array(MAP_SIZE).fill("."));
const buildingAt = Array.from({ length: MAP_SIZE }, () => Array(MAP_SIZE).fill(null));
const lamps = [];
const trees = [];

function initWorld() {
  // Muro perimetral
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
  // Avenida horizontal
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

  // Canales energéticos de agua
  for (let y = 15; y <= 17; y++) {
    for (let x = 2; x <= 7; x++) terrain[y][x] = "~";
  }
  for (let y = 24; y <= 27; y++) {
    for (let x = 2; x <= 8; x++) terrain[y][x] = "~";
  }

  // Registrar edificios en la rejilla de colisión
  for (const b of BUILDINGS) {
    for (let y = b.y; y < b.y + b.h; y++) {
      for (let x = b.x; x < b.x + b.w; x++) {
        buildingAt[y][x] = b;
      }
    }
  }

  // Farolas neón
  const lampCoords = [
    [10, 6], [17, 6], [10, 11], [17, 11],
    [10, 16], [17, 16], [10, 22], [17, 22],
    [19, 12], [26, 12], [8, 12]
  ];
  for (const [lx, ly] of lampCoords) {
    terrain[ly][lx] = "P";
    lamps.push({ x: lx, y: ly });
  }

  // Árboles bio-lumínicos
  const treeCoords = [
    [9, 2], [9, 4], [18, 2], [18, 4], [27, 2], [27, 5],
    [8, 9], [8, 11], [18, 9], [27, 9],
    [8, 16], [8, 18], [18, 16], [18, 19],
    [9, 24], [17, 24], [17, 27], [10, 27]
  ];
  for (const [tx, ty] of treeCoords) {
    if (!buildingAt[ty][tx] && terrain[ty][tx] === ".") {
      terrain[ty][tx] = "T";
      trees.push({ x: tx, y: ty });
    }
  }
}

// Partículas ambientales (luciérnagas de datos)
const particles = Array.from({ length: 28 }, () => ({
  x: Math.random() * MAP_SIZE * TILE,
  y: Math.random() * MAP_SIZE * TILE,
  vx: (Math.random() - 0.5) * 0.25,
  vy: -0.15 - Math.random() * 0.25,
  size: 1.5 + Math.random() * 2,
  color: Math.random() > 0.4 ? "#38bdf8" : "#34d399",
  phase: Math.random() * Math.PI * 2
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
    showDialog("Farola inteligente de Bit Town: regula la energía del distrito según la hora y la temporada.");
  }
}

function update(dt) {
  // Movimiento suave interpolado
  if (player.moving) {
    player.moveProgress += dt * MOVE_SPEED;
    player.walkCycle += dt * 0.015;

    if (player.moveProgress >= 1) {
      player.moving = false;
      player.moveProgress = 0;
      player.px = player.x * TILE;
      player.py = player.y * TILE;
      updateHUD();

      // Encuentro salvaje en bio-hierba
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

  // Cámara con seguimiento suave (lerp)
  const targetCamX = player.px + TILE / 2;
  const targetCamY = player.py + TILE / 2;
  camera.x += (targetCamX - camera.x) * Math.min(1, dt * 0.012);
  camera.y += (targetCamY - camera.y) * Math.min(1, dt * 0.012);

  // Actualizar partículas
  for (const p of particles) {
    p.x += p.vx * dt * 0.06;
    p.y += p.vy * dt * 0.06;
    if (p.y < 0) p.y = MAP_SIZE * TILE;
    if (p.x < 0) p.x = MAP_SIZE * TILE;
    if (p.x > MAP_SIZE * TILE) p.x = 0;
  }
}

function drawGroundTile(x, y, type, t) {
  const px = x * TILE;
  const py = y * TILE;

  if (type === "." || type === "T" || type === "P") {
    // Asfalto oscuro con textura sutil
    ctx.fillStyle = (x + y) % 2 === 0 ? "#111827" : "#131c2e";
    ctx.fillRect(px, py, TILE, TILE);
    ctx.fillStyle = "rgba(255,255,255,0.025)";
    ctx.fillRect(px + 6, py + 6, 4, 4);
    ctx.fillRect(px + 28, py + 26, 3, 3);
  } else if (type === ",") {
    // Avenida / Plaza con baldosas claras y línea guía neón
    const grad = ctx.createLinearGradient(px, py, px + TILE, py + TILE);
    grad.addColorStop(0, "#1e293b");
    grad.addColorStop(1, "#263449");
    ctx.fillStyle = grad;
    ctx.fillRect(px, py, TILE, TILE);
    ctx.strokeStyle = "rgba(148, 163, 184, 0.12)";
    ctx.strokeRect(px + 0.5, py + 0.5, TILE - 1, TILE - 1);

    // Bordillo luminoso si linda con asfalto
    ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
    if (terrain[y]?.[x - 1] === ".") ctx.fillRect(px, py, 3, TILE);
    if (terrain[y]?.[x + 1] === ".") ctx.fillRect(px + TILE - 3, py, 3, TILE);
    if (terrain[y - 1]?.[x] === ".") ctx.fillRect(px, py, TILE, 3);
    if (terrain[y + 1]?.[x] === ".") ctx.fillRect(px, py + TILE - 3, TILE, 3);
  } else if (type === "G") {
    // Reserva salvaje (bio-hierba en capas)
    const grad = ctx.createLinearGradient(px, py, px, py + TILE);
    grad.addColorStop(0, "#064e3b");
    grad.addColorStop(1, "#043f30");
    ctx.fillStyle = grad;
    ctx.fillRect(px, py, TILE, TILE);

    const sway = Math.sin(t * 0.0028 + x * 0.9 + y * 0.5) * 2;
    ctx.fillStyle = "#10b981";
    ctx.beginPath();
    ctx.moveTo(px + 8, py + 22);
    ctx.lineTo(px + 11 + sway, py + 8);
    ctx.lineTo(px + 14, py + 22);
    ctx.moveTo(px + 26, py + 34);
    ctx.lineTo(px + 29 - sway, py + 18);
    ctx.lineTo(px + 32, py + 34);
    ctx.fill();

    ctx.fillStyle = "#34d399";
    ctx.beginPath();
    ctx.moveTo(px + 18, py + 28);
    ctx.lineTo(px + 20 + sway, py + 14);
    ctx.lineTo(px + 22, py + 28);
    ctx.fill();
  } else if (type === "~") {
    // Canal de agua energético con reflejos
    const grad = ctx.createLinearGradient(px, py, px + TILE, py + TILE);
    grad.addColorStop(0, "#0284c7");
    grad.addColorStop(1, "#0c4a6e");
    ctx.fillStyle = grad;
    ctx.fillRect(px, py, TILE, TILE);

    const w1 = Math.sin(t * 0.003 + x + y) * 4;
    ctx.fillStyle = "rgba(186, 230, 253, 0.45)";
    ctx.fillRect(px + 8 + w1, py + 12, 16, 2.5);
    ctx.fillRect(px + 16 - w1, py + 28, 14, 2.5);

    // Borde del canal
    ctx.fillStyle = "#334155";
    if (terrain[y - 1]?.[x] !== "~") ctx.fillRect(px, py, TILE, 4);
    if (terrain[y + 1]?.[x] !== "~") ctx.fillRect(px, py + TILE - 4, TILE, 4);
  } else if (type === "#") {
    // Muro perimetral con relieve
    const grad = ctx.createLinearGradient(px, py, px, py + TILE);
    grad.addColorStop(0, "#334155");
    grad.addColorStop(1, "#0f172a");
    ctx.fillStyle = grad;
    ctx.fillRect(px, py, TILE, TILE);
    ctx.fillStyle = "#0ea5e9";
    ctx.fillRect(px + 4, py + TILE - 5, TILE - 8, 2);
  }
}

function drawBuilding(b, t) {
  const px = b.x * TILE;
  const py = b.y * TILE;
  const pw = b.w * TILE;
  const ph = b.h * TILE;
  const roofH = Math.floor(ph * 0.52);
  const wallH = ph - roofH;

  // 1. Sombra proyectada en el suelo
  ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
  ctx.beginPath();
  ctx.roundRect(px + 10, py + 12, pw + 6, ph + 6, 8);
  ctx.fill();

  // 2. Fachada frontal (volumen 2.5D)
  const wallGrad = ctx.createLinearGradient(px, py + roofH, px, py + ph);
  wallGrad.addColorStop(0, b.wall);
  wallGrad.addColorStop(1, "#090d16");
  ctx.fillStyle = wallGrad;
  ctx.beginPath();
  ctx.roundRect(px, py + roofH - 4, pw, wallH + 4, [0, 0, 6, 6]);
  ctx.fill();

  // Ventanas iluminadas en la fachada
  const winCount = Math.max(2, b.w - 1);
  const winGap = pw / (winCount + 1);
  for (let i = 1; i <= winCount; i++) {
    const wx = px + i * winGap - 8;
    const wy = py + roofH + 10;
    // Dejar hueco para la puerta central
    if (Math.abs(wx + 8 - (px + pw / 2)) < 22) continue;
    ctx.fillStyle = "rgba(56, 189, 248, 0.75)";
    ctx.fillRect(wx, wy, 16, 14);
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    ctx.fillRect(wx + 2, wy + 2, 12, 4);
  }

  // Puerta automática iluminada en el centro
  const doorW = 28;
  const doorH = 26;
  const doorX = px + pw / 2 - doorW / 2;
  const doorY = py + ph - doorH;
  const doorGrad = ctx.createLinearGradient(doorX, doorY, doorX, doorY + doorH);
  doorGrad.addColorStop(0, b.accent);
  doorGrad.addColorStop(1, "#0f172a");
  ctx.fillStyle = doorGrad;
  ctx.beginPath();
  ctx.roundRect(doorX, doorY, doorW, doorH, [5, 5, 0, 0]);
  ctx.fill();
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(doorX + 1, doorY + 1, doorW - 2, doorH - 2);
  ctx.lineWidth = 1;

  // 3. Tejado con perspectiva y borde neón
  const roofGrad = ctx.createLinearGradient(px, py - 10, px, py + roofH);
  roofGrad.addColorStop(0, b.roof1);
  roofGrad.addColorStop(1, b.roof2);
  ctx.fillStyle = roofGrad;
  ctx.beginPath();
  ctx.roundRect(px - 3, py - 10, pw + 6, roofH + 10, 8);
  ctx.fill();

  // Marco interior del tejado (paneles/claraboyas)
  ctx.strokeStyle = b.accent;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(px + 3, py - 4, pw - 6, roofH - 2, 5);
  ctx.stroke();
  ctx.lineWidth = 1;

  // Detalle energético pulsante en el techo
  const pulse = 0.55 + Math.sin(t * 0.004) * 0.25;
  ctx.fillStyle = b.accent;
  ctx.globalAlpha = pulse;
  ctx.fillRect(px + 14, py + 4, pw - 28, 4);
  ctx.globalAlpha = 1;

  // Letrero luminoso
  ctx.font = "bold 11px system-ui";
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(b.name, px + pw / 2, py + roofH - 12);
}

function drawTree(tx, ty, t) {
  const cx = tx * TILE + TILE / 2;
  const cy = ty * TILE + TILE / 2;
  const sway = Math.sin(t * 0.002 + tx) * 1.2;

  // Sombra
  ctx.fillStyle = "rgba(0,0,0,0.4)";
  ctx.beginPath();
  ctx.ellipse(cx + 3, cy + 14, 15, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tronco
  ctx.fillStyle = "#5c3a21";
  ctx.fillRect(cx - 4, cy + 2, 8, 14);

  // Copa multicapa
  const grad = ctx.createRadialGradient(cx - 4 + sway, cy - 10, 3, cx + sway, cy - 4, 20);
  grad.addColorStop(0, "#4ade80");
  grad.addColorStop(0.65, "#059669");
  grad.addColorStop(1, "#064e3b");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(cx + sway, cy - 6, 17, 0, Math.PI * 2);
  ctx.fill();

  // Destellos bio-lumínicos
  ctx.fillStyle = "#a7f3d0";
  ctx.beginPath();
  ctx.arc(cx - 6 + sway, cy - 10, 2.2, 0, Math.PI * 2);
  ctx.arc(cx + 7 + sway, cy - 4, 1.8, 0, Math.PI * 2);
  ctx.fill();
}

function drawLamp(lx, ly) {
  const cx = lx * TILE + TILE / 2;
  const cy = ly * TILE + TILE / 2;

  // Base y poste metálico
  ctx.fillStyle = "#475569";
  ctx.fillRect(cx - 2.5, cy - 18, 5, 32);
  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(cx - 5, cy + 10, 10, 5);

  // Foco neón superior
  ctx.fillStyle = "#38bdf8";
  ctx.beginPath();
  ctx.arc(cx, cy - 19, 4.5, 0, Math.PI * 2);
  ctx.fill();
}

function drawPlayer() {
  const cx = player.px + TILE / 2;
  const cy = player.py + TILE / 2;
  const swing = player.moving ? Math.sin(player.walkCycle * 2) * 3.5 : 0;
  const bob = player.moving ? Math.abs(Math.sin(player.walkCycle * 2)) * 2 : 0;

  // Sombra
  ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
  ctx.beginPath();
  ctx.ellipse(cx, cy + 16, 11, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Piernas y calzado
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(cx - 6, cy + 5 + swing * 0.5, 4.5, 10);
  ctx.fillRect(cx + 1.5, cy + 5 - swing * 0.5, 4.5, 10);
  ctx.fillStyle = "#e2e8f0"; // Zapatillas
  ctx.fillRect(cx - 6.5, cy + 13 + swing * 0.5, 5.5, 3);
  ctx.fillRect(cx + 1, cy + 13 - swing * 0.5, 5.5, 3);

  // Mochila futurista (visible si mira arriba o de lado)
  if (player.dir !== "down") {
    ctx.fillStyle = "#0f172a";
    const bx = player.dir === "left" ? cx + 4 : player.dir === "right" ? cx - 10 : cx - 6;
    ctx.beginPath();
    ctx.roundRect(bx, cy - 6 - bob, 12, 12, 3);
    ctx.fill();
    ctx.fillStyle = "#00f0ff";
    ctx.fillRect(bx + 3, cy - 3 - bob, 6, 2);
  }

  // Chaqueta con degradado
  const jacket = ctx.createLinearGradient(cx - 9, cy - 6 - bob, cx + 9, cy + 8 - bob);
  jacket.addColorStop(0, "#00f0ff");
  jacket.addColorStop(1, "#1d4ed8");
  ctx.fillStyle = jacket;
  ctx.beginPath();
  ctx.roundRect(cx - 8.5, cy - 6 - bob, 17, 13, 4);
  ctx.fill();

  // Detalle interior camiseta
  if (player.dir === "down") {
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(cx - 2.5, cy - 5 - bob, 5, 11);
  }

  // Brazos animados
  ctx.fillStyle = "#0284c7";
  ctx.fillRect(cx - 11.5, cy - 4 - bob - swing * 0.6, 3.5, 9);
  ctx.fillRect(cx + 8, cy - 4 - bob + swing * 0.6, 3.5, 9);

  // Cabeza
  ctx.fillStyle = "#f5c6a5";
  ctx.beginPath();
  ctx.arc(cx, cy - 13 - bob, 8.2, 0, Math.PI * 2);
  ctx.fill();

  // Pelo estilizado
  ctx.fillStyle = "#1e1b4b";
  ctx.beginPath();
  ctx.arc(cx, cy - 15 - bob, 8.6, Math.PI * 0.95, Math.PI * 2.05);
  ctx.fill();
  ctx.fillRect(cx - 8.5, cy - 17 - bob, 17, 4);

  // Ojos según dirección
  ctx.fillStyle = "#0f172a";
  if (player.dir === "down") {
    ctx.fillRect(cx - 4, cy - 12.5 - bob, 2.2, 3);
    ctx.fillRect(cx + 1.8, cy - 12.5 - bob, 2.2, 3);
  } else if (player.dir === "left") {
    ctx.fillRect(cx - 6, cy - 12.5 - bob, 2.2, 3);
  } else if (player.dir === "right") {
    ctx.fillRect(cx + 3.8, cy - 12.5 - bob, 2.2, 3);
  }
}

function drawLighting() {
  // Halos de luz de farolas
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (const l of lamps) {
    const cx = l.x * TILE + TILE / 2;
    const cy = l.y * TILE + TILE / 2 - 14;
    const rad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 78);
    rad.addColorStop(0, "rgba(56, 189, 248, 0.24)");
    rad.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(cx, cy, 78, 0, Math.PI * 2);
    ctx.fill();
  }

  // Partículas luminosas
  for (const p of particles) {
    ctx.fillStyle = p.color;
    ctx.globalAlpha = 0.5;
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

  if (worldSize > canvas.width) {
    camX = Math.min(0, Math.max(canvas.width - worldSize, camX));
  }
  if (worldSize > canvas.height) {
    camY = Math.min(0, Math.max(canvas.height - worldSize, camY));
  }

  ctx.save();
  ctx.translate(camX, camY);

  // 1. Terreno visible
  const startX = Math.max(0, Math.floor(-camX / TILE));
  const endX = Math.min(MAP_SIZE - 1, Math.ceil((canvas.width - camX) / TILE));
  const startY = Math.max(0, Math.floor(-camY / TILE));
  const endY = Math.min(MAP_SIZE - 1, Math.ceil((canvas.height - camY) / TILE));

  for (let y = startY; y <= endY; y++) {
    for (let x = startX; x <= endX; x++) {
      drawGroundTile(x, y, terrain[y][x], t);
    }
  }

  // 2. Objetos con orden de profundidad (Y-sorting)
  const renderables = [];
  for (const b of BUILDINGS) {
    renderables.push({ sortY: (b.y + b.h) * TILE, draw: () => drawBuilding(b, t) });
  }
  for (const tr of trees) {
    renderables.push({ sortY: (tr.y + 0.9) * TILE, draw: () => drawTree(tr.x, tr.y, t) });
  }
  for (const l of lamps) {
    renderables.push({ sortY: (l.y + 0.85) * TILE, draw: () => drawLamp(l.x, l.y) });
  }
  renderables.push({ sortY: player.py + TILE * 0.92, draw: () => drawPlayer() });

  renderables.sort((a, b) => a.sortY - b.sortY);
  for (const item of renderables) item.draw();

  // 3. Iluminación y partículas
  drawLighting();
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

// Teclado PC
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

initWorld();
updateHUD();
resizeCanvas();
requestAnimationFrame(render);
