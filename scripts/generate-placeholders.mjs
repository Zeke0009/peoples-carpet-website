/**
 * Generates the SVG PLACEHOLDER images used until real photography is supplied.
 *
 *   npm run placeholders
 *
 * Every file carries a small "PLACEHOLDER" tag in the corner so nothing can go live unnoticed.
 * To replace one: drop a real photograph into the same folder and update its path in
 * src/data/images.ts (site imagery) or src/data/products.ts (carpets). Once every image
 * has been replaced, delete this script and the .svg files.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "images");

// ---------- helpers ----------
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n) => Math.round(n * 10) / 10;

const PAL = {
  oat: ["#EFE7D6", "#DDD2BC", "#CFC2A8", "#BBAE94", "#A79A80"],
  ivory: ["#F1EBDF", "#E5DCCB", "#D6CAB5", "#C2B5A0", "#A99D8D"],
  charcoal: ["#2A2826", "#3A3733", "#57524B", "#7A736A", "#A99D8D"],
  sage: ["#5E6355", "#7A7F6D", "#8E9282", "#AAAE9D", "#C9C8B6"],
  clay: ["#7C5A47", "#9C7660", "#B08A72", "#C7A891", "#DCC7B4"],
  indigo: ["#2F384B", "#46516A", "#5E6A84", "#8892A6", "#B7BDC9"],
  mushroom: ["#8A7F73", "#A39889", "#BDB2A2", "#D2C9BA", "#E8E1D5"],
  rust: ["#5B2E25", "#7A3B2E", "#9C513A", "#C98F5A", "#E7D6B4"],
};

function grain(id) {
  return `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope="0.22"/></feComponentTransfer></filter>`;
}

function wrap(w, h, inner, name, { defs = "" } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Placeholder image">
<defs>${grain("g")}${defs}</defs>
${inner}
<rect width="${w}" height="${h}" filter="url(#g)" opacity="0.55"/>
<g font-family="Arial, Helvetica, sans-serif" font-size="${Math.max(12, Math.round(w / 110))}" letter-spacing="1.5">
<text x="${w - 24}" y="${h - 22}" text-anchor="end" fill="#000" opacity="0.28">PLACEHOLDER · ${name}</text>
<text x="${w - 25}" y="${h - 23}" text-anchor="end" fill="#fff" opacity="0.7">PLACEHOLDER · ${name}</text>
</g>
</svg>`;
}

/** Cell grid, merged into one <path> per colour so files stay small. */
function grid(w, h, cw, ch, colorAt) {
  const cols = Math.ceil(w / cw), rows = Math.ceil(h / ch);
  const paths = new Map();
  for (let y = 0; y < rows; y++) {
    let run = null, start = 0;
    const flush = (end) => {
      if (run === null) return;
      const d = `M${start * cw} ${y * ch}h${(end - start) * cw}v${ch}h-${(end - start) * cw}z`;
      paths.set(run, (paths.get(run) || "") + d);
    };
    for (let x = 0; x <= cols; x++) {
      const c = x < cols ? colorAt(x, y, cols, rows) : null;
      if (c !== run) { flush(x); run = c; start = x; }
    }
  }
  let out = "";
  for (const [c, d] of paths) out += `<path fill="${c}" d="${d}"/>`;
  out += `<rect width="${w}" height="${h}" fill="url(#rows)"/>`;
  return out;
}
const rowsPattern = (cw, ch) => `<pattern id="rows" width="${cw}" height="${ch}" patternUnits="userSpaceOnUse"><rect y="${ch - 1.5}" width="${cw}" height="1.5" fill="#000" opacity="0.12"/><rect x="${cw - 1}" width="1" height="${ch}" fill="#000" opacity="0.05"/></pattern>`;

