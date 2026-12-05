// Makes same-size logo tiles for the Clients section:
//   public/clients/*  ->  public/clients/tile/<name>.webp
// Every tile is 480x240 and transparent, made for a WHITE background.
// Logos are trimmed, then scaled so they all look about equally big.
// Run: node scripts/build-client-logos.mjs
import fs from 'node:fs';
import sharp from 'sharp';

const SRC = 'public/clients/';
const OUT = 'public/clients/tile/';
const W = 480;
const H = 240;
const MAX_W = W * 0.84;
const MAX_H = H * 0.8;
// Target area of the logo box, in pixels.
const AREA = W * H * 0.27;

/** Runs fn(r, g, b, yRatio) on every pixel. Return the new [r, g, b]. */
const recolor = (fn) => (px, w, h) => {
  for (let i = 0; i < px.length; i += 4) {
    const y = Math.floor(i / 4 / w) / h;
    const [r, g, b] = fn(px[i], px[i + 1], px[i + 2], y);
    px[i] = r;
    px[i + 1] = g;
    px[i + 2] = b;
  }
};
const BLACK = recolor(() => [17, 17, 17]);
// White parts are the empty space here; only the name under the mark is dark.
const MALL = recolor((r, g, b, y) => (y > 0.855 && g > 90 ? [17, 17, 17] : [r, g, b]));
// The gold is too pale to read on white.
const DEEPER_GOLD = recolor((r, g, b) => [r * 0.72, g * 0.66, b * 0.5]);

// The JPEG-like grey behind the mark shows on white.
const CLEAN_WHITE = recolor((r, g, b) => (Math.min(r, g, b) > 238 ? [255, 255, 255] : [r, g, b]));

const logos = [
  { file: 'Huawei.png' },
  { file: 'On.png' },
  { file: 'tdpk.png', out: 'TrueDigitalPark' },
  { file: 'Gistda.svg' },
  { file: 'Makro.png' },
  { file: 'CPF.png' },
  { file: 'Maybelline.png', fix: BLACK },
  { file: 'EGAT.png' },
  { file: 'TCC.png', fix: DEEPER_GOLD },
  { file: 'MU.png', fix: DEEPER_GOLD, goldOnly: true },
  { file: 'TheMall.png', fix: MALL },
  { file: 'NT.png' },
  { file: 'PTTEP.png', fix: BLACK },
  { file: 'Fanta.png' },
  { file: 'Unicharm.png' },
  { file: 'LDD.webp', fix: CLEAN_WHITE },
  { file: 'ttb.webp' },
];

fs.mkdirSync(OUT, { recursive: true });

for (const { file, out, fix, goldOnly } of logos) {
  const { data, info } = await sharp(SRC + file, { density: 300 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  if (fix) {
    const before = goldOnly ? Buffer.from(data) : null;
    fix(data, info.width, info.height);
    // Keep the blue and white seal as it is.
    if (before) {
      for (let i = 0; i < data.length; i += 4) {
        const [r, g, b] = [before[i], before[i + 1], before[i + 2]];
        if (!(r > b + 25 && r >= g)) before.copy(data, i, i, i + 3);
      }
    }
  }
  const trimmed = await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toBuffer()
    .then((b) => sharp(b).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 10 }).png().toBuffer());
  const { width, height } = await sharp(trimmed).metadata();
  const scale = Math.min(Math.sqrt(AREA / (width * height)), MAX_W / width, MAX_H / height);
  const w = Math.round(width * scale);
  const h = Math.round(height * scale);
  const logo = await sharp(trimmed).resize(w, h).png().toBuffer();
  const name = out ?? file.replace(/\.\w+$/, '');
  await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: logo, left: Math.round((W - w) / 2), top: Math.round((H - h) / 2) }])
    .webp({ quality: 92 })
    .toFile(`${OUT}${name}.webp`);
  console.log(name, `${width}x${height} -> ${w}x${h}`);
}
