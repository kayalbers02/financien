'use strict';
{
const $ = i => document.getElementById(i), app = $('app'), html = document.documentElement;
const h = veilig, ic = icoon, kalm = matchMedia('(prefers-reduced-motion:reduce)');
const ingesloten = !!window.claude; // in een claude.ai-pagina mag geen geluid van buiten spelen en valt er niets te installeren
const appel = /iPhone|iPad|iPod/.test(navigator.userAgent) || /Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1;
const losseApp = matchMedia('(display-mode:standalone)').matches || navigator.standalone === true;

/* Kleuren van de achtergrond: diep, vol en twee keer gloed. Eerst het beginscherm, dan de zes teams */
const THUIS = ['#8a1c0a', '#c03217', '#ff9448', '#ff3f74'];
const TINT = [['#06483a', '#0a7355', '#5ff0c0', '#2fd3e0'], ['#6a3200', '#9c5200', '#ffcf3f', '#ff8a1e'], ['#37198a', '#5f37c8', '#c9a9ff', '#ff7ad9'],
  ['#0a3384', '#0b5fc0', '#6fd8ff', '#6a6cff'], ['#840f4d', '#bd2470', '#ff9ccb', '#ff6a5e'], ['#2c4a08', '#4a7009', '#d6f050', '#2fc79a']];
const NAMEN = ['De Kletskousen', 'Radio Ratel', 'De Kwebbels', 'Snelle Jaren', 'De Flapuiten', 'Tikkende Tantes'];
const MAX = 5, PASSEN = 3, LEG = 3, STAPELS = 40, SLEUTEL = 'ratelklok-v1';
const CATS = [...Object.keys(KAARTEN), EIGEN];
const NIVEAUS = [['makkelijk', 'Makkelijk'], ['gemengd', 'Gemengd'], ['moeilijk', 'Moeilijk']];

/* De drie rondes die de klok kan kiezen, met uitleg en waar je op moet letten voor de tijdlijn */
const RONDES = {
  woord: {n: 'Ratelen', ic: 'praat', kl: '#bf4408', sub: 'Woorden raden op tijd', kort: 'Eén speler legt woorden uit, het team raadt.',
    stap: ['Geef de telefoon aan één speler. Die legt de woorden uit.', 'Zeg niet het woord zelf, geen vertaling en geen jaartal.', 'Het team raadt. Tik op Geraden of Pas.'],
    let: 'Onthoud bij elk woord wanneer het gebeurde. Dat jaar zoek je straks.'},
  wie: {n: WIE, ic: 'mens', kl: '#0a5fc4', sub: 'Telefoon op je voorhoofd', kort: 'Eén speler houdt de telefoon op het voorhoofd en raadt wie erop staat. Het team geeft hints.',
    stap: ['Eén speler houdt de telefoon dwars op het voorhoofd, met het scherm naar het team.', 'Het team geeft hints, zonder de naam te noemen.', 'Goed geraden? Kantel het scherm naar de vloer. Passen? Kantel het naar het plafond.', 'Reageert kantelen niet? Dan tikt een teamgenoot op de knoppen.'],
    let: 'Straks zoek je het jaar waarin de persoon is geboren of overleden.'},
  muziek: {n: 'Luisteren', ic: 'noot', kl: '#c01c52', sub: 'Liedjes scannen of afspelen', kort: 'Scan de QR-code en luister naar twee liedjes.',
    stap: ['Scan de QR-code met een andere telefoon. Of speel het liedje op deze telefoon af.', 'Luister samen. De titel komt niet in beeld.', 'Jullie krijgen twee liedjes achter elkaar.'],
    let: 'Je zoekt het jaar waarin het liedje voor het eerst uitkwam.'}};
const SOORTEN = Object.keys(RONDES);

/* P = voorkeuren, S = lopend spel (null als er geen is), thuis = toon het beginscherm */
let P = {namen: NAMEN.slice(0, 2), sec: 30, doel: 10, kaap: true, geluid: true, cats: CATS.slice(), niveau: 'moeilijk', rondes: SOORTEN.slice(),
  zonder: ['Kerst'], tijdUit: [], grof: true, eigen: [], gezien: [], kent: {}}, S = null, thuis = true, fout = '';
const pak = () => ({P, S, thuis});
const zet = d => {
  if (!d) return;
  P = {...P, ...d.P}; S = d.S || null;
  // Bewaarde spellen van oudere versies: ontbrekende velden aanvullen en oude categorieën weglaten
  for (const o of [P, S]) if (o) { o.cats = o.cats.filter(c => CATS.includes(c)); if (!o.cats.some(c => c !== EIGEN)) o.cats = CATS.slice(); }
  if (d.P?.modus && !d.P.rondes) P.rondes = {woorden: ['woord'], muziek: ['muziek']}[d.P.modus] || SOORTEN.slice();
  P.zonder = P.zonder.filter(g => GENRES.includes(g));
  P.tijdUit = P.tijdUit.filter(t => TIJDEN.some(([n]) => n === t));
  if (S) {
    S.liedjes ??= []; S.mensen ??= []; S.niveau ??= 'gemengd'; S.soort ??= 'woord'; S.rondes ??= P.rondes;
    for (const x of ['stapel', 'mensen', 'liedjes']) S[x] = S[x].slice(-STAPELS);
    for (const t of S.teams) t.ster ??= 0;
  }
  thuis = d.thuis ?? true;
  if (loopt()) pauze();
};
const loopt = () => S?.scherm === 'uitleg' || S?.scherm === 'hoofd';
const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(pak())); } catch {} };

/* Kaarten */
const isWie = k => k?.c === WIE, isLied = k => k?.c === LIED;
const sleutel = k => k.c + '|' + k.t + (isLied(k) ? '|' + k.d : '');
const schud = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const past2 = (k, n) => n === 'gemengd' || !k.m || k.m === n;
const eigen = () => P.eigen.map(k => ({...k, c: EIGEN, v: k.d ? 'was dit' : 'gebeurde dit'}));
const woorden = (cats, n) => [...WOORDEN, ...eigen()].filter(k => cats.includes(k.c) && past2(k, n));
const muziek = () => LIEDJES.filter(k => !P.zonder.includes(k.s) && (P.grof || !k.e) && !P.tijdUit.includes(tijdvak(k.y)));
const vraag = k => isWie(k) && !k.v ? (k.o ? 'Geboortejaar of sterfjaar: jullie kiezen' : 'In welk jaar is deze persoon geboren?')
  : k.c === EIGEN && k.d ? `${k.d}. In welk jaar was dit?` : `In welk jaar ${isLied(k) ? 'kwam dit liedje uit' : k.v || 'was dit'}?`;
const kiesJaar = (k, dood) => { k.dood = dood; k.y = dood ? k.o : k.g; k.d = dood ? 'Overleden' : 'Geboren'; k.v = dood ? 'is deze persoon overleden' : 'is deze persoon geboren'; return k; };
const kaarten = n => n + (n === 1 ? ' kaart' : ' kaarten');
const fragment = k => k.u || adres(k.f); // k.u: liedjes uit een bewaard spel van een oudere versie

