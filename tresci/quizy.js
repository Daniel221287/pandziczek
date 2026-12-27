// Quizy z programu nauczania: świat, bezpieczeństwo, uczucia, internet, język polski i angielski.
// Jeden wiersz to jedno zadanie, pola rozdziela „ | ”:
// Kilka linijek na tablicy rozdziela „ / ”.
//   pytanie | dobra odpowiedź | zła; zła | podpowiedź | wyjaśnienie | źródło | obrazek albo #tablica | od którego stopnia (0, 1, 2)
// Źródło to id z narzedzia/zrodla/dowody.mjs. „-” znaczy: to nie fakt z książki, tylko umiejętność, zasada albo rzecz, którą widać na własne oczy.
// W {klamrach} stoją wzorce słów, po których Pandziczek pozna odpowiedź powiedzianą na głos. Bez klamer układa je sam.
// Zasady: bez cyfr w tym, co mówi głos, podpowiedź nie zdradza odpowiedzi, złe odpowiedzi są naprawdę złe. Pilnuje tego testy/program.test.mjs.
const opcja = (s) => { const [, n, w] = /^(.*?)\s*(?:\{(.+)\})?$/.exec(s.trim()); return { n: n.trim(), w: w ? w.split(' / ') : null }; };
const czytaj = (tekst) => tekst.trim().split('\n').map((l) => {
  const [t, d, zle, h, po, s, o = '', st = '0'] = l.split(' | ').map((x) => x.trim()), D = opcja(d), Z = zle.split('; ').map(opcja);
  return { t, d: D.n, zle: Z.map((x) => x.n), h, po, s: s === '-' ? [] : s.split(' '), st: +st, ...(o[0] === '#' ? { tab: o.slice(1).trim().split(' / ') } : o ? { obr: o } : {}), wz: Object.fromEntries([D, ...Z].filter((x) => x.w).map((x) => [x.n, x.w])) };
});

