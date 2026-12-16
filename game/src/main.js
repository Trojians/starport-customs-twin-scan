// Starport Customs: Twin Scan — game shell: menu, HUD, input, scoring.
//
// You inspect two scanner pictures of the same starport scene. Click a
// difference on either scan, or aim the crosshair with arrow keys / WASD
// (a ghost ring mirrors on the other scan) and press Enter. Quick finds
// chain a combo multiplier; wrong clicks cost points and time; three
// hints per scene pulse around an unfound difference. Stars persist.

import { SCENES, PANEL_W, PANEL_H, diffsOf, diffHit, drawScene } from './scenes.js';
import { sfx } from './audio.js';

const W = 1280, H = 800;
const PANELS = [
  { x: 22, y: 118, w: 606, h: 540, label: 'SCAN A' },
  { x: 652, y: 118, w: 606, h: 540, label: 'TWIN SCAN' },
];
const canvas = document.getElementById('game');
canvas.width = W; canvas.height = H;
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

function fit() {
  const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
  canvas.style.width = `${Math.floor(W * scale)}px`;
  canvas.style.height = `${Math.floor(H * scale)}px`;
}
window.addEventListener('resize', fit);
fit();

const FONT = '"Segoe UI", system-ui, -apple-system, sans-serif';
const store = {
  get stars() {
    try { return JSON.parse(localStorage.getItem('starport-customs-stars') || '{}'); }
    catch { return {}; }
  },
  setStars(id, n) {
    try {
      const all = this.stars;
      if ((all[id] || 0) < n) { all[id] = n; localStorage.setItem('starport-customs-stars', JSON.stringify(all)); }
    } catch { /* private mode: stars just do not persist */ }
  },
};

const game = {
  mode: 'menu', // menu | play | pause | win
  sceneIndex: 0,
  found: new Set(),
  elapsed: 0,
  score: 0,
  combo: 0,
  comboTimer: 0,
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  hint: null, // { prop, until }
  wrongMarks: [], // { x, y, panel, until }
  floats: [], // { x, y, text, color, until, born }
  aim: { x: 300, y: 270, visible: false },
  mouse: null,
  shake: 0,
  message: '',
  messageUntil: 0,
  winAt: 0,
  finalScore: 0,
  timeBonus: 0,
  stars: 0,
  frozen: false, // screenshot staging
  t: 0,
};
const scene = () => SCENES[game.sceneIndex];
const diffs = () => diffsOf(scene());
const remaining = () => diffs().length - game.found.size;

function announce(text) { statusEl.textContent = text; }
function say(text, secs = 3.2) {
  game.message = text;
  game.messageUntil = game.t + secs;
  announce(text);
}

function startScene(index) {
  game.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  game.mode = 'play';
  game.found = new Set();
  game.elapsed = 0;
  game.score = 0;
  game.combo = 0;
  game.comboTimer = 0;
  game.mistakes = 0;
  game.hintsLeft = 3;
  game.hintsUsed = 0;
  game.hint = null;
  game.wrongMarks = [];
  game.floats = [];
  game.aim = { x: 300, y: 270, visible: false };
  say(`${scene().name}: find ${diffs().length} differences between the scans.`);
}

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function guess(px, py, panelIndex) {
  if (game.mode !== 'play') return;
  const hit = diffs().find((p) => {
    if (game.found.has(p)) return false;
    const h = diffHit(p);
    return Math.hypot(px - h.x, py - h.y) <= h.r;
  });
  if (hit) {
    game.found.add(hit);
    game.combo = game.comboTimer > 0 ? Math.min(game.combo + 1, 5) : 1;
    game.comboTimer = 6;
    const gained = 100 * game.combo;
    game.score += gained;
    if (game.hint && game.hint.prop === hit) game.hint = null;
    const h = diffHit(hit);
    game.floats.push({
      x: h.x, y: h.y - h.r - 8, panel: panelIndex,
      text: `+${gained}${game.combo > 1 ? `  COMBO x${game.combo}` : ''}`,
      color: '#8ef2b0', born: game.t, until: game.t + 1.4,
    });
    sfx.find(game.combo);
    if (remaining() === 0) return finishScene();
    say(`Found: ${hit.label}. ${remaining()} still hiding.`);
  } else {
    game.mistakes += 1;
    game.combo = 0;
    game.comboTimer = 0;
    game.score = Math.max(0, game.score - 50);
    game.elapsed += 5;
    game.shake = 0.35;
    game.wrongMarks.push({ x: px, y: py, panel: panelIndex, until: game.t + 0.9 });
    game.floats.push({
      x: px, y: py - 26, panel: panelIndex, text: '-50  +5s',
      color: '#ff8fa8', born: game.t, until: game.t + 1.2,
    });
    sfx.wrong();
    say('No difference there — customs fines you 50 points and 5 seconds.');
  }
}