const STAPEL = {woord: 'stapel', wie: 'mensen', muziek: 'liedjes'};
const bron = soort => soort === 'woord' ? woorden(S.cats, S.niveau) : soort === 'wie' ? MENSEN.filter(k => past2(k, S.niveau)) : muziek();
// Vaste mix, zodat elke leeftijd iets herkent: van elke vijf kaarten 2 van nu, 2 uit 1980-2009 en 1 klassieker.
// Bij personen telt het geboortejaar: vanaf 1980, vanaf 1945 of eerder. Een stapel wordt van achteren gepakt.
const periode = k => isWie(k) ? (k.g >= 1980 ? 0 : k.g >= 1945 ? 1 : 2) : k.y >= 2010 ? 0 : k.y >= 1980 ? 1 : 2;
const meng = l => {
  const g = [[], [], []], uit = [];
  for (const k of schud(l.slice())) g[periode(k)].push(k);
  while (uit.length < l.length) for (const i of schud([0, 0, 1, 1, 2])) { const k = g[i].pop(); if (k) uit.push(k); }
  return uit.reverse();
};
// Vult een stapel aan: eerst kaarten die nog niet langskwamen, daarna de kaarten die het langst geleden waren
const vul = soort => {
  const bezet = new Set([...S.teams.flatMap(t => t.lijn), ...S.praat.map(p => p.k), ...S.rij, S.nu].filter(Boolean).map(sleutel));
  const gezien = new Map(P.gezien.map((s, i) => [s, i])), wanneer = k => gezien.get(sleutel(k)) ?? -1;
  const l = bron(soort).filter(k => !bezet.has(sleutel(k))), nieuw = l.filter(k => wanneer(k) < 0);
  S[STAPEL[soort]] = nieuw.length ? meng(nieuw).slice(-STAPELS) : meng(l.sort((a, b) => wanneer(a) - wanneer(b)).slice(0, STAPELS));
};
const trek = (soort = S.soort) => {
  if (!S[STAPEL[soort]].length) vul(soort);
  const k = S[STAPEL[soort]].pop();
  if (!k) return null;
  const s = sleutel(k), i = P.gezien.indexOf(s);
  if (i >= 0) P.gezien.splice(i, 1);
  P.gezien.push(s);
  if (P.gezien.length > 3000) P.gezien.splice(0, 500);
  return {...k};
};

/* QR-code: opent het fragment zelf, zodat de titel niet in beeld komt */
const qr = k => {
  if (!window.qrcode) return '';
  const q = qrcode(0, 'L'); q.addData(fragment(k)); q.make();
  const n = q.getModuleCount(); let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) { let b = 1; while (x + b < n && q.isDark(y, x + b)) b++; d += `M${x + 2} ${y + 2}h${b}v1h-${b}z`; x += b; }
  return `<svg viewBox="0 0 ${n + 4} ${n + 4}" role="img" aria-label="QR-code naar het liedje" shape-rendering="crispEdges"><path d="${d}" fill="#000"/></svg>`;
};

/* Geluid en trillen */
let ac;
const toon = (f, duur = .09, vol = .16, type = 'triangle', na = 0) => {
  if (!P.geluid) return;
  try {
    ac ??= new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state !== 'running') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + na;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + duur);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + duur);
  } catch {}
};
// Android kan trillen. De iPhone geeft alleen een tikje bij het omzetten van een echte schakelaar.
const tikker = document.createElement('label');
tikker.style.display = 'none'; tikker.innerHTML = '<input type="checkbox" switch>'; document.head.append(tikker);
const tril = p => { try { if (navigator.vibrate) navigator.vibrate(p); else if (appel) tikker.click(); } catch {} };
const wekker = () => { for (let i = 0; i < 14; i++) toon(i % 2 ? 1480 : 1180, .07, .12, 'square', i * .07); tril([300, 80, 300]); };
const raak = () => { toon(660, .14, .2); toon(990, .26, .2, 'triangle', .1); tril(30); };
const mis = () => { toon(220, .18, .2); toon(150, .3, .2, 'triangle', .14); tril([50, 60, 50]); };
let slot = null;
const wakker = async aan => { try { if (aan) slot ??= await navigator.wakeLock.request('screen'); else { await slot?.release(); slot = null; } } catch { slot = null; } };

/* Het fragment op deze telefoon afspelen */
const band = new Audio(); band.preload = 'none';
const toonSpeler = (tekst, speelt) => { const b = $('speel'); if (!b) return; b.querySelector('.aan').innerHTML = ic(speelt ? 'stop' : 'speel'); $('speeltekst').textContent = tekst; };
const stil = () => { band.pause(); try { band.currentTime = 0; } catch {} };
band.onended = band.onpause = () => { toonSpeler('Speel op deze telefoon'); const b = $('baan'); if (b) b.style.width = 0; };
band.ontimeupdate = () => { const b = $('baan'); if (b && band.duration && !band.paused) b.style.width = band.currentTime / band.duration * 100 + '%'; };
const speel = k => {
  if (!band.paused) return stil();
  const u = fragment(k);
  if (band.src !== u) band.src = u;
  // Een neutrale titel, anders verklapt het toegangsscherm van de telefoon iets
  if (window.MediaMetadata && navigator.mediaSession) navigator.mediaSession.metadata = new MediaMetadata({title: 'Welk jaar is dit?', artist: 'Ratelklok', artwork: [{src: 'icon-512.png', sizes: '512x512', type: 'image/png'}]});
  toonSpeler('Even laden');
  band.play().then(() => toonSpeler('Stop', true), e => {
    if (e.name === 'AbortError' || !S || S.nu !== k) return;
    S.stuk = true; teken(); toonSpeler(navigator.onLine ? 'Dit liedje speelt niet af' : 'Geen internet');
  });
};

/* De wekker: met gezicht op het beginscherm, als draaiklok en als aftelklok */
const bel = r => `<g transform="rotate(${r} 150 160)"><path d="M107 52a43 39 0 0 1 86 0z" fill="url(#kast)"/><path d="M121 42a32 28 0 0 1 19-16" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="6" stroke-linecap="round"/></g>`;
const klok = (binnen, label, vak = '24 12 252 270', erbij = '') => `<svg class="klok" viewBox="${vak}" role="img" aria-label="${label}">
<defs><linearGradient id="kast" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--c)"/><stop offset="1" style="stop-color:var(--d)"/></linearGradient></defs>${erbij}
<path d="M90 236l-18 34M210 236l18 34" stroke="#fff" stroke-width="16" stroke-linecap="round"/>
<g class="bellen"><path d="M150 62V34" stroke="#fff" stroke-width="10"/><rect x="130" y="18" width="40" height="19" rx="9.5" fill="#fff"/>${bel(-35)}${bel(35)}</g>
<circle cx="150" cy="160" r="105" fill="url(#kast)"/><circle cx="150" cy="160" r="104" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
<path d="M58 137a95 95 0 0 1 49-61" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="7" stroke-linecap="round"/>
<circle cx="150" cy="160" r="85" fill="#fff"/>${binnen}</svg>`;
const streepjes = weg => [...Array(12).keys()].filter(i => !weg.includes(i)).map(i => `<path d="M150 ${i % 3 ? 84 : 82}v${i % 3 ? 6 : 11}" transform="rotate(${i * 30} 150 160)" stroke="#1c1c1e" stroke-width="${i % 3 ? 3 : 5}" stroke-linecap="round"/>`).join('');
const jaarpil = (x, y, r, t) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-37" y="-20" width="74" height="40" rx="20" fill="#fff" fill-opacity=".2" stroke="#fff" stroke-opacity=".6"/><text y="7.500" text-anchor="middle" fill="#fff" class="pilt">${t}</text></g>`;
const gezicht = () => klok(`${streepjes([1, 11])}
<ellipse cx="120" cy="138" rx="15.500" ry="20" fill="#1c1c1e"/><ellipse cx="180" cy="138" rx="15.500" ry="20" fill="#1c1c1e"/><circle cx="126" cy="131" r="6" fill="#fff"/><circle cx="186" cy="131" r="6" fill="#fff"/>
<path d="M102 110q14-12 29-5M198 110q-14-12-29-5" stroke="#1c1c1e" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M105 173q45-11 90 0 2 54-45 54t-45-54z" fill="#1c1c1e"/><path d="M112 174q38-7 76 0l-2 13q-36-5-72 0z" fill="#fff"/><path d="M122 216q28-29 56 0-12 11-28 11t-28-11z" fill="#ff5a5f"/>`,
  'Wekker met een lachend gezicht', '-56 12 412 270', jaarpil(6, 74, -13, 1969) + jaarpil(296, 70, 12, 1989) + jaarpil(-4, 206, 9, 1994) + jaarpil(303, 208, -10, 2026));