function blob(r, cx, cy, rad, pts = 8) {
  const p = [];
  for (let i = 0; i < pts; i++) {
    const a = (i / pts) * Math.PI * 2, k = rad * (0.7 + r() * 0.5);
    p.push([cx + Math.cos(a) * k, cy + Math.sin(a) * k * (0.75 + r() * 0.4)]);
  }
  let d = "";
  for (let i = 0; i < pts; i++) {
    const p0 = p[(i - 1 + pts) % pts], p1 = p[i], p2 = p[(i + 1) % pts], p3 = p[(i + 2) % pts];
    if (i === 0) d += `M${f(p1[0])} ${f(p1[1])}`;
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + "z";
}

// ---------- styles ----------
function knotted({ w, h, pal, seed, cw = 30, ch = 22 }) {
  const r = rng(seed), ph = [r() * 6, r() * 6, r() * 6];
  return {
    defs: rowsPattern(cw, ch),
    inner: grid(w, h, cw, ch, (x, y) => {
      const n = Math.sin(x * 0.19 + ph[0]) + Math.sin(y * 0.17 + x * 0.06 + ph[1]) + Math.cos((x - y) * 0.11 + ph[2]);
      let i = Math.floor(((n + 3) / 6) * pal.length);
      if (r() < 0.1) i += r() < 0.5 ? -1 : 1;
      return pal[Math.min(pal.length - 1, Math.max(0, i))];
    }),
  };
}

function persian({ w, h, pal, seed, cw = 26, ch = 20 }) {
  const r = rng(seed);
  return {
    defs: rowsPattern(cw, ch),
    inner: grid(w, h, cw, ch, (x, y, cols, rows) => {
      const e = Math.min(x, y, cols - 1 - x, rows - 1 - y);
      let i;
      if (e < 1) i = 0; else if (e < 2) i = 4; else if (e < 4) i = 2; else if (e < 5) i = 4; else if (e < 6) i = 0;
      else {
        const u = ((x + 0.5) / cols) * 2 - 1, v = ((y + 0.5) / rows) * 2 - 1;
        const d = Math.abs(u) * 1.15 + Math.abs(v);
        const ring = Math.floor(d * 7);
        i = [1, 3, 2, 4, 1, 3, 2, 0, 3, 4][ring % 10];
        const cu = Math.abs(u), cv = Math.abs(v);
        if (cu > 0.72 && cv > 0.72) i = (Math.floor((cu + cv) * 9) % 2) ? 2 : 4;
      }
      if (r() < 0.06) i += r() < 0.5 ? -1 : 1;
      return pal[Math.min(pal.length - 1, Math.max(0, i))];
    }),
  };
}

function tufted({ w, h, pal, seed }) {
  const r = rng(seed);
  let inner = `<rect width="${w}" height="${h}" fill="${pal[4]}"/>`;
  const n = 7;
  for (let i = 0; i < n; i++) {
    inner += `<path d="${blob(r, r() * w, r() * h, Math.min(w, h) * (0.3 + r() * 0.35))}" fill="${pal[Math.floor(r() * 4)]}" opacity="${f(0.78 + r() * 0.2)}"/>`;
  }
  inner += `<rect width="${w}" height="${h}" fill="url(#tuft)"/>`;
  return { defs: `<pattern id="tuft" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="2.6" fill="#fff" opacity="0.13"/><circle cx="3.5" cy="4.2" r="2.6" fill="#000" opacity="0.08"/></pattern>`, inner };
}

function woven({ w, h, pal, seed }) {
  const r = rng(seed);
  let y = 0, inner = "";
  while (y < h) {
    const bh = 30 + r() * 150;
    inner += `<rect y="${f(y)}" width="${w}" height="${f(bh + 1)}" fill="${pal[Math.floor(r() * pal.length)]}"/>`;
    if (r() < 0.4) inner += `<rect y="${f(y + bh * 0.4)}" width="${w}" height="${f(bh * 0.12)}" fill="${pal[Math.floor(r() * pal.length)]}"/>`;
    y += bh;
  }
  inner += `<rect width="${w}" height="${h}" fill="url(#weave)"/>`;
  return { defs: `<pattern id="weave" width="10" height="8" patternUnits="userSpaceOnUse"><rect width="10" height="4" fill="#000" opacity="0.10"/><rect x="0" y="4" width="4" height="4" fill="#fff" opacity="0.10"/><rect x="5" y="0" width="1" height="8" fill="#000" opacity="0.08"/></pattern>`, inner };
}

function shaggy({ w, h, pal, seed, len = 34, count = 2600, sw = 4 }) {
  const r = rng(seed);
  const by = pal.map(() => "");
  for (let i = 0; i < count; i++) {
    const x = r() * w, y = r() * h, a = -Math.PI / 2 + (r() - 0.5) * 1.3, l = len * (0.5 + r());
    by[Math.floor(r() * pal.length)] += `M${f(x)} ${f(y)}l${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)}`;
  }
  let inner = `<rect width="${w}" height="${h}" fill="${pal[3]}"/>`;
  by.forEach((d, i) => { inner += `<path d="${d}" stroke="${pal[i]}" stroke-width="${sw}" stroke-linecap="round" fill="none"/>`; });
  return { defs: "", inner };
}

function decorative({ w, h, pal, seed }) {
  const r = rng(seed), s = 120;
  let inner = `<rect width="${w}" height="${h}" fill="${pal[0]}"/>`;
  let d = "";
  for (let y = -s; y < h + s; y += s) for (let x = -s; x < w + s; x += s) {
    const ox = (Math.round(y / s) % 2) * (s / 2);
    d += `M${x + ox + s / 2} ${y}m-${s / 2} 0a${s / 2} ${s / 2} 0 1 0 ${s} 0a${s / 2} ${s / 2} 0 1 0 -${s} 0`;
  }
  inner += `<path d="${d}" fill="none" stroke="${pal[3]}" stroke-width="5" opacity="0.9"/>`;
  inner += `<path d="${d}" fill="none" stroke="${pal[4]}" stroke-width="1.5" opacity="0.8" transform="translate(${s / 4} ${s / 4})"/>`;
  for (let i = 0; i < 10; i++) inner += `<circle cx="${f(r() * w)}" cy="${f(r() * h)}" r="${f(20 + r() * 50)}" fill="${pal[Math.floor(1 + r() * 3)]}" opacity="0.35"/>`;
  return { defs: "", inner };
}

function pile({ w, h, pal, seed }) {
  return shaggy({ w, h, pal, seed, len: 90, count: 900, sw: 9 });
}

function fringe({ w, h, pal, seed }) {
  const r = rng(seed);
  let inner = `<rect width="${w}" height="${h}" fill="${pal[2]}"/>`;
  const edge = h * 0.52;
  inner += `<rect width="${w}" height="${f(edge)}" fill="${pal[1]}"/>`;
  let d = "";
  for (let x = 6; x < w; x += 11) {
    const sway = (r() - 0.5) * 26;
    d += `M${x} ${f(edge - 4)}C${x + sway * 0.3} ${f(edge + h * 0.15)} ${x + sway} ${f(edge + h * 0.3)} ${x + sway * 1.2} ${h + 10}`;
  }
  inner += `<path d="${d}" stroke="${pal[4]}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  inner += `<path d="${d}" stroke="${pal[0]}" stroke-width="1.4" fill="none" opacity="0.5" transform="translate(-1.5 0)"/>`;
  inner += `<rect y="${f(edge - 26)}" width="${w}" height="26" fill="${pal[0]}" opacity="0.5"/>`;
  return { defs: "", inner };
}

function loops({ w, h, pal, seed }) {
  const r = rng(seed);
  let inner = `<rect width="${w}" height="${h}" fill="${pal[1]}"/>`;
  for (let i = 0; i < 6; i++) inner += `<path d="${blob(r, r() * w, r() * h, Math.min(w, h) * (0.3 + r() * 0.3))}" fill="${pal[Math.floor(r() * 5)]}" opacity="0.85"/>`;
  inner += `<rect width="${w}" height="${h}" fill="url(#loop)"/>`;
  return { defs: `<pattern id="loop" width="26" height="20" patternUnits="userSpaceOnUse"><ellipse cx="13" cy="10" rx="9" ry="6.5" fill="none" stroke="#000" stroke-width="2.4" opacity="0.28"/><ellipse cx="12" cy="8.5" rx="6" ry="3" fill="#fff" opacity="0.16"/></pattern>`, inner };
}

function interior({ w, h, pal, seed, accent }) {
  const r = rng(seed), fl = h * 0.6;
  const ac = accent || pal;
  let inner = `<rect width="${w}" height="${h}" fill="${pal[4]}"/>`;
  inner += `<rect y="${f(fl)}" width="${w}" height="${f(h - fl)}" fill="${pal[2]}"/>`;
  inner += `<rect x="${f(w * 0.08)}" y="${f(h * 0.1)}" width="${f(w * 0.2)}" height="${f(h * 0.42)}" fill="#fff" opacity="0.55"/>`;
  inner += `<path d="M${f(w * 0.08)} ${f(h * 0.52)}L${f(w * 0.38)} ${f(h * 0.9)}L${f(w * 0.5)} ${f(h * 0.9)}L${f(w * 0.28)} ${f(h * 0.52)}z" fill="#fff" opacity="0.14"/>`;
  const rx = w * 0.16, rw = w * 0.68, ry = fl + (h - fl) * 0.18, rh = (h - fl) * 0.7, inset = rw * 0.08;
  inner += `<path d="M${f(rx + inset)} ${f(ry)}H${f(rx + rw - inset)}L${f(rx + rw)} ${f(ry + rh)}H${f(rx)}z" fill="${ac[0]}"/>`;
  inner += `<path d="M${f(rx + inset * 1.6)} ${f(ry + rh * 0.1)}H${f(rx + rw - inset * 1.6)}L${f(rx + rw - inset * 0.7)} ${f(ry + rh * 0.9)}H${f(rx + inset * 0.7)}z" fill="${ac[2]}" opacity="0.85"/>`;
  inner += `<path d="M${f(rx + inset * 2.6)} ${f(ry + rh * 0.24)}H${f(rx + rw - inset * 2.6)}L${f(rx + rw - inset * 1.4)} ${f(ry + rh * 0.76)}H${f(rx + inset * 1.4)}z" fill="${ac[3]}" opacity="0.7"/>`;
  inner += `<rect x="${f(w * 0.3)}" y="${f(fl - h * 0.17)}" width="${f(w * 0.4)}" height="${f(h * 0.17)}" rx="10" fill="${pal[0]}"/>`;
  inner += `<rect x="${f(w * 0.28)}" y="${f(fl - h * 0.1)}" width="${f(w * 0.44)}" height="${f(h * 0.1)}" rx="8" fill="${pal[1]}"/>`;
  inner += `<ellipse cx="${f(w * 0.5)}" cy="${f(fl + 8)}" rx="${f(w * 0.24)}" ry="10" fill="#000" opacity="0.14"/>`;
  inner += `<rect width="${w}" height="${h}" fill="url(#rows)" opacity="0.5"/>`;
  return { defs: `<pattern id="rows" width="14" height="10" patternUnits="userSpaceOnUse"><rect y="8.5" width="14" height="1.5" fill="#000" opacity="0.06"/></pattern>`, inner };
}

function artisan({ w, h, pal, seed }) {
  const r = rng(seed);
  let inner = `<rect width="${w}" height="${h}" fill="${pal[3]}"/>`;
  for (let i = 0; i < 5; i++) inner += `<path d="${blob(r, r() * w, r() * h, Math.min(w, h) * 0.4)}" fill="${pal[Math.floor(r() * 5)]}" opacity="0.5"/>`;
  inner += `<text x="${w / 2}" y="${h / 2}" text-anchor="middle" font-family="Georgia, serif" font-size="${Math.round(w / 26)}" fill="#171717" opacity="0.55">Artisan photography needed</text>`;
  return { defs: "", inner };
}

/** Hand-loom look: tonal vertical bands with fine thread rows. */
function loomed({ w, h, pal, seed, cw = 16, ch = 12 }) {
  const r = rng(seed);
  return {
    defs: rowsPattern(cw, ch),
    inner: grid(w, h, cw, ch, (x, y, cols, rows) => {
      const band = Math.floor((x / cols) * 7);
      let i = 1 + ((band + (y > rows * 0.5 ? 1 : 0)) % 3);
      if (r() < 0.12) i += r() < 0.5 ? -1 : 1;
      return pal[Math.min(pal.length - 1, Math.max(0, i))];
    }),
  };
}

/** Tibetan-style look: bold field, framed border, large concentric medallion and corner spandrels. */
function tibetan({ w, h, pal, seed }) {
  const r = rng(seed);
  const m = Math.min(w, h) * 0.055;
  let inner = `<rect width="${w}" height="${h}" fill="${pal[1]}"/>`;
  inner += `<rect x="${f(m)}" y="${f(m)}" width="${f(w - 2 * m)}" height="${f(h - 2 * m)}" fill="none" stroke="${pal[4]}" stroke-width="7"/>`;
  inner += `<rect x="${f(m * 2)}" y="${f(m * 2)}" width="${f(w - 4 * m)}" height="${f(h - 4 * m)}" fill="none" stroke="${pal[3]}" stroke-width="2.5"/>`;
  const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.3, cr = R * 0.75, o = m * 2.6;
  [[o, o, 1, 1], [w - o, o, -1, 1], [o, h - o, 1, -1], [w - o, h - o, -1, -1]].forEach(([x, y, sx, sy]) => {
    inner += `<path d="M${f(x)} ${f(y)}h${f(cr * sx)}a${f(cr)} ${f(cr)} 0 0 ${sx * sy > 0 ? 1 : 0} ${f(-cr * sx)} ${f(cr * sy)}z" fill="${pal[2]}" opacity="0.9"/>`;
  });
  for (let i = 0; i < 5; i++) {
    inner += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R * (1 - i * 0.2))}" fill="${i % 2 ? pal[3] : pal[0]}" stroke="${pal[4]}" stroke-width="3"/>`;
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    inner += `<circle cx="${f(cx + Math.cos(a) * R * 1.17)}" cy="${f(cy + Math.sin(a) * R * 1.17)}" r="${f(R * 0.05)}" fill="${pal[4]}"/>`;
  }
  for (let i = 0; i < 40; i++) inner += `<circle cx="${f(r() * w)}" cy="${f(r() * h)}" r="${f(2 + r() * 5)}" fill="#000" opacity="0.06"/>`;
  return { defs: "", inner };
}

