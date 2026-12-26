// Porównania w skali: jak wysoki, jak długi, jak głęboki. Każdy rysunek ma podpis z liczbą, więc działa też bez kolorów.

const T = '#2b2320', R = '#e58baa', RC = '#c9527b', Z = '#6e9f4e', K = '#fbf4ec', N = '#8cc4d8', Y = '#f2c14e', B = '#b98549', SZ = '#cfc6d2', CZCIONKA = 'font-family="\'Baloo 2\', sans-serif"';
const { max, min, round } = Math, liczba = (x) => x.toLocaleString('pl-PL'), f = (x) => +x.toFixed(1), esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
/** Kreska ma na ekranie zawsze tę samą grubość, choć kształt jest pomniejszony. */
const kr = (g = 2) => `stroke="${T}" stroke-width="${g}" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"`;
const napis = (x, y, t, { r = 15, k = 'middle', g = 700, b = T, tlo = '' } = {}) => `<text x="${f(x)}" y="${f(y)}" ${CZCIONKA} font-size="${f(r)}" font-weight="${g}" text-anchor="${k}" fill="${b}"${tlo ? ` stroke="${tlo}" stroke-width="4" paint-order="stroke" stroke-linejoin="round"` : ''}>${esc(t)}</text>`;
const szerNapisu = (t, r) => [...String(t)].reduce((s, z) => s + (/\p{Extended_Pictographic}/u.test(z) ? 1.25 : /[ilIj.,:! ]/.test(z) ? .3 : /[mwMW]/.test(z) ? .82 : /[A-ZŁŚŻ]/.test(z) ? .64 : .54), 0) * r;

/** Maleńki rysunek dostaje cieńszą kreskę, bo inaczej z żyrafy obok sekwoi zostaje czarna kropka. */
const cienko = (r, px) => { const g = max(.3, min(1, px / 46)); return g === 1 ? r : r.replace(/stroke-width="([\d.]+)"/g, (_, x) => `stroke-width="${f(x * g + .04)}"`); };