const telklok = (f, n) => klok(`<circle cx="150" cy="160" r="67" fill="none" stroke="#1c1c1e" stroke-opacity=".1" stroke-width="15"/><circle id="ring" cx="150" cy="160" r="67" fill="none" stroke-width="15" stroke-linecap="round" pathLength="100" stroke-dasharray="${Math.min(1, f) * 100} 200" transform="rotate(-90 150 160)"/><text id="tel" x="150" y="183" text-anchor="middle">${n}</text>`, 'Aftelklok');
const punt = (g, st) => { const a = (g - 90) * Math.PI / 180; return [(150 + st * Math.cos(a)).toFixed(1), (160 + st * Math.sin(a)).toFixed(1)]; };
const draaiklok = () => {
  const n = S.rondes.length, vakken = S.rondes.map((x, i) => {
    const a = i * 360 / n, b = (i + 1) * 360 / n, [x1, y1] = punt(a, 85), [x2, y2] = punt(b, 85), [tx, ty] = punt((a + b) / 2, n === 2 ? 46 : 54), r = RONDES[x];
    return `<g class="vak" data-vak="${x}"><path d="M150 160L${x1} ${y1}A85 85 0 ${b - a > 180 ? 1 : 0} 1 ${x2} ${y2}Z" fill="${r.kl}" stroke="#fff" stroke-width="3"/><use href="#i-${r.ic}" x="${tx - 14}" y="${ty - 24}" width="28" height="28" fill="#fff"/><text x="${tx}" y="${+ty + 21}" text-anchor="middle" fill="#fff" class="vakt">${r.n}</text></g>`;
  }).join('');
  return klok(vakken + '<g id="wijzer"><path d="M150 172V104" stroke="#1c1c1e" stroke-width="9" stroke-linecap="round"/><path d="M150 84l-13 24q13-6 26 0z" fill="#1c1c1e" stroke="#1c1c1e" stroke-width="3" stroke-linejoin="round"/></g><circle cx="150" cy="160" r="13" fill="#1c1c1e"/><circle cx="150" cy="160" r="5" fill="#fff"/>', 'Draaiklok met de rondes');
};

/* Spelverloop */
const actief = () => S.teams[S.dief ?? S.beurt];
const score = t => t.lijn.length;
const controle = () => {
  if (!P.rondes.length) return 'Zet minstens één ronde aan.';
  const nodig = P.namen.length * (P.doel + 2), tekort = (n, wat, tip) => n ? `Jullie keuze geeft ${n} ${wat} en dit spel heeft er minstens ${nodig} nodig. ${tip}` : tip;
  const w = woorden(P.cats, P.niveau).length, m = muziek().length;
  if (P.rondes.includes('woord') && w < nodig) return tekort(w, 'woorden', 'Zet bij Woorden een categorie aan.');
  if (P.rondes.includes('muziek') && m < nodig) return tekort(m, 'liedjes', 'Zet bij Muziek een genre en een periode aan.');
  return '';
};
const start = () => {
  leesOpzet(); fout = controle();
  if (fout) return teken();
  S = {scherm: 'klaar', teams: P.namen.map((n, k) => ({n: n.trim() || NAMEN[k], k, lijn: [], ster: 0})), rondes: P.rondes.slice(), niveau: P.niveau, soort: P.rondes[0], vorig: {},
    sec: P.sec, doel: P.doel, kaap: P.kaap, cats: P.cats.slice(), beurt: 0, ronde: 1, praat: [], rij: [], dief: null, plek: null, winst: 0, nu: null, stapel: [], mensen: [], liedjes: []};
  for (const t of S.teams) { const k = trek(S.rondes[0]); t.lijn = [isWie(k) ? kiesJaar(k, false) : k]; }
  thuis = false; teken(true);
};
// Wat je op het beginscherm verandert, geldt ook als je een lopend spel hervat
const hervat = () => {
  leesOpzet(); fout = controle();
  if (fout) return teken();
  if (S.cats.join() !== P.cats.join() || S.niveau !== P.niveau) S.stapel = [];
  if (S.niveau !== P.niveau) S.mensen = [];
  const mag = new Set(muziek().map(k => k.f)); S.liedjes = S.liedjes.filter(k => mag.has(k.f));
  Object.assign(S, {cats: P.cats.slice(), niveau: P.niveau, rondes: P.rondes.slice(), kaap: P.kaap, doel: P.doel});
  if (!loopt()) S.sec = P.sec;
  if (P.namen.length === S.teams.length) S.teams.forEach((t, i) => t.n = P.namen[i].trim() || NAMEN[i]);
  thuis = false; teken(true);
};
// De klok kiest een ronde, liefst een andere dan de vorige beurt van dit team. Vegen of tikken geeft de wijzer vaart.
let draait = false, hoek = 0;
const wijs = g => { hoek = g; const w = $('wijzer'); if (w) w.style.transform = `rotate(${g}deg)`; };
const draai = (vaart = 0) => {
  if (draait) return;
  const n = S.rondes.length, v = S.vorig?.[S.beurt], keus = n > 1 ? S.rondes.filter(x => x !== v) : S.rondes, beurt = S;
  S.soort = keus[Math.random() * keus.length | 0]; (S.vorig ??= {})[S.beurt] = S.soort; S.lang = false;
  const door = () => { draait = false; if (thuis || S !== beurt) return; S.scherm = 'ronde'; teken(true); };
  if (n < 2 || !$('wijzer')) return door();
  draait = true;
  for (const b of app.querySelectorAll('[data-a=draai]')) b.disabled = true;
  const naar = (S.rondes.indexOf(S.soort) + .2 + Math.random() * .6) * 360 / n, kant = vaart < 0 ? -1 : 1, van = hoek;
  const klaar = () => { app.querySelector('.wiel')?.classList.add('klaar'); app.querySelector(`[data-vak=${S.soort}]`)?.classList.add('raak'); raak(); setTimeout(door, 750); };
  if (kalm.matches) { wijs(naar); return klaar(); }
  const rest = ((kant * (naar - van)) % 360 + 360) % 360, totaal = kant * (rest + 360 * (3 + Math.min(3, Math.round(Math.abs(vaart) * 1.5))));
  const duur = 2300 + Math.min(900, Math.abs(vaart) * 400), t0 = performance.now(); let vak = Math.floor(van / 30), tikt = 0;
  const stap = nu => {
    const p = Math.min(1, Math.max(0, (nu - t0) / duur)); wijs(van + totaal * (1 - (1 - p) ** 3.4));
    const w = Math.floor(hoek / 30);
    if (w !== vak) { vak = w; if (nu - tikt > 35) { tikt = nu; toon(1700, .025, .07, 'square'); tril(8); } }
    if (p < 1) requestAnimationFrame(stap); else klaar();
  };
  requestAnimationFrame(stap);
};
const wielAan = () => {
  const e = app.querySelector('.wiel'); if (!e) return;
  let vast = null, spoor = [], weg = 0;
  const graad = ev => { const r = e.getBoundingClientRect(), m = r.top + r.height * (160 - 12) / 270; return Math.atan2(ev.clientY - m, ev.clientX - r.left - r.width / 2) * 180 / Math.PI; };
  e.onpointerdown = ev => { if (draait) return; vast = graad(ev); weg = 0; spoor = [[ev.timeStamp, 0]]; e.setPointerCapture(ev.pointerId); };
  e.onpointermove = ev => {
    if (vast === null) return;
    let d = graad(ev) - vast; d -= Math.round(d / 360) * 360; vast += d; weg += d; wijs(hoek + d);
    spoor.push([ev.timeStamp, weg]); while (spoor.length > 2 && ev.timeStamp - spoor[0][0] > 90) spoor.shift();
  };
  e.onpointerup = ev => {
    if (vast === null) return; vast = null;
    const [t, w] = spoor[0], v = (weg - w) / Math.max(16, ev.timeStamp - t);
    if (Math.abs(weg) < 6 || Math.abs(v) > .15) draai(v);
  };
  e.onpointercancel = () => vast = null;
};
const begin = async () => {
  S.praat = []; S.rij = []; P.kent[S.soort] = (P.kent[S.soort] || 0) + 1;
  if (S.soort === 'muziek') { S.nu = null; S.rij = [trek(), trek()].filter(Boolean); return naarLeggen(); }
  const wie = S.soort === 'wie';
  if (wie) await magKantelen();
  S.passen = wie ? 99 : PASSEN; S.nu = null; S.nu = trek(); S.over = S.sec * 1000 + (wie ? 4000 : 0); S.scherm = wie ? 'hoofd' : 'uitleg'; S.eind = Date.now() + S.over; S.pauze = false;
  wakker(true); toon(880, .1); teken(true);
};
/* Kantelen: de stand van het scherm ten opzichte van de vloer. 1 = scherm naar plafond, -1 = naar vloer, 0 = rechtop */
let paraat = false;
const magKantelen = async () => { paraat = false; try { await window.DeviceOrientationEvent?.requestPermission?.(); } catch {} };
addEventListener('deviceorientation', e => {
  if (e.beta == null || thuis || S?.scherm !== 'hoofd' || S.pauze || S.over > S.sec * 1000) { paraat = false; return; }
  const r = Math.PI / 180, stand = Math.cos(e.beta * r) * Math.cos(e.gamma * r);
  if (Math.abs(stand) < .35) paraat = true; else if (paraat && Math.abs(stand) > .7) { paraat = false; klaarMet(stand < 0); }
});
const flits = ok => { const f = $('flits'); f.innerHTML = ic(ok ? 'vink' : 'kruis', 'st'); f.style.background = ok ? '#1d8f41' : '#b3261e'; f.animate([{opacity: 1}, {opacity: 1, offset: .35}, {opacity: 0}], {duration: 650}); };
const pauze = () => { if (S.pauze) return; S.over = Math.max(0, Math.min(S.over, S.eind - Date.now())); S.pauze = true; };
const verder = () => { S.eind = Date.now() + S.over; S.pauze = false; wakker(true); teken(); };
let laatst = 0;
const klaarMet = ok => {
  const nu = performance.now(); if (nu - laatst < 220) return; laatst = nu; // een dubbele tik telt één keer
  if (S.scherm === 'hoofd') flits(ok);
  S.praat.push({k: S.nu, ok}); if (!ok) S.passen--;
  toon(ok ? 1040 : 300, .1, .18); tril(ok ? 30 : [40, 50, 40]);
  S.nu = S.praat.filter(p => p.ok).length < MAX ? trek() : null;
  if (!S.nu) return stopUitleg();
  teken();
  if (!kalm.matches) app.querySelector('.uitleg .kaart')?.animate([{transform: `translateX(${ok ? 60 : -60}px) rotate(${ok ? 3 : -3}deg)`, opacity: 0}, {transform: 'none', opacity: 1}], {duration: 320, easing: 'cubic-bezier(.32,.72,0,1)'});
};
const stopUitleg = () => { if (S.nu) S.praat.push({k: S.nu, ok: false, laat: true}); S.nu = null; S.scherm = 'check'; wekker(); wakker(false); teken(true); };
const naarLeggen = () => {
  if (S.soort !== 'muziek') { S.rij = S.praat.filter(p => p.ok).map(p => p.k); if (S.rij.length > LEG) { S.kies = []; S.scherm = 'kies'; return teken(true); } }
  S.totaal = S.rij.length; S.winst = 0; volgende();
};
const gekozen = () => { S.rij = S.rij.filter((_, i) => S.kies.includes(i)); S.totaal = S.rij.length; S.winst = 0; volgende(); };
const volgende = () => {
  stil(); S.dief = null; S.plek = null; S.ster = false; S.stuk = false; S.nu = S.rij.shift() || null;
  if (S.nu) { if (isWie(S.nu)) kiesJaar(S.nu, false); S.scherm = isLied(S.nu) ? 'luister' : 'leg'; } else S.scherm = 'einde';
  teken(true);
};
const past = (l, i, y) => (i === 0 || l[i - 1].y <= y) && (i === l.length || y <= l[i].y);
const legVast = () => {
  const t = actief(), i = S.plek;
  stil();
  if (past(t.lijn, i, S.nu.y)) { t.lijn.splice(i, 0, S.nu); if (S.dief === null) S.winst++; S.goed = true; S.scherm = 'jaar'; raak(); }
  else { mis(); S.goed = false; if (S.kaap && S.dief === null) { S.dief = (S.beurt + 1) % S.teams.length; S.scherm = 'kaap'; } else S.scherm = 'jaar'; }
  S.plek = null; teken(true);
};
const winnaar = () => {
  if (S.beurt !== S.teams.length - 1) return null;
  const m = Math.max(...S.teams.map(score)), w = S.teams.filter(t => score(t) === m);
  return m >= S.doel && w.length === 1 ? w[0] : null;
};
const volgendTeam = () => {
  if (winnaar()) { S.scherm = 'winst'; [523, 659, 784, 1047].forEach((f, i) => toon(f, .3, .2, 'triangle', i * .13)); tril([60, 60, 60, 60, 200]); return teken(true); }
  S.beurt = (S.beurt + 1) % S.teams.length; if (!S.beurt) S.ronde++;
  S.scherm = 'klaar'; teken(true);
};

