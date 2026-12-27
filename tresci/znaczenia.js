// „Co to znaczy?”: trudniejsze polskie słowa i powiedzonka wyjaśnione prostym językiem. Napisane na sztywno, więc Pandziczek niczego tu nie zgaduje.
// Zapis: słowo | formy bez ogonków („x*” to początek słowa, przecinek oddziela) | wyjaśnienie | obrazek | od jakiego wieku podsuwamy je samemu z siebie.
// Wyjaśnienia są nasze, pisane od zera. Porównanie ze słownikiem jeszcze przed nami.
export const SLOWA = `
cierpliwy | cierpliw* | Cierpliwa osoba umie spokojnie poczekać i nie złości się, gdy coś długo trwa. Na przykład w kolejce po lody. | ⏳ | 5
oszczędny | oszczedn*, oszczedz* | Oszczędna osoba nie wydaje pieniędzy na byle co i niczego nie marnuje. Na przykład zakręca wodę, kiedy myje zęby. | 🐷 | 5
odważny | odwazn* | Odważna osoba robi coś ważnego, chociaż trochę się boi. Odwagą jest też powiedzieć: potrzebuję pomocy. | 🦁 | 5
uprzejmy | uprzejm* | Uprzejma osoba mówi miło, pamięta o proszę i dziękuję i myśli o innych. Na przykład przytrzyma komuś drzwi. | 🌷 | 5
grzeczny | grzeczny, grzeczna, grzeczne, grzeczni | Grzeczna osoba jest miła i słucha innych. Ale grzeczność nie znaczy, że trzeba się na wszystko zgadzać! | 🙂 | 5
uparty | uparty, uparta, uparte, uparci, upor, uporu | Uparta osoba trzyma się swojego zdania, nawet kiedy wszyscy namawiają ją do zmiany. | 🐴 | 6
ciekawski | ciekawsk* | Ktoś ciekawski wtyka nos w cudze sprawy. Trochę jak ja, kiedy u sąsiadów pachnie pierożkami! | 👀 | 5
skromny | skromn* | Skromna osoba nie chwali się tym, co umie i co ma. | 🌼 | 7
szczery | szczer* | Szczera osoba mówi to, co naprawdę myśli, i nie oszukuje. Można być szczerym i miłym naraz! | 💬 | 6
leniwy | leniw* | Komuś leniwemu nie chce się ruszać ani pracować. Mnie to się zdarza po dużym obiedzie. | 🦥 | 5
pracowity | pracowit* | Pracowita osoba dużo i chętnie pracuje. O takiej mówi się: pracowita jak mrówka! | 🐜 | 5
punktualny | punktualn* | Punktualna osoba się nie spóźnia. Przychodzi na tę godzinę, na którą się umówiła. | ⏰ | 7
samodzielny | samodzieln* | Samodzielna osoba umie zrobić coś bez pomocy. Na przykład sama się ubiera albo pakuje plecak. | 🎒 | 6
wrażliwy | wrazliw* | Wrażliwa osoba mocno czuje radość i smutek i szybko zauważa, że komuś jest przykro. | 💗 | 7
zazdrość | zazdro* | Zazdrość to przykre uczucie: ktoś ma coś, co bardzo chcemy mieć my. Każdy ją czasem czuje i można o niej powiedzieć. | 💚 | 6
duma | duma, dume, dumy, dumn* | Duma to miłe uczucie, kiedy coś udało się nam albo komuś, kogo lubimy. | 🏅 | 6
rozczarowanie | rozczarow* | Rozczarowanie czujemy, kiedy na coś czekamy, a wychodzi inaczej. Na przykład miał być śnieg, a pada deszcz. | 🌧️ | 7
wdzięczność | wdzieczn* | Wdzięczność czujemy, kiedy ktoś zrobił dla nas coś dobrego i chcemy powiedzieć: dziękuję! | 💐 | 7
empatia | empati*, empatyczn* | Empatia to umiejętność wczucia się w to, co czuje ktoś inny. Pomaga domyślić się, że komuś jest smutno. | 🤝 | 8
tolerancja | toleran* | Tolerancja to szanowanie tego, że ktoś jest inny: inaczej wygląda, myśli albo mówi. | 🌈 | 8
szacunek | szacun*, szanowac | Szacunek to traktowanie innych jak ważnych ludzi, nawet jeśli myślą inaczej niż my. | 🤝 | 7
odpowiedzialny | odpowiedzialn* | Odpowiedzialna osoba pamięta o swoich zadaniach i zanim coś zrobi, myśli, co z tego wyniknie. Na przykład codziennie karmi swojego psa. | 🐶 | 7
rozsądny | rozsad* | Rozsądna osoba najpierw myśli, a dopiero potem robi. | 🦉 | 7
optymista | optymis* | Optymista wierzy, że wszystko dobrze się ułoży. Mówi: szklanka jest do połowy pełna! | 🌞 | 8
pesymista | pesymis* | Pesymista spodziewa się, że coś się nie uda. Mówi: szklanka jest do połowy pusta. | 🌧️ | 9
ironia | ironi* | Ironia to mówienie odwrotnie, niż się myśli, czasem dla żartu, a czasem, żeby komuś dokuczyć. Na przykład ktoś patrzy na ulewę i mówi: piękna pogoda! | ☔ | 9
samolubny | samolubn*, egois* | Samolubna osoba, czyli egoista, myśli tylko o sobie i nie chce się dzielić. | 🍬 | 7
nieśmiały | niesmial* | Nieśmiała osoba czuje się niepewnie przy nowych ludziach. To nic złego, czasem trzeba po prostu więcej czasu. | 🌱 | 6
gościnny | goscinn* | Gościnna osoba serdecznie przyjmuje gości. Na przykład częstuje herbatką i pierożkami! | 🫖 | 7
niezdarny | niezdarn*, niezdar* | Ktoś niezdarny często się potyka i coś mu leci z rąk. To ja! Znowu usiadłem na własnej łapce. | 🐼 | 6
stanowczy | stanowcz* | Stanowcza osoba mówi jasno, czego chce i na co się nie zgadza. Na przykład: nie, nie rób tak! | ✋ | 8
sprawiedliwy | sprawiedliw* | Sprawiedliwa osoba traktuje wszystkich tak samo uczciwie. Na przykład dzieli ciasto tak, żeby każdy dostał swoją część. | ⚖️ | 7
obojętny | obojetn* | Obojętna osoba nie przejmuje się tym, co się dzieje. A kiedy coś jest nam obojętne, to wszystko nam jedno. | 😐 | 8
ostrożny | ostrozn* | Ostrożna osoba uważa, żeby nikomu nic się nie stało. Na przykład rozgląda się przed przejściem przez ulicę. | 🚦 | 5
zachłanny | zachlann* | Zachłanna osoba ciągle chce więcej i więcej, chociaż ma już dużo. | 🍩 | 8
hojny | hojn* | Hojna osoba chętnie daje innym i lubi się dzielić. | 🎁 | 7
wyrozumiały | wyrozumial* | Wyrozumiała osoba rozumie, że każdy może się pomylić, i nie gniewa się o byle co. | 🌻 | 8
tradycja | tradycj* | Tradycja to coś, co ludzie robią od wielu lat i przekazują dzieciom. Na przykład dzielenie się opłatkiem w Wigilię. | 🎄 | 7
zwyczaj | zwyczaj* | Zwyczaj to coś, co robi się zawsze przy jakiejś okazji. Na przykład dmuchanie świeczek na torcie. | 🎂 | 7
kompromis | kompromis* | Kompromis to zgoda, w której każdy trochę ustępuje. Na przykład najpierw twoja zabawa, a potem moja. | 🤝 | 8
konsekwencja | konsekwencj* | Konsekwencja to coś, co wynika z tego, co zrobimy. Na przykład nie wezmę czapki i zmarzną mi uszka. | 🧢 | 8
argument | argument* | Argument to powód, którym próbujemy kogoś przekonać. Dobry argument tłumaczy: dlaczego. | 💬 | 9
opinia | opini* | Opinia to czyjeś zdanie na jakiś temat. Mogę uważać, że pierogi są najlepsze, a ktoś inny woli pizzę. | 💭 | 8
dowód | dowod* | Dowód to coś, co pokazuje, że tak było naprawdę. Na przykład okruszki na brodzie to dowód, że ktoś zjadł ciastko! | 🔍 | 8
przyczyna | przyczyn* | Przyczyna to powód, dla którego coś się stało. Przyczyną kałuży jest deszcz. | 🌧️ | 8
skutek | skutek, skutki, skutku, skutkow, skutkiem | Skutek to coś, co stało się przez coś innego. Skutkiem deszczu jest kałuża. | 💧 | 8
cytat | cytat* | Cytat to czyjeś słowa powtórzone dokładnie, bez zmian. Zapisujemy go w cudzysłowie. | 📖 | 9
fikcja | fikcj* | Fikcja to coś wymyślonego, na przykład w książce albo w filmie. Ja też jestem z bajki! | 🐉 | 8
eksperyment | eksperyment* | Eksperyment to doświadczenie, które robimy, żeby coś sprawdzić. Na przykład co pływa, a co tonie. Rób je razem z kimś dorosłym! | 🧪 | 7
hipoteza | hipotez* | Hipoteza to przypuszczenie, które dopiero trzeba sprawdzić. Myślę, że korek pływa. Sprawdźmy! | 💡 | 9
prawdopodobny | prawdopodobn* | Coś prawdopodobnego raczej się wydarzy, ale nie na pewno. Kiedy są ciemne chmury, prawdopodobnie spadnie deszcz. | 🌦️ | 8
symbol | symbol* | Symbol to znak, który coś oznacza. Na przykład serce jest symbolem miłości. | ❤️ | 7
budżet | budzet* | Budżet to plan, ile pieniędzy będzie i na co je wydamy. | 💰 | 9
promocja | promocj*, rabat*, znizk* | Rabat to zniżka, czyli niższa cena. A promocja to niższa cena tylko przez jakiś czas. Warto sprawdzić, czy ta rzecz jest nam w ogóle potrzebna. | 🏷️ | 8
abonament | abonament*, subskrypcj* | Abonament albo subskrypcja to stała opłata, na przykład co miesiąc, za to, że możemy z czegoś korzystać. Zanim coś takiego klikniesz, zawołaj kogoś dorosłego. | 📅 | 9
regulamin | regulamin* | Regulamin to spis zasad, których trzymamy się w jakimś miejscu. Na przykład na basenie. | 📋 | 7
umowa | umowa, umowe, umowy | Umowa to obietnica dwóch stron, co każda z nich zrobi. Bywa spisana na papierze i podpisana. | 📝 | 8
gwarancja | gwarancj* | Gwarancja to obietnica, że jeśli nowa rzecz zepsuje się w ustalonym czasie, zostanie naprawiona albo wymieniona. | 🧾 | 9
kondycja | kondycj* | Dobra kondycja to siła i wytrzymałość ciała. Rośnie, kiedy dużo się ruszamy. | 🏃 | 8
rezerwat | rezerwat* | Rezerwat to miejsce, w którym chroni się przyrodę: rośliny, zwierzęta albo skały. | 🌲 | 8
krajobraz | krajobraz* | Krajobraz to wszystko, co widać dookoła, gdy patrzymy daleko: góry, pola, domy i drzewa. | 🏞️ | 7
pokolenie | pokolen* | Pokolenie to ludzie w podobnym wieku. Dziadkowie, rodzice i dzieci to trzy pokolenia. | 👪 | 8
wolontariusz | wolontar* | Wolontariusz pomaga innym za darmo, bo tego chce. Na przykład wyprowadza psy ze schroniska. | 🐶 | 8
obywatel | obywatel* | Obywatel to ktoś, kto należy do jakiegoś państwa i ma w nim swoje prawa i obowiązki. | 🇵🇱 | 9
ojczyzna | ojczyzn* | Ojczyzna to kraj, z którego pochodzimy i z którym czujemy się związani. | 🇵🇱 | 8
patriota | patriot* | Patriota kocha swoją ojczyznę i chce dla niej dobrze. | 🇵🇱 | 9
tęsknota | tesknot*, tesknic, tesknie | Tęsknota to smutek, że kogoś albo czegoś teraz z nami nie ma. Pomaga rysunek, telefon albo wspólne wspominanie. | 💌 | 6
satysfakcja | satysfakcj* | Satysfakcja to zadowolenie, że coś dobrze nam wyszło. | 😌 | 9
motywacja | motywacj* | Motywacja to coś, co sprawia, że chce nam się działać. | 🚀 | 9
koncentracja | koncentr* | Koncentracja to skupienie się na jednej rzeczy. Łatwiej o nią, kiedy jest cicho. | 🎯 | 8
wyobraźnia | wyobraznia, wyobraznie, wyobrazni | Wyobraźnia to umiejętność widzenia w głowie rzeczy, których przed nami nie ma. Na przykład smoka w kapciach! | 💭 | 6
intuicja | intuicj* | Intuicja to przeczucie: czegoś się domyślamy, chociaż nie umiemy wyjaśnić dlaczego. | 💡 | 9
improwizacja | improwiz* | Improwizacja to robienie czegoś bez przygotowania, prosto z głowy. Na przykład wymyślanie piosenki w trakcie śpiewania. | 🎤 | 9
precyzyjny | precyzyj*, precyzj* | Precyzyjny znaczy bardzo dokładny. Zegarmistrz musi pracować precyzyjnie. | ⌚ | 8
oryginalny | oryginaln* | Oryginalny znaczy niepodobny do innych. Albo prawdziwy, czyli taki, który nie jest kopią. | 🎨 | 8
typowy | typow* | Typowy znaczy taki jak większość. Typowy kot lubi spać w ciepłym miejscu. | 🐈 | 8
anonimowy | anonim* | Anonimowy znaczy: bez podanego nazwiska. Nie wiadomo, kto to napisał albo zrobił. | ✉️ | 9
identyczny | identyczn* | Identyczny znaczy dokładnie taki sam. Jak dwie skarpetki z jednej pary. | 🧦 | 7
przezroczysty | przezroczyst* | Przez coś przezroczystego widać na drugą stronę. Jak przez szybę w oknie. | 🪟 | 6
jadalny | jadalny, jadalne, jadalnych | Jadalny znaczy taki, który można bezpiecznie zjeść. Zanim spróbujesz czegoś z lasu albo ogrodu, zawsze zapytaj kogoś dorosłego. | 🍓 | 7
wyjątkowy | wyjatkow* | Wyjątkowy znaczy niezwykły, inny niż wszystkie. | ⭐ | 6
wirtualny | wirtualn* | Wirtualny znaczy taki, który jest tylko w komputerze albo telefonie. Wirtualnego ciastka nie da się zjeść, próbowałem! | 💻 | 8
natychmiast | natychmiast* | Natychmiast znaczy od razu, w tej chwili. | ⚡ | 6
stopniowo | stopniowo, stopniowy, stopniowe | Stopniowo znaczy powoli, krok po kroku. Tak uczymy się jeździć na rowerze. | 🚲 | 8
ewentualnie | ewentualn* | Ewentualnie znaczy: jeśli będzie trzeba. Wezmę kurtkę, a ewentualnie jeszcze szalik. | 🧣 | 9
dosłownie | doslown* | Dosłownie znaczy: dokładnie tak, jak brzmią słowa. Kiedy ktoś mówi, że umiera ze śmiechu, nie mówi tego dosłownie! | 😂 | 9
zabytek | zabyt* | Zabytek to stary budynek albo przedmiot, który jest tak ważny, że się go chroni. Na przykład zamek na Wawelu. | 🏰 | 7
wynalazek | wynalaz* | Wynalazek to coś nowego, czego wcześniej nie było. Na przykład kiedyś ktoś wymyślił koło, a ktoś inny żarówkę. | 💡 | 7
konflikt | konflikt* | Konflikt to spór, kiedy ludzie nie mogą się zgodzić. Pomaga spokojna rozmowa i słuchanie siebie nawzajem. | ⚡ | 8
krytyka | krytyka, krytyke, krytyki, krytykowac | Krytyka to mówienie, co jest nie tak. Dobra krytyka jest miła i podpowiada, co poprawić. | ✏️ | 9
plagiat | plagiat* | Plagiat to podpisanie się pod cudzą pracą, jakby była nasza. Tak nie wolno robić. | 📄 | 10
manipulacja | manipul* | Manipulacja to takie sprytne namawianie, żeby ktoś zrobił coś, czego sam by nie wybrał. Gdy czujesz, że ktoś cię tak namawia, powiedz komuś dorosłemu. | 🎭 | 9
`;
export const POWIEDZONKA = `
mieć muchy w nosie | muchy w nosie | Mieć muchy w nosie to być w złym humorze i obrażać się o byle co. | 😤 | 7
bujać w obłokach | w oblokach, glowa w chmurach, glowe w chmurach | Bujać w obłokach to rozmyślać o czymś miłym i nie zauważać, co się dzieje dookoła. | ☁️ | 7
bułka z masłem | bulka z maslem | Bułka z masłem to coś bardzo łatwego. | 🥐 | 6
trzymać kciuki | kciuki | Trzymać kciuki to życzyć komuś, żeby mu się udało. Trzymam za ciebie, chociaż mam tylko łapki! | 👍 | 6
rzucać słowa na wiatr | slowa na wiatr, slow na wiatr | Rzucać słowa na wiatr to obiecywać i nie dotrzymywać obietnicy. | 💨 | 9
mieć dwie lewe ręce | dwie lewe rece | Mieć dwie lewe ręce to nie umieć niczego zrobić rękami, na przykład czegoś naprawić. | 🔨 | 7
mieć złote ręce | zlote rece | Mieć złote ręce to umieć pięknie robić i naprawiać różne rzeczy. | 🛠️ | 7
mieć węża w kieszeni | weza w kieszeni, waz w kieszeni | Mieć węża w kieszeni to bardzo nie lubić wydawać pieniędzy. | 🐍 | 8
wziąć nogi za pas | nogi za pas | Wziąć nogi za pas to szybko uciec. | 🏃 | 7
siedzieć jak mysz pod miotłą | pod miotla | Siedzieć jak mysz pod miotłą to siedzieć cichutko i ani pisnąć. | 🐭 | 6
być w czepku urodzonym | w czepku | Kto jest w czepku urodzony, ten ma w życiu dużo szczęścia. | 🍀 | 8
kłamać jak z nut | jak z nut | Kłamać jak z nut to kłamać gładko, bez zająknięcia. | 🎼 | 9
kupować kota w worku | kota w worku, kot w worku | Kupować kota w worku to brać coś, czego się wcześniej nie obejrzało. | 🐈 | 8
ugryźć się w język | sie w jezyk | Ugryźć się w język to w ostatniej chwili czegoś nie powiedzieć. | 🤐 | 8
mieć coś na końcu języka | koncu jezyka | Mieć coś na końcu języka to wiedzieć coś, ale akurat nie móc sobie przypomnieć. | 👅 | 7
pierwsze koty za płoty | koty za ploty | Pierwsze koty za płoty znaczy: pierwsza próba za nami, teraz będzie łatwiej! | 🐱 | 8
leje jak z cebra | z cebra | Leje jak z cebra, czyli pada bardzo mocno. Ceber to dawne drewniane naczynie na wodę. | 🌧️ | 7
robić z igły widły | z igly widly | Robić z igły widły to przesadzać i z małej sprawy robić wielką. | 🪡 | 8
iść jak po maśle | jak po masle | Coś idzie jak po maśle, kiedy udaje się łatwo i bez kłopotów. | 🧈 | 7
słoń nadepnął na ucho | slon nadepnal, nadepnal na ucho, slon na ucho | Komu słoń nadepnął na ucho, ten nie umie czysto śpiewać. Mnie chyba nadepnęły dwa! | 🐘 | 7
wpaść jak śliwka w kompot | sliwka w kompot | Wpaść jak śliwka w kompot to nagle znaleźć się w kłopotliwej sytuacji. | 🍲 | 9
dzielić skórę na niedźwiedziu | skore na niedzwiedziu, skora na niedzwiedziu | Dzielić skórę na niedźwiedziu to planować, co zrobimy z czymś, czego jeszcze nie mamy. | 🐻 | 9
nie chwal dnia przed zachodem słońca | przed zachodem slonca | Nie chwal dnia przed zachodem słońca znaczy: poczekaj do końca, zanim powiesz, że się udało. | 🌅 | 8
bez pracy nie ma kołaczy | kolaczy | Bez pracy nie ma kołaczy znaczy, że aby coś mieć, trzeba się postarać. Kołacz to takie okrągłe ciasto. | 🥧 | 7
nie mój cyrk, nie moje małpy | nie moj cyrk, nie moje malpy | Nie mój cyrk, nie moje małpy znaczy: to nie jest moja sprawa. | 🎪 | 9
raz na ruski rok | ruski rok | Raz na ruski rok znaczy: bardzo, bardzo rzadko. | 📅 | 9
co ma piernik do wiatraka | piernik do wiatraka | Co ma piernik do wiatraka? Tak pytamy, gdy ktoś łączy dwie sprawy, które nie mają ze sobą nic wspólnego. | 🍪 | 7
`;