function finishScene() {
  game.timeBonus = Math.max(0, Math.round((scene().par - game.elapsed) * 10));
  game.finalScore = game.score + game.timeBonus;
  let stars = 1;
  if (game.elapsed <= scene().par * 1.35 && game.mistakes <= 5) stars = 2;
  if (game.elapsed <= scene().par && game.mistakes <= 2 && game.hintsUsed === 0) stars = 3;
  game.stars = stars;
  game.mode = 'win';
  game.winAt = game.t;
  store.setStars(scene().id, stars);
  sfx.win();
  say(`${scene().name} cleared in ${fmtTime(game.elapsed)} with ${stars} star${stars > 1 ? 's' : ''}.`);
}

function useHint() {
  if (game.mode !== 'play') return;
  const left = diffs().filter((p) => !game.found.has(p));
  if (!left.length) return;
  if (game.hintsLeft <= 0) { say('No hints left in this scene. Trust your scanner eyes.'); return; }
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score - 150);
  const prop = left[Math.floor(Math.random() * left.length)];
  game.hint = { prop, until: game.t + 2.6 };
  sfx.hint();
  say(`Hint spent (-150): watch the cyan rings. ${game.hintsLeft} hint${game.hintsLeft === 1 ? '' : 's'} left.`);
}

// ---------- drawing helpers ----------
function rr(x, y, w, h, r) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function text(str, x, y, size, color, align = 'left', weight = 700) {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}
function chip(x, y, w, h, fill, stroke) {
  rr(x, y, w, h, h / 2);
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
}
function starShape(x, y, r, fill) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = fill; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5;
    const rad = i % 2 ? r * 0.48 : r;
    if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
    else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
}

const buttons = [];
function button(id, x, y, w, h, label, accent = '#37e0d4') {
  buttons.push({ id, x, y, w, h });
  const hover = game.mouse && game.mouse.x >= x && game.mouse.x <= x + w &&
    game.mouse.y >= y && game.mouse.y <= y + h;
  chip(x, y, w, h, hover ? 'rgba(55,224,212,0.28)' : 'rgba(24,34,78,0.92)', accent);
  text(label, x + w / 2, y + h / 2 + 1, 17, '#eaf6ff', 'center', 800);
}