/* Schermen */
const kop = () => `<div class="top"><span class="wieis"><i class="stip"></i><span>${h(actief().n)}</span></span><button class="rondje" data-a="stop" aria-label="Stoppen">${ic('kruis', 'st')}</button></div>`;
const stand = () => {
  const max = Math.max(S.doel, ...S.teams.map(score));
  return `<ul class="lijst stand" aria-label="Tussenstand">${S.teams.map((t, i) => `<li${i === S.beurt && S.scherm !== 'winst' ? ' class="nu"' : ''} style="--k:${TINT[t.k][2]}"><i class="stip"></i><span>${h(t.n)}</span><span>${t.ster ? t.ster + (t.ster === 1 ? ' ster, ' : ' sterren, ') : ''}${score(t)} van ${S.doel}</span><span class="maat"><i style="width:${score(t) / max * 100}%"></i></span></li>`).join('')}</ul>`;
};
const opLijn = (k, nieuw) => `<li${nieuw ? ' class="nieuw"' : ''}><div class="jaar"><b${k.y < 0 ? ' class="lang"' : ''}>${jaartal(k.y)}</b><span>${h(k.t)}<small>${h(k.d)}</small></span></div></li>`;
const geheim = k => isLied(k) ? {...k, t: 'Het liedje', d: ''} : k;
const speler = k => {
  const binnen = `<span class="aan">${ic('speel')}</span><span><span id="speeltekst">Speel op deze telefoon</span><span class="baan"><i id="baan"></i></span></span>`;
  return ingesloten ? `<a class="speler" id="speel" href="${h(fragment(k))}" target="_blank" rel="noopener">${binnen}</a>` : `<button class="speler" id="speel" data-a="speel">${binnen}</button>`;
};
const zoekIn = k => encodeURIComponent(k.t + ' ' + k.d);
const grote = (a, tekst, extra = '') => `<button class="knop wit groot" data-a="${a}" ${extra}>${tekst}</button>`;
const T = {
  klaar: () => {
    const extra = S.beurt === 0 && S.ronde > 1 && Math.max(...S.teams.map(score)) >= S.doel, een = S.rondes.length === 1;
    return kop() + `<div class="midden"><h1 tabindex="-1">${h(actief().n)}</h1><p>${extra ? 'Gelijkspel, dus er komt een extra ronde. ' : ''}Jullie zijn aan de beurt.${een ? '' : ' Geef de wijzer een zwiep.'}</p>
${een ? stand() : `<div class="wek wiel">${draaiklok()}</div>`}</div><div class="bar">${grote('draai', een ? 'Naar de ronde' : 'Draai de klok')}</div>`;
  },
  ronde: () => {
    const x = RONDES[S.soort], kort = P.kent[S.soort] > 1 && !S.lang;
    return kop() + `<div class="midden"><span class="tegel merk" style="--t:${x.kl}">${ic(x.ic)}</span><h1 tabindex="-1">${x.n}</h1>
${kort ? `<p>${x.kort}</p><button class="knop" data-a="lang">Hoe werkt dit?</button>` : `<ol class="lijst stappen">${x.stap.map(t => `<li><span>${t}</span></li>`).join('')}</ol>`}
<p class="let"><b>Let op het jaar</b>${x.let}</p></div><div class="bar">${grote('begin', S.soort === 'muziek' ? 'Naar het eerste liedje' : `Start, ${S.sec} seconden`)}</div>`;
  },
  hoofd: () => {
    const vol = S.sec * 1000, tel = S.over > vol, n = Math.ceil((S.over - (tel ? vol : 0)) / 1000), lang = Math.max(...S.nu.t.split(' ').map(w => w.length));
    return `<div class="hoofd" style="--maat:min(${(tel || S.pauze ? 9 : Math.min(16, 128 / lang)).toFixed(1)}vmax,25vmin)"><div class="top"><span class="klokje" id="tel">${tel ? '' : n}</span><button class="rondje" data-a="${S.pauze ? 'verder' : 'pauze'}" aria-label="${S.pauze ? 'Verder spelen' : 'Pauze'}">${ic(S.pauze ? 'speel' : 'pauze')}</button></div>
<div class="naam" tabindex="-1">${S.pauze ? 'Pauze' : tel ? `Zet op je voorhoofd<div id="af">${n}</div>` : `${h(S.nu.t)}<small>${h(S.nu.w)}</small>`}</div>
<div class="bar duo">${S.pauze ? '<button class="knop" data-a="stop">Stoppen</button><button class="knop wit" data-a="verder">Verder spelen</button>' : tel ? '' : '<button class="knop" data-a="pas">Pas</button><button class="knop wit" data-a="goed">Geraden</button>'}</div></div>`;
  },
  kies: () => {
    const nog = LEG - S.kies.length;
    return kop() + `<h1 class="onder" tabindex="-1">Kies drie kaarten</h1><p class="onder">Van welke drie weten jullie het jaar het best? Alleen die leg je op de tijdlijn.</p>
<ul class="lijst vink">${S.rij.map((k, i) => `<li><button class="rij" data-a="kiesk" data-i="${i}" aria-pressed="${S.kies.includes(i)}"><span>${h(k.t)}<small>${h(vraag(k))}</small></span><i class="bol">${ic('vink', 'st')}</i></button></li>`).join('')}</ul>
<div class="bar">${grote('gekozen', nog ? `Nog ${nog} kiezen` : 'Naar de tijdlijn', nog ? 'disabled' : '')}</div>`;
  },
  uitleg: () => {
    const n = S.praat.filter(p => p.ok).length;
    return `<div class="top"><span class="wieis"><span class="pips" role="img" aria-label="${n} van ${MAX} geraden">${[...Array(MAX)].map((_, i) => `<i${i < n ? ' class="aan"' : ''}></i>`).join('')}</span></span><button class="rondje" data-a="${S.pauze ? 'verder' : 'pauze'}" aria-label="${S.pauze ? 'Verder spelen' : 'Pauze'}">${ic(S.pauze ? 'speel' : 'pauze')}</button></div>
<div class="uitleg"><div class="wek">${telklok(S.over / S.sec / 1000, Math.ceil(S.over / 1000))}</div>
<div class="kaart">${S.pauze ? '<strong>Pauze</strong><span>De kaart is verborgen en de klok staat stil.</span>' : `<small>${h(S.nu.c)}</small><strong>${h(S.nu.t)}</strong><span>${h(S.nu.d)}</span>`}</div></div>
<div class="bar duo">${S.pauze ? '<button class="knop" data-a="stop">Stoppen</button><button class="knop wit" data-a="verder">Verder spelen</button>' : `<button class="knop" data-a="pas" ${S.passen ? '' : 'disabled'}>Pas<small>nog ${S.passen}</small></button><button class="knop wit" data-a="goed">Geraden</button>`}</div>`;
  },
  check: () => {
    const n = S.praat.filter(p => p.ok).length;
    return kop() + `<h1 class="onder" tabindex="-1">${n ? kaarten(n) + ' geraden' : 'Niets geraden'}</h1><p class="onder">Klopt dit? Tik op een kaart om hem aan te passen.</p>
<ul class="lijst vink">${S.praat.map((p, i) => `<li><button class="rij" data-a="wissel" data-i="${i}" aria-pressed="${p.ok}"><span>${h(p.k.t)}<small>${h(p.k.w || p.k.d)}</small></span><span class="staat">${p.ok ? 'Geraden' : p.laat ? 'Te laat' : 'Gepast'}</span><i class="bol">${ic('vink', 'st')}</i></button></li>`).join('')}</ul>
<div class="bar">${grote('leggen', n > LEG ? 'Kies jullie kaarten' : n ? 'Naar de tijdlijn' : 'Verder')}</div>`;
  },
  luister: () => {
    const k = S.nu, t = S.teams[S.beurt];
    return kop() + `<div class="midden"><h1 tabindex="-1">Uit welk jaar is dit?</h1><p>Scan de code met een andere telefoon en luister. Je zoekt het jaar waarin dit liedje voor het eerst uitkwam.</p>
<div class="qr">${qr(k)}</div>${speler(k)}
${S.dief === null && (t.ster || S.stuk) ? `<button class="knop" data-a="ruil">${S.stuk ? 'Pak een ander liedje' : `${ic('ster')}Ruil voor 1 ster`}</button>` : ''}</div>
<div class="bar">${grote('naarleg', 'Naar de tijdlijn')}</div>`;
  },
  leg: () => {
    const l = actief().lijn, k = geheim(S.nu);
    const gat = i => {
      const aan = S.plek === i, tekst = !l.length ? 'Hier' : i === 0 ? `Vóór ${jaartal(l[0].y)}` : i === l.length ? `Na ${jaartal(l[i - 1].y)}` : `Tussen ${jaartal(l[i - 1].y)} en ${jaartal(l[i].y)}`;
      return `<li><button class="gat" id="gat${i}" data-a="plek" data-i="${i}" aria-pressed="${aan}">${ic(aan ? 'vraag' : 'plus', 'st')}<span>${aan ? h(k.t) : tekst}</span></button></li>`;
    };
    return kop() + `<div class="plak"><div class="kaart"><small>${S.dief === null ? `Kaart ${S.totaal - S.rij.length} van ${S.totaal}` : 'Kapen'}</small><h1 tabindex="-1">${h(k.t)}</h1><span class="vraag">${h(vraag(k))}</span>
${isWie(k) && k.o && S.dief === null ? `<div class="seg"><button data-a="gd" data-i="0" aria-pressed="${!k.dood}">Geboortejaar</button><button data-a="gd" data-i="1" aria-pressed="${!!k.dood}">Sterfjaar</button></div>` : ''}
${isLied(k) ? `<button class="nogeens" data-a="terugqr">${ic('noot')}Nog eens luisteren</button>` : ''}</div></div>
<p>Tik op de plek waar dit jaar past.</p><span class="eindje onder">Vroeger</span>
<ol class="lijn">${gat(0)}${l.map((x, i) => opLijn(x) + gat(i + 1)).join('')}</ol><span class="eindje">Later</span>
<div class="bar">${grote('vast', S.plek === null ? 'Kies een plek' : 'Leg vast', S.plek === null ? 'disabled' : '')}</div>`;
  },
  kaap: () => {
    const k = geheim(S.nu);
    return kop() + `<div class="midden"><h1 tabindex="-1">Mis! Nu mag je kapen</h1><p>De kaart ligt verkeerd bij ${h(S.teams[S.beurt].n)}. ${h(actief().n)}, leg hem goed in jullie eigen tijdlijn en hij is van jullie.</p>
<div class="kaart"><small>${h(k.c)}</small><strong>${h(k.t)}</strong><span class="vraag">${h(vraag(k))}</span></div></div><div class="bar">${grote('kapen', 'Kaap de kaart')}</div>`;
  },
  jaar: () => {
    const t = actief(), k = S.nu, geboren = `Geboren in ${jaartal(k.g)}`;
    return kop() + `<div class="uitslag"><h1 class="oordeel" tabindex="-1"><i class="bol" style="--kl:${S.goed ? '#1d8f41' : '#b3261e'}">${ic(S.goed ? 'vink' : 'kruis', 'st')}</i>${S.goed ? (S.dief === null ? 'Goed gelegd' : 'Gekaapt') : 'Helaas, mis'}</h1>
<div class="getal${k.y < 0 ? ' lang' : ''}" id="getal">${jaartal(k.y)}</div><p><b>${h(k.t)}</b><br>${isWie(k) ? h(k.w) + '<br>' + (k.o ? `${geboren}, overleden in ${jaartal(k.o)}` : geboren) : h(k.d)}</p>
${isLied(k) ? `<div class="knopjes"><button class="knop ster" data-a="ster" aria-pressed="${!!S.ster}">${ic('ster')}${S.ster ? 'Ster voor ' + h(S.teams[S.beurt].n) : 'Titel en artiest goed?'}</button></div>
<div class="knopjes"><a class="knop" href="https://open.spotify.com/search/${zoekIn(k)}" target="_blank" rel="noopener">Spotify</a><a class="knop" href="https://music.apple.com/nl/search?term=${zoekIn(k)}" target="_blank" rel="noopener">Apple Music</a></div>` : ''}</div>
${S.goed ? `<ol class="lijn toon">${t.lijn.map(x => opLijn(x, sleutel(x) === sleutel(k))).join('')}</ol>` : ''}
<div class="bar">${grote('volgende', S.rij.length ? 'Volgende kaart' : 'Beurt afronden')}</div>`;
  },
  einde: () => kop() + `<div class="midden"><h1 tabindex="-1">${S.winst ? `${kaarten(S.winst)} erbij` : 'Geen kaarten erbij'}</h1>${stand()}</div><div class="bar">${grote('team', winnaar() ? 'Naar de uitslag' : 'Volgend team')}</div>`,
  winst: () => {
    const w = winnaar();
    return `<div class="midden"><h1 tabindex="-1">Gefeliciteerd,<br>${h(w.n)}!</h1><div class="wek">${gezicht()}</div>${stand()}</div>
<h2 class="lijnkop">De winnende tijdlijn</h2><ol class="lijn toon">${w.lijn.map(x => opLijn(x)).join('')}</ol>
<div class="bar duo"><button class="knop" data-a="naarhuis">Begin</button><button class="knop wit" data-a="revanche">Revanche</button></div>`;
  }
};

