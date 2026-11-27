const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '../frontend/src/lib/flowersData.ts');
let content = fs.readFileSync(filePath, 'utf8');

// Replace any lingering marigold-garland.jpg with fresh-flowers-market.jpg
content = content.replaceAll('/assets/products/marigold-garland.jpg', '/assets/fresh-flowers-market.jpg');

// For loose-flower and loose-flower-petals products, ensure their images point to clean images
// Let's replace any daily-flower.svg, cut-flower.svg, mix-flower.svg within loose-flower products with loose-flower.svg
content = content.replace(
  /(\"id\": \"flw-loose-[^\"]+\"[\s\S]*?\"images\": \[\s*\{[^\}]+\},\s*\{[^\}]+\}\s*\])/g,
  (match) => {
    return match.replace(
      /\"url\": \"\/assets\/flowers\/(?:daily-flower|cut-flower|mix-flower)\.svg\"/g,
      '"url": "/assets/flowers/loose-flower.svg"'
    );
  }
);

// For loose-flower-petals products, ensure secondary image is loose-flower-petals.svg
content = content.replace(
  /(\"id\": \"flw-petal-[^\"]+\"[\s\S]*?\"images\": \[\s*\{[^\}]+\},\s*\{[^\}]+\}\s*\])/g,
  (match) => {
    return match.replace(
      /\"url\": \"\/assets\/flowers\/(?:daily-flower|cut-flower|mix-flower)\.svg\"/g,
      '"url": "/assets/flowers/loose-flower-petals.svg"'
    );
  }
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Fixed flower image mappings cleanly!');
