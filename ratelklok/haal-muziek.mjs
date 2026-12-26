// Maakt muziek.js uit nummers.txt: zoekt bij elk nummer het fragment van 30 seconden op bij Apple (iTunes Search API).
// Gebruik: node haal-muziek.mjs   Al gevonden nummers worden overgeslagen. Met --opnieuw zoekt hij alles op.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const map = new URL('.', import.meta.url).pathname;
const nummers = readFileSync(map + 'nummers.txt', 'utf8').trim().split('\n').map(r => r.split('|'));
const oud = {};
if (existsSync(map + 'muziek.js') && !process.argv.includes('--opnieuw'))
  for (const [t, a, , u] of new Function(readFileSync(map + 'muziek.js', 'utf8') + ';return MUZIEK')()) if (u) oud[t + '|' + a] = u;
const plat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ø/g, 'o').replace(/&/g, 'en').replace(/[^a-z0-9]/g, '');
const FOUT = /karaoke|tribute|\blive\b|remix|cover|instrumental|acoustic|sped up|slowed|made famous|re-?recorded|taylor's version|demo|medley|mix\b|piano|alt\.radio|12''|hot shot 2020|without rap|vriendschap/i;
const wacht = ms => new Promise(r => setTimeout(r, ms));
const uit = nummers.map(([t, a, j]) => [t, a, +j, oud[t + '|' + a] || '']);
const bewaar = () => writeFileSync(map + 'muziek.js', '// Gemaakt door haal-muziek.mjs, pas nummers.txt aan. Per nummer: titel, artiest, jaar, fragment.\nconst MUZIEK = [\n' + uit.map(r => JSON.stringify(r)).join(',\n') + '\n];\n');
for (const rij of uit) {
  const [t, a, j] = rij;
  if (rij[3]) continue;
  let url = '', gevonden = '';
  for (const land of ['nl', 'us']) {
    const q = new URLSearchParams({ term: `${t.replace(/[()]/g, '')} ${a}`, entity: 'song', country: land, limit: '25' });
    let res = [];
    await wacht(4000); // Apple staat ongeveer 20 zoekopdrachten per minuut toe
    for (let p = 0; p < 3; p++) {
      try { res = JSON.parse(execFileSync('curl', ['-sf', '-m', '15', `https://itunes.apple.com/search?${q}`], { encoding: 'utf8' })).results; break; }
      catch (e) { if (p === 2) gevonden = 'geen antwoord van Apple'; await wacht(15000); }
    }
    const goed = res.filter(r => r.previewUrl && plat(r.artistName).includes(plat(a).replace(/^the/, '')) && plat(r.trackName).startsWith(plat(t)));
    const k = goed.find(r => !FOUT.test(r.trackName + ' ' + r.collectionName)) || goed.find(r => !FOUT.test(r.trackName));
    if (k) { url = k.previewUrl; gevonden = `${k.trackName} | ${k.artistName} | ${k.collectionName} | ${k.releaseDate.slice(0, 4)}`; break; }
  }
  console.log(url ? 'ok ' : 'NIET', t, '|', a, '|', j, '=>', gevonden);
  rij[3] = url;
  bewaar();
}
bewaar();
console.log(uit.filter(r => r[3]).length, 'van', uit.length, 'gevonden');
