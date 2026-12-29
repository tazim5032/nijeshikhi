// insert image line right after the box title line that contains `key`
const fs = require('fs');
const [file, ...pairs] = process.argv.slice(2);
let L = fs.readFileSync(file, 'utf8').split('\n');
for (let k = 0; k < pairs.length; k += 2) {
  const key = pairs[k], img = pairs[k + 1];
  const i = L.findIndex(l => l.includes(key));
  if (i < 0) { console.log('MISS', key); continue; }
  if (L[i + 1] && L[i + 1].includes(img)) continue;
  L.splice(i + 1, 0, `![চিত্র](images/${img.includes("math/") ? img : "phy/" + img}.svg)`, '');
}
fs.writeFileSync(file, L.join('\n'));
