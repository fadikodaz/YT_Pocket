#!/usr/bin/env node
// Builds responsive WebP versions of the example pictures in public/examples:
//   public/examples/bunny-wide.jpg  ->  bunny-wide-320.webp, -480, -640, -960
//   npm run images
//
// The pages reference them through <picture><source type="image/webp" srcset>;
// the widths a page can ask for come from the card layout in public/app.css
// (wide card, 150px tall card, 112px cover). Widths smaller than ~30% of the
// original are skipped: nothing on the page draws them that small.
//
// Run this again after replacing a source JPG.
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const DIR = path.join(__dirname, '..', 'public', 'examples');
const WIDTHS = [160, 320, 480, 640, 960];

async function main() {
  const files = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.jpg'))
    .sort();
  if (!files.length) throw new Error(`no JPGs in ${DIR}`);
  let totalBefore = 0;
  let totalAfter = 0;
  for (const file of files) {
    const src = path.join(DIR, file);
    const meta = await sharp(src).metadata();
    const before = fs.statSync(src).size;
    totalBefore += before;
    const stem = file.replace(/\.jpg$/, '');
    const widths = [...new Set(WIDTHS.filter((w) => w >= meta.width * 0.3 && w < meta.width).concat(meta.width))];
    let line = `${file}  ${meta.width}x${meta.height}  ${(before / 1024).toFixed(1)} KiB ->`;
    for (const w of widths) {
      const out = path.join(DIR, `${stem}-${w}.webp`);
      fs.rmSync(out, { force: true });
      await sharp(src).resize({ width: w, withoutEnlargement: true }).webp({ quality: 75, effort: 6 }).toFile(out);
      const size = fs.statSync(out).size;
      totalAfter += size;
      line += ` ${w}w:${(size / 1024).toFixed(1)} KiB`;
    }
    console.log(line);
  }
  console.log(`total: ${(totalBefore / 1024).toFixed(1)} KiB of JPG -> ${(totalAfter / 1024).toFixed(1)} KiB of WebP`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
