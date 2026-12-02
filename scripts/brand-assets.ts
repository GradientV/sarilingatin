// makes the logo files, the app icons and the share image from the store's own logo:
//
//     npm run brand
//
// input: images-raw/brand/sariling-atin-logo.jpg (the logo the store sent, black lettering on
// white; git-ignored like the other originals). Output:
//
//     public/brand/logo-wordmark.webp   just the lettering ("sariling atin" and the line under
//                                       it), on transparent, for the header
//     public/brand/logo.png             the whole logo on transparent, for Google and link previews
//     public/brand/logo-reverse.webp    the whole logo with the lettering in paper, for the dark footer
//     public/favicon.png                the sun, on transparent, for browser tabs
//     public/apple-touch-icon.png       the sun on white: iPhone home screens
//     public/icon-192.png / -512.png    the same, for Android and the web app manifest
//     public/og-image.jpg               1200 x 630, the picture shown when a link is shared
//     src/data/brand-manifest.json      the logo files' sizes, so the page doesn't jump
//
// the share image's address line is drawn with fonts installed on this computer (Arial),
// so run it on Windows or macOS. The results are committed, so Vercel never runs this.
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (file: string) => path.join(root, 'public', file);
const SOURCE = path.join(root, 'images-raw', 'brand', 'sariling-atin-logo.jpg');

const PAPER = [248, 244, 238] as const; // --color-paper

type Rgba = { data: Buffer; width: number; height: number };
type Box = { left: number; top: number; width: number; height: number };

// --- 1. cut the logo out of its white background
const src = await sharp(SOURCE).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = src.info.width;
const H = src.info.height;
const rgb = src.data;

/** near-white, allowing for JPEG noise */
const isWhite = (p: number) => {
    const r = rgb[p * 3];
    const g = rgb[p * 3 + 1];
    const b = rgb[p * 3 + 2];
    const lo = Math.min(r, g, b);
    return lo >= 225 && Math.max(r, g, b) - lo <= 30;
};

/** the lowest row of the yellow sun: the lettering starts below it */
let sunBottom = 0;
for (let p = 0; p < W * H; p++) {
    const r = rgb[p * 3];
    const g = rgb[p * 3 + 1];
    const b = rgb[p * 3 + 2];
    if (r > 180 && g > 130 && b < 140 && r - b > 80) sunBottom = Math.max(sunBottom, Math.floor(p / W));
}

// background = the white around the logo (touching an edge) plus the white inside the letters
// (the holes in a, g, o, below the sun). White *inside* the sun is the globe, so it stays.
const background = new Uint8Array(W * H);
{
    const seen = new Uint8Array(W * H);
    const queue = new Int32Array(W * H);
    for (let start = 0; start < W * H; start++) {
        if (seen[start] || !isWhite(start)) continue;
        let head = 0;
        let tail = 0;
        queue[tail++] = start;
        seen[start] = 1;
        let touchesEdge = false;
        let top = H;
        while (head < tail) {
            const p = queue[head++];
            const x = p % W;
            const y = (p - x) / W;
            if (x === 0 || y === 0 || x === W - 1 || y === H - 1) touchesEdge = true;
            top = Math.min(top, y);
            for (const n of [x > 0 ? p - 1 : -1, x < W - 1 ? p + 1 : -1, y > 0 ? p - W : -1, y < H - 1 ? p + W : -1]) {
                if (n >= 0 && !seen[n] && isWhite(n)) {
                    seen[n] = 1;
                    queue[tail++] = n;
                }
            }
        }
        if (touchesEdge || top > sunBottom) for (let k = 0; k < tail; k++) background[queue[k]] = 1;
    }
}

/** the cut-out, with soft edges: pixels next to the background lose their share of white */
function cutOut(recolorInk: boolean): Rgba {
    const out = Buffer.alloc(W * H * 4);
    for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
            const p = y * W + x;
            if (background[p]) continue; // transparent
            let r = rgb[p * 3];
            let g = rgb[p * 3 + 1];
            let b = rgb[p * 3 + 2];
            let a = 255;
            let edge = false;
            for (let dy = -2; dy <= 2 && !edge; dy++) {
                for (let dx = -2; dx <= 2; dx++) {
                    const nx = x + dx;
                    const ny = y + dy;
                    if (nx >= 0 && ny >= 0 && nx < W && ny < H && background[ny * W + nx]) {
                        edge = true;
                        break;
                    }
                }
            }
            if (edge) {
                // "color to alpha" against white: how far the pixel is from white is its opacity
                const alpha = Math.max(255 - r, 255 - g, 255 - b) / 255;
                if (alpha <= 0.02) continue;
                const unmix = (c: number) => Math.max(0, Math.min(255, Math.round((c - 255 * (1 - alpha)) / alpha)));
                r = unmix(r);
                g = unmix(g);
                b = unmix(b);
                a = Math.round(alpha * 255);
            }
            if (recolorInk && Math.max(r, g, b) < 140 && Math.max(r, g, b) - Math.min(r, g, b) < 40) {
                // the black lettering and rules, turned to paper for dark backgrounds
                [r, g, b] = PAPER;
            }
            out[p * 4] = r;
            out[p * 4 + 1] = g;
            out[p * 4 + 2] = b;
            out[p * 4 + 3] = a;
        }
    }
    return { data: out, width: W, height: H };
}

