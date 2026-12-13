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

const TILE = 44;
const MAP_SIZE = 30;
const MOVE_SPEED = 0.008;
const SAVE_KEY = "bit_town_monsters_save_v1";

const WILD_MONSTERS = [
  { id: "voltix", name: "Voltix", type: "Eléctrico/Cyber" },
  { id: "neoflora", name: "Neoflora", type: "Bio/Luz" },
  { id: "ferrobit", name: "Ferrobit", type: "Acero/Núcleo" },
  { id: "pyrocore", name: "Pyrocore", type: "Plasma/Fuego" },
  { id: "aqualink", name: "Aqualink", type: "Hidro/Datos" }
];

// Estado del jugador y progreso (se guarda en localStorage)
const gameState = {
  trainerName: "Entrenador #001",
  credits: 500,
  medals: 0,
  season: "Año 1 · Temporada 1",
  team: [
    { name: "Voltix", type: "Eléctrico/Cyber", level: 5, hp: 24, maxHp: 24, bond: 18 }
  ],
  bag: [
    { name: "Bit-Cápsula", qty: 5, desc: "Captura criaturas salvajes" },
    { name: "Chip de Vínculo", qty: 2, desc: "+10% afinidad con tu compañero" },
    { name: "Nano-Poción", qty: 3, desc: "Restaura 20 HP en combate" }
  ],
  seen: ["Voltix"]
};

// Edificios Cyberpunk 2.5D con hologramas y perfiles de neón
const BUILDINGS = [
  {
    id: "ayto",
    name: "AYUNTAMIENTO",
    holo: "crown",
    x: 11, y: 2, w: 6, h: 3, height: 38,
    roof1: "#1e3a8a", roof2: "#0f172a",
    wall1: "#1e293b", wall2: "#090d1a",
    neon: "#00f0ff", secondary: "#facc15",
    glowRGB: "0, 240, 255",
    dialog: "AYUNTAMIENTO CYBER DE BIT TOWN · Año 1, Temporada 1. Alcalde: Vacante. Aquí se deciden leyes, impuestos y el futuro energético de la ciudad."
  },
  {
    id: "lab",
    name: "CENTRO VÍNCULO",
    holo: "helix",
    x: 21, y: 3, w: 5, h: 3, height: 32,
    roof1: "#115e59", roof2: "#042f2e",
    wall1: "#134e4a", wall2: "#061a1c",
    neon: "#2dd4bf", secondary: "#38bdf8",
    glowRGB: "45, 212, 191",
    dialog: "CENTRO DE VÍNCULO · Restaura los núcleos de tus Bit Town Monsters y analiza vuestra sincronización histórica."
  },
  {
    id: "gym",
    name: "GIMNASIO NEÓN",
    holo: "ring",
    x: 20, y: 9, w: 6, h: 3, height: 36,
    roof1: "#701a75", roof2: "#2e1065",
    wall1: "#3b0764", wall2: "#120524",
    neon: "#f43f5e", secondary: "#e879f9",
    glowRGB: "244, 63, 94",
    dialog: "GIMNASIO NEÓN · Líder actual: Sin asignar. Compite bajo los focos de plasma para reclamar la primera medalla de temporada."
  },
  {
    id: "res1",
    name: "TORRE NORTE",
    holo: "antenna",
    x: 3, y: 9, w: 4, h: 3, height: 42,
    roof1: "#1e293b", roof2: "#0f172a",
    wall1: "#1e293b", wall2: "#0b1120",
    neon: "#38bdf8", secondary: "#818cf8",
    glowRGB: "56, 189, 248",
    dialog: "Torre Residencial Norte. Bloques de apartamentos con energía solar y terrazas holográficas."
  },
  {
    id: "res2",
    name: "TORRE SUR",
    holo: "antenna",
    x: 3, y: 19, w: 4, h: 3, height: 40,
    roof1: "#451a03", roof2: "#1c1917",
    wall1: "#292524", wall2: "#0c0a09",
    neon: "#fb923c", secondary: "#facc15",
    glowRGB: "251, 146, 60",
    dialog: "Torre Residencial Sur. Sus residentes dominan las vistas al canal energético."
  },
  {
    id: "res3",
    name: "TORRE ESTE",
    holo: "antenna",
    x: 21, y: 15, w: 4, h: 3, height: 38,
    roof1: "#312e81", roof2: "#0f172a",
    wall1: "#1e1b4b", wall2: "#09081c",
    neon: "#a855f7", secondary: "#38bdf8",
    glowRGB: "168, 85, 247",
    dialog: "Módulo Residencial Este. Punto de observación favorito para avistar Bit Town Monsters en la reserva."
  },
  {
    id: "market",
    name: "MERCADO BIT",
    holo: "diamond",
    x: 11, y: 24, w: 5, h: 3, height: 30,
    roof1: "#7c2d12", roof2: "#290e06",
    wall1: "#431407", wall2: "#140804",
    neon: "#facc15", secondary: "#fb923c",
    glowRGB: "250, 204, 21",
    dialog: "MERCADO BIT · Bazar nocturno de cápsulas de captura, chips de vínculo y reliquias de temporada."
  }
];

