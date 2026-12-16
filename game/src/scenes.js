// Starport Customs: Twin Scan — scene data and procedural painting.
//
// Every scene is one list of props painted twice: once as SCAN A and once as
// the TWIN SCAN. A prop may carry a difference `d`; the twin applies exactly
// that one change (hidden, shown, recoloured, moved, resized, re-varianted,
// re-lettered or flipped), so the two pictures are identical apart from the
// declared differences. Seeded decoration and one shared clock keep stars,
// lights and drifting dust in sync on both scans.
//
// Panel space is 600 x 540. Prop: { t type, x, y, s size, c colour,
// v variant, txt sign text, d difference|null, label }.

const e = (t, x, y, s, c, v = 0, d = null, txt = '', label = '') =>
  ({ t, x, y, s, c, v, d, txt, label });

export const PANEL_W = 600;
export const PANEL_H = 540;

export const SCENES = [
  {
    id: 'dock', name: 'Docking Bay Alpha', par: 90, seed: 1103,
    sky: ['#101a3d', '#1d2c5e'], floor: '#27356b', accent: '#37e0d4', style: 'bay',
    blurb: 'A rocket, a saucer and one very smug customs robot.',
    props: [
      e('rocket', 168, 268, 104, '#e8ecf7', 0, { k: 'variant', v: 1 }, '', 'rocket stripes'),
      e('saucer', 438, 128, 62, '#9fb4e8', 0, { k: 'color', c: '#ff7ab8' }, '', 'saucer hull'),
      e('robot', 472, 392, 58, '#37e0d4', 0, { k: 'variant', v: 1 }, '', 'robot antenna'),
      e('alien', 318, 420, 44, '#7be382', 0, { k: 'variant', v: 1 }, '', 'pilot eyes'),
      e('crate', 84, 452, 44, '#f2a541', 0, { k: 'color', c: '#e4572e' }, '', 'orange crate'),
      e('crate', 150, 462, 36, '#4f7ddf', 1),
      e('crate', 112, 404, 34, '#8a6fe8', 2),
      e('barrel', 548, 462, 34, '#e4572e', 0),
      e('barrel', 500, 472, 30, '#37a6e0', 0, { k: 'variant', v: 1 }, '', 'barrel stripe'),
      e('cone', 262, 486, 26, '#ff8c42', 0, { k: 'hide' }, '', 'traffic cone'),
      e('cone', 356, 492, 24, '#ff8c42', 0),
      e('drone', 322, 150, 34, '#ffd166', 0, { k: 'move', dx: 44, dy: -26 }, '', 'drone drifted'),
      e('sign', 92, 96, 52, '#12204a', 0, { k: 'text', txt: 'BAY 9' }, 'BAY 7', 'bay number'),
      e('gauge', 540, 248, 34, '#ffd166', 0),
      e('gauge', 64, 210, 28, '#37e0d4', 1),
      e('lamp', 238, 66, 26, '#ffd166', 0),
      e('lamp', 402, 62, 26, '#ffd166', 0, { k: 'color', c: '#ff5d8f' }, '', 'hanging lamp'),
      e('battery', 404, 486, 30, '#7be382', 2),
      e('flag', 540, 356, 34, '#ff5d8f', 0),
      e('satellite', 512, 84, 30, '#c9d4f2', 0),
      e('gear', 292, 330, 30, '#8fa3c8', 0),
      e('wrench', 372, 356, 30, '#c9d4f2', 0),
      e('planet', 84, 300, 26, '#ff9e6e', 1),
      e('star', 250, 210, 16, '#ffe9a3', 0),
      e('star', 492, 180, 13, '#ffe9a3', 0),
      e('comet', 352, 84, 26, '#a3e7ff', 0),
    ],
  },
  {
    id: 'hydro', name: 'Hydroponics Dome', par: 95, seed: 2207,
    sky: ['#0d2b2e', '#17504a'], floor: '#1d5c46', accent: '#8ef2b0', style: 'dome',
    blurb: 'Moon-melons, singing mushrooms and one illegal fern.',
    props: [
      e('plant', 110, 400, 66, '#3fbf72', 0, { k: 'variant', v: 1 }, '', 'melon fruit'),
      e('plant', 492, 408, 60, '#2ea86a', 2),
      e('plant', 300, 452, 52, '#57d98d', 1, { k: 'color', c: '#b388ff' }, '', 'violet fern'),
      e('mushroom', 196, 470, 40, '#ff7ab8', 0, { k: 'variant', v: 1 }, '', 'mushroom spots'),
      e('mushroom', 404, 478, 34, '#ffd166', 1),
      e('mushroom', 540, 486, 28, '#7ad0ff', 0, { k: 'hide' }, '', 'blue mushroom'),
      e('tank', 452, 210, 62, '#37a6e0', 0, { k: 'variant', v: 1 }, '', 'tank fish'),
      e('alien', 150, 300, 46, '#a3e7ff', 1, { k: 'variant', v: 2 }, '', 'gardener hat'),
      e('robot', 330, 330, 50, '#8ef2b0', 1),
      e('lamp', 110, 84, 28, '#ffe9a3', 0),
      e('lamp', 300, 66, 30, '#ffe9a3', 0, null, '', 'grow lamp'),
      e('lamp', 490, 84, 28, '#ffe9a3', 0),
      e('sign', 300, 140, 54, '#0d2b2e', 0, { k: 'text', txt: 'DOME 4' }, 'DOME 3', 'dome number'),
      e('crystal', 66, 486, 34, '#7ad0ff', 0),
      e('crystal', 548, 392, 30, '#ff9ee2', 1, { k: 'variant', v: 0 }, '', 'crystal shards'),
      e('egg', 232, 492, 28, '#fff3d6', 0, { k: 'variant', v: 1 }, '', 'spotted egg'),
      e('barrel', 66, 330, 32, '#37a6e0', 1),
      e('crate', 540, 310, 38, '#f2a541', 2),
      e('drone', 190, 170, 30, '#ffd166', 0, { k: 'move', dx: -40, dy: 30 }, '', 'watering drone'),
      e('butterfly', 420, 120, 26, '#ff9ee2', 0, null, '', 'butterfly wings'),
      e('butterfly', 96, 190, 22, '#a3e7ff', 1),
      e('gauge', 540, 140, 30, '#8ef2b0', 0),
      e('potion', 386, 492, 28, '#7be382', 0),
      e('star', 452, 66, 14, '#ffe9a3', 0),
      e('planet', 140, 110, 24, '#8ef2b0', 0),
    ],
  },
  {
    id: 'repair', name: 'Robot Repair Bay', par: 100, seed: 3311,
    sky: ['#241533', '#3a2154'], floor: '#43296b', accent: '#ffb35c', style: 'repair',
    blurb: 'Spare arms, loose gears and a robot who swears he is fine.',
    props: [
      e('robot', 170, 330, 84, '#ffb35c', 0, { k: 'variant', v: 2 }, '', 'chest lights'),
      e('robot', 452, 360, 62, '#7ad0ff', 1, { k: 'color', c: '#ff7ab8' }, '', 'pink robot'),
      e('robot', 316, 452, 44, '#8ef2b0', 2),
      e('gear', 92, 120, 38, '#c9d4f2', 0, { k: 'scale', f: 1.4 }, '', 'big gear'),
      e('gear', 512, 110, 32, '#8fa3c8', 1),
      e('gear', 300, 150, 28, '#ffd166', 0, null, '', 'teal gear'),
      e('wrench', 120, 486, 34, '#c9d4f2', 0, { k: 'flip' }, '', 'flipped wrench'),
      e('wrench', 540, 470, 30, '#ffb35c', 1),
      e('battery', 250, 492, 32, '#7be382', 3, { k: 'variant', v: 1 }, '', 'battery charge'),
      e('battery', 400, 496, 28, '#ffd166', 2),
      e('sign', 300, 76, 56, '#241533', 0, { k: 'text', txt: 'FIX-IT' }, 'FIX-1T', 'shop sign'),
      e('lamp', 96, 220, 28, '#ffd166', 0),
      e('lamp', 520, 226, 28, '#ffd166', 0, { k: 'hide' }, '', 'wall lamp'),
      e('crate', 66, 392, 40, '#8a6fe8', 0),
      e('crate', 548, 392, 38, '#f2a541', 1, { k: 'variant', v: 2 }, '', 'crate symbol'),
      e('drone', 392, 180, 32, '#ff7ab8', 0, { k: 'move', dx: 38, dy: 34 }, '', 'helper drone'),
      e('gauge', 196, 150, 32, '#ffb35c', 1),
      e('gauge', 452, 250, 28, '#37e0d4', 0),
      e('alien', 540, 300, 40, '#ffd166', 2, { k: 'variant', v: 0 }, '', 'mechanic eyes'),
      e('cone', 228, 420, 26, '#ff8c42', 0),
      e('barrel', 84, 300, 30, '#e4572e', 1),
      e('satellite', 160, 84, 28, '#c9d4f2', 1),
      e('star', 470, 70, 14, '#ffe9a3', 0),
      e('egg', 330, 300, 30, '#d9c8ff', 1),
      e('flag', 64, 470, 30, '#37e0d4', 1, null, '', 'flag emblem'),
    ],
  },
  {
    id: 'vault', name: 'Cargo Vault Nine', par: 95, seed: 4421,
    sky: ['#2b1a10', '#4a2c17'], floor: '#5a3a20', accent: '#ffd166', style: 'vault',
    blurb: 'Sealed crates, humming crystals and contraband jam.',
    props: [
      e('crate', 120, 430, 58, '#f2a541', 0, { k: 'variant', v: 1 }, '', 'crate arrow'),
      e('crate', 220, 452, 48, '#4f7ddf', 2),
      e('crate', 168, 352, 44, '#e4572e', 1, { k: 'color', c: '#37a6e0' }, '', 'blue crate'),
      e('crate', 470, 440, 54, '#8a6fe8', 2),
      e('crate', 548, 356, 40, '#3fbf72', 0, { k: 'hide' }, '', 'green crate'),
      e('crystal', 330, 420, 56, '#7ad0ff', 1, { k: 'color', c: '#ff9ee2' }, '', 'pink crystal'),
      e('crystal', 90, 250, 36, '#b388ff', 0),
      e('crystal', 520, 240, 34, '#8ef2b0', 1),
      e('barrel', 300, 478, 34, '#e4572e', 0),
      e('barrel', 386, 486, 30, '#37a6e0', 1, { k: 'variant', v: 0 }, '', 'barrel band'),
      e('potion', 452, 320, 34, '#ff7ab8', 0, { k: 'variant', v: 1 }, '', 'jam level'),
      e('potion', 120, 140, 30, '#7be382', 1),
      e('egg', 240, 300, 36, '#fff3d6', 0, { k: 'scale', f: 1.35 }, '', 'dragon egg'),
      e('egg', 420, 150, 30, '#ffd9ec', 1),
      e('sign', 300, 92, 56, '#2b1a10', 0, { k: 'text', txt: 'VAULT 8' }, 'VAULT 9', 'vault number'),
      e('lamp', 96, 76, 28, '#ffd166', 0),
      e('lamp', 504, 76, 28, '#ffd166', 0, { k: 'color', c: '#ff8c42' }, '', 'vault lamp'),
      e('robot', 548, 470, 44, '#ffd166', 1),
      e('alien', 66, 470, 40, '#7be382', 0, { k: 'move', dx: 36, dy: -22 }, '', 'vault keeper'),
      e('gauge', 196, 160, 30, '#ffd166', 0),
      e('book', 330, 250, 36, '#e4572e', 0, null, '', 'ledger stack'),
      e('book', 470, 180, 30, '#4f7ddf', 1),
      e('battery', 250, 392, 28, '#7be382', 2),
      e('star', 392, 96, 14, '#ffe9a3', 0),
      e('gear', 150, 220, 28, '#c9d4f2', 0),
    ],
  },
  {
    id: 'deck', name: 'Observation Deck', par: 105, seed: 5531,
    sky: ['#0a1030', '#1b2456'], floor: '#232c66', accent: '#a3e7ff', style: 'deck',
    blurb: 'A ringed planet, two telescopes and stowaway starlight.',
    props: [
      e('planet', 300, 196, 96, '#ff9e6e', 1, { k: 'variant', v: 0 }, '', 'planet ring'),
      e('telescope', 128, 420, 62, '#c9d4f2', 0, { k: 'variant', v: 1 }, '', 'telescope tilt'),
      e('telescope', 478, 430, 54, '#8fa3c8', 1),
      e('alien', 300, 446, 48, '#a3e7ff', 1, { k: 'color', c: '#ff9ee2' }, '', 'pink stargazer'),
      e('robot', 196, 470, 42, '#37e0d4', 1),
      e('chair', 410, 478, 40, '#e4572e', 0, { k: 'color', c: '#37a6e0' }, '', 'deck chair'),
      e('chair', 84, 486, 36, '#8a6fe8', 0),
      e('comet', 110, 110, 34, '#a3e7ff', 0, { k: 'variant', v: 1 }, '', 'comet tail'),
      e('comet', 500, 96, 28, '#ffe9a3', 1),
      e('moon', 508, 210, 40, '#f4ecd8', 0, { k: 'variant', v: 1 }, '', 'moon craters'),
      e('moon', 92, 250, 30, '#dfe6ff', 1),
      e('star', 190, 90, 18, '#ffe9a3', 0, { k: 'hide' }, '', 'bright star'),
      e('star', 420, 140, 14, '#ffe9a3', 0),
      e('star', 150, 320, 13, '#a3e7ff', 0),
      e('satellite', 452, 300, 36, '#c9d4f2', 0, { k: 'move', dx: -42, dy: 28 }, '', 'drifting satellite'),
      e('saucer', 140, 180, 44, '#9fb4e8', 1),
      e('sign', 300, 356, 52, '#0a1030', 0, { k: 'text', txt: 'DECK 6' }, 'DECK 5', 'deck number'),
      e('lamp', 64, 70, 26, '#a3e7ff', 0),
      e('lamp', 540, 70, 26, '#a3e7ff', 0, { k: 'color', c: '#ffd166' }, '', 'deck lamp'),
      e('plant', 540, 452, 44, '#3fbf72', 2),
      e('book', 252, 500, 30, '#4f7ddf', 0),
      e('potion', 352, 500, 28, '#b388ff', 0, null, '', 'starlight potion'),
      e('drone', 360, 300, 28, '#ffd166', 0),
      e('gauge', 92, 360, 28, '#a3e7ff', 0),
    ],
  },
  {
    id: 'bazaar', name: 'Alien Bazaar', par: 110, seed: 6641,
    sky: ['#33102e', '#571f4a'], floor: '#6b2a52', accent: '#ff7ab8', style: 'bazaar',
    blurb: 'Glow-fruit, moon hats and a merchant with three eyes.',
    props: [
      e('alien', 140, 380, 64, '#7be382', 2, { k: 'variant', v: 0 }, '', 'merchant eyes'),
      e('alien', 462, 392, 56, '#ff9ee2', 1, { k: 'color', c: '#7ad0ff' }, '', 'blue shopper'),
      e('alien', 300, 452, 44, '#ffd166', 0),
      e('crate', 84, 478, 42, '#f2a541', 1),
      e('crate', 520, 482, 44, '#4f7ddf', 0, { k: 'variant', v: 2 }, '', 'stall crate'),
      e('potion', 216, 330, 36, '#ff7ab8', 0, { k: 'color', c: '#37e0d4' }, '', 'glow potion'),
      e('potion', 392, 322, 34, '#7be382', 1),
      e('egg', 300, 330, 38, '#fff3d6', 1, { k: 'variant', v: 0 }, '', 'plain egg'),
      e('crystal', 96, 250, 38, '#7ad0ff', 1),
      e('crystal', 508, 252, 36, '#ff9ee2', 0, { k: 'scale', f: 1.4 }, '', 'tall crystal'),
      e('mushroom', 196, 478, 36, '#ff7ab8', 1),
      e('mushroom', 420, 488, 32, '#ffd166', 0, { k: 'hide' }, '', 'gold mushroom'),
      e('sign', 300, 96, 58, '#33102e', 0, { k: 'text', txt: 'BAZAAR' }, 'BAZAR', 'bazaar spelling'),
      e('lamp', 92, 96, 30, '#ffd166', 0, { k: 'color', c: '#ff5d8f' }, '', 'stall lamp'),
      e('lamp', 508, 96, 30, '#ffd166', 0),
      e('lamp', 300, 180, 26, '#ffe9a3', 0),
      e('plant', 548, 380, 44, '#3fbf72', 0),
      e('plant', 56, 356, 40, '#57d98d', 1, null, '', 'fruit plant'),
      e('drone', 180, 190, 30, '#ffd166', 0, { k: 'move', dx: 40, dy: -30 }, '', 'price drone'),
      e('butterfly', 430, 170, 28, '#a3e7ff', 1, null, '', 'pink butterfly'),
      e('book', 252, 240, 32, '#e4572e', 1),
      e('barrel', 356, 478, 30, '#37a6e0', 0),
      e('flag', 140, 150, 34, '#ff5d8f', 0, null, '', 'stall flag'),
      e('star', 470, 66, 14, '#ffe9a3', 0),
      e('tank', 300, 250, 40, '#37a6e0', 1),
    ],
  },
];