/** Sylwetki stoją na linii y = 0, rosną w górę (ujemne y) i mają 100 jednostek wysokości. s: szerokość, x0: lewy brzeg. */
const STOJA = {
  eiffel: { s: 40, r: `<path d="M-19 0C-11-20-5.500-42-3.600-66L-1.700-93 0-100 1.700-93 3.600-66C5.500-42 11-20 19 0H11C8-13-8-13-11 0Z" fill="${B}" ${kr()}/><path d="M-10.500-21H10.500M-6.400-41H6.400M-3.200-68H3.200" ${kr()}/><path d="M-13-9L8-34M13-9L-8-34M-6-44L4.500-62M6-44L-4.500-62" fill="none" ${kr(1)} opacity=".55"/>` },
  burdz: { s: 32, r: `<path d="M-15 0V-20H-11.500V-37H-8.500V-52H-6V-66H-3.800V-78H-1.500L0-100 1.500-78H2.800V-72H5V-59H7.500V-45H10V-29H13V-12H15V0Z" fill="${N}" ${kr()}/><path d="M-5-2V-50M0-2V-76M5-2V-44" ${kr(1)} opacity=".45"/>` },
  pkin: { s: 62, r: `<path d="M-30 0V-15H-19V-22H-10V-57H-7V-65H-4.500V-73L-1.600-79 0-100 1.600-79 4.500-73V-65H7V-57H10V-22H19V-15H30V0Z" fill="#e2b983" ${kr()}/><path d="M-5-24V-55M0-24V-55M5-24V-55M-24-4H-14M24-4H14" ${kr(1)} opacity=".5"/><circle cy="-61" r="2.200" fill="${K}" ${kr(1)}/>` },
  varso: { s: 24, r: `<path d="M-10 0V-64L-4-73H3V-100H4V-73H5L10-52V0Z" fill="#a9cfc6" ${kr()}/><path d="M-6-3V-62M-1-3V-70M4-3V-70M-10-20H10M-10-40H10" ${kr(1)} opacity=".45"/>` },
  sekwoja: { s: 30, r: `<path d="M-3.500 0L-1.200-90H1.200L3.500 0Z" fill="#b5653a" ${kr()}/><path d="M0-100C5-93 6-86 4-82 10-78 10-70 7-67 13-62 13-53 9-50 14-44 13-36 6-35 2-33-3-33-7-35-14-37-14-45-9-50-14-54-13-63-7-67-11-71-9-78-4-82-6-87-5-93 0-100Z" fill="${Z}" ${kr()}/>` },
  blok: { s: 78, r: `<path d="M-38 0V-100H38V0Z" fill="#f3c9b2" ${kr()}/><g fill="${K}" ${kr(.8)}>${Array.from({ length: 10 }, (_, i) => [-29, -11, 7, 23].map((x) => `<path d="M${x}-${17 + i * 8.300}h6.500v4.200h-6.500z"/>`).join('')).join('')}</g><path d="M-6 0V-9H4V0" fill="${B}" ${kr(1)}/>` },
  zyrafa: { s: 64, r: `<path d="M-26-46C-30-40-29-32-31-27" fill="none" ${kr()}/><path d="M-25 0L-24-38C-29-50-22-57-10-57-2-57 5-58 9-63L20-88C21-95 27-97 31-93L39-87C41-84 39-81 35-82L28-82 17-50C15-45 13-42 13-38L14 0H9L6-34H-13L-15 0H-20L-19-33-21 0Z" fill="${Y}" ${kr()}/><path d="M24-93L22-100M28-94L28-100" ${kr()}/><g fill="#a5602b"><path d="M-20-50l6-2 2 5-6 3zM-9-53l7 0 0 6-7 1zM1-53l6-3 2 6-6 3zM-15-42l6-1 1 5-6 1zM-4-44l7-1 0 6-6 0zM12-60l5-5 2 5-4 4zM17-72l4-5 2 4-4 5zM22-83l3-3 2 3-3 4zM7-42l4-1 0 5-4 0z"/></g><circle cx="31" cy="-89" r="1.500" fill="${T}"/>` },
  slon: { s: 132, x0: -64, r: `<path d="M-60-62C-66-50-65-38-62-30" fill="none" ${kr()}/><path d="M-60-58C-62-86-34-98-2-95 10-104 40-103 49-84 56-68 53-44 58-26 60-15 68-14 67-20 71-8 54-4 50-19 45-36 43-46 39-52 34-46 29-43 25-42L25 0H8L7-33C-4-30-14-30-22-33L-23 0H-42L-43-36C-53-40-59-48-60-58Z" fill="${SZ}" ${kr()}/><path d="M37-50C41-40 48-37 54-39 47-34 36-37 33-46Z" fill="${K}" ${kr(1.500)}/><path d="M6-88C24-95 34-74 22-49 8-48-4-74 6-88Z" fill="#b8adbd" ${kr()}/><circle cx="37" cy="-79" r="2.600" fill="${T}"/><path d="M-39 0v-5M-31 0v-5M11 0v-5M19 0v-5" ${kr(1)}/>` },
  dziecko: { s: 46, r: `<path d="M-9 0V-28H-12L-20-44C-21-54-13-60 0-60S21-54 20-44L12-28H9V0H1V-22H-1V0Z" fill="${R}" ${kr()}/><circle cy="-80" r="20" fill="#f6d3b8" ${kr()}/><path d="M-19-84C-17-104 17-104 19-84 8-92-6-93-19-84Z" fill="#7a4a2b" ${kr()}/><circle cx="-7" cy="-79" r="2.200" fill="${T}"/><circle cx="7" cy="-79" r="2.200" fill="${T}"/><path d="M-6-71Q0-66 6-71" fill="none" ${kr(1.500)}/>` },
  dorosly: { s: 36, r: `<path d="M-9 0V-42H-12L-17-66C-17-73-11-76 0-76S17-73 17-66L12-42H9V0H1V-36H-1V0Z" fill="${N}" ${kr()}/><circle cy="-88" r="12" fill="#f6d3b8" ${kr()}/><path d="M-12-90C-10-103 10-103 12-90 5-95-4-96-12-90Z" fill="#4a3428" ${kr()}/><circle cx="-4" cy="-87" r="1.300" fill="${T}"/><circle cx="4" cy="-87" r="1.300" fill="${T}"/>` },
  strus: { s: 62, r: `<path d="M-6-34L-3-17-6 0H2M6-36L9-18 6 0H14" fill="none" ${kr(3.500)}/><path d="M10-50C18-60 12-74 15-90" fill="none" ${kr(8)}/><path d="M10-50C18-60 12-74 15-90" fill="none" stroke="#f0b9a4" stroke-width="4.500" stroke-linecap="round" vector-effect="non-scaling-stroke"/><path d="M12-94C14-101 24-101 25-94L33-91 25-89C21-87 13-87 12-94Z" fill="#f0b9a4" ${kr()}/><circle cx="20" cy="-95" r="1.600" fill="${T}"/><path d="M-27-54C-25-66-4-68 8-60 20-52 16-37 2-34-12-32-24-40-27-54Z" fill="#4a3b36" ${kr()}/><path d="M-27-54C-34-58-34-48-29-47-34-43-29-38-23-42Z" fill="${K}" ${kr()}/><path d="M-14-54C-8-46 2-44 9-48" fill="none" stroke="${K}" stroke-width="1.500" stroke-linecap="round" vector-effect="non-scaling-stroke"/>` },
};
/** Te leżą: 100 jednostek długości od lewej (x = 0), linia ziemi to y = 0. w: wysokość, d: ile płetwa wystaje w dół. */
const LEZA = {
  pletwal: { w: 25, d: 3, r: `<path d="M0-10C2-20 22-24 50-21 72-19 82-14 90-15 90-20 95-25 100-25 99-20 98-17 96-14 99-13 100-10 100-6 95-6 91-9 89-11 74-6 58-1 36 0 14 1 1-2 0-10Z" fill="#7fb0d0" ${kr()}/><path d="M1-8C14-4 30-4 44-9 40-3 38 0 36 0 14 1 2-1 1-8Z" fill="#dcebf3" ${kr(1)}/><path d="M9-3.500C18-1.500 28-2 36-4M14-1.200C20 0 28 0 34-1.800" fill="none" ${kr(1)} opacity=".6"/><path d="M30-7C34-2 40 2 47 3 46-2 42-7 38-9Z" fill="#5f93b5" ${kr()}/><circle cx="13" cy="-11" r="1.100" fill="${T}"/>` },
  rekin: { w: 27, d: 3, r: `<path d="M0-9C3-18 24-22 48-18L56-27C60-27 60-21 62-16 74-13 84-12 90-13 90-20 94-26 99-27 98-19 97-14 94-10 97-7 98-3 97 0 92-2 89-6 88-9 72-5 52-1 30-1 12-1-1-3 0-9Z" fill="#7d93a8" ${kr()}/><path d="M30-4C34 1 42 3 48 3 46-3 41-7 37-8Z" fill="#64798e" ${kr()}/><g fill="${K}"><circle cx="18" cy="-14" r="1"/><circle cx="25" cy="-11" r="1"/><circle cx="25" cy="-17" r="1"/><circle cx="33" cy="-15" r="1"/><circle cx="41" cy="-12" r="1"/><circle cx="42" cy="-17" r="1"/><circle cx="50" cy="-14" r="1"/><circle cx="51" cy="-9" r="1"/><circle cx="59" cy="-12" r="1"/><circle cx="68" cy="-11" r="1"/><circle cx="77" cy="-10" r="1"/></g><path d="M1-7H8" ${kr(1.500)}/><circle cx="8" cy="-11" r="1.100" fill="${T}"/>` },
  autobus: { w: 27, r: `<path d="M2-24Q2-27 5-27H94Q99-27 100-20V-6Q100-4 97-4H4Q0-4 0-8Z" fill="${Y}" ${kr()}/><path d="M6-22H84V-13H6ZM88-22H95Q97-18 97-13H88Z" fill="#dff0f5" ${kr(1.500)}/><path d="M20-22V-13M36-22V-13M52-22V-13M68-22V-13M0-9H100" ${kr(1)}/><circle cx="20" cy="-4" r="5" fill="${T}"/><circle cx="20" cy="-4" r="2" fill="${K}"/><circle cx="78" cy="-4" r="5" fill="${T}"/><circle cx="78" cy="-4" r="2" fill="${K}"/>` },
  slon: { w: 76, r: `<g transform="translate(48.500 0) scale(.75)">${STOJA.slon.r}</g>` },
};