export const QUIZY = Object.fromEntries(Object.entries({
  // ================================================================ przedszkole i zerówka

  'p-zwierzeta': `
Gdzie mieszka rybka? | W wodzie 🌊 {wod} | Na drzewie 🌳 {drzew}; W norze 🕳️ {norze / nora} | Ma płetwy i lubi pływać. | Rybka mieszka w wodzie. | - | 🐟
Kto daje nam mleko? | Krowa 🐄 {krow} | Kura 🐔 {kura / kury}; Pies 🐶 {=pies / piese} | Mieszka na wsi i robi: muuu. | Mleko daje krowa. Mleko daje też koza. | - | 🥛
Kto znosi jajka, które jemy na śniadanie? | Kura 🐔 {=kura / kurka / =kury} | Krowa 🐄 {krow}; Kot 🐱 {=kot / kote} | Mieszka w kurniku. | Jajka znosi kura. | - | 🥚
Kto robi miód? | Pszczoła 🐝 {pszcz} | Motyl 🦋 {motyl}; Biedronka 🐞 {biedr} | Lata od kwiatka do kwiatka i bzyczy. | Miód robią pszczoły. | - | 🍯
Jak nazywa się dziecko krowy? | Cielątko 🐄 {ciel} | Szczeniak 🐶 {szcze}; Kurczątko 🐥 {kurcz} | Pije mleko i dopiero uczy się chodzić po łące. | Dziecko krowy to cielątko. | - | 🍼
Jak nazywa się dziecko psa? | Szczeniak 🐶 {szcze} | Kociak 🐱 {kocia}; Źrebak 🐴 {zreba} | Merda malutkim ogonkiem. | Dziecko psa to szczeniak. | - | 🐕
Jak nazywa się dziecko kury? | Kurczątko 🐥 {kurcz} | Cielątko 🐄 {ciel}; Prosiaczek 🐷 {prosi} | Jest żółte i puszyste. | Dziecko kury to kurczątko. | - | 🐔
Jak nazywa się dziecko konia? | Źrebak 🐴 {zreba} | Prosiaczek 🐷 {prosi}; Jagniątko 🐑 {jagni} | Ma długie, chude nóżki. | Dziecko konia to źrebak. | - | 🐎 | 1
Kto nosi swój domek na plecach? | Ślimak 🐌 {slima} | Zając 🐰 {zajac}; Wróbel 🐦 {wrobe} | Chodzi bardzo, bardzo powoli. | Ślimak nosi na plecach muszlę. | - | 🏠
Czego potrzebuje piesek od swojej rodziny? | Jedzenia, wody i spacerów 🦴 {jedze / wody / space} | Telefonu 📱 {telef}; Roweru 🚲 {rower} | Pomyśl, co robimy z nim codziennie. | Zwierzęta trzeba karmić, dawać im wodę i o nie dbać. | - | 🐶
Kto lata? | Wróbel 🐦 {wrobe} | Słoń 🐘 {slon}; Krokodyl 🐊 {kroko} | Ma skrzydła i piórka. | Wróbel lata, bo ma skrzydła. | - | ☁️
`,

  'p-pory': `
Kiedy lepimy bałwana ze śniegu? | Zimą ⛄ {zim} | Latem ☀️ {lat}; Jesienią 🍂 {jesien} | Pomyśl, kiedy jest mróz. | Śnieg pada, gdy jest mróz, czyli zimą. | - | 🧤
Kiedy z drzew spadają kolorowe liście? | Jesienią 🍂 {jesien} | Wiosną 🌷 {wios}; Zimą ⛄ {zim} | To pora roku, która jest zaraz po lecie. | Liście żółkną, czerwienieją i spadają jesienią. | - | 🍁
Kiedy jest najcieplej i nosimy krótkie spodenki? | Latem ☀️ {lat} | Zimą ⛄ {zim}; Jesienią 🍂 {jesien} | Wtedy są wakacje. | Najcieplej jest latem. | - | 🩳
Kiedy topnieje śnieg i wyrastają pierwsze kwiatki? | Wiosną 🌷 {wios} | Zimą ⛄ {zim}; Jesienią 🍂 {jesien} | To pora roku, która jest zaraz po zimie. | Pierwsze kwiatki wychodzą z ziemi wiosną. | - | 🌱
Kiedy zbieramy kasztany i żołędzie? | Jesienią 🍂 {jesien} | Wiosną 🌷 {wios}; Zimą ⛄ {zim} | Leżą na ziemi razem z kolorowymi liśćmi. | Kasztany i żołędzie spadają z drzew jesienią. | - | 🌰
Która pora roku jest zaraz po zimie? | Wiosna 🌷 {wios} | Lato ☀️ {lat}; Jesień 🍂 {jesien} | Śnieg się topi i robi się zielono. | Po zimie jest wiosna. | - | 📅
Która pora roku jest zaraz po wiośnie? | Lato ☀️ {lat} | Zima ⛄ {zim}; Jesień 🍂 {jesien} | Robi się coraz cieplej i zaczynają się wakacje. | Po wiośnie jest lato. | - | 📅 | 1
Która pora roku jest zaraz po lecie? | Jesień 🍂 {jesien} | Zima ⛄ {zim}; Wiosna 🌷 {wios} | Liście zmieniają kolor. | Po lecie jest jesień. | - | 📅 | 1
Która pora roku jest zaraz po jesieni? | Zima ⛄ {zim} | Lato ☀️ {lat}; Wiosna 🌷 {wios} | Robi się coraz zimniej. | Po jesieni jest zima. | - | 📅 | 1
Ile mamy pór roku? | Cztery {=cztery / =4} | Dwie {=dwie / =2}; Siedem {=siedem / =7} | Wyliczaj na paluszkach: wiosna, lato i dalej. | Mamy wiosnę, lato, jesień i zimę, razem cztery. | pory-roku | 📅 | 1
Co zakładamy zimą na ręce? | Rękawiczki 🧤 | Klapki 🩴; Okulary 🕶️ | Mają miejsce na wszystkie paluszki. | W rękawiczkach jest ciepło w łapki. | - | ❄️
Co się przyda, kiedy pada deszcz? | Parasol ☂️ | Sanki 🛷; Okulary 🕶️ | Trzymamy to nad głową. | Pod parasolem nie zmokniemy. | - | 🌧️
Co się przyda, kiedy mocno świeci słońce? | Kapelusz 👒 {kapelus / czapk} | Szalik 🧣; Kalosze 👢 | Daje cień na buzię. | Kapelusz chroni głowę przed słońcem. | - | ☀️
Dokąd wiele bocianów leci na zimę? | Do Afryki 🌍 {afryk} | Na Księżyc 🌙; Do morza 🌊 | To ciepłe miejsce bardzo daleko stąd. | Zimą brakuje u nas jedzenia dla bocianów, dlatego lecą do Afryki. | ptaki-odlot | 🐦 | 1
`,

  'p-cialo': `
Czym wąchamy kwiatki? | Nosem 👃 {nos} | Uszami 👂 {uch / usz}; Kolanem 🦵 {kolan} | Jest na samym środku buzi. | Nos wącha. | zmysly | 🌸
Czym słuchamy muzyki? | Uszami 👂 {uch / usz} | Nosem 👃 {nos}; Językiem 👅 {jezyk} | Masz je po dwóch stronach głowy. | Uszy słyszą. | zmysly | 🎵
Czym oglądamy obrazki? | Oczami 👀 {oczami / oczy / oko} | Uszami 👂 {uch / usz}; Nosem 👃 {nos} | Kiedy je zamkniesz, robi się ciemno. | Oczy widzą. | zmysly | 🖼️
Czym czujemy, że lody są słodkie? | Językiem 👅 {jezyk} | Uszami 👂 {uch / usz}; Palcem ☝️ {palc} | Wystawiamy go, kiedy liżemy lody. | Język czuje smak. | zmysly | 🍦
Co czuje, że kotek jest miękki, a kamień twardy? | Skóra ✋ {skor} | Włosy 💇 {wlos}; Zęby 🦷 {zeb} | Pokrywa całe ciało, także paluszki. | Skóra czuje dotyk. | zmysly | 🐱 | 1
Co zakładamy na głowę? | Czapkę 🧢 {czap} | Buty 👟 {but}; Rękawiczki 🧤 {rekaw} | Ma daszek albo pompon. | Czapka jest na głowę. | - | 🙂
Co zakładamy na stopy? | Buty 👟 {but} | Szalik 🧣 {szal}; Czapkę 🧢 {czap} | Zawsze są dwa: na prawą i na lewą stopę. | Buty są na stopy. | - | 🦶
Co bije w klatce piersiowej: puk, puk, puk? | Serce ❤️ {serc / serd} | Brzuch 🎈 {brzu}; Kolano 🦵 {kolan} | Bije cały czas, nawet kiedy śpisz. | To serce. Pompuje krew po całym ciele. | serce serce-gdzie | 🫀
Co robimy przed jedzeniem? | Myjemy ręce 🧼 {myj / mydl / rec} | Skaczemy na łóżku 🛏️; Zakładamy czapkę 🧢 | Potrzebna jest woda i mydło. | Mydło i woda spłukują zarazki, dlatego myjemy ręce. | mycie-rak | 🍽️
Czym myjemy zęby? | Szczoteczką 🪥 {szczot} | Grzebieniem 💇 {grzeb}; Łyżką 🥄 {lyz} | Kładziemy na niej pastę. | Zęby myjemy szczoteczką z pastą. | - | 🦷
Boli cię brzuszek. Co robisz? | Mówię dorosłemu 🗣️ {mowi / powie / doros / mam / tat} | Nic nie mówię 🤐 {nic}; Chowam się w szafie 🚪 {chow / szaf} | Ktoś duży może pomóc. | Kiedy coś boli, od razu mówimy komuś dorosłemu. | - | 🤢
Co robi ciało, kiedy śpisz? | Rośnie i odpoczywa 🌱 {ros / odpocz} | Biega po podwórku 🏃; Je obiad 🍲 | Rano masz znowu dużo siły. | Kiedy śpisz, ciało rośnie i odpoczywa. | sen | 😴 | 1
Co zginasz w nogach, kiedy kucasz? | Kolano 🦵 {kolan} | Uszy 👂 {uszy / uszu / ucho}; Nos 👃 {nos} | Jest w połowie nogi. | Kiedy kucamy, zginamy kolana. | - | 🧎 | 1
`,

  'p-zawody': `
Kto gasi pożary? | Strażak 🚒 {straz} | Piekarz 🥖; Fryzjer ✂️ | Przyjeżdża wielkim czerwonym autem. | Pożary gaszą strażacy i strażaczki. | - | 🔥
Kto leczy chore zwierzęta? | Weterynarz 🐾 {weter} | Kierowca 🚌; Kucharz 🍳 | Idziemy tam z chorym kotkiem albo pieskiem. | Zwierzęta leczy weterynarz. | - | 🐕
Kto piecze chleb i bułki? | Piekarz 🥖 {piek} | Strażak 🚒 {straz}; Listonosz ✉️ {listo} | Pracuje przy gorącym piecu. | Chleb piecze piekarz. | - | 🍞
Kto leczy chorych ludzi? | Lekarka 🩺 {lekar / dokto} | Rolniczka 🚜; Malarka 🎨 | Zagląda do gardła i osłuchuje. | Ludzi leczą lekarki i lekarze. | - | 🤒
Kto uczy dzieci w szkole? | Nauczycielka 📚 {naucz / pani} | Pilotka ✈️; Piekarka 🥖 | Ma dziennik i zna tabliczkę mnożenia. | W szkole uczą nauczycielki i nauczyciele. | - | 🏫
Kto prowadzi samolot? | Pilot ✈️ {pilo} | Kucharz 🍳; Listonosz ✉️ | Siedzi z przodu, w kabinie. | Samolot prowadzi pilot. | - | 🛫
Kto strzyże włosy? | Fryzjerka ✂️ {fryz} | Lekarka 🩺 {lekar / dokto}; Rolniczka 🚜 | Ma nożyczki i grzebień. | Włosy strzyże fryzjerka albo fryzjer. | - | 💇
Kto lata w kosmos? | Astronautka 🚀 {astro / kosmo} | Kierowca 🚌; Fryzjerka ✂️ | Potrzebuje rakiety i specjalnego kombinezonu. | W kosmos latają astronautki i astronauci. | - | 🌌
Kto uprawia pole i jeździ traktorem? | Rolnik 🚜 {rolni} | Pilot ✈️ {pilo}; Dentysta 🦷 | Dzięki tej pracy mamy zboże i warzywa. | Pole uprawia rolnik. | - | 🌾
Kto naprawia zepsute auta? | Mechanik 🔧 {mecha} | Piekarz 🥖 {piek}; Pianista 🎹 | Ma klucze, śrubki i dużo narzędzi. | Auta naprawia mechanik. | - | 🚗
Kto leczy zęby? | Dentystka 🦷 {denty / stoma} | Piosenkarka 🎤; Rolniczka 🚜 | Prosi, żeby szeroko otworzyć buzię. | Zęby leczy dentystka albo dentysta. | - | 🪥
Kto przynosi listy i paczki? | Listonosz ✉️ {listo} | Strażak 🚒 {straz}; Kucharz 🍳 {kuch} | Ma dużą torbę i zna wszystkie adresy na ulicy. | Listy przynosi listonosz. | - | 📬
Kto gotuje w restauracji? | Kucharz 🍳 {kuch} | Pilot ✈️ {pilo}; Mechanik 🔧 {mecha} | Nosi wysoką białą czapkę. | W restauracji gotuje kucharz albo kucharka. | - | 🍲
Kto pilnuje porządku i pomaga, kiedy się zgubisz? | Policjantka 👮 {polic} | Piosenkarka 🎤; Malarka 🎨 | Nosi mundur. | Pomagają policjantki i policjanci. Możesz do nich podejść po pomoc. | - | 🧭 | 1
`,

  'p-uczucia': `
Dostajesz wymarzony prezent. Co czujesz? | Radość 😀 {rado / szcz / wesol / ciesz} | Złość 😠 {zlos}; Strach 😨 {strac} | Buzia sama się uśmiecha. | To radość. Można skakać i się śmiać! | - | 🎁
Zgubił się ulubiony miś. Co można czuć? | Smutek 😢 {smut} | Radość 😀 {rado}; Dumę 🏅 {dume / duma} | Czasem płyną wtedy łzy. | To smutek. Wtedy dobrze jest się przytulić. | - | 🧸
W nocy słychać dziwny dźwięk. Co można czuć? | Strach 😨 {strac / boje} | Złość 😠 {zlos}; Radość 😀 {rado} | Chcemy wtedy schować się pod kołdrę. | To strach. Każdy czasem się boi, dorośli też. Warto to komuś powiedzieć. | - | 🌙
Ktoś zburzył twoją wieżę z klocków. Co można czuć? | Złość 😠 {zlos / wscie} | Radość 😀 {rado}; Senność 😴 {senn / spac} | Robi się gorąco i chce się tupać. | To złość. Złość jest w porządku, ale nikogo nie bijemy. | - | 🧱
Udało się samodzielnie zapiąć kurtkę. Co czujesz? | Dumę 🏅 {dume / duma} | Smutek 😢 {smut}; Strach 😨 {strac} | Chce się powiedzieć: patrzcie, udało się! | To duma. Czujemy ją, kiedy coś nam się uda. | - | 🧥
Bardzo się złościsz. Co pomaga? | Kilka spokojnych oddechów 🌬️ {oddec / oddyc / spoko} | Kopanie kolegi 🦵 {kopan / koleg}; Rzucanie talerzem 🍽️ {rzuca / taler} | Pomyśl o dmuchaniu świeczek na torcie. | Kilka spokojnych oddechów pomaga złości odejść. | - | 😤
Kolega płacze. Co możesz zrobić? | Zapytać, co się stało 🤝 {zapyt / stalo} | Śmiać się 😆 {smia}; Zabrać mu zabawkę 🧸 {zabra / zabaw} | Pomyśl, co by ci pomogło. | Pytamy, co się stało, i wołamy panią, jeśli trzeba. | - | 😭
Boisz się iść do lekarza. Co zrobisz? | Powiem o tym rodzicom 🗣️ {powie / mam / tat / rodzi} | Schowam się w szafie 🚪 {schow / szaf}; Będę udawać, że śpię 😴 {udawa / spie} | Kiedy ktoś o tym wie, jest łatwiej. | O strachu dobrze jest powiedzieć. Wtedy robi się mniejszy. | - | 🩺 | 1
Kolega zjadł mój pierożek i zrobiło mi się smutno. Co może powiedzieć? | Przepraszam 🤗 {przepr} | Dobranoc 🌙 {dobra}; Smacznego 🍽️ {smacz} | To słowo pomaga, kiedy komuś zrobiło się przykro. | Najlepiej powiedzieć: przepraszam. I następnym razem najpierw zapytać. | - | 🥟 | 1
`,

  'p-grzeczne': `
Ktoś daje ci prezent. Co mówisz? | Dziękuję 💝 {dzieku} | Do widzenia 👋 {widz}; Smacznego 🍽️ {smacz} | To miłe słowo za to, że coś dostajesz. | Kiedy coś dostajemy, mówimy: dziękuję. | - | 🎁
Prosisz o podanie kredki. Którego słowa użyjesz? | Proszę 🙏 {prosz} | Dobranoc 🌙 {dobra}; Na zdrowie 🤧 {zdrow} | Czarodziejskie słowo na literę pe. | Kiedy o coś prosimy, mówimy: proszę. | - | 🖍️
Niechcący kogoś popychasz. Co mówisz? | Przepraszam 🤗 {przepr} | Dziękuję 💝 {dzieku}; Smacznego 🍽️ {smacz} | Tym słowem naprawiamy to, co się nie udało. | Kiedy komuś zrobimy przykrość, mówimy: przepraszam. | - | 😟
Rano wchodzisz do przedszkola. Co mówisz? | Dzień dobry ☀️ {dzien} | Dobranoc 🌙 {dobra}; Na zdrowie 🤧 {zdrow} | Tak się witamy z dorosłymi. | Na powitanie mówimy: dzień dobry. | - | 🏫
Kładziesz się spać. Co mówisz? | Dobranoc 🌙 {dobra} | Dzień dobry ☀️ {dzien}; Smacznego 🍽️ {smacz} | Na dworze jest już ciemno. | Przed snem mówimy: dobranoc. | - | 🛏️
Wychodzisz ze sklepu. Co mówisz? | Do widzenia 👋 {widz} | Smacznego 🍽️ {smacz}; Dobranoc 🌙 {dobra} | Tak się żegnamy z dorosłymi. | Na pożegnanie mówimy: do widzenia. | - | 🛒
Wszyscy siadają do obiadu. Co mówisz? | Smacznego 🍽️ {smacz} | Przepraszam 🤗 {przepr}; Do widzenia 👋 {widz} | Życzymy, żeby wszystkim smakowało. | Przed jedzeniem mówimy: smacznego. | - | 🥣
Ktoś obok kichnął. Co mówisz? | Na zdrowie 🤧 {zdrow} | Dziękuję 💝 {dzieku}; Dzień dobry ☀️ {dzien} | Życzymy mu, żeby nie był chory. | Kiedy ktoś kichnie, mówimy: na zdrowie. | - | 👃
Ktoś bawi się autkiem, a ty też chcesz. Co robisz? | Pytam, czy mogę potem 🙂 {pyta / potem / zapyt / prosz} | Wyrywam autko 😠 {wyryw / zabier}; Krzyczę 📢 {krzy} | Pomyśl, co miło usłyszeć. | Najlepiej zapytać i poczekać na swoją kolej. | - | 🚗 | 1
Kolega opowiada, a ty też chcesz coś powiedzieć. Co robisz? | Czekam na swoją kolej ⏳ {czek / kolej} | Mówię głośniej 📢 {glos}; Zatykam uszy 🙉 {zatyk / uszy} | Każdy lubi, gdy ktoś go słucha do końca. | Najpierw słuchamy, a potem mówimy. | - | 💬 | 1
Ktoś w przedszkolu siedzi sam i jest smutny. Co możesz zrobić? | Zapytać, czy się pobawimy 🤝 {zapyt / pobaw / pyta} | Śmiać się 😆 {smia}; Udawać, że nie widzę 🙈 {udaw / widz} | Pomyśl, co by ci pomogło w takiej chwili. | Miłe pytanie bardzo pomaga. | - | 🥺 | 1
`,

  'p-bezp': `
Jakie światło mówi pieszym: stój? | Czerwone 🔴 {czerw} | Zielone 🟢 {ziel}; Niebieskie 🔵 {nieb} | Ma taki kolor jak truskawka. | Czerwone światło znaczy: stój. | - | 🚦
Przy jakim świetle przechodzimy z dorosłym przez pasy? | Przy zielonym 🟢 {ziel} | Przy czerwonym 🔴 {czerw}; Przy fioletowym 🟣 {fiol} | Ma taki kolor jak trawa. | Idziemy na zielonym, ale i tak patrzymy, czy auta stoją. | - | 🚦
Piłka wyleciała na ulicę. Co robisz? | Stoję i wołam dorosłego ✋ {stoj / wola / doros / mam / tat} | Biegnę po piłkę 🏃 {bieg}; Rzucam drugą ⚽ {rzuc} | Po ulicy jeżdżą auta. | Na ulicę nigdy nie wybiegamy. Po piłkę idzie dorosły. | nauka-przebieganie | ⚽
Nieznajomy daje cukierka i woła do auta. Co robisz? | Nie idę i wołam dorosłego 🏃 {=nie+ide / wola / uciek / doros} | Wsiadam do auta 🚗 {wsiad}; Biorę cukierka 🍬 {bior} | Idziemy tylko z kimś, komu ufają rodzice. | Z nieznajomym nigdzie nie idziemy i od razu mówimy o tym rodzicom. | - | 🚙
Widzisz kolorowe tabletki. Wyglądają jak cukierki. Co robisz? | Zostawiam, mówię dorosłemu 🗣️ {zostaw / mowi / doros / powie} | Próbuję jedną 👅 {prob}; Daję koledze 🎁 {daje / koleg} | Lekarstwa daje tylko dorosły. | Tabletek nie ruszamy. Mówimy o nich komuś dorosłemu. | - | 💊
Co robisz z gniazdkiem z prądem? | Nie dotykam 🚫 {=nie+dotyk / nic / zostaw} | Wkładam palec ☝️ {wklad / palec}; Leję wodę 💧 {leje / wod} | Prąd może mocno zranić. | Gniazdka nie ruszamy. Wtyczkę wkłada dorosły. | - | 🔌
Co zapinamy w aucie, zanim ruszy? | Pasy 🚗 {pas} | Guziki 🔘 {guzik}; Plecak 🎒 {pleca} | Trzymają nas w foteliku. | W aucie zawsze zapinamy pasy. | - | 💺
Co zakładamy na głowę, kiedy jedziemy na rowerze? | Kask 🚴 {kask} | Koronę 👑 {koron}; Opaskę 🎀 {opas} | Jest twardy i chroni głowę. | Kask chroni głowę, gdy się przewrócimy. | - | 🚲
W sklepie nie widzisz rodziców. Co robisz? | Mówię pani przy kasie 🛒 {mowi / kas / pani / sprzed / powie} | Wychodzę na ulicę 🚪 {wycho / ulic}; Chowam się 🙈 {chow} | Ktoś, kto tam pracuje, umie pomóc. | Zostajemy w sklepie i prosimy o pomoc osobę, która tam pracuje. | - | 🏬 | 1
Zupa na kuchence mocno paruje. Co robisz? | Odsuwam się 🚶 {odsuw / nie dotyk} | Dotykam garnka ✋ {=dotykam}; Wącham z bliska 👃 {wach} | Para jest bardzo gorąca. | Gorąca para i garnek mogą oparzyć, więc trzymamy się z daleka. | - | 🍲 | 1
Chcesz pobawić się nad wodą. Kto musi być obok? | Ktoś dorosły 🧑 {doros / mam / tat / babci / dziad} | Pluszowy miś 🧸 {mis / plus}; Nikt 🤷 {nikt} | Ktoś, kto cały czas na ciebie patrzy. | Nad wodą zawsze jest z nami ktoś dorosły. | - | 🏖️
Ktoś prosi: ukryj to przed mamą. Co robisz? | Mówię mamie albo tacie 🗣️ {mowi / mam / tat / powie} | Milczę 🤐 {milcz / nic}; Czekam, aż ktoś zapyta ⏳ {czeka / zapyt} | Pomyśl, czy to miła niespodzianka, czy coś, od czego robi się nieswojo. | Niespodziankę można zachować do urodzin. Ale gdy ktoś każe coś ukrywać przed rodzicami, od razu mówimy o tym dorosłemu, któremu ufamy. | - | 🤫 | 1
Pies na podwórku je z miski. Co robisz? | Nie przeszkadzam 🐕 {=nie+przesz / zostaw} | Zabieram miskę 🥣 {zabier}; Ciągnę za ogon 🐾 {ciag} | Pies też lubi zjeść w spokoju. | Kiedy pies je, zostawiamy go w spokoju. | - | 🐶 | 1
`,

  'p-alarm': `
Dzieje się coś bardzo groźnego, a dorosły nie może pomóc. Pod jaki numer dzwonimy? | 112 {=112 / sto dwanascie / dwanasc} | 100 {=100 / =sto}; 555 {=555 / piecset} | Zaczyna się od dwóch jedynek. | Numer alarmowy to sto dwanaście. Dzwonimy tylko wtedy, kiedy naprawdę potrzebna jest pomoc. | nauka-numery | 📞
Widzisz ogień w domu. Co robisz? | Wychodzę i wołam dorosłych 🏃 {wycho / wola / uciek / doros} | Chowam się pod łóżko 🛏️ {chow / lozk}; Szukam zabawek 🧸 {szuk / zabaw} | Trzeba być jak najdalej od ognia i dymu. | Od ognia szybko odchodzimy i wołamy dorosłych. Nigdy się nie chowamy, bo strażacy muszą nas znaleźć. | - | 🔥
Kto przyjeżdża do pożaru? | Straż pożarna 🚒 {straz} | Listonosz ✉️ {listo}; Śmieciarka 🚛 {smieci} | Mają długą drabinę i węże z wodą. | Pożar gasi straż pożarna. | - | 🚨
Ktoś leży i nie odpowiada. Kto przyjedzie pomóc? | Karetka 🚑 {karet / pogot / lekar} | Traktor 🚜 {trakt}; Autobus 🚌 {autob} | Ma syrenę, a w środku są ratownicy. | Do chorych i rannych przyjeżdża karetka pogotowia. | - | 🤕
Dzwonisz po pomoc. Co mówisz? | Co się stało i gdzie 📍 {stalo / gdzie} | Co było na obiad 🍲 {obiad / bylo}; Wierszyk 📜 {wiersz} | Ratownicy muszą wiedzieć, dokąd jechać. | Mówimy, co się stało i gdzie jesteśmy. | nauka-wezwanie | ☎️ | 1
Czy można zadzwonić pod numer alarmowy dla żartu? | Nie, nigdy 🚫 {=nie / nigdy} | Tak, to śmieszne 😆 {=tak / smiesz}; Tylko w sobotę 📅 {sobot} | Ktoś inny może wtedy naprawdę potrzebować pomocy. | Dla żartu nigdy nie dzwonimy, bo ktoś mógłby nie dostać pomocy na czas. | - | 📵
Co warto znać na pamięć, kiedy się zgubisz? | Imię, nazwisko i adres 🏠 {imie / nazwi / adres} | Tytuł bajki 📖 {bajk / tytul}; Kolor traktora 🚜 {trakt / kolor} | Dzięki temu ktoś odprowadzi cię do domu. | Imię, nazwisko i adres mówimy policjantce albo komuś, kto pomaga, a nie każdemu nieznajomemu. | - | 🧭 | 1
Co najpierw robisz, kiedy stanie się coś złego? | Wołam dorosłego 🗣️ {wola / doros / mam / tat} | Idę spać 😴 {spac}; Włączam bajkę 📺 {bajk / wlacz} | Ktoś duży wie, co dalej. | Najpierw wołamy kogoś dorosłego. | - | 🆘
`,

  // ================================================================ klasy 1–3: świat

  'm-cialo': `
Który narząd pompuje krew po całym ciele? | Serce ❤️ {serc} | Żołądek {zolad}; Płuca 🫁 {pluc} | Bije w klatce piersiowej. | Krew pompuje serce. To silny mięsień, który pracuje cały czas. | serce | 🩸
Czym oddychamy? | Płucami 🫁 {pluc} | Żołądkiem {zolad}; Kośćmi 🦴 {kosc} | Kiedy robisz wdech, klatka piersiowa się powiększa. | Powietrze trafia do płuc, a stamtąd krew zabiera tlen. | oddychanie | 💨
Co kieruje całym ciałem i pamięta? | Mózg 🧠 {mozg} | Serce ❤️ {serc}; Skóra ✋ {skor} | Jest schowany w głowie. | Całym ciałem kieruje mózg. | mozg | 💭
Dokąd trafia jedzenie prosto z gardła, długą rurką? | Do żołądka {zolad} | Do płuc 🫁 {pluc}; Do serca ❤️ {serc} | Czasem w nim burczy. | Jedzenie zjeżdża do żołądka, a potem wędruje do jelit. | trawienie | 🍎
Co trzyma nasze ciało, jak patyczki trzymają latawiec? | Kości 🦴 {kosc} | Włosy 💇 {wlos}; Krew 🩸 {krew} | Są twarde i masz je w całym ciele. | Ciało trzymają kości. Dorosły człowiek ma ich ponad dwieście. | kosci | 🪁
Ile zmysłów zwykle wymieniamy? | 5 {=5 / =piec} | 2 {=2 / =dwa}; 10 {=10 / dziesiec} | Wyliczaj na palcach: wzrok, słuch i dalej. | Wzrok, słuch, węch, smak i dotyk, razem pięć. | zmysly | 🖐️
Ile mleczaków ma zwykle dziecko? | 20 {=20 / dwadziescia} | 12 {=12 / dwanascie}; 32 {=32 / trzydziesci} | Dziesięć na górze i dziesięć na dole. | Mleczaków jest zwykle dwadzieścia, a zębów stałych do trzydziestu dwóch. | ile-zebow | 🦷 | 1
Co roznosi tlen po całym ciele? | Krew 🩸 {krew / krwi} | Ślina 💧 {slin}; Skóra ✋ {skor} | Płynie w żyłach i jest czerwona. | Tlen roznoszą krwinki, które pływają we krwi. | krew | 🫁 | 1
Dlaczego myjemy ręce przed jedzeniem? | Żeby spłukać zarazki 🦠 {zaraz / spluk} | Żeby były cieplejsze 🔥 {ciepl}; Żeby kanapka lepiej smakowała 🥪 {smak / lepiej} | Są tak małe, że ich nie widać. | Mydło i woda spłukują zarazki, które mogą wywołać chorobę. | mycie-rak zarazki | 🥪
Po co jemy? | Żeby mieć energię ⚡ {energ / sil} | Żeby się nie nudzić 🥱 {nudzi}; Żeby zasnąć 😴 {zasn / spac} | Jedzenie to paliwo, jak benzyna dla auta. | Jedzenie daje energię całemu ciału. | po-co-jemy | 🍲
Gdzie jest serce? | W klatce piersiowej {klat / piers} | W brzuchu {brzu}; W głowie {glow} | Połóż rękę tam, gdzie czujesz: puk, puk. | Serce jest w klatce piersiowej, trochę w lewo od środka. | serce-gdzie | ❤️ | 1
Co w brzuchu zabiera z jedzenia to, co daje siłę? | Jelita {jelit} | Żołądek {zolad}; Wątroba {watro} | To bardzo długa, poskręcana rurka. | Zabierają to jelita. Reszta wychodzi jako kupa. | trawienie | 🍽️ | 2
Co się dzieje w mózgu, kiedy śpisz? | Układa wspomnienia 🧠 {uklad / wspom} | Wyłącza się aż do rana 🔌 {wylac}; Robi się mniejszy {mniej} | Dlatego po dobrej nocy łatwiej się uczyć. | Mózg układa to, co zapamiętał w dzień. | sen mozg | 😴 | 2
`,

  'm-woda': `
Co się dzieje z wodą na dużym mrozie? | Zamarza 🧊 {zamar / lod / lodem} | Paruje 💨 {paruj / para}; Zmienia się w piasek {pias} | Zobacz, co robią zimą kałuże. | Woda zamarza, czyli zamienia się w lód. | lod | ❄️
Co się dzieje z lodem w ciepłym pokoju? | Topnieje 💧 {topni / topi / rozto} | Twardnieje 🪨 {tward}; Rośnie 📈 {rosn} | Zostaje po nim mokra plama. | Lód topnieje i znowu jest wodą. | lod nauka-przemiany | 🧊
W co zamienia się woda, kiedy mocno się gotuje? | W parę 💨 {=pare / para / paruj} | W lód 🧊 {=lod}; W cukier 🍬 {cukie} | Unosi się nad garnkiem. | Gotująca się woda zamienia się w parę. | woda-postacie | 🍲
Ile postaci ma woda? | 3 {=3 / =trzy} | 1 {=1 / jeden / jedna}; 7 {=7 / siedem} | Wyliczaj: płynna z kranu, zimna i twarda, a ta nad garnkiem? | Woda, lód i para, czyli trzy. | woda-postacie | 💧
W jakiej temperaturze zamarza woda? | 0 °C {zero / =0} | 10 °C {dziesiec / =10}; 100 °C {=sto / =100} | Wtedy na termometrze nie ma ani plusa, ani minusa. | Woda zamarza w zerze stopni Celsjusza. | nauka-zamarzanie | 🌡️ | 1
W jakiej temperaturze wrze woda w garnku? | około 100 °C {=sto / =100} | około 20 °C {dwadz / =20}; około 0 °C {zero / =0} | To okrągła liczba z dwoma zerami. | Woda wrze w temperaturze około stu stopni Celsjusza. | nauka-wrzenie | ♨️ | 1
Co się stanie, gdy wrzucisz lód do szklanki z wodą? | Będzie pływał 🧊 {plyw / wierz} | Utonie ⚓ {uton / dno}; Wybuchnie 💥 {wybuc} | Pomyśl o lodzie na jeziorze zimą. | Lód pływa, bo jest trochę lżejszy od wody. | lod-plywa | 🥤 | 1
Która woda jest słona? | W morzu 🌊 {morz} | W rzece 🏞️ {rzec / rzek}; W kranie 🚰 {kran} | Widać tam fale i statki. | Słona jest woda w morzu. Sól niosą do niego rzeki. | morze-slone | 🧂
Dlaczego oszczędzamy wodę? | Do picia jest jej mało 🚰 {malo / pic} | Bo jest droga jak złoto 💰 {zlot / drog}; Bo na Ziemi prawie nie ma wody 🌍 {prawie} | Prawie cała woda na Ziemi jest słona. | Wody, którą można pić, jest na Ziemi bardzo mało. | woda-oszczedzac | 🚿 | 1
Mokry ręcznik po kilku godzinach jest suchy. Gdzie jest woda? | W powietrzu, jako para 💨 {powie / =pare / para} | W szafie 🚪 {szaf}; Schowała się w nitkach 🧵 {schow / nitk} | Nie widać jej, ale tam poleciała. | Woda wyparowała, czyli zamieniła się w parę. | woda-postacie | 🧺 | 2
Jak nazywa się przemiana lodu w wodę? | Topnienie {topni} | Zamarzanie {zamar / krzep}; Parowanie {parow} | Tak samo mówimy o śniegu na wiosnę. | Kiedy ciało stałe zmienia się w ciecz, mówimy: topnienie. | nauka-przemiany | 🧊 | 2
`,

  'm-rosliny': `
Która część rośliny pije wodę z ziemi? | Korzeń 🥕 {korz} | Kwiat 🌸 {kwiat}; Liść 🍃 {lisc} | Jest schowana pod ziemią. | Wodę z ziemi pije korzeń. | roslina-budowa | 🌱
Gdzie roślina łapie światło i robi sobie jedzenie? | W liściach 🍃 {lisc} | W korzeniach 🥕 {korz}; W płatkach 🌸 {plat} | Ta część jest zwykle zielona. | Światło łapią liście. Dzięki niemu z wody i gazu z powietrza powstaje w nich cukier. | roslina-budowa fotosynteza-prosto | ☀️
Co podtrzymuje roślinę i niesie wodę do liści? | Łodyga 🌿 {lodyg} | Owoc 🍎 {owoc}; Pyłek 🌼 {pylek} | Rośnie od ziemi aż do kwiatu. | To łodyga. U drzewa nazywa się pień. | roslina-budowa | 🌻
Czego potrzebuje roślina, żeby rosnąć? | Wody, światła i powietrza 💧 {wod / swiat / powie} | Tylko ciepła i ciemności 🌑 {ciepl / ciemn}; Tylko ziemi w doniczce 🪴 {ziemi / donicz} | Pomyśl, gdzie stawiamy doniczkę i czym ją podlewamy. | Rośliny potrzebują wody, światła i powietrza. | rosliny | 🌱
Co powstaje z kwiatu, gdy pyłek trafi na słupek? | Owoc z nasionami 🍎 {owoc / nasio} | Nowy korzeń 🥕 {korz}; Nowy liść 🍃 {lisc} | Wiosną jabłoń kwitnie, a jesienią coś z niej zrywamy. | Z kwiatu powstaje owoc z nasionami. | kwiat-budowa | 🌼 | 1
Po co kwiaty mają kolorowe płatki? | Żeby wabić owady 🐝 {owad / wab / pszcz} | Żeby grzać korzenie 🧦 {grza / korz}; Żeby łapać światło jak liście ☀️ {lapac / swiat} | Przylatują do nich pszczoły. | Kolorowe płatki wabią owady, które przenoszą pyłek. | kwiat-budowa | 🌺 | 1
Które z tych zwierząt jest ssakiem? | Pies 🐶 {pies / psy} | Bocian {bocia}; Karp 🐟 {karp} | U ssaków mama karmi małe mlekiem. | Pies to ssak, bo psia mama karmi szczeniaki mlekiem. | ssaki | 🍼 | 1
Od czego zaczyna się łańcuch pokarmowy? | Od rośliny 🌿 {rosli / traw} | Od lwa 🦁 {=lwa / lew}; Od bociana {bocia} | Tylko ona sama robi sobie jedzenie. | Łańcuch zaczyna się od rośliny. Potem ktoś ją zjada, a jego zjada ktoś następny. | lancuch-pokarmowy | 🔗 | 1
Co wylęga się z żabich jaj? | Kijanka {kijan} | Mała żabka z nogami {zabk / nogam}; Gąsienica 🐛 {gasie} | Ma ogon i pływa jak rybka. | Z jaj wylęgają się kijanki. Potem rosną im nogi, a ogon znika. | nauka-zaba | 🐸 | 1
W co zamienia się gąsienica, zanim zostanie motylem? | W poczwarkę {poczw} | W kijankę {kijan}; W pająka 🕷️ {pajak} | Wtedy się nie rusza i jest w środku osłonki. | Gąsienica zamienia się w poczwarkę, a z niej wychodzi motyl. | nauka-motyl | 🦋 | 1
Jak niektóre zwierzęta oszczędzają siły zimą? | Śpią zimowym snem 😴 {spi / snem / sen} | Biegają, żeby się rozgrzać 🏃 {biega / rozgr}; Jedzą dwa razy więcej niż latem 🍽️ {jedz / wiecej} | Oddychają wtedy bardzo rzadko. | Zapadają w sen zimowy. Serce bije im wtedy powolutku. | hibernacja | ❄️
Jak nazywa się najniższe piętro lasu? | Ściółka 🍂 {sciol} | Korony drzew 🌳 {koron}; Podszyt 🌿 {podsz} | Tworzą je opadłe liście i gałązki. | Na samym dole jest ściółka. | las-pietra | 🌲 | 2
`,

  'm-dbamy': `
Kapie woda z kranu. Co robisz? | Zakręcam kran 🚰 {zakre} | Zostawiam 🤷 {zosta}; Odkręcam mocniej 💦 {odkre / mocni} | Każda kropla się liczy. | Zakręcamy kran, bo wody do picia jest na Ziemi mało. | woda-oszczedzac | 💧
Wychodzisz z pokoju ostatni raz tego dnia. Co robisz ze światłem? | Gaszę 💡 {gasz / wylac} | Zostawiam na noc 🌙 {zosta / =noc}; Zapalam wszystkie ✨ {zapal} | Po co ma świecić pustym ścianom? | Gasimy światło, żeby oszczędzać prąd. | klimat | 🔌
Co jest lepsze dla przyrody, kiedy szkoła jest blisko? | Spacer albo rower 🚲 {space / rower / pieszo} | Jazda autem 🚗 {aute / auto / samoc}; Lot samolotem ✈️ {samol / =lot} | Ten sposób nie potrzebuje benzyny. | Spacer i rower nie potrzebują paliwa, a do tego są zdrowe. | - | 🏫
Masz jeszcze dobry kubek po jogurcie. Co z nim zrobisz? | Zrobię doniczkę 🪴 {donic / zrobi} | Rzucę w krzaki 🌳 {krzak / rzuc}; Spalę w ognisku 🔥 {spal / ogni} | Pomyśl, do czego jeszcze się przyda. | Rzeczy można używać drugi raz, na przykład kubek jako doniczkę. | - | 🥛
Co się dzieje z plastikową butelką w lesie? | Kruszy się latami na kawałki {krusz / kawal / latam} | Znika po jednym dniu {znika / dniu}; Wyrasta z niej drzewo 🌳 {wyras / drzew} | Plastik sam nie znika. | Plastik nie znika, tylko kruszy się na coraz mniejsze kawałki. Dlatego trafia do osobnego kosza. | plastik | 🌲 | 1
Idziesz na zakupy. Co lepiej zabrać? | Torbę z materiału 👜 {mater / torbe z} | Nową foliówkę za każdym razem 🛍️ {folio / nowa}; Trzy puste pudełka {pudel} | Można jej użyć setki razy. | Torby z materiału można używać bardzo długo. | - | 🛒
Znajdujesz w lesie gniazdo z jajkami. Co robisz? | Patrzę z daleka 👀 {patrz / dalek / zosta} | Zabieram jajka 🥚 {zabie}; Przenoszę do domu 🏠 {przen / domu} | Rodzice ptaków są niedaleko. | Gniazda nie ruszamy, bo ptaki wrócą do swoich jajek. | - | 🪺
Co znaczy zmiana klimatu? | Powoli robi się inaczej, na przykład cieplej 🌡️ {ciepl / inacz / powol} | Jutro spadnie deszcz 🌧️ {jutro / deszc}; Zmienia się pora roku 🍂 {pora} | Klimat to pogoda z wielu, wielu lat. | Klimat zmienia się powoli, przez lata. Dlatego dobrze oszczędzać prąd i wodę. | klimat | 🌍 | 2
`,

  'm-slonce': `
Czym jest Słońce? | Gwiazdą ⭐ {gwiaz} | Planetą 🪐 {plane}; Księżycem 🌙 {ksiez} | W nocy widać ich mnóstwo, a ta jest najbliżej nas. | Słońce to gwiazda, czyli wielka kula gorącego gazu. | slonce | ☀️
Dlaczego jest dzień i noc? | Bo Ziemia się kręci 🌍 {ziem / krec} | Bo Słońce gaśnie 🔌 {gasni}; Bo chmury zasłaniają niebo ☁️ {chmur} | Pomyśl o bączku. | Ziemia kręci się w kółko. Kiedy nasza strona patrzy na Słońce, mamy dzień. | dzien-noc | 🌗
Ile trwa jeden obrót Ziemi, czyli cała doba? | około 24 godzin {dwadziescia / =24} | około 7 dni {siedem / =7}; około 1 godziny {=jedn / =1} | Policz jeden cały dzień razem z nocą. | Doba trwa około dwudziestu czterech godzin. | dzien-noc | ⏰ | 1
Dlaczego Księżyc świeci w nocy? | Odbija światło Słońca 🔦 {odbij / slonc} | Świeci własnym światłem ✨ {wlasn}; Pali się na nim ogień 🔥 {ogien / pali} | Sam nie ma swojego światła. | Księżyc odbija światło Słońca, jak piłka oświetlona latarką. | ksiezyc-swieci | 🌙
Dlaczego Księżyc raz jest okrągły, a raz jak rogalik? | Widzimy różną część jasnej strony 🌓 {widzi / czesc / stron} | Ziemia rzuca na niego cień 🌍 {cien / rzuca}; Chowa się za morze 🌊 {chowa / morze} | Słońce zawsze oświetla jedną jego połowę. | Raz widzimy całą jasną stronę Księżyca, a raz tylko jej brzeżek. | ksiezyc-rogalik | 🌒 | 1
Ile planet krąży wokół Słońca? | 8 {=8 / osiem} | 3 {=3 / =trzy}; 20 {=20 / dwadzies} | Wyliczaj po kolei: Merkury, Wenus, Ziemia, Mars i dalej. | Osiem: Merkury, Wenus, Ziemia, Mars, Jowisz, Saturn, Uran i Neptun. | planety | 🪐
Na której planecie mieszkamy, licząc od Słońca? | Na trzeciej {trzec} | Na pierwszej {pierw}; Na ósmej {osma / osmej} | Przed nami są tylko Merkury i Wenus. | Ziemia jest trzecia od Słońca. | planety | ☀️ | 1
Dlaczego zmieniają się pory roku? | Ziemia jest pochylona i krąży wokół Słońca {pochy / krazy / przec} | Ziemia jest raz bliżej, a raz dalej od Słońca {bliz / dalej}; Wiatr przesuwa chmury {wiatr / chmur} | Gdy u nas jest zima, po drugiej stronie Ziemi trwa lato. | Ziemia krąży wokół Słońca lekko przechylona, dlatego mamy pory roku. | pory-roku | 🍂 | 2
Dlaczego piłka zawsze spada na ziemię? | Przyciąga ją grawitacja 🌍 {grawi / przyc} | Popycha ją wiatr 💨 {wiatr / popyc}; Boi się wysokości 😨 {boi / wysok} | To siła, która trzyma na Ziemi także nas. | Ziemia przyciąga wszystko do siebie. Ta siła to grawitacja. | grawitacja spadanie | ⚽ | 1
Jaki kształt ma Ziemia? | Kuli 🌍 {kul / okrag / pilk} | Talerza 🍽️ {taler / plask}; Pudełka 📦 {pudel / szesc} | Popatrz na globus. | Ziemia jest kulą, tylko troszeczkę spłaszczoną. | ziemia ziemia-okragla | 🌐
Czy można patrzeć prosto w Słońce? | Nie, bo szkodzi oczom 🚫 {=nie / szkod} | Tak, ile się chce 👀 {=tak / ile}; Tylko rano 🌅 {rano} | Pomyśl, co wtedy czują oczy. | W Słońce nigdy nie patrzymy, bo to szkodzi oczom. | slonce zacmienie-slonca | 🕶️
Co podczas burzy dociera do nas najpierw? | Błysk ⚡ {blysk / swiat} | Grzmot 🔊 {grzmo / huk}; Zapach deszczu 👃 {zapac / deszc} | Światło biegnie szybciej niż dźwięk. | Najpierw widać błyskawicę, a potem słychać grzmot, bo światło jest szybsze. | burza | ⛈️ | 1
`,

  'm-polska': `
Jakie miasto jest stolicą Polski? | Warszawa {warsz} | Kraków {krako}; Gdańsk {gdans} | Leży nad Wisłą i stoi tam Pałac Kultury. | Stolicą Polski jest Warszawa. | r-miasto-pl | 🏛️
Jakie kolory ma flaga Polski? | Biały i czerwony ⚪🔴 {bial+czerw} | Niebieski i żółty 🔵🟡 {nieb / zolt}; Zielony i czarny 🟢⚫ {ziel / czarn} | Jeden kolor jest jak śnieg, a drugi jak truskawka. | Flaga Polski jest biało-czerwona. Biały pas jest na górze. | nauka-symbole | 🇵🇱
Jaki ptak jest w godle Polski? | Orzeł biały 🦅 {orzel / orla} | Bocian {bocia}; Sowa 🦉 {sowa} | Ma na głowie złotą koronę. | W godle Polski jest orzeł biały w złotej koronie. | nauka-symbole | 👑
Jak nazywa się hymn Polski? | Mazurek Dąbrowskiego {mazur / dabro} | Rota {=rota}; Bogurodzica {bogur} | W tytule jest nazwa polskiego tańca. | Hymn Polski to Mazurek Dąbrowskiego. | hymn | 🎺
Jaka rzeka jest najdłuższa w Polsce? | Wisła {wisl} | Odra {odra / odre}; Warta {wart} | Płynie przez Kraków i Warszawę. | Najdłuższa jest Wisła. Płynie od gór aż do Bałtyku. | r-rzeka-pl | 🏞️
Nad jakim morzem leży Polska? | Nad Bałtykiem {balty} | Nad Morzem Czarnym {czarn}; Nad Morzem Czerwonym {czerw} | Jego nazwa zaczyna się na literę be. | Polska leży nad Bałtykiem, na północy kraju jest jego brzeg. | nauka-baltyk | 🏖️
Jakie góry są najwyższe w Polsce? | Tatry {tatr} | Sudety {sudet}; Góry Świętokrzyskie {swiet} | Leżą na południu, koło Zakopanego. | Najwyższe góry w Polsce to Tatry. | gory | 🏔️
Jaki szczyt jest najwyższy w Polsce? | Rysy {rysy / rysow} | Śnieżka {sniez}; Giewont {giewo} | Ta nazwa kojarzy się z kreskami na szkle. | Najwyższe są Rysy w Tatrach. | r-gora-pl | 🚩 | 1
Ile krajów sąsiaduje z Polską? | 7 {=7 / siedem} | 3 {=3 / =trzy}; 12 {=12 / dwanas} | Policz je na mapie, dookoła granicy. | Siedem: Niemcy, Czechy, Słowacja, Ukraina, Białoruś, Litwa i Rosja. | nauka-sasiedzi | 🗺️ | 1
Które państwo jest naszym sąsiadem? | Czechy 🇨🇿 {czech} | Hiszpania 🇪🇸 {hiszp}; Japonia 🇯🇵 {japon} | Szukaj na południe od Polski. | Czechy są naszym sąsiadem na południu. | nauka-sasiedzi | 🧭
Który kraj leży na zachód od Polski? | Niemcy 🇩🇪 {niemc} | Ukraina 🇺🇦 {ukrai}; Litwa 🇱🇹 {litw} | Na mapie to lewa strona. | Na zachodzie sąsiadujemy z Niemcami. | nauka-sasiedzi | ⬅️ | 1
Gdzie na mapie jest zwykle północ? | Na górze ⬆️ {gorz / gora} | Na dole ⬇️ {dole / dol}; Z prawej ➡️ {praw} | Tam wskazuje igła kompasu, kiedy ułożysz mapę. | Północ na mapie jest zwykle na górze. | polnoc | 🧭
Od czego Polska się zaczęła, więcej niż tysiąc lat temu? | Od chrztu Mieszka 👑 {chrzt / miesz} | Od bitwy pod Grunwaldem ⚔️ {grunw / bitw}; Od rządów Kazimierza Wielkiego 🧱 {kazim / rzad} | Mieszko był pierwszym księciem, którego znamy. | Często mówi się, że Polska zaczęła się od chrztu Mieszka Pierwszego. | poczatek-polski | 🏰 | 1
Kto był pierwszym królem Polski? | Bolesław Chrobry {bole / chrob} | Mieszko Pierwszy {miesz}; Kazimierz Wielki {kazim} | Pierwszy książę jeszcze nie miał korony. Dostał ją dopiero jego syn. | Pierwszym królem był Bolesław Chrobry. | chrobry | 🤴 | 2
Na ile województw dzieli się Polska? | 16 {=16 / szesn} | 17 {=17 / siedemn}; 49 {=49 / czterdz} | Policz je na mapie Polski. | Polska ma szesnaście województw. | wojewodztwa | 🗺️ | 2
`,

  // ================================================================ klasy 1–3: życie, uczucia, internet

  'm-pomoc': `
Pod jaki jeden numer zadzwonisz po każdą pomoc? | 112 {=112 / sto dwan / dwanasc} | 100 {=100 / =sto}; 911 {=911 / dziewiecset} | Działa w całej Unii Europejskiej. | Numer alarmowy to sto dwanaście. | nauka-numery numer-alarmowy | 📞
Jaki numer ma straż pożarna? | 998 {=998 / osiem} | 997 {=997 / siedem}; 999 {=999} | Ostatnia cyfra wygląda jak dwa zwinięte węże strażackie. | Straż pożarna to dziewięć, dziewięć, osiem. Działa też sto dwanaście. | nauka-numery | 🚒 | 1
Jaki numer ma pogotowie? | 999 {=999} | 998 {=998 / osiem}; 997 {=997 / siedem} | Ma trzy takie same cyfry. | Pogotowie ratunkowe to trzy dziewiątki. | nauka-numery | 🚑 | 1
Jaki numer ma policja? | 997 {=997 / siedem} | 998 {=998 / osiem}; 999 {=999} | Ostatnia cyfra jest najmniejsza z tych trzech numerów. | Policja to dziewięć, dziewięć, siedem. | nauka-numery | 🚓 | 1
Dzwonisz po pomoc. Co jest najważniejsze? | Gdzie jestem i co się stało 📍 {gdzie / stalo} | Ile mam lat 🎂 {ile / =lat}; Jaką mam ocenę 📝 {ocen} | Ratownicy muszą trafić na miejsce. | Mówimy, gdzie jesteśmy i co się stało, i odpowiadamy na pytania. | nauka-wezwanie | ☎️
Kto pierwszy kończy rozmowę z numerem alarmowym? | Osoba, która odebrała 🎧 {osob / odebr} | Ja, jak najszybciej 🏃 {=ja / najsz}; Nikt nigdy 🤷 {nikt / nigdy} | Może jeszcze o coś zapytać. | Nie rozłączamy się pierwsi, bo mogą być jeszcze pytania. | - | 📞 | 1
Komuś leci krew z nosa. Jak ma trzymać głowę? | Lekko do przodu ⬇️ {przod} | Mocno do tyłu ⬆️ {tylu / tyl}; Na dół, robiąc fikołka 🤸 {fikol} | Krew nie może spływać do gardła. | Siadamy i pochylamy głowę lekko do przodu. I wołamy kogoś dorosłego. | nauka-krew-z-nosa | 👃 | 1
Czujesz w domu dziwny zapach gazu. Co robisz? | Wychodzę i mówię dorosłym 🏃 {wycho / doros / mowi} | Zapalam światło 💡 {swiat}; Zapalam zapałkę 🔥 {zapalk} | Iskra może być wtedy niebezpieczna. | Przy zapachu gazu niczego nie włączamy, tylko od razu wychodzimy i mówimy dorosłym. | - | 👃 | 1
Kiedy można bezpiecznie wejść na pasy? | Gdy auta stoją 🚦 {stoj / stana} | Gdy bardzo się spieszę 🏃 {spies}; Gdy piszę wiadomość 📱 {pisz / wiado} | Najpierw patrzymy w obie strony. | Czekamy, aż auta się zatrzymają. Na pasach nie biegniemy i nie patrzymy w telefon. | nauka-przebieganie nauka-telefon-na-pasach | 🚸
Idziesz po ciemku drogą za miastem. Co musisz mieć? | Odblask ✨ {odbla} | Parasol ☂️ {paras}; Słuchawki 🎧 {slucha} | Świeci, kiedy padnie na niego światło auta. | Po zmierzchu za miastem trzeba mieć odblask. Tak mówi prawo. | nauka-odblaski | 🌙
Dlaczego nie wchodzimy na jezdnię zza stojącego auta? | Kierowcy nas nie widzą 🚗 {widz / kiero} | Bo auto jest brudne 🧽 {brudn}; Bo to nudne 🥱 {nudn} | Pomyśl, co widzi ktoś, kto jedzie. | Zza auta nic nie widać: ani my kierowcy, ani kierowca nas. Prawo tego zabrania. | nauka-zza-auta | 🚙 | 1
Pod jaki numer dziecko może zadzwonić za darmo, gdy jest mu bardzo źle? | 116 111 {=116 / sto szesn / szesna / zaufa} | 123 456 {=123 / dwadz}; 998 🚒 {=998 / osiem} | To telefon zaufania dla dzieci. | Telefon zaufania to sto szesnaście, sto jedenaście. Jest darmowy i działa dzień i noc. Zawsze można też powiedzieć komuś dorosłemu. | nauka-telefon-zaufania | 💛
Ktoś w klasie ciągle komuś dokucza. Co robisz? | Mówię nauczycielce albo rodzicom 🗣️ {mowi / naucz / rodzi / powie} | Dokuczam razem z nim 😈 {razem / dokuc}; Nagrywam filmik 📱 {nagry / filmi} | Proszenie o pomoc to nie skarżenie. | Kiedy komuś dzieje się krzywda, mówimy o tym dorosłemu. | - | 🏫
`,

  'm-net': `
Które hasło jest najlepsze? | ptak-komin-zupa-lina {komin / ptak / zupa} | 1234 {=1234 / jeden / tysia}; moje imię {imie} | Dobre hasło jest długie i nic o tobie nie mówi. | Najlepsze są przypadkowe słowa, które do siebie nie pasują. Takie hasło jest długie. | dobre-haslo | 🔑
Komu możesz podać swoje hasło? | Rodzicom 👨‍👩‍👧 {rodzi / mam / tat} | Koledze z gry 🎮 {koled / gry}; Każdemu, kto zapyta 🗣️ {kazde} | To ktoś, kto się tobą opiekuje. | Hasło znają tylko rodzice. | dobre-haslo | 🤫
Ktoś w grze chce poznać twój adres. Co robisz? | Nie podaję, mówię rodzicom 🚫 {=nie / rodzi / mowi} | Piszę adres 🏠 {adres / pisze}; Wysyłam zdjęcie domu 📷 {zdjec / wysyl} | W internecie nie wiesz, kto jest po drugiej stronie. | Adresu, szkoły i telefonu nie podajemy. Mówimy o tym rodzicom. | - | 🎮
Dostajesz wiadomość o wielkiej nagrodzie i link. Co robisz? | Nie klikam, pokazuję dorosłemu 🛑 {=nie / pokaz / doros} | Klikam szybko 👆 {klikam szyb / szybk}; Wysyłam kolegom 📤 {koleg / wysyl} | Czy naprawdę bierzesz udział w jakimś konkursie? | Takie wiadomości to często oszustwo. Nie klikamy i pokazujemy je dorosłemu. | - | 🎁
Czy sztuczna inteligencja może się pomylić? | Tak, potrafi zmyślać 🤖 {=tak / zmysl / pomyl} | Nie, zawsze ma rację 👑 {=nie / racje}; Tylko w nocy 🌙 {nocy} | Pandziczek też tak ma. | AI czasem zmyśla i brzmi przy tym bardzo pewnie. Dlatego ważne rzeczy sprawdzamy. | ai-myli | 🧐
Jak sprawdzisz, czy coś z internetu jest prawdą? | W encyklopedii albo z dorosłym 📚 {encyk / doros / ksiaz} | Zapytam tę samą stronę 🔁 {samo / sama / stron}; Policzę wykrzykniki ❗ {wykrz / polic} | Potrzebne jest drugie, pewne miejsce. | Ważne rzeczy sprawdzamy w drugim miejscu, na przykład w encyklopedii albo z kimś dorosłym. | ai-myli | 🔎
Widzisz w telefonie coś, co cię przestraszyło. Co robisz? | Odkładam i mówię dorosłemu 🗣️ {odkla / mowi / doros} | Oglądam do końca 👀 {oglad / konca}; Nikomu nie mówię 🤐 {nikom} | To nie twoja wina. | Odkładamy telefon i mówimy o tym dorosłemu. To nie twoja wina. | - | 📱
Kolega wysyła śmieszne, ale niemiłe zdjęcie innego dziecka. Co robisz? | Nie wysyłam dalej, mówię dorosłemu ✋ {=nie / doros / mowi} | Wysyłam całej klasie 📤 {klasi / calej}; Dopisuję coś niemiłego ✍️ {dopis} | Pomyśl, jak czuje się osoba ze zdjęcia. | Takich zdjęć nie wysyłamy dalej, bo to kogoś rani. | - | 🖼️ | 1
Kiedy telefon najlepiej odłożyć? | Przed snem 🌙 {snem / spani / spac} | Nigdy 🔋 {nigdy}; Dopiero gdy się rozładuje 🔋 {rozlad / dopier} | Głowa potrzebuje spokoju, żeby odpocząć. | Przed snem odkładamy ekran, żeby głowa mogła odpocząć. | - | 📵
Chcesz wrzucić do sieci zdjęcie z koleżanką. Co najpierw? | Pytam ją i rodziców 🙋 {pyta / zapyt / rodzi} | Wrzucam od razu 🚀 {wrzuc / razu}; Dorysowuję wąsy 🥸 {wasy / dorys} | To także jej zdjęcie. | Najpierw pytamy osobę ze zdjęcia i rodziców. | - | 📸 | 1
Co to jest Wi-Fi? | Internet bez kabla 📶 {inter / kabla} | Program do filmów 🎬 {filmo / program}; Pamięć w telefonie 📱 {pamie} | Pudełko w domu wysyła niewidzialne fale. | Wi-Fi to internet bez kabla, przez niewidzialne fale. | wifi | 🛜 | 1
`,

  'm-emocje': `
Jutro jest klasówka i ściska cię w brzuchu. Jak nazwiesz to uczucie? | Stres 😰 {stres / nerwy / dener} | Duma 🏅 {duma / dume}; Nuda 🥱 {nuda / nudze} | Wielu ludzi czuje to przed występem. | To stres. Trochę stresu jest normalne, a pomaga powolne oddychanie i rozmowa. | - | 📝
Kolega dostał lepszy prezent i jest ci nieprzyjemnie. Co to za uczucie? | Zazdrość 😒 {zazdr} | Strach 😨 {strac}; Wdzięczność 💝 {wdzie} | Chcemy mieć to, co ma ktoś inny. | To zazdrość. Każdy ją czasem czuje. Dobrze ją nazwać i nikomu nie dokuczać. | - | 🎁
Ktoś ci pomógł i jest ci miło. Co czujesz? | Wdzięczność 💝 {wdzie} | Złość 😠 {zlos}; Zazdrość 😒 {zazdr} | Chcemy wtedy powiedzieć: dziękuję. | To wdzięczność. | - | 🤝
Bardzo się złościsz na brata. Co robisz najpierw? | Odchodzę i oddycham 🌬️ {odcho / oddyc} | Oddaję mocniej 👊 {oddaj / mocni}; Psuję jego zabawkę 🧸 {psuje / zabaw} | Najpierw trzeba trochę ochłonąć. | Najpierw się uspokajamy, a dopiero potem rozmawiamy. | - | 😤
Koleżanka mówi: przestań, to nie jest śmieszne. Co robisz? | Przestaję i przepraszam ✋ {przes / przep} | Robię to dalej 😆 {dalej}; Mówię, że przesadza 🙄 {przesad} | Żart jest dobry, kiedy śmieją się wszyscy. | Kiedy ktoś mówi: przestań, przestajemy od razu. | - | 🗯️
Od wielu dni jest ci smutno. Co pomoże? | Powiem o tym komuś dorosłemu 🗣️ {powie / doros / mam / tat} | Nikomu nie powiem 🤐 {nikom}; Udam, że wszystko gra 🎭 {udam / udaje} | Z ciężkim plecakiem łatwiej iść we dwoje. | O długim smutku mówimy dorosłemu, komu ufamy: rodzicom, babci albo pani w szkole. | - | 🌧️
Przegrywasz w grę. Co możesz powiedzieć? | Dobra gra, gratuluję 🤝 {gratu / dobra} | To oszustwo 😡 {oszus}; Już nigdy nie zagram 🚪 {nigdy} | Pomyśl, co miło usłyszeć, kiedy się wygra. | Gratulujemy i gramy jeszcze raz. Przegrywania też można się nauczyć. | - | 🎲
Nowy uczeń stoi sam na przerwie. Co robisz? | Zapraszam do zabawy 🙋 {zapra / zabaw / pobaw} | Śmieję się z niego 😆 {smiej}; Udaję, że go nie widzę 🙈 {udaje / widze} | Pierwszy dzień w nowym miejscu jest trudny. | Wystarczy krótkie: chodź do nas! | - | 🏫
`,

  'm-pieniadze': `
Co jest potrzebą, a nie zachcianką? | Ciepła kurtka na zimę 🧥 {kurtk} | Piąta lalka 🪆 {lalk}; Trzeci lizak 🍭 {lizak} | Bez czego trudno żyć? | Kurtka zimą jest potrzebna. Lalka i lizak są miłe, ale da się bez nich obejść. | - | 🛒
Co jest zachcianką? | Naklejki z autami 🚗 {nakle} | Woda do picia 💧 {wod}; Lekarstwo 💊 {lekar} | Szukaj rzeczy, bez której nic złego się nie stanie. | Naklejki są fajne, ale nie są potrzebne do życia. | - | ✨
Chcesz kupić grę za pięćdziesiąt złotych, a masz dwadzieścia. Co robisz? | Oszczędzam 🐷 {oszcz / zbier / odkla} | Pożyczam od wszystkich 🤲 {pozyc}; Wydaję na lody 🍦 {lody / wydaj} | Trochę cierpliwości i skarbonka. | Odkładamy po trochu, aż uzbieramy całą kwotę. | - | 🎮
Po co jest reklama? | Żebyśmy coś kupili 🛍️ {kupil / kupi / sprze} | Żeby nam pomóc zasnąć 😴 {zasna}; Żeby uczyć liczyć 🔢 {liczy / uczyc} | Kto za nią płaci? | Reklama ma nas przekonać do kupienia. Dlatego mówi tylko o tym, co dobre. | - | 📺
W reklamie robot sam lata. Co warto zrobić przed zakupem? | Sprawdzić, czy to prawda 🔎 {spraw / prawd} | Kupić dwa 🛒 {dwa / kupic}; Uwierzyć od razu ✨ {uwier / razu} | W reklamie często pokazują rzeczy lepsze, niż są. | Najpierw sprawdzamy z dorosłym, co ta rzecz naprawdę potrafi. | - | 🤖 | 1
Co dostajesz po zapłaceniu w sklepie i warto to sprawdzić? | Paragon i resztę 🧾 {parag / reszt} | Bilet do kina 🎟️ {bilet / kina}; Nową torebkę 👜 {toreb} | Jest na nim lista zakupów. | Dostajemy paragon i resztę. Można policzyć, czy wszystko się zgadza. | - | 🛒 | 1
Które pieniądze są w Polsce? | Złote i grosze 🪙 {zlot / grosz} | Euro i centy 💶 {euro / cent}; Dolary 💵 {dolar} | Jedna nazwa kojarzy się z błyszczącym metalem. | W Polsce płacimy złotymi i groszami. | - | 💰
`,

  // ================================================================ klasy 1–3: język polski

  'm-czytam': `
Przeczytaj po cichu to, co jest na tablicy. Co niosła Zosia? | Parasol ☂️ | Balon 🎈; Lalkę 🪆 | Wróć do pierwszego zdania. | Zosia niosła parasol. | - | #Zosia niosła nowy parasol. / Nagle zawiał wiatr / i parasol odleciał.
Przeczytaj po cichu tekst na tablicy. Kto spał w pudełku? | Kot 🐱 {=kot / kote} | Pies 🐶 {=pies / piese}; Chomik 🐹 | Szukaj zwierzęcia w ostatnim zdaniu. | W pudełku spał kot. | - | #Olek szukał kota w całym domu. / Pies tylko machał ogonem. / A kot spał w pudełku po butach.
Przeczytaj tekst na tablicy. Kiedy Kuba był nad jeziorem? | Latem ☀️ {lat} | Zimą ⛄ {zim}; Jesienią 🍂 {jesien} | Szukaj słowa wakacje. | Kuba był nad jeziorem latem, bo to były wakacje. | - | #W wakacje Kuba pływał w jeziorze. / Woda była ciepła, / a na brzegu kwitły maki.
Przeczytaj tekst na tablicy. Dlaczego Hania założyła kalosze? | Bo padał deszcz 🌧️ {deszc / padal} | Bo świeciło słońce ☀️ {slonc / swiec}; Bo zgubiła buty 👟 {zgubi} | Co znaczy: lało jak z cebra? | Były kałuże i padał deszcz. | - | #Od rana lało jak z cebra. / Hania założyła kalosze / i wskoczyła do kałuży.
Przeczytaj przepis na tablicy. Co robimy na końcu? | Jemy kanapkę 🥪 {jemy / kanap / zjada} | Kroimy pomidora 🍅 {kroim / pomid}; Smarujemy chleb 🧈 {smaru / chleb} | Spójrz na ostatnią linijkę. | Na końcu jemy kanapkę. | - | #1. Posmaruj chleb masłem. / 2. Pokrój pomidora. / 3. Ułóż pomidora na chlebie. / 4. Zjedz kanapkę.
Przeczytaj ogłoszenie na tablicy. Co zginęło? | Rękawiczka 🧤 {rekaw} | Czapka 🧢 {czapk}; Szalik 🧣 {szali} | Popatrz na pierwszą linijkę. | Zginęła rękawiczka, i to czerwona. | - | #ZGINĘŁA RĘKAWICZKA / Czerwona, z białą gwiazdką. / Proszę ją zanieść do sekretariatu.
Przeczytaj tekst na tablicy. Kto zjadł sernik? | Pies 🐶 {=pies / piese} | Dziadek 👴 {dziad}; Ania 👧 {=ania / =ani} | Kto miał okruszki na nosie? | Pies, bo miał na nosie okruszki. Tekst nie mówi tego wprost, trzeba się domyślić! | - | #Sernik zniknął ze stołu. / Dziadek i Ania byli w ogrodzie. / Pies miał okruszki na nosie. | 1
Przeczytaj plan na tablicy. Co jest po matematyce? | Plastyka 🎨 {plast} | Polski 📖 {polsk}; Basen 🏊 {basen} | Znajdź matematykę i spójrz o linijkę niżej. | Po matematyce jest plastyka. | - | #1. polski / 2. matematyka / 3. plastyka / 4. basen
Przeczytaj tekst na tablicy. Jak czuł się Tymek? | Był dumny 🏅 {dumny / duma} | Był zły 😠 {=zly / zlosc}; Był śpiący 😴 {spiac} | Co Tymek zrobił sam i jak wtedy stał? | Był dumny, bo sam zbudował karmnik. | - | #Tymek sam zbudował karmnik. / Stał prosto i uśmiechał się, / kiedy przyleciała pierwsza sikorka. | 1
Przeczytaj tekst na tablicy. Ile osób pojechało do zoo? | 4 {=4 / czter} | 3 {=3 / =trzy / =troje}; 5 {=5 / =piec} | Policz wszystkich, także osobę, która opowiada. | Mama, tata, Lena i ja. Razem cztery osoby. | - | #Mama, tata, Lena i ja / pojechaliśmy do zoo. / Najdłużej staliśmy przy pandach. | 1
Przeczytaj zaproszenie na tablicy. Kiedy są urodziny? | W sobotę {sobot} | W piątek {piate}; W niedzielę {niedz} | Szukaj nazwy dnia tygodnia. | Urodziny są w sobotę o piętnastej. | - | #Zapraszam na moje urodziny! / Sobota, godzina 15.00. / Będzie tort i podchody. Olek
Przeczytaj tekst na tablicy. Co zrobił jeż, kiedy przyszedł pies? | Zwinął się w kulkę 🦔 {zwina / kulk} | Uciekł na drzewo 🌳 {uciek / drzew}; Zaszczekał 🐶 {zaszc / szcze} | Wróć do drugiego zdania. | Jeż zwinął się w kulkę. | - | #Pies powąchał jeża. / Jeż od razu zwinął się w kulkę. / Pies pisnął i odszedł.
Przeczytaj tekst na tablicy. Dlaczego babcia wróciła do sklepu? | Zapomniała mleka 🥛 {mlek / zapom} | Zgubiła klucze 🔑 {klucz / zgubi}; Chciała kupić kapelusz 👒 {kapel} | Czego nie było w torbie? | Zapomniała mleka, a bez niego nie będzie naleśników. | - | #Babcia miała w torbie mąkę i jajka. / „A mleko?”, zawołała nagle / i wróciła do sklepu. | 1
`,

  'm-zdania': `
Mama pyta: co dziś było w szkole. Jaki znak postawisz na końcu? | Znak zapytania ? {zapyt / pytaj} | Kropka . {kropk}; Wykrzyknik ! {wykrz} | Mama czeka na odpowiedź. | O coś pytamy, więc na końcu stoi znak zapytania. | kropka nauka-rodzaje-zdan | #Co dziś było w szkole _
Opowiadasz spokojnie: w sobotę byliśmy w lesie. Jaki znak postawisz? | Kropka . {kropk} | Znak zapytania ? {zapyt / pytaj}; Przecinek , {przec} | To zwykłe zdanie, które kończy myśl. | Zwykłe zdanie kończy kropka. | kropka | #W sobotę byliśmy w lesie _
Wołasz głośno do kolegi: uwaga, piłka. Jaki znak postawisz? | Wykrzyknik ! {wykrz} | Znak zapytania ? {zapyt / pytaj}; Przecinek , {przec} | Tak zapisujemy głośne wołanie. | Kiedy wołamy, stawiamy wykrzyknik. | kropka | #Uwaga, piłka _
Pytasz babcię: czy masz jeszcze pierogi. Jaki znak postawisz? | Znak zapytania ? {zapyt / pytaj} | Kropka . {kropk}; Wykrzyknik ! {wykrz} | Zdanie zaczyna się od słowa czy. | Zdanie ze słowem czy na początku zwykle o coś pyta, więc na końcu stoi znak zapytania. | kropka | #Czy masz jeszcze pierogi _
Piszesz w pamiętniku: dziś padał śnieg. Jaki znak postawisz? | Kropka . {kropk} | Znak zapytania ? {zapyt / pytaj}; Dwukropek : {dwukr} | Tylko o czymś opowiadasz. | Kiedy o czymś opowiadamy, zdanie kończy kropka. | kropka | #Dziś padał śnieg _
Wasza drużyna wygrywa mecz i krzyczysz: hurra. Jaki znak postawisz? | Wykrzyknik ! {wykrz} | Przecinek , {przec}; Znak zapytania ? {zapyt / pytaj} | To wielka radość. | Radosny okrzyk kończy wykrzyknik. | kropka | #Hurra _
Popatrz na tablicę. Jakie to zdanie? | Pytające {pytaj} | Oznajmujące {oznaj}; Rozkazujące {rozka} | Spójrz na znak na końcu. | To zdanie o coś pyta, więc jest pytające. | nauka-rodzaje-zdan | #Gdzie mieszka jeż? | 1
Popatrz na tablicę. Jakie to zdanie? | Oznajmujące {oznaj} | Pytające {pytaj}; Rozkazujące {rozka} | Ktoś o czymś nas informuje. | To zdanie o czymś informuje, więc jest oznajmujące. | nauka-rodzaje-zdan | #Jeż mieszka w ogrodzie. | 1
Popatrz na tablicę. Jakie to zdanie? | Rozkazujące {rozka} | Pytające {pytaj}; Oznajmujące {oznaj} | Ktoś mówi, co trzeba zrobić. | To zdanie każe coś zrobić, więc jest rozkazujące. | nauka-rodzaje-zdan | #Zamknij, proszę, okno. | 1
Popatrz na tablicę. Jakie to zdanie? | Rozkazujące {rozka} | Oznajmujące {oznaj}; Pytające {pytaj} | Tak mówi trener na treningu. | To polecenie, więc zdanie jest rozkazujące. | nauka-rodzaje-zdan | #Biegnij szybciej! | 1
Popatrz na tablicę. Jakie to zdanie? | Oznajmujące {oznaj} | Rozkazujące {rozka}; Pytające {pytaj} | Czy ktoś pyta albo każe? Nie. Ktoś po prostu mówi, jak jest. | To zdanie mówi, jak jest, więc jest oznajmujące. | nauka-rodzaje-zdan | #Kot śpi na parapecie. | 1
Od czego zaczyna się każde zdanie? | Od wielkiej litery 🔠 {wielk / duzej} | Od kropki . {kropk}; Od liczby 🔢 {liczb} | Popatrz na początek dowolnej książki. | Zdanie zaczyna się wielką literą. | zdanie wielka-litera | #Ala ma kota.
Co wpisujemy między wyliczane rzeczy: jabłka, gruszki, śliwki? | Przecinek , {przec} | Kropkę . {kropk}; Znak zapytania ? {zapyt / pytaj} | To mały ogonek na dole linijki. | Przy wyliczaniu stawiamy przecinki. | nauka-przecinek | #jabłka _ gruszki _ śliwki | 1
`,

  'm-rodzina': `
Które słowo należy do rodziny słowa dom? | domownik {domow} | dymek {dymek}; pomidor {pomid} | Szukaj słowa, które opowiada o domu. | Domownik to ktoś, kto mieszka w domu. | - | 🏠
Które słowo należy do rodziny słowa las? | leśniczy {lesni} | laska {laska}; lalka {lalka} | W rodzinie litery mogą się trochę zmieniać. | Leśniczy opiekuje się lasem. | - | 🌲
Które słowo należy do rodziny słowa ryba? | rybak {rybak} | grzyb {grzyb}; ryczeć {rycze} | Kto łowi ryby? | Rybak łowi ryby. | - | 🐟
Które słowo należy do rodziny słowa kot? | kociak {kocia} | kotlet {kotle}; kotwica {kotwi} | Pomyśl o małym zwierzątku. | Kociak to mały kot. Kotlet tylko tak samo się zaczyna. | - | 🐱
Które słowo należy do rodziny słowa kwiat? | kwiaciarnia {kwiac} | kwadrat {kwadr}; kwaśny {kwasn} | Tam kupujemy bukiet. | W kwiaciarni sprzedają kwiaty. | - | 🌷
Które słowo należy do rodziny słowa zima? | zimowy {zimow} | ziemniak {ziemn}; zamek {zamek} | Jaka jest kurtka na mróz? | Zimowy to znaczy na zimę. | - | ❄️
Które słowo należy do rodziny słowa lis? | lisek {lisek} | lista {lista}; listonosz {listo} | Mały rudy zwierzak. | Lisek to mały lis. Listonosz jest z rodziny słowa list. | - | 🦊
Które słowo należy do rodziny słowa list? | listonosz {listo} | liść {lisc}; lisek {lisek} | Kto przynosi pocztę? | Listonosz nosi listy. | - | ✉️
Które słowo należy do rodziny słowa koń? | konny {konny} | koniec {konie}; koncert {konce} | Szukaj słowa o jeździe na tym zwierzęciu. | Konny, na przykład wyścig konny. Koniec tylko brzmi podobnie. | - | 🐴 | 1
Które słowo należy do rodziny słowa sól? | solniczka {solni} | solista {solis}; soczek {socze} | Stoi na stole obok pieprzu. | W solniczce jest sól. | - | 🧂 | 1
Które słowo należy do rodziny słowa ogród? | ogrodnik {ogrod} | ogórek {ogore}; ogień {ogien} | Kto dba o grządki i drzewka? | Ogrodnik pracuje w ogrodzie. Dlatego ogród piszemy przez ó kreskowane, bo mówimy ogrodnik. | - | 🪴 | 1
Które słowo należy do rodziny słowa morze? | morski {morsk} | może {moze}; mroźny {mrozn} | Jaki jest wiatr nad Bałtykiem? | Morski znaczy od morza. Słowo może z zet z kropką znaczy coś innego. | - | 🌊 | 1
Które słowo należy do rodziny słowa śnieg? | śnieżka {snie} | śniadanie {snia}; ślimak {slima} | Rzucamy nią zimą. | Śnieżka jest ze śniegu. | - | ☃️
Które słowo należy do rodziny słowa mleko? | mleczny {mlecz} | młotek {mlote}; mięta {mieta} | Jaka jest czekolada z dodatkiem mleka? | Mleczny znaczy z mleka albo z mlekiem. | - | 🥛
Które słowo należy do rodziny słowa wiatr? | wiatrak {wiatr} | wiadro {wiadr}; wiara {wiara} | Kręci się, kiedy wieje. | Wiatrak kręci się na wietrze. | - | 💨
Które słowo należy do rodziny słowa praca? | pracownik {praco} | pralka {pralk}; prawda {prawd} | Kto chodzi do pracy? | Pracownik to ktoś, kto pracuje. | - | 💼 | 1
Które słowo należy do rodziny słowa zegar? | zegarmistrz {zegar} | zagadka {zagad}; żagiel {zagie} | Kto naprawia zegarki? | Zegarmistrz naprawia zegary. | - | ⏰ | 1
Które słowo należy do rodziny słowa szkoła? | szkolny {szkol} | szklanka {szkla}; szkoda {szkod} | Jaki jest autobus, który wozi uczniów? | Szkolny znaczy ze szkoły. Szklanka jest z rodziny słowa szkło. | - | 🏫 | 1
`,

  // ================================================================ klasy 4–6: język polski

  's-zdanie': `
Znajdź orzeczenie, czyli słowo, które mówi, co ktoś robi. | szczeka {szcze} | pies {=pies}; głośno {glosn} | Zapytaj: co robi pies? | Co robi pies? Szczeka. To jest orzeczenie. | czasownik | #Mały pies głośno szczeka.
Znajdź podmiot, czyli kogoś, kto wykonuje czynność. | babcia {babci} | piecze {piecz}; szarlotkę {szarl} | Zapytaj: kto piecze? | Kto piecze? Babcia. To jest podmiot. | nauka-przypadki | #Nasza babcia piecze szarlotkę.
Znajdź orzeczenie. | czytają {czyta} | uczniowie {uczni}; książki {ksiaz} | Zapytaj: co robią uczniowie? | Co robią uczniowie? Czytają. To orzeczenie. | czasownik | #Uczniowie czytają książki.
Znajdź podmiot. | wiatr {wiatr} | połamał {polam}; gałęzie {galez} | Zapytaj: co połamało gałęzie? | Co połamało gałęzie? Wiatr. To podmiot, choć nie jest osobą. | nauka-przypadki | #W nocy wiatr połamał gałęzie. | 1
Znajdź orzeczenie. | zasnął {zasna} | zmęczony {zmecz}; kierowca {kiero} | Zapytaj: co zrobił kierowca? | Co zrobił kierowca? Zasnął. To orzeczenie. | czasownik | #Zmęczony kierowca zasnął w hotelu. | 1
Znajdź podmiot. | statek {state} | portu {portu}; wpłynął {wplyn} | Zapytaj: co wpłynęło do portu? | Co wpłynęło? Statek. To podmiot. | nauka-przypadki | #Do portu wpłynął statek. | 1
Znajdź podmiot. | siostra {siost} | zgubiła {zgubi}; klucze {klucz} | Kto zgubił? Szukaj mianownika. | Kto zgubił klucze? Siostra. To podmiot. | nauka-przypadki | #Klucze zgubiła moja siostra. | 2
Znajdź orzeczenie. | rosną {rosna} | wysokie {wysok}; dęby {deby} | Zapytaj: co robią dęby? | Co robią dęby? Rosną. To orzeczenie. | czasownik | #W parku rosną wysokie dęby.
Ile orzeczeń jest w tym zdaniu? | Dwa {=dwa / =2} | Jedno {jedno / =1}; Żadnego {zadne} | Policz słowa, które mówią, co ktoś robi. | Dwa: wstał i otworzył. To zdanie złożone. | czasownik | #Tata wstał i otworzył okno. | 1
Ile orzeczeń jest w tym zdaniu? | Jedno {jedno / =1} | Dwa {=dwa / =2}; Trzy {=trzy / =3} | Policz słowa, które mówią, co ktoś robi. | Jedno: narysowała. To zdanie pojedyncze. | czasownik | #Kasia narysowała pięknego smoka. | 1
Ile orzeczeń jest w tym zdaniu? | Dwa {=dwa / =2} | Jedno {jedno / =1}; Cztery {czter / =4} | Szukaj czasowników po obu stronach przecinka. | Dwa: padało i zostaliśmy. To zdanie złożone. | czasownik | #Padało, więc zostaliśmy w domu. | 2
Co jest potrzebne, żeby powstało zdanie? | Orzeczenie {orzec / czaso} | Przymiotnik {przym}; Liczebnik {licze} | Bez niego nie wiadomo, co się dzieje. | W zdaniu musi być orzeczenie. Zwykle jest nim czasownik. | - | ✍️ | 2
`,

  's-przypadki': `
Na jakie pytania odpowiada mianownik? | kto? co? {=kto} | kogo? czego? {=kogo}; komu? czemu? {=komu} | To podstawowa forma słowa, taka jak w słowniku. | Mianownik odpowiada na pytania: kto, co. | nauka-przypadki | 📋
Na jakie pytania odpowiada dopełniacz? | kogo? czego? {=czego} | z kim? z czym? {=kim}; kto? co? {=kto} | Dokończ: nie ma. | Dopełniacz: kogo, czego. Nie ma kogo, czego. | nauka-przypadki | 📋
Na jakie pytania odpowiada narzędnik? | z kim? z czym? {=kim} | kto? co? {=kto}; kogo? czego? {=czego} | Pomyśl o narzędziu, na przykład o młotku. | Narzędnik: z kim, z czym. Na przykład: wbijam młotkiem. | nauka-przypadki | 🔨
W jakim przypadku jest słowo kota? | Dopełniacz {dopel} | Mianownik {miano}; Narzędnik {narze} | Nie ma kogo, czego? | Nie ma kogo, czego? Kota. To dopełniacz. | nauka-przypadki | #Nie ma kota.
W jakim przypadku jest słowo kot? | Mianownik {miano} | Dopełniacz {dopel}; Narzędnik {narze} | Kto śpi? | Kto śpi? Kot. To mianownik. | nauka-przypadki | #Kot śpi.
W jakim przypadku jest słowo młotkiem? | Narzędnik {narze} | Mianownik {miano}; Dopełniacz {dopel} | Czym wbijam gwóźdź? | Czym wbijam? Młotkiem. To narzędnik. | nauka-przypadki | #Wbijam gwóźdź młotkiem.
W jakim przypadku jest słowo siostrą? | Narzędnik {narze} | Dopełniacz {dopel}; Mianownik {miano} | Z kim idę? | Z kim idę? Z siostrą. To narzędnik. | nauka-przypadki | #Idę do kina z siostrą.
W jakim przypadku jest słowo babciu? | Wołacz {wolac} | Mianownik {miano}; Dopełniacz {dopel} | Ktoś woła babcię. | Tak zwracamy się do kogoś, więc to wołacz. | nauka-przypadki | #Babciu, pomóż mi! | 1
W jakim przypadku jest słowo mleka? | Dopełniacz {dopel} | Narzędnik {narze}; Wołacz {wolac} | Nie lubię kogo, czego? | Nie lubię czego? Mleka. Po przeczeniu często stoi dopełniacz. | nauka-przypadki | #Nie lubię mleka. | 1
W jakim przypadku jest słowo bratu? | Celownik {celow} | Biernik {biern}; Narzędnik {narze} | Komu, czemu daję prezent? | Komu daję? Bratu. To celownik. | - | #Daję prezent bratu. | 1
W jakim przypadku jest słowo książkę? | Biernik {biern} | Celownik {celow}; Mianownik {miano} | Widzę kogo, co? | Czytam co? Książkę. To biernik. | - | #Czytam ciekawą książkę. | 2
W jakim przypadku jest słowo szkole? | Miejscownik {miejs} | Biernik {biern}; Wołacz {wolac} | O kim, o czym? W kim, w czym? | W czym? W szkole. To miejscownik. | - | #Jestem w szkole. | 2
Ile przypadków ma język polski? | 7 {=7 / siedem} | 4 {=4 / czter}; 10 {=10 / dzies} | Wyliczaj od mianownika do wołacza. | Siedem: mianownik, dopełniacz, celownik, biernik, narzędnik, miejscownik i wołacz. | - | 📋 | 1
Na jakie pytania odpowiada celownik? | komu? czemu? {=komu} | kto? co? {=kto}; z kim? z czym? {=kim} | Dokończ: przyglądam się. | Celownik: komu, czemu. Na przykład: pomagam babci. | - | 📋 | 1
Na jakie pytania odpowiada biernik? | kogo? co? {=co} | kogo? czego? {=czego}; komu? czemu? {=komu} | Dokończ: widzę. | Biernik: kogo, co. Na przykład: widzę psa i rower. | - | 📋 | 1
Na jakie pytania odpowiada miejscownik? | o kim? o czym? {=czym / =kim} | kto? co? {=kto}; komu? czemu? {=komu} | Dokończ: myślę. | Miejscownik: o kim, o czym. Zawsze stoi z przyimkiem, na przykład: o psie, w szkole. | - | 📋 | 1
`,

  's-czytam': `
Przeczytaj tekst na tablicy. Co Hania naprawdę chce powiedzieć? | Że szkoda jej nowych butów 😤 {szkod} | Że buty są ładne 👟 {ladn}; Że lubi kałuże 😄 {lubi / kaluz} | Czy naprawdę jest pięknie, gdy nowe buty są mokre? | Hania mówi na opak. Poznajemy to po tym, co się stało z butami. | - | #No pięknie, powiedziała Hania. / Nowe buty, pierwszy dzień, / i od razu w kałużę. | 1
Przeczytaj tekst na tablicy. Dlaczego Olek nie nacisnął dzwonka? | Ktoś w środku zasypiał 👶 {zasyp / spal} | Dzwonek był zepsuty 🔔 {zepsu}; Pomylił adres 🏠 {pomyl / adres} | Kiedy śpiewa się kołysankę? | Cicha kołysanka zdradza, że ktoś właśnie zasypia. Olek nie chciał nikogo obudzić. | - | #Olek stanął pod drzwiami Leny. / Ze środka dochodziła cicha kołysanka. / Cofnął palec znad dzwonka / i wysłał wiadomość: jestem pod drzwiami.
Przeczytaj tekst na tablicy. Po co ktoś go napisał? | Żeby zachęcić do zakupu 🍦 {zache / zakup / kupi} | Żeby nauczyć robienia lodów 📋 {naucz / robie}; Żeby opowiedzieć przygodę 📖 {opowi / przyg} | Gdzie widzisz takie słowa: w bajce, w przepisie czy na plakacie? | To reklama. Słowa tylko u nas i taka okazja mają nas skłonić, żeby coś kupić. | - | #Tylko u nas lody w trzech smakach! / Przyjdź w sobotę, druga gałka gratis. / Taka okazja już się nie powtórzy.
Przeczytaj rozkład na tablicy. Którym autobusem z listy Tymek pojedzie do domu? | Trzecim 🚌 {trzec} | Drugim {drug}; Pierwszym {pierw} | O której Tymek będzie na przystanku? Sprawdź, co już odjechało. | Tymek będzie na przystanku dwadzieścia po siedemnastej, więc zdąży dopiero na trzeci autobus. | - | #Autobusy do domu: 16.40, 17.10, 17.40. / Tymek kończy trening o 17.15 / i ma pięć minut do przystanku. | 1
Przeczytaj tekst na tablicy. Jaki tytuł pasuje najlepiej? | Tort, którego nie było 🎂 {nie+bylo} | Przepis na najlepszy tort 📋 {przepi / najlep}; Pies, który uciekł 🐶 {pies / uciek} | Tytuł ma mówić o całym tekście, a nie o jednym zdaniu. | Kuba chciał upiec tort, ale nic się nie udało. Tytuł mówi o całej historii. | - | #Najpierw zabrakło mąki. / Potem zgasł piekarnik. / Na końcu pies zjadł jajka. / Kuba otworzył paczkę wafli i zaprosił gości. | 1
Przeczytaj tekst na tablicy. Jaka jest jego główna myśl? | Warto sprawdzać, zanim się uwierzy {spraw / uwier} | Olek lubi wróble {olek / wrobl}; Internet jest nudny {inter / nudny} | Po co Olek zajrzał do książek? | Najważniejsze jest to, że Olek najpierw sprawdził wiadomość. | - | #Olek przeczytał w sieci, że wróble śpią w wodzie. / Zajrzał do dwóch książek o ptakach. / Okazało się, że to bzdura. / Nikomu jej nie powtórzył.
Przeczytaj tekst na tablicy. Czego można się domyślić? | W nocy padał śnieg ❄️ {snieg / nocy} | Jest środek lata ☀️ {lata / lato}; Lena jest chora 🤒 {chora} | Co skrzypiało pod butami? | Pod butami skrzypiał śnieg, a ślady były świeże, więc napadało w nocy. | - | #Rano wszystko było białe. / Pod butami Leny skrzypiało, / a na dróżce nie było jeszcze żadnych śladów.
Przeczytaj regulamin na tablicy. Kto może wejść sam na ściankę? | Dwunastolatek {dwuna / =12} | Ośmiolatek {osmio / =8}; Sześciolatek {szesc / =6} | Porównaj wiek z pierwszym punktem. | Sama może wejść osoba, która ma więcej niż dziesięć lat. | - | #Ścianka wspinaczkowa / 1. Dzieci do 10 lat wchodzą z dorosłym. / 2. Kask jest obowiązkowy. / 3. Nie biegamy. | 1
Przeczytaj tekst na tablicy. Co znaczy tu słowo zamek? | Zapięcie w kurtce 🧥 {zapie / kurtc} | Budowla króla 🏰 {budow / krola}; Zamek w drzwiach 🚪 {drzwi} | Co zrobiła Ania z kurtką? | Chodzi o zapięcie w kurtce. Jedno słowo ma czasem kilka znaczeń. | - | #Ania szarpnęła i zamek się zaciął. / Kurtka nie chciała się dopiąć, / a autobus już podjeżdżał.
Przeczytaj tekst na tablicy. Kto go opowiada? | Kot 🐱 {=kot / kota} | Dziecko 👧 {dziec}; Weterynarz 🐾 {weter} | Kto ma wąsy, łapy i ludzi od otwierania puszek? | Opowiada kot, choć nigdzie nie ma tego napisanego. Zdradzają go łapy i wąsy. | - | #Moi ludzie wstają późno. / Budzę ich łapą po nosie. / Potem czekam, aż otworzą puszkę, / i czyszczę wąsy. | 1
Przeczytaj tekst na tablicy. Co było najpierw? | Wysiano nasiona 🌱 {wysia / nasio} | Zerwano pomidory 🍅 {zerwa / pomid}; Podwiązano łodygi 🧵 {podwi / lodyg} | Znajdź w tekście nazwy miesięcy i ustaw je po kolei. | Najpierw wysiano nasiona, potem podwiązano łodygi, a na końcu zebrano pomidory. | - | #Zanim klasa zjadła własne pomidory, / minęły cztery miesiące. / W marcu dzieci wysiały nasiona, / a w czerwcu podwiązały łodygi. | 1
Przeczytaj tekst na tablicy. Co autor myśli o hulajnogach? | Trzeba na nich uważać 🛴 {uwaza / ostro} | Trzeba ich zakazać 🚫 {zakaz}; Są lepsze niż rowery 🚲 {lepsz / rower} | Autor sam jeździ. O co prosi? | Autor lubi hulajnogi, ale prosi o ostrożność. | - | #Sam jeżdżę na hulajnodze i to uwielbiam. / Ale na chodniku zwalniam do tempa pieszych. / Proszę, róbcie tak samo. | 1
Przeczytaj notatkę na tablicy. Czego w niej brakuje, żeby trafić na spotkanie? | Miejsca 📍 {miejs / gdzie} | Godziny ⏰ {godzi}; Dnia 📅 {=dnia / dzien} | Wiemy, kiedy. A co jeszcze trzeba wiedzieć? | Jest dzień i godzina, ale nie ma miejsca. | - | #Hej! Spotkanie klubu szachowego / jest w środę o 16.00. / Weźcie własne szachy!
`,

  's-synonimy': `
Które słowo znaczy to samo co szybko? | prędko {predk} | powoli {powol}; cicho {cicho} | Tak biegnie zając. | Szybko i prędko to synonimy. | - | 🐇
Które słowo znaczy to samo co smutny? | przygnębiony {przyg} | radosny {rados}; głodny {glodn} | Ktoś taki nie ma ochoty się śmiać. | Smutny i przygnębiony to synonimy. | - | 😔
Które słowo znaczy to samo co mądry? | rozumny {rozum} | silny {silny}; wysoki {wysok} | W środku chowa się słowo rozum. | Mądry i rozumny to synonimy. | - | 🦉
Które słowo znaczy to samo co ładny? | urodziwy {urodz} | brzydki {brzyd}; drogi {drogi} | W środku chowa się słowo uroda. | Ładny i urodziwy to synonimy. | - | 🌺
Które słowo znaczy to samo co zacząć? | rozpocząć {rozpo} | zakończyć {zakon}; zgubić {zgubi} | Tak robi sędzia na początku meczu. | Zacząć i rozpocząć to synonimy. | - | 🏁
Które słowo znaczy to samo co odważny? | śmiały {smial} | tchórzliwy {tchor}; leniwy {leniw} | Taka osoba nie boi się wystąpić przed klasą. | Odważny i śmiały to synonimy. | - | 🦁
Które słowo znaczy to samo co krzyczeć? | wrzeszczeć {wrzes} | szeptać {szept}; milczeć {milcz} | To coś bardzo głośnego. | Krzyczeć i wrzeszczeć to synonimy. | - | 📢
Które słowo znaczy to samo co ogromny? | olbrzymi {olbrz} | maleńki {malen}; okrągły {okrag} | Taki jest wielkolud z bajki. | Ogromny i olbrzymi to synonimy. | - | 🐘
Które słowo znaczy coś przeciwnego niż hojny? | skąpy {skapy} | bogaty {bogat}; miły {mily} | Ktoś taki niczym się nie dzieli. | Hojny chętnie daje, a skąpy nie. To antonimy. | - | 🎁 | 1
Które słowo znaczy coś przeciwnego niż budować? | burzyć {burzy} | malować {malow}; mierzyć {mierz} | Tak robi fala z zamkiem z piasku. | Budować i burzyć to antonimy. | - | 🧱
Które słowo znaczy coś przeciwnego niż zgoda? | kłótnia {klotn} | przyjaźń {przyj}; pogoda {pogod} | Po niej warto się przeprosić. | Zgoda i kłótnia to antonimy. | - | 🤝
Co znaczy: mieć muchy w nosie? | być w złym humorze {humor} | mieć katar {katar}; hodować owady {owady / hodow} | Chodzi o nastrój, a nie o prawdziwe owady. | Kto ma muchy w nosie, ten jest w złym humorze. | - | 🪰 | 1
Co znaczy: złapać kogoś na gorącym uczynku? | zobaczyć, jak robi coś złego {zlego / zobac} | oparzyć się {oparz}; wygrać w berka {berka / wygra} | Tak mówi policjant o złodzieju. | To znaczy przyłapać kogoś, gdy właśnie robi coś złego. | - | 🕵️ | 1
Co znaczy: wziąć nogi za pas? | uciec {uciec / uciek} | założyć pasek {pasek / zaloz}; usiąść po turecku {turec / usias} | Pomyśl o zającu, który widzi psa. | Wziąć nogi za pas to po prostu uciec. | - | 🏃 | 1
Co znaczy: mieć węża w kieszeni? | być skąpym {skapy} | bać się zwierząt {zwier / =bac}; mieć dziurawe spodnie {spodn / dziur} | Ktoś taki nie lubi wyjmować pieniędzy. | Mieć węża w kieszeni to być skąpym. | - | 🐍 | 2
Co znaczy: pisać jak kura pazurem? | pisać niewyraźnie {niewy / brzyd} | pisać o zwierzętach {zwier}; pisać bardzo szybko {szybk} | Trudno wtedy cokolwiek przeczytać. | Tak mówimy o brzydkim, niewyraźnym piśmie. | - | 🐔 | 1
Co znaczy: leje jak z cebra? | mocno pada {=pada / deszc / mocno} | pęka rura {rura / peka}; ktoś płacze {placz} | Ceber to dawna nazwa dużego wiadra. | Leje jak z cebra, czyli bardzo mocno pada. | - | 🌧️
`,

  's-przecinki': `
Które zdanie ma dobry przecinek? | Weź parasol, bo pada. | Weź parasol bo, pada.; Weź parasol bo pada. | Słowo bo zaczyna wyjaśnienie. | Przecinek stoi przed bo. | nauka-przecinek | ✍️
Które zdanie ma dobry przecinek? | Zaczęło padać, więc wracamy. | Zaczęło padać więc, wracamy.; Zaczęło padać więc wracamy. | Słowo więc zaczyna drugą część zdania. | Przecinek stoi przed więc. | - | ✍️ | 1
Które zdanie ma dobry przecinek? | Proszę, żeby było cicho. | Proszę żeby, było cicho.; Proszę żeby było cicho. | Podziel zdanie na dwie części. | Przecinek stoi przed żeby. | - | ✍️ | 1
Które zdanie ma dobry przecinek? | Wiem, że lubisz koty. | Wiem że, lubisz koty.; Wiem że lubisz koty. | Słowo że zaczyna nową część zdania. | Przecinek stoi przed że. | nauka-przecinek | ✍️
Które zdanie ma dobry przecinek? | Chcę iść, ale pada. | Chcę iść ale, pada.; Chcę iść ale pada. | Szukaj miejsca tuż przed słowem ale. | Przecinek stoi przed ale. | nauka-przecinek | ✍️
Które zdanie ma dobry przecinek? | Nie idę, ponieważ mam katar. | Nie idę ponieważ, mam katar.; Nie idę ponieważ mam katar. | Słowo ponieważ zaczyna wyjaśnienie. | Przecinek stoi przed ponieważ. | - | ✍️
Które zdanie jest zapisane dobrze? | Kupię chleb i masło. | Kupię chleb, i masło.; Kupię, chleb i masło. | Są tylko dwie rzeczy, połączone słówkiem i. | Przed pojedynczym i nie stawiamy przecinka. | nauka-przecinek | ✍️
Które zdanie jest zapisane dobrze? | Kupię chleb, masło i ser. | Kupię chleb masło, i ser.; Kupię chleb masło i ser. | Przecinek stoi tam, gdzie nie ma słówka i. | Przy wyliczaniu przecinek zastępuje słówko i. | nauka-przecinek | ✍️
Które zdanie ma dobry przecinek? | To jest dom, który lubię. | To jest dom który, lubię.; To jest dom który lubię. | Słowo który zaczyna nową część zdania. | Przecinek stoi przed który. | - | ✍️ | 1
Które zdanie ma dobry przecinek? | Zadzwoń, kiedy wrócisz. | Zadzwoń kiedy, wrócisz.; Zadzwoń kiedy wrócisz. | Podziel zdanie na dwie części. | Przecinek stoi przed kiedy. | - | ✍️ | 1
Które zdanie jest zapisane dobrze? | Wybierz jabłko albo gruszkę. | Wybierz jabłko, albo gruszkę.; Wybierz, jabłko albo gruszkę. | Słówko albo zachowuje się jak słówko i. | Przed pojedynczym albo nie stawiamy przecinka. | nauka-przecinek | ✍️ | 1
Które zdanie jest zapisane dobrze? | Aniu, podaj mi zeszyt. | Aniu podaj, mi zeszyt.; Aniu podaj mi zeszyt. | Najpierw kogoś wołamy, a potem prosimy. | Po imieniu osoby, do której mówimy, stawiamy przecinek. | - | ✍️ | 1
Które zdanie ma dobry przecinek? | Gdy pada, zostajemy w domu. | Gdy, pada zostajemy w domu.; Gdy pada zostajemy w domu. | Najpierw powiedz, kiedy, a potem, co się dzieje. | Przecinek rozdziela dwie części: gdy pada oraz zostajemy w domu. | - | ✍️ | 2
`,

  's-fakt': `
Popatrz na tablicę. To fakt czy opinia? | Fakt 🔎 {fakt} | Opinia 💭 {opini} | Czy da się to sprawdzić na mapie? | To fakt, bo można go sprawdzić. | r-miasto-pl | #Warszawa jest stolicą Polski.
Popatrz na tablicę. To fakt czy opinia? | Opinia 💭 {opini} | Fakt 🔎 {fakt} | Czy każdy musi się z tym zgodzić? | To opinia. Ktoś inny może najbardziej lubić lato. | - | #Zima to najładniejsza pora roku.
Popatrz na tablicę. To fakt czy opinia? | Fakt 🔎 {fakt} | Opinia 💭 {opini} | Czy można to policzyć albo znaleźć w encyklopedii? | To fakt. Planety można policzyć. | planety | #Wokół Słońca krąży osiem planet.
Popatrz na tablicę. To fakt czy opinia? | Opinia 💭 {opini} | Fakt 🔎 {fakt} | Zwróć uwagę na słowo nudna. | To opinia. Słowo nudna mówi, co ktoś czuje. | - | #Matematyka jest nudna.
Popatrz na tablicę. To fakt czy opinia? | Fakt 🔎 {fakt} | Opinia 💭 {opini} | Czy da się to zmierzyć? | To fakt. Długość rzek można zmierzyć. | r-rzeka-pl | #Wisła to najdłuższa rzeka w Polsce.
Popatrz na tablicę. To fakt czy opinia? | Opinia 💭 {opini} | Fakt 🔎 {fakt} | Czy wszyscy ludzie lubią to samo? | To opinia. Każdy ma swoje ulubione jedzenie. | - | #Pierogi są lepsze od pizzy.
Popatrz na tablicę. To fakt czy opinia? | Fakt 🔎 {fakt} | Opinia 💭 {opini} | Czy można to sprawdzić doświadczeniem w kuchni? | To fakt. Wystarczy garnek i termometr. | nauka-wrzenie | #Woda wrze w około 100 °C. | 1
Popatrz na tablicę. To fakt czy opinia? | Opinia 💭 {opini} | Fakt 🔎 {fakt} | Poszukaj słowa, które ocenia. | To opinia. Każdy może wybrać inny film. | - | #To najlepszy film na świecie. | 1
Popatrz na tablicę. To fakt czy opinia? | Fakt 🔎 {fakt} | Opinia 💭 {opini} | Czy historyk może to sprawdzić w dokumentach? | To fakt, który można znaleźć w książce do historii. | nauka-kazimierz | #Akademię Krakowską otwarto w 1364 roku. | 1
Reklama mówi: nasze płatki są najpyszniejsze. Co to jest? | Opinia reklamy 💭 {opini} | Sprawdzony fakt 🔎 {fakt / spraw} | Kto to mówi i po co? | To opinia, a reklama chce, żebyśmy kupili płatki. | - | 📺 | 1
Co pomaga sprawdzić, czy coś jest faktem? | Drugie, pewne źródło 📚 {drugi / zrodl / pewne} | Liczba polubień 👍 {polub / liczb}; Duże litery 🔠 {liter} | Tak pracują dziennikarze i naukowcy. | Sprawdzamy w drugim, pewnym źródle, na przykład w encyklopedii. | ai-myli | 🔎 | 1
`,

  's-srodki': `
Jaki to środek stylistyczny: chytry lis? | Epitet {epite} | Porównanie {porow}; Uosobienie {uosob} | Jedno słowo mówi, jaki jest lis. | Chytry to epitet, czyli określenie rzeczownika. | nauka-epitet | #chytry lis
Jaki to środek stylistyczny: biały jak śnieg? | Porównanie {porow} | Epitet {epite}; Uosobienie {uosob} | Zwróć uwagę na słówko jak. | To porównanie. Poznasz je po słowach jak, niby albo jakby. | - | #biały jak śnieg
Jaki to środek stylistyczny: wiatr tańczył po dachach? | Uosobienie {uosob} | Epitet {epite}; Porównanie {porow} | Kto naprawdę umie tańczyć? | To uosobienie, bo wiatr zachowuje się jak człowiek. | - | #wiatr tańczył po dachach
Jaki to środek stylistyczny: złote liście? | Epitet {epite} | Uosobienie {uosob}; Porównanie {porow} | Słowo złote mówi, jakie są liście. | Złote to epitet. | nauka-epitet | #złote liście
Jaki to środek stylistyczny: szybki jak strzała? | Porównanie {porow} | Uosobienie {uosob}; Epitet {epite} | Dwie rzeczy łączy słówko jak. | To porównanie. | - | #szybki jak strzała
Jaki to środek stylistyczny: słońce uśmiechnęło się do nas? | Uosobienie {uosob} | Porównanie {porow}; Epitet {epite} | Czy słońce ma buzię? | To uosobienie, bo słońce robi coś, co robią ludzie. | - | #słońce uśmiechnęło się do nas
Jaki to środek stylistyczny: bum, plusk, kukuryku? | Wyrazy dźwiękonaśladowcze {dzwie / nasla / onoma} | Epitety {epite}; Porównania {porow} | Powiedz je na głos i posłuchaj. | Te słowa naśladują dźwięki, więc to wyrazy dźwiękonaśladowcze, inaczej onomatopeje. | nauka-onomatopeja | #bum! plusk! kukuryku!
Jaki to środek stylistyczny: szelest liści? | Wyraz dźwiękonaśladowczy {dzwie / nasla / onoma} | Porównanie {porow}; Uosobienie {uosob} | Powiedz to słowo powoli i posłuchaj. | Szelest naśladuje dźwięk, więc to wyraz dźwiękonaśladowczy. | nauka-onomatopeja | #szelest | 1
Jaki to środek stylistyczny: noc otuliła miasto kocem? | Uosobienie {uosob} | Epitet {epite}; Porównanie {porow} | Kto zwykle otula kocem? | To uosobienie, bo noc zachowuje się jak troskliwa osoba. | - | #noc otuliła miasto kocem | 1
Jaki to środek stylistyczny: oczy niby gwiazdy? | Porównanie {porow} | Epitet {epite}; Uosobienie {uosob} | Słówko niby działa tak samo jak słówko jak. | To porównanie ze słowem niby. | - | #oczy niby gwiazdy | 1
Jaki to środek stylistyczny: srebrny księżyc? | Epitet {epite} | Porównanie {porow}; Uosobienie {uosob} | Jaki jest księżyc? | Srebrny to epitet. | nauka-epitet | #srebrny księżyc
`,

  // ================================================================ klasy 4–6: świat

  's-uklad': `
Która planeta jest największa w Układzie Słonecznym? | Jowisz {jowis} | Mars {mars}; Ziemia {ziemi} | Jest piąta od Słońca. | Największy jest Jowisz. Zmieściłoby się w nim około tysiąca takich kul jak Ziemia. | r-planeta | 🪐
Która planeta jest najbliżej Słońca? | Merkury {merku} | Wenus {wenus}; Neptun {neptu} | Jest też najmniejsza. | Najbliżej Słońca krąży Merkury. | r-planeta-mala planety | ☀️
Która planeta ma słynne pierścienie? | Saturn {satur} | Mars {mars}; Merkury {merku} | Wygląda, jakby miała kapelusz. | Pierścienie Saturna to kawałki lodu i skał. | saturn | 💫
Co się dzieje podczas zaćmienia Słońca? | Księżyc zasłania Słońce 🌑 {ksiez} | Ziemia zasłania Księżyc 🌍 {ziemi}; Słońce gaśnie 🔌 {gasni} | Ktoś staje między nami a Słońcem. | Księżyc staje między Ziemią a Słońcem i je zasłania. | zacmienie-slonca | 🌞
Co się dzieje podczas zaćmienia Księżyca? | Ziemia rzuca cień na Księżyc 🌍 {ziemi / cien} | Księżyc zasłania Słońce 🌑 {zasla}; Chmury go zakrywają ☁️ {chmur} | To my stoimy wtedy w środku. | Ziemia staje między Słońcem a Księżycem i rzuca na niego cień. | zacmienie-ksiezyca | 🌕 | 1
Skąd biorą się dzień i noc? | Z obrotu Ziemi wokół własnej osi {osi / obrot / wlasn} | Z krążenia Ziemi wokół Słońca {kraze}; Z faz Księżyca {faz / ksiez} | Ten ruch trwa około doby. | Ziemia obraca się wokół własnej osi. Jeden obrót to około doby. | dzien-noc | 🌗
Skąd biorą się pory roku? | Z krążenia pochylonej Ziemi wokół Słońca {kraze / pochy / slonc} | Z obrotu Ziemi w ciągu doby {doby / obrot}; Z wiatru znad oceanu {wiatr / ocean} | Ten ruch trwa cały rok. | Ziemia krąży wokół Słońca lekko pochylona, więc raz dostajemy więcej ciepła, a raz mniej. | pory-roku | 🍂 | 1
Kto opisał, że Ziemia krąży wokół Słońca, a nie odwrotnie? | Mikołaj Kopernik 🔭 {koper / mikol} | Krzysztof Kolumb ⛵ {kolum / krzys}; Fryderyk Chopin 🎹 {chopi / szope} | To polski astronom. | Opisał to Mikołaj Kopernik, prawie pięćset lat temu. | kopernik | 🌍
Czym jest Księżyc? | Naturalnym satelitą Ziemi {satel / ziemi} | Małą gwiazdą ⭐ {gwiaz}; Dziewiątą planetą 🪐 {dziew} | Planety krążą wokół Słońca. A Księżyc? | Planety krążą wokół Słońca, a Księżyc wokół Ziemi, więc jest satelitą. Nie świeci też sam, więc nie jest gwiazdą. | ksiezyc-planeta | 🌙 | 1
Jak nazywa się nasza galaktyka? | Droga Mleczna {drog / mlecz} | Wielki Wóz {wielk / =woz}; Pas Oriona {orion / =pas} | W nocy widać ją jako jasną smugę na niebie. | Mieszkamy w galaktyce, która nazywa się Droga Mleczna. | galaktyka | ✨ | 1
Dlaczego kompas pokazuje północ? | Ziemia działa jak wielki magnes 🧲 {magne} | Bo na północy jest zimno ❄️ {zimno}; Bo przyciąga go Księżyc 🌙 {ksiez} | Co trzyma obrazki na lodówce? Igła kompasu działa podobnie. | Ziemia działa jak wielki magnes i ustawia igłę kompasu. | polnoc | 🧭 | 1
`,

  's-krajobraz': `
Który kontynent jest największy? | Azja {azja / azje} | Europa {europ}; Afryka {afryk} | Leżą tam Chiny, Indie i Japonia. | Największa jest Azja. | r-kontynent | 🌏
Który ocean jest największy? | Spokojny {spoko / pacyf} | Atlantycki {atlan}; Arktyczny {arkty} | Jego nazwa brzmi, jakby nigdy nie było tam fal. | Największy jest Ocean Spokojny, inaczej Pacyfik. | r-ocean | 🌊
Ile kontynentów najczęściej liczymy? | 7 {=7 / siedem} | 5 {=5 / =piec}; 12 {=12 / dwana} | Pamiętaj o Antarktydzie i o dwóch Amerykach. | Siedem: Azja, Afryka, dwie Ameryki, Antarktyda, Europa i Australia. | kontynenty | 🗺️
Jaki jest najwyższy szczyt na świecie? | Mount Everest {evere / mount} | Rysy {rysy}; Śnieżka {sniez} | Leży w Himalajach. | Najwyższy jest Mount Everest w Himalajach. | r-gora gory | 🏔️
Gdzie kończy się Wisła? | W Bałtyku 🌊 {balty} | W Tatrach ⛰️ {tatr}; W Morzu Czarnym {czarn} | Płynie z południa na północ. | Wisła wpada do Bałtyku. | r-rzeka-pl | 🏞️
Jak nazywa się miejsce, w którym rzeka się zaczyna? | Źródło 💧 {zrodl} | Ujście 🌊 {ujsci}; Zakole ↩️ {zakol} | Woda wypływa tam z ziemi. | Rzeka zaczyna się od źródła, a kończy przy ujściu, na przykład w morzu. | rzeka | 🏔️
Które jezioro jest największe w Polsce? | Śniardwy {sniar} | Morskie Oko {morsk / =oko}; Gopło {goplo} | Leży na Mazurach. | Największe są Śniardwy na Mazurach. | r-jezioro-pl | ⛵ | 1
Z którym państwem graniczymy na południu? | Ze Słowacją 🇸🇰 {slowa} | Z Litwą 🇱🇹 {litw}; Z Niemcami 🇩🇪 {niemc} | Jej granica z Polską biegnie przez Tatry. | Na południu sąsiadujemy ze Słowacją i z Czechami. | nauka-sasiedzi | 🧭
Które państwo leży na wschód od Polski? | Ukraina 🇺🇦 {ukrai} | Czechy 🇨🇿 {czech}; Niemcy 🇩🇪 {niemc} | Na mapie to prawa strona. | Na wschodzie są Ukraina, Białoruś i Litwa. | nauka-sasiedzi | ➡️
Jak nazywa się największa gorąca pustynia świata? | Sahara 🏜️ {sahar} | Antarktyda 🧊 {antar}; Amazonka 🌿 {amazo} | Leży w Afryce. | Największa gorąca pustynia to Sahara. | r-pustynia | 🐪 | 1
Dlaczego woda w morzu jest słona? | Rzeki niosą sól ze skał {rzeki / skal} | Słońce zamienia wodę w sól {slonc / zamie}; Sól wytwarzają ryby i glony {ryby / glony} | Pomyśl, po czym płyną rzeki i dokąd wpadają. | Deszcz zabiera ze skał odrobinę soli, a rzeki od milionów lat niosą ją do morza. | morze-slone | 🧂 | 1
Czym różni się klimat od pogody? | Klimat to pogoda z wielu lat {wielu / =lat} | Klimat jest tylko w górach {gorac / gory}; Niczym się nie różni {niczy / rozni} | Pogoda może się zmienić po obiedzie. | Pogoda jest dziś, a klimat to pogoda, jaka zwykle bywa przez wiele lat. | klimat | 🌦️ | 2
`,

  's-materia': `
Jak nazywa się przemiana cieczy w ciało stałe? | Krzepnięcie {krzep / zamar} | Topnienie {topni}; Parowanie {parow} | Tak robi woda na mrozie. | To krzepnięcie. O wodzie mówimy zwykle: zamarzanie. | nauka-przemiany | 🧊
Jak nazywa się przemiana lodu w wodę? | Topnienie {topni} | Krzepnięcie {krzep}; Skraplanie {skrap} | Dzieje się wiosną ze śniegiem. | Ciało stałe zmienia się w ciecz. To topnienie. | nauka-przemiany | 💧
Para osiada na zimnym lusterku i robi się woda. Co to? | Skraplanie {skrap} | Topnienie {topni}; Parowanie {parow} | W nazwie słychać słowo krople. | Gaz zmienia się w ciecz. To skraplanie. | nauka-przemiany | 🪞 | 1
Kałuża znika w słoneczny dzień. Co się dzieje? | Parowanie {parow / paruj} | Krzepnięcie {krzep}; Skraplanie {skrap} | Woda ucieka do powietrza. | Woda zmienia się w parę. To parowanie. | woda-postacie | ☀️
Co przyciąga magnes? | Żelazny gwóźdź 🔩 {gwozd / zelaz} | Drewniany klocek 🪵 {drewn / kloce}; Papierowa kartka 📄 {papie / kartk} | Szukaj metalu. | Magnes przyciąga żelazo, ale drewna, papieru ani plastiku nie. | magnes | 🧲
Z czego głównie składa się powietrze? | Z azotu i tlenu {azot / tlen} | Z wody i soli {=soli / wody}; Z dymu i kurzu {dymu / kurzu} | Jednego z tych gazów potrzebujemy do oddychania. | Powietrze to głównie azot i tlen. | powietrze | 💨 | 1
Dlaczego lód unosi się na wodzie? | Jest od niej trochę lżejszy {lzejs / lekk} | Trzyma go wiatr 💨 {wiatr / trzym}; Jest cieplejszy 🔥 {ciepl} | Woda, zamarzając, zajmuje więcej miejsca. | Zamarzająca woda się rozszerza, więc lód jest trochę lżejszy i pływa. | lod-plywa lod | 🧊 | 1
Jak nazywa się siła, która przyciąga nas do Ziemi? | Grawitacja {grawi} | Tarcie {tarci}; Magnetyzm {magne} | Bez niej skok nigdy by się nie skończył. | To grawitacja. Na Księżycu jest około sześć razy słabsza. | grawitacja | 🍎
W którym stanie cząsteczki tylko drżą w miejscu? | W stałym 🧊 {stal} | W gazowym 💨 {gazow}; W ciekłym 💧 {ciekl} | Pomyśl o kostce lodu. | W ciele stałym, na przykład w lodzie, cząsteczki drżą w miejscu, a w gazie latają luzem. | stany-skupienia | 🔬 | 2
Jaka jest temperatura wrzenia wody? | około 100 °C {=sto / =100} | około 50 °C {piecd / =50}; około 0 °C {zero / =0} | Przy zerze woda zamarza. Szukaj tej drugiej ważnej liczby. | Woda wrze w temperaturze około stu stopni Celsjusza. | nauka-wrzenie | 🌡️
Dlaczego najpierw widać błysk, a potem słychać grzmot? | Światło jest szybsze od dźwięku ⚡ {swiat / szybs} | Błysk jest bliżej nas niż grzmot 📏 {bliz}; Dźwięk musi się odbić od ziemi 🏔️ {odbi / ziemi} | Oba powstają w tej samej chwili. | Światło biegnie dużo szybciej niż dźwięk, więc dociera pierwsze. | burza | ⛈️ | 1
`,

  's-przyroda': `
Co robi roślina podczas fotosyntezy? | Wytwarza cukier z wody i gazu, dzięki światłu {cukie / swiat} | Pobiera cukier z ziemi korzeniami {pobie / ziemi}; Zamienia tlen w wodę {tlen / zamie} | To kuchnia w zielonych liściach. Światło jest w niej jak prąd w kuchence. | Z wody i dwutlenku węgla powstaje cukier, a energii dostarcza światło. Roślina oddaje przy tym tlen. | fotosynteza | 🌿
Jaki gaz rośliny oddają podczas fotosyntezy? | Tlen {tlen} | Azot {azot}; Dwutlenek węgla {dwutl / wegla} | Potrzebujemy go do oddychania. | Rośliny oddają tlen. | fotosynteza | 🍃
Dlaczego liście są zielone? | Mają chlorofil 🍀 {chlor} | Mają w sobie dużo wody 💧 {wody}; Odbija się w nich trawa 🌱 {odbij / trawa} | To barwnik, który łapie światło. | Zielony kolor daje chlorofil. | fotosynteza | 🍃 | 1
Ułóż łańcuch: trawa, konik polny, jaszczurka. Kto jest następny? | Bocian {bocia} | Mrówka 🐜 {mrowk}; Krowa 🐄 {krowa} | Ma długi dziób i poluje na łąkach. | Jaszczurkę zjada bocian. | lancuch-pokarmowy | 🔗
Jak po kolei rośnie żaba? | Skrzek, kijanka, żaba 🐸 {skrze} | Gąsienica, poczwarka, żaba 🐛 {gasie / poczw}; Pisklę, kurczak, żaba 🐣 {piskl / kurcz} | Zaczyna się w wodzie od galaretowatych jajeczek. | Ze skrzeku wylęga się kijanka, wyrastają jej nogi, znika ogon i jest żaba. | nauka-zaba | 🪷
Jak po kolei powstaje motyl? | Jajo, gąsienica, poczwarka, motyl 🦋 {poczw / gasie / jajo} | Jajo, kijanka, żabka, motyl 🐸 {kijan / zabka}; Kwiat, pąk, liść, motyl 🌸 {kwiat / pak / lisc} | Tuż przed motylem jest nieruchoma osłonka. | Z jaja wychodzi gąsienica, potem jest poczwarka, a z niej wychodzi motyl. | nauka-motyl | 🐛
Które zwierzę jest ssakiem? | Nietoperz 🦇 {nieto} | Bocian {bocia}; Żaba 🐸 {zaba} | Karmi młode mlekiem, chociaż lata. | Nietoperz to ssak, bo karmi młode mlekiem. | ssaki | 🍼
Dlaczego żaby i jaszczurki zimą prawie się nie ruszają? | Ich ciało stygnie razem z powietrzem 🌡️ {stygn / powie} | Żeby szybciej rosnąć 📈 {rosna / szybc}; Żeby zmienić kolor 🎨 {kolor} | Nasze ciało samo się ogrzewa. A ich? | Żaby i jaszczurki są zmiennocieplne: gdy jest zimno, stygną i zapadają w odrętwienie aż do wiosny. | hibernacja | ❄️ | 1
Które ptaki zostają u nas na zimę? | Sikorki i wróble {sikor / wrobl} | Bociany {bocia}; Jaskółki {jasko} | Zimą widać je przy karmniku. | Zostają sikorki, wróble i sroki, a bociany i jaskółki odlatują. | ptaki-odlot | ⛄
Jak nazywa się piętro lasu z trawą i mchem? | Runo leśne 🌿 {runo} | Korony drzew 🌳 {koron}; Podszyt {podsz} | Jest tuż nad ściółką. | To runo leśne. Wyżej są krzewy, czyli podszyt, a na górze korony drzew. | las-pietra | 🌲 | 1
Co jest w środku kwiatu i zbiera pyłek? | Słupek 🌼 {slupe} | Pręcik {preci}; Płatek 🌸 {plate} | Dookoła niego stoją pręciki. | Na pręcikach jest pyłek, a słupek go przyjmuje. Wtedy może powstać owoc. | kwiat-budowa | 🐝 | 1
`,

  's-cialo': `
Koledze leci krew z nosa. Co powinien zrobić? | Usiąść i pochylić głowę do przodu 🪑 {przod / usia / siada} | Odchylić głowę do tyłu ⬆️ {tylu / odchy}; Położyć się na plecach 🛏️ {poloz / plec} | Krew nie może spływać do gardła. | Siadamy, głowa lekko do przodu, chusteczka przy nosie i wołamy dorosłego. | nauka-krew-z-nosa | 🩸
Które składniki jedzenia głównie budują ciało? | Białka 🥚 {bialk} | Cukry 🍬 {cukry / cukie}; Witaminy 🍋 {witam} | Jest ich dużo w jajkach, rybach i fasoli. | Do budowy ciała służą głównie białka. | nauka-bialka | 💪
Co jest głównym źródłem energii dla komórek? | Cukier o nazwie glukoza 🍞 {gluko / cukie} | Sól 🧂 {=sol}; Witamina z cytryny 🍋 {witam / cytry} | Powstaje na przykład z chleba, kaszy i owoców. | Komórki biorą energię głównie z glukozy. | nauka-cukry | ⚡
Gdzie powietrze oddaje krwi tlen? | W płucach 🫁 {pluca} | W żołądku {zolad}; W mózgu 🧠 {mozg} | Trafia tam każdy wdech. | Tlen przechodzi do krwi w płucach, a serce pompuje ją dalej. | oddychanie | 💨
Co robią czerwone krwinki? | Roznoszą tlen 🩸 {tlen / roznos} | Walczą z zarazkami 🛡️ {walcz / zaraz}; Zatrzymują krwawienie 🩹 {zatrz / krwaw} | Pracują jak kurierzy. | Czerwone krwinki roznoszą tlen po całym ciele. | krew | 🔴
Gdzie jedzenie trafia do krwi? | W jelitach {jelit} | W płucach 🫁 {pluca}; W gardle {gardl} | To najdłuższa część układu pokarmowego. | Z jelit do krwi przechodzi to, co daje nam siłę. | trawienie | 🍽️ | 1
Ile stałych zębów ma zwykle dorosły? | 32 {=32 / trzydz} | 20 {=20 / dwadz}; 50 {=50 / piecd} | Dzieci mają dwadzieścia mleczaków. Dorośli mają o kilkanaście więcej. | Dorosły ma zwykle trzydzieści dwa zęby. | ile-zebow | 🦷
Ile mniej więcej kości ma dorosły człowiek? | Ponad 200 {dwies / =200} | Około 20 {dwadz / =20}; Ponad 5000 {piec / tysie} | W samej jednej dłoni jest ich ponad dwadzieścia. | Dorosły ma ponad dwieście kości. | kosci | 🩻 | 1
Jak długo powinno trwać mycie rąk mydłem? | Około pół minuty ⏱️ {=pol} | Trzy sekundy ⚡ {sekun}; Dziesięć minut 🛁 {dziesi} | Zdążysz zanucić całą zwrotkę piosenki. | Mydło potrzebuje około pół minuty, żeby zmyć zarazki ze wszystkich stron dłoni. | mycie-rak | 🦠
Co robi mózg podczas snu? | Porządkuje wspomnienia 🧠 {porza / wspom} | Przestaje działać 🔌 {przes / dzial}; Zapomina wszystko z całego dnia {zapom / wszys} | Dlatego po przespanej nocy łatwiej coś zapamiętać. | W czasie snu mózg układa to, co przeżyliśmy w dzień. | sen | 😴
`,

  's-historia': `
W którym roku Mieszko Pierwszy przyjął chrzest? | 966 {=966 / dziewiecset} | 1410 {=1410 / czterysta}; 1918 {=1918 / osiemnas} | To było w dziesiątym wieku. | Mieszko przyjął chrzest w dziewięćset sześćdziesiątym szóstym roku. | poczatek-polski | ⛪
Kto był pierwszym królem Polski? | Bolesław Chrobry {bole / chrob} | Kazimierz Wielki {kazim / wielk}; Władysław Jagiełło {jagie / wlady} | Był synem Mieszka Pierwszego. | Pierwszą koronę założył Bolesław Chrobry. | chrobry | 🤴
O którym królu mówi się, że zastał Polskę drewnianą, a zostawił murowaną? | Kazimierz Wielki {kazim / wielk} | Mieszko Pierwszy {miesz}; Bolesław Chrobry {bole / chrob} | Zbudował wiele zamków i założył uczelnię w Krakowie. | Tak mówi się o Kazimierzu Wielkim. | nauka-kazimierz | 🧱
W którym roku otwarto Akademię Krakowską? | 1364 {=1364 / trzysta} | 966 {=966 / dziewiec}; 1791 {=1791 / siedemset} | To było w czternastym wieku. | Akademię Krakowską otwarto w tysiąc trzysta sześćdziesiątym czwartym roku. | nauka-kazimierz | 🎓 | 1
Z jakiego rodu pochodził Kazimierz Wielki, ostatni król tej dynastii? | Z Piastów {piast} | Z Jagiellonów {jagie}; Z Krzyżaków {krzyz} | Od tego rodu zaczęła się Polska. | Kazimierz Wielki był ostatnim królem z rodu Piastów. | nauka-kazimierz | 👑 | 1
Kogo poślubiła królowa Jadwiga? | Władysława Jagiełłę 💍 {jagie / wlady} | Mikołaja Kopernika 🔭 {koper / mikol}; Bolesława Chrobrego {chrob / bole} | Był wielkim księciem Litwy. | Jadwiga wyszła za Władysława Jagiełłę, księcia Litwy. | nauka-jagiello | 👸
W którym roku była bitwa pod Grunwaldem? | 1410 {=1410 / czterysta} | 966 {=966 / dziewiecset}; 1569 {=1569 / piecset} | To piętnasty wiek. | Bitwa pod Grunwaldem była w tysiąc czterysta dziesiątym roku. | nauka-grunwald | ⚔️
Z kim walczyły Polska i Litwa pod Grunwaldem? | Z Krzyżakami ⚔️ {krzyz} | Ze Szwedami {szwed}; Z Rzymianami 🏛️ {rzymi} | Ich znakiem był czarny krzyż na białym płaszczu. | Pod Grunwaldem pokonano Krzyżaków. | nauka-grunwald | 🛡️
Jakie dwa państwa połączyła unia w Lublinie? | Polskę i Litwę 🇱🇹 {litw / polsk+litw} | Polskę i Niemcy 🇩🇪 {niem}; Polskę i Czechy 🇨🇿 {czech} | Powstała Rzeczpospolita Obojga Narodów. | Połączyły się Polska i Litwa. Było to w tysiąc pięćset sześćdziesiątym dziewiątym roku. | nauka-unia | 📜 | 1
Kto ponad pięćset lat temu dopłynął z Europy do Ameryki? | Krzysztof Kolumb ⛵ {kolum / krzys} | Vasco da Gama ⛵ {gama / vasco / wasko}; Marco Polo ⛵ {marco / marko / =polo} | Popłynął na zachód i myślał, że dotarł do Azji. | Dopłynął tam Krzysztof Kolumb. Od dawna mieszkały tam już miliony ludzi. | kolumb | 🌎
Kto napisał słowa hymnu Polski? | Józef Wybicki ✍️ {wybic / jozef} | Jan Henryk Dąbrowski ⚔️ {dabro / henry}; Adam Mickiewicz 📖 {micki / adam} | Generał Dąbrowski jest bohaterem tej pieśni, ale napisał ją ktoś inny. | Słowa Mazurka Dąbrowskiego napisał Józef Wybicki, ponad dwieście lat temu we Włoszech. | hymn | 🎶
Co zrobiła Maria Skłodowska-Curie? | Odkryła rad i polon ⚗️ {=rad / polon} | Odkryła penicylinę 💊 {penic}; Udowodniła, że Ziemia krąży wokół Słońca 🌍 {krazy / slonc} | Dostała dwie Nagrody Nobla, a jedno ze swoich odkryć nazwała na cześć Polski. | Maria Skłodowska-Curie odkryła dwa pierwiastki: rad i polon. Polon ma nazwę od Polski. | curie | 🏅
Gdzie wymyślono demokrację? | W starożytnej Grecji 🏛️ {grec} | W starożytnym Egipcie 🐫 {egip}; W Ameryce 🗽 {ameryk} | Z tego samego kraju pochodzą igrzyska olimpijskie. | Demokrację wymyślili starożytni Grecy. Samo słowo znaczy: władza ludu. | demokracja | 🗳️ | 1
`,

  // ================================================================ klasy 4–6: internet i życie

  's-net': `
Które hasło jest najbezpieczniejsze? | rower-chmura-guzik-las {rower / chmur / guzik} | Zosia2015 {zosia}; qwerty {kwert / qwert} | Długie i niezwiązane z tobą. | Najlepsze są trzy, cztery przypadkowe słowa. Imię i data to pierwsza rzecz, jaką ktoś sprawdzi. | dobre-haslo | 🔑
AI podaje odpowiedź do zadania i brzmi bardzo pewnie. Co robisz? | Sprawdzam w drugim źródle 🔎 {spraw / drugi / zrodl} | Przepisuję bez czytania 📝 {przep}; Zgadzam się, bo jest pewna 👍 {zgadz} | Pewny ton to jeszcze nie dowód. | AI potrafi zmyślać. Ważne rzeczy zawsze sprawdzamy w drugim miejscu. | ai-myli | 🤖
Jak nazywa się to, że AI zmyśla? | Halucynacja 🌀 {haluc} | Aktualizacja 🔄 {aktua}; Kompilacja ⚙️ {kompi} | To samo słowo opisuje widzenie rzeczy, których nie ma. | Mówimy, że AI ma halucynacje. | ai-myli | 🧠 | 1
Ktoś w sieci pisze, że ma dwanaście lat, i chce się spotkać. Co robisz? | Nie idę i mówię rodzicom 🛑 {=nie / rodzi / mowi} | Idę w tajemnicy 🤫 {tajem}; Podaję adres 🏠 {adres / podaj} | Każdy może udawać kogoś innego. | Nie umawiamy się z kimś, kogo znamy tylko z sieci. Od razu mówimy rodzicom. | - | 💬
Ktoś obraża cię w wiadomościach. Co najpierw? | Zachowuję dowód i mówię dorosłemu 📸 {dowod / doros / zacho / mowi} | Obrażam go mocniej 😡 {obraz / mocni}; Kasuję wszystko i milczę 🤐 {kasuj / milcz} | Zrzut ekranu pomaga potem wyjaśnić sprawę. | Robimy zrzut ekranu, blokujemy i mówimy dorosłemu. To nie twoja wina. | - | 📱
Strona prosi o hasło, żeby odebrać skiny do gry. Co to jest? | Próba oszustwa 🎣 {oszus / proba} | Miły prezent 🎁 {preze}; Zwykła reklama 📺 {rekla} | Prawdziwe firmy nie proszą o hasło. | To oszustwo. Hasła nie wpisujemy na obcych stronach. | - | 🎮
Chcesz użyć w prezentacji zdjęcia z internetu. Co robisz? | Sprawdzam licencję i podaję autora ©️ {licen / autor} | Wklejam i podpisuję się 🖊️ {wklej / podpi}; Usuwam podpis autora ✂️ {usuwa} | Ktoś to zdjęcie zrobił. | Każde zdjęcie ma autora. Sprawdzamy, czy wolno go użyć, i podpisujemy autora. | - | 🖼️ | 1
Aplikacja z latarką chce dostępu do kontaktów. Co myślisz? | To podejrzane 🤨 {podej} | To normalne 👍 {norma}; To śmieszne 😆 {smies} | Do czego latarce potrzebne są kontakty? | Latarka nie potrzebuje kontaktów. Nie zgadzamy się i pokazujemy to dorosłemu. | - | 🔦 | 1
Po czym poznać wciągającą aplikację, która zabiera czas? | Bez końca podsuwa następne rzeczy 🔁 {konca / naste / podsu} | Ma niebieską ikonę 🔵 {nieb / ikon}; Działa bez internetu 📴 {inter} | Zauważ, kto decyduje, kiedy przestać. | Takie aplikacje podsuwają filmik za filmikiem. Dobrze ustalić z góry, kiedy kończymy. | - | ⏳ | 1
Do kogo możesz zadzwonić za darmo o każdej porze, gdy jest ci źle? | Telefon zaufania 116 111 💛 {zaufa / szesn / =116} | Numer 998 🚒 {osiem / =998}; Pomoc techniczna gry 🎮 {techn / =gry} | Rozmawiają tam z dziećmi i młodzieżą. | Telefon zaufania sto szesnaście, sto jedenaście jest darmowy i działa dzień i noc. | nauka-telefon-zaufania | ☎️
`,

  // ================================================================ angielski: krótkie zdania

  's-ang-zdania': `
Dokończ zdanie z tablicy. Znaczy: mam dobry humor. | am {=am / =em} | is {=is / =iz}; are {=are / =ar} | Po I zawsze stoi to samo krótkie słowo. | Mówimy: [[I am happy|aj em hepi]]. | - | #I ___ happy.
Dokończ zdanie z tablicy. Ona jest moją siostrą. | is {=is / =iz} | am {=am / =em}; are {=are / =ar} | Tak samo jest po he i po it. | Mówimy: [[She is my sister|szi iz maj sister]]. | - | #She ___ my sister.
Dokończ zdanie z tablicy. My jesteśmy w szkole. | are {=are / =ar} | is {=is / =iz}; am {=am / =em} | Tak samo jest po you i po they. | Mówimy: [[We are at school|łi ar et skul]]. | - | #We ___ at school.
Dokończ zdanie z tablicy. Mój brat ma psa. | has {=has / =hez / =haz} | have {=have / =hew}; am {=am / =em} | Mój brat to ktoś jeden, jak he. | Mówimy: [[My brother has a dog|maj brader hez e dog]]. | - | #My brother ___ a dog.
Dokończ zdanie z tablicy. Ja mam dwa koty. | have {=have / =hew} | has {=has / =hez / =haz}; is {=is / =iz} | Słowo has jest tylko dla he, she i it. | Mówimy: [[I have two cats|aj hew tu kets]]. | - | #I ___ two cats.
Jak napiszesz: dwa psy? | two dogs {=dogs} | two dog {=dog}; two doges {doges} | Kiedy jest więcej niż jeden, coś dochodzi na końcu. | Dwa psy to [[two dogs|tu dogs]]. Na końcu dochodzi litera es. | - | 🐶🐶
Jak napiszesz: troje dzieci? | three children {child / czildr} | three childs {czajl}; three child {=child} | To słowo zmienia się inaczej niż dog. | Troje dzieci to [[three children|fri czildren]]. Tego trzeba się nauczyć na pamięć. | - | 🧒🧒🧒 | 1
Dokończ zdanie z tablicy. Ona lubi jabłka. | likes {likes / lajks} | like {=like / =lajk}; liking {likin / lajki} | Po she coś dochodzi na końcu. | Mówimy: [[She likes apples|szi lajks epels]]. | - | #She ___ apples. | 1
Dokończ zdanie z tablicy. Czy umiesz pływać? | Can {=can / =ken} | Am {=am / =em}; Is {=is / =iz} | Szukaj słowa, które znaczy umieć. | Mówimy: [[Can you swim|ken ju słim]]? | - | #___ you swim? | 1
Dokończ zdanie z tablicy. Nie lubię mleka. | don't {dont / =do} | doesn't {doesn / dazen}; isn't {isnt / izynt} | Przy he i she byłoby inaczej, ale tu jest I. | Mówimy: [[I don't like milk|aj dont lajk milk]]. | - | #I ___ like milk. | 1
Jak zapytasz kogoś o imię? | What's your name? {name / nejm} | How old are you? {=old}; Where are you? {where / łer} | W środku jest słowo name. | Mówimy: [[What's your name|łots jor nejm]]? | - | 👋
Jak powiesz: ile masz lat? | How old are you? {=old} | What's your name? {name / nejm}; How are you? {=how are} | Szukaj słowa old. | Mówimy: [[How old are you|hał old ar ju]]? | - | 🎂
Dokończ zdanie z tablicy. Wczoraj graliśmy w piłkę. | played {plejd / playe} | play {=play / =plej}; playing {plejin / playi} | Yesterday to wczoraj, więc już po wszystkim. | Mówimy: [[We played football yesterday|łi plejd futbol jesterdej]]. | - | #We ___ football yesterday. | 2
Dokończ zdanie z tablicy. Słoń jest większy niż mysz. | bigger {bigge / biger} | big {=big}; biggest {bigges / bigest} | Porównujemy dwie rzeczy. | Mówimy: [[An elephant is bigger than a mouse|en elefent iz biger den e małs]]. | - | #An elephant is ___ than a mouse. | 2
`,
}).map(([k, v]) => [k, czytaj(v)]));

