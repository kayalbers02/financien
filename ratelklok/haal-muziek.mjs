// Maakt muziek.js uit nummers.txt: zoekt bij elk nieuw liedje het fragment van 30 seconden op bij Apple.
// Gebruik: node haal-muziek.mjs   Liedjes die al een fragment hebben, blijven zoals ze zijn.
// Lukt een liedje niet? Dan staat het onderaan in de uitvoer en doet het niet mee in het spel.
import { readFileSync, writeFileSync } from 'node:fs';
const pad = n => new URL(n, import.meta.url);
const regels = readFileSync(pad('nummers.txt'), 'utf8').split('\n').map(r => r.trim()).filter(r => r && !r.startsWith('//'));

// Wat we al hebben: titel|artiest -> fragment en de vlag voor grove taal
const oud = new Map();
for (const r of new Function(readFileSync(pad('muziek.js'), 'utf8') + ';return MUZIEK')().split('\n')) {
  const [t, a, , f, e] = r.split('|');
  if (f) oud.set(t + '|' + a, f + (e ? '|e' : ''));
}

const plat = s => s.toLowerCase().replace(/\$/g, 's').replace(/ø/g, 'o').replace(/æ/g, 'ae').replace(/&/g, 'and').normalize('NFKD').replace(/[^a-z0-9]/g, '');
const kaal = t => plat(t.replace(/\s*[([].*?[)\]]/g, '').replace(/\s+-\s.*$/, '')) || t.toLowerCase();
const NIET = /\blive\b|remix|karaoke|instrumental|acoustic|akoestisch|sped up|slowed|a cappella|medley|mashup|tribute|made famous|style of|cover|lo-?fi|re-?record|orchestra|piano|lullab|workout|demo|unplugged|session|nightcore|taylor's version|\bmix\b|\bedit\b|extended|hardstyle/i;
const wacht = ms => new Promise(r => setTimeout(r, ms));
const haal = async u => {
  for (let i = 0; i < 3; i++) {
    const r = await fetch(u).catch(() => null);
    if (r?.ok) return r.json();
    await wacht(2000 * (i + 1));
  }
  return {};
};
const apple = async vraag => (await haal('https://itunes.apple.com/' + vraag + '&country=nl')).results || [];
const past = (x, t, a) => x.previewUrl && kaal(x.trackName) === kaal(t) && (plat(x.artistName).includes(plat(a)) || plat(a).includes(plat(x.artistName))) &&
  (NIET.test(t) || !NIET.test(x.trackName)) && !NIET.test(x.collectionName || '');

// Eerst zoeken bij Apple zelf, anders via de albumcode die Deezer kent
async function zoek(t, a) {
  const vraag = encodeURIComponent(a + ' ' + t);
  let l = (await apple(`search?entity=song&limit=50&term=${vraag}`)).filter(x => past(x, t, a));
  if (l.length) return l;
  const albums = new Set(((await haal('https://api.deezer.com/search?limit=15&q=' + vraag)).data || []).filter(x => kaal(x.title) === kaal(t)).map(x => x.album.id));
  for (const id of [...albums].slice(0, 4)) {
    const { upc } = await haal('https://api.deezer.com/album/' + id);
    if (upc) l.push(...(await apple(`lookup?entity=song&limit=200&upc=${upc}`)).filter(x => past(x, t, a)));
  }
  return l;
}
// Kort opschrijven: 2 tekens voor de server, 22 voor de map, de rest voor het bestand. adres() in gegevens.js doet het omgekeerde.
const code = u => {
  const m = u.match(/^https:\/\/audio-ssl\.itunes\.apple\.com\/itunes-assets\/AudioPreview(\d+)\/v4\/(..)\/(..)\/(..)\/([0-9a-f-]{36})\/mzaf_([1-9]\d*)\.plus\.aac\.p\.m4a$/);
  if (!m || !m[5].startsWith(m[2] + m[3] + m[4])) return '';
  return (+m[1]).toString(36).padStart(2, '0') + Buffer.from(m[5].replaceAll('-', ''), 'hex').toString('base64url') + BigInt(m[6]).toString(36);
};

const uit = [], mis = [];
let nieuw = 0;
for (const r of regels) {
  if (r[0] === '#') { uit.push('#' + r.slice(1).trim()); continue; }
  const [t, a, j] = r.split('|').map(x => x.trim());
  if (!t || !a || !+j) { mis.push(r + '  (schrijf: titel|artiest|jaar)'); continue; }
  let f = oud.get(t + '|' + a);
  if (!f) {
    // De uitgave het dichtst bij het opgegeven jaar is meestal het origineel
    const l = (await zoek(t, a)).map(x => ({ x, f: code(x.previewUrl) })).filter(k => k.f)
      .sort((p, q) => Math.abs(parseInt(p.x.releaseDate) - j) - Math.abs(parseInt(q.x.releaseDate) - j));
    if (!l.length) { mis.push(r); continue; }
    f = l[0].f + (l[0].x.trackExplicitness === 'explicit' ? '|e' : '');
    nieuw++; console.log(`${t}, ${a}: ${l[0].x.collectionName} (${parseInt(l[0].x.releaseDate)})`);
    await wacht(3000); // rustig aan, anders blokkeert Apple de aanvragen
  }
  uit.push(`${t}|${a}|${+j}|${f}`);
}
writeFileSync(pad('muziek.js'), '// Gemaakt door haal-muziek.mjs, pas nummers.txt aan. Per regel: titel|artiest|jaar|fragment|e (= expliciete tekst).\nconst MUZIEK = String.raw`\n' +
  uit.join('\n').replaceAll('`', "'").replaceAll('${', '$ {') + '\n`;\n');
console.log(`${uit.filter(r => r[0] !== '#').length} liedjes, waarvan ${nieuw} nieuw.` + (mis.length ? `\nZonder fragment, dus niet in het spel:\n${mis.join('\n')}` : ''));