const TREE_SPECIES = [
  { name: "Cyber-Sakura", light: "#f9a8d4", mid: "#ec4899", dark: "#831843", glow: "236, 72, 153", node: "#fbcfe8" },
  { name: "Volt-Cian",    light: "#67e8f9", mid: "#06b6d4", dark: "#164e63", glow: "6, 182, 212",  node: "#cffafe" },
  { name: "Bio-Esmeralda",light: "#86efac", mid: "#10b981", dark: "#064e3b", glow: "16, 185, 129", node: "#d1fae5" },
  { name: "Ámbar Solar",  light: "#fde047", mid: "#f59e0b", dark: "#78350f", glow: "245, 158, 11", node: "#fef9c3" }
];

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
  patterns.asphalt = createNoiseTexture("#0d1322", [
    { color: "rgba(56, 189, 248, 0.04)", count: 35, w: 2, h: 2 },
    { color: "rgba(255, 255, 255, 0.03)", count: 35, w: 2, h: 2 },
    { color: "rgba(0, 0, 0, 0.25)", count: 50, w: 2, h: 2 }
  ]);
  patterns.plaza = createNoiseTexture("#141e33", [
    { color: "rgba(125, 211, 252, 0.06)", count: 28, w: 3, h: 3 },
    { color: "rgba(0, 0, 0, 0.2)", count: 30, w: 2, h: 2 }
  ]);
  patterns.grass = createNoiseTexture("#052e2b", [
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

  for (let y = 5; y <= 23; y++) {
    for (let x = 10; x <= 17; x++) terrain[y][x] = ",";
  }
  for (let y = 13; y <= 14; y++) {
    for (let x = 1; x <= 28; x++) terrain[y][x] = ",";
  }

  for (let y = 1; y <= 7; y++) {
    for (let x = 1; x <= 8 - Math.floor(y / 2); x++) terrain[y][x] = "G";
  }

  for (let y = 19; y <= 28; y++) {
    for (let x = 19 + Math.max(0, 23 - y); x <= 28; x++) terrain[y][x] = "G";
  }

  for (let y = 15; y <= 17; y++) {
    for (let x = 2; x <= 7; x++) terrain[y][x] = "~";
  }
  for (let y = 24; y <= 27; y++) {
    for (let x = 2; x <= 8; x++) terrain[y][x] = "~";
  }

  for (const b of BUILDINGS) {
    for (let y = b.y; y < b.y + b.h; y++) {
      for (let x = b.x; x < b.x + b.w; x++) {
        buildingAt[y][x] = b;
      }
    }
  }

  for (let y = 1; y < MAP_SIZE - 1; y++) {
    for (let x = 1; x < MAP_SIZE - 1; x++) {
      if (terrain[y][x] === "G" && Math.random() < 0.32) {
        flowers.push({
          x: x * TILE + 8 + Math.random() * 28,
          y: y * TILE + 8 + Math.random() * 28,
          color: ["#f472b6", "#22d3ee", "#a3e635", "#c084fc"][Math.floor(Math.random() * 4)],
          phase: Math.random() * Math.PI * 2
        });
      }
      if ((terrain[y][x] === "." || terrain[y][x] === ",") && !buildingAt[y][x] && Math.random() < 0.05) {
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

  const lampCoords = [
    [10, 6, "0, 240, 255"], [17, 6, "236, 72, 153"],
    [10, 11, "236, 72, 153"], [17, 11, "0, 240, 255"],
    [10, 16, "0, 240, 255"], [17, 16, "236, 72, 153"],
    [10, 22, "250, 204, 21"], [17, 22, "0, 240, 255"],
    [19, 12, "244, 63, 94"], [26, 12, "45, 212, 191"],
    [8, 12, "56, 189, 248"], [19, 6, "45, 212, 191"]
  ];
  for (const [lx, ly, rgb] of lampCoords) {
    terrain[ly][lx] = "P";
    lamps.push({ x: lx, y: ly, rgb });
  }

  const treeCoords = [
    [9, 2, 0], [9, 4, 1], [18, 2, 0], [18, 4, 2], [27, 2, 1], [27, 5, 0],
    [8, 9, 3], [8, 11, 0], [18, 9, 1], [27, 9, 0], [27, 12, 2],
    [8, 16, 1], [8, 18, 0], [18, 16, 3], [18, 19, 2],
    [9, 24, 0], [17, 24, 3], [17, 27, 1], [10, 27, 2], [1, 11, 0], [2, 22, 3]
  ];
  for (const [tx, ty, spIdx] of treeCoords) {
    if (!buildingAt[ty][tx] && terrain[ty][tx] === ".") {
      terrain[ty][tx] = "T";
      trees.push({ x: tx, y: ty, species: TREE_SPECIES[spIdx] });
    }
  }
}

const particles = Array.from({ length: 42 }, () => ({
  x: Math.random() * MAP_SIZE * TILE,
  y: Math.random() * MAP_SIZE * TILE,
  vx: (Math.random() - 0.5) * 0.28,
  vy: -0.18 - Math.random() * 0.28,
  size: 1.6 + Math.random() * 2.2,
  color: ["#00f0ff", "#f472b6", "#34d399", "#facc15"][Math.floor(Math.random() * 4)]
}));

const rain = Array.from({ length: 48 }, () => ({
  x: Math.random() * 1200,
  y: Math.random() * 800,
  len: 10 + Math.random() * 12,
  speed: 0.45 + Math.random() * 0.35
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

const camera = { x: 13 * TILE, y: 12 * TILE };
let isDialogOpen = false;
let isMenuOpen = false;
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
      player.x = data.x;
      player.y = data.y;
      player.fromX = data.x;
      player.fromY = data.y;
      player.px = data.x * TILE;
      player.py = data.y * TILE;
      player.dir = data.dir || "down";
      camera.x = player.px + TILE / 2;
      camera.y = player.py + TILE / 2;
    }
    if (data.gameState) {
      Object.assign(gameState, data.gameState);
    }
  } catch (_) {}
}

function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      x: player.x,
      y: player.y,
      dir: player.dir,
      gameState
    }));
    return true;
  } catch (_) {
    return false;
  }
}