function drawPanel(panel, twin) {
  const shakeX = game.shake > 0 ? Math.sin(game.t * 70) * 5 * game.shake / 0.35 : 0;
  ctx.save();
  ctx.translate(panel.x + shakeX, panel.y);
  // frame glow
  ctx.shadowColor = twin ? 'rgba(255,93,143,0.45)' : 'rgba(55,224,212,0.45)';
  ctx.shadowBlur = 22;
  rr(0, 0, panel.w, panel.h, 18);
  ctx.fillStyle = '#0d1533'; ctx.fill();
  ctx.shadowBlur = 0;
  ctx.save();
  rr(3, 3, panel.w - 6, panel.h - 6, 15);
  ctx.clip();
  ctx.translate(3, 0);
  ctx.scale((panel.w - 6) / PANEL_W, panel.h / PANEL_H);
  drawScene(ctx, scene(), twin, game.t);
  ctx.restore();
  ctx.strokeStyle = twin ? '#ff5d8f' : '#37e0d4';
  ctx.lineWidth = 3;
  rr(1.5, 1.5, panel.w - 3, panel.h - 3, 18); ctx.stroke();
  // scan label
  chip(14, 12, 128, 34, 'rgba(7,11,29,0.82)', twin ? '#ff5d8f' : '#37e0d4');
  text(panel.label, 78, 30, 17, twin ? '#ffb3cd' : '#a3f2ec', 'center', 900);
  ctx.restore();

  // markers in panel space
  const toScreen = (px, py) => [
    panel.x + shakeX + 3 + px * (panel.w - 6) / PANEL_W,
    panel.y + py * panel.h / PANEL_H,
  ];
  for (const p of diffs()) {
    if (!game.found.has(p)) continue;
    const h = diffHit(p);
    const [mx, my] = toScreen(h.x, h.y);
    const r = h.r * (panel.w - 6) / PANEL_W;
    const pulse = 1 + Math.sin(game.t * 3.2) * 0.035;
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.arc(mx, my, r * pulse, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,209,102,0.4)'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(mx, my, r * pulse, 0, Math.PI * 2); ctx.stroke();
    // green check badge
    const bx = mx + r * 0.72, by = my - r * 0.72;
    ctx.fillStyle = '#2fbf71';
    ctx.beginPath(); ctx.arc(bx, by, 15, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#eafff2'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - 7, by + 0.5); ctx.lineTo(bx - 2, by + 6); ctx.lineTo(bx + 8, by - 6);
    ctx.stroke();
  }
  if (game.hint && game.t < game.hint.until && !game.found.has(game.hint.prop)) {
    const h = diffHit(game.hint.prop);
    const [mx, my] = toScreen(h.x, h.y);
    const phase = (game.t * 1.6) % 1;
    for (const off of [0, 0.5]) {
      const u = (phase + off) % 1;
      ctx.strokeStyle = `rgba(55,224,212,${0.95 - u * 0.8})`;
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(mx, my, (h.r + 6) * (0.75 + u * 0.55), 0, Math.PI * 2); ctx.stroke();
    }
    text('HINT', mx, my - h.r - 22, 16, '#37e0d4', 'center', 900);
  }
  for (const m of game.wrongMarks) {
    const [mx, my] = toScreen(m.x, m.y);
    const a = Math.max(0, (m.until - game.t) / 0.9);
    ctx.strokeStyle = `rgba(255,77,109,${a})`; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(mx - 17, my - 17); ctx.lineTo(mx + 17, my + 17);
    ctx.moveTo(mx + 17, my - 17); ctx.lineTo(mx - 17, my + 17);
    ctx.stroke();
    ctx.strokeStyle = `rgba(255,77,109,${a * 0.6})`; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(mx, my, 27, 0, Math.PI * 2); ctx.stroke();
  }
  for (const f of game.floats) {
    if (f.panel !== (twin ? 1 : 0)) continue;
    const [mx, my] = toScreen(f.x, f.y);
    const age = game.t - f.born;
    const a = Math.max(0, 1 - age / (f.until - f.born));
    ctx.globalAlpha = a;
    text(f.text, mx, my - age * 34, 21, f.color, 'center', 900);
    ctx.globalAlpha = 1;
  }
  // crosshair / hover ghost ring on both scans
  if (game.mode === 'play') {
    let aim = null;
    if (game.aim.visible) aim = game.aim;
    else if (game.mouse) {
      for (const pn of PANELS) {
        if (game.mouse.x >= pn.x && game.mouse.x <= pn.x + pn.w &&
            game.mouse.y >= pn.y && game.mouse.y <= pn.y + pn.h) {
          aim = {
            x: (game.mouse.x - pn.x - 3) * PANEL_W / (pn.w - 6),
            y: (game.mouse.y - pn.y) * PANEL_H / pn.h,
          };
        }
      }
    }
    if (aim) {
      const [mx, my] = toScreen(aim.x, aim.y);
      ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(mx, my, 21, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(55,224,212,0.9)';
      ctx.beginPath();
      ctx.moveTo(mx - 30, my); ctx.lineTo(mx - 12, my);
      ctx.moveTo(mx + 12, my); ctx.lineTo(mx + 30, my);
      ctx.moveTo(mx, my - 30); ctx.lineTo(mx, my - 12);
      ctx.moveTo(mx, my + 12); ctx.lineTo(mx, my + 30);
      ctx.stroke();
      ctx.fillStyle = '#ffd166';
      ctx.beginPath(); ctx.arc(mx, my, 3.5, 0, Math.PI * 2); ctx.fill();
    }
  }
}

function drawHeader() {
  text('STARPORT CUSTOMS', 24, 30, 21, '#37e0d4', 'left', 900);
  text(scene().name, 24, 62, 30, '#ffffff', 'left', 900);
  text(`Scene ${game.sceneIndex + 1} of ${SCENES.length}  ·  par ${fmtTime(scene().par)}`,
    24, 92, 16, '#9fb4e8', 'left', 600);
  // remaining counter: the loudest thing on screen
  const rem = remaining();
  chip(462, 14, 356, 66, rem === 0 ? 'rgba(47,191,113,0.9)' : 'rgba(255,93,143,0.92)', '#ffd166');
  text(rem === 0 ? 'ALL FOUND!' : `${rem} DIFFERENCE${rem === 1 ? '' : 'S'} LEFT`,
    640, 48, 31, '#ffffff', 'center', 900);
  // found dots
  const total = diffs().length;
  const dotW = 26;
  const x0 = 640 - (total * dotW) / 2 + dotW / 2;
  for (let i = 0; i < total; i++) {
    const found = i < game.found.size;
    ctx.fillStyle = found ? '#2fbf71' : 'rgba(255,255,255,0.16)';
    ctx.beginPath(); ctx.arc(x0 + i * dotW, 96, 9, 0, Math.PI * 2); ctx.fill();
    if (found) {
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x0 + i * dotW - 4.5, 96.5); ctx.lineTo(x0 + i * dotW - 1, 100);
      ctx.lineTo(x0 + i * dotW + 5, 92);
      ctx.stroke();
    } else {
      ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x0 + i * dotW, 96, 9, 0, Math.PI * 2); ctx.stroke();
    }
  }
  // timer / score / combo
  text('TIME', 884, 28, 14, '#9fb4e8', 'left', 800);
  text(fmtTime(game.elapsed), 884, 58, 32, game.elapsed > scene().par ? '#ffb35c' : '#ffffff', 'left', 900);
  text('SCORE', 1006, 28, 14, '#9fb4e8', 'left', 800);
  text(String(game.mode === 'win' ? game.finalScore : game.score), 1006, 58, 32, '#ffd166', 'left', 900);
  text('COMBO', 1140, 28, 14, '#9fb4e8', 'left', 800);
  text(game.combo > 1 ? `x${game.combo}` : '—', 1140, 58, 32,
    game.combo > 1 ? '#ff7ab8' : '#5a6aa8', 'left', 900);
  if (game.combo > 1 && game.comboTimer > 0) {
    rr(1140, 82, 92, 8, 4); ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fill();
    rr(1140, 82, 92 * Math.min(1, game.comboTimer / 6), 8, 4);
    ctx.fillStyle = '#ff7ab8'; ctx.fill();
  }
  text(sfx.muted ? 'M  sound off' : 'M  sound on', 884, 96, 14, '#7d8fc4', 'left', 600);
}

