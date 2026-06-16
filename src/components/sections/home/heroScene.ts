/* ============================================================
   « La dernière route » — rendu canvas 2D procédural, pur (zéro React).
   Tout est fonction de la progression p (0→1) du scroll : seamless,
   60 fps, aucune boucle vidéo. Quand de vraies frames existeront
   (scripts/extract-hero-frames.mjs), HeroDrive dessinera les frames
   à la place de cette scène — mais l'API (drawHero) reste identique.
   ============================================================ */

export type HeroAssets = {
  // Cutouts détourés de la Spyder (PNG transparents), null tant qu'absents.
  front: HTMLImageElement | null; // 3/4 avant (héros)
  face: HTMLImageElement | null; // face (orbite)
};

// Palette (valeurs des tokens @theme, en dur pour le canvas).
const INK = "#16130f";
const GOLD = "#e7b24a";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
// Progression locale d'une fenêtre [a,b] de p, lissée.
const seg = (p: number, a: number, b: number) => smooth(clamp((p - a) / (b - a)));

type DrawState = {
  p: number;
  w: number;
  h: number;
  time: number; // ms, pour les boucles d'ambiance (mirage, poussière)
  assets: HeroAssets;
  reduce: boolean;
};

/** Demi-largeur de la route à une profondeur d (0 = horizon, 1 = bas écran). */
function roadHalf(d: number, w: number) {
  return lerp(w * 0.006, w * 0.3, d * d);
}
function depthToY(d: number, hY: number, h: number) {
  return hY + (h - hY) * (d * d); // les objets se tassent près de l'horizon
}