// --- SISTEMA DE MENÚ START ---
function toggleStartMenu() {
  if (isDialogOpen) return;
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
  menuItems.forEach((item, idx) => {
    item.classList.toggle("active", idx === menuIndex);
  });
  const activeItem = menuItems[menuIndex];
  activeItem.scrollIntoView({ block: "nearest" });
  renderMenuDetail(activeItem.dataset.action);
}

function navigateMenu(dir) {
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
    const rows = WILD_MONSTERS.map((m, i) => {
      const seen = gameState.seen.includes(m.name);
      return `<div class="detail-row"><span>#${String(i + 1).padStart(3, "0")} ${seen ? m.name : "???"}</span><span style="color:${seen ? "#34d399" : "#64748b"}">${seen ? m.type : "No avistado"}</span></div>`;
    }).join("");
    menuDetailEl.innerHTML = `<div class="detail-title">Bit-Dex · ${gameState.seen.length}/${WILD_MONSTERS.length}</div><div class="detail-card">${rows}</div>`;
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
        <div class="detail-row"><span>Hábitat</span><span style="color:#34d399">Estable</span></div>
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
  if (action === "save") {
    const ok = saveGame();
    closeStartMenu();
    showDialog(ok ? "Partida guardada correctamente en la memoria de Bit-OS." : "No se pudo guardar la partida en este navegador.");
  } else if (action === "close") {
    closeStartMenu();
  } else {
    renderMenuDetail(action);
  }
}