function drawFooter() {
  // found-label chips
  const foundList = diffs().filter((p) => game.found.has(p));
  text('FOUND', 24, 686, 14, '#8ef2b0', 'left', 900);
  let cx = 92;
  if (!foundList.length) text('nothing yet — the twin scan is hiding something…', cx, 686, 16, '#7d8fc4');
  for (const p of foundList) {
    ctx.font = `700 15px ${FONT}`;
    const w = ctx.measureText(p.label).width + 30;
    if (cx + w > 880) break;
    chip(cx, 672, w, 28, 'rgba(47,191,113,0.22)', 'rgba(142,242,176,0.7)');
    text(`✓ ${p.label}`, cx + w / 2, 687, 15, '#c9f7da', 'center', 700);
    cx += w + 8;
  }
  // message line
  if (game.t < game.messageUntil) {
    text(game.message, 24, 724, 18, '#ffe9a3', 'left', 700);
  } else {
    text(scene().blurb, 24, 724, 17, '#9fb4e8', 'left', 600);
  }
  text('Click a difference on either scan · Arrows/WASD + Enter to aim · H hint · P pause · R restart · Esc menu · 1–6 scenes',
    24, 762, 15.5, '#7d8fc4', 'left', 600);
  button('hint', 896, 700, 112, 44, `HINT  (${game.hintsLeft})`, '#37e0d4');
  button('pause', 1018, 700, 104, 44, game.mode === 'pause' ? 'RESUME' : 'PAUSE', '#ffd166');
  button('menu', 1132, 700, 124, 44, 'MENU', '#ff7ab8');
}