const calosc = (W, H, w, opis) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(W)} ${f(H)}" width="${f(W)}" height="${f(H)}" role="img" aria-label="${esc(opis).replace(/"/g, '&quot;')}">${w}</svg>`;
const liczbaZ = (x, j) => liczba(x) + (j ? ' ' + j : ''), pismo = (W, H, na = 22) => max(13, min(23, W / na, H / (na * .46)));

const RYSUJ = {
  /** Stoją obok siebie na jednej ziemi. */
  wzrost({ l, j }, W, H) {
    const p = pismo(W, H), dol = H - p * 2.900, gora = p * .7, kol = l.map(([kto, m, n]) => ({ k: STOJA[kto], m, n })), naj = max(...l.map((x) => x[1]));
    const s = min((dol - gora) / naj, (W - p * 1.500) / kol.reduce((a, x) => a + max(x.k.s / 100 * x.m, 0), 0)), sz = kol.map((x) => max(x.k.s / 100 * x.m * s, szerNapisu(x.n, p) + p * .4)), wolne = max(0, (W - sz.reduce((a, b) => a + b)) / kol.length); let x = wolne / 2, w = `<path d="M0 ${f(dol)}H${f(W)}V${f(H)}H0Z" fill="#dcebc9"/><path d="M0 ${f(dol)}H${f(W)}" ${kr()}/>`;
    kol.forEach((k, i) => { const sr = x + sz[i] / 2, h = k.m * s; w += `<g transform="translate(${f(sr - ((k.k.x0 ?? -k.k.s / 2) + k.k.s / 2) * h / 100)} ${f(dol)}) scale(${(h / 100).toFixed(4)})">${cienko(k.k.r, h)}</g>` + napis(sr, dol + p * 1.150, k.n, { r: p }) + napis(sr, dol + p * 2.300, liczbaZ(k.m, j), { r: p * 1.080, g: 800, b: '#a63d63' }); x += sz[i] + wolne; });
    return w;
  },
  /** Leżą jedno pod drugim, od tej samej kreski. */
  dlugosc({ l, j }, W, H) {
    const p = pismo(W, H, 17), naj = max(...l.map(([, m, , ile = 1]) => m * ile)), wys = l.reduce((a, [k, m]) => a + (LEZA[k].w + (LEZA[k].d || 0)) / 100 * m, 0), s = min((W - 12) / naj, (H - l.length * p * 1.750 - 6) / wys); let y = 2, w = `<path d="M5 0V${f(H)}" ${kr(1.500)} stroke-dasharray="5 6" opacity=".5"/>`;
    for (const [k, m, n, ile = 1] of l) { y += LEZA[k].w / 100 * m * s; for (let i = 0; i < ile; i++) w += `<g transform="translate(${f(6 + i * m * s)} ${f(y)}) scale(${(m * s / 100).toFixed(4)})">${cienko(LEZA[k].r, m * s * .5)}</g>`; y += (LEZA[k].d || 0) / 100 * m * s; w += napis(12, y + p * 1.250, `${n}: ${liczbaZ(m * ile, j)}`, { r: p, k: 'start' }); y += p * 1.750; }
    return w;
  },
  gory({ l }, W, H) {
    const p = pismo(W, H), dol = H - p * 2.900, naj = max(...l.map((x) => x[1])), s = (dol - p * .8) / naj, kol = W / l.length, barwy = ['#b9a6c9', '#a9b8c9', '#a9c08f']; let w = '';
    l.forEach(([n, m], i) => { const x = kol * (i + .5), h = m * s, b = min(kol * .62, h * .72), q = (t) => f(dol - h * t); w += `<path d="M${f(x - b)} ${f(dol)}L${f(x - b * .52)} ${q(.5)} ${f(x - b * .4)} ${q(.56)} ${f(x)} ${q(1)} ${f(x + b * .3)} ${q(.66)} ${f(x + b * .42)} ${q(.6)} ${f(x + b)} ${f(dol)}Z" fill="${barwy[i % 3]}" ${kr()}/><path d="M${f(x - b * .24)} ${q(.735)}L${f(x)} ${q(1)} ${f(x + b * .21)} ${q(.762)} ${f(x + b * .1)} ${q(.8)} ${f(x + b * .02)} ${q(.72)} ${f(x - b * .1)} ${q(.8)}Z" fill="#fff" ${kr(1.500)}/>` + napis(x, dol + p * 1.150, n, { r: min(p, p * (kol - 4) / szerNapisu(n, p)) }) + napis(x, dol + p * 2.300, liczbaZ(m, 'm'), { r: p * 1.080, g: 800, b: '#a63d63' }); });
    return `<path d="M0 ${f(dol)}H${f(W)}V${f(H)}H0Z" fill="#dcebc9"/>` + w + `<path d="M0 ${f(dol)}H${f(W)}" ${kr()}/>`;
  },
  /** Zwykłe paski: kto szybszy, co dłuższe. Trzecie pole to napis zamiast dokładnej liczby: przy rzekach źródła się różnią. */
  pasy({ l, j }, W, H) {
    const ile = (x) => (x[2] ? `${x[2]} ${j}` : liczbaZ(x[1], j)), n = l.length, p = min(pismo(W, H, 16) * (n < 3 ? 1.200 : 1), H / (n * 2.900)), naj = max(...l.map((x) => x[1])), wiersz = min(H / n, p * 3.600), gora = (H - wiersz * n) / 2, licz = max(...l.map((x) => szerNapisu(ile(x), p * 1.080))) + 10, barwy = [RC, N, Y];
    return l.map((wpis, i) => { const [kto, x] = wpis, y = gora + i * wiersz, d = max(10, (W - licz - 4) * x / naj), gr = wiersz * .4; return napis(3, y + p * 1.050, kto, { r: p, k: 'start' }) + `<rect x="2" y="${f(y + p * 1.450)}" width="${f(d)}" height="${f(gr)}" rx="${f(min(gr / 2, d / 2))}" fill="${barwy[i % 3]}" ${kr()}/>` + napis(d + 9, y + p * 1.450 + gr / 2 + p * .38, ile(wpis), { r: p * 1.080, k: 'start', g: 800 }); }).join('');
  },
  /** Kule obok siebie: planety. */
  kule({ l }, W, H) {
    const p = pismo(W, H), naj = max(...l.map((x) => x[1])), m = min(H - p * 2.200, (W - 18) / l.reduce((a, x) => a + x[1] / naj, 0) - 8), wyg = { Jowisz: ['#e8c9a0', '#c98f5d'], Ziemia: ['#8cc4d8', Z], Merkury: ['#c4bcb2', '#9b9288'] }; let x = (W - l.reduce((a, q) => a + max(m * q[1] / naj, szerNapisu(q[0], p)), 0) - (l.length - 1) * 18) / 2, w = '';
    for (const [n, d] of l) {
      const r = m * d / naj / 2, sz = max(2 * r, szerNapisu(n, p)), cx = x + sz / 2, cy = H - p * 1.700 - r, [a, b] = wyg[n] || [N, Z], id = 'k' + n.length + round(r);
      const wnetrze = n === 'Jowisz' ? [-.62, -.3, .06, .4, .7].map((t, i) => `<rect x="${f(cx - r)}" y="${f(cy + r * t)}" width="${f(2 * r)}" height="${f(r * (i % 2 ? .13 : .19))}" fill="${b}" opacity=".75"/>`).join('') + `<ellipse cx="${f(cx + r * .38)}" cy="${f(cy + r * .36)}" rx="${f(r * .2)}" ry="${f(r * .12)}" fill="#c2543f" ${kr(1)}/>` : n === 'Ziemia' ? `<g transform="translate(${f(cx)} ${f(cy)}) scale(${(r / 100).toFixed(4)})"><path d="M-34-22C-26-36-6-38 10-32L24-30 34-12 50-8C48 6 34 14 32 32 28 48 18 66 8 68-2 62-4 44-6 28-10 14-28 16-38 4-44-6-42-14-34-22Z" fill="${b}" ${r > 14 ? kr(1) : ''}/><path d="M-30-40C-34-54-18-58-16-72-8-86 14-92 40-84 64-74 84-54 92-34L78-26 60-34 44-22 34-34 18-40 4-36-6-46-18-38Z" fill="${b}" ${r > 14 ? kr(1) : ''}/><path d="M-100 0C-84-6-70 6-66 18-70 36-82 46-90 60L-110 40Z" fill="${b}" ${r > 14 ? kr(1) : ''}/><path d="M-60 90C-30 78 30 78 60 90L40 110H-40Z" fill="#fff" ${r > 14 ? kr(1) : ''}/></g>` : `<circle cx="${f(cx - r * .3)}" cy="${f(cy - r * .25)}" r="${f(r * .2)}" fill="${b}"/><circle cx="${f(cx + r * .35)}" cy="${f(cy + r * .3)}" r="${f(r * .26)}" fill="${b}"/>`;
      w += `<clipPath id="${id}"><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}"/></clipPath><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${a}"/><g clip-path="url(#${id})">${wnetrze}</g><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="none" ${kr()}/>` + napis(cx, H - p * .4, n, { r: p }); x += sz + 18;
    }
    return w;
  },
  /** Słupek kończy się przy pierwszym z listy, czyli przy rekordzie, o którym mowa. */
  termometr({ l }, W, H) {
    const p = pismo(W, H), ile = [...l].sort((a, b) => b[1] - a[1]), tu = l[0][1], barwa = tu > 0 ? RC : '#3f8fb5', gora = p * 1.200, dol = H - p * 2.600, y = (t) => gora + (65 - t) / 165 * (dol - gora), sz = 18, x = max(p * 2, min(W * .3, W / 2 - 60)); let w = `<rect x="${f(x - sz / 2)}" y="${f(gora - 8)}" width="${sz}" height="${f(dol - gora + 16)}" rx="9" fill="#fff" ${kr()}/><rect x="${f(x - 4)}" y="${f(y(tu))}" width="8" height="${f(dol - y(tu) + 14)}" rx="4" fill="${barwa}"/><circle cx="${f(x)}" cy="${f(dol + 16)}" r="17" fill="${barwa}" ${kr()}/>`;
    w += `<path d="M${f(x - sz / 2 - 7)} ${f(y(0))}h${sz + 14}" ${kr(1.500)}/>` + napis(x - sz / 2 - 11, y(0) + p * .34, '0', { r: p * .92, k: 'end' });
    for (const [n, t] of ile) w += `<path d="M${f(x + sz / 2 + 2)} ${f(y(t))}h16" ${kr(2.500)}/>` + napis(x + sz / 2 + 24, y(t) + p * .1, `${t > 0 ? '+' : '−'}${Math.abs(t)}°C`, { r: p * 1.150, k: 'start', g: 800, b: t > 0 ? '#a63d63' : '#22647c' }) + napis(x + sz / 2 + 24, y(t) + p * 1.150, n, { r: p * .95, k: 'start' });
    return w;
  },
  /** Najwyższy most świata: od jezdni do rzeki 625 m, a w środku dwie wieże Eiffla po 330 m, wszystko w jednej skali. */
  most(e, W, H) {
    const p = pismo(W, H), woda = H - 10, jezdnia = max(H * .2, p * 2.200), s = (woda - jezdnia) / 625, h = 330 * s, x = W * .44, br = min(W * .15, 74), wh = h / 100, pyl = jezdnia * .82;
    const sciana = (l) => `<path d="${l ? `M0 ${f(jezdnia + 3)}H${f(br)}L${f(br * 1.180)} ${f(H * .42)} ${f(br * 1.050)} ${f(H * .56)} ${f(br * 1.500)} ${f(H * .74)} ${f(br * 1.420)} ${f(H * .86)} ${f(br * 1.900)} ${f(H)}H0Z` : `M${f(W)} ${f(jezdnia + 3)}H${f(W - br)}L${f(W - br * 1.250)} ${f(H * .38)} ${f(W - br * 1.080)} ${f(H * .6)} ${f(W - br * 1.450)} ${f(H * .7)} ${f(W - br * 1.500)} ${f(H * .88)} ${f(W - br * 2)} ${f(H)}H${f(W)}Z`}" fill="#c9b48f" ${kr()}/>`;
    const liny = Array.from({ length: 13 }, (_, i) => { const t = (i + 1) / 14, a = br + (W - 2 * br) * t, y = jezdnia - pyl + 4 * pyl * .86 * t * (1 - t); return `M${f(a)} ${f(y)}V${f(jezdnia)}`; }).join('');
    return `<rect width="${f(W)}" height="${f(H)}" fill="#e6f3f6"/><path d="M0 ${f(H * .5)}Q${f(W * .25)} ${f(H * .3)} ${f(W * .5)} ${f(H * .5)}T${f(W)} ${f(H * .42)}V${f(H)}H0Z" fill="#cfe2cf"/>` + sciana(1) + sciana(0) + `<path d="M${f(br * 1.700)} ${f(woda - 4)}Q${f(W * .35)} ${f(woda - 9)} ${f(W * .5)} ${f(woda - 4)}T${f(W - br * 1.800)} ${f(woda - 4)}V${f(H)}H${f(br * 1.700)}Z" fill="${N}" ${kr(1.500)}/>`
      + `<g transform="translate(${f(x)} ${f(woda)}) scale(${wh.toFixed(4)})">${STOJA.eiffel.r}</g><g transform="translate(${f(x)} ${f(woda - h)}) scale(${wh.toFixed(4)})">${STOJA.eiffel.r}</g>`
      + `<path d="M0 ${f(jezdnia - pyl * .3)}L${f(br)} ${f(jezdnia - pyl)}Q${f(W / 2)} ${f(jezdnia + pyl * .72)} ${f(W - br)} ${f(jezdnia - pyl)}L${f(W)} ${f(jezdnia - pyl * .3)}" fill="none" ${kr(2.500)}/><path d="${liny}" ${kr(1)}/><path d="M${f(br)} ${f(jezdnia + 3)}V${f(jezdnia - pyl - 4)}M${f(W - br)} ${f(jezdnia + 3)}V${f(jezdnia - pyl - 4)}" stroke="${RC}" stroke-width="7" stroke-linecap="round"/><rect x="-2" y="${f(jezdnia - 3)}" width="${f(W + 4)}" height="6" fill="${T}"/>`
      + [.3, .37, .66].map((t, i) => `<g transform="translate(${f(W * t)} ${f(jezdnia - 3)})"><path d="M-7 0V-4L-4-4-2-8H3L5-4H7V0Z" fill="${[Y, RC, K][i]}" ${kr(1)}/></g>`).join('')
      + `<path d="M${f(W - br * 1.900)} ${f(jezdnia + 6)}V${f(woda - 6)}m-5-9l5 9 5-9M${f(W - br * 1.900 - 5)} ${f(jezdnia + 15)}l5-9 5 9" fill="none" ${kr(2)}/>` + napis(W - br * 2.050, jezdnia + (woda - jezdnia) * .27, '625 m', { r: p * 1.200, k: 'end', g: 800, b: '#a63d63', tlo: '#fff' })
      + [1, 0].map((i) => napis(x - h * .13 - 4, woda - h * (i + .42), '330 m', { r: p, k: 'end', tlo: '#fff' })).join('');
  },
  /** Mount Everest wstawiony do Rowu Mariańskiego. */
  glebia(e, W, H) {
    const p = pismo(W, H), gora = p * 1.900, dol = H - p * .6, s = (dol - gora) / 10.930, h = 8.849 * s, x = W * .46, b = min(h * .5, W * .26), q = (t) => f(dol - h * t);
    return `<rect width="${f(W)}" height="${f(H)}" fill="#eaf6f8"/><rect y="${f(gora)}" width="${f(W)}" height="${f(H - gora)}" fill="#7fbdd2"/><path d="M0 ${f(gora)}q${f(W / 16)}-7 ${f(W / 8)} 0t${f(W / 8)} 0 ${f(W / 8)} 0 ${f(W / 8)} 0 ${f(W / 8)} 0 ${f(W / 8)} 0 ${f(W / 8)} 0 ${f(W / 8)} 0V${f(gora + 8)}H0Z" fill="#7fbdd2" ${kr(1.500)}/>`
      + `<path d="M0 ${f(gora + (dol - gora) * .4)}L${f(W * .1)} ${f(gora + (dol - gora) * .47)} ${f(x - b * 1.050)} ${f(dol)}H${f(x + b * 1.050)}L${f(W * .86)} ${f(gora + (dol - gora) * .5)} ${f(W)} ${f(gora + (dol - gora) * .43)}V${f(H)}H0Z" fill="#a58a63" ${kr()}/>`
      + `<path d="M${f(x - b)} ${f(dol)}L${f(x - b * .5)} ${q(.52)} ${f(x - b * .4)} ${q(.57)} ${f(x)} ${q(1)} ${f(x + b * .3)} ${q(.66)} ${f(x + b * .42)} ${q(.6)} ${f(x + b)} ${f(dol)}Z" fill="#cdbbdc" ${kr()}/><path d="M${f(x - b * .24)} ${q(.735)}L${f(x)} ${q(1)} ${f(x + b * .21)} ${q(.762)} ${f(x + b * .1)} ${q(.8)} ${f(x + b * .02)} ${q(.72)} ${f(x - b * .1)} ${q(.8)}Z" fill="#fff" ${kr(1.500)}/>`
      + `<g transform="translate(${f(W * .2)} ${f(gora - 1)})"><path d="M-24-9H24L17 3H-16Z" fill="${RC}" ${kr()}/><path d="M-8-9V-17H8V-9" fill="${K}" ${kr()}/></g>` + napis(x, dol - h * .2, 'Mount Everest', { r: min(p, p * b * 1.500 / szerNapisu('Mount Everest', p)), tlo: '#fff' }) + napis(x, dol - h * .2 + p * 1.150, '8849 m', { r: p, g: 800, tlo: '#fff' })
      + `<path d="M${f(W * .93)} ${f(gora + 4)}V${f(dol)}m-5-9l5 9 5-9" fill="none" ${kr(2)}/>` + napis(W * .93 - 9, gora + p * 2.100, 'prawie 11 km', { r: p * 1.100, k: 'end', g: 800, tlo: '#fff' }) + napis(W * .93 - 9, gora + p * 3.300, 'pod wodą', { r: p, k: 'end', tlo: '#fff' });
  },
};
/** Najlepsze proporcje rysunku (szerokość do wysokości); klient mieści je w wolnym miejscu. */
const PROPORCJE = { wzrost: 1.300, dlugosc: 1.550, gory: 1.500, pasy: 2.200, kule: 1.500, termometr: 1.050, most: 1.100, glebia: 1.250 };
/** Rysunek SVG, który zmieści się w ramce szer × wys. */
export function rysujPorownanie(e, szer, wys) {
  const r = RYSUJ[e.jak]; if (!r) return ''; const pr = PROPORCJE[e.jak] * (e.jak === 'pasy' && e.l.length < 3 ? 1.250 : 1), W = min(szer, wys * pr * 1.250, 640), H = min(wys, W / pr * 1.150);
  return calosc(W, H, r(e, W, H), e.opis || '');
}
export const RODZAJE = Object.keys(RYSUJ), SYLWETKI = { wzrost: Object.keys(STOJA), dlugosc: Object.keys(LEZA) };