/** Co wrzucamy do którego pojemnika. Źródło: nauka-pojemniki. */
export const POJEMNIKI = {
  zolty: ['Żółty 🟨', 'zolt', 'Żółty pojemnik jest na metale i tworzywa sztuczne, czyli plastik.'], niebieski: ['Niebieski 🟦', 'niebies', 'Niebieski pojemnik jest na papier.'],
  zielony: ['Zielony 🟩', 'zielon', 'Zielony pojemnik jest na szkło.'], brazowy: ['Brązowy 🟫', 'brazow', 'Brązowy pojemnik jest na bioodpady, na przykład resztki owoców i warzyw.'],
};
export const SMIECI = [
  ['plastikową butelkę po szamponie', '🧴', 'zolty'], ['metalową puszkę po groszku', '🥫', 'zolty'], ['plastikowy kubeczek po jogurcie', '🥛', 'zolty'], ['plastikowy woreczek', '🛍️', 'zolty'],
  ['starą gazetę', '📰', 'niebieski'], ['zapisany zeszyt', '📓', 'niebieski'], ['tekturowe pudełko', '📦', 'niebieski'], ['papierową kopertę', '✉️', 'niebieski'],
  ['szklany słoik po dżemie', '🫙', 'zielony'], ['szklaną butelkę po soku', '🍾', 'zielony'],
  ['skórkę od banana', '🍌', 'brazowy'], ['ogryzek jabłka', '🍎', 'brazowy'], ['obierki z marchewki', '🥕', 'brazowy'], ['zwiędłe kwiaty z wazonu', '🥀', 'brazowy'],
];
