const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const zoneNameEl = document.getElementById("zone-name");
const coordsEl = document.getElementById("coords");
const dialogBox = document.getElementById("dialog-box");
const dialogText = document.getElementById("dialog-text");

const TILE_SIZE = 38;
const MAP_SIZE = 30;

// Mapa 30x30 legible por símbolos:
// # = Muro perimetral   . = Calle asfaltada     , = Plaza / Paseo
// G = Reserva Salvaje   A = Ayuntamiento        Y = Gimnasio
// L = Lab / Vínculos    ~ = Canal energético    B = Edificio   T = Árbol neón
const rawMap = [
  "##############################",
  "#GGGGGGG...T....T...BBBB..TTT#",
  "#GGGGGGG............BBBB...TT#",
  "#GGGGGG....AAAAAA...BBBB....T#",
  "#GGGGG.....AAAAAA............#",
  "#GGGG...T..AAAAAA..T...LLLL..#",
  "#GGG.......,,,,,,......LLLL..#",
  "#GG........,,,,,,......LLLL..#",
  "#.....T....,,,,,,............#",
  "#..BBB.....,,,,,,.....YYYYY..#",
  "#..BBB.....,,,,,,.....YYYYY..#",
  "#..BBB..T..,,,,,,..T..YYYYY..#",
  "#..........,,,,,,............#",
  "#...~~~~...,,,,,,...T........#",
  "#..~~~~~~..,,,,,,.....BBBB...#",
  "#..~~~~~~..,,,,,,.....BBBB...#",
  "#...~~~~...,,,,,,.....BBBB...#",
  "#..........,,,,,,............#",
  "#..T.......,,,,,,....T....GGG#",
  "#......T...,,,,,,........GGGG#",
  "#..BBB.....,,,,,,.......GGGGG#",
  "#..BBB.....,,,,,,......GGGGGG#",
  "#..BBB.................GGGGGG#",
  "#.........T......T....GGGGGGG#",
  "#..~~~~~~.............GGGGGGG#",
  "#..~~~~~~...BBBB.....GGGGGGGG#",
  "#..~~~~~~...BBBB.....GGGGGGGG#",
  "#..T........BBBB..T..GGGGGGGG#",
  "#....................GGGGGGGG#",
  "##############################"
];

const SOLID_TILES = new Set(["#", "A", "Y", "L", "~", "B", "T"]);

const WILD_MONSTERS = [
  { name: "Voltix", type: "Eléctrico/Cyber" },
  { name: "Neoflora", type: "Bio/Luz" },
  { name: "Ferrobit", type: "Acero/Núcleo" },
  { name: "Pyrocore", type: "Plasma/Fuego" },
  { name: "Aqualink", type: "Hidro/Datos" }
];

const player = {
  x: 14,
  y: 14,
  dir: "down",
  step: 0
};

let isDialogOpen = false;
let activeDir = null;
let moveInterval = null;
let animTime = 0;

function resizeCanvas() {
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = Math.floor(rect.width);
  canvas.height = Math.floor(rect.height);
}

function showDialog(text) {
  dialogText.textContent = text;
  dialogBox.classList.remove("hidden");
  isDialogOpen = true;
  stopMoving();
}

function closeDialog() {
  dialogBox.classList.add("hidden");
  isDialogOpen = false;
}

function updateHUD() {
  coordsEl.textContent = `X:${player.x} Y:${player.y}`;
  const currentTile = rawMap[player.y][player.x];
  if (currentTile === "G") {
    zoneNameEl.textContent = "Reserva Salvaje";
  } else if (currentTile === ",") {
    zoneNameEl.textContent = "Avenida Central";
  } else {
    zoneNameEl.textContent = "Distrito Bit Town";
  }
}

function tryMove(dir) {
  if (isDialogOpen) return;

  player.dir = dir;
  let nextX = player.x;
  let nextY = player.y;

  if (dir === "up") nextY--;
  if (dir === "down") nextY++;
  if (dir === "left") nextX--;
  if (dir === "right") nextX++;

  if (nextX < 0 || nextX >= MAP_SIZE || nextY < 0 || nextY >= MAP_SIZE) return;

  const targetTile = rawMap[nextY][nextX];
  if (!SOLID_TILES.has(targetTile)) {
    player.x = nextX;
    player.y = nextY;
    player.step = (player.step + 1) % 4;
    updateHUD();

    if (targetTile === "G" && Math.random() < 0.16) {
      const m = WILD_MONSTERS[Math.floor(Math.random() * WILD_MONSTERS.length)];
      showDialog(`¡Un ${m.name} salvaje (${m.type}) apareció entre la bio-hierba! [Próximo paso: combate y captura]`);
    }
  }
}

