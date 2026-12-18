// Genera las imágenes para la ficha de Google Business Profile.
// Google no acepta WebP y casi todos los assets del sitio están en ese formato,
// así que aquí se convierten a PNG/JPG con las medidas que Google recomienda.
// Al re-codificar con sharp se descartan los metadatos EXIF (incluida cualquier
// coordenada GPS), que es justo lo que no queremos publicar.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const OUT = 'google-business';
fs.mkdirSync(OUT, { recursive: true });

const NAVY = { r: 4, g: 16, b: 31, alpha: 1 }; // #04101f, el fondo de marca

// 1. Logo: 720x720, el emblema centrado sobre el navy de la marca.
//    Google lo recorta en círculo en varios lugares, por eso va con margen.
const emblem = await sharp('public/android-chrome-512x512.png')
  .resize(500, 500, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .toBuffer();

await sharp({ create: { width: 720, height: 720, channels: 4, background: NAVY } })
  .composite([{ input: emblem, gravity: 'center' }])
  .png()
  .toFile(path.join(OUT, 'logo-720.png'));

// 2. Portada: 16:9 a partir de la imagen Open Graph, que ya está diseñada con la marca.
await sharp('public/og-image.jpg')
  .resize(1024, 576, { fit: 'cover', position: 'center' })
  .jpeg({ quality: 88 })
  .toFile(path.join(OUT, 'portada-1024x576.jpg'));

// 3. Fotos de apoyo: una por servicio, convertidas a JPG.
const servicios = {
  shield: 'paginas-web',
  dashboard: 'sistemas-de-gestion',
  ecommerce: 'tienda-online',
  ai: 'inteligencia-artificial',
  automation: 'automatizacion',
};

for (const [dir, nombre] of Object.entries(servicios)) {
  const src = path.join('public/servicios', dir, '1.webp');
  if (!fs.existsSync(src)) continue;
  await sharp(src)
    .resize(1200, 900, { fit: 'cover', position: 'center' })
    .jpeg({ quality: 86 })
    .toFile(path.join(OUT, `${nombre}.jpg`));
}

// Reporte final
for (const f of fs.readdirSync(OUT).sort()) {
  const p = path.join(OUT, f);
  const m = await sharp(p).metadata();
  const kb = (fs.statSync(p).size / 1024).toFixed(0);
  console.log(`${f.padEnd(32)} ${m.format.toUpperCase().padEnd(4)} ${m.width}x${m.height}  ${kb} KB`);
}