const STYLE = { loomed, tibetan, knotted, persian, tufted, woven, shaggy, decorative, pile, fringe, loops, interior, artisan };

// ---------- manifest ----------
const list = [];
const add = (dir, name, style, pal, w, h, seed, extra = {}) => list.push({ dir, name, style, pal, w, h, seed, extra });

add("hero", "hero-01", "interior", "oat", 2000, 1125, 11, { accent: PAL.clay });

// collections (portrait)
add("collections", "hand-knotted", "persian", "clay", 1200, 1500, 21);
add("collections", "hand-tufted", "tufted", "ivory", 1200, 1500, 22);
add("collections", "hand-woven", "woven", "oat", 1200, 1500, 23);
add("collections", "decorative-rugs", "decorative", "sage", 1200, 1500, 24);
add("collections", "persian-inspired", "persian", "indigo", 1200, 1500, 25);
add("collections", "shaggy-textured", "shaggy", "ivory", 1200, 1500, 26);

// craft & editorial
add("craft", "heritage", "persian", "charcoal", 1600, 1200, 31);
add("craft", "story-knotted", "knotted", "clay", 1600, 1200, 32, { cw: 20, ch: 15 });
add("craft", "material-editorial", "pile", "oat", 2000, 1200, 33);
add("craft", "custom-editorial", "tufted", "mushroom", 1600, 1200, 34);
add("craft", "origin", "interior", "mushroom", 1600, 1200, 35, { accent: PAL.indigo });
add("craft", "process-material", "pile", "ivory", 1600, 1100, 41);
add("craft", "process-design", "tufted", "sage", 1600, 1100, 42);
add("craft", "process-construction", "knotted", "indigo", 1600, 1100, 43, { cw: 22, ch: 16 });
add("craft", "process-craft", "woven", "clay", 1600, 1100, 44);
add("craft", "process-finishing", "fringe", "ivory", 1600, 1100, 45);
add("craft", "detail-wool", "pile", "mushroom", 1200, 1200, 51);
add("craft", "detail-knotting", "knotted", "charcoal", 1200, 1200, 52, { cw: 16, ch: 12 });
add("craft", "detail-tufting", "loops", "oat", 1200, 1200, 53);
add("craft", "detail-weaving", "woven", "mushroom", 1200, 1200, 54);
add("craft", "detail-fringe", "fringe", "oat", 1200, 1200, 55);
add("craft", "detail-pile", "shaggy", "clay", 1200, 1200, 56, { len: 60, count: 1800, sw: 6 });
add("craft", "artisan-hands", "artisan", "oat", 1600, 1100, 57);

