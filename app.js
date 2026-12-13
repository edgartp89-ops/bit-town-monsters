const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const zoneNameEl = document.getElementById("zone-name");
const coordsEl = document.getElementById("coords");
const dialogBox = document.getElementById("dialog-box");
const dialogText = document.getElementById("dialog-text");

const TILE_SIZE = 64;
const MAP_SIZE = 15;

// Leyenda del mapa:
// 0 = Calle / Suelo      | 1 = Muro perimetral (sólido)
// 2 = Zona Salvaje       | 3 = Ayuntamiento (interactuable)
// 4 = Gimnasio           | 5 = Canal energético (sólido)
// 6 = Edificio (sólido)
const map = [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,2,2,2,2,0,0,0,0,0,6,6,6,1,1],
  [1,2,2,2,2,0,3,3,3,0,6,6,6,0,1],
  [1,2,2,2,0,0,3,3,3,0,0,0,0,0,1],
  [1,2,2,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,0,0,0,0,0,0,0,0,4,4,4,0,1],
  [1,0,6,6,0,0,0,0,0,0,4,4,4,0,1],
  [1,0,6,6,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,5,5,5,0,0,0,0,0,0,2,2,2,2,1],
  [1,5,5,5,0,0,0,0,0,2,2,2,2,2,1],
  [1,0,0,0,0,0,0,0,0,2,2,2,2,2,1],
  [1,0,6,6,6,0,0,0,0,2,2,2,2,2,1],
  [1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

const SOLID_TILES = new Set([1, 3, 4, 5, 6]);

const WILD_MONSTERS = [
  { name: "Voltix", type: "Eléctrico/Cyber" },
  { name: "Neoflora", type: "Bio/Luz" },
  { name: "Ferrobit", type: "Acero/Núcleo" }
];

const player = {
  x: 7,
  y: 7,
  dir: "down"
};

let isDialogOpen = false;
let activeDir = null;
let moveInterval = null;

function resizeCanvas() {
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = Math.floor(rect.width);
  canvas.height = Math.floor(rect.height);
  render();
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
  const currentTile = map[player.y][player.x];
  zoneNameEl.textContent = currentTile === 2 ? "Reserva Salvaje" : "Plaza Central";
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

  if (nextX < 0 || nextX >= MAP_SIZE || nextY < 0 || nextY >= MAP_SIZE) {
    render();
    return;
  }

  const targetTile = map[nextY][nextX];
  if (!SOLID_TILES.has(targetTile)) {
    player.x = nextX;
    player.y = nextY;
    updateHUD();

    if (targetTile === 2 && Math.random() < 0.18) {
      const m = WILD_MONSTERS[Math.floor(Math.random() * WILD_MONSTERS.length)];
      showDialog(`¡Un ${m.name} salvaje (${m.type}) apareció en la reserva! [Próximo paso: pantalla de combate]`);
    }
  }

  render();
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

  const tile = map[frontY]?.[frontX];

  if (tile === 3) {
    showDialog("AYUNTAMIENTO · Año 1, Temporada 1. Alcalde actual: Vacante. Aquí se celebrarán las elecciones de la ciudad.");
  } else if (tile === 4) {
    showDialog("GIMNASIO LOCAL · Líder actual: Sin asignar. Compite aquí para conseguir la primera medalla de temporada.");
  } else if (tile === 6) {
    showDialog("Módulo residencial de Bit Town. En el futuro podrás mejorar edificios según los impuestos de la ciudad.");
  }
}

function drawTile(x, y, type) {
  const px = x * TILE_SIZE;
  const py = y * TILE_SIZE;

  switch (type) {
    case 0: // Suelo
      ctx.fillStyle = "#111827";
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.strokeStyle = "#1f2937";
      ctx.strokeRect(px, py, TILE_SIZE, TILE_SIZE);
      break;
    case 1: // Muro perimetral
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = "#334155";
      ctx.fillRect(px + 4, py + 4, TILE_SIZE - 8, TILE_SIZE - 8);
      break;
    case 2: // Zona salvaje
      ctx.fillStyle = "#064e3b";
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = "#10b981";
      ctx.fillRect(px + 14, py + 16, 6, 18);
      ctx.fillRect(px + 38, py + 24, 6, 18);
      break;
    case 3: // Ayuntamiento
      ctx.fillStyle = "#1d4ed8";
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.strokeStyle = "#60a5fa";
      ctx.strokeRect(px + 1, py + 1, TILE_SIZE - 2, TILE_SIZE - 2);
      break;
    case 4: // Gimnasio
      ctx.fillStyle = "#7e22ce";
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.strokeStyle = "#c084fc";
      ctx.strokeRect(px + 1, py + 1, TILE_SIZE - 2, TILE_SIZE - 2);
      break;
    case 5: // Agua / Canal
      ctx.fillStyle = "#0369a1";
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(px + 12, py + 30, 28, 5);
      break;
    case 6: // Edificio
      ctx.fillStyle = "#334155";
      ctx.fillRect(px, py, TILE_SIZE, TILE_SIZE);
      ctx.fillStyle = "#475569";
      ctx.fillRect(px + 8, py + 8, TILE_SIZE - 16, TILE_SIZE - 16);
      break;
  }
}

function drawLabels() {
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 16px system-ui";
  ctx.textAlign = "center";
  ctx.fillText("AYTO.", 7.5 * TILE_SIZE, 3.1 * TILE_SIZE);
  ctx.fillText("GYM", 11.5 * TILE_SIZE, 6.1 * TILE_SIZE);
}

function drawPlayer() {
  const px = player.x * TILE_SIZE;
  const py = player.y * TILE_SIZE;

  ctx.fillStyle = "#00f0ff";
  ctx.beginPath();
  ctx.arc(px + TILE_SIZE / 2, py + TILE_SIZE / 2, 18, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#0b0f19";
  let vx = px + 27, vy = py + 27;
  if (player.dir === "up") vy -= 12;
  if (player.dir === "down") vy += 12;
  if (player.dir === "left") vx -= 12;
  if (player.dir === "right") vx += 12;
  ctx.fillRect(vx, vy, 10, 10);
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Cámara centrada en el jugador
  const camX = Math.floor(canvas.width / 2 - (player.x + 0.5) * TILE_SIZE);
  const camY = Math.floor(canvas.height / 2 - (player.y + 0.5) * TILE_SIZE);

  ctx.save();
  ctx.translate(camX, camY);

  for (let y = 0; y < MAP_SIZE; y++) {
    for (let x = 0; x < MAP_SIZE; x++) {
      drawTile(x, y, map[y][x]);
    }
  }
  drawLabels();
  drawPlayer();

  ctx.restore();
}

function startMoving(dir, btn) {
  stopMoving();
  activeDir = dir;
  if (btn) btn.classList.add("active");
  tryMove(dir);
  moveInterval = setInterval(() => tryMove(activeDir), 160);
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