function drawMenu() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0a1030'); g.addColorStop(0.6, '#1b2456'); g.addColorStop(1, '#33102e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // backdrop: first scene, dimmed, both scans peeking at the edges
  ctx.save(); ctx.globalAlpha = 0.32;
  ctx.translate(-260, 150); ctx.scale(1.05, 1.05);
  drawScene(ctx, SCENES[0], false, game.t);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.32;
  ctx.translate(880, 150); ctx.scale(1.05, 1.05);
  drawScene(ctx, SCENES[0], true, game.t);
  ctx.restore();
  ctx.fillStyle = 'rgba(7,11,29,0.45)'; ctx.fillRect(0, 0, W, H);

  text('STARPORT CUSTOMS', 640, 74, 54, '#ffffff', 'center', 900);
  text('T W I N   S C A N', 640, 122, 30, '#37e0d4', 'center', 900);
  text('Two scanner pictures of the same bay. The twin hides 10 quiet changes — click every one you spot.',
    640, 162, 19, '#c9d4f2', 'center', 600);
  text('Chain finds for combo points · wrong clicks cost 50 + 5s · 3 hints per scene · beat par for 3 stars',
    640, 190, 16, '#9fb4e8', 'center', 600);

  const stars = store.stars;
  const cardW = 392, cardH = 232, gap = 24;
  const x0 = (W - (cardW * 3 + gap * 2)) / 2, y0 = 222;
  SCENES.forEach((sc, i) => {
    const cx = x0 + (i % 3) * (cardW + gap);
    const cy = y0 + Math.floor(i / 3) * (cardH + 20);
    buttons.push({ id: `scene:${i}`, x: cx, y: cy, w: cardW, h: cardH });
    const hover = game.mouse && game.mouse.x >= cx && game.mouse.x <= cx + cardW &&
      game.mouse.y >= cy && game.mouse.y <= cy + cardH;
    ctx.save();
    rr(cx, cy, cardW, cardH, 18);
    ctx.fillStyle = '#0d1533'; ctx.fill();
    ctx.clip();
    ctx.translate(cx + 6, cy + 6);
    ctx.scale((cardW - 12) / PANEL_W, (cardH - 64) / PANEL_H);
    drawScene(ctx, sc, i % 2 === 1, game.t);
    ctx.restore();
    ctx.strokeStyle = hover ? '#ffd166' : sc.accent;
    ctx.lineWidth = hover ? 4 : 2.5;
    rr(cx, cy, cardW, cardH, 18); ctx.stroke();
    text(`${i + 1}. ${sc.name}`, cx + 16, cy + cardH - 38, 20, '#ffffff', 'left', 900);
    text(`${diffsOf(sc).length} differences · par ${fmtTime(sc.par)}`, cx + 16, cy + cardH - 14, 15, '#9fb4e8', 'left', 600);
    const earned = stars[sc.id] || 0;
    for (let sIdx = 0; sIdx < 3; sIdx++) {
      starShape(cx + cardW - 96 + sIdx * 34, cy + cardH - 28, 14,
        sIdx < earned ? '#ffd166' : 'rgba(255,255,255,0.18)');
    }
  });
  text('Click a scene, or press 1–6 · Arrows/WASD + Enter aims the crosshair · H hint · P pause · M mute',
    640, 758, 16, '#9fb4e8', 'center', 600);
}

function drawOverlay() {
  if (game.mode === 'pause') {
    ctx.fillStyle = 'rgba(7,11,29,0.68)'; ctx.fillRect(0, 0, W, H);
    rr(440, 272, 400, 256, 24);
    ctx.fillStyle = '#101a3d'; ctx.fill();
    ctx.strokeStyle = '#ffd166'; ctx.lineWidth = 3; ctx.stroke();
    text('PAUSED', 640, 336, 44, '#ffffff', 'center', 900);
    text('The scanner holds its breath.', 640, 382, 18, '#9fb4e8', 'center', 600);
    button('resume', 520, 414, 240, 52, 'RESUME  (P)', '#37e0d4');
    button('menu2', 520, 476, 240, 44, 'MENU  (Esc)', '#ff7ab8');
  } else if (game.mode === 'win') {
    ctx.fillStyle = 'rgba(7,11,29,0.55)'; ctx.fillRect(0, 0, W, H);
    rr(390, 186, 500, 442, 26);
    ctx.fillStyle = 'rgba(16,26,61,0.96)'; ctx.fill();
    ctx.strokeStyle = '#2fbf71'; ctx.lineWidth = 3.5; ctx.stroke();
    text('SCAN CLEARED!', 640, 236, 42, '#8ef2b0', 'center', 900);
    text(scene().name, 640, 276, 20, '#c9d4f2', 'center', 700);
    for (let i = 0; i < 3; i++) {
      const appear = game.t - game.winAt > 0.35 + i * 0.3;
      const pop = appear ? Math.min(1, (game.t - game.winAt - 0.35 - i * 0.3) * 4) : 0;
      starShape(560 + i * 80, 330, 34 * (0.4 + 0.6 * pop),
        i < game.stars && appear ? '#ffd166' : 'rgba(255,255,255,0.16)');
    }
    const rows = [
      ['Time', `${fmtTime(game.elapsed)}  (par ${fmtTime(scene().par)})`],
      ['Mistakes', String(game.mistakes)],
      ['Hints used', String(game.hintsUsed)],
      ['Find score', String(game.score)],
      ['Time bonus', `+${game.timeBonus}`],
    ];
    rows.forEach(([k, val], i) => {
      text(k, 470, 388 + i * 29, 18, '#9fb4e8', 'left', 600);
      text(val, 810, 388 + i * 29, 18, '#ffffff', 'right', 800);
    });
    text(`TOTAL  ${game.finalScore}`, 640, 388 + rows.length * 29 + 8, 26, '#ffd166', 'center', 900);
    const last = game.sceneIndex === SCENES.length - 1;
    button('next', 440, 556, 190, 50, last ? 'MENU' : 'NEXT SCAN ▸', '#2fbf71');
    button('replay', 650, 556, 190, 50, 'REPLAY  (R)', '#37e0d4');
  }
}

