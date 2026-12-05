import sharp from 'sharp';
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';

const DIR = 'public/portfolio/gistda_01';
// Hamming distance threshold (0-64). Lower = stricter (only near-identical).
// 5  = nearly identical (small crop / minor shift)
// 10 = very similar (same scene different angle)
// 15 = similar composition
const THRESHOLD = Number(process.argv.find((a) => a.startsWith('--t='))?.slice(4) ?? 10);

async function aHash(path) {
  // Average hash: 8x8 grayscale, each pixel >= mean => 1
  const { data } = await sharp(path)
    .resize(8, 8, { fit: 'fill' })
    .grayscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const mean = data.reduce((s, v) => s + v, 0) / data.length;
  let hash = 0n;
  for (let i = 0; i < 64; i++) {
    if (data[i] >= mean) hash |= 1n << BigInt(i);
  }
  return hash;
}

function hamming(a, b) {
  let x = a ^ b;
  let count = 0;
  while (x) {
    x &= x - 1n;
    count++;
  }
  return count;
}

async function main() {
  const files = (await readdir(DIR))
    .filter((f) => /\.webp$/i.test(f))
    .sort();

  console.log(`Hashing ${files.length} images...`);
  const items = [];
  for (const f of files) {
    const h = await aHash(join(DIR, f));
    items.push({ file: f, hash: h });
  }

  // Greedy clustering: assign each image to the first existing cluster
  // whose representative is within THRESHOLD; else start new cluster.
  const clusters = [];
  for (const item of items) {
    let placed = false;
    for (const c of clusters) {
      if (hamming(c[0].hash, item.hash) <= THRESHOLD) {
        c.push(item);
        placed = true;
        break;
      }
    }
    if (!placed) clusters.push([item]);
  }

  console.log(`\nFound ${clusters.length} groups (threshold = ${THRESHOLD})\n`);
  const keep = [];
  const remove = [];
  clusters.forEach((c, i) => {
    const head = c[0].file;
    keep.push(head);
    if (c.length > 1) {
      console.log(`Group ${i + 1} [keep ${head}]:`);
      for (let j = 1; j < c.length; j++) {
        console.log(`   similar -> ${c[j].file}`);
        remove.push(c[j].file);
      }
    }
  });

  console.log(`\nSummary`);
  console.log(`  Keep:   ${keep.length}`);
  console.log(`  Remove: ${remove.length}`);
  console.log(`\nKeep list:`);
  console.log(keep.join(', '));
  console.log(`\nRemove list (run with --apply to delete):`);
  console.log(remove.join(', '));

  if (process.argv.includes('--apply')) {
    const { unlink } = await import('node:fs/promises');
    for (const f of remove) {
      await unlink(join(DIR, f));
      console.log(`Deleted ${f}`);
    }
    console.log(`\nDone. ${remove.length} files removed.`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
