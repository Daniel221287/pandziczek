import { losujZabawe } from './zabawa-slowa.js';
import { MINY } from '../tresci/zabawy.js';
import { scenka } from './zabawa-scenki.js';

// Wybór po zagadce zmienia dalszy ciąg. Obie drogi są dobre.
const SCENY = {
  smiech: {
    kadr: 'banan', pyt: 'Mam banana zamiast czapki, hi, hi! Co czuję?', pomoc: 'Aż podskakuję od chichotania.',
    tekst: 'Chichoczę! Co jeszcze pasuje mi na głowę?',
    drogi: [
      ['Skarpetka 🧦', { kadr: 'skarpeta', tekst: 'Jedno ucho w skarpetce. A drugie ma łaskotki!' }],
      ['Korona 👑', { kadr: 'korona', tekst: 'Jestem królem chichotków. Pasuję cię na rycerza śmiechu!' }],
    ],
  },
  zdziwienie: {
    kadr: 'prezent', pyt: 'Ojej, z pudełka wyskoczył balonik! Co czuję?', pomoc: 'Otworzyłem szeroko oczy. Tego się nie spodziewałem.',
    tekst: 'Ale zdziwienie! Dokąd poleci balonik?',
    drogi: [
      ['Na księżyc 🌙', { kadr: 'noc', tekst: 'Księżyc ma teraz małą czerwoną planetę do towarzystwa.' }],
      ['Na łąkę 🌸', { kadr: 'laka', tekst: 'Balonik wylądował wśród kwiatków. Udaje wielki mak!' }],
    ],
  },
  troska: {
    kadr: 'rozsypane', pyt: 'Bęc, moja wieża runęła. Co czuję?', pomoc: 'Mam łezkę w oku.',
    tekst: 'Trochę mi smutno. Co teraz zrobimy?',
    drogi: [
      ['Pobądźmy razem 💛', { kadr: 'razem', tekst: 'Posiedźmy sobie. Nie musimy nic mówić.' }],
      ['Budujmy 🏰', { kadr: 'wieza', tekst: 'Tym razem szeroko na dole. O, stoi! Dziękuję za pomoc.' }],
    ],
  },
  duma: {
    kadr: 'wieza', pyt: 'Sam zbudowałem całą wieżę! Co czuję?', pomoc: 'Chcę pokazać wszystkim, czego się nauczyłem.',
    tekst: 'Jestem dumny! Co dodamy na szczycie?',
    drogi: [
      ['Gwiazdę ⭐', { kadr: 'gwiazda', tekst: 'Teraz nasza wieża świeci jak latarnia!' }],
      ['Koronę 👑', { kadr: 'zamek', tekst: 'Z wieży zrobił się zamek. Może zamieszka w nim król klocków!' }],
    ],
  },
};

export function minka(m, zPodpisem) {
  const x = losujZabawe(m, 'miny', MINY), s = SCENY[x.n];
  return m.pyta('uczucia', zPodpisem || s.pyt, m.mieszaj([x.a, ...x.z]), x.a, {
    ekran: { typ: 'scenka', kadr: s.kadr }, podpowiedz: s.pomoc, nastroj: x.n, gest: null,
    trzymaj: true, wzor: x.n === 'troska' ? 'smut|przykr' : x.w, po: x.po,
  });
}

export function poMince(m, c, dobrze) {
  const x = MINY.find(y => y.a === c.dobra);
  return scenka(m, { ...SCENY[x.n], co: 'uczucia' }, { dobrze });
}