add("collections", "hand-loom", "loomed", "mushroom", 1200, 1500, 27);
add("collections", "tibetan", "tibetan", "rust", 1200, 1500, 28);

// carpet types (landscape)
add("types", "hand-knotted", "knotted", "clay", 1600, 1200, 61, { cw: 18, ch: 14 });
add("types", "hand-tufted", "tufted", "ivory", 1600, 1200, 62);
add("types", "hand-woven", "woven", "oat", 1600, 1200, 63);
add("types", "tufted", "loops", "sage", 1600, 1200, 64);
add("types", "hand-loom", "loomed", "mushroom", 1600, 1200, 67, { cw: 20, ch: 14 });
add("types", "tibetan", "tibetan", "rust", 1600, 1200, 68);
add("types", "decorative-rugs", "decorative", "mushroom", 1600, 1200, 65);
add("types", "shaggy-textured", "shaggy", "ivory", 1600, 1200, 66, { len: 46, count: 3000 });

// projects
add("projects", "residential", "interior", "oat", 1600, 1100, 71, { accent: PAL.sage });
add("projects", "hospitality", "interior", "charcoal", 1600, 1100, 72, { accent: PAL.clay });
add("projects", "commercial", "interior", "mushroom", 1600, 1100, 73, { accent: PAL.indigo });
add("projects", "interior-design", "interior", "ivory", 1600, 1100, 74, { accent: PAL.charcoal });
add("projects", "custom-projects", "interior", "sage", 1600, 1100, 75, { accent: PAL.ivory });

