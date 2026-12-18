// Builds the web images in public/images from the originals in assets-src/images.
// Run with `npm run images` after adding or replacing an original.
import {mkdir, readdir, copyFile} from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'assets-src/images';
const OUT = 'public/images';

async function ensure(dir) {
  await mkdir(dir, {recursive: true});
}

async function webp(input, output, width, quality = 78) {
  await sharp(input)
    .resize({width, withoutEnlargement: true})
    .webp({quality})
    .toFile(output);
}

// Project illustrations: two widths for srcset.
await ensure(`${OUT}/projects`);
for (const file of await readdir(`${SRC}/projects`)) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;
  const name = path.parse(file).name;
  for (const width of [320, 480, 640, 960]) {
    await webp(`${SRC}/projects/${file}`, `${OUT}/projects/${name}-${width}.webp`, width);
  }
}

// Portrait: two widths, plus a JPEG for structured data and link previews.
await ensure(`${OUT}/profile`);
const portrait = `${SRC}/profile/ekansh_profile.jpg`;
for (const width of [480, 960]) {
  await webp(portrait, `${OUT}/profile/ekansh-${width}.webp`, width, 80);
}
await sharp(portrait)
  .resize({width: 800})
  .jpeg({quality: 82, mozjpeg: true})
  .toFile(`${OUT}/profile/ekansh_profile.jpg`);

// Affiliation logos: small, alpha preserved. SVGs are copied as they are.
await ensure(`${OUT}/affiliations`);
for (const file of await readdir(`${SRC}/affiliations`)) {
  const name = path.parse(file).name;
  if (/\.svg$/i.test(file)) {
    await copyFile(`${SRC}/affiliations/${file}`, `${OUT}/affiliations/${file}`);
  } else if (/\.(png|jpe?g|webp)$/i.test(file)) {
    await sharp(`${SRC}/affiliations/${file}`)
      .resize({width: 160, height: 160, fit: 'inside', withoutEnlargement: true})
      .webp({quality: 85})
      .toFile(`${OUT}/affiliations/${name}.webp`);
  }
}

// Link-preview card (1200x630): the portrait beside the name and identity.
const W = 1200;
const H = 630;
const photo = await sharp(portrait)
  .resize({width: 420, height: 520, fit: 'cover', position: 'attention'})
  .composite([
    {
      input: Buffer.from(
        '<svg width="420" height="520"><rect width="420" height="520" rx="28" ry="28"/></svg>',
      ),
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer();

const text = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${W}" height="${H}" fill="#ffffff"/>
  <rect x="0" y="0" width="14" height="${H}" fill="#1f4b99"/>
  <text x="80" y="200" font-family="Georgia, 'Times New Roman', serif" font-size="68" fill="#1b1b1f">Ekansh Chauhan</text>
  <text x="80" y="262" font-family="Helvetica, Arial, sans-serif" font-size="30" fill="#1f4b99" font-weight="600">AI Engineer &amp; Cancer Researcher</text>
  <text x="80" y="350" font-family="Helvetica, Arial, sans-serif" font-size="25" fill="#4a4a52">LLM agents · Foundation models · Computer vision</text>
  <text x="80" y="390" font-family="Helvetica, Arial, sans-serif" font-size="25" fill="#4a4a52">Spatial transcriptomics · Computational pathology</text>
  <text x="80" y="530" font-family="Helvetica, Arial, sans-serif" font-size="22" fill="#6b6b73">CRUK Scotland Institute · University of Glasgow</text>
</svg>`;

await ensure(`${OUT}/social`);
await sharp(Buffer.from(text))
  .composite([{input: photo, left: W - 420 - 70, top: 55}])
  .jpeg({quality: 86, mozjpeg: true})
  .toFile(`${OUT}/social/og-cover.jpg`);

console.log('Images written to', OUT);

// Site icons from the portrait: a round favicon, an opaque square for iOS
// (which paints transparency black) and the two sizes a web manifest wants.
const iconSource = await sharp(portrait)
  .resize({width: 1024, height: 1024, fit: 'cover', position: 'attention'})
  .toBuffer();
const circle = size =>
  Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}"/></svg>`);
for (const size of [32, 192, 512]) {
  await sharp(iconSource)
    .resize(size, size)
    .composite([{input: circle(size), blend: 'dest-in'}])
    .png({compressionLevel: 9, palette: true, quality: 90, effort: 10})
    .toFile(size === 32 ? 'public/favicon-32.png' : `public/icon-${size}.png`);
}
await sharp(iconSource)
  .resize(180, 180)
  .flatten({background: '#f4f2ec'})
  .png({compressionLevel: 9, palette: true, quality: 90, effort: 10})
  .toFile('public/apple-touch-icon.png');
