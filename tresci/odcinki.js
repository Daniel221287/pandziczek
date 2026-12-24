// Odcinki z kanału @pandziczekai. Tylko to, co widać na oficjalnych kadrach i w tytułach.
// Pełnych filmów z dźwiękiem ta wersja nie zna: szczegóły do dopisania przez rodzica/twórcę.
export const ODCINKI = [
  { id: 'przedstawia', tytul: 'Pandziczek się przedstawia', film: 'qu9olY6K3yk', w: ['odcin+przedstaw|pierwsz', 'przedstawia'], o: '🐼',
    t: 'W pierwszym filmiku machałem do was w moim pokoiku! Miałem różowe słuchawki, a obok rósł bambus.', fakty: ['pokój w dzień', 'bambus w doniczce', 'różowe słuchawki', 'macha łapką'] },
  { id: 'choinka', tytul: 'Pandziczek i bambusowa choinka', film: 'CzjERYtrsX0', w: ['bambusow+choin', 'odcin+choin', 'ubiera+choin'], o: '🎄',
    t: 'Zrobiłem choinkę z bambusa! Stanąłem na stołeczku, wieszałem bombki, a na czubku zaświeciła gwiazda.', fakty: ['wieczór', 'choinka z bambusa', 'bombki', 'stołek', 'gwiazda na czubku'] },
  { id: 'prezenty', tytul: 'Pandziczek układa prezenty', film: 'RmTq4XLAmOY', w: ['odcin+prezent', 'uklada|ukladal+prezent', 'pakow|pakuj+prezent'], o: '🎁',
    t: 'Układałem kolorowe prezenty pod bambusową choinką, a na koniec posłałem wam całuska z serduszkiem. Cmok!', fakty: ['kolorowe paczki', 'całus z serduszkiem'] },
  { id: 'zakupy', tytul: 'Pandziczek na świątecznych zakupach', film: '1NFh8NXh2Qw', w: ['zakup|sklep|=wozek', 'odcin+sklep|zakup', 'mandaryn', 'piernik'], o: '🛒',
    t: 'Pojechałem z listą na świąteczne zakupy! W wózku miałem bambus, a w sklepie były mandarynki, pierniki i śliczny domek z piernika.',
    p: 'Co wkładasz do wózka jako pierwsze?', fakty: ['lista zakupów', 'wózek z bambusem', 'mandarynki', 'pierniki', 'domek z piernika'] },
  { id: 'pierogi', tytul: 'Pandziczek lepi pierogi', film: 'D9j5zI1figA', w: ['pierog|pierozk|pierozek'], bez: 'ile|plus|minus|razy', o: '🥟', n: 'smiech',
    t: 'Lepiłem pierogi! Wałkowałem ciasto, nakładałem farsz i ulepiłem jednego naprawdę ogromnego pieroga. Mąkę miałem nawet na nosku. Hihihi!',
    p: 'Jaki farsz lubisz najbardziej?', fakty: ['wałek', 'ciasto', 'farsz', 'jeden wielki pieróg', 'mąka na nosku'] },
  { id: 'wigilia', tytul: 'Pandziczek nakrywa do Wigilii', film: '9CYDp5OGzzQ', w: ['odcin+wigili', 'nakry|nakrywa+stol|wigili', 'obrus'], o: '🍽️',
    t: 'Nakrywałem do Wigilii! Położyłem obrus z koronką, sianko, talerze i opłatek. Za oknem było widać zaśnieżoną wioskę.', fakty: ['obrus z koronką', 'sianko', 'talerze', 'opłatek', 'śnieżna wioska za oknem', 'całus na koniec'] },
  { id: 'swiatelka', tytul: 'Pandziczek i splątane światełka', film: '2_quRh3PZY4', w: ['swiatelk|lampk+swiat|splat|zaplat|choin|bambus', 'splatan', 'swiatelk'], o: '✨', n: 'smiech',
    t: 'Zaplątałem się w kolorowe światełka od uszu po łapki! Hihihi! Ale w końcu się rozplątałem i powiesiłem je na bambusie.', fakty: ['zaplątany w lampki', 'światełka na bambusie', 'macha łapką'] },
];

export const O_ODCINKACH = { w: ['odcin|filmik|=film|bajk+twoj|youtub|tiktok|kanal|masz|ostatni|ulubion', 'twoj+odcin|filmik|kanal'], n: 'radosc',
  t: 'Mam już kilka filmików! Robiłem w nich bambusową choinkę, lepiłem pierogi, jeździłem na zakupy i zaplątałem się w światełka.', p: 'O którym ci opowiedzieć?',
  wybor: ['Pierogi 🥟', 'Zakupy 🛒', 'Światełka ✨'] };

// Quiz: pytania tylko o rzeczy potwierdzone na kadrach.
export const QUIZ_ODCINKI = [
  { q: 'Z czego zrobiłem moją choinkę?', w: [['Z bambusa 🎋', 1], ['Z klocków 🧱'], ['Z waty ☁️']], po: 'Tak, z bambusa! Prawie ją podjadłem. Hihihi!' },
  { q: 'Co miałem na nosku, kiedy lepiłem pierogi?', w: [['Mąkę 🥟', 1], ['Śnieg ❄️'], ['Farbkę 🎨']], po: 'Tak, mąkę! Cały nosek był biały. Apsik!' },
  { q: 'Co się ze mną stało, kiedy wieszałem światełka?', w: [['Zaplątałem się ✨', 1], ['Zasnąłem 😴'], ['Uciekłem 🏃']], po: 'Tak, zaplątałem się od uszu po łapki! Hihihi!' },
  { q: 'Jakiego koloru są moje słuchawki?', w: [['Różowe 🩷', 1], ['Niebieskie 💙'], ['Zielone 💚']], po: 'Tak, różowe! Moje ukochane słuchaweczki.' },
  { q: 'Co położyłem na wigilijnym stole?', w: [['Obrus i opłatek 🤍', 1], ['Rower 🚲'], ['Pizzę 🍕']], po: 'Tak! Był obrus z koronką, sianko, talerze i opłatek.' },
  { q: 'Co miałem w wózku na zakupach?', w: [['Bambus 🎋', 1], ['Słonia 🐘'], ['Parasol ☂️']], po: 'Tak, bambus! Bez niego nie ma świąt.' },
];
