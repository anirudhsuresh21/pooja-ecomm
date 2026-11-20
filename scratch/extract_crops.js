const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const base = 'C:/Users/aniru/.gemini/antigravity/brain/a3121b99-6d7b-4110-83b1-668c94f42def/.user_uploaded/';
const outDir = path.join(process.cwd(), 'frontend', 'public', 'assets');

fs.mkdirSync(path.join(outDir, 'categories'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'products'), { recursive: true });

async function run() {
  // 1. Hero banner image from media_1795156497035_2505630e.jpg
  // The hero section runs from y=105 to y=442
  await sharp(base + 'media_1795156497035_2505630e.jpg')
    .extract({ left: 0, top: 105, width: 1024, height: 337 })
    .jpeg({ quality: 92 })
    .toFile(path.join(outDir, 'hero-sacred-home.jpg'));
  console.log('Extracted: hero-sacred-home.jpg');

  // 2. Circular categories from media_1795156524720_11f85b7c.jpg
  // Total width: 1024, height: 419.
  // The 6 categories are centered roughly from x=140 to x=884.
  // Circles are roughly at y=182, diameter ~112px
  // 1. Samagri: x=142 to 258
  await sharp(base + 'media_1795156524720_11f85b7c.jpg')
    .extract({ left: 144, top: 182, width: 114, height: 114 })
    .jpeg({ quality: 95 })
    .toFile(path.join(outDir, 'categories', 'samagri.jpg'));

  // 2. Pooja Kits: x=267 to 381
  await sharp(base + 'media_1795156524720_11f85b7c.jpg')
    .extract({ left: 268, top: 182, width: 114, height: 114 })
    .jpeg({ quality: 95 })
    .toFile(path.join(outDir, 'categories', 'pooja-kit.jpg'));

  // 3. Fresh Flowers: x=391 to 505
  await sharp(base + 'media_1795156524720_11f85b7c.jpg')
    .extract({ left: 391, top: 182, width: 114, height: 114 })
    .jpeg({ quality: 95 })
    .toFile(path.join(outDir, 'categories', 'garland.jpg'));

  // 4. Pandit Cloth: x=514 to 628
  await sharp(base + 'media_1795156524720_11f85b7c.jpg')
    .extract({ left: 514, top: 182, width: 114, height: 114 })
    .jpeg({ quality: 95 })
    .toFile(path.join(outDir, 'categories', 'priest-cloth.jpg'));

  // 5. Festival Kits: x=638 to 752
  await sharp(base + 'media_1795156524720_11f85b7c.jpg')
    .extract({ left: 638, top: 182, width: 114, height: 114 })
    .jpeg({ quality: 95 })
    .toFile(path.join(outDir, 'categories', 'diwali-kit.jpg'));
  console.log('Extracted: 5 category circular thumbnails');

  // 3. Essentials for your sacred space from media_1795156552745_6774d620.jpg
  // Products start at y=338, height roughly 150
  // Card 1 KumKum: left 140, top 338, width 170, height 170
  // In the image, Kumkum is at left=152, top=360, width=155, height=140
  await sharp(base + 'media_1795156552745_6774d620.jpg')
    .extract({ left: 148, top: 340, width: 165, height: 160 })
    .jpeg({ quality: 95 })
    .toFile(path.join(outDir, 'products', 'kumkum.jpg'));

  // Card 2 Marigold Garland: left 328, top 340, width 165, height 160
  await sharp(base + 'media_1795156552745_6774d620.jpg')
    .extract({ left: 328, top: 340, width: 165, height: 160 })
    .jpeg({ quality: 95 })
    .toFile(path.join(outDir, 'products', 'marigold-garland.jpg'));

  // Card 3 Ganesh Pooja Kit: left 508, top 340, width 165, height 160
  await sharp(base + 'media_1795156552745_6774d620.jpg')
    .extract({ left: 508, top: 340, width: 165, height: 160 })
    .jpeg({ quality: 95 })
    .toFile(path.join(outDir, 'products', 'ganesh-pooja-kit.jpg'));

  // Card 4 Plain White Pandit Clothing Set: left 688, top 340, width 165, height 160
  await sharp(base + 'media_1795156552745_6774d620.jpg')
    .extract({ left: 688, top: 340, width: 165, height: 160 })
    .jpeg({ quality: 95 })
    .toFile(path.join(outDir, 'products', 'plain-white-pandit-clothing-set.jpg'));
  console.log('Extracted: 4 product photos for Essentials grid');

  // 4. Fresh flowers green banner from media_1795156581537_04e07a59.jpg
  // Left side flower market photo: left 232, top 69, width 265, height 140
  await sharp(base + 'media_1795156581537_04e07a59.jpg')
    .extract({ left: 232, top: 69, width: 265, height: 140 })
    .jpeg({ quality: 95 })
    .toFile(path.join(outDir, 'fresh-flowers-market.jpg'));

  // 5. Thoughtfully curated pooja kits cards from media_1795156581537_04e07a59.jpg
  // Card 1 Aasan cloth: left 235, top 610 (scaled in original):
  // Let's check y coordinate of the pooja kits in media_1795156581537_04e07a59.jpg:
  // Height is 457. Products are at y ~295 to 445!
  await sharp(base + 'media_1795156581537_04e07a59.jpg')
    .extract({ left: 235, top: 295, width: 125, height: 130 })
    .jpeg({ quality: 95 })
    .toFile(path.join(outDir, 'products', 'aasan-cloth.jpg'));

  await sharp(base + 'media_1795156581537_04e07a59.jpg')
    .extract({ left: 372, top: 295, width: 125, height: 130 })
    .jpeg({ quality: 95 })
    .toFile(path.join(outDir, 'products', 'ganesh-flower-collection.jpg'));

  await sharp(base + 'media_1795156581537_04e07a59.jpg')
    .extract({ left: 508, top: 295, width: 125, height: 130 })
    .jpeg({ quality: 95 })
    .toFile(path.join(outDir, 'products', 'ganesh-kit-curated.jpg'));

  await sharp(base + 'media_1795156581537_04e07a59.jpg')
    .extract({ left: 645, top: 295, width: 125, height: 130 })
    .jpeg({ quality: 95 })
    .toFile(path.join(outDir, 'products', 'satyanarayan-pooja-kit.jpg'));
  console.log('Extracted: 4 product photos for Curated Kits grid');

  // 6. Panoramic Diya Banner from media_1795156565362_0be03a62.jpg
  // Panoramic banner is at y=80 to y=223 across width=1024
  await sharp(base + 'media_1795156565362_0be03a62.jpg')
    .extract({ left: 0, top: 80, width: 1024, height: 144 })
    .jpeg({ quality: 95 })
    .toFile(path.join(outDir, 'panoramic-diya-banner.jpg'));
  console.log('Extracted: panoramic-diya-banner.jpg');
}

run().catch(console.error);
