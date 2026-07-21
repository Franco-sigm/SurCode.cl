// Genera todos los favicons del sitio a partir del emblema de marca
// (public/brand/surcode-emblem.webp). Incluye un .ico real (entradas PNG).
import sharp from 'sharp';
import fs from 'node:fs';

const SRC = 'public/brand/surcode-emblem.webp';

// Emblema centrado en lienzo cuadrado transparente
async function squarePng(size, { pad = 0, bg = { r: 0, g: 0, b: 0, alpha: 0 } } = {}) {
  const inner = size - pad * 2;
  const img = await sharp(SRC)
    .resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: img, gravity: 'center' }])
    .png().toBuffer();
}

// ICO con entradas PNG (soportado por todos los navegadores modernos)
function buildIco(entries) {
  const count = entries.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(count, 4);
  const dir = Buffer.alloc(16 * count);
  let offset = 6 + 16 * count;
  entries.forEach(({ size, buf }, i) => {
    const o = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, o);     // ancho (0 = 256)
    dir.writeUInt8(size >= 256 ? 0 : size, o + 1); // alto
    dir.writeUInt8(0, o + 2); dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4); dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(buf.length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  return Buffer.concat([header, dir, ...entries.map(e => e.buf)]);
}

// PNGs estándar
for (const [file, size] of [
  ['public/favicon-16x16.png', 16],
  ['public/favicon-32x32.png', 32],
  ['public/android-chrome-192x192.png', 192],
  ['public/android-chrome-512x512.png', 512],
]) {
  fs.writeFileSync(file, await squarePng(size));
  console.log('✓', file);
}

// Apple touch icon: fondo navy sólido (iOS no soporta transparencia bien)
fs.writeFileSync('public/apple-touch-icon.png',
  await squarePng(180, { pad: 18, bg: { r: 10, g: 15, b: 29, alpha: 1 } }));
console.log('✓ public/apple-touch-icon.png');

// favicon.ico (16 + 32 + 48)
const icoEntries = [];
for (const size of [16, 32, 48]) icoEntries.push({ size, buf: await squarePng(size) });
fs.writeFileSync('public/favicon.ico', buildIco(icoEntries));
console.log('✓ public/favicon.ico');

// favicon.svg: SVG con el emblema incrustado (mantiene el link de máxima prioridad)
const png256 = await squarePng(256);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><image width="256" height="256" href="data:image/png;base64,${png256.toString('base64')}"/></svg>`;
fs.writeFileSync('public/favicon.svg', svg);
console.log('✓ public/favicon.svg');