function draw() {
  buttons.length = 0;
  if (game.mode === 'menu') { drawMenu(); return; }
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0a1030'); g.addColorStop(1, '#141038');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // centre scanner beam between the panels
  const beamY = 118 + ((game.t * 90) % 540);
  const bg = ctx.createLinearGradient(628, 0, 652, 0);
  bg.addColorStop(0, 'rgba(55,224,212,0)');
  bg.addColorStop(0.5, 'rgba(55,224,212,0.5)');
  bg.addColorStop(1, 'rgba(255,93,143,0)');
  ctx.fillStyle = bg; ctx.fillRect(628, 118, 24, 540);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(636, beamY, 8, 3);
  drawHeader();
  drawPanel(PANELS[0], false);
  drawPanel(PANELS[1], true);
  drawFooter();
  drawOverlay();
}

// ---------- input ----------
function toGame(ev) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (ev.clientX - rect.left) * W / rect.width,
    y: (ev.clientY - rect.top) * H / rect.height,
  };
}
canvas.addEventListener('pointermove', (ev) => { game.mouse = toGame(ev); });
canvas.addEventListener('pointerdown', (ev) => {
  const p = toGame(ev);
  game.mouse = p;
  game.aim.visible = false;
  for (const b of [...buttons].reverse()) {
    if (p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h) {
      pressButton(b.id);
      return;
    }
  }
  if (game.mode !== 'play') return;
  PANELS.forEach((panel, i) => {
    if (p.x >= panel.x && p.x <= panel.x + panel.w && p.y >= panel.y && p.y <= panel.y + panel.h) {
      guess((p.x - panel.x - 3) * PANEL_W / (panel.w - 6),
        (p.y - panel.y) * PANEL_H / panel.h, i);
    }
  });
});

function pressButton(id) {
  sfx.click();
  if (id.startsWith('scene:')) startScene(Number(id.slice(6)));
  else if (id === 'hint') useHint();
  else if (id === 'pause') togglePause();
  else if (id === 'resume') togglePause();
  else if (id === 'menu' || id === 'menu2') { game.mode = 'menu'; say('Choose a scene to inspect.'); }
  else if (id === 'next') {
    if (game.sceneIndex === SCENES.length - 1) game.mode = 'menu';
    else startScene(game.sceneIndex + 1);
  } else if (id === 'replay') startScene(game.sceneIndex);
}
function togglePause() {
  if (game.mode === 'play') { game.mode = 'pause'; sfx.pause(); }
  else if (game.mode === 'pause') { game.mode = 'play'; sfx.click(); }
}

