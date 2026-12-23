// Renders the social share image and the PNG icons.
// Run from the project root: node scripts/generate-images.mjs
// Text uses macOS system fonts, so run it on a Mac to match the current output.

import sharp from "sharp";

const fromRoot = (path) => new URL(`../${path}`, import.meta.url).pathname;

const OG = { width: 1200, height: 630 };
const PORTRAIT_WIDTH = 760;
const DISPLAY = "'Arial Black', Arial, sans-serif";
const BODY = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const edgeFade = Buffer.from(`
<svg width="${PORTRAIT_WIDTH}" height="${OG.height}" xmlns="http://www.w3.org/2000/svg">
  <linearGradient id="fade">
    <stop offset="0" stop-opacity="0"/>
    <stop offset="0.14" stop-opacity="1"/>
  </linearGradient>
  <rect width="100%" height="100%" fill="url(#fade)"/>
</svg>`);

const portrait = await sharp(fromRoot("src/images/avatar1.jpg"))
  .resize(PORTRAIT_WIDTH, OG.height, { fit: "cover", position: "top" })
  .composite([{ input: edgeFade, blend: "dest-in" }])
  .png()
  .toBuffer();

const backdrop = Buffer.from(`
<svg width="${OG.width}" height="${OG.height}" xmlns="http://www.w3.org/2000/svg">
  <linearGradient id="ochre" x2="0" y2="1">
    <stop offset="0" stop-color="#dda863"/>
    <stop offset="0.5" stop-color="#ebb876"/>
    <stop offset="1" stop-color="#f4c688"/>
  </linearGradient>
  <rect width="100%" height="100%" fill="url(#ochre)"/>
</svg>`);

const text = Buffer.from(`
<svg width="${OG.width}" height="${OG.height}" xmlns="http://www.w3.org/2000/svg" fill="#16120e">
  <g font-family="${DISPLAY}" font-size="118" letter-spacing="-5">
    <text x="60" y="208">Charles</text>
    <text x="60" y="322">Ugbor</text>
  </g>
  <g font-family="${BODY}" font-size="32" font-weight="500">
    <text x="66" y="412">Fullstack Software</text>
    <text x="66" y="452">Engineer</text>
  </g>
  <rect x="66" y="500" width="286" height="60" rx="30" fill="#1a4fe0"/>
  <text x="209" y="539" text-anchor="middle" font-family="${BODY}" font-size="25" font-weight="700" fill="#fff">www.trulynedum.dev</text>
</svg>`);

const renderIcon = (size, file) =>
  sharp(fromRoot("public/favicon.svg"), { density: 300 })
    .resize(size, size)
    .png()
    .toFile(fromRoot(`public/${file}`));

await Promise.all([
  sharp(backdrop)
    .composite([
      { input: portrait, left: OG.width - PORTRAIT_WIDTH, top: 0 },
      { input: text },
    ])
    .png({ palette: true, quality: 90 })
    .toFile(fromRoot("public/og-image.png")),
  renderIcon(96, "favicon.png"),
  renderIcon(180, "apple-touch-icon.png"),
]);
console.log("Written: og-image.png, favicon.png, apple-touch-icon.png");