/* Beginscherm */
const schakel = (naam, w, aan) => `<input type="checkbox" switch role="switch" class="schakel" name="${naam}" value="${h(w)}" ${aan ? 'checked' : ''}>`;
const keus = (naam, titel, opties, nu) => `<div class="keus"><b id="l-${naam}">${titel}</b><div class="seg" role="radiogroup" aria-labelledby="l-${naam}" style="--n:${opties.length}">${opties.map(([w, l]) => `<label><input type="radio" name="${naam}" value="${w}" ${nu === w ? 'checked' : ''}>${l}</label>`).join('')}</div></div>`;
const tegel = (n, kl, k = '') => `<span class="tegel" style="--t:${kl}">${ic(n, k)}</span>`;
const naar = (a, icn, kl, titel, waarde = '', k = '') => `<button type="button" class="rij" data-a="${a}">${tegel(icn, kl, k)}<span>${titel}</span>${waarde ? `<span class="waarde">${waarde}</span>` : ''}${ic('verder', 'st')}</button>`;
const huis = () => {
  const lopend = S && S.scherm !== 'winst';
  return `<div class="twee"><header class="held"><div data-a="bel">${gezicht()}</div><h1 tabindex="-1">Ratelklok</h1><p>Raad tegen de klok, leg daarna alles op jaar.</p></header>
<form class="opzet" id="opzet">
${lopend ? `<button type="button" class="knop wit hervat" data-a="hervat"><span>Verder spelen<small>Ronde ${S.ronde}, beurt van ${h(S.teams[S.beurt].n)}</small></span>${ic('speel')}</button>` : ''}
<div class="groep"><h2>Teams</h2><div class="lijst">${P.namen.map((n, i) => `<div class="rij"><i class="stip" style="--k:${TINT[i][2]}"></i><input type="text" id="team${i}" aria-label="Naam van team ${i + 1}" maxlength="22" value="${h(n)}" autocomplete="off" enterkeyhint="done">${P.namen.length > 2 ? `<button type="button" class="weg" data-a="weg" data-i="${i}" aria-label="Team ${i + 1} verwijderen">${ic('kruis', 'st')}</button>` : ''}</div>`).join('')}
${P.namen.length < 6 ? `<button type="button" class="rij" data-a="erbij">${ic('plus', 'st')}<span>Team toevoegen</span></button>` : ''}</div></div>
<div class="groep"><h2>Rondes op de klok</h2><div class="lijst">${SOORTEN.map(x => `<label class="rij">${tegel(RONDES[x].ic, RONDES[x].kl)}<span>${RONDES[x].n}<small>${RONDES[x].sub}</small></span>${schakel('rondes', x, P.rondes.includes(x))}</label>`).join('')}</div></div>
<div class="groep"><h2>Kaarten</h2><div class="lijst">
${naar('woorden', 'kaarten', '#b06000', 'Woorden', telt(woorden(P.cats, P.niveau).length))}
${naar('muziek', 'noot', '#c01c52', 'Muziek', telt(muziek().length) + ' liedjes')}
${naar('eigen', 'potlood', '#6d3fd1', 'Eigen kaarten', P.eigen.length ? telt(P.eigen.length) : 'Maak er een', 'st')}</div></div>
<div class="groep"><h2>Spel</h2><div class="lijst">
${keus('niveau', 'Woorden en personen', NIVEAUS, P.niveau)}
${keus('sec', 'Seconden per beurt', [[30, '30'], [45, '45'], [60, '60']], P.sec)}
${keus('doel', 'Kaarten om te winnen', [[6, '6, kort'], [10, '10'], [15, '15, lang']], P.doel)}
<label class="rij"><span>Kapen<small>Foute kaart? Het volgende team mag hem pakken.</small></span>${schakel('kaap', 1, P.kaap)}</label>
<label class="rij"><span>Geluid</span>${schakel('geluid', 1, P.geluid)}</label></div></div>
<div class="groep"><h2>Meer</h2><div class="lijst">
${naar('regels', 'boek', '#1f7a3d', 'Spelregels', '', 'st')}
${ingesloten ? '' : `<a class="rij" href="lijst.html">${tegel('lijst', '#0a5fc4', 'st')}<span>Alle kaarten bekijken<small>Hier staan ook alle antwoorden</small></span>${ic('verder', 'st')}</a>`}
${ingesloten || losseApp ? '' : naar('installeer', 'zetbij', '#55555c', 'Zet op je beginscherm', '', 'st')}</div></div>
<div class="bar kolom">${fout ? `<p class="foutje" role="alert">${h(fout)}</p>` : ''}<button type="button" class="knop groot${lopend ? '' : ' wit'}" data-a="nieuw">Nieuw spel</button></div>
</form></div>`;
};
const leesOpzet = () => {
  const f = $('opzet'); if (!f) return;
  const d = new FormData(f);
  P.namen = P.namen.map((n, i) => $('team' + i)?.value ?? n);
  P.sec = +d.get('sec'); P.doel = +d.get('doel'); P.niveau = d.get('niveau'); P.rondes = d.getAll('rondes'); P.kaap = d.has('kaap'); P.geluid = d.has('geluid');
};

