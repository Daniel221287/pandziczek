// Bambusowy zegar: tyle zielonego, ile zostało zabawy. Ten sam na telefonie dziecka i u rodzica.
const LISC = '<path d="M0 0c5-7 13-8 18-6-3 6-10 9-18 6z" fill="#6e9f4e" stroke="#2f5128" stroke-width="1.5" stroke-linejoin="round"/>';
/** Zwraca rysunek SVG i jego klucz: ten sam klucz to ten sam rysunek, więc nie trzeba go wstawiać drugi raz. */
export function bambus(zostaloS, dlugoscS) {
  const ile = Math.min(8, Math.max(4, Math.round(dlugoscS / 60))), pelne = Math.min(1, zostaloS / Math.max(1, dlugoscS)) * ile, min = Math.ceil(zostaloS / 60);
  let w = ''; for (let i = 0; i < ile; i++) { const x = 3 + i * 18, c = Math.max(0, Math.min(1, pelne - i)); w += `<rect x="${x}" y="15" width="16.500" height="16" rx="4.500" fill="#fbf4ec" stroke="#2f5128" stroke-width="1.800"/>` + (c > .04 ? `<rect x="${x + 1.6}" y="16.600" width="${(13.3 * c).toFixed(1)}" height="12.800" rx="3" fill="#6e9f4e"/>` : ''); }
  return { min, klucz: ile + ':' + Math.round(pelne * 6) + ':' + min, svg: `<svg viewBox="0 0 ${ile * 18 + 22} 40" aria-hidden="true">${w}<g transform="translate(${Math.max(8, Math.min(ile, pelne) * 18)} 15)">${LISC}</g></svg>` };
}