// products (2 images each, portrait)
const products = [
  ["sample-hand-knotted-i", "persian", "clay"], ["sample-hand-knotted-ii", "knotted", "indigo"],
  ["sample-hand-tufted-i", "tufted", "ivory"], ["sample-hand-tufted-ii", "tufted", "sage"],
  ["sample-hand-woven-i", "woven", "oat"], ["sample-hand-woven-ii", "woven", "charcoal"],
  ["sample-decorative-i", "decorative", "sage"], ["sample-decorative-ii", "decorative", "clay"],
  ["sample-persian-inspired-i", "persian", "indigo"], ["sample-persian-inspired-ii", "persian", "charcoal"],
  ["sample-shaggy-i", "shaggy", "ivory"], ["sample-shaggy-ii", "shaggy", "mushroom"],
  ["sample-hand-loom-i", "loomed", "oat"], ["sample-hand-loom-ii", "loomed", "sage"],
  ["sample-tibetan-i", "tibetan", "rust"], ["sample-tibetan-ii", "tibetan", "indigo"],
];
products.forEach(([slug, style, pal], i) => {
  add("products", `${slug}-1`, style, pal, 1200, 1500, 100 + i * 2);
  add("products", `${slug}-2`, style === "persian" || style === "knotted" ? "knotted" : style === "shaggy" ? "pile" : style === "tibetan" ? "loops" : style, pal, 1200, 1500, 101 + i * 2, style === "persian" || style === "knotted" ? { cw: 14, ch: 11 } : style === "loomed" ? { cw: 9, ch: 7 } : {});
});

