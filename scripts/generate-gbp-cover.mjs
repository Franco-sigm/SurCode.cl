// Portada para Google Business Profile: composición CENTRADA.
// Google recorta esta imagen en cuadrado en miniaturas y en móvil, así que todo
// lo esencial (emblema, marca y propuesta) vive dentro del cuadrado central
// de 576x576 y ningún recorte se lleva parte del texto por delante.
import sharp from 'sharp';

const W = 1024, H = 576;
const CX = W / 2;

const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#04101f"/>
      <stop offset="0.55" stop-color="#06203f"/>
      <stop offset="1" stop-color="#0a4d8f"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.28" r="0.55">
      <stop offset="0" stop-color="#62d84e" stop-opacity="0.26"/>
      <stop offset="1" stop-color="#62d84e" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>

  <text x="${CX}" y="292" text-anchor="middle" font-family="DejaVu Sans, sans-serif"
        font-weight="bold" font-size="76" letter-spacing="-2">
    <tspan fill="#ffffff">s</tspan><tspan fill="#62d84e">u</tspan><tspan fill="#ffffff">rcode</tspan>
  </text>

  <text x="${CX}" y="332" text-anchor="middle" font-family="DejaVu Sans, sans-serif"
        font-size="25" fill="#94a3b8">Desarrollo de software</text>

  <text x="${CX}" y="420" text-anchor="middle" font-family="DejaVu Sans, sans-serif"
        font-weight="bold" font-size="35" fill="#ffffff">Páginas web y aplicaciones</text>
  <text x="${CX}" y="466" text-anchor="middle" font-family="DejaVu Sans, sans-serif"
        font-weight="bold" font-size="35" fill="#62d84e">a medida, en Chile.</text>

  <rect x="0" y="${H - 9}" width="${W}" height="9" fill="#62d84e"/>
</svg>`;

const EMB = 132;
const emblem = await sharp('public/brand/surcode-emblem.webp')
  .resize(null, EMB, { withoutEnlargement: false })
  .png().toBuffer();
const { width: ew } = await sharp(emblem).metadata();

await sharp(Buffer.from(svg))
  .composite([{ input: emblem, left: Math.round(CX - ew / 2), top: 62 }])
  .jpeg({ quality: 90 })
  .toFile('google-business/portada-1024x576.jpg');

console.log('portada-1024x576.jpg regenerada (composición centrada)');
