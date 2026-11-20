const fs = require('fs');
const path = require('path');

const flowerDir = path.join(process.cwd(), 'frontend', 'public', 'assets', 'flowers');
fs.mkdirSync(flowerDir, { recursive: true });

const flowerCategories = [
  {
    id: 'mix-flower',
    name: 'Mix Flower',
    icon: '🌸',
    color1: '#FFF0F5',
    color2: '#E84A7F',
    desc: 'Assorted seasonal sacred flowers'
  },
  {
    id: 'daily-flower',
    name: 'Daily Flower',
    icon: '🌼',
    color1: '#FFFDE7',
    color2: '#F59E0B',
    desc: 'Fresh morning worship flowers'
  },
  {
    id: 'garland',
    name: 'Garland',
    icon: '🏵️',
    color1: '#FFF7ED',
    color2: '#EA580C',
    desc: 'Traditional knotted malas'
  },
  {
    id: 'green-leaf',
    name: 'Green Leaf',
    icon: '🍃',
    color1: '#F0FDF4',
    color2: '#16A34A',
    desc: 'Bel patra, tulsi & durva'
  },
  {
    id: 'day-today',
    name: 'Day Today',
    icon: '✨',
    color1: '#FEF3C7',
    color2: '#D97706',
    desc: 'Festive day special blooms'
  },
  {
    id: 'toran',
    name: 'Toran',
    icon: '🌿',
    color1: '#FEF2F2',
    color2: '#DC2626',
    desc: 'Auspicious door hangings'
  },
  {
    id: 'bouquet',
    name: 'Bouquet',
    icon: '💐',
    color1: '#FAF5FF',
    color2: '#9333EA',
    desc: 'Curated devotional bunch'
  },
  {
    id: 'cut-flower',
    name: 'Cut Flower',
    icon: '🌺',
    color1: '#FFF1F2',
    color2: '#E11D48',
    desc: 'Lotus, hibiscus & loose petals'
  },
  {
    id: 'car-garland',
    name: 'Car Garland',
    icon: '🚗',
    color1: '#ECFDF5',
    color2: '#059669',
    desc: 'Vehicle blessing garlands'
  },
  {
    id: 'varmala',
    name: 'Varmala',
    icon: '📿',
    color1: '#FFFBEB',
    color2: '#B45309',
    desc: 'Ceremonial rose & jasmine malas'
  },
  {
    id: 'veni',
    name: 'Veni',
    icon: '🌸',
    color1: '#FDF2F8',
    color2: '#DB2777',
    desc: 'Fragrant mogra gajra'
  },
  {
    id: 'decor',
    name: 'Decor',
    icon: '🪔',
    color1: '#FFF8E1',
    color2: '#B78332',
    desc: 'Mandir & altar floral decor'
  }
];

flowerCategories.forEach(cat => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="100%" height="100%">
  <defs>
    <radialGradient id="bgGrad" cx="50%" cy="50%" r="65%">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="70%" stop-color="${cat.color1}" />
      <stop offset="100%" stop-color="#EADDC9" />
    </radialGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="rgba(32,27,25,0.15)" />
    </filter>
  </defs>
  <rect width="400" height="400" fill="url(#bgGrad)" />
  <circle cx="200" cy="200" r="170" fill="none" stroke="#E8DFD2" stroke-width="2" stroke-dasharray="6,6" />
  <circle cx="200" cy="200" r="145" fill="#FFFFFF" stroke="${cat.color2}" stroke-width="3" filter="url(#shadow)" opacity="0.9" />
  <g transform="translate(200, 185)">
    <text font-size="82" text-anchor="middle" dominant-baseline="central">${cat.icon}</text>
  </g>
  <g transform="translate(200, 280)">
    <rect x="-110" y="-18" width="220" height="36" rx="18" fill="${cat.color2}" opacity="0.12" />
    <text fill="${cat.color2}" font-family="'Lora', Georgia, serif" font-size="19" font-weight="600" text-anchor="middle" dominant-baseline="central">${cat.name}</text>
  </g>
  <text x="360" y="45" fill="#B78332" font-family="'Lora', serif" font-size="18" opacity="0.5" text-anchor="middle">ॐ</text>
  <text x="40" y="45" fill="#B78332" font-family="'Lora', serif" font-size="18" opacity="0.5" text-anchor="middle">卐</text>
</svg>`;

  fs.writeFileSync(path.join(flowerDir, `${cat.id}.svg`), svg, 'utf8');
});

console.log('Generated 12 flower category SVGs in frontend/public/assets/flowers/');
