// Motor procedural de 21 capas para los 30 Bit-Monsters (BMon)
(function (global) {
  const spriteCache = new Map();

  function getFamilyConfig(num) {
    if (num <= 3) return { family: "voltix", stage: num, maxStage: 3, c1: "#38bdf8", c2: "#0284c7", c3: "#facc15", bg: "#08203e" };
    if (num <= 6) return { family: "neoflora", stage: num - 3, maxStage: 3, c1: "#4ade80", c2: "#059669", c3: "#f472b6", bg: "#062c22" };
    if (num <= 10) return { family: "ferrobit", stage: num - 6, maxStage: 4, c1: "#cbd5e1", c2: "#475569", c3: "#38bdf8", bg: "#151f32" };
    if (num <= 13) return { family: "pyrocore", stage: num - 10, maxStage: 3, c1: "#fb923c", c2: "#dc2626", c3: "#38bdf8", bg: "#32110b" };
    if (num <= 16) return { family: "aqualink", stage: num - 13, maxStage: 3, c1: "#22d3ee", c2: "#0369a1", c3: "#a855f7", bg: "#062238" };
    if (num <= 19) return { family: "umbrabyte", stage: num - 16, maxStage: 3, c1: "#c084fc", c2: "#581c87", c3: "#f43f5e", bg: "#1d092e" };
    if (num <= 22) return { family: "aeropixel", stage: num - 19, maxStage: 3, c1: "#7dd3fc", c2: "#2563eb", c3: "#fde047", bg: "#0c2244" };
    if (num <= 25) return { family: "crystalkin", stage: num - 22, maxStage: 3, c1: "#f472b6", c2: "#9d174d", c3: "#22d3ee", bg: "#2c0a24" };
    return { family: "nanoling", stage: num - 25, maxStage: 5, c1: "#fde047", c2: "#d97706", c3: "#2dd4bf", bg: "#241d07" };
  }

  function drawBMonToCanvas(canvas, num) {
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;
    const cx = W / 2;
    const cy = H / 2 + 4;
    const cfg = getFamilyConfig(num);
    const { family, stage, maxStage, c1, c2, c3, bg } = cfg;
    const scale = 0.72 + (stage / maxStage) * 0.34;

    ctx.clearRect(0, 0, W, H);

    // CAPA 1: Fondo atmosférico radial
    const bgGrad = ctx.createRadialGradient(cx, cy - 8, 6, cx, cy, W * 0.65);
    bgGrad.addColorStop(0, bg);
    bgGrad.addColorStop(1, "#04060e");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // CAPA 2: Rejilla cyber / circuito de fondo
    ctx.strokeStyle = c1;
    ctx.globalAlpha = 0.1;
    ctx.lineWidth = 1;
    for (let i = 16; i < W; i += 16) {
      ctx.beginPath();
      ctx.moveTo(i, 0); ctx.lineTo(i, H);
      ctx.moveTo(0, i); ctx.lineTo(W, i);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // CAPA 3: Bloom ambiental trasero
    const bloom = ctx.createRadialGradient(cx, cy, 4, cx, cy, W * 0.48);
    bloom.addColorStop(0, c1 + "55");
    bloom.addColorStop(0.6, c2 + "22");
    bloom.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, W, H);

    // CAPA 4: Anillos de datos / órbita trasera
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = c3;
    ctx.globalAlpha = 0.25 + stage * 0.08;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 2, 34 * scale, 14 * scale, -0.25, 0, Math.PI * 2);
    ctx.stroke();
    if (stage >= 2) {
      ctx.strokeStyle = c1;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, 36 * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();

    // CAPA 5: Efectos climáticos / químicos traseros
    ctx.save();
    if (family === "voltix") {
      ctx.strokeStyle = c3;
      ctx.lineWidth = 2;
      for (let i = -1; i <= 1; i += 2) {
        ctx.beginPath();
        ctx.moveTo(cx + i * 28, cy - 26);
        ctx.lineTo(cx + i * 18, cy - 10);
        ctx.lineTo(cx + i * 26, cy - 6);
        ctx.lineTo(cx + i * 14, cy + 12);
        ctx.stroke();
      }
    } else if (family === "pyrocore") {
      for (let i = 0; i < 4 + stage; i++) {
        const ang = (i / (4 + stage)) * Math.PI - Math.PI;
        const fx = cx + Math.cos(ang) * 28 * scale;
        const fy = cy + Math.sin(ang) * 24 * scale;
        const fg = ctx.createRadialGradient(fx, fy, 1, fx, fy, 12);
        fg.addColorStop(0, c3);
        fg.addColorStop(0.5, c1);
        fg.addColorStop(1, "rgba(220,38,38,0)");
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(fx, fy, 12, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (family === "aqualink") {
      ctx.strokeStyle = c1;
      ctx.globalAlpha = 0.45;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.arc(cx - 32 + i * 16, cy - 24 + (i % 2) * 14, 3 + (i % 3), 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (family === "umbrabyte") {
      ctx.fillStyle = c2;
      ctx.globalAlpha = 0.35;
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.arc(cx - 26 + i * 10, cy + 12 - (i % 3) * 12, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // CAPA 6: Sombra proyectada en el suelo
    ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
    ctx.beginPath();
    ctx.ellipse(cx, H - 14, 26 * scale, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    // CAPA 7: Apéndices traseros (alas, cola-bobina, hojas, aletas, tentáculos)
    ctx.fillStyle = c2;
    ctx.strokeStyle = c1;
    ctx.lineWidth = 1.5;
    if (family === "aeropixel") {
      for (let s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * 10, -4);
        ctx.lineTo(s * (34 + stage * 4), -22);
        ctx.lineTo(s * (28 + stage * 3), 6);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
    } else if (family === "neoflora") {
      for (let i = 0; i < 4 + stage * 2; i++) {
        const a = (i / (4 + stage * 2)) * Math.PI * 2;
        ctx.fillStyle = i % 2 === 0 ? c2 : c3;
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * 22, Math.sin(a) * 18 - 4, 12, 5, a, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (family === "voltix") {
      // Cola tipo diapasón / bobina eléctrica
      ctx.strokeStyle = c3;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(14, 10);
      ctx.lineTo(28, -2);
      ctx.lineTo(22, -10);
      ctx.lineTo(34, -22);
      ctx.stroke();
    } else if (family === "aqualink") {
      // Aletas de sonar
      for (let s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * 14, 2);
        ctx.quadraticCurveTo(s * 34, -14, s * 28, 12);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
    } else if (family === "nanoling") {
      // Flagelos / moléculas orbitales
      ctx.strokeStyle = c3;
      for (let i = 0; i < stage + 2; i++) {
        const a = (i / (stage + 2)) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * 32, Math.sin(a) * 28);
        ctx.stroke();
        ctx.fillStyle = c3;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 32, Math.sin(a) * 28, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // CAPA 8 y 9: Silueta base híbrida + volumen 3D direccional
    const bodyGrad = ctx.createRadialGradient(-8, -10, 3, 0, 2, 28);
    bodyGrad.addColorStop(0, c1);
    bodyGrad.addColorStop(0.65, c2);
    bodyGrad.addColorStop(1, "#090d1a");
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = "#04060e";
    ctx.lineWidth = 2;

    ctx.beginPath();
    if (family === "ferrobit" || family === "crystalkin") {
      // Forma hexagonal / mineral acorazada
      const sides = 6;
      const r = 22;
      for (let i = 0; i < sides; i++) {
        const a = (i / sides) * Math.PI * 2 - Math.PI / 6;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * (r * 0.92) + 2;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
    } else if (family === "umbrabyte") {
      // Forma espectral con puntas inferiores
      ctx.arc(0, -4, 20, Math.PI, 0);
      ctx.lineTo(20, 18);
      ctx.lineTo(10, 11);
      ctx.lineTo(0, 20);
      ctx.lineTo(-10, 11);
      ctx.lineTo(-20, 18);
      ctx.closePath();
    } else if (family === "nanoling") {
      // Forma orgánica/celular
      ctx.arc(0, 0, 20, 0, Math.PI * 2);
    } else {
      // Forma animal/cyber redondeada
      ctx.roundRect(-20, -16, 40, 36, [16, 16, 12, 12]);
    }
    ctx.fill();
    ctx.stroke();

    // CAPA 10: Textura superficial procedural
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1;
    if (family === "crystalkin") {
      ctx.beginPath();
      ctx.moveTo(0, -18); ctx.lineTo(10, 2); ctx.lineTo(0, 20); ctx.lineTo(-10, 2); ctx.closePath();
      ctx.stroke();
    } else if (family === "ferrobit") {
      ctx.strokeRect(-14, -6, 28, 12);
    } else if (family === "nanoling") {
      ctx.beginPath(); ctx.arc(-6, -4, 6, 0, Math.PI * 2); ctx.arc(7, 5, 4, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();

    // CAPA 11: Circuitos bioluminiscentes en el cuerpo
    ctx.strokeStyle = c3;
    ctx.lineWidth = 1.4;
    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    ctx.moveTo(-14, 6); ctx.lineTo(-6, 12); ctx.lineTo(6, 12); ctx.lineTo(14, 6);
    ctx.stroke();
    ctx.globalAlpha = 1;

    // CAPA 12: Instrumento / armadura integrada según fase
    if (stage >= 2) {
      ctx.fillStyle = "#0f172a";
      ctx.strokeStyle = c1;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-24, -4, 7, 16, 3);
      ctx.roundRect(17, -4, 7, 16, 3);
      ctx.fill(); ctx.stroke();
    }

    // CAPA 13: Extremidades / Propulsores
    if (family !== "umbrabyte" && family !== "nanoling") {
      ctx.fillStyle = "#0f172a";
      ctx.strokeStyle = c1;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(-14, 16, 9, 8, 3);
      ctx.roundRect(5, 16, 9, 8, 3);
      ctx.fill(); ctx.stroke();
    }

    // CAPA 14 y 15: Cresta / Corona / Orejas / Antenas frontales (crecen con la fase)
    ctx.fillStyle = c3;
    ctx.strokeStyle = "#04060e";
    ctx.lineWidth = 1.5;
    if (family === "voltix" || family === "pyrocore") {
      // Orejas / cuernos energéticos
      for (let s of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(s * 6, -15);
        ctx.lineTo(s * (14 + stage * 3), -28 - stage * 2);
        ctx.lineTo(s * 16, -12);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
    } else if (family === "crystalkin" || family === "ferrobit") {
      // Corona mineral / antena de escudo
      ctx.beginPath();
      ctx.moveTo(-8, -17);
      ctx.lineTo(0, -28 - stage * 3);
      ctx.lineTo(8, -17);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if (stage >= 3) {
      // Corona evolutiva superior
      ctx.beginPath();
      ctx.moveTo(-10, -18); ctx.lineTo(-6, -28); ctx.lineTo(0, -21);
      ctx.lineTo(6, -28); ctx.lineTo(10, -18); ctx.closePath();
      ctx.fill(); ctx.stroke();
    }

    // CAPA 16: Ojos / Visor cyber-expresivo
    ctx.fillStyle = "#050814";
    ctx.beginPath();
    ctx.roundRect(-14, -10, 28, 10, 5);
    ctx.fill();

    ctx.fillStyle = c3;
    ctx.beginPath();
    ctx.ellipse(-6, -5, 3.2, 3.6, 0, 0, Math.PI * 2);
    ctx.ellipse(6, -5, 3.2, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Brillo especular en ojos
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-7, -6.5, 1.3, 0, Math.PI * 2);
    ctx.arc(5, -6.5, 1.3, 0, Math.PI * 2);
    ctx.fill();

    // CAPA 17: Núcleo energético frontal (Core)
    const coreGrad = ctx.createRadialGradient(0, 6, 1, 0, 6, 6);
    coreGrad.addColorStop(0, "#ffffff");
    coreGrad.addColorStop(0.5, c1);
    coreGrad.addColorStop(1, c2);
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(0, 6, 4.5 + stage * 0.5, 0, Math.PI * 2);
    ctx.fill();

    // CAPA 18: Rim-light (luz de borde superior)
    ctx.strokeStyle = "rgba(255,255,255,0.5)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, -4, 18, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();

    ctx.restore();

    // CAPA 19: Partículas frontales (chispas, esporas, cristales)
    ctx.fillStyle = c3;
    for (let i = 0; i < 6 + stage * 2; i++) {
      const px = ((num * 37 + i * 29) % (W - 16)) + 8;
      const py = ((num * 53 + i * 19) % (H - 16)) + 8;
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.arc(px, py, 1.4 + (i % 2), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // CAPA 20: Scanlines CRT cyberpunk + micro-glitch
    ctx.fillStyle = "rgba(0, 0, 0, 0.16)";
    for (let y = 0; y < H; y += 4) {
      ctx.fillRect(0, y, W, 1);
    }
    ctx.fillStyle = c1;
    ctx.globalAlpha = 0.25;
    ctx.fillRect(4, (num * 17) % (H - 12), 18, 2);
    ctx.fillRect(W - 26, (num * 29) % (H - 12), 20, 2);
    ctx.globalAlpha = 1;

    // CAPA 21: Marco / Aura de fase evolutiva avanzada
    if (stage >= 3) {
      ctx.strokeStyle = stage >= 4 ? "#fde047" : c1;
      ctx.lineWidth = 2;
      ctx.strokeRect(2, 2, W - 4, H - 4);
    }
  }

  function getBMonSpriteURL(num) {
    if (spriteCache.has(num)) return spriteCache.get(num);
    const c = document.createElement("canvas");
    c.width = 96;
    c.height = 96;
    drawBMonToCanvas(c, num);
    const url = c.toDataURL("image/png");
    spriteCache.set(num, url);
    return url;
  }

  global.getBMonSpriteURL = getBMonSpriteURL;
})(window);
