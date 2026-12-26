// Maakt lijsten van de woorden, personen en liedjes. Gedeeld door het spel (spel.js) en het overzicht (lijst.html).
const WIE = 'Wie ben ik?', LIED = 'Muziek', EIGEN = 'Eigen kaarten';
const regels = t => t.trim().split('\n');
const WOORDEN = [['makkelijk', KAARTEN], ['moeilijk', MOEILIJK]].flatMap(([m, O]) => Object.entries(O).flatMap(([c, t]) =>
  regels(t).map(r => { const [t, d, v, y] = r.split('|'); return {c, t, d, v, y: +y, m}; })));
const MENSEN = Object.entries(PERSONEN).flatMap(([m, t]) =>
  regels(t).map(r => { const [t, w, g, o] = r.split('|'); return {c: WIE, t, w, g: +g, o: o ? +o : null, m}; }));

// Per liedje: t = titel, d = artiest, y = jaar, s = genre, f = fragment (kort opgeschreven), e = grove taal
const LIEDJES = [];
{ let s = '';
  for (const r of regels(MUZIEK)) {
    if (r[0] === '#') { s = r.slice(1); continue; }
    const [t, d, y, f, e] = r.split('|');
    LIEDJES.push({c: LIED, t, d, y: +y, s, f, ...(e && {e: 1})});
  } }
const GENRES = [...new Set(LIEDJES.map(k => k.s))];
const TIJDEN = [['Voor 1970', -9999, 1969], ['Jaren 70', 1970, 1979], ['Jaren 80', 1980, 1989], ['Jaren 90', 1990, 1999],
  ['Jaren 00', 2000, 2009], ['Jaren 10', 2010, 2019], ['2020 tot 2025', 2020, 2025], ['Uit 2026', 2026, 9999]];
const tijdvak = y => TIJDEN.find(([, van, tot]) => y >= van && y <= tot)[0];

// Van de korte code terug naar het adres bij Apple: 2 tekens voor de server, 22 voor de map, de rest voor het bestand
const adres = f => {
  const map = [...atob(f.slice(2, 24).replace(/-/g, '+').replace(/_/g, '/') + '==')].map(x => x.charCodeAt().toString(16).padStart(2, '0')).join('');
  let nr = 0n;
  for (const x of f.slice(24)) nr = nr * 36n + BigInt(parseInt(x, 36));
  return `https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview${parseInt(f.slice(0, 2), 36)}/v4/${map.slice(0, 2)}/${map.slice(2, 4)}/${map.slice(4, 6)}/${
    map.replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/, '$1-$2-$3-$4-$5')}/mzaf_${nr}.plus.aac.p.m4a`;
};
const jaartal = y => y < 0 ? -y + ' v.Chr.' : String(y);
const veilig = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt() + ';');
const telt = n => n.toLocaleString('nl-NL');
const icoon = (n, k = '') => `<svg class="ic ${k}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