const keysDown = new Set();
window.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) ev.preventDefault();
  keysDown.add(k);
  if (k >= '1' && k <= '6' && game.mode !== 'pause') { startScene(Number(k) - 1); return; }
  if (k === 'm') { say(sfx.toggleMute() ? 'Sound off.' : 'Sound on.'); return; }
  if (game.mode === 'menu') {
    if (k === 'enter' || k === ' ') startScene(0);
    return;
  }
  if (k === 'escape') { game.mode = 'menu'; return; }
  if (k === 'p') { togglePause(); return; }
  if (game.mode === 'pause') return;
  if (k === 'r') { startScene(game.sceneIndex); return; }
  if (game.mode === 'win') {
    if (k === 'enter' || k === ' ' || k === 'n') pressButton('next');
    return;
  }
  if (game.mode !== 'play') return;
  if (k === 'h') useHint();
  if (k === 'enter' || k === ' ') {
    game.aim.visible = true;
    guess(game.aim.x, game.aim.y, 0);
  }
});
window.addEventListener('keyup', (ev) => keysDown.delete(ev.key.toLowerCase()));

// ---------- screenshot staging (?shot=...) ----------
// Real renders of the game code, posed mid-inspection so the cover shows
// both scans, found markers and the remaining counter at a glance.
function stage(shot) {
  const conf = {
    dock: { scene: 0, found: 3, elapsed: 42, score: 1250, combo: 3, aimAt: 3 },
    hydro: { scene: 1, found: 4, elapsed: 58, score: 1600, combo: 2, hintAt: 4, aimAt: 5 },
    repair: { scene: 2, found: 3, elapsed: 51, score: 1100, combo: 0, aimAt: 3 },
    win: { scene: 5, found: 10, elapsed: 74, score: 3100, combo: 0 },
  }[shot];
  if (!conf) return;
  startScene(conf.scene);
  const list = diffs();
  for (let i = 0; i < conf.found; i++) game.found.add(list[i]);
  game.elapsed = conf.elapsed;
  game.score = conf.score;
  game.combo = conf.combo;
  game.comboTimer = conf.combo > 1 ? 4.2 : 0;
  game.hintsLeft = conf.hintAt !== undefined ? 2 : 3;
  game.hintsUsed = conf.hintAt !== undefined ? 1 : 0;
  game.frozen = true;
  game.t = 12.5;
  if (conf.hintAt !== undefined) game.hint = { prop: list[conf.hintAt], until: game.t + 99 };
  if (conf.aimAt !== undefined) {
    const h = diffHit(list[conf.aimAt]);
    game.aim = { x: h.x, y: h.y, visible: true };
  }
  game.message = '';
  game.messageUntil = 0;
  if (shot === 'win') {
    game.mistakes = 1;
    finishScene();
    game.winAt = game.t - 2; // stars fully popped for the still
  }
}
const shotParam = new URLSearchParams(window.location.search).get('shot');
if (shotParam) stage(shotParam);

// test hook (playtest drives real clicks/keys; this only reads state)
window.__starport = {
  get state() {
    return {
      mode: game.mode, scene: scene().id, found: game.found.size,
      remaining: remaining(), score: game.score, mistakes: game.mistakes,
      hintsLeft: game.hintsLeft, elapsed: Math.round(game.elapsed),
      aim: { ...game.aim },
      diffs: diffs().map((p) => ({ label: p.label, ...diffHit(p), found: game.found.has(p) })),
      panels: PANELS,
    };
  },
};

// ---------- loop ----------
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!game.frozen) {
    game.t += dt;
    if (game.mode === 'play') {
      game.elapsed += dt;
      if (game.comboTimer > 0) {
        game.comboTimer -= dt;
        if (game.comboTimer <= 0) game.combo = 0;
      }
      // keyboard aim glide
      const speed = 340 * dt;
      let moved = false;
      if (keysDown.has('arrowleft') || keysDown.has('a')) { game.aim.x -= speed; moved = true; }
      if (keysDown.has('arrowright') || keysDown.has('d')) { game.aim.x += speed; moved = true; }
      if (keysDown.has('arrowup') || keysDown.has('w')) { game.aim.y -= speed; moved = true; }
      if (keysDown.has('arrowdown') || keysDown.has('s')) { game.aim.y += speed; moved = true; }
      if (moved) {
        game.aim.visible = true;
        game.aim.x = Math.max(8, Math.min(PANEL_W - 8, game.aim.x));
        game.aim.y = Math.max(8, Math.min(PANEL_H - 8, game.aim.y));
      }
    }
    if (game.shake > 0) game.shake = Math.max(0, game.shake - dt);
    game.wrongMarks = game.wrongMarks.filter((m) => m.until > game.t);
    game.floats = game.floats.filter((f) => f.until > game.t);
    if (game.hint && game.t > game.hint.until) game.hint = null;
  }
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
announce('Starport Customs Twin Scan. Choose a scene, then click the differences between the two scans.');
