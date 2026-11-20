const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../frontend/public/images/products');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.svg'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let svg = fs.readFileSync(filePath, 'utf8');

  // Remove top spiritual header badge if present
  svg = svg.replace(/<!-- Top Spiritual Header Badge -->[\s\S]*?<\/g>/g, '');
  // Remove ornate border comments or leftovers
  svg = svg.replace(/<!-- Ornate Border Frame -->[\s\S]*?<!--/g, '<!--');

  fs.writeFileSync(filePath, svg, 'utf8');
});

console.log('Cleaned top badges from all product SVGs!');
