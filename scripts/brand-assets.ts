// makes the icon and share-image files that can't be SVG:
//
//     npm run brand
//
//     public/apple-touch-icon.png   180 x 180, for iPhone home screens
//     public/icon-192.png           for Android / the web app manifest
//     public/icon-512.png
//     public/og-image.jpg           1200 x 630, the picture shown when a link is shared
//
// the icons come from public/favicon.svg (white serif "SA" on the store's red). The share
// image is a red panel with the name in serif capitals, like the store's awning, next to
// the turo-turo counter. Its text is drawn with fonts installed on this computer
// (Georgia / Arial), so run it on Windows or macOS. The results are committed, so
// Vercel never runs this.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (file: string) => path.join(root, 'public', file);

// --- icons: the favicon, already square (iOS and Android round the corners themselves)
const favicon = await readFile(pub('favicon.svg'), 'utf8');
for (const [file, size] of [
    ['apple-touch-icon.png', 180],
    ['icon-192.png', 192],
    ['icon-512.png', 512]
] as const) {
    await sharp(Buffer.from(favicon), { density: (72 * size) / 64 })
        .resize(size, size)
        .png()
        .toFile(pub(file));
    console.log(`  public/${file}`);
}

// --- share image
const W = 1200;
const H = 630;
const PANEL = 600;

const panel = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="#15100e"/>
  <rect width="${PANEL}" height="${H}" fill="#b3191c"/>
  <text x="64" y="240" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="44" letter-spacing="3" fill="#ffffff">SARILING ATIN</text>
  <text x="66" y="282" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="15" letter-spacing="5" fill="#f6dcd8">FILIPINO GRILL &amp; GROCERY</text>
  <rect x="66" y="328" width="56" height="2" fill="#ffffff" fill-opacity=".6"/>
  <text x="64" y="384" font-family="Arial, Helvetica, sans-serif" font-size="25" fill="#ffffff">89-12 Queens Blvd, Elmhurst, Queens</text>
  <text x="64" y="424" font-family="Arial, Helvetica, sans-serif" font-size="21" fill="#f6dcd8">Restaurant · Party trays · Grocery</text>
  <text x="64" y="456" font-family="Arial, Helvetica, sans-serif" font-size="21" fill="#f6dcd8">Balikbayan boxes · Pera padala</text>
</svg>`;

const photo = await sharp(pub('images/counter/steam-table.webp'))
    .resize(W - PANEL, H, { fit: 'cover', position: 'attention' })
    .toBuffer();

await sharp(Buffer.from(panel))
    .composite([{ input: photo, left: PANEL, top: 0 }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(pub('og-image.jpg'));
console.log('  public/og-image.jpg');