export function drawHero(ctx: CanvasRenderingContext2D, s: DrawState) {
  const { p, w, h, time, reduce } = s;
  const hY = h * 0.46; // ligne d'horizon
  const vx = w * 0.5; // point de fuite
  const t = reduce ? 0 : time / 1000;

  ctx.clearRect(0, 0, w, h);

  /* — 1. Ciel : encre → oxblood → or, le couchant s'intensifie avec p — */
  const sky = ctx.createLinearGradient(0, 0, 0, hY);
  const warm = lerp(0.4, 1, p); // chaleur croissante (« vers le soleil »)
  sky.addColorStop(0, INK); // encre dominante (DESIGN.md : noir & or)
  sky.addColorStop(0.5, "#1a1410");
  sky.addColorStop(0.78, `rgba(${60 + warm * 22},${40 + warm * 16},24,1)`);
  sky.addColorStop(1, `rgba(200,${150 + warm * 26},78,1)`); // unique halo chaud près de l'horizon
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, hY + 2);

  /* — 2. Soleil + halo, qui grossit/brille en fin de voyage — */
  const sunR = lerp(h * 0.06, h * 0.16, p);
  const sunY = hY - lerp(-h * 0.02, h * 0.05, p);
  const sun = ctx.createRadialGradient(vx, sunY, 0, vx, sunY, sunR * 3.2);
  sun.addColorStop(0, `rgba(255,244,214,${0.95})`);
  sun.addColorStop(0.18, `rgba(232,178,74,${0.9})`);
  sun.addColorStop(0.5, `rgba(200,150,42,${0.32})`);
  sun.addColorStop(1, "rgba(200,150,42,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, w, h);
  ctx.beginPath();
  ctx.arc(vx, sunY, sunR, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(255,247,224,${lerp(0.7, 0.95, p)})`;
  ctx.fill();

  /* — 3. Mesas lointaines (silhouettes) — */
  ctx.fillStyle = "rgba(20,15,11,0.85)";
  const mesaShift = Math.sin(t * 0.05) * 6;
  const mesas = [
    [w * 0.12, hY * 0.5],
    [w * 0.78, hY * 0.62],
    [w * 0.62, hY * 0.4],
  ];
  for (const [mx, mh] of mesas) {
    const bw = w * 0.16;
    ctx.beginPath();
    ctx.moveTo(mx - bw + mesaShift, hY);
    ctx.lineTo(mx - bw * 0.6 + mesaShift, hY - mh * 0.7);
    ctx.lineTo(mx + mesaShift, hY - mh);
    ctx.lineTo(mx + bw * 0.6 + mesaShift, hY - mh * 0.7);
    ctx.lineTo(mx + bw + mesaShift, hY);
    ctx.closePath();
    ctx.fill();
  }

  /* — 4. Sol désert : reflet doré près de l'horizon → encre en bas — */
  const ground = ctx.createLinearGradient(0, hY, 0, h);
  ground.addColorStop(0, "rgba(120,88,44,0.72)");
  ground.addColorStop(0.18, "rgba(58,42,24,1)");
  ground.addColorStop(1, INK);
  ctx.fillStyle = ground;
  ctx.fillRect(0, hY, w, h - hY);

  /* — 5. Route (trapèze) + reflet du soleil — */
  ctx.beginPath();
  ctx.moveTo(vx - roadHalf(0, w), hY);
  ctx.lineTo(vx + roadHalf(0, w), hY);
  ctx.lineTo(vx + roadHalf(1, w), h);
  ctx.lineTo(vx - roadHalf(1, w), h);
  ctx.closePath();
  const road = ctx.createLinearGradient(0, hY, 0, h);
  road.addColorStop(0, "rgba(40,32,24,1)");
  road.addColorStop(0.4, "rgba(26,22,18,1)");
  road.addColorStop(1, "rgba(16,14,12,1)");
  ctx.fillStyle = road;
  ctx.fill();
  // reflet chaud central
  ctx.save();
  ctx.clip();
  const refl = ctx.createLinearGradient(0, hY, 0, h);
  refl.addColorStop(0, "rgba(232,178,74,0.28)");
  refl.addColorStop(0.5, "rgba(200,150,42,0.05)");
  refl.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = refl;
  ctx.fillRect(vx - w * 0.1, hY, w * 0.2, h - hY);
  ctx.restore();

  /* — 6. Ligne médiane en tirets qui défilent vers le spectateur — */
  const speed = reduce ? 0 : 1;
  const phase = (p * 9 + t * 0.25 * speed) % 1;
  ctx.fillStyle = "rgba(232,200,150,0.85)";
  for (let i = 0; i < 16; i++) {
    const d = ((i / 16 + phase) % 1);
    if (d < 0.04) continue;
    const y = depthToY(d, hY, h);
    const dashLen = lerp(2, 40, d * d);
    const dashW = lerp(1, 10, d * d);
    ctx.globalAlpha = clamp(d * 1.4) * clamp((1 - d) * 8); // naît et meurt à 0 (anti-couture)
    ctx.fillRect(vx - dashW / 2, y, dashW, dashLen);
  }
  ctx.globalAlpha = 1;

  /* — 7. Poteaux télégraphiques (parallaxe, défilent) — */
  const polePhase = (p * 6 + t * 0.16 * speed) % 1;
  ctx.strokeStyle = "rgba(18,13,9,0.9)";
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 9; i++) {
      const d = ((i / 9 + polePhase) % 1);
      if (d < 0.05) continue;
      const y = depthToY(d, hY, h);
      const x = vx + side * roadHalf(d, w) * 1.45;
      const poleH = lerp(6, h * 0.28, d * d);
      ctx.lineWidth = lerp(0.5, 4, d * d);
      ctx.globalAlpha = clamp(d * 1.6) * clamp((1 - d) * 8) * 0.9;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - poleH);
      ctx.moveTo(x - poleH * 0.13, y - poleH * 0.86);
      ctx.lineTo(x + poleH * 0.13, y - poleH * 0.86);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;

  /* — 8. Mirage de chaleur près de l'horizon — */
  if (!reduce) {
    ctx.save();
    ctx.globalAlpha = 0.06;
    ctx.strokeStyle = GOLD;
    for (let i = 0; i < 4; i++) {
      const yy = hY + 6 + i * 7;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 12) {
        const yo = Math.sin(x * 0.03 + t * 2 + i) * 2;
        if (x === 0) ctx.moveTo(x, yy + yo);
        else ctx.lineTo(x, yy + yo);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  /* — 9. La Spyder — */
  drawCar(ctx, s, hY);

  /* — 10. FX de vitesse (approche + départ) — */
  const speedFx = Math.max(seg(p, 0.18, 0.5), seg(p, 0.9, 1) * 0.7) * (reduce ? 0 : 1);
  if (speedFx > 0.02) {
    ctx.save();
    ctx.globalAlpha = speedFx * 0.5;
    ctx.strokeStyle = "rgba(232,200,150,0.5)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 18; i++) {
      const yy = hY + Math.random() * (h - hY);
      const len = lerp(20, 120, speedFx) * (0.4 + Math.random());
      const xx = Math.random() * w;
      ctx.beginPath();
      ctx.moveTo(xx, yy);
      ctx.lineTo(xx + len, yy);
      ctx.stroke();
    }
    ctx.restore();
    // aberration chromatique discrète aux bords
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.globalAlpha = speedFx * 0.18;
    ctx.fillStyle = "#8a2c2d"; // ponctuation oxblood seulement (pas de steel décoratif)
    ctx.fillRect(0, 0, w * 0.035, h);
    ctx.fillRect(w * 0.965, 0, w * 0.035, h);
    ctx.restore();
  }
}

/* ------------------------------------------------------------------ */
/* Rendu par séquence de frames (vrai clip) — scrubbé au scroll.        */
/* Crossfade entre frames voisines → fluidité parfaite même au ralenti. */
/* ------------------------------------------------------------------ */
function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number,
  alpha: number,
) {
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (!iw || !ih) return;
  const scale = Math.max(w / iw, h / ih); // object-cover
  const dw = iw * scale;
  const dh = ih * scale;
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
  ctx.globalAlpha = 1;
}

export function drawFrames(
  ctx: CanvasRenderingContext2D,
  p: number,
  w: number,
  h: number,
  frames: HTMLImageElement[],
  count: number,
) {
  const fexact = clamp(p) * (count - 1);
  const i0 = Math.floor(fexact);
  const frac = fexact - i0;
  const ok = (i: number) => {
    const im = frames[i];
    return !!(im && im.complete && im.naturalWidth);
  };
  ctx.clearRect(0, 0, w, h);
  if (!ok(i0)) {
    // Frame cible pas encore chargée → on dessine la plus proche disponible.
    for (let r = 1; r < count; r++) {
      if (ok(i0 - r)) return drawCover(ctx, frames[i0 - r], w, h, 1);
      if (ok(i0 + r)) return drawCover(ctx, frames[i0 + r], w, h, 1);
    }
    return;
  }
  drawCover(ctx, frames[i0], w, h, 1);
  const i1 = Math.min(i0 + 1, count - 1);
  if (frac > 0.001 && i1 !== i0 && ok(i1)) drawCover(ctx, frames[i1], w, h, frac);
}

/* ------------------------------------------------------------------ */
/* La voiture : cutout photoréaliste si dispo, sinon silhouette argent. */
/* ------------------------------------------------------------------ */
function carBeat(p: number, w: number, h: number, hY: number) {
  // Renvoie position, échelle, fondu + clés d'angle (pour l'orbite).
  let cx = w * 0.5;
  let cy = hY;
  let scale = 0.12; // fraction de la hauteur viewport
  let alpha = 1;
  let keyA: keyof HeroAssets = "front";
  let keyB: keyof HeroAssets = "front";
  let mix = 0; // 0 = keyA, 1 = keyB
  let mirror = false;

  if (p < 0.18) {
    const u = seg(p, 0, 0.18);
    scale = lerp(0.05, 0.16, u);
    cy = hY + lerp(2, h * 0.05, u);
    alpha = clamp(u * 1.4);
  } else if (p < 0.5) {
    const u = seg(p, 0.18, 0.5);
    scale = lerp(0.16, 0.5, u);
    cy = lerp(hY + h * 0.05, h * 0.62, u);
    cx = lerp(w * 0.5, w * 0.47, u);
  } else if (p < 0.74) {
    const u = seg(p, 0.5, 0.74);
    scale = lerp(0.5, 0.72, u);
    cy = h * 0.6;
    cx = lerp(w * 0.48, w * 0.56, u); // glisse le long du flanc
  } else if (p < 0.9) {
    // Orbite douce : front → face → front miroir (vrai 360 photo)
    const u = seg(p, 0.74, 0.9);
    scale = 0.64;
    cy = h * 0.58;
    cx = w * 0.5;
    if (u < 0.5) {
      keyA = "front";
      keyB = "face";
      mix = smooth(u / 0.5);
    } else {
      keyA = "face";
      keyB = "front";
      mirror = true; // l'autre 3/4 par miroir
      mix = smooth((u - 0.5) / 0.5);
    }
  } else {
    const u = seg(p, 0.9, 1);
    scale = lerp(0.64, 0.1, u);
    cy = lerp(h * 0.58, hY + h * 0.02, u);
    cx = w * 0.5;
    alpha = lerp(1, 0.45, u);
  }
  return { cx, cy, scale, alpha, keyA, keyB, mix, mirror };
}

function drawCar(ctx: CanvasRenderingContext2D, s: DrawState, hY: number) {
  const { p, w, h, assets } = s;
  const b = carBeat(p, w, h, hY);
  const targetH = h * b.scale;

  const imgA = assets[b.keyA];
  const imgB = b.mix > 0 ? assets[b.keyB] : null;

  // Ombre de contact
  ctx.save();
  ctx.globalAlpha = b.alpha * 0.5;
  ctx.fillStyle = "rgba(0,0,0,0.55)";
  ctx.beginPath();
  ctx.ellipse(b.cx, b.cy + targetH * 0.46, targetH * 0.62, targetH * 0.1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const paint = (img: HTMLImageElement, alpha: number, mirror: boolean) => {
    const ratio = img.naturalWidth / img.naturalHeight || 2.2;
    const drawH = targetH;
    const drawW = drawH * ratio;
    ctx.save();
    ctx.globalAlpha = b.alpha * alpha;
    ctx.translate(b.cx, b.cy);
    if (mirror) ctx.scale(-1, 1);
    ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
  };

  if (imgA && imgA.complete && imgA.naturalWidth) {
    const bReady = !!(imgB && imgB.complete && imgB.naturalWidth);
    // tant que la cible d'orbite n'est pas chargée, on garde A à pleine opacité (pas de trou noir)
    paint(imgA, bReady ? 1 - b.mix : 1, b.mirror && b.keyA === "front");
    if (bReady && imgB) paint(imgB, b.mix, b.mirror && b.keyB === "front");
    // glacis chaud (rim light du couchant)
    ctx.save();
    ctx.globalCompositeOperation = "overlay";
    ctx.globalAlpha = b.alpha * 0.35;
    const rim = ctx.createLinearGradient(b.cx - targetH, 0, b.cx + targetH, 0);
    rim.addColorStop(0, "rgba(200,150,42,0)");
    rim.addColorStop(0.5, "rgba(232,178,74,0.5)");
    rim.addColorStop(1, "rgba(200,150,42,0)");
    ctx.fillStyle = rim;
    ctx.fillRect(b.cx - targetH * 1.3, b.cy - targetH, targetH * 2.6, targetH * 2);
    ctx.restore();
  } else {
    drawCarSilhouette(ctx, b.cx, b.cy, targetH, b.alpha);
  }
}

/** Repli sans asset : silhouette de roadster argent (« la lame d'argent »). */
function drawCarSilhouette(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  hh: number,
  alpha: number,
) {
  const ww = hh * 2.4;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx - ww / 2, cy - hh / 2);
  const body = ctx.createLinearGradient(0, 0, 0, hh);
  body.addColorStop(0, "#e9e7df");
  body.addColorStop(0.5, "#b9b6ad");
  body.addColorStop(1, "#6f6c64");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(ww * 0.04, hh * 0.66);
  ctx.quadraticCurveTo(ww * 0.16, hh * 0.4, ww * 0.34, hh * 0.4);
  ctx.quadraticCurveTo(ww * 0.46, hh * 0.16, ww * 0.6, hh * 0.4);
  ctx.quadraticCurveTo(ww * 0.84, hh * 0.42, ww * 0.96, hh * 0.66);
  ctx.quadraticCurveTo(ww * 0.5, hh * 0.82, ww * 0.04, hh * 0.66);
  ctx.closePath();
  ctx.fill();
  // roues
  ctx.fillStyle = "#0e0c0a";
  for (const rx of [ww * 0.26, ww * 0.74]) {
    ctx.beginPath();
    ctx.arc(rx, hh * 0.68, hh * 0.13, 0, Math.PI * 2);
    ctx.fill();
  }
  // liseré ocre
  ctx.strokeStyle = "rgba(200,150,42,0.5)";
  ctx.lineWidth = Math.max(1, hh * 0.012);
  ctx.stroke();
  ctx.restore();
}
