import { Jimp } from 'jimp';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC = resolve(__dirname, '../public/images');

const IMAGES = [
  { input: `${PUBLIC}/acai-1.jpg`, output: `${PUBLIC}/acai-1.png` },
  { input: `${PUBLIC}/acai-2.jpg`, output: `${PUBLIC}/acai-2.png` },
  { input: `${PUBLIC}/acai-3.png`, output: `${PUBLIC}/acai-3.png` },
];

// Pixels closer to white than this threshold get made transparent.
// Range 0–255. Higher = more aggressive removal.
const THRESHOLD = 235;
// Feather zone: pixels in range [THRESHOLD-FEATHER, THRESHOLD] get partial alpha.
const FEATHER = 30;

async function removeBg(inputPath, outputPath) {
  console.log(`Processing ${inputPath}…`);
  const img = await Jimp.read(inputPath);
  const { width, height, data } = img.bitmap;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      // "Whiteness": how close the pixel is to white
      const whiteness = Math.min(r, g, b);

      if (whiteness >= THRESHOLD) {
        data[idx + 3] = 0; // fully transparent
      } else if (whiteness >= THRESHOLD - FEATHER) {
        // feathered edge: partial transparency
        const ratio = (whiteness - (THRESHOLD - FEATHER)) / FEATHER;
        data[idx + 3] = Math.round(255 * (1 - ratio));
      }
    }
  }

  await img.write(outputPath);
  console.log(`  → saved ${outputPath}`);
}

for (const { input, output } of IMAGES) {
  await removeBg(input, output);
}
console.log('Done.');