/* Schermen van onderen: woorden, muziek en eigen kaarten */
const per = (l, f) => { const n = {}; for (const k of l) n[f(k)] = (n[f(k)] || 0) + 1; return n; };
const pil = (naam, w, aan, n) => `<label class="pil"><input type="checkbox" name="${naam}" value="${h(w)}" ${aan ? 'checked' : ''}><span>${ic('vink', 'st')}${ic('plus', 'st')}${h(w)}<small>${telt(n)}</small></span></label>`;
const groepPillen = (naam, titel, lijst, uit, n) => `<div class="groep"><div class="kopje"><h3>${titel}</h3><button class="dempt" data-a="alles" data-w="${naam}">${uit.length ? 'Alles aan' : 'Alles uit'}</button></div><div class="pillen">${lijst.map(w => pil(naam, w, !uit.includes(w), n[w] || 0)).join('')}</div></div>`;
const tekenMuziek = () => {
  $('muziekvel').innerHTML = groepPillen('zonder', 'Genres', GENRES, P.zonder, per(LIEDJES, k => k.s)) + groepPillen('tijdUit', 'Jaren', TIJDEN.map(t => t[0]), P.tijdUit, per(LIEDJES, k => tijdvak(k.y))) +
    `<div class="groep"><div class="lijst"><label class="rij"><span>Grove taal<small>Ook liedjes waarin gescholden wordt. Dat is vooral rap.</small></span>${schakel('grof', 1, P.grof)}</label></div></div><p class="tel" role="status"></p>`;
  telMuziek();
};
const telMuziek = () => {
  const n = muziek().length;
  $('muziekvel').querySelector('.tel').textContent = n ? `${telt(n)} liedjes doen mee` : 'Geen liedjes. Zet een genre en een periode aan.';
  for (const b of $('muziekvel').querySelectorAll('.dempt')) b.textContent = P[b.dataset.w].length ? 'Alles aan' : 'Alles uit';
};
const tekenWoorden = () => {
  const n = per([...WOORDEN, ...eigen()].filter(k => past2(k, P.niveau)), k => k.c);
  $('woordvel').innerHTML = `<div class="groep"><div class="lijst">${CATS.map(c => `<label class="rij"><span>${c}<small>${telt(n[c] || 0)} ${c === EIGEN ? 'kaarten' : 'woorden'}</small></span>${schakel('cats', c, P.cats.includes(c))}</label>`).join('')}</div><p>Hoe moeilijk de woorden zijn, kies je op het beginscherm.</p></div><p class="tel" role="status"></p>`;
  telWoorden();
};
const telWoorden = () => { const n = woorden(P.cats, P.niveau).length; $('woordvel').querySelector('.tel').textContent = n ? `${telt(n)} woorden doen mee` : 'Geen woorden. Zet een categorie aan.'; };
const tekenEigen = () => {
  $('elijst').innerHTML = P.eigen.length ? `<h3>Jullie kaarten</h3><div class="lijst">${P.eigen.map((k, i) => `<div class="rij"><span>${h(k.t)}<small>${jaartal(k.y)}${k.d ? ', ' + h(k.d) : ''}</small></span><button type="button" class="weg" data-a="eweg" data-i="${i}" aria-label="${h(k.t)} verwijderen">${ic('kruis', 'st')}</button></div>`).join('')}</div>` : '';
};
let bevestig = null;
const vraagje = (titel, tekst, ja, nee, doe) => { $('vraag-k').textContent = titel; $('vraag-p').textContent = tekst; $('vraag-ja').textContent = ja; $('vraag-nee').textContent = nee; bevestig = doe; $('vraag').showModal(); };

