const fs = require('fs');
const path = require('path');

const mapDirs = [
  'maps-data/skor',
  'maps-data/map industri',
  'maps-data/kepadatan',
  'maps-data/luas wilayah',
  'maps-data/penduduk'
];

mapDirs.forEach(dir => {
  const filePath = path.join(dir, 'index.html');
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    // Add scrollWheelZoom: false to L.map options
    content = content.replace(
      /L\.map\('map',\s*\{([^}]*)\}/g,
      (match, p1) => {
        if (!p1.includes('scrollWheelZoom')) {
          return `L.map('map', {${p1}, scrollWheelZoom: false}`;
        }
        return match;
      }
    );
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Updated map:', filePath);
  }
});
