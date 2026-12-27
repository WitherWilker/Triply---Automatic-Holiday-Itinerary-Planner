// Jalankan di folder utama project (sejajar app.json):  node set-ikon.js
const fs = require('fs');

if (!fs.existsSync('app.json')) {
  console.error('app.json tidak ditemukan. Jalankan skrip ini di folder utama project.');
  process.exit(1);
}
const config = JSON.parse(fs.readFileSync('app.json', 'utf8'));
fs.copyFileSync('app.json', 'app.json.bak'); // cadangan

const expo = config.expo || (config.expo = {});
expo.name = 'Triply';
expo.icon = './assets/images/icon.png';
expo.android = expo.android || {};
expo.android.adaptiveIcon = {
  foregroundImage: './assets/images/adaptive-icon.png',
  backgroundColor: '#0F4C5C',
};

fs.writeFileSync('app.json', JSON.stringify(config, null, 2) + '\n');
console.log('Nama dan ikon Triply sudah dipasang. Cadangan: app.json.bak');
