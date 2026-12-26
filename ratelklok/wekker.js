// Gedeeld door het spel, de kaartenlijst en de luisterpagina: kleuren, de getekende wekker en de weg naar een fragment.

/* Kleuren van de achtergrond: diep, vol en twee keer gloed. Eerst het beginscherm, dan de zes teams */
const THUIS = ['#8a1c0a', '#c03217', '#ff9448', '#ff3f74'];
const TINT = [['#06483a', '#0a7355', '#5ff0c0', '#2fd3e0'], ['#6a3200', '#9c5200', '#ffcf3f', '#ff8a1e'], ['#37198a', '#5f37c8', '#c9a9ff', '#ff7ad9'],
  ['#0a3384', '#0b5fc0', '#6fd8ff', '#6a6cff'], ['#840f4d', '#bd2470', '#ff9ccb', '#ff6a5e'], ['#2c4a08', '#4a7009', '#d6f050', '#2fc79a']];
const kleur = t => { ['--a', '--b', '--c', '--d'].forEach((v, i) => document.documentElement.style.setProperty(v, t[i])); document.querySelector('meta[name=theme-color]').content = t[0]; };

// Van de korte code terug naar het adres bij Apple: 2 tekens voor de server, 22 voor de map, de rest voor het bestand
const adres = f => {
  const map = [...atob(f.slice(2, 24).replace(/-/g, '+').replace(/_/g, '/') + '==')].map(x => x.charCodeAt().toString(16).padStart(2, '0')).join('');
  let nr = 0n;
  for (const x of f.slice(24)) nr = nr * 36n + BigInt(parseInt(x, 36));
  return `https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview${parseInt(f.slice(0, 2), 36)}/v4/${map.slice(0, 2)}/${map.slice(2, 4)}/${map.slice(4, 6)}/${
    map.replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/, '$1-$2-$3-$4-$5')}/mzaf_${nr}.plus.aac.p.m4a`;
};
// Wie de QR-code scant, komt op luister.html. Het bestand van Apple zelf zou Android downloaden in plaats van afspelen.
// Vanuit claude.ai gaat de link naar de losse app, want de pagina daar is privé. Pas dit adres aan als het spel verhuist.
const LUISTER = window.claude ? 'https://kayalbers02.github.io/financien/ratelklok/luister.html' : new URL('luister.html', location.href).href;
const luisterlink = (f, team) => `${LUISTER}#${f}${team === undefined ? '' : '.' + team}`;
// Een neutrale titel, anders verklapt het toegangsscherm van de telefoon iets
const naamloos = () => { if (window.MediaMetadata && navigator.mediaSession) navigator.mediaSession.metadata = new MediaMetadata({title: 'Welk jaar is dit?', artist: 'Ratelklok', artwork: [{src: 'icon-512.png', sizes: '512x512', type: 'image/png'}]}); };

const icoon = (n, k = '') => `<svg class="ic ${k}" aria-hidden="true"><use href="#i-${n}"/></svg>`;

/* De wekker: met gezicht op het beginscherm, als draaiklok, als aftelklok en als knop op de luisterpagina */
const bel = r => `<g transform="rotate(${r} 150 160)"><path d="M107 52a43 39 0 0 1 86 0z" fill="url(#kast)"/><path d="M121 42a32 28 0 0 1 19-16" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="6" stroke-linecap="round"/></g>`;
const klok = (binnen, label, vak = '24 12 252 270', erbij = '') => `<svg class="klok" viewBox="${vak}" role="img" aria-label="${label}">
<defs><linearGradient id="kast" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--c)"/><stop offset="1" style="stop-color:var(--d)"/></linearGradient></defs>${erbij}
<path d="M90 236l-18 34M210 236l18 34" stroke="#fff" stroke-width="16" stroke-linecap="round"/>
<g class="bellen"><path d="M150 62V34" stroke="#fff" stroke-width="10"/><rect x="130" y="18" width="40" height="19" rx="9.5" fill="#fff"/>${bel(-35)}${bel(35)}</g>
<circle cx="150" cy="160" r="105" fill="url(#kast)"/><circle cx="150" cy="160" r="104" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
<path d="M58 137a95 95 0 0 1 49-61" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="7" stroke-linecap="round"/>
<circle cx="150" cy="160" r="85" fill="#fff"/>${binnen}</svg>`;
const ring = deel => `<circle cx="150" cy="160" r="67" fill="none" stroke="#1c1c1e" stroke-opacity=".1" stroke-width="15"/><circle id="ring" cx="150" cy="160" r="67" fill="none" stroke-width="15" stroke-linecap="round" pathLength="100" stroke-dasharray="${deel * 100} 200" transform="rotate(-90 150 160)"/>`;