function interact() {
  if (isDialogOpen) {
    closeDialog();
    return;
  }

  let frontX = player.x;
  let frontY = player.y;
  if (player.dir === "up") frontY--;
  if (player.dir === "down") frontY++;
  if (player.dir === "left") frontX--;
  if (player.dir === "right") frontX++;

  const tile = rawMap[frontY]?.[frontX];

  if (tile === "A") {
    showDialog("AYUNTAMIENTO DE BIT TOWN · Año 1, Temporada 1. Alcalde actual: Vacante. Aquí se votarán impuestos y mejoras.");
  } else if (tile === "Y") {
    showDialog("GIMNASIO NEÓN · Líder actual: Sin asignar. Gana combates aquí para reclamar la primera medalla de temporada.");
  } else if (tile === "L") {
    showDialog("CENTRO DE VÍNCULO · Aquí podrás curar a tus Bit Town Monsters y medir vuestro nivel de afinidad.");
  } else if (tile === "B") {
    showDialog("Torre residencial de Bit Town. Sus habitantes votan en las elecciones locales cada temporada.");
  } else if (tile === "T") {
    showDialog("Árbol bio-lumínico: purifica el aire de la ciudad y brilla con energía solar acumulada.");
  }
}

function drawTile(x, y, type, t) {
  const px = x * TILE_SIZE;
  const py = y * TILE_SIZE;
  const s = TILE_SIZE;

  switch (type) {
    case ".": { // Calle futurista con textura sutil
      ctx.fillStyle = (x + y) % 2 === 0 ? "#131b2e" : "#162036";
      ctx.fillRect(px, py, s, s);
      ctx.fillStyle = "rgba(148, 163, 184, 0.06)";
      ctx.fillRect(px + 2, py + 2, s - 4, 2);
      break;
    }
    case ",": { // Avenida / Plaza Central con degradado luminoso
      const grad = ctx.createLinearGradient(px, py, px + s, py + s);
      grad.addColorStop(0, "#1e293b");
      grad.addColorStop(1, "#27354f");
      ctx.fillStyle = grad;
      ctx.fillRect(px, py, s, s);
      ctx.strokeStyle = "rgba(56, 189, 248, 0.14)";
      ctx.strokeRect(px + 1, py + 1, s - 2, s - 2);
      break;
    }
    case "#": { // Muro perimetral con borde neón
      const grad = ctx.createLinearGradient(px, py, px, py + s);
      grad.addColorStop(0, "#334155");
      grad.addColorStop(1, "#0f172a");
      ctx.fillStyle = grad;
      ctx.fillRect(px, py, s, s);
      ctx.fillStyle = "#0ea5e9";
      ctx.fillRect(px + 4, py + s - 4, s - 8, 2);
      break;
    }
    case "G": { // Reserva Salvaje (bio-hierba con degradado y brillo)
      const grad = ctx.createLinearGradient(px, py, px + s, py + s);
      grad.addColorStop(0, "#064e3b");
      grad.addColorStop(1, "#065f46");
      ctx.fillStyle = grad;
      ctx.fillRect(px, py, s, s);

      const sway = Math.sin(t * 0.003 + x + y) * 1.5;
      ctx.fillStyle = "#10b981";
      ctx.fillRect(px + 7 + sway, py + 9, 4, 11);
      ctx.fillRect(px + 23 - sway, py + 16, 4, 12);
      ctx.fillStyle = "#34d399";
      ctx.fillRect(px + 15 + sway, py + 6, 3, 9);
      break;
    }
    case "A": { // Ayuntamiento (Azul eléctrico + dorado)
      const grad = ctx.createLinearGradient(px, py, px, py + s);
      grad.addColorStop(0, "#2563eb");
      grad.addColorStop(1, "#1e3a8a");
      ctx.fillStyle = grad;
      ctx.fillRect(px, py, s, s);
      ctx.fillStyle = "rgba(250, 204, 21, 0.25)";
      ctx.fillRect(px + 4, py + 4, s - 8, s - 8);
      ctx.strokeStyle = "#60a5fa";
      ctx.strokeRect(px + 0.5, py + 0.5, s - 1, s - 1);
      break;
    }
    case "Y": { // Gimnasio (Magenta / Violeta vibrante)
      const grad = ctx.createLinearGradient(px, py, px + s, py + s);
      grad.addColorStop(0, "#a21caf");
      grad.addColorStop(1, "#581c87");
      ctx.fillStyle = grad;
      ctx.fillRect(px, py, s, s);
      ctx.fillStyle = "rgba(244, 114, 182, 0.22)";
      ctx.fillRect(px + 5, py + 5, s - 10, s - 10);
      ctx.strokeStyle = "#e879f9";
      ctx.strokeRect(px + 0.5, py + 0.5, s - 1, s - 1);
      break;
    }
    case "L": { // Laboratorio / Centro de Vínculo (Turquesa)
      const grad = ctx.createLinearGradient(px, py, px, py + s);
      grad.addColorStop(0, "#0d9488");
      grad.addColorStop(1, "#115e59");
      ctx.fillStyle = grad;
      ctx.fillRect(px, py, s, s);
      ctx.fillStyle = "rgba(94, 234, 212, 0.25)";
      ctx.fillRect(px + 5, py + 5, s - 10, s - 10);
      ctx.strokeStyle = "#2dd4bf";
      ctx.strokeRect(px + 0.5, py + 0.5, s - 1, s - 1);
      break;
    }
    case "~": { // Canal energético animado
      const grad = ctx.createLinearGradient(px, py, px + s, py + s);
      grad.addColorStop(0, "#0284c7");
      grad.addColorStop(1, "#0369a1");
      ctx.fillStyle = grad;
      ctx.fillRect(px, py, s, s);

      const wave = Math.sin(t * 0.004 + x * 0.8) * 3;
      ctx.fillStyle = "rgba(125, 211, 252, 0.65)";
      ctx.fillRect(px + 6 + wave, py + 12, 14, 3);
      ctx.fillRect(px + 14 - wave, py + 25, 12, 3);
      break;
    }
    case "B": { // Edificio residencial con ventanas encendidas
      const grad = ctx.createLinearGradient(px, py, px, py + s);
      grad.addColorStop(0, "#475569");
      grad.addColorStop(1, "#1e293b");
      ctx.fillStyle = grad;
      ctx.fillRect(px, py, s, s);
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(px + 7, py + 8, 8, 6);
      ctx.fillRect(px + 22, py + 8, 8, 6);
      ctx.fillStyle = "#fbbf24";
      ctx.fillRect(px + 7, py + 22, 8, 6);
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(px + 22, py + 22, 8, 6);
      break;
    }
    case "T": { // Árbol bio-lumínico sobre suelo
      ctx.fillStyle = "#131b2e";
      ctx.fillRect(px, py, s, s);
      // Tronco
      ctx.fillStyle = "#78350f";
      ctx.fillRect(px + s / 2 - 3, py + s - 12, 6, 10);
      // Copa con degradado vibrante
      const treeGrad = ctx.createRadialGradient(px + s / 2 - 3, py + 12, 2, px + s / 2, py + 16, 14);
      treeGrad.addColorStop(0, "#4ade80");
      treeGrad.addColorStop(0.7, "#059669");
      treeGrad.addColorStop(1, "#064e3b");
      ctx.fillStyle = treeGrad;
      ctx.beginPath();
      ctx.arc(px + s / 2, py + 15, 13, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
  }
}

function drawLabels() {
  ctx.font = "bold 12px system-ui";
  ctx.textAlign = "center";
  ctx.shadowColor = "rgba(0,0,0,0.8)";
  ctx.shadowBlur = 4;
  ctx.fillStyle = "#ffffff";
  ctx.fillText("AYUNTAMIENTO", 14 * TILE_SIZE, 4.7 * TILE_SIZE);
  ctx.fillText("GIMNASIO", 24.5 * TILE_SIZE, 10.7 * TILE_SIZE);
  ctx.fillText("CENTRO VÍNCULO", 25 * TILE_SIZE, 6.7 * TILE_SIZE);
  ctx.shadowBlur = 0;
}

function drawPlayer() {
  const cx = player.x * TILE_SIZE + TILE_SIZE / 2;
  const cy = player.y * TILE_SIZE + TILE_SIZE / 2;
  const legOffset = player.step % 2 === 0 ? -2 : 2;

  // Sombra en el suelo
  ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
  ctx.beginPath();
  ctx.ellipse(cx, cy + 13, 10, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Piernas / Zapatillas
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(cx - 6, cy + 6 + (player.dir === "left" || player.dir === "right" ? 0 : legOffset * 0.5), 4.5, 7);
  ctx.fillRect(cx + 1.5, cy + 6 - (player.dir === "left" || player.dir === "right" ? 0 : legOffset * 0.5), 4.5, 7);

  // Chaqueta futurista (torso con degradado)
  const jacket = ctx.createLinearGradient(cx - 8, cy - 4, cx + 8, cy + 8);
  jacket.addColorStop(0, "#00f0ff");
  jacket.addColorStop(1, "#2563eb");
  ctx.fillStyle = jacket;
  ctx.beginPath();
  ctx.roundRect(cx - 8, cy - 3, 16, 11, 4);
  ctx.fill();

  // Cabeza (piel)
  ctx.fillStyle = "#f5c6a5";
  ctx.beginPath();
  ctx.arc(cx, cy - 9, 7.5, 0, Math.PI * 2);
  ctx.fill();

  // Pelo (oscuro con flequillo/gorra)
  ctx.fillStyle = "#1e1b4b";
  ctx.beginPath();
  ctx.arc(cx, cy - 11, 7.8, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(cx - 7.5, cy - 13, 15, 3.5);

  // Ojos según dirección
  ctx.fillStyle = "#0f172a";
  if (player.dir === "down") {
    ctx.fillRect(cx - 3.5, cy - 8.5, 2, 2.5);
    ctx.fillRect(cx + 1.5, cy - 8.5, 2, 2.5);
  } else if (player.dir === "left") {
    ctx.fillRect(cx - 5.5, cy - 8.5, 2, 2.5);
  } else if (player.dir === "right") {
    ctx.fillRect(cx + 3.5, cy - 8.5, 2, 2.5);
  }
}

function render(t = 0) {
  animTime = t;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Cámara centrada en el jugador con límites del mapa
  const worldSize = MAP_SIZE * TILE_SIZE;
  let camX = Math.floor(canvas.width / 2 - (player.x + 0.5) * TILE_SIZE);
  let camY = Math.floor(canvas.height / 2 - (player.y + 0.5) * TILE_SIZE);

  if (worldSize > canvas.width) {
    camX = Math.min(0, Math.max(canvas.width - worldSize, camX));
  }
  if (worldSize > canvas.height) {
    camY = Math.min(0, Math.max(canvas.height - worldSize, camY));
  }

  ctx.save();
  ctx.translate(camX, camY);

  // Solo dibuja las casillas visibles en pantalla (mejor rendimiento)
  const startX = Math.max(0, Math.floor(-camX / TILE_SIZE));
  const endX = Math.min(MAP_SIZE - 1, Math.ceil((canvas.width - camX) / TILE_SIZE));
  const startY = Math.max(0, Math.floor(-camY / TILE_SIZE));
  const endY = Math.min(MAP_SIZE - 1, Math.ceil((canvas.height - camY) / TILE_SIZE));

  for (let y = startY; y <= endY; y++) {
    for (let x = startX; x <= endX; x++) {
      drawTile(x, y, rawMap[y][x], animTime);
    }
  }

  drawLabels();
  drawPlayer();
  ctx.restore();

  requestAnimationFrame(render);
}

function startMoving(dir, btn) {
  stopMoving();
  activeDir = dir;
  if (btn) btn.classList.add("active");
  tryMove(dir);
  moveInterval = setInterval(() => tryMove(activeDir), 145);
}

function stopMoving() {
  clearInterval(moveInterval);
  moveInterval = null;
  activeDir = null;
  document.querySelectorAll(".btn-dir.active").forEach(b => b.classList.remove("active"));
}

document.querySelectorAll(".btn-dir").forEach(btn => {
  const dir = btn.dataset.dir;
  btn.addEventListener("pointerdown", e => {
    e.preventDefault();
    startMoving(dir, btn);
  });
  btn.addEventListener("pointerup", stopMoving);
  btn.addEventListener("pointerleave", stopMoving);
  btn.addEventListener("pointercancel", stopMoving);
});

document.getElementById("btn-a").addEventListener("pointerdown", e => {
  e.preventDefault();
  interact();
});

document.getElementById("btn-b").addEventListener("pointerdown", e => {
  e.preventDefault();
  if (isDialogOpen) closeDialog();
});

window.addEventListener("keydown", e => {
  if (["ArrowUp", "w", "W"].includes(e.key)) tryMove("up");
  if (["ArrowDown", "s", "S"].includes(e.key)) tryMove("down");
  if (["ArrowLeft", "a", "A"].includes(e.key)) tryMove("left");
  if (["ArrowRight", "d", "D"].includes(e.key)) tryMove("right");
  if ([" ", "Enter"].includes(e.key)) interact();
  if (e.key === "Escape" && isDialogOpen) closeDialog();
});

window.addEventListener("resize", resizeCanvas);

updateHUD();
resizeCanvas();
requestAnimationFrame(render);
