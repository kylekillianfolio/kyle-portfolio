// Generates the Open Graph share image (versioned name: bump it when the image changes so LinkedIn refetches) and PNG favicons into /public.
// Run with: npm run og
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const out = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url));

const NAVY = '#0E1A2B';
const AMBER = '#F2A93B';
const HEADING = '#F5F7FA';
const BODY = '#C9D3E0';
const FONT = "'Space Grotesk', 'Segoe UI', Arial, sans-serif";

// Usage pattern from the LinkedIn banner: one week of Claude use, hour by hour
// (rows are days, columns are hours), with weekday work hours filled in.
const U = {0:{9:1,10:1,11:1},1:{0:1,14:1,21:1},
  2:{5:1,6:3,7:5,8:2,9:1,10:3,11:2,12:3,13:2,14:1,19:1},
  3:{1:1,6:3,7:4,8:3,9:2,10:4,11:3,12:3,13:3,14:1,15:1,17:1,19:1,20:2,21:1},
  4:{6:3,7:5,8:1,9:2,10:2,11:2,12:1,13:1,14:1,17:1,20:1},
  5:{6:1,7:4,8:3,9:2,10:5,11:1,12:1,13:1,14:1,15:1,16:1,17:1,19:1},
  6:{6:1,18:1}};
for (let r = 2; r <= 6; r++) for (let c = 6; c <= 17; c++) U[r][c] = Math.max(U[r][c] || 0, ((r * 7 + c * 3) % 3) + 1);
const lvl = (r, c) => U[((r % 7) + 7) % 7][c] || 0;
const HEAT = ['#4A3A1E', '#7A5A22', '#B07F2A', '#E09A35', '#F2A93B'];
const EMPTY = '#121F33';
// Square tiles across the whole canvas; rows repeat the week with an offset.
function tiles(w, h, size, gap, rowOffset, colOffset, opacity) {
  let out = `<g opacity="${opacity}">`;
  const cols = Math.ceil(w / (size + gap)), rows = Math.ceil(h / (size + gap));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const L = lvl(r + rowOffset, (c + colOffset) % 24);
    out += `<rect x="${c * (size + gap)}" y="${r * (size + gap)}" width="${size}" height="${size}" fill="${L ? HEAT[L - 1] : EMPTY}"/>`;
  }
  return out + '</g>';
}


const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${NAVY}"/>
  ${tiles(1200, 630, 47, 3, 2, 0, 0.38)}
  <defs><linearGradient id="scrim" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="${NAVY}" stop-opacity="0.5"/>
    <stop offset="0.75" stop-color="${NAVY}" stop-opacity="0.25"/>
    <stop offset="1" stop-color="${NAVY}" stop-opacity="0.05"/>
  </linearGradient></defs>
  <rect width="1200" height="630" fill="url(#scrim)"/>
  <rect x="80" y="80" width="56" height="6" fill="${AMBER}"/>
  <text x="80" y="140" font-family="${FONT}" font-size="26" font-weight="600" letter-spacing="2" fill="${AMBER}">AGENTIC AI · PRODUCT LEADERSHIP · B2B SAAS</text>
  <text font-family="${FONT}" font-size="64" font-weight="700" fill="${HEADING}">
    <tspan x="80" y="260">Building AI into manufacturing</tspan>
    <tspan x="80" y="340">software, and into how product</tspan>
    <tspan x="80" y="420">teams work.</tspan>
  </text>
  <circle cx="92" cy="530" r="12" fill="${AMBER}"/>
  <text x="120" y="541" font-family="${FONT}" font-size="34" font-weight="700" fill="${HEADING}">Kyle Killian</text>
  <text x="340" y="541" font-family="${FONT}" font-size="28" fill="${BODY}">Senior Product Owner</text>
</svg>`;

const slice = (size, cell, gap, pad, opacity) => {
  let out = `<g opacity="${opacity}">`;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const L = lvl(r + 2, c + 7);
    out += `<rect x="${pad + c * (cell + gap)}" y="${pad + r * (cell + gap)}" width="${cell}" height="${cell}" fill="${L ? HEAT[L - 1] : EMPTY}"/>`;
  }
  return out + '</g>';
};
const icon = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" fill="${NAVY}"/>
  ${slice(64, 14, 2, 1, 0.55)}
  <circle cx="32" cy="32" r="14" fill="${AMBER}" stroke="${NAVY}" stroke-width="4"/>
</svg>`;

// Apple touch icons should not be rounded or transparent; iOS applies its own mask.
const touch = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">
  <rect width="180" height="180" fill="${NAVY}"/>
  ${slice(180, 39, 4, 6, 0.55)}
  <circle cx="90" cy="90" r="36" fill="${AMBER}" stroke="${NAVY}" stroke-width="10"/>
</svg>`;

await writeFile(out('favicon.svg'), icon.trim() + '\n');
// Hero background: two offset weeks of the same tiles (24 hours x 14 rows).
await writeFile(out('patterns/usage.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 700" aria-hidden="true">${tiles(1200, 700, 47, 3, 2, 0, 0.38)}</svg>\n`);
await sharp(Buffer.from(og)).png().toFile(out('og-image-v2.png'));
await sharp(Buffer.from(icon)).resize(32, 32).png().toFile(out('favicon-32.png'));
await sharp(Buffer.from(touch)).resize(180, 180).png().toFile(out('apple-touch-icon.png'));

console.log('Wrote favicon.svg, patterns/usage.svg, og-image-v2.png, favicon-32.png, apple-touch-icon.png');
