// Generates guilloché patterns (the fine interlaced line-work on banknotes and
// certificates) as small SVGs in public/patterns/.
//
// Each pattern is ONE mathematical curve drawn once in <defs>, then repeated with
// <use> and a small rotation or offset. The overlapping copies produce the moiré.
// That keeps files a few KB instead of hundreds.
//
// Run with: npm run guilloche
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const publicDir = fileURLToPath(new URL('../public/patterns/', import.meta.url));
mkdirSync(publicDir, { recursive: true });

const r1 = (n) => Math.round(n * 10) / 10;
const pathFrom = (pts) => 'M' + pts.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L') + 'Z';

// Polar "wavy ring": radius oscillates k times around the circle.
function ring({ cx, cy, base, amp, k, amp2 = 0, k2 = 0, steps = 400 }) {
  const pts = [];
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const r = base + amp * Math.sin(k * t) + amp2 * Math.sin(k2 * t);
    pts.push([Math.round(cx + r * Math.cos(t)), Math.round(cy + r * Math.sin(t))]);
  }
  return pathFrom(pts);
}

// A rosette: several wavy rings, each repeated `copies` times with a small rotation.
function rosette({ size, rings, stroke, width = 0.6 }) {
  const c = size / 2;
  const defs = [];
  const uses = [];
  rings.forEach((ringSpec, i) => {
    const id = `r${i}`;
    defs.push(`<path id="${id}" d="${ring({ cx: c, cy: c, ...ringSpec })}"/>`);
    const step = 360 / ringSpec.k / ringSpec.copies;
    for (let j = 0; j < ringSpec.copies; j++) {
      uses.push(`<use href="#${id}" transform="rotate(${r1(j * step)} ${c} ${c})"/>`);
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" fill="none" stroke="${stroke}" stroke-width="${width}" aria-hidden="true">
<defs>${defs.join('')}</defs>${uses.join('')}</svg>`;
}

const AMBER = '#F2A93B';

// The seal shows at ~150px, a fifth of its 800-unit drawing. Fine engraving lines
// would be ~0.2px there and blur into noise, so the seal gets its own rosette:
// two rings, fewer copies, and ~5-unit strokes (about 1px on screen). Both rings
// sit outside the center disk (radius ~215) that holds the text.
const sealRings = [
  { base: 345, amp: 38, k: 12, copies: 5 },
  { base: 262, amp: 40, k: 9, copies: 4 },
];

// Only the patterns the site uses:
//   rosette.svg  the award seal on the hero portrait (small <img>)
const files = {
  [publicDir + 'rosette.svg']: rosette({ size: 800, rings: sealRings, stroke: AMBER, width: 5.5 }),
};

for (const [path, svg] of Object.entries(files)) {
  writeFileSync(path, svg);
  console.log(`${path.split(/[\/]/).slice(-3).join('/')}  ${(svg.length / 1024).toFixed(1)} KB`);
}
