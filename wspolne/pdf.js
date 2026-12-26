// Mały zapis PDF: każda strona to jeden obrazek na całej kartce A4. Powstaje w telefonie, bez żadnej biblioteki i bez wysyłania czegokolwiek.
const A4 = [595.28, 841.89], KON = new TextEncoder();
const hex = (t) => '<FEFF' + [...String(t).slice(0, 80)].flatMap((z) => (z.length === 1 ? [z] : [z[0], z[1]])).map((z) => z.charCodeAt(0).toString(16).padStart(4, '0').toUpperCase()).join('') + '>';
/** strony: [{ jpeg: Uint8Array, w, h }], gdzie w i h to rozmiar obrazka w punktach ekranu. Zwraca gotowy plik. */
export function pdf(strony, tytul = 'Pandziczek AI') {
  const cz = [], od = []; let dl = 0; const daj = (x) => { const b = typeof x === 'string' ? KON.encode(x) : x; cz.push(b); dl += b.length; }, obiekt = (n, ...x) => { od[n] = dl; daj(`${n} 0 obj\n`); x.forEach(daj); daj('\nendobj\n'); };
  daj('%PDF-1.4\n'); daj(new Uint8Array([37, 226, 227, 207, 211, 10]));
  obiekt(1, '<< /Type /Catalog /Pages 2 0 R >>'); obiekt(2, `<< /Type /Pages /Count ${strony.length} /Kids [${strony.map((_, i) => `${4 + i * 3} 0 R`).join(' ')}] >>`); obiekt(3, `<< /Title ${hex(tytul)} /Producer (Pandziczek AI) >>`);
  strony.forEach(({ jpeg, w, h }, i) => {
    const n = 4 + i * 3, s = Math.min(A4[0] / w, A4[1] / h), [W, H] = [w * s, h * s], rys = `q ${W.toFixed(2)} 0 0 ${H.toFixed(2)} ${((A4[0] - W) / 2).toFixed(2)} ${((A4[1] - H) / 2).toFixed(2)} cm /K Do Q`;
    obiekt(n, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${A4.join(' ')}] /Resources << /XObject << /K ${n + 2} 0 R >> >> /Contents ${n + 1} 0 R >>`); obiekt(n + 1, `<< /Length ${rys.length} >>\nstream\n${rys}\nendstream`);
    obiekt(n + 2, `<< /Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`, jpeg, '\nendstream');
  });
  const x = dl; daj(`xref\n0 ${od.length}\n0000000000 65535 f \n${od.slice(1).map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size ${od.length} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${x}\n%%EOF\n`);
  const w = new Uint8Array(dl); let i = 0; for (const c of cz) { w.set(c, i); i += c.length; } return w;
}