export function diffsOf(scene) {
  return scene.props.filter((p) => p.d);
}

// The twin version of a prop, or null when the twin hides it; `show`
// differences are absent from scan A and present in the twin.
export function twinProp(p) {
  if (!p.d) return p;
  const q = { ...p };
  switch (p.d.k) {
    case 'hide': return null;
    case 'show': return q;
    case 'color': q.c = p.d.c; break;
    case 'move': q.x += p.d.dx; q.y += p.d.dy; break;
    case 'scale': q.s = p.s * p.d.f; break;
    case 'variant': q.v = p.d.v; break;
    case 'text': q.txt = p.d.txt; break;
    case 'flip': q.flip = true; break;
  }
  return q;
}
export function scanAProp(p) {
  if (p.d && p.d.k === 'show') return null;
  return p;
}
// Hit centre/radius for a difference, in panel space.
export function diffHit(p) {
  const a = scanAProp(p);
  const b = twinProp(p);
  const cx = a && b ? (a.x + b.x) / 2 : (a || b).x;
  const cy = a && b ? (a.y + b.y) / 2 : (a || b).y;
  const s = Math.max(a ? a.s : 0, b ? b.s : 0);
  return { x: cx, y: cy, r: Math.max(30, s * 0.92) };
}

// Deterministic RNG so both scans share identical decoration.
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const INK = 'rgba(8,10,28,0.55)';
function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}
function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function outline(c, w = 3) { c.strokeStyle = INK; c.lineWidth = w; c.stroke(); }
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * f));
  const g = Math.min(255, Math.round(((n >> 8) & 255) * f));
  const b = Math.min(255, Math.round((n & 255) * f));
  return `rgb(${r},${g},${b})`;
}

