// Motor de combate y captura por turnos para Bit Town Monsters
window.isBattleOpen = false;

const battleOverlayEl = document.getElementById("battle-overlay");
const battleEnemyNameEl = document.getElementById("battle-enemy-name");
const battleEnemyLvEl = document.getElementById("battle-enemy-lv");
const battleEnemyHpBarEl = document.getElementById("battle-enemy-hp-bar");
const battleEnemyHpTextEl = document.getElementById("battle-enemy-hp-text");
const battleEnemySpriteEl = document.getElementById("battle-enemy-sprite");

const battlePlayerNameEl = document.getElementById("battle-player-name");
const battlePlayerLvEl = document.getElementById("battle-player-lv");
const battlePlayerHpBarEl = document.getElementById("battle-player-hp-bar");
const battlePlayerHpTextEl = document.getElementById("battle-player-hp-text");
const battlePlayerSpriteEl = document.getElementById("battle-player-sprite");

const battleLogEl = document.getElementById("battle-log");
const battleActionsEl = document.getElementById("battle-actions");

let battleState = null;

function getBagItem(name) {
  return gameState.bag.find(i => i.name === name);
}

function getBMonData(name) {
  return BIT_DEX.find(b => b.name === name) || BIT_DEX[0];
}

let battleLogLines = [];
function setBattleLog(text) {
  battleLogLines.push(text);
  battleLogLines = battleLogLines.slice(-2);
  battleLogEl.innerHTML = battleLogLines.join("<br>");
}