/* Tekenen */
const kleur = t => { ['--a', '--b', '--c', '--d'].forEach((v, i) => html.style.setProperty(v, t[i])); document.querySelector('meta[name=theme-color]').content = t[0]; };
let getekend = false;
const teken = nieuw => {
  const doe = () => {
    app.className = (thuis ? 'thuis' : '') + (nieuw ? ' vers' : '') + (!thuis && S.scherm === 'uitleg' && !S.pauze && S.over <= 5000 ? ' ratel' : ''); app.dataset.s = thuis ? 'huis' : S.scherm;
    app.innerHTML = thuis ? huis() : T[S.scherm]();
    kleur(thuis ? THUIS : TINT[(S.scherm === 'winst' ? winnaar() : actief()).k]);
    if (!thuis && S.scherm === 'klaar') { hoek = 0; draait = false; wielAan(); }
    if (nieuw) { scrollTo(0, 0); app.querySelector('[tabindex="-1"]')?.focus({preventScroll: true}); if (!kalm.matches) opvallend(); }
  };
  html.classList.toggle('terug', thuis);
  if (nieuw && getekend && document.startViewTransition && !kalm.matches && !document.hidden) { const v = document.startViewTransition(doe); v.ready.catch(() => {}); v.finished.catch(() => {}); } else doe();
  if (!getekend) app.querySelector('.held > div')?.classList.add('hallo');
  getekend = true; bewaar(); lus ||= requestAnimationFrame(tik);
  if (thuis) ververs();
};
// Eén keer per scherm: het jaartal loopt op en bij winst valt er confetti
const opvallend = () => {
  if (thuis) return;
  const g = S.scherm === 'jaar' && $('getal');
  if (g && S.nu.y > 0) {
    const y = S.nu.y, t0 = performance.now(), van = y - 40;
    g.setAttribute('role', 'img'); g.setAttribute('aria-label', y);
    const loop = nu => { const p = Math.min(1, Math.max(0, (nu - t0) / 900)); g.textContent = Math.round(van + (y - van) * (1 - (1 - p) ** 3)); if (p < 1 && g.isConnected) requestAnimationFrame(loop); };
    g.textContent = van; requestAnimationFrame(loop);
  }
  if (S.scherm === 'winst') {
    const f = $('feest'), kl = TINT.map(t => t[2]);
    f.innerHTML = Array.from({length: 70}, (_, i) => `<i style="left:${Math.random() * 100}%;background:${kl[i % 6]}"></i>`).join('');
    [...f.children].forEach(x => x.animate([{transform: 'none'}, {transform: `translate(${Math.random() * 160 - 80}px,${innerHeight + 60}px) rotate(${Math.random() * 1400 - 700}deg)`}], {duration: 2200 + Math.random() * 2200, delay: Math.random() * 900, easing: 'cubic-bezier(.3,.1,.7,1)', fill: 'forwards'}));
    setTimeout(() => f.textContent = '', 5600);
  }
};

/* De tijd loopt mee met het beeldscherm */
let lus = 0, vorige = -1;
const tik = () => {
  lus = 0;
  if (thuis || !loopt() || S.pauze) return;
  const vol = S.sec * 1000, telde = S.over > vol;
  S.over = Math.max(0, S.eind - Date.now());
  if (telde && S.over <= vol) { toon(1040, .15); tril(40); return teken(); }
  if (S.over > vol) { const e = $('af'), n = Math.ceil((S.over - vol) / 1000); if (e && e.textContent !== '' + n) { e.textContent = n; toon(620, .06, .1); } }
  else {
    const n = Math.ceil(S.over / 1000);
    $('ring')?.setAttribute('stroke-dasharray', S.over / S.sec / 10 + ' 200');
    if (n !== vorige) { vorige = n; if ($('tel')) $('tel').textContent = n; app.classList.toggle('ratel', n <= 5 && S.scherm === 'uitleg'); if (n <= 5 && n > 0) { toon(n % 2 ? 900 : 760, .05, .14, 'square'); tril(12); } }
    if (!S.over) return stopUitleg();
  }
  lus = requestAnimationFrame(tik);
};

