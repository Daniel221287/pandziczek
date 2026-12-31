// Jedna zmiana na fazę. Przy ograniczonym ruchu zostają dwie różne wielkości kwiatka.
export function kwiat(wdech, ms, spokoj) {
  return { skala: wdech ? 1 : .53, czas: spokoj ? 0 : ms };
}

export function pokazKwiat(r, wdech, ms, spokoj) {
  const svg = (tag, attrs) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    return e;
  };
  if (!r.querySelector('.kwiat')) {
    const s = svg('svg', { viewBox: '-53 -53 106 106', class: 'kwiat', 'aria-hidden': 'true' });
    s.style.cssText = 'height:1.75em;max-width:100%;display:block;margin:auto';
    for (let i = 0; i < 10; i++) {
      s.append(svg('ellipse', { cy: -28, rx: 12, ry: 22, fill: i % 2 ? '#f889ac' : '#ffb1ad',
        stroke: '#bc496c', 'stroke-width': 1.8, transform: 'rotate(' + i * 36 + ')' }));
    }
    s.append(svg('circle', { r: 19, fill: '#ffcf5e', stroke: '#d08530', 'stroke-width': 2 }),
      svg('path', { d: 'M-8 -3v2 M8 -3v2 M-5 5Q0 10 5 5', fill: 'none', stroke: '#643926', 'stroke-width': 3, 'stroke-linecap': 'round' }));
    r.replaceChildren(s);
    r.hidden = false;
  }
  const s = r.firstChild, cel = kwiat(wdech, ms, spokoj);
  const od = s.style.transform || 'scale(.53)';
  s.style.transform = 'scale(' + cel.skala + ')';
  if (cel.czas) s.animate?.([{ transform: od }, { transform: s.style.transform }], { duration: cel.czas, easing: 'ease-in-out' });
}