let audioCtx = null;
function blip(freq = 660, dur = 0.08, type = "square") {
  try {
    audioCtx = audioCtx || window.__btmAudioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch (_) {}
}

function floatText(el, text, cls = "") {
  const span = document.createElement("span");
  span.className = `damage-float ${cls}`;
  span.textContent = text;
  el.appendChild(span);
  setTimeout(() => span.remove(), 950);
}

function captureChance(enemy) {
  const hpRatio = enemy.hp / enemy.maxHp;
  return Math.min(0.92, 0.28 + (1 - hpRatio) * 0.65);
}

function animSprite(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}

function updateBattleUI() {
  if (!battleState) return;
  const { enemy, playerMon } = battleState;

  battleEnemyNameEl.textContent = enemy.data.name;
  battleEnemyLvEl.textContent = `Nv.${enemy.level}`;
  battleEnemyHpBarEl.style.width = `${Math.max(0, (enemy.hp / enemy.maxHp) * 100)}%`;
  battleEnemyHpTextEl.textContent = `${Math.max(0, enemy.hp)}/${enemy.maxHp}`;

  battlePlayerNameEl.textContent = playerMon.ref.name;
  battlePlayerLvEl.textContent = `Nv.${playerMon.ref.level}`;
  battlePlayerHpBarEl.style.width = `${Math.max(0, (playerMon.ref.hp / playerMon.ref.maxHp) * 100)}%`;
  battlePlayerHpTextEl.textContent = `${Math.max(0, playerMon.ref.hp)}/${playerMon.ref.maxHp}`;
}

function renderBattleButtons(disabled = false) {
  if (!battleState) return;
  const moves = battleState.playerMon.data.moves;
  const caps = getBagItem("Bit-Cápsula")?.qty || 0;
  const chance = captureChance(battleState.enemy);
  const chanceLabel = chance >= 0.7 ? "alta" : chance >= 0.45 ? "media" : "baja";
  const pots = getBagItem("Nano-Poción")?.qty || 0;

  battleActionsEl.innerHTML = `
    <button class="b-btn b-atk" data-act="move0" ${disabled ? "disabled" : ""}>
      ⚡ ${moves[0].name} <small>(${moves[0].power})</small>
    </button>
    <button class="b-btn b-atk" data-act="move1" ${disabled ? "disabled" : ""}>
      🔥 ${moves[1].name} <small>(${moves[1].power})</small>
    </button>
    <button class="b-btn b-cap" data-act="capture" ${disabled || caps <= 0 ? "disabled" : ""}>
      🟣 Cápsula <small>(x${caps} · prob. ${chanceLabel})</small>
    </button>
    <button class="b-btn b-heal" data-act="heal" ${disabled || pots <= 0 ? "disabled" : ""}>
      🧪 Poción <small>(x${pots})</small>
    </button>
    <button class="b-btn b-run" data-act="run" ${disabled ? "disabled" : ""}>
      🏃 Huir
    </button>
  `;

  if (!disabled) {
    battleActionsEl.querySelectorAll(".b-btn").forEach(btn => {
      btn.addEventListener("click", () => handleBattleAction(btn.dataset.act));
    });
  }
}

function calcDamage(attackerStats, defenderStats, power) {
  const base = (((2 * attackerStats.level / 5 + 2) * power * (attackerStats.atk / defenderStats.def)) / 36) + 2;
  const rand = 0.85 + Math.random() * 0.25;
  const crit = Math.random() < 0.1 ? 1.4 : 1;
  return { dmg: Math.max(2, Math.floor(base * rand * crit)), crit: crit > 1 };
}

function startWildBattle(wildData) {
  const activeRef = gameState.team.find(m => m.hp > 0) || gameState.team[0];
  if (!activeRef || activeRef.hp <= 0) {
    showDialog("Tu equipo está sin energía. Ve al Centro Médico para curarte antes de combatir.");
    return;
  }

  if (!gameState.seen.includes(wildData.name)) {
    gameState.seen.push(wildData.name);
  }

  const playerData = getBMonData(activeRef.name);
  const playerStats = calcBMonStats(playerData, activeRef.level, activeRef.bond);
  activeRef.maxHp = playerStats.hp;
  if (activeRef.hp > activeRef.maxHp) activeRef.hp = activeRef.maxHp;

  const wildLv = Math.max(2, activeRef.level + Math.floor(Math.random() * 3) - 1);
  const enemyStats = calcBMonStats(wildData, wildLv, 0);

  battleState = {
    busy: false,
    enemy: {
      data: wildData,
      level: wildLv,
      hp: enemyStats.hp,
      maxHp: enemyStats.hp,
      stats: enemyStats
    },
    playerMon: {
      ref: activeRef,
      data: playerData,
      stats: playerStats
    }
  };

  battleLogLines = [];
  window.isBattleOpen = true;
  window.setMusicMode && window.setMusicMode("battle");
  battleEnemySpriteEl.innerHTML = renderBMonSVG(wildData);
  battlePlayerSpriteEl.innerHTML = renderBMonSVG(playerData);

  updateBattleUI();
  setBattleLog(`¡Un ${wildData.name} salvaje (Nv.${wildLv}) apareció en la reserva!`);
  battleState.busy = true;
  renderBattleButtons(true);
  battleOverlayEl.classList.remove("hidden");
  battleOverlayEl.classList.remove("intro");
  void battleOverlayEl.offsetWidth;
  battleOverlayEl.classList.add("intro");

  const arena = battleOverlayEl.querySelector(".battle-arena");
  arena.querySelector(".battle-intro-banner")?.remove();
  const banner = document.createElement("div");
  banner.className = "battle-intro-banner";
  banner.innerHTML = `<strong>¡BATALLA!</strong><span>${wildData.name} salvaje · Nv.${wildLv}</span>`;
  arena.appendChild(banner);
  blip(392, 0.1, "square");
  setTimeout(() => blip(587, 0.1, "square"), 140);
  setTimeout(() => blip(880, 0.16, "square"), 280);

  setTimeout(() => {
    banner.remove();
    battleOverlayEl.classList.remove("intro");
    if (!battleState) return;
    battleState.busy = false;
    renderBattleButtons(false);
    setBattleLog(`¡${playerData.name}, a por él! Elige una acción.`);
  }, 1450);
}

function endBattle(message) {
  window.setMusicMode && window.setMusicMode("town");
  setBattleLog(message);
  renderBattleButtons(true);
  setTimeout(() => {
    window.isBattleOpen = false;
    battleState = null;
    battleOverlayEl.classList.add("hidden");
    saveGame();
  }, 1500);
}

function enemyTurn() {
  if (!battleState) return;
  const { enemy, playerMon } = battleState;
  const move = enemy.data.moves[Math.floor(Math.random() * enemy.data.moves.length)];
  let { dmg, crit } = calcDamage(enemy.stats, playerMon.stats, move.power);
  if ((gameState.captures || 0) === 0) dmg = Math.max(1, Math.round(dmg * 0.7));

  animSprite(battleEnemySpriteEl, "battle-lunge-left");
  setTimeout(() => animSprite(battlePlayerSpriteEl, "battle-hit"), 160);

  playerMon.ref.hp = Math.max(0, playerMon.ref.hp - dmg);
  floatText(battlePlayerSpriteEl, `-${dmg}`, "hurt");
  blip(220, 0.09, "sawtooth");
  updateBattleUI();
  setBattleLog(`${enemy.data.name} usó ${move.name} (-${dmg} HP)${crit ? " ¡CRÍTICO!" : ""}`);

  if (playerMon.ref.hp <= 0) {
    setTimeout(() => {
      endBattle(`${playerMon.ref.name} se quedó sin energía... ¡Vuelve al Centro Médico!`);
    }, 900);
    return;
  }

  setTimeout(() => {
    if (!battleState) return;
    battleState.busy = false;
    renderBattleButtons(false);
  }, 850);
}

function handleBattleAction(action) {
  if (!battleState || battleState.busy) return;
  battleState.busy = true;
  renderBattleButtons(true);

  const { enemy, playerMon } = battleState;

  if (action === "run") {
    endBattle("Escapaste con éxito de la zona salvaje.");
    return;
  }

  if (action === "heal") {
    const pot = getBagItem("Nano-Poción");
    if (pot && pot.qty > 0 && playerMon.ref.hp >= playerMon.ref.maxHp) {
      setBattleLog(`${playerMon.ref.name} ya está al máximo de HP. No gastaste la Nano-Poción.`);
      battleState.busy = false;
      renderBattleButtons(false);
    } else if (pot && pot.qty > 0) {
      pot.qty--;
      const heal = Math.min(20, playerMon.ref.maxHp - playerMon.ref.hp);
      playerMon.ref.hp = Math.min(playerMon.ref.maxHp, playerMon.ref.hp + heal);
      floatText(battlePlayerSpriteEl, `+${heal}`, "heal");
      blip(880, 0.12, "sine");
      updateBattleUI();
      setBattleLog(`Usaste Nano-Poción. ${playerMon.ref.name} recuperó +${heal} HP.`);
      setTimeout(enemyTurn, 900);
    }
    return;
  }

  if (action === "capture") {
    const cap = getBagItem("Bit-Cápsula");
    if (cap && cap.qty > 0) {
      cap.qty--;
      const chance = captureChance(enemy);
      setBattleLog(`Lanzaste una Bit-Cápsula a ${enemy.data.name}...`);
      animSprite(battleEnemySpriteEl, "capture-shake");
      blip(740, 0.12, "sine");

      setTimeout(() => {
        if (Math.random() < chance) {
          blip(990, 0.16, "sine");
          gameState.captures = (gameState.captures || 0) + 1;
          gameState.cityHappiness = Math.min(100, (gameState.cityHappiness || 72) + 1);
          if (window.setQuestStage && gameState.questStage <= 2) window.setQuestStage(3);
          if (gameState.team.length < 6) {
            gameState.team.push({
              name: enemy.data.name,
              type: enemy.data.type,
              level: enemy.level,
              hp: enemy.hp,
              maxHp: enemy.maxHp,
              bond: 10
            });
            endBattle(`¡Capturaste a ${enemy.data.name}! Se unió a tu equipo y quedó registrado en el Bio-Zoológo. Felicidad de Bit Town +1%.`);
          } else {
            gameState.credits += 120;
            endBattle(`¡Capturaste a ${enemy.data.name}! Equipo lleno: +120 ₡ de recompensa.`);
          }
        } else {
          blip(180, 0.12, "square");
          setBattleLog(`¡${enemy.data.name} se liberó y rompió la Bit-Cápsula! Debilítalo más para subir la probabilidad.`);
          setTimeout(enemyTurn, 900);
        }
      }, 950);
    }
    return;
  }

  // Ataque del jugador
  const moveIdx = action === "move1" ? 1 : 0;
  const move = playerMon.data.moves[moveIdx];
  const { dmg, crit } = calcDamage(playerMon.stats, enemy.stats, move.power);

  animSprite(battlePlayerSpriteEl, "battle-lunge-right");
  setTimeout(() => animSprite(battleEnemySpriteEl, "battle-hit"), 160);

  enemy.hp = Math.max(0, enemy.hp - dmg);
  floatText(battleEnemySpriteEl, `-${dmg}`, "hurt");
  blip(520, 0.08, "square");
  updateBattleUI();
  setBattleLog(`${playerMon.ref.name} usó ${move.name} (-${dmg} HP)${crit ? " ¡CRÍTICO!" : ""}`);

  if (enemy.hp <= 0) {
    const reward = 45 + enemy.level * 10;
    gameState.credits += reward;
    playerMon.ref.level = Math.min(100, playerMon.ref.level + 1);
    playerMon.ref.bond = Math.min(100, playerMon.ref.bond + 4);
    const newStats = calcBMonStats(playerMon.data, playerMon.ref.level, playerMon.ref.bond);
    playerMon.ref.hp += Math.max(0, newStats.hp - playerMon.ref.maxHp);
    playerMon.ref.maxHp = newStats.hp;

    setTimeout(() => {
      endBattle(`¡Victoria! ${playerMon.ref.name} sube a Nv.${playerMon.ref.level}, +4% Vínculo y +${reward} ₡.`);
    }, 900);
    return;
  }

  setTimeout(enemyTurn, 950);
}