/* Knoppen */
const open = id => { leesOpzet(); $(id).showModal(); $(id).querySelector('.vin').scrollTop = 0; };
const A = {
  draai: () => draai(), gekozen, begin, verder, hervat, leggen: naarLeggen, vast: () => S.plek !== null && legVast(), volgende, team: volgendTeam,
  pauze: () => { pauze(); teken(); }, goed: () => klaarMet(true), pas: () => S.passen && klaarMet(false), lang: () => { S.lang = true; teken(); },
  nieuw: () => S && S.scherm !== 'winst' ? vraagje('Nieuw spel beginnen?', 'Het spel dat nog loopt, stopt dan.', 'Nieuw spel', 'Annuleren', start) : start(),
  stop: () => { stil(); vraagje('Stoppen met spelen?', 'Het spel wordt bewaard. Je kunt later verder spelen.', 'Naar het beginscherm', 'Doorspelen', () => { wakker(false); thuis = true; teken(true); }); },
  ja: () => { $('vraag').close(); bevestig?.(); },
  naarhuis: () => { S = null; thuis = true; teken(true); },
  revanche: () => { P.namen = S.teams.map(t => t.n); thuis = true; teken(); start(); },
  wissel: i => { const p = S.praat[i]; if (!p.ok && S.praat.filter(x => x.ok).length >= MAX) return; p.ok = !p.ok; tril(8); teken(); app.querySelectorAll('.lijst button')[i].focus({preventScroll: true}); },
  kiesk: i => { if (S.kies.includes(i)) S.kies = S.kies.filter(x => x !== i); else if (S.kies.length < LEG) S.kies.push(i); else return; tril(8); teken(); app.querySelectorAll('.lijst button')[i].focus({preventScroll: true}); },
  plek: i => { S.plek = i; tril(8); teken(); $('gat' + i).focus({preventScroll: true}); },
  gd: i => { kiesJaar(S.nu, !!i); S.plek = null; tril(8); teken(); },
  speel: () => speel(S.nu), naarleg: () => { stil(); S.scherm = 'leg'; teken(true); }, terugqr: () => { S.scherm = 'luister'; teken(true); },
  ruil: () => { const t = S.teams[S.beurt], n = trek('muziek'); if (!n) return; stil(); if (!S.stuk) t.ster--; S.stuk = false; S.nu = n; teken(true); },
  ster: () => { S.ster = !S.ster; S.teams[S.beurt].ster += S.ster ? 1 : -1; if (S.ster) raak(); teken(); app.querySelector('.ster').focus({preventScroll: true}); },
  kapen: () => { S.scherm = 'leg'; teken(true); },
  erbij: () => { leesOpzet(); P.namen.push(NAMEN.find(n => !P.namen.includes(n)) || 'Team ' + (P.namen.length + 1)); teken(); $('team' + (P.namen.length - 1)).select(); },
  weg: i => { leesOpzet(); P.namen.splice(i, 1); teken(); },
  bel: (i, b) => { b.classList.remove('hallo'); void b.offsetWidth; b.classList.add('hallo'); for (let j = 0; j < 8; j++) toon(j % 2 ? 1480 : 1180, .06, .08, 'square', j * .07); tril(30); },
  regels: () => open('regels'), installeer: () => open('installeer'), woorden: () => { leesOpzet(); tekenWoorden(); open('woorden'); }, muziek: () => { tekenMuziek(); open('muziek'); }, eigen: () => { tekenEigen(); open('eigen'); },
  eweg: i => { P.eigen.splice(i, 1); tekenEigen(); bewaar(); },
  alles: (i, b) => { const w = b.dataset.w; P[w] = P[w].length ? [] : w === 'zonder' ? GENRES.slice() : TIJDEN.map(t => t[0]); for (const x of $('muziekvel').querySelectorAll(`[name=${w}]`)) x.checked = !P[w].length; telMuziek(); bewaar(); },
  installeerNu: async () => { $('installeer').close(); try { await installatie.prompt(); } catch {} },
  dicht: (i, b) => b.closest('dialog').close()
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) A[b.dataset.a](+b.dataset.i, b, e); });
document.addEventListener('change', e => {
  const {name, value, checked} = e.target;
  if (name === 'zonder' || name === 'tijdUit') { P[name] = checked ? P[name].filter(x => x !== value) : [...P[name], value]; telMuziek(); }
  else if (name === 'grof') { P.grof = checked; telMuziek(); }
  else if (name === 'cats') { P.cats = CATS.filter(c => c === value ? checked : P.cats.includes(c)); telWoorden(); }
  else return;
  bewaar();
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id !== 'eform') return document.activeElement?.blur();
  const t = $('e-t').value.trim(), y = Math.trunc(+$('e-y').value); if (!t || !y) return;
  P.eigen = P.eigen.filter(k => k.t !== t); P.eigen.unshift({t, d: $('e-d').value.trim(), y});
  if (!P.cats.includes(EIGEN)) P.cats.push(EIGEN);
  e.target.reset(); tekenEigen(); bewaar(); $('e-t').focus();
});
app.addEventListener('input', () => { if (thuis) { leesOpzet(); if (fout) { fout = ''; app.querySelector('.foutje')?.remove(); } bewaar(); } });
app.addEventListener('change', e => { if (thuis && e.target.name === 'niveau') app.querySelector('[data-a=woorden] .waarde').textContent = telt(woorden(P.cats, P.niveau).length); });
addEventListener('scroll', () => { const p = app.querySelector('.plak'); p?.classList.toggle('vast', p.getBoundingClientRect().top <= 0); }, {passive: true});
// Een bewaard spel kan op het luisterscherm staan voordat de QR-maker is geladen
document.querySelector('[src="qrcode.js"]').addEventListener('load', () => { if (!thuis && S.scherm === 'luister') teken(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (!thuis && loopt() && !S.pauze) { pauze(); teken(); } }
  else if (thuis) werker?.update().catch(() => {});
});
// Een scherm van onderen sluit je met Klaar, door ernaast te tikken of door het omlaag te vegen
for (const d of document.querySelectorAll('dialog')) {
  const k = d.querySelector('.vkop'); let van = null, t0 = 0;
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => { d.style.translate = ''; if (thuis && d.id !== 'vraag') { fout = ''; teken(); } });
  k.addEventListener('pointerdown', e => { if (e.target.closest('button') || innerWidth >= 700) return; van = e.clientY; t0 = e.timeStamp; k.setPointerCapture(e.pointerId); d.style.transition = 'none'; });
  k.addEventListener('pointermove', e => { if (van !== null) d.style.translate = `0 ${Math.max(0, e.clientY - van)}px`; });
  const los = e => { if (van === null) return; const dy = e.clientY - van; van = null; d.style.transition = ''; if (dy > 110 || dy > 24 && dy / (e.timeStamp - t0) > .5) d.close(); d.style.translate = ''; };
  k.addEventListener('pointerup', los); k.addEventListener('pointercancel', los);
}
$('rondelijst').innerHTML = SOORTEN.map(x => `<div class="rij">${tegel(RONDES[x].ic, RONDES[x].kl)}<span><b>${RONDES[x].n}</b><small>${RONDES[x].kort}</small></span></div>`).join('');

/* Installeren, offline werken en een opstartscherm voor de iPhone */
let installatie = null, werker = null, vers = false;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installatie = e; $('installeerknop').hidden = false; $('stappen-iphone').hidden = $('stappen-android').hidden = true; });
if (/Android/.test(navigator.userAgent)) { $('stappen-iphone').hidden = true; $('stappen-android').hidden = false; }
// Staat er een nieuwe versie klaar? Dan pas herladen op het beginscherm, nooit midden in een spel.
const ververs = () => { if (vers && !document.querySelector('dialog[open]') && document.activeElement?.tagName !== 'INPUT') { vers = false; location.reload(); } };
if (!ingesloten && 'serviceWorker' in navigator) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) { vers = true; if (thuis) ververs(); } });
  navigator.serviceWorker.register('sw.js').then(r => werker = r, () => {});
}
const opstartscherm = () => {
  const b = Math.min(screen.width, screen.height), l = Math.max(screen.width, screen.height), d = devicePixelRatio, c = document.createElement('canvas'), x = c.getContext('2d'), p = new Image();
  c.width = b * d; c.height = l * d;
  const g = x.createLinearGradient(0, 0, 0, c.height); g.addColorStop(0, THUIS[0]); g.addColorStop(.62, THUIS[1]); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height);
  p.onload = () => {
    const m = 132 * d; x.save(); x.beginPath(); x.roundRect((c.width - m) / 2, (c.height - m) / 2, m, m, m * .225); x.clip(); x.drawImage(p, (c.width - m) / 2, (c.height - m) / 2, m, m); x.restore();
    const e = document.createElement('link'); e.rel = 'apple-touch-startup-image'; e.media = `(device-width:${b}px) and (device-height:${l}px) and (orientation:portrait)`; e.href = c.toDataURL('image/jpeg', .85); document.head.append(e);
  };
  p.src = 'icon-512.png';
};
if (appel && !ingesloten && !losseApp) setTimeout(opstartscherm, 1200);

const boot = d => {
  let o = null; try { o = JSON.parse(localStorage.getItem(SLEUTEL)); } catch {}
  try { zet(d?.P ? d : o); teken(); } catch { S = null; thuis = true; teken(); } // een beschadigd bewaard spel mag de app niet blokkeren
};
const hot = window.claude?.hot;
hot?.snapshot(() => { if (thuis) leesOpzet(); return pak(); });
if (hot?.ready) hot.ready(boot); else boot(hot?.data);
}
