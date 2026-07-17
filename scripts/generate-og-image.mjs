import sharp from 'sharp';

const W = 1200, H = 630;

const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#04101f"/>
      <stop offset="0.55" stop-color="#06203f"/>
      <stop offset="1" stop-color="#0a4d8f"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.85" cy="0.2" r="0.6">
      <stop offset="0" stop-color="#62d84e" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#62d84e" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <text x="140" y="300" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="96" letter-spacing="-3">
    <tspan fill="#ffffff">s</tspan><tspan fill="#62d84e">u</tspan><tspan fill="#ffffff">rcode</tspan>
  </text>
  <text x="143" y="368" font-family="DejaVu Sans, sans-serif" font-size="34" fill="#94a3b8">Desarrollo de software</text>
  <text x="143" y="470" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="44" fill="#ffffff">Páginas web y aplicaciones</text>
  <text x="143" y="528" font-family="DejaVu Sans, sans-serif" font-weight="bold" font-size="44" fill="#62d84e">a medida, en Chile.</text>
  <rect x="0" y="${H-10}" width="${W}" height="10" fill="#62d84e"/>
</svg>`;

const emblem = await sharp('public/brand/surcode-emblem.webp')
  .resize(260, null, { withoutEnlargement: true })
  .png().toBuffer();

await sharp(Buffer.from(svg))
  .composite([{ input: emblem, left: 860, top: 170 }])
  .jpeg({ quality: 90 })
  .toFile('public/og-image.jpg');

console.log('og-image.jpg listo');