/** the box around everything visible between two rows */
function bounds(img: Rgba, fromRow: number, toRow: number): Box {
    let left = img.width;
    let right = -1;
    let top = img.height;
    let bottom = -1;
    for (let y = fromRow; y <= toRow; y++) {
        for (let x = 0; x < img.width; x++) {
            if (img.data[(y * img.width + x) * 4 + 3] > 24) {
                left = Math.min(left, x);
                right = Math.max(right, x);
                top = Math.min(top, y);
                bottom = Math.max(bottom, y);
            }
        }
    }
    return { left, top, width: right - left + 1, height: bottom - top + 1 };
}

const raw = (img: Rgba) => sharp(img.data, { raw: { width: img.width, height: img.height, channels: 4 } });

const normal = cutOut(false);
const reverse = cutOut(true);
const whole = bounds(normal, 0, H - 1);
const lettering = bounds(normal, sunBottom + 6, H - 1);
const sun = bounds(normal, 0, sunBottom);

await mkdir(pub('brand'), { recursive: true });

const wordmark = await raw(normal).extract(lettering).resize({ height: 150 }).webp({ quality: 92, alphaQuality: 100 }).toBuffer({ resolveWithObject: true });
await writeFile(pub('brand/logo-wordmark.webp'), wordmark.data);
const full = await raw(normal)
    .extract(whole)
    .resize({ width: 600 })
    .png({ palette: true, colors: 128, dither: 0, compressionLevel: 9 })
    .toBuffer({ resolveWithObject: true });
await writeFile(pub('brand/logo.png'), full.data);
// the footer shows it at most ~220 px wide, so this covers 2x screens
const fullReverse = await raw(reverse).extract(whole).resize({ width: 480 }).webp({ quality: 88, alphaQuality: 90 }).toBuffer({ resolveWithObject: true });
await writeFile(pub('brand/logo-reverse.webp'), fullReverse.data);
console.log('  public/brand/logo-wordmark.webp, logo.png, logo-reverse.webp');

await writeFile(
    path.join(root, 'src', 'data', 'brand-manifest.json'),
    `${JSON.stringify(
        {
            wordmark: { src: '/brand/logo-wordmark.webp', w: wordmark.info.width, h: wordmark.info.height },
            full: { src: '/brand/logo.png', w: full.info.width, h: full.info.height },
            reverse: { src: '/brand/logo-reverse.webp', w: fullReverse.info.width, h: fullReverse.info.height }
        },
        null,
        4
    )}\n`
);
console.log('  src/data/brand-manifest.json');

// --- 2. icons: the middle of the sun (the disc, fork, spoon, globe and leaf, with the rays
// above them), as a square. The whole sun is twice as wide as it is tall, so in a square
// it would come out half-size; at 16 to 32 px the middle reads much better.
const iconSide = Math.min(sun.height, sun.width);
const iconArt: Box = {
    left: Math.round(sun.left + (sun.width - iconSide) / 2),
    top: sun.top + sun.height - iconSide,
    width: iconSide,
    height: iconSide
};

async function icon(size: number, file: string, background: string | null) {
    const pad = Math.round(size * 0.1);
    const art = await raw(normal)
        .extract(iconArt)
        .resize({ width: size - pad * 2, height: size - pad * 2, fit: 'inside' })
        .png()
        .toBuffer();
    await sharp({ create: { width: size, height: size, channels: 4, background: background ?? { r: 0, g: 0, b: 0, alpha: 0 } } })
        .composite([{ input: art, gravity: 'center' }])
        .png({ compressionLevel: 9 })
        .toFile(pub(file));
    console.log(`  public/${file}`);
}
await icon(64, 'favicon.png', null);
await icon(180, 'apple-touch-icon.png', '#ffffff');
await icon(192, 'icon-192.png', '#ffffff');
await icon(512, 'icon-512.png', '#ffffff');

// --- 3. share image: the logo on paper next to the turo-turo counter
const OG_W = 1200;
const OG_H = 630;
const PANEL = 600;

const ogLogo = await raw(normal).extract(whole).resize({ width: 430 }).png().toBuffer({ resolveWithObject: true });
const logoTop = 92;
const textTop = logoTop + ogLogo.info.height + 56;

const panel = `
<svg xmlns="http://www.w3.org/2000/svg" width="${OG_W}" height="${OG_H}">
  <rect width="${OG_W}" height="${OG_H}" fill="rgb(${PAPER.join(',')})"/>
  <text x="${PANEL / 2}" y="${textTop}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="25" fill="#1c1613">89-12 Queens Blvd, Elmhurst, Queens</text>
  <text x="${PANEL / 2}" y="${textTop + 38}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#67584f">Restaurant · Party trays · Grocery · Balikbayan boxes</text>
</svg>`;

const photo = await sharp(pub('images/counter/steam-table.webp'))
    .resize(OG_W - PANEL, OG_H, { fit: 'cover', position: 'attention' })
    .toBuffer();

await sharp(Buffer.from(panel))
    .composite([
        { input: ogLogo.data, left: Math.round((PANEL - ogLogo.info.width) / 2), top: logoTop },
        { input: photo, left: PANEL, top: 0 }
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(pub('og-image.jpg'));
console.log('  public/og-image.jpg');
