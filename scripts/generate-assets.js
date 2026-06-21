const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function main() {
  const publicDir = path.join(__dirname, '../public');
  const appDir = path.join(__dirname, '../app');
  
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
  
  // favicon.ico (32x32 PNG with solid dark background and yellow bolt)
  const faviconSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="32" height="32">
      <rect width="100" height="100" fill="#0F0F11"/>
      <path d="M 56 8 L 22.5 53 L 35 53 L 27.5 92 L 61.5 47 L 49 47 Z" fill="#E5FF00" transform="translate(8, 0)"/>
    </svg>
  `;
  const faviconBuffer = await sharp(Buffer.from(faviconSvg)).png().toBuffer();
  await fs.promises.writeFile(path.join(publicDir, 'favicon.ico'), faviconBuffer);
  await fs.promises.writeFile(path.join(appDir, 'favicon.ico'), faviconBuffer);
  console.log('Generated favicon.ico in public and app directories');

  // apple-touch-icon.png (180x180 with solid dark background, yellow bolt and padding)
  const appleTouchSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="180" height="180">
      <rect width="100" height="100" fill="#0F0F11"/>
      <path d="M 56 8 L 22.5 53 L 35 53 L 27.5 92 L 61.5 47 L 49 47 Z" fill="#E5FF00" transform="translate(24.8, 20) scale(0.6)"/>
    </svg>
  `;
  await sharp(Buffer.from(appleTouchSvg))
    .png()
    .toFile(path.join(publicDir, 'apple-touch-icon.png'));
  console.log('Generated apple-touch-icon.png');

  // icon-192.png (192x192 PWA Icon)
  const icon192Svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="192" height="192">
      <rect width="100" height="100" fill="#0F0F11"/>
      <g transform="translate(24.8, 20) scale(0.6)">
        <path d="M 56 8 L 22.5 53 L 35 53 L 27.5 92 L 61.5 47 L 49 47 Z" fill="#E5FF00"/>
        <line x1="23" y1="47" x2="50" y2="47" stroke="#0F0F11" stroke-width="3.8" stroke-linecap="round"/>
        <line x1="22" y1="59" x2="49" y2="59" stroke="#0F0F11" stroke-width="3.8" stroke-linecap="round"/>
      </g>
    </svg>
  `;
  await sharp(Buffer.from(icon192Svg))
    .png()
    .toFile(path.join(publicDir, 'icon-192.png'));
  console.log('Generated icon-192.png');

  // icon-512.png (512x512 PWA Icon)
  const icon512Svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">
      <rect width="100" height="100" fill="#0F0F11"/>
      <g transform="translate(24.8, 20) scale(0.6)">
        <path d="M 56 8 L 22.5 53 L 35 53 L 27.5 92 L 61.5 47 L 49 47 Z" fill="#E5FF00"/>
        <line x1="23" y1="47" x2="50" y2="47" stroke="#0F0F11" stroke-width="3.8" stroke-linecap="round"/>
        <line x1="22" y1="59" x2="49" y2="59" stroke="#0F0F11" stroke-width="3.8" stroke-linecap="round"/>
      </g>
    </svg>
  `;
  await sharp(Buffer.from(icon512Svg))
    .png()
    .toFile(path.join(publicDir, 'icon-512.png'));
  console.log('Generated icon-512.png');

  // og-image.png (1200x630 with solid dark background, scaled logo, radial glow and text layout)
  const ogSvg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
      <rect width="1200" height="630" fill="#0F0F11"/>
      
      <circle cx="280" cy="315" r="450" fill="url(#glow)"/>
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#E5FF00" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#0F0F11" stop-opacity="0"/>
        </radialGradient>
      </defs>

      <g transform="translate(130, 140) scale(3.8)">
        <path d="M 56 8 L 22.5 53 L 35 53 L 27.5 92 L 61.5 47 L 49 47 Z" fill="#E5FF00"/>
        <line x1="23" y1="47" x2="50" y2="47" stroke="#0F0F11" stroke-width="3.8" stroke-linecap="round"/>
        <line x1="22" y1="59" x2="49" y2="59" stroke="#0F0F11" stroke-width="3.8" stroke-linecap="round"/>
      </g>

      <text x="480" y="270" font-family="system-ui, -apple-system, sans-serif" font-size="88" font-weight="800" fill="#FFFFFF" letter-spacing="-0.03em">VoltNaira</text>
      <text x="480" y="340" font-family="system-ui, -apple-system, sans-serif" font-size="36" font-weight="600" fill="#E5FF00" letter-spacing="-0.01em">Track every watt, save every naira</text>
      <text x="480" y="410" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="400" fill="#A0A0A8">The intelligent solar companion for Nigerian households.</text>
      <text x="480" y="445" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="400" fill="#A0A0A8">Monitor savings, load-shedding, and find installers.</text>
    </svg>
  `;
  await sharp(Buffer.from(ogSvg))
    .png()
    .toFile(path.join(publicDir, 'og-image.png'));
  console.log('Generated og-image.png');
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
