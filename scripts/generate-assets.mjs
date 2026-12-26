import sharp from 'sharp';
await sharp('public/images/og-mavetio.svg').png().toFile('public/images/og-mavetio.png');
console.log('Imagen social propia generada: 1200 × 630.');