// --- MOTOR DEL JUEGO ---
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
  if (t === "G") zoneNameEl.textContent = "Reserva Bio-Salvaje";
  else if (t === ",") zoneNameEl.textContent = "Avenida Neón";
  else zoneNameEl.textContent = "Distrito Bit Town";
}

function startStep(dir) {
  if (isDialogOpen || isMenuOpen || player.moving) return;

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
  if (isMenuOpen) {
    executeMenuAction();
    return;
  }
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
    const tr = trees.find(item => item.x === fx && item.y === fy);
    const sp = tr ? tr.species.name : "bio-lumínico";
    showDialog(`Árbol ${sp}: bioingeniería de Bit Town que purifica la atmósfera y genera luz ambiental.`);
  } else if (tile === "P") {
    showDialog("Farola de plasma de Bit Town: alimentada por la red central del Ayuntamiento.");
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
        if (!gameState.seen.includes(m.name)) gameState.seen.push(m.name);
        showDialog(`¡Un ${m.name} salvaje (${m.type}) emergió entre las esporas de neón! Registrado en tu Bit-Dex.`);
      } else if (heldDir && !isMenuOpen) {
        startStep(heldDir);
      }
    } else {
      const t = player.moveProgress;
      player.px = (player.fromX + (player.x - player.fromX) * t) * TILE;
      player.py = (player.fromY + (player.y - player.fromY) * t) * TILE;
    }
  } else if (heldDir && !isDialogOpen && !isMenuOpen) {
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

  for (const r of rain) {
    r.y += r.speed * dt;
    r.x -= r.speed * dt * 0.18;
    if (r.y > canvas.height + 20) {
      r.y = -20;
      r.x = Math.random() * (canvas.width + 120);
    }
  }
}

