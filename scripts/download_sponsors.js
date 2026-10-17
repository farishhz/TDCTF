const fs = require('fs');
const https = require('https');
const path = require('path');

const files = [
  'sponsor-altered-security-RK_LYZ_M.webp',
  'sponsor-cwl-cyberwarfare-labs-DtEGndhY.webp',
  'sponsor-knightsquad-BfXVAxjG.webp',
  'sponsor-xss-rat-DnMfe2m3.webp',
  'sponsor-metactf-skillbit-BIXc30t1.webp',
  'sponsor-blackperl-dfir-Nd77VOFw.webp',
  'sponsor-cyberinfoga-BdusX7RB.webp',
  'sponsor-thundercipher-CMlHBLp3.webp',
  'sponsor-cyberhx-CbtQvptY.webp',
  'featured-ine-Di4JRUVs.webp'
];

async function download(file) {
  const dest = path.join(__dirname, '..', 'public', 'assets', file);
  return new Promise((resolve) => {
    https.get(`https://pinakactf.com/assets/${file}`, (res) => {
      if (res.statusCode === 200) {
        const fileStream = fs.createWriteStream(dest);
        res.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close();
          console.log(`Downloaded ${file}`);
          resolve(true);
        });
      } else {
        console.log(`Failed ${file}: ${res.statusCode}`);
        resolve(false);
      }
    }).on('error', (err) => {
      console.error(`Error ${file}:`, err.message);
      resolve(false);
    });
  });
}

(async () => {
  for (const f of files) {
    await download(f);
  }
  console.log('All downloads completed');
})();
