import { ODDECH } from '../tresci/zabawy.js';

export function oddychamy(m) {
  return m.mow('Usiądź wygodnie. Duży kwiatek to wdech noskiem. Mały to powolny wydech.', {
    zrodlo: 'oddech', nastroj: 'pogoda',
    ekran: { typ: 'oddech', cykle: 3, wdech: 3800, wydech: 5000, mow: ODDECH.mow },
    potem: { tekst: ODDECH.po, nastroj: 'pogoda', gest: 'kiwnij' },
  });
}