function drawGroundTile(x, y, type, t) {
  const px = x * TILE;
  const py = y * TILE;

  if (type === "." || type === "T" || type === "P") {
    ctx.fillStyle = patterns.asphalt;
    ctx.fillRect(px, py, TILE, TILE);

    if (y === 12 && x % 2 === 0 && x > 1 && x < 28) {
      ctx.fillStyle = "rgba(0, 240, 255, 0.22)";
      ctx.fillRect(px + 10, py + TILE - 3, 24, 2);
    }
  } else if (type === ",") {
    ctx.fillStyle = patterns.plaza;
    ctx.fillRect(px, py, TILE, TILE);

    ctx.strokeStyle = "rgba(56, 189, 248, 0.09)";
    ctx.strokeRect(px + 0.5, py + 0.5, TILE - 1, TILE - 1);

    const pulse = 0.28 + Math.sin(t * 0.004 - y * 0.45) * 0.18;
    if (x === 13 || x === 14) {
      ctx.fillStyle = `rgba(0, 240, 255, ${pulse})`;
      ctx.fillRect(px + (x === 13 ? TILE - 2 : 0), py, 2, TILE);
    }
    if (y === 13 || y === 14) {
      ctx.fillStyle = `rgba(236, 72, 153, ${pulse * 0.85})`;
      ctx.fillRect(px, py + (y === 13 ? TILE - 2 : 0), TILE, 2);
    }

    if (terrain[y]?.[x - 1] === ".") {
      ctx.fillStyle = "rgba(0, 240, 255, 0.55)";
      ctx.fillRect(px, py, 2.5, TILE);
    }
    if (terrain[y]?.[x + 1] === ".") {
      ctx.fillStyle = "rgba(236, 72, 153, 0.55)";
      ctx.fillRect(px + TILE - 2.5, py, 2.5, TILE);
    }
    if (terrain[y - 1]?.[x] === ".") {
      ctx.fillStyle = "rgba(0, 240, 255, 0.45)";
      ctx.fillRect(px, py, TILE, 2.5);
    }
    if (terrain[y + 1]?.[x] === ".") {
      ctx.fillStyle = "rgba(236, 72, 153, 0.45)";
      ctx.fillRect(px, py + TILE - 2.5, TILE, 2.5);
    }

    if ((x === 10 || x === 17) && (y === 13 || y === 14)) {
      ctx.fillStyle = "rgba(0, 240, 255, 0.35)";
      for (let i = 4; i < TILE - 4; i += 10) {
        ctx.fillRect(px + 6, py + i, TILE - 12, 4);
      }
    }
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

  const beam = ctx.createLinearGradient(cx, cy + 16, cx, hy - 14);
  beam.addColorStop(0, `rgba(${b.glowRGB}, 0.45)`);
  beam.addColorStop(1, `rgba(${b.glowRGB}, 0)`);
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(cx - 10, cy + 16);
  ctx.lineTo(cx + 10, cy + 16);
  ctx.lineTo(cx + 26, hy - 16);
  ctx.lineTo(cx - 26, hy - 16);
  ctx.closePath();
  ctx.fill();

  if (b.holo === "crown") {
    ctx.beginPath();
    ctx.moveTo(cx - 14, hy + 4);
    ctx.lineTo(cx - 11, hy - 8);
    ctx.lineTo(cx - 4, hy - 1);
    ctx.lineTo(cx, hy - 12);
    ctx.lineTo(cx + 4, hy - 1);
    ctx.lineTo(cx + 11, hy - 8);
    ctx.lineTo(cx + 14, hy + 4);
    ctx.closePath();
    ctx.stroke();
  } else if (b.holo === "ring") {
    const r = 11 + Math.sin(t * 0.005) * 2;
    ctx.beginPath();
    ctx.ellipse(cx, hy - 2, r + 4, r * 0.55, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = b.secondary;
    ctx.beginPath();
    ctx.arc(cx, hy - 2, 5, 0, Math.PI * 2);
    ctx.stroke();
  } else if (b.holo === "helix") {
    for (let i = -1; i <= 1; i++) {
      const ox = Math.sin(t * 0.005 + i) * 9;
      ctx.fillStyle = i % 2 === 0 ? b.neon : b.secondary;
      ctx.beginPath();
      ctx.arc(cx + ox, hy - 2 + i * 6, 3, 0, Math.PI * 2);
      ctx.arc(cx - ox, hy - 2 + i * 6, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (b.holo === "diamond") {
    ctx.beginPath();
    ctx.moveTo(cx, hy - 12);
    ctx.lineTo(cx + 11, hy - 2);
    ctx.lineTo(cx, hy + 8);
    ctx.lineTo(cx - 11, hy - 2);
    ctx.closePath();
    ctx.stroke();
  } else if (b.holo === "antenna") {
    ctx.strokeStyle = "#94a3b8";
    ctx.beginPath();
    ctx.moveTo(cx, cy + 14);
    ctx.lineTo(cx, cy - 6);
    ctx.stroke();
    ctx.fillStyle = b.neon;
    ctx.beginPath();
    ctx.arc(cx, cy - 7, 3 + Math.sin(t * 0.008) * 1, 0, Math.PI * 2);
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
      ctx.globalAlpha = 0.78;
      ctx.fillRect(wx, wy, 18, 13);
      ctx.globalAlpha = 0.35;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(wx + 2, wy + 2, 14, 3);
      ctx.globalAlpha = 1;
    }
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

  ctx.fillStyle = "rgba(4, 7, 18, 0.45)";
  ctx.beginPath();
  ctx.roundRect(px + 6, roofY + 8, pw - 12, roofH - 22, 5);
  ctx.fill();
  ctx.strokeStyle = b.secondary;
  ctx.globalAlpha = 0.45;
  ctx.stroke();
  ctx.globalAlpha = 1;

  const pulse = 0.82 + Math.sin(t * 0.005) * 0.18;
  ctx.fillStyle = "#050814";
  ctx.beginPath();
  ctx.roundRect(px + pw / 2 - 56, roofY + roofH - 17, 112, 16, 4);
  ctx.fill();
  ctx.strokeStyle = b.neon;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.lineWidth = 1;

  ctx.globalAlpha = pulse;
  ctx.font = "bold 10px system-ui";
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.fillText(b.name, px + pw / 2, roofY + roofH - 6);
  ctx.globalAlpha = 1;

  drawHoloSymbol(b, px + pw / 2, roofY + 14, t);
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

function drawPlayer() {
  const cx = player.px + TILE / 2;
  const cy = player.py + TILE / 2;
  const swing = player.moving ? Math.sin(player.walkCycle * 2) * 4 : 0;
  const bob = player.moving ? Math.abs(Math.sin(player.walkCycle * 2)) * 2.5 : 0;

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
  ctx.fillStyle = "#00f0ff";
  ctx.fillRect(cx - 6.8, cy + 15.5 + swing * 0.5, 6, 1.4);
  ctx.fillRect(cx + 0.8, cy + 15.5 - swing * 0.5, 6, 1.4);

  if (player.dir !== "down") {
    ctx.fillStyle = "#0f172a";
    const bx = player.dir === "left" ? cx + 4 : player.dir === "right" ? cx - 10 : cx - 6.5;
    ctx.beginPath();
    ctx.roundRect(bx, cy - 7 - bob, 13, 13, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f472b6";
    ctx.fillRect(bx + 3, cy - 4 - bob, 7, 3);
  }

  const jacket = ctx.createLinearGradient(cx - 9, cy - 8 - bob, cx + 9, cy + 8 - bob);
  jacket.addColorStop(0, "#1e293b");
  jacket.addColorStop(1, "#090d1a");
  ctx.fillStyle = jacket;
  ctx.beginPath();
  ctx.roundRect(cx - 9, cy - 7 - bob, 18, 14, 4.5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#00f0ff";
  ctx.fillRect(cx - 8, cy - 6 - bob, 16, 2);
  if (player.dir === "down") {
    ctx.fillStyle = "#f472b6";
    ctx.fillRect(cx - 2, cy - 4 - bob, 4, 10);
  }

  ctx.fillStyle = "#1e293b";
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

  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.arc(cx, cy - 16 - bob, 9, Math.PI * 0.92, Math.PI * 2.08);
  ctx.fill();
  ctx.fillRect(cx - 8.8, cy - 18 - bob, 17.6, 4.5);
  ctx.fillStyle = "#38bdf8";
  ctx.globalAlpha = 0.55;
  ctx.fillRect(cx - 5, cy - 22 - bob, 8, 2);
  ctx.globalAlpha = 1;

  ctx.fillStyle = "#00f0ff";
  if (player.dir === "down") {
    ctx.fillRect(cx - 6, cy - 13.5 - bob, 12, 3);
  } else if (player.dir === "left") {
    ctx.fillRect(cx - 8.2, cy - 13.5 - bob, 6, 3);
  } else if (player.dir === "right") {
    ctx.fillRect(cx + 2.2, cy - 13.5 - bob, 6, 3);
  }
  ctx.lineWidth = 1;
}

function drawBloomAndAtmosphere(t) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";

  for (const l of lamps) {
    const cx = l.x * TILE + TILE / 2;
    const cy = l.y * TILE + TILE / 2 - 18;
    const r = 92 + Math.sin(t * 0.003 + l.x) * 6;
    const rad = ctx.createRadialGradient(cx, cy, 4, cx, cy, r);
    rad.addColorStop(0, `rgba(${l.rgb}, 0.34)`);
    rad.addColorStop(0.5, `rgba(${l.rgb}, 0.11)`);
    rad.addColorStop(1, `rgba(${l.rgb}, 0)`);
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const b of BUILDINGS) {
    const cx = (b.x + b.w / 2) * TILE;
    const cy = (b.y + b.h / 2) * TILE - 10;
    const r = Math.max(b.w, b.h) * TILE * 0.75;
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
    const rad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 42);
    rad.addColorStop(0, `rgba(${tr.species.glow}, 0.24)`);
    rad.addColorStop(1, `rgba(${tr.species.glow}, 0)`);
    ctx.fillStyle = rad;
    ctx.beginPath();
    ctx.arc(cx, cy, 42, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const p of particles) {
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
  ctx.strokeStyle = "rgba(125, 211, 252, 0.16)";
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

  ctx.save();
  ctx.translate(camX, camY);

  const startX = Math.max(0, Math.floor(-camX / TILE));
  const endX = Math.min(MAP_SIZE - 1, Math.ceil((canvas.width - camX) / TILE));
  const startY = Math.max(0, Math.floor(-camY / TILE));
  const endY = Math.min(MAP_SIZE - 1, Math.ceil((canvas.height - camY) / TILE));

  for (let y = startY; y <= endY; y++) {
    for (let x = startX; x <= endX; x++) {
      drawGroundTile(x, y, terrain[y][x], t);
    }
  }

  for (const pd of puddles) {
    const g = ctx.createRadialGradient(pd.x, pd.y, 1, pd.x, pd.y, pd.rx);
    g.addColorStop(0, `rgba(${pd.color}, 0.24)`);
    g.addColorStop(1, "rgba(6, 12, 28, 0.45)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(pd.x, pd.y, pd.rx, pd.ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  for (const f of flowers) {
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
    renderables.push({ sortY: (b.y + b.h) * TILE, draw: () => drawBuilding(b, t) });
  }
  for (const tr of trees) {
    renderables.push({ sortY: (tr.y + 0.9) * TILE, draw: () => drawTree(tr, t) });
  }
  for (const l of lamps) {
    renderables.push({ sortY: (l.y + 0.85) * TILE, draw: () => drawLamp(l) });
  }
  renderables.push({ sortY: player.py + TILE * 0.92, draw: () => drawPlayer() });

  renderables.sort((a, b) => a.sortY - b.sortY);
  for (const item of renderables) item.draw();

  drawBloomAndAtmosphere(t);
  ctx.restore();

  drawScreenOverlay();

  requestAnimationFrame(render);
}

// --- CONTROLES TÁCTILES Y TECLADO ---
function setDir(dir, btn) {
  if (isMenuOpen) {
    navigateMenu(dir);
    return;
  }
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

btnStart.addEventListener("pointerdown", e => {
  e.preventDefault();
  toggleStartMenu();
});

document.getElementById("btn-a").addEventListener("pointerdown", e => {
  e.preventDefault();
  interact();
});

document.getElementById("btn-b").addEventListener("pointerdown", e => {
  e.preventDefault();
  if (isMenuOpen) closeStartMenu();
  else if (isDialogOpen) closeDialog();
});

// Tocar directamente las opciones del menú con el dedo
menuItems.forEach((item, idx) => {
  item.addEventListener("pointerdown", e => {
    e.preventDefault();
    menuIndex = idx;
    updateMenuSelection();
    if (item.dataset.action === "save" || item.dataset.action === "close") {
      executeMenuAction();
    }
  });
});

const keyToDir = {
  ArrowUp: "up", w: "up", W: "up",
  ArrowDown: "down", s: "down", S: "down",
  ArrowLeft: "left", a: "left", A: "left",
  ArrowRight: "right", d: "right", D: "right"
};

window.addEventListener("keydown", e => {
  if (e.key === "m" || e.key === "M" || e.key === "Tab") {
    e.preventDefault();
    toggleStartMenu();
    return;
  }
  if (keyToDir[e.key]) {
    if (isMenuOpen) navigateMenu(keyToDir[e.key]);
    else heldDir = keyToDir[e.key];
  }
  if ([" ", "Enter"].includes(e.key)) interact();
  if (e.key === "Escape") {
    if (isMenuOpen) closeStartMenu();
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