// journal
add("journal", "hand-knotted-carpets", "knotted", "clay", 1600, 1000, 201, { cw: 16, ch: 12 });
add("journal", "tufted-vs-woven", "woven", "mushroom", 1600, 1000, 202);
add("journal", "bhadohi-heritage", "persian", "charcoal", 1600, 1000, 203);
add("journal", "choosing-a-rug", "interior", "oat", 1600, 1000, 204, { accent: PAL.sage });
add("journal", "wool-texture", "pile", "ivory", 1600, 1000, 205);

// ---------- write ----------
let bytes = 0;
for (const it of list) {
  const { defs, inner } = STYLE[it.style]({ w: it.w, h: it.h, pal: PAL[it.pal], seed: it.seed, ...it.extra });
  const svg = wrap(it.w, it.h, inner, `${it.dir}/${it.name}`, { defs });
  mkdirSync(join(root, it.dir), { recursive: true });
  writeFileSync(join(root, it.dir, `${it.name}.svg`), svg);
  bytes += svg.length;
}
console.log(`Wrote ${list.length} placeholder SVGs (${Math.round(bytes / 1024)} KB).`);

// ---------- default Open Graph image (PNG, because most platforms ignore SVG) ----------
try {
  const { default: sharp } = await import("sharp");
  const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><rect width="1200" height="630" fill="#171717"/><text x="80" y="330" font-family="Georgia, serif" font-size="76" fill="#F4F0E8">Handmade carpets.</text><text x="80" y="420" font-family="Georgia, serif" font-size="76" fill="#F4F0E8">Crafted in Bhadohi.</text><text x="80" y="510" font-family="Arial, sans-serif" font-size="26" letter-spacing="6" fill="#A99D8D">PEOPLES CARPET CORPORATION · SINCE 1972</text><text x="1120" y="590" text-anchor="end" font-family="Arial, sans-serif" font-size="16" letter-spacing="2" fill="#A99D8D">PLACEHOLDER OG IMAGE</text></svg>`;
  mkdirSync(join(root, "..", "og"), { recursive: true });
  await sharp(Buffer.from(og)).png().toFile(join(root, "..", "og", "og-default.png"));
  console.log("Wrote public/og/og-default.png (placeholder).");
} catch (e) {
  console.warn("Skipped OG image (sharp unavailable):", e.message);
}