// ---- prop painters (flat neon illustration, shared by both scans) ----
function drawProp(c, p, t) {
  const { x, y, s, v } = p;
  const col = p.c;
  c.save();
  c.translate(x, y);
  if (p.flip) c.scale(-1, 1);
  // soft ground shadow
  c.fillStyle = 'rgba(0,0,0,0.22)';
  c.beginPath(); c.ellipse(0, s * 0.92, s * 0.72, s * 0.16, 0, 0, Math.PI * 2); c.fill();
  switch (p.t) {
    case 'rocket': {
      c.fillStyle = '#e4572e';
      for (const dir of [-1, 1]) {
        c.beginPath();
        c.moveTo(dir * s * 0.34, s * 0.18);
        c.quadraticCurveTo(dir * s * 0.78, s * 0.62, dir * s * 0.72, s * 0.92);
        c.lineTo(dir * s * 0.3, s * 0.78);
        c.closePath(); c.fill(); outline(c);
      }
      const g = c.createLinearGradient(-s * 0.4, 0, s * 0.4, 0);
      g.addColorStop(0, shade('#dfe6ff', 0.82)); g.addColorStop(0.5, '#ffffff'); g.addColorStop(1, shade('#dfe6ff', 0.9));
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(0, -s * 1.05);
      c.quadraticCurveTo(s * 0.42, -s * 0.55, s * 0.38, s * 0.35);
      c.lineTo(s * 0.34, s * 0.82); c.lineTo(-s * 0.34, s * 0.82); c.lineTo(-s * 0.38, s * 0.35);
      c.quadraticCurveTo(-s * 0.42, -s * 0.55, 0, -s * 1.05);
      c.fill(); outline(c);
      c.fillStyle = '#e4572e';
      c.beginPath(); c.moveTo(0, -s * 1.05);
      c.quadraticCurveTo(s * 0.3, -s * 0.72, s * 0.37, -s * 0.42);
      c.lineTo(-s * 0.37, -s * 0.42);
      c.quadraticCurveTo(-s * 0.3, -s * 0.72, 0, -s * 1.05);
      c.fill();
      // stripes: variant 0 = two teal, variant 1 = three magenta
      const stripes = v === 1 ? ['#ff5d8f', '#ff5d8f', '#ff5d8f'] : ['#37e0d4', '#37e0d4'];
      stripes.forEach((sc, i) => {
        c.fillStyle = sc;
        c.fillRect(-s * 0.36, s * (0.28 + i * 0.2), s * 0.72, s * 0.11);
      });
      circ(c, 0, -s * 0.08, s * 0.21, '#37a6e0'); outline(c);
      circ(c, -s * 0.06, -s * 0.15, s * 0.07, 'rgba(255,255,255,0.85)');
      const fl = 0.85 + Math.sin(t * 9 + x) * 0.18;
      c.fillStyle = '#ffd166';
      c.beginPath(); c.moveTo(-s * 0.2, s * 0.84); c.lineTo(0, s * (0.84 + 0.42 * fl)); c.lineTo(s * 0.2, s * 0.84); c.closePath(); c.fill();
      c.fillStyle = '#ff8c42';
      c.beginPath(); c.moveTo(-s * 0.11, s * 0.84); c.lineTo(0, s * (0.84 + 0.26 * fl)); c.lineTo(s * 0.11, s * 0.84); c.closePath(); c.fill();
      break;
    }
    case 'saucer': {
      c.fillStyle = 'rgba(163,231,255,0.5)';
      c.beginPath(); c.arc(0, -s * 0.18, s * 0.52, Math.PI, 0); c.closePath(); c.fill(); outline(c);
      if (v === 1) { circ(c, 0, -s * 0.34, s * 0.2, '#7be382'); circ(c, -s * 0.07, -s * 0.38, s * 0.045, '#12204a'); circ(c, s * 0.07, -s * 0.38, s * 0.045, '#12204a'); }
      const g = c.createLinearGradient(0, -s * 0.2, 0, s * 0.45);
      g.addColorStop(0, shade(col.startsWith('#') ? col : '#9fb4e8', 1.15)); g.addColorStop(1, shade(col.startsWith('#') ? col : '#9fb4e8', 0.7));
      c.fillStyle = g;
      c.beginPath(); c.ellipse(0, s * 0.08, s * 1.0, s * 0.38, 0, 0, Math.PI * 2); c.fill(); outline(c);
      for (let i = -2; i <= 2; i++) {
        const on = Math.sin(t * 4 + i * 1.7 + x) > -0.2;
        circ(c, i * s * 0.36, s * 0.22, s * 0.09, on ? '#ffe9a3' : '#8a6fe8');
      }
      c.fillStyle = 'rgba(55,224,212,0.35)';
      c.beginPath(); c.moveTo(-s * 0.3, s * 0.4); c.lineTo(s * 0.3, s * 0.4); c.lineTo(s * 0.55, s * 0.95); c.lineTo(-s * 0.55, s * 0.95); c.closePath(); c.fill();
      break;
    }
    case 'robot': {
      c.strokeStyle = shade(col, 0.75); c.lineWidth = s * 0.16; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-s * 0.42, -s * 0.05); c.lineTo(-s * 0.72, s * 0.38); c.stroke();
      c.beginPath(); c.moveTo(s * 0.42, -s * 0.05);
      c.lineTo(s * 0.72, v === 1 ? -s * 0.52 : s * 0.38); c.stroke();
      c.fillStyle = shade(col, 0.8);
      rr(c, -s * 0.34, s * 0.52, s * 0.26, s * 0.4, s * 0.08); c.fill(); outline(c, 2.5);
      rr(c, s * 0.08, s * 0.52, s * 0.26, s * 0.4, s * 0.08); c.fill(); outline(c, 2.5);
      const g = c.createLinearGradient(-s * 0.5, 0, s * 0.5, 0);
      g.addColorStop(0, shade(col, 0.8)); g.addColorStop(0.5, shade(col, 1.12)); g.addColorStop(1, shade(col, 0.85));
      c.fillStyle = g;
      rr(c, -s * 0.46, -s * 0.28, s * 0.92, s * 0.86, s * 0.18); c.fill(); outline(c);
      // chest lights: variant 2 shows three, others one heart-light
      if (v === 2) {
        ['#ff5d8f', '#ffd166', '#7be382'].forEach((lc, i) => circ(c, (i - 1) * s * 0.26, s * 0.12, s * 0.1, lc));
      } else {
        circ(c, 0, s * 0.12, s * 0.14, '#ff5d8f');
        circ(c, -s * 0.04, s * 0.07, s * 0.045, 'rgba(255,255,255,0.9)');
      }
      c.fillStyle = 'rgba(8,10,28,0.35)';
      rr(c, -s * 0.3, s * 0.34, s * 0.6, s * 0.1, s * 0.05); c.fill();
      c.fillStyle = g;
      rr(c, -s * 0.42, -s * 0.98, s * 0.84, s * 0.66, s * 0.2); c.fill(); outline(c);
      c.fillStyle = '#101a3d';
      rr(c, -s * 0.32, -s * 0.86, s * 0.64, s * 0.42, s * 0.16); c.fill();
      const blink = Math.sin(t * 2.2 + x * 0.1) > 0.96 ? 0.15 : 1;
      c.fillStyle = '#a3e7ff';
      c.beginPath(); c.ellipse(-s * 0.15, -s * 0.65, s * 0.07, s * 0.09 * blink, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(s * 0.15, -s * 0.65, s * 0.07, s * 0.09 * blink, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#a3e7ff'; c.lineWidth = s * 0.045;
      c.beginPath(); c.arc(0, -s * 0.52, s * 0.12, 0.25, Math.PI - 0.25); c.stroke();
      // antenna: variant 1 = star tip, else ball
      c.strokeStyle = shade(col, 0.7); c.lineWidth = s * 0.06;
      c.beginPath(); c.moveTo(0, -s * 0.98); c.lineTo(0, -s * 1.22); c.stroke();
      if (v === 1) star(c, 0, -s * 1.34, s * 0.17, '#ffd166');
      else circ(c, 0, -s * 1.3, s * 0.11, '#ff5d8f');
      c.fillStyle = shade(col, 0.75);
      rr(c, -s * 0.56, -s * 0.78, s * 0.14, s * 0.34, s * 0.06); c.fill();
      rr(c, s * 0.42, -s * 0.78, s * 0.14, s * 0.34, s * 0.06); c.fill();
      break;
    }
    case 'alien': {
      c.fillStyle = shade(col, 0.82);
      rr(c, -s * 0.34, s * 0.18, s * 0.68, s * 0.72, s * 0.24); c.fill(); outline(c, 2.5);
      c.fillStyle = 'rgba(255,255,255,0.35)';
      c.beginPath(); c.ellipse(0, s * 0.55, s * 0.2, s * 0.26, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = shade(col, 0.8); c.lineWidth = s * 0.15; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-s * 0.34, s * 0.32); c.quadraticCurveTo(-s * 0.66, s * 0.5, -s * 0.6, s * 0.78); c.stroke();
      c.beginPath(); c.moveTo(s * 0.34, s * 0.32); c.quadraticCurveTo(s * 0.66, s * 0.42, s * 0.62, s * 0.1); c.stroke();
      const g = c.createRadialGradient(-s * 0.2, -s * 0.55, s * 0.1, 0, -s * 0.3, s * 0.85);
      g.addColorStop(0, shade(col, 1.18)); g.addColorStop(1, shade(col, 0.85));
      c.fillStyle = g;
      c.beginPath(); c.ellipse(0, -s * 0.34, s * 0.56, s * 0.66, 0, 0, Math.PI * 2); c.fill(); outline(c);
      const eyes = v === 2 ? 3 : v === 1 ? 1 : 2;
      const ex = eyes === 1 ? [0] : eyes === 2 ? [-0.22, 0.22] : [-0.3, 0, 0.3];
      for (const fx of ex) {
        c.fillStyle = '#ffffff';
        c.beginPath(); c.ellipse(fx * s, -s * (eyes === 3 && fx === 0 ? 0.52 : 0.4), s * 0.13, s * 0.17, 0, 0, Math.PI * 2); c.fill(); outline(c, 2);
        circ(c, fx * s, -s * (eyes === 3 && fx === 0 ? 0.5 : 0.38), s * 0.06, '#12204a');
        circ(c, fx * s - s * 0.02, -s * (eyes === 3 && fx === 0 ? 0.54 : 0.42), s * 0.02, '#fff');
      }
      c.strokeStyle = 'rgba(8,10,28,0.6)'; c.lineWidth = s * 0.05;
      c.beginPath(); c.arc(0, -s * 0.08, s * 0.16, 0.3, Math.PI - 0.3); c.stroke();
      circ(c, -s * 0.36, -s * 0.14, s * 0.09, 'rgba(255,122,184,0.55)');
      circ(c, s * 0.36, -s * 0.14, s * 0.09, 'rgba(255,122,184,0.55)');
      if (v === 1) { // party hat instead of antennae
        c.fillStyle = '#ff5d8f';
        c.beginPath(); c.moveTo(-s * 0.3, -s * 0.88); c.lineTo(s * 0.06, -s * 1.42); c.lineTo(s * 0.34, -s * 0.84); c.closePath(); c.fill(); outline(c, 2.5);
        circ(c, s * 0.06, -s * 1.44, s * 0.1, '#ffd166');
        c.fillStyle = '#ffd166'; c.fillRect(-s * 0.24, -s * 1.02, s * 0.5, s * 0.09);
      } else {
        c.strokeStyle = shade(col, 0.75); c.lineWidth = s * 0.055;
        for (const dir of [-1, 1]) {
          c.beginPath(); c.moveTo(dir * s * 0.2, -s * 0.92);
          c.quadraticCurveTo(dir * s * 0.42, -s * 1.2, dir * s * 0.5, -s * 1.3); c.stroke();
          circ(c, dir * s * 0.52, -s * 1.32, s * 0.09, '#ffd166');
        }
      }
      break;
    }
    case 'crate': {
      const g = c.createLinearGradient(0, -s, 0, s);
      g.addColorStop(0, shade(col, 1.12)); g.addColorStop(1, shade(col, 0.78));
      c.fillStyle = g;
      rr(c, -s * 0.85, -s * 0.8, s * 1.7, s * 1.6, s * 0.1); c.fill(); outline(c);
      c.strokeStyle = 'rgba(8,10,28,0.4)'; c.lineWidth = s * 0.09;
      c.strokeRect(-s * 0.85, -s * 0.8, s * 1.7, s * 1.6);
      c.beginPath();
      c.moveTo(-s * 0.85, -s * 0.8); c.lineTo(s * 0.85, s * 0.8);
      c.moveTo(s * 0.85, -s * 0.8); c.lineTo(-s * 0.85, s * 0.8);
      c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.92)';
      if (v === 0) star(c, 0, 0, s * 0.34, '#ffffff');
      else if (v === 1) {
        c.beginPath();
        c.moveTo(0, -s * 0.42); c.lineTo(s * 0.3, -s * 0.05); c.lineTo(s * 0.13, -s * 0.05);
        c.lineTo(s * 0.13, s * 0.42); c.lineTo(-s * 0.13, s * 0.42); c.lineTo(-s * 0.13, -s * 0.05);
        c.lineTo(-s * 0.3, -s * 0.05); c.closePath(); c.fill();
      } else {
        circ(c, 0, 0, s * 0.3, 'rgba(255,255,255,0.92)');
        circ(c, 0, 0, s * 0.18, shade(col, 0.9));
      }
      break;
    }
    case 'barrel': {
      const g = c.createLinearGradient(-s * 0.6, 0, s * 0.6, 0);
      g.addColorStop(0, shade(col, 0.75)); g.addColorStop(0.5, shade(col, 1.12)); g.addColorStop(1, shade(col, 0.8));
      c.fillStyle = g;
      rr(c, -s * 0.58, -s * 0.85, s * 1.16, s * 1.7, s * 0.22); c.fill(); outline(c);
      c.fillStyle = v === 1 ? '#ffd166' : 'rgba(8,10,28,0.35)';
      c.fillRect(-s * 0.58, -s * 0.42, s * 1.16, s * 0.18);
      c.fillRect(-s * 0.58, s * 0.3, s * 1.16, s * 0.18);
      c.fillStyle = 'rgba(255,255,255,0.5)';
      c.fillRect(-s * 0.34, -s * 0.7, s * 0.14, s * 1.4);
      break;
    }
    case 'cone': {
      c.fillStyle = col;
      c.beginPath(); c.moveTo(0, -s * 1.0); c.lineTo(s * 0.62, s * 0.72); c.lineTo(-s * 0.62, s * 0.72); c.closePath(); c.fill(); outline(c, 2.5);
      c.fillStyle = '#ffffff';
      c.beginPath(); c.moveTo(-s * 0.3, s * 0.06); c.lineTo(s * 0.3, s * 0.06); c.lineTo(s * 0.44, s * 0.44); c.lineTo(-s * 0.44, s * 0.44); c.closePath(); c.fill();
      c.fillStyle = shade(col, 0.8);
      rr(c, -s * 0.85, s * 0.72, s * 1.7, s * 0.22, s * 0.08); c.fill(); outline(c, 2.5);
      break;
    }
    case 'drone': {
      const bob = Math.sin(t * 3 + x * 0.05) * s * 0.08;
      c.translate(0, bob);
      c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = s * 0.07;
      for (const dir of [-1, 1]) {
        c.beginPath(); c.moveTo(dir * s * 0.3, -s * 0.42); c.lineTo(dir * s * 0.95, -s * 0.42); c.stroke();
        circ(c, dir * s * 0.95, -s * 0.42, s * 0.12, shade(col, 0.8));
      }
      const g = c.createLinearGradient(0, -s * 0.5, 0, s * 0.5);
      g.addColorStop(0, shade(col, 1.15)); g.addColorStop(1, shade(col, 0.8));
      c.fillStyle = g;
      rr(c, -s * 0.55, -s * 0.42, s * 1.1, s * 0.8, s * 0.3); c.fill(); outline(c);
      circ(c, 0, -s * 0.02, s * 0.24, '#101a3d');
      circ(c, 0, -s * 0.02, s * 0.13, '#37e0d4');
      circ(c, -s * 0.04, -s * 0.07, s * 0.04, '#fff');
      circ(c, 0, s * 0.62, s * 0.1, Math.sin(t * 5 + x) > 0 ? '#ff5d8f' : '#8a2a4a');
      break;
    }
    case 'sign': {
      c.fillStyle = 'rgba(0,0,0,0.3)';
      rr(c, -s * 1.28, -s * 0.42, s * 2.56, s * 0.96, s * 0.18); c.fill();
      c.fillStyle = col;
      rr(c, -s * 1.32, -s * 0.5, s * 2.64, s * 0.96, s * 0.18); c.fill();
      c.strokeStyle = '#37e0d4'; c.lineWidth = 2.5; c.stroke();
      c.fillStyle = '#a3e7ff';
      c.font = `800 ${Math.round(s * 0.52)}px "Segoe UI", system-ui, sans-serif`;
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(p.txt, 0, s * 0.02);
      circ(c, -s * 1.14, -s * 0.32, s * 0.06, '#ffd166');
      circ(c, s * 1.14, -s * 0.32, s * 0.06, '#ffd166');
      break;
    }
    case 'gauge': {
      circ(c, 0, 0, s * 0.92, '#e8ecf7'); outline(c);
      circ(c, 0, 0, s * 0.78, '#16224d');
      for (let i = 0; i <= 6; i++) {
        const a = Math.PI * 0.75 + i * Math.PI * 1.5 / 6;
        c.strokeStyle = i >= 5 ? '#ff5d8f' : '#a3e7ff'; c.lineWidth = s * 0.07;
        c.beginPath();
        c.moveTo(Math.cos(a) * s * 0.58, Math.sin(a) * s * 0.58);
        c.lineTo(Math.cos(a) * s * 0.72, Math.sin(a) * s * 0.72);
        c.stroke();
      }
      const na = Math.PI * (v === 1 ? 1.85 : 1.15);
      c.strokeStyle = col; c.lineWidth = s * 0.1; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(na) * s * 0.6, Math.sin(na) * s * 0.6); c.stroke();
      circ(c, 0, 0, s * 0.14, col);
      break;
    }
    case 'lamp': {
      c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(0, -s * 1.5); c.lineTo(0, -s * 0.42); c.stroke();
      const glow = c.createRadialGradient(0, 0, s * 0.1, 0, 0, s * 1.5);
      glow.addColorStop(0, col + 'aa'); glow.addColorStop(1, col + '00');
      c.fillStyle = glow;
      c.beginPath(); c.arc(0, 0, s * 1.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = shade(col, 0.75);
      c.beginPath(); c.moveTo(-s * 0.62, -s * 0.05); c.lineTo(0, -s * 0.55); c.lineTo(s * 0.62, -s * 0.05); c.closePath(); c.fill(); outline(c, 2.5);
      circ(c, 0, s * 0.12, s * 0.3, col);
      circ(c, -s * 0.09, s * 0.03, s * 0.1, 'rgba(255,255,255,0.9)');
      break;
    }
    case 'battery': {
      c.fillStyle = '#2a3358';
      rr(c, -s * 0.5, -s * 0.85, s * 1.0, s * 1.7, s * 0.16); c.fill(); outline(c);
      c.fillStyle = '#8fa3c8';
      rr(c, -s * 0.22, -s * 1.05, s * 0.44, s * 0.22, s * 0.06); c.fill();
      const bars = v === 3 ? 4 : v === 2 ? 3 : v === 1 ? 1 : 2;
      for (let i = 0; i < 4; i++) {
        c.fillStyle = i < bars ? col : 'rgba(255,255,255,0.14)';
        rr(c, -s * 0.34, s * 0.52 - i * s * 0.36, s * 0.68, s * 0.26, s * 0.07); c.fill();
      }
      break;
    }
    case 'flag': {
      c.strokeStyle = '#c9d4f2'; c.lineWidth = s * 0.09; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-s * 0.5, s * 0.95); c.lineTo(-s * 0.5, -s * 0.95); c.stroke();
      circ(c, -s * 0.5, -s * 1.0, s * 0.1, '#ffd166');
      const wave = Math.sin(t * 3.4 + x * 0.04) * s * 0.08;
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(-s * 0.5, -s * 0.92);
      c.quadraticCurveTo(s * 0.25, -s * 1.05 + wave, s * 0.85, -s * 0.78 + wave);
      c.quadraticCurveTo(s * 0.25, -s * 0.5 + wave, -s * 0.5, -s * 0.34);
      c.closePath(); c.fill(); outline(c, 2.5);
      if (v === 1) star(c, s * 0.12, -s * 0.66 + wave * 0.5, s * 0.2, '#ffffff');
      else circ(c, s * 0.12, -s * 0.66 + wave * 0.5, s * 0.17, '#ffffff');
      break;
    }
    case 'satellite': {
      c.fillStyle = v === 1 ? '#ff7ab8' : '#37a6e0';
      for (const dir of [-1, 1]) {
        c.save(); c.translate(dir * s * 0.78, 0); c.rotate(dir * 0.18);
        rr(c, -s * 0.55, -s * 0.3, s * 1.1, s * 0.6, s * 0.08); c.fill(); outline(c, 2.5);
        c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 2;
        for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(i * s * 0.32, -s * 0.3); c.lineTo(i * s * 0.32, s * 0.3); c.stroke(); }
        c.restore();
      }
      c.fillStyle = '#e8ecf7';
      rr(c, -s * 0.34, -s * 0.44, s * 0.68, s * 0.88, s * 0.14); c.fill(); outline(c);
      circ(c, 0, -s * 0.12, s * 0.16, '#ffd166');
      c.strokeStyle = '#8fa3c8'; c.lineWidth = s * 0.07;
      c.beginPath(); c.moveTo(0, s * 0.44); c.lineTo(0, s * 0.78); c.stroke();
      c.fillStyle = '#c9d4f2';
      c.beginPath(); c.arc(0, s * 0.72, s * 0.34, 0.15 * Math.PI, 0.85 * Math.PI); c.closePath(); c.fill(); outline(c, 2.5);
      break;
    }
    case 'gear': {
      c.save(); c.rotate(t * 0.25 * (v === 1 ? -1 : 1) + x * 0.01);
      c.fillStyle = col;
      for (let i = 0; i < 8; i++) {
        c.save(); c.rotate(i * Math.PI / 4);
        rr(c, -s * 0.17, -s * 1.0, s * 0.34, s * 0.42, s * 0.08); c.fill();
        c.restore();
      }
      circ(c, 0, 0, s * 0.78, col); outline(c);
      circ(c, 0, 0, s * 0.34, 'rgba(10,14,38,0.85)');
      circ(c, 0, 0, s * 0.34, null); outline(c, 2.5);
      c.restore();
      break;
    }
    case 'wrench': {
      c.save(); c.rotate(-0.6);
      c.fillStyle = col;
      rr(c, -s * 0.17, -s * 0.25, s * 0.34, s * 1.25, s * 0.15); c.fill(); outline(c, 2.5);
      c.beginPath(); c.arc(0, -s * 0.52, s * 0.46, Math.PI * 0.72, Math.PI * 2.28);
      c.lineTo(0, -s * 0.52); c.closePath(); c.fill(); outline(c, 2.5);
      circ(c, 0, s * 0.78, s * 0.12, 'rgba(10,14,38,0.8)');
      c.restore();
      break;
    }
    case 'planet': {
      const g = c.createRadialGradient(-s * 0.35, -s * 0.35, s * 0.15, 0, 0, s * 1.05);
      g.addColorStop(0, shade(col, 1.2)); g.addColorStop(1, shade(col, 0.72));
      circ(c, 0, 0, s * 0.82, g); outline(c);
      c.save();
      c.beginPath(); c.arc(0, 0, s * 0.82, 0, Math.PI * 2); c.clip();
      c.fillStyle = 'rgba(255,255,255,0.28)';
      for (const [fy, fh] of [[-0.45, 0.2], [-0.05, 0.26], [0.42, 0.18]]) {
        c.beginPath(); c.ellipse(0, fy * s, s * 0.95, fh * s, 0, 0, Math.PI * 2); c.fill();
      }
      circ(c, s * 0.3, s * 0.18, s * 0.16, 'rgba(228,87,46,0.75)');
      c.restore();
      if (v === 1) {
        c.strokeStyle = '#ffe9a3'; c.lineWidth = s * 0.13;
        c.beginPath(); c.ellipse(0, s * 0.12, s * 1.32, s * 0.34, -0.16, 0.12 * Math.PI, 0.88 * Math.PI); c.stroke();
        c.strokeStyle = 'rgba(255,233,163,0.55)'; c.lineWidth = s * 0.07;
        c.beginPath(); c.ellipse(0, s * 0.12, s * 1.5, s * 0.42, -0.16, 0.12 * Math.PI, 0.88 * Math.PI); c.stroke();
        c.strokeStyle = '#ffe9a3'; c.lineWidth = s * 0.13;
        c.beginPath(); c.ellipse(0, s * 0.12, s * 1.32, s * 0.34, -0.16, 1.05 * Math.PI, 1.95 * Math.PI); c.stroke();
      }
      break;
    }
    case 'star': star(c, 0, 0, s, col); break;
    case 'comet': {
      const len = v === 1 ? 1.9 : 1.15;
      const g = c.createLinearGradient(0, 0, -s * len, -s * len * 0.55);
      g.addColorStop(0, col); g.addColorStop(1, 'rgba(163,231,255,0)');
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(s * 0.25, -s * 0.28);
      c.lineTo(-s * len, -s * len * 0.55);
      c.lineTo(-s * 0.1, s * 0.42);
      c.closePath(); c.fill();
      circ(c, 0, 0, s * 0.42, '#ffffff');
      circ(c, 0, 0, s * 0.3, col);
      break;
    }
    case 'moon': {
      circ(c, 0, 0, s * 0.85, col); outline(c);
      c.fillStyle = 'rgba(140,150,190,0.5)';
      const craters = v === 1 ? [[-0.3, -0.25, 0.2], [0.25, 0.1, 0.26], [-0.05, 0.45, 0.15], [0.42, -0.42, 0.13]]
        : [[-0.3, -0.25, 0.2]];
      for (const [fx, fy, fr] of craters) circ(c, fx * s, fy * s, fr * s, 'rgba(140,150,190,0.5)');
      circ(c, -s * 0.28, -s * 0.34, s * 0.16, 'rgba(255,255,255,0.75)');
      break;
    }
    case 'plant': {
      c.fillStyle = '#b45a32';
      c.beginPath();
      c.moveTo(-s * 0.55, s * 0.35); c.lineTo(s * 0.55, s * 0.35);
      c.lineTo(s * 0.42, s * 0.95); c.lineTo(-s * 0.42, s * 0.95);
      c.closePath(); c.fill(); outline(c, 2.5);
      c.fillStyle = shade('#b45a32', 1.15);
      rr(c, -s * 0.62, s * 0.22, s * 1.24, s * 0.2, s * 0.07); c.fill(); outline(c, 2.5);
      const sway = Math.sin(t * 1.6 + x * 0.03) * 0.05;
      for (let i = -2; i <= 2; i++) {
        c.save(); c.rotate(i * 0.34 + sway);
        c.fillStyle = i % 2 ? shade(col, 0.85) : col;
        c.beginPath();
        c.moveTo(0, s * 0.3);
        c.quadraticCurveTo(s * 0.34, -s * 0.35, 0, -s * (0.95 - Math.abs(i) * 0.13));
        c.quadraticCurveTo(-s * 0.34, -s * 0.35, 0, s * 0.3);
        c.fill(); outline(c, 2);
        c.restore();
      }
      if (v === 0) { // one melon fruit
        circ(c, s * 0.34, -s * 0.28, s * 0.24, '#ff9e6e'); outline(c, 2.5);
        c.strokeStyle = 'rgba(8,10,28,0.35)'; c.lineWidth = 2;
        c.beginPath(); c.arc(s * 0.34, -s * 0.28, s * 0.15, 0, Math.PI * 2); c.stroke();
      } else if (v === 1) { // three berries
        for (const [fx, fy] of [[-0.36, -0.4], [0.3, -0.62], [0.42, -0.1]]) {
          circ(c, fx * s, fy * s, s * 0.15, '#ff5d8f'); outline(c, 2);
          circ(c, fx * s - s * 0.04, fy * s - s * 0.05, s * 0.045, '#fff');
        }
      } else { // flower
        for (let i = 0; i < 6; i++) {
          const a = i * Math.PI / 3 + t * 0.15;
          circ(c, Math.cos(a) * s * 0.2, -s * 0.78 + Math.sin(a) * s * 0.2, s * 0.15, '#ff9ee2');
        }
        circ(c, 0, -s * 0.78, s * 0.14, '#ffd166');
      }
      break;
    }
    case 'mushroom': {
      c.fillStyle = '#f4ecd8';
      rr(c, -s * 0.26, -s * 0.05, s * 0.52, s * 0.95, s * 0.18); c.fill(); outline(c, 2.5);
      const g = c.createLinearGradient(0, -s, 0, 0);
      g.addColorStop(0, shade(col, 1.15)); g.addColorStop(1, shade(col, 0.8));
      c.fillStyle = g;
      c.beginPath(); c.arc(0, -s * 0.02, s * 0.92, Math.PI, 0); c.closePath(); c.fill(); outline(c);
      const spots = v === 1 ? [[-0.45, -0.42, 0.15], [0.1, -0.68, 0.18], [0.52, -0.3, 0.13], [-0.12, -0.3, 0.11]]
        : [[-0.4, -0.4, 0.15], [0.35, -0.55, 0.17]];
      for (const [fx, fy, fr] of spots) circ(c, fx * s, fy * s, fr * s, 'rgba(255,255,255,0.92)');
      circ(c, -s * 0.09, s * 0.42, s * 0.055, '#12204a');
      circ(c, s * 0.09, s * 0.42, s * 0.055, '#12204a');
      c.strokeStyle = 'rgba(8,10,28,0.6)'; c.lineWidth = s * 0.045;
      c.beginPath(); c.arc(0, s * 0.5, s * 0.1, 0.3, Math.PI - 0.3); c.stroke();
      break;
    }
    case 'tank': {
      c.fillStyle = 'rgba(55,166,224,0.28)';
      rr(c, -s * 0.95, -s * 0.85, s * 1.9, s * 1.7, s * 0.18); c.fill();
      c.fillStyle = 'rgba(55,166,224,0.45)';
      c.beginPath();
      c.moveTo(-s * 0.95, -s * 0.45);
      for (let i = 0; i <= 8; i++) c.lineTo(-s * 0.95 + i * s * 0.2375, -s * 0.45 + Math.sin(t * 2.4 + i * 1.3 + x) * s * 0.05);
      c.lineTo(s * 0.95, s * 0.85); c.lineTo(-s * 0.95, s * 0.85); c.closePath(); c.fill();
      const fish = v === 1 ? [[-0.4, 0.05, '#ffd166', 1], [0.35, 0.38, '#ff7ab8', -1], [0.05, -0.18, '#7be382', 1]]
        : [[-0.35, 0.1, '#ffd166', 1], [0.4, 0.42, '#ff7ab8', -1]];
      for (const [fx, fy, fc, dir] of fish) {
        const swim = Math.sin(t * 1.8 + fx * 9 + x * 0.02) * s * 0.09;
        c.save(); c.translate(fx * s + swim * dir, fy * s); c.scale(dir, 1);
        c.fillStyle = fc;
        c.beginPath(); c.ellipse(0, 0, s * 0.3, s * 0.17, 0, 0, Math.PI * 2); c.fill(); outline(c, 2);
        c.beginPath(); c.moveTo(-s * 0.26, 0); c.lineTo(-s * 0.48, -s * 0.18); c.lineTo(-s * 0.48, s * 0.18); c.closePath(); c.fill();
        circ(c, s * 0.15, -s * 0.04, s * 0.045, '#12204a');
        c.restore();
      }
      c.fillStyle = 'rgba(255,255,255,0.55)';
      for (let i = 0; i < 5; i++) {
        const by = ((t * 0.14 + i * 0.23 + x * 0.001) % 1) * s * 1.15;
        circ(c, -s * 0.7 + i * s * 0.34, s * 0.7 - by, s * 0.05, 'rgba(255,255,255,0.55)');
      }
      c.strokeStyle = 'rgba(200,230,255,0.85)'; c.lineWidth = 3;
      rr(c, -s * 0.95, -s * 0.85, s * 1.9, s * 1.7, s * 0.18); c.stroke();
      c.fillStyle = '#2a3358';
      rr(c, -s * 1.0, s * 0.85, s * 2.0, s * 0.18, s * 0.07); c.fill();
      break;
    }
    case 'crystal': {
      const shards = v === 1 ? [[0, 1.15, 0.42], [-0.5, 0.75, 0.32], [0.52, 0.85, 0.34]]
        : [[0, 1.05, 0.44], [0.55, 0.65, 0.3]];
      for (const [fx, fh, fw] of shards) {
        const g = c.createLinearGradient(fx * s - fw * s, 0, fx * s + fw * s, 0);
        g.addColorStop(0, shade(col, 0.7)); g.addColorStop(0.5, shade(col, 1.25)); g.addColorStop(1, shade(col, 0.85));
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(fx * s - fw * s, s * 0.9);
        c.lineTo(fx * s - fw * s * 0.55, -s * fh * 0.45);
        c.lineTo(fx * s, -s * fh);
        c.lineTo(fx * s + fw * s * 0.55, -s * fh * 0.45);
        c.lineTo(fx * s + fw * s, s * 0.9);
        c.closePath(); c.fill(); outline(c, 2.5);
        c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(fx * s, -s * fh); c.lineTo(fx * s, s * 0.9); c.stroke();
      }
      const tw = 0.6 + Math.sin(t * 3.2 + x) * 0.4;
      star(c, s * 0.42, -s * 0.72, s * 0.16 * tw, 'rgba(255,255,255,0.9)');
      break;
    }
    case 'egg': {
      const g = c.createRadialGradient(-s * 0.3, -s * 0.4, s * 0.15, 0, 0, s * 1.1);
      g.addColorStop(0, '#ffffff'); g.addColorStop(1, shade(col, 0.88));
      c.fillStyle = g;
      c.beginPath(); c.ellipse(0, 0, s * 0.68, s * 0.92, 0, 0, Math.PI * 2); c.fill(); outline(c);
      if (v === 1) {
        for (const [fx, fy, fr, fc] of [[-0.3, -0.35, 0.17, '#ff7ab8'], [0.28, -0.05, 0.2, '#37a6e0'], [-0.12, 0.42, 0.15, '#ffd166'], [0.3, -0.55, 0.12, '#7be382']]) {
          circ(c, fx * s, fy * s, fr * s, fc);
        }
      } else {
        c.strokeStyle = 'rgba(140,110,70,0.55)'; c.lineWidth = s * 0.06;
        c.beginPath();
        c.moveTo(-s * 0.5, -s * 0.1);
        c.lineTo(-s * 0.28, s * 0.06); c.lineTo(-s * 0.05, -s * 0.12);
        c.lineTo(s * 0.18, s * 0.04); c.lineTo(s * 0.45, -s * 0.14);
        c.stroke();
      }
      break;
    }
    case 'potion': {
      c.fillStyle = 'rgba(220,240,255,0.35)';
      circ(c, 0, s * 0.32, s * 0.66, 'rgba(220,240,255,0.35)');
      c.save();
      c.beginPath(); c.arc(0, s * 0.32, s * 0.62, 0, Math.PI * 2); c.clip();
      const level = v === 1 ? 0.55 : 0.05;
      c.fillStyle = col;
      c.fillRect(-s * 0.66, s * level, s * 1.32, s);
      c.fillStyle = 'rgba(255,255,255,0.5)';
      for (let i = 0; i < 4; i++) {
        const by = ((t * 0.2 + i * 0.27 + x * 0.001) % 1) * s * 0.55;
        circ(c, -s * 0.35 + i * s * 0.23, s * 0.85 - by, s * 0.06, 'rgba(255,255,255,0.55)');
      }
      c.restore();
      circ(c, 0, s * 0.32, s * 0.66, null); outline(c);
      c.fillStyle = 'rgba(220,240,255,0.5)';
      rr(c, -s * 0.2, -s * 0.72, s * 0.4, s * 0.5, s * 0.08); c.fill(); outline(c, 2.5);
      c.fillStyle = '#b45a32';
      rr(c, -s * 0.24, -s * 0.95, s * 0.48, s * 0.28, s * 0.08); c.fill(); outline(c, 2.5);
      star(c, 0, s * 0.45, s * 0.17, 'rgba(255,255,255,0.9)');
      break;
    }
    case 'book': {
      const n = v === 1 ? 4 : 3;
      const cols = [col, '#37a6e0', '#ffd166', '#7be382'];
      for (let i = 0; i < n; i++) {
        const w = s * (1.5 - i * 0.16);
        c.fillStyle = cols[i % cols.length];
        rr(c, -w / 2 + (i % 2 ? s * 0.07 : -s * 0.05), s * 0.75 - (i + 1) * s * 0.34, w, s * 0.32, s * 0.06);
        c.fill(); outline(c, 2.5);
        c.fillStyle = 'rgba(255,255,255,0.85)';
        c.fillRect(-w / 2 + s * 0.14 + (i % 2 ? s * 0.07 : -s * 0.05), s * 0.75 - (i + 1) * s * 0.34 + s * 0.09, w * 0.55, s * 0.13);
      }
      break;
    }
    case 'telescope': {
      c.strokeStyle = '#8fa3c8'; c.lineWidth = s * 0.1; c.lineCap = 'round';
      for (const dir of [-1, 0, 1]) {
        c.beginPath(); c.moveTo(0, s * 0.1); c.lineTo(dir * s * 0.55, s * 0.95); c.stroke();
      }
      c.save();
      c.rotate(v === 1 ? -0.95 : -0.55);
      const g = c.createLinearGradient(0, -s * 0.3, 0, s * 0.3);
      g.addColorStop(0, shade(col, 1.15)); g.addColorStop(1, shade(col, 0.78));
      c.fillStyle = g;
      rr(c, -s * 0.85, -s * 0.26, s * 1.7, s * 0.52, s * 0.2); c.fill(); outline(c);
      c.fillStyle = '#37a6e0';
      rr(c, s * 0.62, -s * 0.3, s * 0.3, s * 0.6, s * 0.12); c.fill(); outline(c, 2.5);
      c.fillStyle = '#ffd166';
      c.fillRect(-s * 0.1, -s * 0.26, s * 0.16, s * 0.52);
      c.fillRect(s * 0.34, -s * 0.26, s * 0.12, s * 0.52);
      circ(c, -s * 0.92, 0, s * 0.13, '#2a3358');
      c.restore();
      circ(c, 0, s * 0.1, s * 0.16, '#ffd166'); outline(c, 2.5);
      break;
    }
    case 'chair': {
      c.fillStyle = shade(col, 0.85);
      rr(c, -s * 0.55, -s * 0.85, s * 1.1, s * 0.95, s * 0.3); c.fill(); outline(c);
      c.fillStyle = col;
      rr(c, -s * 0.68, s * 0.02, s * 1.36, s * 0.42, s * 0.18); c.fill(); outline(c);
      c.fillStyle = 'rgba(255,255,255,0.35)';
      rr(c, -s * 0.42, -s * 0.68, s * 0.84, s * 0.5, s * 0.2); c.fill();
      c.strokeStyle = '#8fa3c8'; c.lineWidth = s * 0.09; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, s * 0.44); c.lineTo(0, s * 0.8); c.stroke();
      c.beginPath(); c.moveTo(-s * 0.5, s * 0.92); c.lineTo(s * 0.5, s * 0.92); c.stroke();
      break;
    }
    case 'butterfly': {
      const flap = 0.55 + Math.abs(Math.sin(t * 7 + x * 0.05)) * 0.45;
      const bobY = Math.sin(t * 2.6 + x * 0.04) * s * 0.14;
      c.translate(0, bobY);
      for (const dir of [-1, 1]) {
        c.save(); c.scale(dir * flap, 1);
        c.fillStyle = col;
        c.beginPath(); c.ellipse(s * 0.52, -s * 0.3, s * 0.55, s * 0.38, -0.5, 0, Math.PI * 2); c.fill(); outline(c, 2);
        c.fillStyle = shade(col, 0.8);
        c.beginPath(); c.ellipse(s * 0.46, s * 0.34, s * 0.44, s * 0.3, 0.5, 0, Math.PI * 2); c.fill(); outline(c, 2);
        circ(c, s * 0.55, -s * 0.34, s * 0.13, 'rgba(255,255,255,0.85)');
        c.restore();
      }
      c.fillStyle = '#2a3358';
      c.beginPath(); c.ellipse(0, 0, s * 0.14, s * 0.55, 0, 0, Math.PI * 2); c.fill();
      circ(c, 0, -s * 0.58, s * 0.16, '#2a3358');
      break;
    }
    default:
      circ(c, 0, 0, s * 0.6, col);
  }
  c.restore();
}

function star(c, x, y, r, fill) {
  c.save(); c.translate(x, y);
  c.fillStyle = fill;
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5;
    const rad = i % 2 ? r * 0.48 : r;
    const px = Math.cos(a) * rad, py = Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath(); c.fill();
  c.restore();
}

// ---- backgrounds ----
function drawBackground(c, scene, t) {
  const W = PANEL_W, H = PANEL_H;
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, scene.sky[0]); g.addColorStop(0.72, scene.sky[1]); g.addColorStop(1, scene.floor);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const rand = rng(scene.seed);
  // starfield / dust, identical on both scans
  for (let i = 0; i < 90; i++) {
    const sx = rand() * W, sy = rand() * H * 0.78, sr = 0.8 + rand() * 1.9;
    const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.4 + i * 1.37));
    c.fillStyle = `rgba(230,240,255,${(0.25 + rand() * 0.55) * tw})`;
    c.beginPath(); c.arc(sx, sy, sr, 0, Math.PI * 2); c.fill();
  }
  // wall panels
  c.strokeStyle = 'rgba(255,255,255,0.07)'; c.lineWidth = 2;
  for (let x = 75; x < W; x += 75) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H * 0.8); c.stroke(); }
  for (let y = 80; y < H * 0.8; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }

  if (scene.style === 'bay') {
    // huge hangar door with hazard chevrons
    c.fillStyle = 'rgba(10,16,44,0.55)';
    rr(c, 196, 46, 208, 386, 90); c.fill();
    c.strokeStyle = scene.accent; c.lineWidth = 3; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.14)'; c.lineWidth = 2;
    for (let y = 110; y < 420; y += 52) { c.beginPath(); c.moveTo(206, y); c.lineTo(394, y); c.stroke(); }
    c.beginPath(); c.moveTo(300, 52); c.lineTo(300, 428); c.stroke();
    for (let i = 0; i < 7; i++) {
      c.fillStyle = i % 2 ? '#ffd166' : '#2a3358';
      c.save(); c.translate(206 + i * 28, 438); c.transform(1, 0, -0.5, 1, 0, 0);
      c.fillRect(0, 0, 28, 14); c.restore();
    }
  } else if (scene.style === 'dome') {
    c.strokeStyle = 'rgba(163,231,255,0.4)'; c.lineWidth = 4;
    c.beginPath(); c.arc(300, 470, 400, Math.PI * 1.08, Math.PI * 1.92); c.stroke();
    c.lineWidth = 2.5;
    for (const fx of [-0.72, -0.38, 0, 0.38, 0.72]) {
      c.beginPath();
      c.moveTo(300 + fx * 120, 92);
      c.quadraticCurveTo(300 + fx * 330, 190, 300 + fx * 430, 452);
      c.stroke();
    }
    c.beginPath(); c.arc(300, 470, 318, Math.PI * 1.1, Math.PI * 1.9); c.stroke();
  } else if (scene.style === 'repair') {
    // pegboard with tool silhouettes
    c.fillStyle = 'rgba(255,255,255,0.1)';
    for (let x = 30; x < W; x += 34) for (let y = 34; y < 330; y += 34) {
      c.beginPath(); c.arc(x, y, 2.4, 0, Math.PI * 2); c.fill();
    }
    c.strokeStyle = 'rgba(255,179,92,0.5)'; c.lineWidth = 3;
    rr(c, 24, 24, W - 48, 316, 16); c.stroke();
  } else if (scene.style === 'vault') {
    // shelving
    for (const sy of [196, 330]) {
      c.fillStyle = 'rgba(20,12,6,0.55)';
      c.fillRect(18, sy, W - 36, 14);
      c.fillStyle = 'rgba(255,209,102,0.35)';
      c.fillRect(18, sy, W - 36, 3);
    }
    c.fillStyle = 'rgba(20,12,6,0.45)';
    for (const sx of [18, 196, 392, 568]) c.fillRect(sx, 60, 14, 400);
  } else if (scene.style === 'deck') {
    // panoramic window mullions
    c.strokeStyle = 'rgba(163,231,255,0.55)'; c.lineWidth = 5;
    rr(c, 26, 30, W - 52, 330, 60); c.stroke();
    c.lineWidth = 3;
    for (const fx of [0.25, 0.5, 0.75]) {
      c.beginPath(); c.moveTo(W * fx, 34); c.lineTo(W * fx, 356); c.stroke();
    }
    c.fillStyle = 'rgba(10,16,48,0.35)';
    c.fillRect(0, 360, W, 10);
  } else if (scene.style === 'bazaar') {
    // striped awnings
    for (const [ax, aw, c1, c2] of [[8, 268, '#ff5d8f', '#ffe9a3'], [324, 268, '#37e0d4', '#ffe9a3']]) {
      for (let i = 0; i < 8; i++) {
        c.fillStyle = i % 2 ? c1 : c2;
        const x0 = ax + i * aw / 8;
        c.beginPath();
        c.moveTo(x0, 26); c.lineTo(x0 + aw / 8, 26);
        c.lineTo(x0 + aw / 8 + 8, 92);
        c.arc(x0 + aw / 16 + 4, 92, aw / 16, 0, Math.PI);
        c.lineTo(x0 - 8, 92);
        c.closePath(); c.fill();
      }
      c.strokeStyle = 'rgba(8,10,28,0.35)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(ax - 8, 92); c.lineTo(ax + aw + 8, 92); c.stroke();
    }
    // string lights
    c.strokeStyle = 'rgba(255,255,255,0.4)'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, 128); c.quadraticCurveTo(300, 196, 600, 128); c.stroke();
    const cols = ['#ffd166', '#ff7ab8', '#37e0d4', '#8ef2b0'];
    for (let i = 0; i <= 14; i++) {
      const u = i / 14;
      const lx = u * 600;
      const ly = (1 - u) * (1 - u) * 128 + 2 * (1 - u) * u * 196 + u * u * 128;
      circ(c, lx, ly + 7, 5, cols[i % 4]);
    }
  }
  // floor with perspective glow strips
  const fy = H * 0.8;
  const fg = c.createLinearGradient(0, fy, 0, H);
  fg.addColorStop(0, scene.floor); fg.addColorStop(1, shade(scene.floor, 0.62));
  c.fillStyle = fg; c.fillRect(0, fy, W, H - fy);
  c.fillStyle = scene.accent;
  c.globalAlpha = 0.75; c.fillRect(0, fy, W, 3); c.globalAlpha = 1;
  c.strokeStyle = 'rgba(255,255,255,0.13)'; c.lineWidth = 2;
  for (let i = -4; i <= 8; i++) {
    c.beginPath(); c.moveTo(300 + i * 52, fy); c.lineTo(300 + i * 96, H); c.stroke();
  }
  for (const yy of [fy + 26, fy + 58, fy + 92]) {
    c.beginPath(); c.moveTo(0, yy); c.lineTo(W, yy); c.stroke();
  }
  // vignette
  const vg = c.createRadialGradient(300, 260, 240, 300, 270, 460);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.34)');
  c.fillStyle = vg; c.fillRect(0, 0, W, H);
}

// Draw one scan (twin=false -> SCAN A, twin=true -> TWIN SCAN) into the
// current transform, in panel space.
export function drawScene(c, scene, twin, t) {
  c.save();
  c.beginPath(); c.rect(0, 0, PANEL_W, PANEL_H); c.clip();
  drawBackground(c, scene, t);
  const sorted = [...scene.props].sort((a, b) => a.y - b.y);
  for (const p of sorted) {
    const q = twin ? twinProp(p) : scanAProp(p);
    if (q) drawProp(c, q, t);
  }
  c.restore();
}
