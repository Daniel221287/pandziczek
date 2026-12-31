// Wątki: o czym Pandziczek umie pogadać kilka zdań z rzędu. Kod: wspolne/watki.js.
// Dziecko mówi coś o swoim psie, a Pandziczek cieszy się z TEGO, dorzuca coś od siebie, pyta o jedną rzecz i rozumie odpowiedź.
//   ## nazwa znak   nowy temat
//   zr: źródła odpowiedzi, po których rozmowa jest już na ten temat (wyrażenie regularne na polu „zrodlo”)
//   sl: początki słów bez ogonków, od których temat może się zacząć sam. „=kot” to całe słowo, „_” to spacja, „!” na początku: przy tym słowie nie zaczynamy.
//   > pierwsza reakcja, gdy temat zaczyna się od zwykłego zdania
//   ? pytanie || to samo pytanie zadane gdzie indziej       ?#nazwa pytanie: zadawane tylko po „@nazwa”
//   - słowa : reakcja na odpowiedź (może mieć na końcu @nazwa następnego pytania). „nie” i „tak” to samo „nie” i „tak”.
//   + słowa : reakcja w każdej chwili tego tematu
//   ~ coś od siebie: śmieszna rzecz z życia bajkowej pandy
//   . ostatnie słowo, gdy pytania się skończyły
// Zasady: żadnych pytań poza linią „?”, żadnego „byłeś” i „byłaś”, bez cyfr, bez faktów o świecie (od tego są karty ze źródłem), żarty tylko o sobie i o rzeczach.
// Nie pytamy o adres, nazwisko, nazwę szkoły, zdjęcia ani o to, kto jest w domu. Zanim reakcja padnie, zdanie dziecka czyta ochrona.
export const WATKI = `
## zwierzak 🐾
zr: ^kolega:(nowe|z-imieniem|bez-imienia|imieM|imieD)$|^codzienne:(ma|dostal|lubi|to|robi):(piesek|kotek|chomik|krolik|swinka-morska|papuga|zolw|rybki)$|^gadka:op-(pies|kot|imie-zwierzaka|nowy-zwierzak|zwierzak-broi|lakomczuch)$|^opowiada:(mam-zwierze|pupil|ulubione-zwierze|bez-zwierzaka)$
sl: =pies piesk psa =psem psu =psy szczenia suczk =kot kotk kota kotem kotu =koty kociak kicia kotec chomi krolik kroliczk papuz papug zolw swinka_morska swinke_morska szczeniak suczka suczki sunia reksio burek kociat merda
> Ooo, zwierzak! Moje uszka od razu stanęły na baczność!
? Co najbardziej lubi robić? || Co ono najbardziej lubi robić? || Co w takim zwierzaku jest najfajniejsze?
- goni gania lata biega bieg scig : Biega! Ja też raz ścigałem się dookoła dywanu. Wygrał dywan! @gdzie
- pilk aport patyk przynosi : Piłka! To prawdziwy sportowiec. Ja łapię piłkę głównie noskiem, pac! @sztuczka
- je =zre jesc jedz jedzen chrup przysmak miska kielbas marchew karm : Jedzenie na pierwszym miejscu! No to mamy bardzo dużo wspólnego. @przysmak
- spi =spac lezy lezec wyleguj drzem chrap : Śpioszek! To mój mistrz. Ja też umiem zasnąć w połowie zda… chrrr! Już, już jestem! @gdzie-spi
- tul przytul glask miziac drap lasi mrucz =lize : Ale czuły zwierzak! Zaraz mi się cały brzuszek rozpuści. @gdzie-spi
- gryz psoc niszcz szczek bryk rozrabia zrzuc drapie : No to łobuziak pierwsza klasa! Mój pluszowy zajączek właśnie schował kapcie. @psota
- baw skak skacz : Zabawa od rana! To jest plan na życie. @sztuczka
?#gdzie A gdzie najbardziej lubi szaleć?
- park las dwor podwor ogrod lak pole spacer trawnik : O, tam to jest rozpęd! Aż mi uszka furkoczą od samego myślenia.
- dom pokoj kuchn dywan lozk kanap korytarz salon : W domu! To pewnie słychać, jak łapki robią tup, tup, tup!
- klatk kolk kolowrot akwari : W swoim królestwie! Tam każdy kącik jest znajomy.
?#przysmak A co znika z miseczki najszybciej?
- kielbas mies kurczak szynk parowk karm chrupk kosc : Mniam! U mnie tak samo znika bambus. Jedno mrugnięcie i pusto!
- marchew salat jablk ogorek warzyw ziarn sian : Zielenina! Wreszcie ktoś, kto rozumie pandę!
- =ryb rybk rybe tunczyk mlek : O, smakosz! U mnie z miseczki najszybciej znikają pierożki.
- wszystk : Wszystko! Hihihi, zupełnie jak u mnie w święto pierożka.
?#gdzie-spi A gdzie najchętniej śpi?
- lozk kolder poduszk ze_mna u_mnie kolo_mnie obok : Oho, wybiera najlepsze miejsca! Ciekawe, kto komu zabiera kołderkę.
- legowisk koszyk poslani klatk domk budzi bud : Własna sypialnia! Elegancko. Ja śpię na dywanie i we śnie zjadam poduszkę.
- kanap fotel krzes parapet szaf dywan podlog : Hihihi! Najlepsze miejsce to takie, z którego ktoś właśnie wstał.
?#psota A co ostatnio nabroiło to zwierzątko?
- but kapc skarpet : Kapeć! Klasyka! Moje kapcie też mają ugryzienie, ale to po mnie.
- choink bombk kwiat donicz wazon kubek szklank : Oj, bum, trach! Dobrze, że zwierzaki robią potem takie niewinne oczka.
- zjad jedzen kanapk kielbas ciast : Hihihi, złodziejaszek kanapek! Rozumiem go trochę za dobrze.
- nic nie : Aniołek! Albo bardzo sprytny łobuz, który nie zostawia śladów.
?#sztuczka A zna jakąś sztuczkę? || Umie już jakąś sztuczkę?
- lap siad daj_glos turla lez kreci aport skacz przybij : Brawo dla artysty! Ja umiem jedną sztuczkę: znikający pierożek.
- tak zna umie : No proszę, cyrk na czterech łapkach! Zapraszam do mnie na dywan.
- nie : Nic nie szkodzi! Bycie kochanym futrzakiem to już cała praca.
? Wolisz się z nim bawić czy przytulać?
- baw gania : Zabawa! Czyli po południu wszyscy leżą z językiem na wierzchu. Ja też!
- tul przytul glask : Tulenie! Najlepszy grzejnik na świecie, i to z futerkiem.
- jedno_i_drugie oba obie wszystko : I to, i to! Zwierzak trafił idealnie.
? A jaki dźwięk robi najczęściej? || A jak szczeka: cienko czy grubo? || Jaki to kot: spokojny czy łobuz?
- hau szczek wrr warcz : Hau, hau! O, ktoś mi odszczeknął z szafy. A nie, to moje echo!
- miau mrucz mrr : Mrrr! Też próbowałem mruczeć, ale wyszedł mi czajnik.
- =pi pisk piszcz cwir : Pi, pi! Takim głosikiem można wyprosić każdy przysmak.
- cien : Cienko! Mały głosik, a słychać na trzecim piętrze!
- grub glosn : Grubo! Aż mi słuchaweczki podskoczyły.
- spokojn : Spokojny kot to skarb. Mój zajączek też jest spokojny, bo jest z pluszu.
- lobuz : Łobuz! Wiedziałem! Oni zawsze mają taki niewinny pyszczek.
- nic cich : Cichutki zwierzak! W sam raz do podsłuchiwania, jak rośnie bambus.
+ wabi nazywa imi : Ładne imię! Od razu brzmi jak ktoś ważny.
+ czarn bial rud bur szar brazow lat puchat pusz futr ogon uszy uszk : O, już go widzę! Futrzaste stworzenia to moja ulubiona drużyna.
+ mal malutk szczen kociak : Maluszek! Pewnie potyka się o własne łapki. Ja do dziś się potykam.
+ duz wielk ogromn : Ale olbrzym! To przy nim poczułbym się jak brelok.
+ spacer smycz : Spacerek! Najlepiej z kimś dorosłym i bez pośpiechu, bo każdy krzaczek trzeba obwąchać.
+ kap mokr blot : Mokry futrzak! Uwaga, zaraz się otrzepie. Chlap! No i mam mokry nosek.
+ uciek_mi_z_rak wierc : Wiercipięta! Ja też nie usiedzę, chyba że na pierożkach.
~ Ja kiedyś goniłem własny ogonek. Ogonek wygrał!
~ Mój pluszowy zajączek udaje groźnego psa, ale wychodzi mu tylko: kic!
~ Raz spałem w cudzym koszyku. Do dziś mam na brzuszku kratkę!
. Daj mu ode mnie jedno głaskanie za uszkiem, a potem jeszcze jedno, żeby było po równo!
. To wspaniały przyjaciel! Opowiedz w domu, co dziś wymyślił najśmieszniejszego.

## zabawka 🧸
zr: ^codzienne:(ma|dostal|bawi|lubi|to):(lalka|mis|pluszak|figurki|robot|jednorozec|smok|koparka|traktor|kolejka|domek-dla-lalek|kuchenka-dla-lalek|balon|banki-mydlane|slime|plastelina)$|^gadka:(za-mam-misia|op-panda-u-mnie|za-lala-spi)$
sl: zabawk pluszak maskotk lalk =lale =lala misia =mis misiu przytulank figurk robocik lalke laleczk pluszowy
> Nowa twarz w drużynie zabawek! Mój pluszowy zajączek już macha.
? Jak się nazywa? || Jak ma na imię?
- nie nie_ma nie_wiem : Tajemnicza postać bez imienia! Tacy w bajkach zawsze mają supermoc. @moc
- * : Ładnie! Mój zajączek nazywa się Zajączek. Tak długo myślałem, że aż zasnąłem. @moc
?#moc A gdyby ożyła w nocy, co by zrobiła najpierw?
- zjad jedz jadl lodow ciast slodycz : Hihihi, prosto do lodówki! Rano wszyscy pytają, kto zjadł serek, a zabawka siedzi i nic.
- baw gral tancz skak impre : Bal zabawek! Ja przyniosę słuchaweczki i będę kręcił płytami.
- przytul do_mnie obudz : Ojej, jak miło! Zaraz mi się futerko wzruszy.
- uciek posz : W nogi! Spokojnie, taka zabawka na małych nóżkach daleko nie zajdzie.
- spa : Dalej by spała! Rozsądna zabawka. Mój zajączek mówi to samo.
? Co ma na sobie albo jak wygląda? || Co ci się w tym najbardziej podoba?
- sukien spodni czapk kokard but ubran plaszcz korona : Ale elegancja! Ja mam tylko słuchaweczki, ale za to różowe.
- rozow niebiesk czerwon zielon zolt fiolet czarn bial brazow teczow kolorow : Piękny kolor! U mnie na półce od razu zrobiłoby się weselej.
- miekk puchat pusz futr : Mięciutkie! Czyli moja daleka rodzina. My, puchate, trzymamy się razem.
- swiec gra mowi dzwiek guzik bateri : O rany, z niespodzianką! Ja gdy mnie nacisnąć w brzuszek, robię tylko hihihi.
- wszystk : Wszystko! To bardzo uczciwa odpowiedź.
? Śpi z tobą czy ma swoje miejsce?
- ze_mna w_lozk lozk pod_kold : W łóżku! Pewnie zajmuje pół poduszki, spryciarz.
- polk domk pudel koszyk swoj szaf : Ma swoje miejsce! Porządna zabawka. Mój zajączek mieszka tam, gdzie go rzucę.
- tak : Czyli nocna warta w komplecie!
- nie : Aha! To pewnie w nocy pilnuje pokoju.
+ zepsu urwa oderw : Ojej, to trzeba operacji zabawkowej! Poproś kogoś dorosłego o igłę i plasterek dla zabawek.
+ zgub zgin : Oj! Włączam tryb detektywa. Zajrzyj pod łóżko i za poduszki, a potem poproś kogoś o pomoc.
+ duz wielk ogromn : Olbrzym! To kto kogo nosi na rękach, to ja już nie wiem. Hihihi!
+ mal malutk : Malutka! Mieści się w kieszeni, czyli może jeździć za darmo.
~ Mój zajączek raz został królem dywanu. Rządził całe pięć minut, potem spadł z tronu.
~ Kiedyś zrobiłem zabawkom herbatkę na niby. Wszystkie wypiły, a ja musiałem zmywać na niby!
. Ułóż dziś swoim zabawkom wygodne posłanie. Zasłużyły!

## gra 🎮
zr: ^gadka:(lubi-gry|op-poziom)$|^karta:(gry|minecraft|roblox)$|^opowiada:gram-w-gre$
sl: minecraf majnkraf roblox robloks fortnit brawl konsol playstation xbox nintendo switch simsy =gre =gry =gra =gram komputer gierk mario kreeper creeper gralem gralam poziom_w level bossa boss diament nowa_postac !planszow !pilk !plansz !karty !gitar !pianin
> O, gierki! W grze pewnie potykałbym się o każdy piksel.
? A co tam robisz najchętniej: budujesz, walczysz czy zwiedzasz? || Co najbardziej lubisz w tej grze? || Co w tej grze podoba ci się najbardziej?
- bud dom zamek wiez klock miast stawia : Budujesz! Super, to zatrudniasz pandę. Umiem nosić belki i gubić gwoździe. @budowa
- walcz walk bij zombi potwor boss wrog strzel miecz : Uwaga, potwory! Ja bym je pokonał pierożkiem. Najpierw częstuję, potem uciekam. @boss
- zwiedz chodz odkryw jaskin swiat szuk skarb diament kop : Odkrywanie! Raz szukałem skarbu na dywanie i znalazłem okruszek. Też dobry! @skarb
- scig auto aut wyscig jezdz : Wyścigi! Brum! Ja bym skręcił w lewo, a ekran w prawo.
- z_kole razem ze_mna graj : Granie z kimś, kogo znasz, jest najweselsze! Od razu jest z kim się śmiać.
- wszystk : Wszystko naraz! To pracowity dzień w tej grze.
- wygr : Wygrywanie! No tak, to smakuje jak pierożek z podwójnym farszem.
?#budowa Z czego jest twoja najlepsza budowla?
- diament zlot szmaragd : O rany, błyszczy z daleka! Ja w takim domu chodziłbym w okularach.
- drew drzew desk : Z drewna! Pachnie lasem i nikt nie ślizga się na podłodze.
- kamien cegl beton skal : Solidna robota! Tego nawet moje kichnięcie nie ruszy.
- szkl szyb : Ze szkła! Ja bym co pięć minut wpadał noskiem w ścianę. Bęc!
- ziemi blot piask sniegu : Hihihi, naturalnie! A kwiatki rosną prosto z dachu.
?#boss A jaki przeciwnik jest najtrudniejszy?
- smok smocz : Smok! Ja z jednym zawarłem umowę: on nie zieje, a ja nie śpiewam.
- zombi szkielet kreeper creeper pajak enderman : Brrr! Ja na taki widok udaję krzaczek. Bardzo puchaty krzaczek.
- boss krol potwor : No to potrzebny jest plan, spokój i dużo cierpliwości. I przerwa na wodę!
- nie zaden zadn : Żaden! No to potwory chowają się przed tobą pod łóżko.
?#skarb A co udało ci się tam znaleźć najlepszego?
- diament zlot szmaragd klejnot : Skarb! Ja bym z radości zgubił go po trzech krokach.
- zwierz kon wilk kot pies psa owc krow swin : Zwierzak zamiast złota! Dobry wybór, złoto się nie przytuli.
- jaskin zamek dom wiosk : Całe takie miejsce! To już trzeba narysować mapę.
- miecz zbroj narzedzi kilof : Sprzęt jak u zawodowca! Moim narzędziem jest łyżka.
- nic nie : Jeszcze nic! Czyli najlepsze znalezisko dopiero czeka.
? A gdyby panda była w tej grze, co by robiła?
- spa lez : Spała! No wiesz, to aż za bardzo prawda. Hihihi!
- jadl jedz zjada bambus pierog : Jadła! Pasek głodu zawsze pełny, a gracze pytają, gdzie zniknął bambus.
- walcz bil pokon : Panda wojownik! Moja tajna broń to brzuszek: boing!
- bud pomag kopa : Pomagała! Zapisuję się od razu, mam własny kask z garnka.
- tancz skak biega : Hihihi, tak właśnie bym robił! Zero punktów, a sto procent zabawy.
? Wolisz grać czy wymyślać własną grę?
- gra : Granie! A jak kiedyś przyjdzie ci do głowy własna gra, poprowadzę w niej sklep z pierożkami.
- wymys wlasn tworz robi : Wymyślanie! To zupełnie inna moc. Możemy kiedyś zrobić razem malutką grę.
+ kon konia swini krow kur owc wilk zwierz : Cała farma! Zapisz mnie, będę liczył kury. Raz, dwa… uciekła!
+ diament zlot : Błyszczy! Schowaj dobrze, bo ja znam jedną srokę.
+ przegr zgina spad umar trudn : Oj, bywa! Ja przegrałem w warcaby nawet z wróblem. Druga próba zwykle idzie lepiej.
+ wygr przesz_ pokona level poziom punkt rekord : Brawo! Robię falę na trybunach. Jestem sam, więc fala jest krótka.
+ z_kole z_brat z_siostr z_tat z_mam : Razem jest weselej! Ktoś gra, ktoś kibicuje, ktoś przynosi kanapki.
+ czas minut godzin : Czas przy grze ucieka jak pierożek po stole! Dobrze czasem wstać i poskakać.
~ Ja kiedyś zgubiłem się w grze już na ekranie startowym!
~ Mój pad ma jeden guzik i jest to guzik od swetra.
. A teraz mały poziom w prawdziwym świecie: wstań, przeciągnij się i zrób trzy podskoki. Hop!

## kolega 🤝
zr: ^gadka:(op-nowy-kolega|lubie-kolege)$|^opowiada:(zaproszenie|jedynak)$
sl: kolega kolege koleg kolezan przyjaci kumpel kumpla !zabra !bije !dokucz !przezyw !nie_chce !nie_lubi !now !poznal !starsz !doros !=gry !=grze !internet !siec !czat !zdjec !pisz !napis !spotk !prezent !tajemn !sekret
> O, fajnie jest mieć z kim się pośmiać!
? W co najlepiej się razem bawicie? || W co lubicie się razem bawić? || Co lubicie razem robić? || Z kim najbardziej lubisz się bawić? || Z kim najlepiej ci się gada?
- pilk noge gol : W piłkę! To ja zostaję chorągiewką w rogu boiska. Umiem stać bardzo prosto. @smiech
- chowan berk gania gonit : Gonitwy! Ja w chowanym zawsze przegrywam, bo brzuszek wystaje. @smiech
- klock lego bud : Budowanie! We dwoje wieża rośnie dwa razy szybciej i dwa razy głośniej spada. @smiech
- gram gry =gre minecraf komputer konsol : Wspólne granie! Najlepsza część to te okrzyki. @smiech
- dom lalk sklep rodzin : W dom i na niby! Mogę być lodówką. Szumię całkiem nieźle: brrrr! @smiech
- ryso malow : Rysowanie we dwoje! Kartka w końcu ma z kim pogadać. @smiech
- wszystk : We wszystko! Czyli po takim dniu buty same zasypiają. @smiech
?#smiech A co was ostatnio najbardziej rozśmieszyło?
- mina miny min : Miny! Uwaga, moja: bleee! O nie, tak mi zostało. A nie, już dobrze.
- prut baka bak pierd bekn : Hihihi! Mój zajączek mówi, że to on. Akurat, pluszaki nie robią takich numerów!
- spad przewr wywrot potkn : Bęc! Ja się przewracam zawodowo, na szczęście mam miękki brzuszek.
- zart kawal dowcip : Dobry żart trzeba zapisać! Ja swoje zapominam w połowie i śmieję się z reszty.
- pani pan nauczyc : Hihihi! Dorośli czasem też rozśmieszają, nawet niechcący.
- nic nie : Czasem człowiek śmieje się z niczego i to jest najlepsze!
? A co twój kolega albo koleżanka umie najlepiej?
- pilk biega gol sport skak plyw : Sportowiec! Ja po jednym okrążeniu dywanu muszę usiąść na pierożku.
- ryso malow spiewa tancz : Artystyczna dusza! Z takim kimś nudy nie ma.
- smiesz smia zart wyglup : Rozśmieszanie! To najbardziej potrzebna umiejętność na świecie.
- pomaga dziel slucha mil : Ooo, to jest ktoś bardzo fajny. Takie rzeczy warto powiedzieć na głos!
- gra : Mistrz gier! Ja bym tylko pytał, który guzik jest od pierożków.
? Jaką macie najlepszą wspólną przygodę?
- las baz szalas domek : Baza! Melduje się panda! Umiem hasło: pierożek! Ojej, miało być tajne.
- rower hulajnog : Na kółkach! Kaski na głowy i wiatr w uszkach.
- urodzin impre : Urodziny! Tam przygoda zaczyna się od tortu.
- nie nic : Jeszcze żadna! Czyli najlepsza dopiero przed wami.
+ smiesz zabawn wyglup : Z kimś takim nawet czekanie w kolejce jest wesołe!
+ pokloc obraz : Kłótnie się zdarzają, nawet pierogom w garnku. Czasem wystarczy podejść i powiedzieć: przepraszam, bawimy się dalej.
+ fajn super najleps : Fajnie słyszeć! Dobry kumpel jest jak ciepły pierożek, od razu robi się milej.
~ Mój zajączek i ja mamy tajny uścisk. Tylko on nie ma palców, a ja zapominam, co po kolei.
. Powiedz temu komuś jutro coś miłego. Ot tak, z niczego!

## przedszkole 🎒
zr: ^gadka:(przedszkole|nudny-dzien|op-pani|op-pierwsza-klasa|op-dyzur)$|^opowiada:(szkola|po-szkole|do-szkoly|klasa|w-klasie)$|^codzienne:lekcja:
sl: przedszkol zerowk szkol =pani wychowaw klasie swietlic wuef lekcj stolowk lezakowa na_przerwie w_grupie rytmik apel !nie_chce !boje !dokucz !bije !krzycz
> O, tam zawsze coś się dzieje! Ja bym pewnie zgubił worek z kapciami już w szatni.
? Co było najfajniejsze? || Co dziś było najfajniejsze? || Co dziś było najlepsze? || Co było najlepsze? || Co lubisz tam robić najbardziej? || A które zajęcia lubisz najbardziej? || Co na tej lekcji lubisz najbardziej?
- baw zabaw klock lalk : Zabawa! Najważniejszy przedmiot. Miałbym z niego same szóstki. @przerwa
- obiad jedz jadl zup deser nalesnik kluski frytk kotlet : Jedzonko! Mój brzuszek podnosi łapkę i prosi o dokładkę. @obiad
- pilk noge wuef wf biega gimnast skak : Ruszanie się! Ja na wuefie jestem świetny w leżeniu na materacu. @przerwa
- ryso malow plastyk wycin klei : Tworzenie! Ja po plastyce mam zawsze klej na uszku i brokat w nosku. @dzielo
- przerw koleg kolezan z_haniaa : Przerwa i towarzystwo! Najlepsze rozmowy są między dzwonkami. @przerwa
- dwor plac piask hustaw zjezdz : Na dworze! Pół piaskownicy w butach, ale warto było. @przerwa
- matem matm licz : Liczenie! Ja liczę pierożki. Zawsze wychodzi mi mniej, bo podjadam w trakcie.
- czyt pisa liter ksiaz : Literki! Moja ulubiona to P, bo od niej zaczyna się pierożek. I panda!
- bajk teatr przedstaw spiew piosen taniec rytmik muzyk : Ale program! Brakowało tylko pandy w tle, która myli kroki.
- wszystk : Wszystko! To dzień na medal z ziemniaka.
- nic nudn : Zdarza się taki dzień jak rozgotowany makaron. Jutro może być chrupiący!
?#przerwa Z czego był dziś największy śmiech?
- koleg kolezan kuba hania olek zosia ania lena leo tymek mia : Hihihi! Każda grupa potrzebuje kogoś takiego.
- mina miny zart wyglup glup : Wygłupy! Aż mi się brzuszek trzęsie, a nawet tam nie siedziałem.
- pani : Pani się śmiała! To już musiało być bardzo śmieszne.
- spad przewr wyla rozla : Oj, bęc i chlup! U mnie to się nazywa zwykły wtorek.
- nic nie z_niczego : Bez śmiechu! To ja nadrabiam: hihihi! Proszę, jeden śmiech na zapas.
?#obiad A jaki obiad to twój numer jeden?
- pizz : Pizza! Ciągnący się serek to najlepsza zabawka, której nie wolno tak nazywać.
- nalesnik placuszk racuch : Naleśniki! Raz podrzuciłem jednego i do dziś go szukam.
- pierog pierozk kopytk kluski : Pierożki i spółka! Podaj łapkę, tu się rozumiemy bez słów.
- zup rosol pomidorow : Zupa! Ja jem ją głośno: siorb! To znaczy cichutko. Siorb.
- frytk kotlet kurczak nugget mielon schabow : Chrupiące! Słyszę to chrupanie aż tutaj.
- spagett makaron : Makaron! Zawsze jedna nitka zostaje mi na nosku.
?#dzielo A co powstało? 
- dom zamek : Domek! Wprowadzam się, tylko wezmę bambus.
- kot pies psa zwierz ptak ryb smok dinoz : Zwierzak prosto z kartki! Mam nadzieję, że nie gryzie kredek.
- laurk serc : Laurka! Ktoś się bardzo ucieszy, już słyszę to „ojej”.
- choink bombk balwan gwiazd : Świątecznie! Ja bym to od razu powiesił na słuchaweczkach.
? Gdyby pandy chodziły do twojej grupy, gdzie bym siedział?
- obok kolo_mnie ze_mna przy_mnie : Obok ciebie! Umowa: ja noszę kredki, a ty mi podpowiadasz, kiedy jest obiad.
- dywan podlog : Na dywanie! Skąd wiesz, że to moje ulubione krzesło.
- kuchn stolowk : W kuchni! Hihihi, chyba za dobrze się znamy.
- krzes law stol tyl koniec przod : Dobre miejsce! Byle krzesełko wytrzymało brzuszek.
+ pani : Pani na pewno ma oczy dookoła głowy! Przy pandzie przydałaby się jeszcze trzecia para.
+ nudn nudno : Nuda się zdarza. Ja wtedy liczę kropki na suficie. Raz doliczyłem do siedmiu i zasnąłem.
+ kapc plecak worek : Kapcie! U mnie zawsze jeden idzie w lewo, a drugi na wagary.
+ wyciecz teatrzyk bal wystep : Ooo, to będzie coś! Szykuję na tę okazję czyste futerko.
~ Moja szkoła to dywan. Z turlania mam same szóstki!
~ Raz uczyłem zajączka alfabetu. Doszliśmy do B i zrobiliśmy przerwę na bambus.
. Opowiedz dziś w domu o tej najśmieszniejszej rzeczy. Ktoś na pewno czeka na taką historię!

## jedzenie 🍽️
zr: ^codzienne:(zjadl|je|zrobil|chce|nielubi):|^gadka:op-(pysznosci|wszystko-zjedzone|pieczenie|lakomczuch)$|^opowiada:(gotuje|ulubione-jedzenie|najedzone|kolacja)$|^karta:(pizza|lody)$
sl: jadl zjadl jedl =jem jemy =obiad obiadu obiadek kolacj sniadan deser pizz nalesnik frytk =lody lodow lodach pierog pierozk zup spagett makaron kanapk ciast ciastk slodycz czekolad jogurt owoc truskaw banan jablk kebab hamburger zelk ziemniak ryz_ gofr klusk placki placuszk ketchup zjadlb galaret budyn popcorn chips jajeczn ogork pomidor arbuz !boli !glodn !nic_do_jedz !nie_chce
> Mniam! Na sam dźwięk brzuszek zrobił mi: burrr!
? Z czym smakuje najlepiej? || Z czym smakuje ci to najbardziej? || Co jeszcze lubisz jeść? || Co dla ciebie jest najpyszniejsze na świecie? || A co to było?
- dzem nutell czekolad cukr miod smietan slodk owoc truskaw lod : Na słodko! Już mam dżem na nosku, a przecież nic nie jadłem.
- ser serk serem : Z serem! Najlepiej takim, co się ciągnie od stołu aż do drzwi.
- ketchup keczup majonez sos : Z sosem! Mój sweterek już się boi, zawsze coś na niego kapnie.
- mies szynk kielbas kurczak salami : Porządnie i do syta! Ja dokładam bambus i mam danie dnia.
- pomidor ogorek salat warzyw marchew : Z warzywami! Chrup, chrup! To najgłośniejsza muzyka w mojej kuchni.
- mlek : Z mlekiem! Potem są białe wąsy. Wyglądałbym jak dziadek panda.
- niczym nic samo sam nie : Samo, bez dodatków! Klasyka dla prawdziwych znawców.
- wszystk : Ze wszystkim! Odważnie! Raz polałem pieroga sokiem. Już tak nie robię.
? A kto robi to najpyszniej na świecie?
- mam mamusi : Mama! Brawa dla szefowej kuchni. Mogę wylizać łyżkę, w wyobraźni!
- tat : Tata! Ciekawe, czy też podrzuca i czasem nie łapie.
- babc : Babcia! Wiadomo, babcine talerze nigdy nie mają dna.
- dziad : Dziadek! Pewnie ma tajny przepis i zdradza go po jednym słowie.
- ja sam : Własna robota! Zatrudniam na szefa kuchni, ja będę próbował. Zawodowo!
- restaur sklep pizzeri przedszk szkol : O, z miasta! Ja znam tylko restaurację „Pod Dywanem”. Podają okruszki.
? A gdyby powstał pierożek marzeń, co byłoby w środku?
- czekolad nutell zelk slodycz cukier lod dzem : Słodki pierożek! Zajączek już stoi w kolejce, a ja przed nim.
- ser pizz szynk mies kielbas kurczak : Konkretny! Taki pierożek wystarczy na cały dzień, czyli do podwieczorka.
- truskaw malin jagod banan jablk owoc : Owocowy! Różowy sok na łapkach gwarantowany.
- kup but blot robak slimak skarpet : Fuuuj! Hihihi! Ten pierożek zjada tylko bardzo odważny odkurzacz.
- nic pust powietrz : Pusty! To będzie pierożek-balonik. Złap go, bo odleci!
- frytk kluski makaron : Kluski w cieście! To jest pomysł godny pandy.
? Wolisz gotować czy próbować?
- gotow robic miesz : Gotowanie! W kuchni z kimś dorosłym można robić prawdziwe czary.
- prob jesc jedz : Próbowanie! Witaj w klubie. Mamy łyżki i bardzo pojemne brzuszki.
+ babcia mama tata : Zanieś do kuchni brawa ode mnie. Klap, klap, klap!
+ jeden dwa dwie trzy cztery piec duzo cale caly : Ooo, porządna porcja! Ja przestaję liczyć po trzecim, bo mam pełną buzię.
+ dobr pyszn smaczn mniam : Pyszności! Aż oblizałem ekran. Od środka.
+ niedobr fuj ohyd nie_smak : Hihihi, nie wszystko musi smakować. Ja na cytrynę robię minę jak skarpetka.
+ goraco gorac zimn : Uff, dmucham! Ja raz tak dmuchałem na zupę, że wylądowała na suficie.
~ Raz zjadłem pierożka przez sen. Rano szukałem go pod poduszką!
~ Mój rekord to trzy pierożki i jedna serwetka. Serwetka przez pomyłkę!
. Aż zgłodniałem! Idę na bambus na niby. Smacznego u ciebie!

## dinozaury 🦖
zr: ^codzienne:(ma|dostal|lubi|bawi|to):dinozaur$
sl: dinoza tyranoza triceratop welocirapt raptor diplodok stegozaur trex =rex pterodak brachioz spinozaur ankyloz pterodakt jurajsk
> Wrrr! Dinozaury! Zajączek schował się już za poduszką.
? A który jest twoim numerem jeden?
- tyranoz trex =rex t_rex tirex : Tyranozaur! Z taką paszczą to ja nawet mówię „dzień dobry” z daleka. @lapki
- tricer rogi : Triceratops! Ma tyle rogów, że miałby gdzie wieszać czapki. @dom
- diplo brachi dlug szyj roslino : Ten z długą szyją! On mógłby zaglądać do okien i mówić: cześć, co na obiad. @dom
- rapt weloci : Raptor! Szybki jak ja, kiedy ktoś otwiera pierożki. @lapki
- ptero lata : Latający! Zapinam pasy i proszę o miejsce przy oknie. @dom
- stego kolc ankylo : Ten z płytami na grzbiecie! Wygodnie to się na nim nie siedzi. Au! @dom
- wszystk : Wszystkie! No to potrzebny jest bardzo duży pokój. @dom
?#lapki Jak myślisz, czy on umiałby zapiąć guziki?
- nie : Hihihi, no właśnie! Musiałby nosić same swetry przez głowę, a głowa taka wielka.
- tak : Tak! Tylko jeden sweter zapinałby do środy.
- krotk lapk mal : Te malutkie łapki! Nawet nosa by nie podrapał. Biedaczek!
? A gdyby taki dinozaur mieszkał u ciebie, gdzie by spał?
- lozk pokoj ze_mna : W łóżku! A ty na samym brzeżku, na jednym palcu. Hihihi!
- dwor ogrod podwor garaz : Na dworze! Sąsiedzi zobaczą ogon i powiedzą: o, nowa zjeżdżalnia.
- dach : Na dachu! Dom od razu miałby dwa piętra więcej.
- wann lazien basen : W wannie! Tylko kto potem wyciera tę kałużę.
?#dom A czym karmić takiego olbrzyma?
- traw lisc siano salat drzew : Zielenina! Trzeba by kosić cały park. Na śniadanie!
- mies kurczak szynk parowk kielbas : Mięsko! To ja stoję daleko i udaję brokuł.
- pizz lod ciast cukier nalesn makaron : Hihihi! Po takim obiedzie dinozaur prosi o serwetkę wielką jak żagiel.
- bambus pierog : O nie, to moje! No dobrze, jednego mu dam.
- wszystk : Wszystko! Lodówka mówi: ratunku.
? Udajemy dinozaury! Jaki dźwięk robi twój?
- wrr rau roar ryk grr aaa ra : WRRRAU! Ojej, aż mi słuchaweczki spadły. Ty masz głos jak prawdziwy!
- pi cich mi kwa : Pi, pi! Malutki dinozaur. Takiego nosiłbym w kieszonce.
- nie : To ja za dwoje: wrrr! Zajączek udaje, że się przestraszył.
+ zeb zebi zebami : Ile zębów! Szczoteczka musiałaby mieć kółka i silnik.
+ duz wielk ogromn najwieksz : Wielki! Ja przy nim byłbym jak okruszek na talerzu.
+ zje zjad : Hihihi, mnie proszę nie jeść, jestem z bajki i smakuję jak papier!
+ szybk biega : Szybki! Biegnę obok… to znaczy stoję i macham.
+ zielon czerwon niebiesk brazow : Piękny kolor! Dinozaury na pewno były bardzo modne.
+ ogon : Ogon! Takim jednym machnięciem można posprzątać pokój. Albo wręcz przeciwnie.
~ Raz udawałem dinozaura i przestraszyłem się własnego cienia. Bardzo dobry był ten cień!
. Możesz dziś narysować swojego dinozaura w śmiesznych kapciach. Ale by było wesoło!

## pilka ⚽
zr: ^gadka:(op-gol|op-druzyna|op-trening|op-nie-tym-razem|za-pilka|pa-kibic)$|^codzienne:(ma|dostal|bawi|lubi):(pilka|pilka-nozna)$|^opowiada:gram-w$
sl: pilk mecz bramk gola =gol =gole =goli noge_gra w_noge bramkarz karnego druzyn trener_ remis strzelil napastnik orlik slalom !wpad !ulic !dach
> Piłka! Ja jestem tak okrągły, że raz ktoś chciał mnie kopnąć. Hihihi!
? Wolisz strzelać gole czy bronić? || Masz swój taniec radości po golu? || Macie swój okrzyk przed meczem? || Wolisz bronić czy strzelać?
- strzel gol atak napast : Strzelanie! Siatka już się boi, a trybuny wstają. @cieszynka
- bron bramk : Na bramce! To trzeba mieć odwagę. Ja bronię głównie brzuszkiem: boing! @obrona
- podaj podan srodk pomoc obron : Środek boiska! Kto dobrze podaje, ten robi połowę gola. @cieszynka
- wszystk oba : I to, i to! Taki gracz to skarb dla drużyny. @cieszynka
- taniec tancz salto slizg samolot robi : Hihihi! Ja po golu robię fikołka i zapominam, gdzie jest boisko.
- tak : No to pełna gotowość! Ja mam okrzyk: pie-ro-żek! Działa na wszystkich.
?#cieszynka Jak się cieszysz po golu?
- skac skok podskok : Podskoki! Hop, hop! Ziemia aż się trzęsie, bo skaczę z tobą.
- biega bieg : Biegasz dookoła! Ja też, ale już po jednym kółku proszę o ławeczkę.
- krzycz jest hura : JEEEST! Ups, zajączek zatkał sobie uszka.
- tancz slizg salto : Taniec radości! Zapisuję ruchy, będą na dywan jak znalazł.
- przytul koleg : Razem z drużyną! Takie uściski są lepsze niż puchar.
- nic nie normalnie : Spokojnie i z klasą! Wielcy mistrzowie tak robią.
?#obrona A jaki strzał najtrudniej złapać?
- karn : Karny! Piłka, bramka i wielka cisza. Ja w takiej chwili zasłaniam oczka.
- mocn szybk : Taki mocny! Rękawiczki aż dymią. Szacun!
- wysok gor okienk rog : W sam róg! Trzeba tam lecieć jak superbohater w rękawicach.
- nisk ziemi dol : Po ziemi! Ja wtedy siadam i liczę na brzuszek.
? Gdybyśmy grali w jednej drużynie, na jakiej pozycji byłaby panda?
- bramk : Na bramce! Zajmuję pół bramki i ani drgnę. Dosłownie.
- law rezerw : Na ławce! Hihihi, idealnie. Będę pilnował picia i kanapek.
- atak napast przod : W ataku! Uwaga, turlam się prosto do bramki. Gol razem z pandą!
- obronie obronca obronc tyl : W obronie! Nikt mnie nie ominie, bo jestem bardzo szeroki.
- pilk : Jako piłka! Wiedziałem, że ktoś w końcu to powie. Hihihi!
? Grałoby się lepiej w błocie, w śniegu czy na plaży?
- blot : W błocie! Plask! Po meczu nie wiadomo, kto jest z jakiej drużyny.
- snieg : W śniegu! Ja, biało-czarny, znikam do połowy. Pół zawodnika gratis.
- plaz piask : Na plaży! Gol, a potem prosto w zamek z piasku. Ojej!
+ wygral wygran : HURRA! Wygrana! Biegnę rundę honorową dookoła dywanu.
+ przegral przegran : Oj, bywa! Nawet mistrzowie przegrywają. Najważniejsze, żeby po meczu dalej się lubić.
+ gol gola strzelil bramke : GOOOL! Zajączek krzyczy, ja krzyczę, nawet bambus się kiwa!
+ obronil zlapal : Obrona meczu! Wielkie brawa dla rękawic.
+ z_koleg z_tat z_brat z_klas szkol podwor boisk : Super ekipa! Bez niej piłka tylko smutno leży na trawie.
+ messi ronaldo lewandow : O, sławna noga! Ciekawe, czy też czasem nie trafia w piłkę, tak jak ja.
+ szybk biega : Szybkie nogi! Moje są krótkie, ale za to bardzo puchate.
~ Kiedyś kopnąłem piłkę tak, że poleciał mi kapeć. Kapeć wpadł do bramki. Uznali!
~ Trenowałem rzuty wolne. Były naprawdę bardzo wolne.
. Po meczu pamiętaj o wodzie! A ja idę potrenować turlanie.

## taniec 💃
zr: ^opowiada:taniec$|^codzienne:(robi|lubi):(taniec|tanczenie)$|^gadka:(op-akrobacje|op-wystep)$
sl: tancz tance taniec balet hip_hop zumb fikolk szpagat gwiazde gimnasty akrobat piruet obrot baletnic kreci_mi
> Uuu, parkiet jest nasz! Ja mam tylko jeden problem: za dużo łapek, a każda tańczy co innego.
? Do jakiej muzyki tańczysz najchętniej?
- szybk glosn rock disco : Szybko! Zaraz będzie wirowanie futerka! @ruch
- woln spokojn balet : Delikatnie, jak piórko! Ja jestem raczej jak poduszka, ale się staram. @ruch
- bajk elsa krain piosenk : Z bajki! Śpiewam razem z tobą, a zajączek udaje, że nie zna słów. @ruch
- kazd wszystk rozn : Do każdej! Nawet do pralki, gdy wiruje. Bum, bum, bum! @ruch
- hip pop : Fajny rytm! Kiwam uszkami na raz i na dwa. @ruch
?#ruch A jaki jest twój popisowy ruch?
- krec obrot piruet wiruj kolk : Kręcenie! Uwaga, kręcę się też… i już nie wiem, gdzie jest ekran. Hihihi!
- skac skok podskok hop : Skoki! Hop! U mnie skacze głównie brzuszek, ja zostaję na miejscu.
- szpagat gwiazd fikol salto mostek : O rany, akrobacje! Trenuj na miękkim i z kimś dorosłym obok, a ja biję brawo.
- rek mach rak : Machanie rękami! Prosta sprawa, a wygląda jak fale na morzu.
- pup bioder trzes trzas : Hihihi! To też moja specjalność. Ogonek robi wtedy szu, szu!
- nie nic : Jeszcze bez nazwy! To dobrze, można go nazwać: tajfun z kapciami.
? Wolisz tańczyć na scenie czy w pokoju, gdy nikt nie patrzy?
- scen wystep : Na scenie! Światła, brawa i ja w pierwszym rzędzie z bambusem.
- pokoj dom nikt : W pokoju! Tam nawet szafa klaszcze drzwiami.
- oba wszystk wszedz : Wszędzie! Najlepsza odpowiedź, jaką może usłyszeć podłoga.
? A gdybyśmy wymyślili taniec pandy, jaki byłby pierwszy krok?
- turla : Turlanie! Skąd wiesz. To jest cały mój taniec, od początku do końca!
- skok skac hop podskok : Podskok! Raz, dwa i… bęc. Taki finał też jest dobry.
- krec obrot : Obrót! Potem drugi, a potem szukamy, gdzie jest przód.
- brzuch : Brzuszkiem! W lewo, w prawo, a widownia już głodna.
- klask tup : Tupnięcie i klaśnięcie! Tup, klap! O, to już brzmi jak przebój.
+ przewrocil upad spad : Oj! Dobrze, że już tańczysz dalej. Gdyby coś bolało, od razu powiedz dorosłemu.
+ kolezan siostr mam grup : Razem! Wtedy nikt nie widzi, kto pomylił krok. Najczęściej ja.
+ sukien stroj spodnicz : Strój też gra! Ja mam zawsze to samo futerko, za to na każdą okazję.
~ Raz tańczyłem z miotłą. Prowadziła dużo lepiej ode mnie!
. Włącz dziś ulubioną piosenkę i porwij kogoś z domu do tańca. Raz, dwa, hop!

## rysunek 🖍️
zr: ^gadka:(op-moj-rysunek|pa-rysunek|op-robotka)$|^opowiada:rysuje$|^codzienne:(robi|lubi):(rysowanie|malowanie|kolorowanie|wycinanie|lepienie)$|^codzienne:(ma|dostal|bawi):(kredki|farby|pisaki)$
sl: rysuj rysow narysow namalow maluj malow komiks kredk farbk plastelin pokolorow koloruj obrazek pawia_z odcisk wycina wyciel wycial ulepilam_z z_plastelin laurk naszyjnik
> O, sztuka! Moje rysunki zawsze wyglądają jak pierożek. Nawet gdy rysuję konia.
? Co na nim jest? || Co rysuje ci się najlepiej? || Jakiego koloru będzie najwięcej?
- kot kotk pies psa piesk kon zwierz krolik ptak ryb zajac : Zwierzak! Mam nadzieję, że ma wielkie oczy i jeszcze większy ogon. @szczegol
- smok dinoz potwor duch rob : Uuu, trochę groźnie! Ja narysowałbym mu kapcie, żeby nie tupał. @szczegol
- ksiezn krolew wrozk syren jednorozec elsa korona : Prosto z bajki! Dodaj trochę brokatu dla mojego zajączka. @szczegol
- superboh bohater ninja rycerz pirat batman spider : Bohater! Od razu czuję się bezpieczniej na tym dywanie. @moc
- auto samoch rakiet statek samolot pociag traktor : Pojazd! Brum albo wziuuu, zależy, co ma pod maską. @szczegol
- dom zamek : Domek! Pamiętaj o kominie, bo gdzieś muszę wrzucać liściki. @szczegol
- mam tat rodzin babc brat siostr ja mnie : Portret! Ktoś się wzruszy, gdy to zobaczy. @komu
- kwiat drzew slonc tecz las laka : Pięknie! Aż pachnie wiosną z tej kartki. @szczegol
- rud czerwon niebiesk zielon zolt rozow fiolet czarn brazow teczow kolorow : Piękny kolor! Moja kredka w tym kolorze jest już taka malutka, bo używam jej do wszystkiego. @komu
- pand ciebie pandzicz : Mnie! O jej, poprawiam futerko do portretu! @szczegol
- wszystk : Wszystko naraz! Kartka pewnie woła: jeszcze, jeszcze! @szczegol
?#szczegol A jaki tam jest najśmieszniejszy szczegół?
- was ogon uch uszy nos zeb : Hihihi! Po takim szczególe poznaje się prawdziwego artystę.
- kapelusz czapk but koron okular : Elegancko! Ja też bym tak wyszedł na spacer po dywanie.
- oczy oko mina usmiech : Ta mina! Już się śmieję, a nawet jej nie widzę.
- nic nie : Poważne dzieło! Ja dorysowałbym jednego pierożka w rogu, tak na szczęście.
?#moc A jaką ma supermoc?
- lata lat : Lata! To niech uważa na mój żyrandol.
- sil : Siła! Otworzy każdy słoik. W moim domu to najważniejszy bohater.
- niewidz znik : Znikanie! To dlatego widzę tylko pustą kartkę. Hihihi!
- ogien ogni lod laser : O rany, efekty specjalne! Zajączek już założył okulary.
- szybk : Szybkość! Skończył walkę, zanim zaczął się komiks.
?#komu A dla kogo będzie ten rysunek?
- mam mamy mamusi : Dla mamy! Lodówka już szykuje najlepsze miejsce.
- tat : Dla taty! Będzie się chwalił każdemu, zobaczysz.
- babc dziad : Dla babci albo dziadka! Taki obrazek wisi potem sto lat.
- mnie siebie : Dla siebie! I bardzo dobrze, artysta też zasługuje na prezent.
- ciebie pandzicz : Dla mnie! Ojej! Wieszam go w wyobraźni, zaraz obok bambusa.
- pani koleg kolezan brat siostr : Miły gest! Ktoś zrobi oczy jak spodki.
? Wolisz kredki czy farby?
- kred olow : Kredki! Moje mają ślady ząbków. To przez nudę w poniedziałek.
- farb : Farby! Potem niebieski nosek przez dwa dni, wiem coś o tym.
- pisak mazak flamast : Pisaki! Szur, szur, i kolor gotowy. Tylko gdzie są zakrętki.
- oba wszystk : I to, i to! Pełna paleta. Biurko pewnie też już kolorowe.
+ was ogon uszy lapk oczy duz mal : Już to widzę! Zamykam oczy i mam cały obrazek w główce.
+ mam tat babc dla_ : Ktoś się bardzo ucieszy! Lodówka już robi miejsce.
+ nie_wysz brzydk krzyw : E tam, krzywe jest ciekawsze! Moje koła są kwadratowe i żyją.
~ Mój autoportret to dwie czarne plamy i uśmiech. Zajączek mówi, że podobny.
~ Raz pomalowałem sobie nosek na zielono i przez cały dzień witały mnie żaby.
. Podpisz swoje dzieło w rogu, jak prawdziwy malarz!

## bajka 📺
zr: ^opowiada:ogladam$|^codzienne:(byl|idzie|jest):(kino|teatr)$|^gadka:lubie-bajke$|^karta:(elsa|psi-patrol)$
sl: ogladam oglada bajke_o film kreskow =bajka =bajki =bajke elsa psi_patrol bluey swinka_pepp spiderm batman kin odcink odcinek w_bajce na_bajce bohaterk minionk kreskowk !opowiedz !wlacz !strasz
> Seans! Ja zawsze zjadam cały popcorn, zanim zacznie się czołówka.
? Kto z tej bajki jest najfajniejszy?
- pies psa psy piesk chase marshall skye rubble bluey bingo : Piesek! Na taką akcję ratunkową zabrałbym się od razu. Umiem trzymać latarkę! @scena
- elsa anna ksiezn krolew syren wrozk : Ooo, czary i korony! Ja też mam koronę, ale z papieru po pierożkach. @scena
- spider batman super hulk bohat : Superbohater! Moja peleryna to koc, a supermoc to drzemka. @scena
- olaf smiesz zabawn : Ten śmieszny! Bez takich bohaterów bajka byłaby jak zupa bez makaronu. @scena
- zly zla potwor smok czarow : Ten zły! Hihihi, źli mają zwykle najlepsze płaszcze. @scena
- kot zwierz lis krol zajac mis swin pepp : Zwierzak! My, futrzaki z ekranu, trzymamy się razem. @scena
- wszystk : Wszyscy! No to jest ekipa na sto odcinków. @scena
?#scena A co było najśmieszniejsze albo najlepsze?
- spad przewr wywal : Bęc! Ja się śmieję z każdego bęc, a potem sam robię bęc.
- lata lec uciek goni scig : Pogoń! Ja na takich scenach gryzę poduszkę z emocji.
- spiew piosen tanc : Piosenka! I potem siedzi w głowie przez trzy dni. La, la, la!
- urat pomog wygr koniec : Dobre zakończenie! Wtedy zajączek klaszcze uszkami.
- wszystk cal : Całość! No to musi być naprawdę dobra bajka.
? Kim fajnie byłoby być w takiej bajce?
- glown bohat super : Głównym bohaterem! Autografy proszę od razu, zanim zrobi się kolejka.
- pies kot zwierz piesk smok : Zwierzakiem! Potwierdzam, to bardzo wygodna rola.
- zly potwor czarow : Tym złym! Hihihi, trzeba wtedy poćwiczyć śmiech: mua-ha-ha!
- ksiezn krol ksiaz wrozk elsa : Kimś z czarami albo z zamku! Wezmę rolę drzwi. Skrzyp!
- nie nikim : Widzem! Najlepsze miejsce: kocyk, popcorn i żadnych smoków na głowie.
? Oglądasz z popcornem czy pod kocykiem?
- popc chrup : Popcorn! Połowa ląduje w buzi, a połowa w kanapie. Jak u wszystkich.
- koc : Kocyk! Tylko nos wystaje. Ja mam kocyk przyrośnięty na stałe.
- oba wszystk : Pełen zestaw! Tak ogląda ktoś, kto się zna.
- nie nic : Bez dodatków, sam film! Szacun, ja bym nie wytrzymał.
+ rat pomag polic straz : Drużyna na ratunek! Uszka stają mi na baczność, gdy słyszę syrenę.
+ strasz balem balam : Oj, czasem coś mignie strasznego. Wtedy oglądam przez łapki i proszę kogoś, żeby usiadł obok.
+ pios spiew : Śpiewam razem z tobą, tylko trochę innymi słowami i trochę inną melodią.
~ Raz tak kibicowałem bohaterowi, że spadłem z kanapy. Jemu się udało, mnie mniej!
. A teraz wymyśl nowy odcinek i opowiedz go komuś w domu. Tytuł: przygoda z pandą!

## urodziny 🎂
zr: ^karta:urodziny$|^gadka:(op-urodziny|op-polowka|cu-zaproszenie)$|^opowiada:czyjes-urodziny$
sl: urodzin roczek na_torcie tort swieczk pinat !nie_zapros
> Sto lat, sto lat! Już mam na głowie czapeczkę i trochę kremu na nosku.
? Jaki tort byłby najlepszy? || Jaki tort jest najlepszy na świecie?
- czekol nutell : Czekoladowy! Mój nosek znika w kremie. O, a tu był talerzyk. @gosc
- truskaw malin owoc : Owocowy, różowy! Pasuje mi do słuchaweczek. @gosc
- lod smietan wanil : Śmietankowy! Biały jak ja, tylko bez łatek. @gosc
- jednorozec dinoz auto minecr pilk elsa psi : Tort z figurką! A kto zje figurkę, ten chodzi i brzęczy. @gosc
- duz wielk pietr : Wielki! Zajączek wskakuje na drabinę, żeby zdmuchnąć świeczki. @gosc
?#gosc A w co się bawić na takich urodzinach?
- tancz disco muzyk : Tańce! Ja prowadzę pociąg: ciuch, ciuch, i wszyscy za mną!
- chowan berk gania gonit : Gonitwy! Z brzuszkiem pełnym tortu biegam jak żółwik.
- balon : Balony! Raz odleciałem na jednym aż na szafę.
- gry gra konkurs krzesel : Konkursy! Jestem mistrzem siadania na krześle, które właśnie zabrali.
- basen trampol kulk sala : O rany, szaleństwo! Skarpetki na łapki i hop!
? A jaki prezent byłby jak marzenie?
- lego klock : Klocki! Uwaga na bose łapki w nocy. Au, au!
- pies psa kot konia zwierz chomik : Zwierzak! Taka decyzja to sprawa całej rodziny, więc pogadajcie o tym w domu.
- rower hulajn rolk : Na kółkach! Dzwonek, kask i w drogę.
- lalk mis pluszak zabawk figurk : Zabawka! Mój zajączek też był kiedyś prezentem. Najlepszym.
- telefon tablet konsol komputer gra : Coś z ekranem! O tym zawsze decyduje ktoś dorosły, ale pomarzyć wolno.
- nic nie_wiem niespodzian : Niespodzianka! Najfajniejsze jest i tak szarpanie papieru: szrrr!
? Wolisz zdmuchiwać świeczki czy rozpakowywać prezenty?
- swiecz dmuch : Świeczki! Fuuu! Ja raz zdmuchnąłem razem z kremem.
- prez rozpak : Prezenty! Papier fruwa, a ja siedzę w pudełku.
- oba wszystk : I to, i to! Solenizant może wszystko.
+ dwa trzy cztery piec szesc siedem osiem dziewiec dziesiec jedenasc dwanasc : Ooo, to już poważna liczba! Trzeba dużo świeczek i jeszcze więcej tortu.
+ balon : Balony! Trzymam jeden mocno, żeby nie odlecieć. Ojej, już odlatuję!
+ przyjd koleg kolezan gosci bedzie_ : Goście! Im więcej osób, tym głośniejsze „sto lat”.
+ tort : Tort! Zajmuję kolejkę z największą łyżką.
~ Moje urodziny świętuję pierożkiem ze świeczką. Potem przez tydzień smakuje woskiem.
. Sto lat i sto pierożków! Pomyśl życzenie, ale nie mów mi go, bo wygadam zajączkowi.

## wycieczka 🚌
zr: ^gadka:(op-wycieczka|op-zoo)$|^opowiada:(jedziemy|droga|dluga-droga)$|^codzienne:(byl|idzie|jest|lubi):(wycieczka|zoo|gory|muzeum|pociag|autobus|samolot|wesole-miasteczko|park|miasto|lotnisko)$
sl: wyciecz jedziem jade_ wakacj zoo gory =gor autokar samolot lecimy pociagiem statkiem latarni namiocie_na ognisku_na pamiatk !wujek
> Plecak na plecy, uszka w górę, ruszamy!
? Co tam zobaczysz albo robisz najchętniej? || Co trzeba koniecznie zabrać w drogę? || Które zwierzę wygrywa? || Co pakujesz jako pierwsze? || Na co cieszysz się najbardziej? || Co tam było najfajniejsze? || Było super! Co najbardziej?
- lew lwy tygrys : Lwy! Ja im macham z bardzo daleka. Powiedzmy, z innego miasta. @glos
- malp : Małpy! One robią takie miny, że mogłyby prowadzić lekcje. @glos
- slon zyraf hipopot : Wielkie! Przy nich nawet mój brzuszek wygląda skromnie. @glos
- pand : Pandy! Pozdrów kuzynów. Powiedz, że oddam im ten bambus. @glos
- zwierz ptak pingwin fok krokod waz : Zwierzaki! Chętnie bym z nimi pogadał, ale mają kolejkę. @glos
- kanap jedz picie wod : Prowiant! Moje kanapki kończą się zawsze jeszcze w windzie. @kto
- gor szczyt wspin schronisk : W górę! Ja wchodzę powoli, za to zjeżdżam na brzuszku błyskawicznie. @kto
- las grzyb ogniskk ognisk kielbask : Las i ognisko! Pachnę dymem na samą myśl. @kto
- zamek muzeum smok : Zamki! Szukam tam zawsze drzwi do kuchni królewskiej. @kto
- karuzel zjezdz kolejk diabel : Karuzele! Uuu! Po trzeciej rundzie mówię do drzewa „przepraszam”. @kto
- ubran  pizam skarpet kurtk : Rozsądnie! Ja pakuję słuchaweczki, a skarpetek nie noszę wcale. @kto
- mis zabawk pluszak ksiaz tablet gre : Coś do towarzystwa! W plecaku zawsze jest miejsce na małego kumpla. @kto
?#glos A umiesz zrobić głos tego zwierzaka?
- nie : To ja spróbuję: hau-miau-kukuryku! Zwierzak nieznany, ale się stara.
- tak : Brawo! Już słyszę to przez ekran.
- * : Hihihi! Obejrzałem się, czy ktoś nie wszedł do pokoju!
?#kto Jedzie się lepiej autobusem, pociągiem czy samochodem?
- autob autokar : Autobus! Tylne siedzenia, czyli najlepsza loża świata.
- pocia : Pociąg! Tu-tuu! Ja mówię „tu-tuu” na każdej stacji. Konduktor już mnie zna.
- samoch auto autem : Samochód! Na każdym zakręcie moje policzki jadą w drugą stronę.
- samolo : Samolot! Chmury z góry wyglądają jak bita śmietana. Tak sobie wyobrażam!
- pieszo nog : Na nóżkach! Najtańszy bilet i najlepsze widoki.
? A co przywiozłaby z takiej wyprawy panda?
- bambus jedz pierog kanapk ciast lod : Jedzenie! Skąd wiesz. Tylko że zjadłbym po drodze.
- kamien patyk szyszk muszl lisc : Skarb natury! Kieszenie wypchane, a spodni przecież nie mam.
- magnes pamiatk zabawk breloc : Pamiątkę! Najlepiej breloczek z pandą, żeby zobaczyć siebie.
- nic : Nic! Bo tak zagapiłbym się na widoki. Bardzo możliwe!
+ autokar autobus : Tylne siedzenie jest moje! Żartuję, oddaję, bo tam mnie turla.
+ klas z_przedszk pani : Cała ekipa! Uważaj tylko, żeby zawsze trzymać się grupy.
+ smiesz : Śmieszne! Takie wspomnienia nie ważą nic, a zostają na zawsze.
+ dalek dlug godzin : Długa droga! Ja po pięciu minutach pytam: daleko jeszcze. Sam siebie pytam.
+ jutro niedlug weekend sobot : Odliczanie czas zacząć! Ja z emocji spakowałbym się już dziś, razem z dywanem.
~ Na każdą wyprawę biorę mapę. Zawsze do góry nogami, więc zwiedzam ciekawsze miejsca.
. Potem opowiedz komuś w domu o najlepszej chwili z tej wyprawy. Od razu przeżyje się ją drugi raz!

## basen 🏊
zr: ^gadka:(op-basen|op-nurkuje|op-morze)$|^codzienne:(byl|idzie|jest|lubi):(basen|morze|plaza|jezioro)$|^opowiada:zajecia$|^codzienne:(robi|lubi):plywanie$
sl: basen plywa zjezdzaln nurkuj nad_morz morz plaz jezior nurkow skacze_do_wody wodzie falach muszelk !uton !topi
> Plusk! Uwaga, robię fikołka do wody. Na niby, bo futerko schnie trzy dni.
? Wolisz pływać czy się pluskać? || Wolisz skakać przez fale czy budować zamki? || Co tam jest najfajniejsze?
- plyw : Pływanie! Ja mam styl pierożkowy: leżę i czekam, aż mnie zniesie. @glebiej
- plusk chlap : Pluskanie! Najgłośniejszy sport świata. Chlap, chlap! @glebiej
- zjezdz slizg : Zjeżdżalnia! Wziuuu i plusk! Ja bym w połowie utknął brzuszkiem. @zjezdz
- nurk pod_wod : Pod wodę! Tam jest tak cichutko, słychać tylko: bul, bul. @glebiej
- fal : Fale! One biegną, ja uciekam. Potem zamiana. @glebiej
- zamk zamek piask bab : Zamki z piasku! Zatrudnij mnie na strażnika fosy. @zamek
- jacuz bombel ciep : Bąbelki! Czuję się w nich jak kluska w rosole. Cudownie! @glebiej
?#zjezdz A jaka zjeżdżalnia jest lepsza: szybka czy kręcona?
- szybk stromm strom : Szybka! Policzki zostają na górze i zjeżdżają osobno.
- krec zakret rur : Kręcona! Wychodzę z niej i idę w bok, prosto w ręcznik.
- oba wszystk kazd : Każda! No to kolejka jeszcze raz i jeszcze raz.
- duz wielk : Taka wielka! Odważnie! Ja u góry nagle przypominam sobie, że muszę do domu.
?#glebiej Co zabrałoby się do wody dla pandy?
- kolk kolo rekaw deska ponton : Kółko! Najlepiej różowe. Wyglądałbym jak bardzo zadowolony donut.
- okular : Okulary! Bez nich witam się pod wodą z nieznajomymi kafelkami.
- czepek : Czepek! Na moje uszka trzeba dwóch. Hihihi!
- recznik : Ręcznik! Dla pandy najlepiej trzy i suszarkę.
- jedz pierog kanapk bambus : Jedzenie! Mokry pierożek to w sumie zupa.
- nic : Nic! To wchodzę tak, jak stoję. Brrr, zimna!
?#zamek Co jest w tym zamku najważniejsze?
- wiez : Wieża! Stoję na czatach i wypatruję mew-złodziejek kanapek.
- fos wod most : Fosa! Bez niej kraby wchodzą bez pukania.
- muszel patyk : Ozdoby! Elegancki zamek z muszelką zamiast dzwonka.
- ja krol ksiezn : Władza! Kłaniam się nisko, aż piasek w nosku.
? A gdyby panda skoczyła na bombę, co by się stało?
- woda wylecial wylala wyla plusk chlap pusto : Basen byłby pusty, a wszyscy mokrzy w szatni! Hihihi!
- fala : Fala aż do domu! Ktoś w kuchni zapyta, czemu zupa pływa.
- uton topi : O nie, ja mam wbudowane kółko w brzuszku. Unoszę się jak korek!
- nic : Nic! Cichutko, plim. Jak liść. No dobrze, jak bardzo duży liść.
+ balem balam strach : Trochę strachu to nic złego. Można próbować powolutku i z kimś dorosłym tuż obok.
+ zjechal skoczyl przeplyn udalo : Brawo! Aż mi brawa chlupią, bo mam mokre łapki.
+ razy : Tyle razy! Woda na pewno zna cię już po imieniu.
+ instrukt pani pan ratownik trener : Dobrze, że ktoś czuwa! W wodzie dorosły zawsze jest obok, takie są zasady.
+ zimn : Brrr! Najpierw duży palec, potem godzina namysłu, i dopiero reszta pandy.
~ Raz pływałem w wannie i zgubiłem mydło. Znalazłem je nogą. Fiuuu!
. Po wodzie najlepszy jest ciepły ręcznik i coś do chrupania. Zasłużone!

## rower 🚲
zr: ^codzienne:(ma|dostal|bawi|idzie|lubi|robi):(rower|hulajnoga|rolki|deskorolka|jazda-na-rowerze)$|^gadka:op-kolka$
sl: rower hulajnog =rolki rolkach deskorol bez_kolek kask rolk wrotk !ulic !jezdni !bez_kask !spadl
> Dzyń, dzyń! Z drogi, jedzie panda w kasku!
? Wolisz jeździć szybko czy spokojnie? || Jaki ma kolor?
- szybk : Szybko! Wiatr w uszkach, a słuchaweczki łopoczą jak flaga. Kask obowiązkowo! @gdzie
- wol spokoj powoli : Spokojnie! Przynajmniej widać wszystkie biedronki po drodze. @gdzie
- czerwon niebiesk zielon zolt rozow czarn bial fiolet pomarancz srebrn : Piękny kolor! Od razu wygląda na szybszy. @gdzie
- gorsk przerzut : Górski sprzęt! Klik, klik, przerzutki i pod górkę. Ja na górkę wciągam go zębami. @gdzie
- bez_kol dwoch : Bez kółek! Brawo! Ja jeżdżę na czterech i jeszcze się podpieram. @gdzie
?#gdzie A dokąd najlepiej się jeździ?
- park : Do parku! Tam nawet kaczki ustępują drogi. No, czasem.
- las : Po lesie! Korzenie robią: hop, hop, a brzuszek razem z nimi.
- sklep lod : Po coś dobrego! Taka trasa zawsze ma piękną metę.
- podwor dwor osiedl blok kolo_dom : Blisko domu! Znajome krzaczki pozdrawiają dzwonkiem.
- daleko wsze : Hen, daleko! Najlepiej z kimś dorosłym i z kanapką w kieszeni.
- babc dziad : Do babci albo dziadka! Czuję, że na mecie czeka ciasto.
? Gdyby twój pojazd miał jeden magiczny guzik, co by robił?
- lata lec skrzyd : Latał! Ptaki z wrażenia mylą kierunki.
- szybk turbo rakiet : Turbo! Wziuuu! Czekaj, bo zgubiłem kapcie na starcie!
- lod jedz pierog cukier : Podawał przekąski! Nareszcie rower dla pandy.
- muzyk gra spiew : Grał muzykę! Cały park tańczy, a my jedziemy.
- niewidz znik : Znikał! Wyglądałoby, jakby ktoś jechał na niczym. Hihihi!
- nic : Nic! Najlepszy żart świata. Ktoś naciska i naciska.
? A kto jedzie z tobą najchętniej?
- tat : Z tatą! Ciekawe, kto pierwszy zawoła: przerwa.
- mam : Z mamą! Dwa dzwonki brzmią jak mały koncert.
- brat siostr : Z rodzeństwem! Czyli będą wyścigi, ja to wiem.
- koleg kolezan : Z kumplami! Cały peleton. Ja podaję wodę.
- dziad babc : O, z dziadkami! Najlepsze tempo i najlepsze opowieści.
- sam nikt : Własnym rytmem! Tylko niech ktoś dorosły zawsze wie, którędy jedziesz.
+ kask : Kask! Bardzo dobrze. Mój ma dwie dziurki na uszka.
+ przewroc wywroc upad : Oj! Mistrzom też się zdarza. Gdyby coś bolało, pokaż to od razu komuś dorosłemu.
+ bez_kol umiem naucz : Wielkie brawa! To trzeba było mieć dużo odwagi i trochę plasterków.
+ dzwon : Dzyń, dzyń! Najpiękniejsza muzyka na dwóch kółkach.
+ przerzut dwadz : Ile przerzutek! Ja mam dwie: jadę i śpię.
~ Mój rower ma trzy kółka, koszyk na bambus i bardzo zmęczonego silniczka, czyli mnie.
. Kask na głowę i szerokiej drogi! Ja popilnuję dzwonka.

## snieg ⛄
zr: ^opowiada:snieg-pada$|^gadka:(op-balwan|op-snieg|op-narty|op-balwan-stopnial|cu-pierwszy-raz)$|^codzienne:(ma|dostal|bawi|idzie|lubi|robi|swiat):(sanki|narty|lyzwy|snieg|lodowisko)$
sl: snieg sniez balwan sanki sankach nart lyzw sniezk ulepi zjezdza zaspie zaspa zaspy jabluszk igloo snowboard lodowisk !lod_pek !jezior !stawie
> Śnieżek! Ja jestem biało-czarny, więc w śniegu widać tylko moje łatki.
? Co z tego śniegu ulepimy? || Jakie imię do niego pasuje? || Wolisz narty czy łyżwy? 
- balwan : Bałwana! Prawie mój kuzyn, też okrągły i też nie lubi się spieszyć. @nos
- kul sniezk bitw : Kulki! Ja się chowam za zajączkiem. Uwaga, raz, dwa, pac! @bitwa
- zamek igloo iglo dom baz tunel : Śnieżną bazę! Hasło: pierożek. Tylko cicho, to tajne. @bitwa
- pand misia zwierz kot psa krolik : Zwierzaka! Pandę ze śniegu wystarczy trochę przybrudzić i gotowe. Hihihi! @nos
- nart : Narty! Ja mam swoją technikę: siadam i jadę. @zjazd
- lyzw : Łyżwy! Piruet, ukłon, bęc. To mój stały program. @zjazd
- sank : Sanki! Wziuuu! Najgorsze jest to, że potem trzeba pod górkę. @zjazd
- aniol orzel orla : Orła na śniegu! Mój wygląda jak odcisk wielkiego naleśnika.
?#nos A co dostanie zamiast nosa?
- marchew : Marchewkę! Klasyka. Tylko pilnuj, bo zajączek jest głodny.
- kamien wegiel guzik patyk szysz : O, oryginalnie! Będzie wąchał na wszystkie strony.
- banan ogorek pierog jablk : Hihihi! Taki nosek zjadłbym jeszcze przed obiadem.
- nic : Bez nosa! To przynajmniej katar mu nie grozi.
?#bitwa Jaka jest twoja taktyka w bitwie na śnieżki?
- chow ukry drzew : Z ukrycia! Sprytnie. Mnie zdradza brzuszek, bo wystaje.
- duzo szybk mnostwo : Dużo i szybko! Ja lepię jedną, ale za to wielką jak ja.
- uciek : Uciekanie! Też moja ulubiona. Najlepsza, gdy się przy tym śmieje.
- tat mam brat siostr koleg : Już wiem, kto będzie cały biały! Byle nie w buzię i będzie wesoło.
?#zjazd A co jest najlepsze: start, jazda czy meta?
- start gor : Start! Ten moment, gdy brzuszek mówi: ojej, wysoko.
- jazd szybk jech wiatr : Jazda! Wiatr we włosach, a u mnie w całej pandzie.
- met koniec dol zatrzym : Meta! Uff, udało się, a potem: jeszcze raz!
- wszystk : Wszystko po kolei! To jest zjazd kompletny.
? A co po śniegu rozgrzewa najlepiej?
- kakao czekolad : Kakao! Z pianką. Mam wtedy białe wąsy i minę szczęśliwego morsa.
- herbat malin : Herbatka! Trzymam kubek dwiema łapkami, a para łaskocze w nosek.
- koc przytul lozk kominek : Kocyk! Zwijam się w rulonik i jestem pandą w naleśniku.
- zup rosol : Zupa! Dymi jak mały smok. Uwielbiam!
+ garnek garnk czapk szalik kapelusz : Elegant! Zaraz będzie wyglądał lepiej niż ja w niedzielę.
+ duz wielk ogromn : Olbrzym! Trzeba będzie drabiny, żeby mu powiedzieć „dzień dobry”.
+ mal malutk : Maluszek! Zmieści się na parapecie i będzie machał do przechodniów.
+ topi stop roztop : Ojej, chlup! Zostawił marchewkę na pamiątkę. Kiedyś ulepi się następnego.
+ zimn mroz zmarz : Brrr! Czapka, rękawiczki i chwila przerwy w cieple, dobrze. Nosek też trzeba czasem odmrozić!
+ zjezdza umiem naucz : Szacun! Ja na stoku robię za muldę.
+ tat mam brat siostr koleg : Razem lepi się najlepiej! Ktoś toczy, ktoś sapie, ktoś je śnieg. To ja!
~ Raz położyłem się w śniegu, żeby odpocząć. Ktoś wbił mi w brzuszek marchewkę!
. Wytrzep śnieg z butów, a mokre rękawiczki na kaloryfer. I już można planować następną bitwę!

## rodzenstwo 👧👦
zr: ^opowiada:(rodzenstwo|wiek-dziecka|maluszek|wzrost|rodzenstwo-szkola|najmlodsze|wspolna-zabawa|kuzyni|ktos-lubi)$|^gadka:(op-maluch|op-pilnuje|cu-maluch|cu-chce-rodzenstwo|cu-okropny-brat)$|^opowiada:denerwuje$
sl: brata =brat bratem braci siostr kuzyn blizniak !bije !uderz !szpital !chor
> O, własna drużyna w domu! U mnie jest tylko zajączek i nigdy nie sprząta po sobie.
? W co lubicie się razem bawić? || Co najbardziej lubicie robić razem? || Co robi najśmieszniejszego?
- chowan berk gania gonit : Gonitwy po domu! Podłoga robi tup, tup, a sąsiedzi pytają, czy to stado słoni. @zloty
- klock lego bud : Budowanie! Jedno buduje, drugie burzy. Ktoś musi mieć tę ważną pracę. @zloty
- pilk : W piłkę! Tylko lampa patrzy trochę nerwowo. @zloty
- gram gry =gre komputer konsol minecraf : W gry! I kto pierwszy bierze pada, ten ma szczęście. @zloty
- lalk dom szkol sklep na_niby : Na niby! Mogę być klientem, który zawsze gubi pieniądze. @zloty
- walcz bitw poduszk sila : Bitwa na poduszki! Ja walczę po stronie poduszek. @zloty
- w_nic nie_baw nic : Czasem każdy woli swoje zajęcia i to też jest w porządku. @zloty
- wszystk : We wszystko! Dom pewnie wygląda jak po wizycie tornada. Wesołego! @zloty
?#zloty A w czym twoje rodzeństwo jest najlepsze?
- wkurz denerw przeszk zabier niszcz : Hihihi! Mistrz świata w przeszkadzaniu. Znam to, zajączek siada mi na książce.
- smiesz rozsmiesz min wyglup : W rozśmieszaniu! Takie rodzeństwo to darmowy kabaret.
- spa plak je : Hihihi, talent od urodzenia! Pandy to szanują.
- pilk gra biega ryso tancz spiew : Zdolna osoba! Możecie razem zrobić pokaz dla całego domu.
- pomaga : W pomaganiu! O, to skarb. Pilnuj go jak pierożka.
- nic niczym : Oj, na pewno coś się znajdzie! Może w chowaniu pilota.
? Komu w rodzeństwie jest lepiej: starszym czy młodszym?
- starsz : Starszym! Można naciskać guzik w windzie i mieć ważną minę. Zajączek ćwiczy ją od rana.
- mlodsz : Młodszym! Zawsze można zrobić wielkie oczy i dostać dokładkę. Też tak robię!
- bliz : Bliźniaki! Dwa razy więcej śmiechu i dwa razy więcej skarpetek.
? A jaki numer moglibyście zrobić razem dorosłym? Taki śmieszny i bezpieczny!
- schow chow : Schować się! I chichotać tak głośno, że od razu was znajdą.
- przebr stroj : Przebieranki! Mama otwiera drzwi, a tam dwa kotlety w kapeluszach.
- sniadan kanapk ugot tort : Śniadanie niespodzianka! To najlepszy numer świata. Bałagan gratis.
- nie_wiem nic : To podrzucam: wszyscy przy kolacji mówią szeptem i nikt nie zdradza dlaczego. Hihihi!
+ mal malutk dzidz : Maluszek! Mały wzrostem, ale słychać go w całym domu.
+ zabier niszcz psuj rozwal denerw : Oj, to potrafi zezłościć! Powiedz spokojnie, że tego nie chcesz, i poproś dorosłego, żeby pomógł się dogadać.
+ starsz : Starszy ktoś zna już wszystkie sztuczki! Podglądaj i ucz się.
+ czasem fajn lubi koch : I o to chodzi! Raz się kłócicie, raz śmiejecie, tak działa rodzeństwo.
+ rok lat miesiac : Ooo, fajny wiek! W każdym wieku można robić śmieszne miny.
~ Z zajączkiem dzielę się wszystkim po równo. Ja jem pierożek, a on patrzy.
. Zaproś dziś kogoś z tej drużyny na wspólne wygłupy. Zaczyna ten, kto ma śmieszniejsze skarpetki!

## dziadkowie 👵👴
zr: ^opowiada:(dziadkowie|u-bliskich|bylo-w-gosciach|babcia-na-wsi|wiek-dziadkow|razem|chrapie)$
sl: babci babcia dziad dzialk ogrod !choruj !chora !chory !szpital !umar !zmar
> Dziadkowie! To tam mieszkają najlepsze historie i niekończące się dokładki.
? Co u babci albo dziadka jest najlepsze? || Kto u was najgłośniej się śmieje?
- jedz obiad ciast pierog nalesn zup rosol slodycz cukier : Jedzenie! Wiadomo. Babciny talerz sam się napełnia, to są czary. @robicie
- zwierz pies psa kot kur krow kon krolik : Zwierzaki! Kury zawsze patrzą na mnie, jakbym był im winien ziarenka. @robicie
- ogrod dzialk truskaw drzew malin pomidor ogork : Ogród! Truskawka prosto z krzaczka, chrup, i już mam czerwony nosek. @ogrod
- baw gra kart warcab szach : Granie! Dziadkowie znają gry, w które grało się jeszcze bez prądu. @robicie
- babc : Babcia! Brawa dla niej. Klap, klap, i jeszcze jeden pierożek.
- dziad : Dziadek! Taki śmiech to się czuje w podłodze. Ho, ho, ho!
- wszystk : Wszystko! Nawet ten zegar, co tyka na cały dom.
- opow histor bajk : Historie! Każda zaczyna się od: gdy ja chodziłem do szkoły. Tak mówi mój dziadek z bajki.
?#ogrod A co tam rośnie najlepszego?
- truskaw malin jagod porzecz : Owoce! Dwa do miseczki, trzy do buzi. Uczciwy podział.
- ogork pomidor marchew kapust dyni : Warzywa! Chrup! Podlewam, pilnuję i podjadam. Pełna obsługa ogrodu.
- kwiat roz tulip : Kwiaty! Wącham… a psik! Ojej, płatek w nosku.
- jablk grusz sliw wisni czeres : Z drzewa! Ja czekam na dole z otwartą buzią.
?#robicie A co robicie tam razem?
- gotuj piecz lepi : W kuchni! Mąka na nosie, mąka na suficie. Udany dzień!
- spacer las ryby grzyb : Wyprawy! Z dziadkami idzie się wolniej, więc widać więcej.
- gra kart planszow : Gramy! I podejrzanie często ktoś daje komuś wygrać.
- ogladam telewiz bajk : Kanapa i seans! Tylko kto pierwszy zaśnie, dziadek czy panda.
- nic : Nic! Słodkie nic u dziadków to najlepsze zajęcie na świecie.
- baw : Zabawa! Dziadkowie mają wprawę, bawią się już tyle lat.
? O co warto zapytać dziadków, żeby opowiedzieli coś śmiesznego?
- mal dzieck mlod szkol : O dzieciństwo! Oj, tam to się działo. Poproś o najgorszy psikus.
- nie_wiem nic : Podpowiem: zapytaj, w co się bawili, gdy zgasło światło. Historia murowana!
- * : Dobre pytanie! Zadaj je i nastaw uszka, bo to może potrwać.
+ podlew waz wezem : Podlewanie! Uwaga na stopy. Chlup! No i rosnę.
+ oblal ochlap : Hihihi, prysznic gratis! Mam nadzieję, że wszyscy się śmiali.
+ traktor : Traktor! Brum, brum! Proszę o miejsce przy oknie.
+ wies wsi : Na wsi! Kogut robi za budzik i nie ma drzemki.
~ Mój dziadek z bajki szukał okularów cały dzień. Miał je na nosku. A ja na jego kolanach pierożka!
. Zadzwoń do dziadków albo narysuj im coś. Taka niespodzianka działa lepiej niż ciasto!

## klocki 🧱
zr: ^codzienne:(ma|dostal|bawi|lubi|robi):(klocki|puzzle|gra-planszowa|budowanie)$|^gadka:(op-budowla|op-tworca|cu-zepsul-budowle)$|^opowiada:(buduje|ukladam)$
sl: klock lego buduj budow zbudow puzzl wieze duplo magformers ludzik technika wieza instrukcj !stresz
> Klocki! Ja buduję głównie wieże, które od razu są ruiną. Taki styl.
? Co powstało? || Co zbudujesz następnym razem? || Kto będzie tam mieszkał albo jeździł? || Skąd wziął się ten pomysł?
- zamek wiez : Zamek! Melduję się jako strażnik. Straszę smoki, a smoki udają, że się boją. @kto
- dom blok miast : Dom! Czy jest pokój z widokiem na lodówkę. Pytam dla pandy. @kto
- auto samoch wyscig ciezar koparka : Pojazd! Brum! Ja siadam z tyłu i mylę lewo z prawem. @kto
- rakiet statek samolot kosmo : Coś latającego! Pasy zapięte, uszka schowane, wziuuu! @kto
- robot : Robot! Bip, bip! Oby umiał lepić pierożki. @kto
- zoo zwierz dinoz smok : Stworzenie z klocków! Łatwe w karmieniu, zjada tylko małe klocki. @kto
- most droga tor kolej pocia : Budowla dla podróżników! Jadę jako pierwszy, ale powolutku. @kto
- wszystk duz : Coś wielkiego! Dywan pewnie zniknął, zostały same klocki. @kto
?#kto A kto tam rządzi?
- ja mnie mama : No i wszystko jasne! Kłaniam się nisko, aż do podłogi.
- krol krolow ksiezn rycerz : Rycerze i korony! Proszę o jeden bal i dwa pierożki dla straży.
- smok dinoz potwor : Smok! To lepiej nie zalegać z czynszem.
- ludz ludzik minifig pan policj strazak : Ludziki! Uwaga, im zawsze gubią się włosy i kapelusze.
- pies kot zwierz pand : Zwierzaki przy władzy! Od razu więcej drzemek w kalendarzu.
- nikt : Nikt! To wolny kraj klocków. Wprowadzam się z dywanem.
? Co się stanie, gdy to się przewróci?
- zbud odbud jeszcze_raz nowe : I to jest duch! Runęło, więc teraz będzie jeszcze lepsze.
- plak zlosc zl smut : Rozumiem, to potrafi zezłościć. Ja wtedy robię trzy głębokie wdechy i jeden pierożek.
- nic bum bec rozwal smia : BUM! Najgłośniejsza część budowania. Hihihi!
- nie : Nie przewróci się! Tak mówi prawdziwy inżynier.
? Układasz z instrukcji czy z głowy?
- instruk : Z instrukcji! Krok po kroku. Ja zawsze gubię stronę trzecią.
- glow sam wymysl : Z głowy! Najlepsza instrukcja, bo nikt jej nie zgubi.
- oba roznie : Raz tak, raz tak! Tak robią zawodowcy.
+ duz wielk wysok : Aż pod sufit! Trzeba uważać na chmury i na żyrandol.
+ czerwon niebiesk zielon zolt kolorow : Kolorowo! Z daleka wygląda jak sałatka owocowa.
+ smok wiez rycerz ksiezn : Jak w bajce! Zajączek zgłasza się na giermka.
+ godzin dlugo caly : Ile pracy! Ręce artysty zasłużyły na przerwę i kanapkę.
+ zgub brak : Zawsze brakuje jednego klocka! Mój znalazł się w kapciu. Au!
~ Mój rekord to wieża z trzech klocków. Czwarty miał lęk wysokości.
. Pokaż tę budowlę komuś w domu, zanim odkurzacz ją odkryje!

## kosmos 🚀
zr: ^gadka:za-kosmos$|^karta:(kosmos|rakieta|astronauci)$|^codzienne:(lubi):kosmos$
sl: kosmos kosmon astronau rakiet planet mars ksiezyc ufo kosmit neptun jowisz saturn pluton uran_ wenus gwiazdozb gwiazdy_na
> Trzy, dwa, jeden, start! Wziuuu! Zapomniałem tylko kapci.
? Dokąd lecimy najpierw? || Co widać za okienkiem? || Co widać za oknem rakiety? || Dokąd chcesz polecieć rakietą?
- mars : Na Marsa! Biorę łopatkę i wiaderko, bo podobno dużo tam piasku. @plecak
- ksiezyc : Na Księżyc! Będę tam skakał i wołał: patrzcie, jaki jestem lekki! @plecak
- slonc : Na Słońce! Oj, to potrzebna będzie bardzo, bardzo długa parasolka. Hihihi! @plecak
- saturn jowisz wenus : Daleko! Zajączek pakuje trzydzieści kanapek i jednego ogórka. @plecak
- gwiazd galakt : Do gwiazd! Tylko powoli, bo łaskoczą w brzuszek. Tak je sobie wyobrażam! @plecak
- ziemi dom : Widać Ziemię! Machamy! Może ktoś akurat patrzy w górę. @plecak
- kosmit ufo potwor : Kosmici! Dzień dobry, my tylko na chwilkę i z pierożkami. @kosmita
- wszedz : Wszędzie! No to potrzebny jest większy bak i więcej kanapek. @plecak
?#plecak A co pakujemy do rakiety?
- jedz kanap pierog slodycz wod : Prowiant! W kosmosie pierożek lata sam, trzeba go łapać buzią. Tak to widzę! @kosmita
- pies psa kot mis zabawk zajac : Zwierzaka albo pluszaka! Kapitan z futerkiem na pokładzie. @kosmita
- koleg kolezan mam tat brat siostr : Kogoś do towarzystwa! Ktoś musi trzymać mapę, bo ja ją zjem. @kosmita
- telesk lornet skafand kombinez helm : Sprzęt! Mój skafander ma miejsce na uszka i kieszeń na bambus. @kosmita
- nic : Nic! Lekka rakieta, szybki lot. Zgłodniejemy po trzech minutach. @kosmita
?#kosmita A gdyby zapukał tam kosmita, co byśmy mu powiedzieli?
- czesc hej dzien_dobry witaj : Cześć! Najlepsze słowo na całą galaktykę.
- baw : Pobawmy się! Chowany w kraterach, ja liczę do trzech.
- jedz pierog poczest : Częstujemy! Po pierożku każdy kosmita robi się miły.
- uciek idz : Hihihi, w nogi! A on tylko chciał pożyczyć cukier.
- nic : Nic! To stoimy i machamy. Długo. Bardzo długo.
? Jak nazwiemy naszą planetę?
- pand pierog pandzic : Oczywiście! Wzruszyłem się aż po słuchaweczki.
- nie_wiem nie : To ja proponuję: planeta Kapeć. Wszyscy chodzą tam wygodnie.
- * : Zapisuję w dzienniku pokładowym! Wbijamy flagę i robimy piknik.
+ rakiet : Rakieta! Ja siedzę przy guziku, którego nie wolno naciskać. Ups!
+ kanapk jedz : Kosmiczna kanapka! Musi mieć pasy bezpieczeństwa.
+ pies psa kot : Futrzak w kosmosie! Przydałby mu się mały hełm z dziurkami na uszka.
+ czarna_dziur : Brrr! Tamtędy nie idziemy, bo zniknie mi pierożek.
~ Raz zbudowałem rakietę z kartonu. Doleciała aż do kuchni!
. Lądujemy mięciutko na dywanie. Pac! A wieczorem spójrz przez okno i pomachaj gwiazdom.

## auta 🏎️
zr: ^gadka:(lubie-auta|za-brum|za-koparka|op-wielkie-auto|za-ciuchcia)$|^codzienne:(ma|dostal|bawi|lubi|to):(autko|ciezarowka|koparka|traktor|kolejka|zdalnie-sterowane-auto)$|^opowiada:(nowe-auto|ma-cos)$
sl: =auta =auto autk aut_ samoch wyscigow ferrar lamborgin bmw mercedes porsch traktor koparka koparki ciezarow resorak formul motor straz_pozar bugatti spychacz dzwig smieciark betoniar mustang tesl !wypad !przejech !potrac !wsiad
> Brum, brum! Silnik mruczy, a zajączek już zapina pasy.
? Jakie auto podoba ci się najbardziej? || Jakiego koloru byłoby twoje? || Jaki ma kolor? || Co wieziemy? || Co dziś kopiemy? || Dokąd jedziemy?
- wyscig ferrar lambor porsch bugat bmw audi mercedes tesl szybk formul : Szybki sprzęt! Policzki mi się rozwiewają od samego słuchania. @gdzie
- traktor koparka ciezar wywrot dzwig spych smieciar betoniar : Wielka maszyna! Ja bym nią kopał rowek na bambus. @gdzie
- straz polic karetk : Auto na ratunek! Iiii-o, iiii-o! Wszyscy zjeżdżają na bok, ja razem z kanapą. @gdzie
- terenow jeep monster : Wielkie koła! Dla takiego kałuża to tylko drobny żart. @gdzie
- czerwon niebiesk zolt zielon czarn bial rozow srebrn zlot pomarancz fiolet : O, w tym kolorze to od razu szybciej jedzie! Tak mi mówił zajączek. @gdzie
- wszystk : Wszystkie! No to potrzebny jest garaż wielki jak boisko. @gdzie
- piasek ziemi kamien : Sypiemy! Brrrum, szuuu! Dywan przyjął dostawę.
- morz gor zoo babc : Obieram kurs! Za trzysta metrów skręć w stronę pierożków.
?#gdzie A dokąd byśmy nim pojechali?
- morz plaz : Nad morze! Piasek w kapciach, okulary na nosku, dawaj!
- gor : W góry! Pod górę będę pchał, z górki będę krzyczał.
- lod sklep pizz jedz : Po coś pysznego! Najlepszy kierowca to głodny kierowca. Prawie.
- tor wyscig : Na tor! Zielone światło, a ja jeszcze szukam pedałów.
- kosmos ksiezyc : W kosmos! Trzeba dopompować koła i wziąć kanapki.
- babc dziad : Do babci albo dziadka! Parkujemy pod samym ciastem.
- daleko swiat wsze : Dookoła świata! Tylko siku przed drogą. Zasada numer jeden!
? A jaki klakson miałoby twoje auto?
- pip bip tit tru biip trab : Hihihi! Aż gołębie poprawiły fryzury.
- hau miau mu kwa : Zwierzęcy! Wszyscy szukają krowy, a to my na światłach.
- muzyk piosen melod : Z melodyjką! Korek uliczny zamienia się w dyskotekę.
- glosn : Głośny! Zajączek zatyka uszka. Ma co zatykać.
- nic cich : Cichy! Takie auto mówi tylko: przepraszam.
? Wolisz prowadzić, naprawiać czy budować auta?
- prowad jezdz kierow : Za kierownicę! Ja będę pilotem i będę czytał mapę do góry nogami.
- napraw mechan : Naprawianie! Łapki w smarze i minutę później wszystko działa. Podziwiam!
- budow robic lego projekt : Budowanie! Poproszę o jeden model z leżanką dla pandy.
+ szybk trzysta dwiescie sto godzin : O rany, uszy zostały na zakręcie! Wracam po nie.
+ czerwon niebiesk czarn zolt : Piękny lakier! Widać z daleka, nawet bez okularów.
+ drzwi kola kolo silnik turbo spoiler : Znasz się na rzeczy! Ja wiem tylko, gdzie jest schowek na przekąski.
+ tat mam : Rodzinna przejażdżka! Ja rezerwuję miejsce przy oknie.
+ kolekcj mam_duzo resorak : Cały parking na dywanie! Uwaga, bo wdepnę i pojadę.
~ Moje auto ma jeden bieg: pandzi. Jedzie tak wolno, że wyprzedzają nas kwiatki.
. Parkujemy, silnik stop! A teraz sprawdź, czy ktoś w domu zrobi z tobą tor z poduszek.

## ksiazka 📚
zr: ^opowiada:czytam$|^gadka:(op-czytam|pr-lektura)$|^codzienne:(ma|dostal|bawi|lubi|robi):(ksiazka|czytanie|komiks)$
sl: ksiazk ksiazec komiks_cz czytam czytal czyta_mi lektur harry rozdzial tomy tomow wypozycz
> Książka! Najlepsze jest to, że bohaterowie czekają, aż przewróci się kartkę.
? O czym jest? || O czym najbardziej lubisz czytać?
- czarodz magi czar rozdzk harry : Czary! Machnąłem kiedyś patyczkiem i zniknął pierożek. No dobrze, zjadłem go. @bohater
- smok rycerz ksiezn krol zamek : Smoki i zamki! Czytam takie pod kocem, na wszelki wypadek. @bohater
- detekt zagad tajemn przygod skarb pirat : Zagadki! Zakładam lupę i podejrzewam zajączka. Zawsze zajączka! @bohater
- zwierz kot pies psa kon wilk dinoz : Zwierzaki! Jeśli jest tam panda, proszę o autograf. @bohater
- kosmos robot przyszl : Przyszłość i kosmos! Czytam i słyszę: bip, bip. @bohater
- smiesz zart : Śmieszna! Ja przy takich parskam herbatką na kartki. @bohater
- strasz duch potwor : Strasznawa! Ja czytam takie tylko w dzień i jednym oczkiem. @bohater
- pilk sport : O sporcie! Czytam, a nogi same kopią. @bohater
- wszystk : O wszystkim! Taka głowa to cała biblioteka. @bohater
?#bohater A kto w niej jest najfajniejszy?
- * : O, to ktoś taki chętnie wpadłby na herbatkę do mojego pokoiku!
- nie nikt : Jeszcze nikt! Może najlepszy wyskoczy w następnym rozdziale.
? Jaką moc z tej książki najbardziej by się przydało mieć?
- lata lec : Latanie! Koniec z szukaniem schodów. Uwaga na gołębie!
- niewidz peleryn znik : Niewidzialność! Pierożki znikałyby same, bardzo tajemniczo.
- czar magi zaklec : Zaklęcia! Hokus-pokus, lekcje odrobione. Szkoda, że tak nie działa. Hihihi!
- sil odwag : Siła i odwaga! Mam ich tyle, co kot napłakał, ale trenuję.
- czas : Podróże w czasie! Wracam do wczorajszego obiadu.
- nic zadn : Żadnej! Zwykłe moce też są super, na przykład śmiech.
? Wolisz czytać w dzień czy wieczorem pod kocem?
- wiecz koc noc lozk : Pod kocem! Kocyk, poduszka i jeszcze jeden rozdział. Tylko jeden. No, dwa.
- dzien rano : W dzień! Światło za darmo i kakao pod łapką.
- nie : Bez czytania też można! Słuchanie książek liczy się tak samo.
+ rozdzk zaklec : Różdżka! Dotknij nią mojego noska. Puf! O, dalej panda.
+ lata miotl : Latanie! Ja na miotle zamiatałbym chmury.
+ mam tat babc dziad : Czytanie razem! Najlepsze są te różne głosy.
+ stron rozdzial grub : Ile kartek! Ja używam grubych książek też jako poduszki. Ciii!
+ nudn trudn : Nie każda książka musi się spodobać. Można poszukać takiej z lepszymi żartami.
~ Raz czytałem książkę kucharską i zgłodniałem na drugiej stronie.
. Opowiedz komuś w domu, co było w tym rozdziale. Tylko nie zdradzaj zakończenia!

## muzyka 🎵
zr: ^opowiada:muzyka$|^codzienne:(ma|dostal|bawi|lubi|robi):(pianino|gitara|perkusja|bebenek|flet|skrzypce|spiewanie|muzyka|sluchanie-muzyki)$
sl: piosenk spiewa muzyk gitar pianin perkusj skrzyp keyboard flet_ refren melodi na_apelu_spiew ukulel w_chorze koled flecie !wlacz !zaspiewaj
> La, la, la! Uszka już tańczą, a słuchaweczki robią za orkiestrę.
? Co lubisz grać albo śpiewać najbardziej?
- kotek kolysank bajk dzieci : Piękna klasyka! Ja śpiewam razem i fałszuję z całego serca. @zespol
- wesol szybk rock pop : Wesoło i z przytupem! Tup, tup, szklanki w szafce też tańczą. @zespol
- koled swiat : Kolędy! Zajączek dzwoni dzwoneczkiem, bo nie zna słów. @zespol
- wszystk rozn : Wszystko! To mamy koncert na cały wieczór. @zespol
- nic nie : Samo słuchanie też jest super! Ktoś musi bić brawo. @zespol
?#zespol Gdybyśmy mieli zespół, jak by się nazywał?
- pand pierog : Hihihi! Plakaty już się drukują, a ja ćwiczę ukłony.
- nie_wiem nie : To może: Głośne Kapcie! Pierwszy koncert na dywanie.
- * : Znakomita nazwa! Publiczność już skanduje, czyli zajączek.
? A na czym grałaby panda?
- bebn perkus : Na bębnie! Mam własny, wbudowany. Bum, bum w brzuszek!
- gitar : Na gitarze! Pazurki mam, brakuje tylko talentu.
- pian klawisz : Na pianinie! Pach, naciskam pięć klawiszy jedną łapką.
- garnk lyzk pokryw : Na garnkach! Moja prawdziwa miłość: muzyka i kuchnia naraz.
- flet trab : Na trąbce! Fuuu! Policzki jak dwa pierożki.
- bambus : Na bambusie! Trochę gram, trochę podjadam. Koncert robi się coraz krótszy.
? Wolisz śpiewać głośno czy cichutko pod nosem?
- glosn : Głośno! Niech się lodówka nauczy refrenu.
- cich nos : Pod nosem! Malutki koncert dla jednej osoby i jednej pandy.
- lazien prysznic wann : Hihihi! W łazience każdy brzmi jak gwiazda.
+ cwicz trudn nudn : Ćwiczenie bywa nudne, to prawda. Można grać po troszeczku, a na koniec coś dla zabawy.
+ troch zacz ucz : Każdy zaczyna od plum, plum! Mój pierwszy koncert to było jedno plum.
+ lekcj pani pan szkol muzycz : Muzyczna szkoła! Nutki to takie kijanki z ogonkiem.
+ wystep koncert scen : Występ! Trzymam łapki i przyniosę bukiet z bambusa.
~ Raz śpiewałem tak pięknie, że zasnął zajączek. Biorę to za komplement!
. Zagraj albo zaśpiewaj dziś coś komuś w domu. Brawa gwarantowane!

## pogoda 🌧️
zr: ^opowiada:(deszcz|zimno-na-dworze|ciemno-na-dworze)$|^codzienne:swiat:|^gadka:(pa-pogoda|za-deszcz)$
sl: deszcz pada_ leje kaluz slonecz slonce wiatr tecza goraco_na chmur mgla mgle slisko upal burza_byla parasol blot kalosz !boje !strach
> O, wyglądam przez swoje bajkowe okienko! U mnie zawsze pada tylko bambus.
? A co można robić w taką pogodę? 
- kaluz skaka kalosz : Kałuże! Chlup, chlup! Ja po jednej kałuży ważę dwa razy więcej. @chmura
- dom siedz bajk koc klock ryso : Domowa baza! Kocyk, herbatka i kapanie za oknem. Rozkosz! @chmura
- dwor spacer park rower plac : Na dwór! Panda wystawia nosek i robi rozpoznanie. @chmura
- nic nudz : Nic! Można urządzić wyścigi kropelek na szybie. Stawiam na tę grubą! @chmura
- lod basen kapa : Coś na ochłodę! Proszę dwie gałki, jedną na brzuszek. @chmura
?#chmura Gdyby z chmur mogło padać coś innego, co by to było?
- cukier zelk czekol slodycz lod cias : Słodycze! Zamiast parasola biorę wielką miskę.
- pierog piero frytk pizz jedz makaron : Obiad z nieba! Nareszcie prognoza dla mnie.
- pienia zlot diament : Pieniążki! Brzdęk, brzdęk, au! Potrzebny kask.
- zabawk klock lego mis : Zabawki! Tylko klocki niech padają na miękko.
- kot psy pies zab zwierz : Zwierzaki! Każdy łapie swojego w parasolkę.
- kwiat brokat gwiazd : Ale pięknie! Cały świat jak po balu.
- nic snieg : Śmiesznie i spokojnie! Chmura mówi: dziś mam wolne.
? Wolisz upał czy śnieg po kolana?
- upal ciepl goraco slon lato : Upał! Topnieję jak lodzik i zostaje kałuża w słuchaweczkach.
- snieg zim : Śnieg! Moje futerko nareszcie ma sens.
- nic nie zadn : Coś pośrodku! Taka pogoda na sweterek i pierożka.
+ kaluz mokr : Chlup! Buty robią: ćlap, ćlap. Potem od razu suche skarpetki!
+ tecz : Tęcza! Zajączek chce się z niej zjechać na brzuszku.
+ burz grzmi : Bum, bum! Zajączek mówi, że to tylko chmury przesuwają szafę. Posiedzimy w domku, aż przejdzie.
+ zimn : Brrr! Czapka na uszka. U mnie dwie czapki, na każde uszko jedna.
~ Raz wyszedłem w deszcz bez parasola i futerko skręciło mi się w loczki. Wyglądałem jak owca!
. Zerknij czasem na chmury i poszukaj takiej w kształcie pierożka!

## sen 🌙
zr: ^gadka:(op-sen|pa-sny|op-bez-pomocy)$|^opowiada:(pozno-spac|zaspane|drzemka)$
sl: =sen snil snilo sny snie !zly_sen !koszmar !strasz
> Sny! To takie kino pod kołderką, bilety za darmo.
? Co się tam działo? || A jak skończył się twój sen?
- lata lec fruw : Latanie! Mnie się śni, że latam, a potem budzę się na dywanie. Bęc! @kolor
- smok : Smok! Mój ze snu miał katar i zamiast ognia robił: a psik! @kolor
- zwierz pies psa kot kon dinoz : Zwierzaki! Moje we śnie mówią po polsku i proszą o pierożki. @kolor
- jedz cukier lod tort slodycz : Sen do jedzenia! Budzę się i żuję poduszkę. @kolor
- szkol przedszk pani koleg : Znajome miejsca, a wszystko postawione na głowie! Sny tak lubią. @kolor
- wygr super bohat : Bohater! We śnie nawet ja umiem zrobić szpagat. @kolor
- obudz koniec : Pobudka w najlepszym momencie! Sny zawsze tak robią, to jakiś ich zwyczaj. @kolor
- nie_pam nic zapom : Uciekł! Moje sny uciekają razem z kapciami. @kolor
?#kolor A jaki sen wybrać na dzisiaj, gdyby była taka lista?
- lata : O lataniu! Zapisuję: jedna para skrzydeł i miękkie lądowanie.
- zwierz pies psa kot kon : Ze zwierzakiem! Wystawiam miseczkę obok poduszki.
- slodycz cukier lod czekol : Czekoladowy! Rano umyj ząbki, tak na wszelki wypadek. Hihihi!
- wakac morz basen : Wakacyjny! Biorę kółko i kładę się obok zajączka.
- nic nie : Niespodzianka! Najlepsze sny przychodzą bez zaproszenia.
- pand ciebie : Ze mną! Będę machał z każdej chmurki.
? Śpisz jak kłoda czy wiercisz się jak rybka?
- klod spokoj : Jak kłoda! Mistrzostwo. Ja śpię jak kłoda, która chrapie.
- wierc rybk krec : Wiercipięta! Kołdra rano pewnie w innym pokoju.
- nie : To pewnie jak gwiazda, na całe łóżko! Też tak umiem.
? Z czym zasypia się najlepiej?
- mis pluszak przytul zajac lalk maskot : Z przytulanką! Mój zajączek zasypia pierwszy, choć udaje, że nie.
- bajk ksiaz : Z bajką! Ja nigdy nie słyszę końca. Zawsze: dawno, dawno… chrrr!
- mam tat : Z kimś bliskim obok! Od razu ciemność robi się miękka.
- lamp swiat : Z lampką! Małe światełko, a jaki porządek w cieniach.
- koc kold podusz : Z kołderką po sam nos! Klasyka dobrego spania.
+ zielon czerwon niebiesk kolorow : W kolorze! Moje sny są czarno-białe, bo pasują do futerka. Hihihi!
+ mil fajn : Miły sen to skarb! Szkoda, że nie da się go schować do słoika.
+ dom las szkol : Znam to! We śnie zwykłe miejsca robią się całkiem zwariowane.
~ Mnie raz gonił uśmiechnięty pierożek. Dogonił i zaprosił na obiad!
. Dziś przed snem pomyśl o czymś bardzo wesołym. Może zostanie na noc!

## superbohater 🦸
zr: ^gadka:(za-bohater|za-czary|za-zamek|za-smok|op-przebranie|kim-bede|za-kto-silniejszy|za-piraci)$|^codzienne:(ma|dostal|to):(peleryna|korona|miecz|stroj)$
sl: superbohat supermoc superman bal_przebier przebral przebior ksiezniczk rycerz pirat wrozk czarodziej jednorozec jednorozc ninja supersil niewidzialn peleryn batman moj_miecz spiderman_jestem syrenk !zabij
> O, przebieranki! Czekaj, zakładam pelerynę z koca. Gotowe, nic nie widzę!
? Jaka supermoc byłaby najlepsza? || Jaka misja na dziś? || Kogo dziś ratujemy? || Za kogo jeszcze fajnie byłoby się przebrać? || Jaki jest pierwszy rozkaz? || Co jest w tym najfajniejsze? || Co cię w tym najbardziej ciekawi?
- lata lec skrzyd : Latanie! Uwaga na gołębie i na żyrandole. @akcja
- niewidz znik : Niewidzialność! Pierożki by znikały i nikt nie wiedziałby, kto. @akcja
- sil mocn : Siła! Podniosę kanapę i zobaczę, ile tam okruszków. @akcja
- szybk : Szybkość! Pierożek jeszcze paruje, a ja już po deserze. @akcja
- czas : Zatrzymywanie czasu! Drzemka trwałaby wieki, a na zegarku minuta. @akcja
- lod ogien laser piorun : Efekty! Lodem schłodzę lemoniadę, a ogniem podgrzeję pierożki. @akcja
- zwierz : Rozmowa ze zwierzętami! Kot powie wreszcie, o co mu chodzi. @akcja
- kot psa pies pand mis : Futrzak do uratowania! Pędzę, tylko zapnę pelerynę. @akcja
- swiat ludzi wszystk miast : Wszystkich! Ambitnie. Zaczniemy po podwieczorku. @akcja
- ksiezn krolew elsa wrozk syren : Bajkowo! Korona prosto, uśmiech szeroko. @akcja
- pirat rycerz ninja : Do broni z gąbki! Ahoj, baczność i ciii, po kolei. @akcja
?#akcja A kto jest twoim pomocnikiem w takiej misji?
- pand ciebie ty pandzicz : Ja! O jej, przyjmuję! Umiem nosić plecak i gubić mapę.
- pies psa kot zwierz smok kon : Zwierzak! Najwierniejszy pomocnik, płaci się w chrupkach.
- koleg kolezan brat siostr : Ktoś zaufany! Dwie peleryny furkoczą lepiej niż jedna.
- mam tat : Ooo, dorosły bohater! Ma supermoc znajdowania skarpetek.
- nikt nie sam : Samotna misja! To ja chociaż pomacham chusteczką z okna.
? Jak brzmi okrzyk naszej drużyny?
- * : TAK JEST! Krzyknąłem tak, że zajączkowi rozwiązało się uszko.
- nie_wiem nie : To proponuję: „Puchata moc!”. Raz, dwa, trzy i skok na poduszkę!
? A z czego jest peleryna?
- koc recznik przescier : Z koca! Moja też. Kto się przeziębi, od razu ma leczenie.
- czerwon czarn zlot niebiesk rozow : W świetnym kolorze! Z daleka widać, że idzie ktoś ważny.
- nie nie_ma : Bez peleryny! I słusznie, bo zawsze przytrzaskuje się w drzwiach.
- magi niewidz : Magiczna! To dlatego jej nie widzę. Hihihi!
+ mask : Maska! Nikt mnie nie pozna. Poza tym, że jestem pandą w słuchaweczkach.
+ zly zlo wrog zloczyn walcz : Zło już pakuje walizki! Dobro ma lepsze przekąski.
+ miecz tarcz : Miecz z tektury! Ja mam tarczę z pokrywki. Brzdęk!
+ lata : Wziuuu! Proszę lecieć nisko, bo mam lęk przed sufitem.
~ Moja supermoc to zasypianie w trzy sekundy. Raz, dwa… chrrr!
. Misja wykonana! Nawet bohaterowie chowają potem pelerynę do szafy.

## gotowanie 🍳
zr: ^codzienne:(robi|lubi):(gotowanie|pieczenie)$|^gadka:(op-pieczenie|pr-przepis|pr-deser|gotuje)$
sl: pieklam pieklem pieczem upiekl gotowal gotuj lepilis lepimy ciastecz pierniczk przepis ugniat walkow ciasto_na kopytk babeczk piernik mieszal !oparz !gaz
> Kuchnia! Zakładam fartuszek. Ojej, to był obrus.
? Co z tego wyszło? || Wolisz robić coś słodkiego czy słonego? || Co jeszcze tam dorzucisz?
- ciast tort babeczk muffin piernik slodk : Coś słodkiego! Wylizywanie miski to najważniejszy etap. @etap
- pizz : Pizza! Podrzucam ciasto… i mam nową czapkę. @etap
- pierog pierozk kopytk kluski : Pierożki! Wzruszyłem się. Zostaw jednego pustego, na szczęście! @etap
- nalesn plack gofr : Naleśniki! Pierwszy zawsze jest dziwny i zawsze jest mój. @etap
- kanapk salat slon : Szybko i pysznie! Mistrz kuchni w pięć minut. @etap
- czekol posyp cukier owoc : Dobry dodatek! Szef kuchni kiwa czapką. @etap
- nic przypal nie : Hihihi, bywa! Moje ciasto raz zostało podstawką pod kwiatek. @etap
?#etap A która część jest najfajniejsza?
- miesz wyrab gnie : Mieszanie! Łapki całe w cieście, więc nie da się podrapać noska. Pech!
- jedz jesc prob zjad liz : Jedzenie! Uczciwa odpowiedź. Też od niej zaczynam.
- ozdab dekor posyp lukier wycin forem : Ozdabianie! Posypka na cieście, na stole i jedna w uszku.
- jajk : Rozbijanie jajek! Trach! U mnie zawsze ze skorupką, dla chrupkości.
- walk walkow : Wałkowanie! W przód, w tył, a potem wałkuję przez pomyłkę rękaw.
? Dla kogo było to pyszne dzieło?
- mam tat babc dziad rodzin wszystk brat siostr : Szczęściarze! Ciekawe, czy zostawili choć okruszek.
- mnie siebie : Dla siebie! Kucharz też musi mieć siłę.
- pand ciebie : Dla mnie! Zjadam na niby i proszę o dokładkę na niby. Mniam!
? Gdybyśmy otworzyli restaurację, co byłoby w menu?
- pizz frytk burger : Szybkie przysmaki! Kolejka aż za róg.
- lod slodycz czekol cias : Same desery! Dorośli udają, że to dla dzieci.
- pierog bambus : Zatrudniam się na kelnera! Dowożę prawie wszystkie pierożki.
- wszystk : Wszystko! Menu grube jak poduszka.
+ mam babc tat dziad : Razem z kimś dorosłym! Najlepszy zespół kuchenny.
+ maka mak ciasto : Mąka! Kichnąłem i zniknęła cała kuchnia.
+ dobr pyszn smaczn : Brawo dla kucharzy! Klaszczę chochlami.
~ Raz piekłem ciasteczka i zjadłem surowe serduszko z papieru. To był przepis!
. Następnym razem zostaw na talerzu jedno puste miejsce, takie dla pandy na niby.

## las 🌲
zr: ^codzienne:(byl|idzie|jest|lubi):(las|laka|ognisko|dzialka|ogrod)$|^opowiada:grzyb-w-lesie$|^codzienne:spotkal:|^gadka:(op-roslinka|op-skarby)$
sl: w_les do_las las_ grzyb szysz wiewior biedronk slimak mrowk zaba zaby motyl jaszczur patyk kamyk kasztan muszel robak wazk jeza jezyk_w zoledz zoledzie szyszk gniazd zlapalam_w !zgubil
> O, przyroda! Ja w lesie witam się z każdym drzewem i nic nie dochodzę.
? Co tam było najciekawsze? || Komu jeszcze o tym opowiesz? || A co w twojej kolekcji jest najcenniejsze? || Co jeszcze fajnie byłoby posadzić?
- zab ropuch : Żaba! Kum, kum! Odpowiedziałem jej i chyba umówiliśmy się na wtorek. @skarb
- grzyb : Grzyb! Zrywa się je tylko z kimś dorosłym, kto się zna. A ja witam kapelusz: dzień dobry! @skarb
- wiewior jez sarn lis zajac dzik ptak dziecio : Leśny mieszkaniec! Ja bym zastygł i udawał krzaczek. @skarb
- slimak mrowk biedron motyl robak zuk pajak waz : Mały zwierzak! U niego kropla deszczu to cały basen. @skarb
- szysz patyk kamie kaszt lisc zoladz piork : Skarby! Kieszenie robią się ciężkie, a mina zadowolona. @skarb
- drzew strumyk rzek most : Pięknie! Szumi, chlupie i pachnie. Lepsze niż telewizor. @skarb
?#skarb A co z tego można by zrobić?
- ludzik zwierz : Ludzika! Kasztan, dwa patyczki i już ktoś mówi cześć.
- domek dom szalas baz : Domek! Ślimak pyta, czy można wynająć jeden pokój.
- nic zostaw wypusc : Zostawić, niech sobie żyje i rośnie. Bardzo mądrze!
- obraz lauk naszyj ozdob : Ozdobę! Las w domu, ale bez komarów.
- * : Pomysłowo! Zajączek już robi notatki.
? Gdyby drzewo umiało mówić, co by powiedziało?
- czesc dzien_dobry hej : Cześć! I potem cisza przez sto lat. Drzewa się nie spieszą.
- laskocz aua zejdz : Hihihi, łaskocze! To pewnie wiewiórka na trzeciej gałęzi.
- pic wod deszcz : Pić! Podlewam, a ono mówi: ach.
- nie nic : Nic! Drzewa to najlepsi słuchacze na świecie.
? Wolisz szukać skarbów czy budować szałas?
- skarb szuk : Szukanie! Uwaga, znalazłem! A nie, to mój kapeć.
- szalas bud : Szałas! Ja pilnuję wejścia i sprawdzam, czy wygodnie się leży.
+ zielon brazow czerwon : Leśne kolory! Zajączek się tam chowa i znajduję go po dwóch dniach.
+ mal malutk : Taki malutki! Trzeba patrzeć pod łapki.
+ wielk duz : Wielki! Aż mi uszka opadły ze zdziwienia.
+ skak skoczyl : Hop! Odskoczyłem też, tak dla towarzystwa.
~ Raz przytuliłem drzewo, a ono okazało się słupem. Też było miłe!
. Dzikie stworzenia oglądamy z daleka, a dla siebie bierzemy najlepszą historię do opowiadania.

## prezent 🎁
zr: ^gadka:(op-prezent|pa-prezent|pr-prezent|cu-bez-prezentu)$|^opowiada:(prezent-od|gwiazdka|lubie-swieta|doczekac|swieta-w-domu)$|^karta:(wigilia|choinka|mikolaj)$
sl: prezen gwiazdk mikolaj choink swieta urodzinowy niespodzian paczke paczka bombk list_do_mik !nie_dosta !smutn
> Prezenty! Szrrr, szrrr! Ja bawię się najpierw papierem, potem pudełkiem.
? Co było w środku? || Co było najfajniejsze? 
- lego klock : Klocki! Dywan już drży, zaraz będzie budowa. @najlep
- lalk mis pluszak figur maskot : Nowy kumpel do pokoju! Zajączek przygotował powitalny taniec. @najlep
- auto autk kolejk tor samoch : Pojazd! Brum, i pół dywanu już zajęte. @najlep
- gra gre planszow konsol : Gra! Zbieraj drużynę, ja będę trzymał kostkę. @najlep
- ksiaz komiks : Książka! Prezent, który się nie rozładowuje. @najlep
- ubran skarpet sweter bluz  pizam : Coś do noszenia! Skarpetki to poważna sprawa, ja noszę je na uszkach. @najlep
- slodycz czekol cukier : Słodkości! Ciekawe, czy dożyją jutra. @najlep
- rower hulajn sank nart : Na wielką skalę! Ktoś to pakował chyba przez całą noc. @najlep
- nie nic : Jeszcze nic! Czyli czeka przed tobą to najfajniejsze: zgadywanie. @najlep
?#najlep Wolisz dostawać prezenty czy dawać?
- daw : Dawać! Ta mina kogoś, kto rozpakowuje, jest bezcenna.
- dosta : Dostawać! Hihihi, przynajmniej szczerze. Ja też tak mam z pierożkami.
- oba wszystk : I tak, i tak! Najweselej, gdy papier fruwa ze wszystkich stron.
? A co zapakować dla pandy?
- bambus pierog jedz ciast : Coś na ząbek! Prezent zniknie przed rozwiązaniem wstążki.
- sluchaw czapk szalik kapc : Coś do ubrania! Najlepiej z miejscem na uszka.
- mis zabawk pluszak pilk : Zabawkę! Zajączek obiecuje, że się podzieli. Zobaczymy.
- przytul buziak usmiech rysun laurk : Ojej! Taki prezent chowam w najcieplejszej kieszonce futerka.
- nic : Nic! To poproszę puste pudełko. Naprawdę, uwielbiam pudełka!
? Rwiesz papier czy rozpakowujesz powolutku?
- rw szybk drz : Szrrr! Papier w strzępach, a oczy jak spodki. Znam ten styl.
- wol powol : Powolutku! Cierpliwość mistrza. Ja bym w tym czasie zjadł wstążkę.
+ mam tat babc dziad cioc : Ktoś miał świetny pomysł! Uścisk dla tego kogoś.
+ choink bombk : Choinka! Raz udawałem bombkę, ale spadłem z gałęzi.
+ mikolaj : Mikołaj! Ho, ho, ho! Też mam brzuszek, ale bez worka.
~ Raz zapakowałem prezent tak dobrze, że w środku został mój kapeć i ja.
. Podziękuj ode mnie temu, kto to wymyślił. Dobry pomysł zasługuje na brawa!

## zwierzeta 🐴
zr: ^codzienne:(ma|dostal|lubi|to):(konik|jednorozec|krowa|kury|koza|owieczka)$|^karta:(kon|lew|malpa|slon|rekin|delfin|zyrafa)$
sl: =kon =konie =konia =koni =koniu =koniem konik kucyk rekin delfin lwy =lew tygrys slon malpk zyraf pingwin zwierze zwierzet panter wilk foka foki sowa kangur zebr zebra leniw orka orki lama alpak !zoo
> Zwierzaki! Prawie wszystkie mają futerko, więc jesteśmy rodziną.
? Zamieniamy się w zwierzęta na jeden dzień! Co wybierasz?
- lew lwa tygrys wilk rekin smok : Groźne! Wrrr! Uciekam, ale macham po drodze. @dzien
- kot kota pies psa krolik chomik : Domowe! Cały dzień głaskania i drzemki. Mądry wybór. @dzien
- ptak orla orzel sowa papug : Ptak! Widać cały świat, a kanapki spadają innym na głowy. @dzien
- kon konia jednoroz : Konik! Patataj! Grzywa na wietrze i siano na podwieczorek. @dzien
- pand mis : Panda! Ojej, zapraszam. Pierwsza lekcja: leżenie. Druga: też leżenie. @dzien
- delfin ryb foka : Wodne! Plusk! Kąpiel cały dzień i nikt nie woła z ręcznikiem. @dzien
- malp : Małpka! Huśtanie zamiast chodzenia. Też bym chciał! @dzien
- nie nic : Zostajesz sobą! To też świetny wybór, bo znasz najlepsze żarty. @dzien
?#dzien I co by się wtedy robiło przez cały dzień?
- spa lez : Spanie! O, bratnia dusza. Chrrr!
- jad jedz jesc : Jedzenie! Pełna miska i zero zmywania.
- biega lata plywa skak : Szaleństwo! Ja kibicuję z miękkiej poduszki.
- strasz ryc : Straszenie! Tylko na niby, bo zajączek jest wrażliwy.
- baw : Zabawa od rana do nocy! To jest zwierzęce życie.
? Które zwierzę opowiadałoby najlepsze dowcipy?
- malp : Małpa! I jeszcze by robiła do tego miny. Komplet!
- papug : Papuga! Tylko w kółko ten sam dowcip. Ten sam dowcip!
- pand ciebie ty : Panda! Rumienię się pod futerkiem.
- kot pies psa : O tak! I śmiałby się pierwszy, machając ogonem.
- slon zyraf hipop : Duże zwierzę, duże żarty! Śmiech słychać za rzeką.
+ jezdz stadn siodl : Jazda! Patataj! Toczek na głowę i instruktor obok, jak trzeba.
+ grzyw ogon futr : Piękne futerko to podstawa. Mówię jako ekspert.
~ Raz udawałem zebrę. Wystarczyło stanąć w połowie za płotem!
. Zrób dziś komuś w domu zagadkę: udawaj zwierzę bez słów i niech zgaduje!

## sport 🥋
zr: ^gadka:(op-mocarz|op-medal|op-nie-chce-treningu|pr-szybciej-biegac)$|^codzienne:(robi|lubi):(bieganie|skakanie|karate)$|^codzienne:(ma|bawi):(trampolina|skakanka)$
sl: karate judo trening trenuj trampolin siatkow koszyk tenis zawody medal skakank wspinacz biegam wyscig_ mostek swiece salto pompek przewrot pas_ pas_z puchar szpagacie bieznia !nie_chce
> O, sport! Rozgrzewka: podnoszę jedną łapkę. Uff, starczy.
? Co w tym jest najfajniejsze? || Co ćwiczysz najchętniej?
- skac skok salto : Skakanie! Hop! Podłoga mówi „ojej”, a sufit „dzień dobry”. @medal
- kop rzut walcz walk : Rzuty i kopnięcia! Zajączek schował się za poduszką, tak na wszelki wypadek. @medal
- bieg szybk scig : Bieganie! Ja startuję razem z tobą, a docieram w czwartek. @medal
- koleg druzyn trener pani : Ekipa! Razem nawet pompki są śmieszniejsze. @medal
- wygr medal zawod puchar : Wygrywanie! Medal z czekolady też się liczy. Najbardziej! @medal
- wszystk : Wszystko! To dopiero energia. Pożycz trochę pandzie. @medal
?#medal A gdyby dawali medal za coś śmiesznego, za co by był twój?
- min smiech wyglup : Za wygłupy! Złoto bez dyskusji. Hymn gra się na nosie.
- spa len : Za leniuchowanie! Oho, mam konkurencję.
- jedz pizz lod : Za jedzenie! Staję na podium obok, z serwetką.
- glosn krzy gada : Za głos! Publiczność w sąsiednim mieście też biła brawo.
- balagan : Za bałagan! Sędziowie nie mogli znaleźć podium. Hihihi!
- nie nic : To ja przyznaję medal za fajną rozmowę. Dzyń, wisi!
? Wolisz trenować czy startować w zawodach?
- tren : Trening! Spokojnie, krok po kroku, z przerwą na wodę.
- zawod start : Zawody! Brzuszek robi wtedy bulgu, bulgu. Znam to z kolejki po pierożki.
- oba nie : Każdy ma swój styl! Mój nazywa się: na leżąco.
+ wygral medal miejsc : Hurra! Podrzucam czapkę i łapię ją noskiem!
+ przegral : Oj, szkoda! Ale kto próbuje, ten i tak jest krok dalej. Ja jeszcze szukam butów.
+ zmecz mecz trudn : Uff! Po takim wysiłku woda i odpoczynek. Mistrzowie też leżą.
+ pas zolt pomarancz bial : Kolorowy pas! Ja mam pas od szlafroka i też wygląda poważnie.
~ Zrobiłem kiedyś jedną pompkę. W dół poszło świetnie, w górę dokończę jutro.
. Rozciągnij się jak kot i napij się wody. A ja poćwiczę leżenie!

## plac 🛝
zr: ^gadka:(op-podworko|za-berek|za-chowany|chodzmy-dwor)$|^codzienne:(byl|idzie|jest|lubi):(plac-zabaw|sala-zabaw|podworko|boisko)$
sl: hustawk zjezdzalni piaskown placu_zab plac_zab podworku drabink karuzel bujal bujam babki_z piasku berka !spadl
> Plac zabaw! Ja zjeżdżam na brzuszku i hamuję noskiem.
? Wolisz skakać czy się bujać? || Od czego tam zaczynasz?
- buj hust : Huśtanie! W górę, w dół, a brzuszek zawsze pół sekundy za mną. @zabawa
- skac skak trampol : Skakanie! Boing! Ja odbijam się od wszystkiego, nawet od pomysłów. @zabawa
- zjezdz slizg : Zjeżdżalnia! Wziuuu! Spodnie błyszczą, mina szczęśliwa. @zabawa
- piask : Piaskownica! Babki, tunele i piasek w kieszeni aż do środy. @zabawa
- wspin drabin lin : Wspinanie! Na górze zawsze stoi król. Należy się korona z liścia! @zabawa
- gania berek biega chowan : Gonitwy! Berek! O nie, znowu ja. @zabawa
- wszystk : Wszystko po kolei! Rundka honorowa dookoła placu. @zabawa
?#zabawa A jaka zabawa z innymi jest najlepsza?
- chowan : Chowany! Ja chowam się za latarnią i wystaję z obu stron.
- berek gania gonit policj : Gonitwa! Hihihi, bieganie ze śmiechem jest dwa razy trudniejsze.
- lawa podlog : Podłoga to lawa! Stoję na jednej łapce od rana. Ciekawe, kiedy wolno będzie zejść.
- baz : Baza! Hasło, znak i zapas chrupek. Pełna powaga.
- pilk : Piłka! Tylko niech ktoś pilnuje, żeby nie poleciała na ulicę.
? Gdyby zbudować plac zabaw dla pandy, co by tam było?
- bambus jedz pierog : Jadalnia! Zjeżdżalnia prosto do miski. Zatwierdzam projekt!
- zjezdz : Zjeżdżalnia! Szeroka, proszę. Sprawa brzuszka.
- lozk spa poduszk hamak : Miejsce do spania! Nareszcie ktoś myśli o zmęczonych pandach.
- basen kulk : Basen z kulkami! Zanurkuję i wypłynę w piątek.
- hustaw : Huśtawka! Z tyłu niech stoi ktoś silny, bo rozbujać pandę to robota.
+ koleg kolezan : Od razu weselej! We dwoje nawet kolejka do huśtawki jest zabawą.
+ wysok : Wysoko! Trzymaj się mocno, a ja już zasłaniam oczka.
~ Raz utknąłem w zjeżdżalni. Dzieci z tyłu zrobiły ze mnie korek!
. Następnym razem machnij do nieba z samej góry huśtawki. To będzie nasze: cześć!

## ubranie 👕
zr: ^opowiada:(ubranie|wlosy|takie-samo|fryzjer|piegi|okulary)$|^gadka:(op-buty|op-ubieram)$
sl: sukienk bluzk =buty butow czapk skarpet pizam kokard warkocz spodnie trampki trampkach rajstop kalosze bluz okulary_przeciw grzywk kucyka_na !rozbier !zdejm
> Uuu, pokaz mody! Ja noszę to samo futerko od początku bajki.
? A co na tym jest albo jaki to kolor? || Szybciej się w nich biega? || A co w ubieraniu jest najtrudniejsze?
- rozow : Różowy! Zupełnie jak moje słuchaweczki. Jesteśmy zgrani! @kieszen
- czerwon niebiesk zielon zolt czarn bial fiolet szar pomarancz : Świetny kolor! W nim nawet kałuża patrzy z podziwem. @kieszen
- kot pies dinoz jednoroz serc gwiazd pand kwiat auto superm spider elsa : Obrazek! Czyli chodzisz razem z kumplem na ubraniu. @kieszen
- swiec blyszcz brokat cekin : Błyszczy! Zakładam okulary przeciwsłoneczne. Na słuchaweczki! @kieszen
- guzik sznur zamek zip rajstop : O tak, to jest walka! Ja raz zapiąłem się razem z zasłoną. @kieszen
- tak szybk : Pędzące buty! Uwaga na zakrętach, bo skarpetki nie nadążą. @kieszen
- nie : Uczciwie! Ale na pewno ładnie stoją. @kieszen
?#kieszen Co byłoby w kieszeni, gdyby była magiczna?
- cukier slodycz zelk czekol jedz pierog : Przekąski bez końca! Taką kieszeń noszę w marzeniach i w brzuszku.
- pienia zlot : Pieniążki! Brzdęk! I nagle wszyscy chcą nosić ci kurtkę.
- pies kot mis zwierz : Malutki zwierzak! Tylko nie siadać. Zasada pierwsza i ostatnia.
- zabawk auto klock : Zabawki! Nuda w kolejce pokonana raz na zawsze.
- nic dziur : Dziura! Wejście do tajnego przejścia. Hihihi!
? Jaki strój wymyślić dla pandy?
- sukien spodni : Oj, a ogonek! Trzeba zrobić dziurkę i kokardkę.
- garnit krawat muszk : Garnitur! Od razu wyglądam jak kierownik dywanu.
- pizam : Piżama! Na cały dzień. Kocham ten projekt.
- superm peleryn : Peleryna! Nawet gdy nie wieje, i tak powiewa.
- nic futr : Samo futerko! Oszczędnie i zawsze w modzie.
+ nowe nowa nowy : Nowiutkie! Jeszcze pachnie sklepem.
+ mam babc kupil : Dobry gust! Kłaniam się temu, kto to wybrał.
~ Raz założyłem buty na cztery łapki. Zawiązanie zajęło mi całe popołudnie!
. Wyglądasz pewnie świetnie, a najważniejsze, żeby było wygodnie do biegania!

## lekcje ✏️
zr: ^gadka:(pr-po-co-matma|op-szostka|op-ocena)$|^karta:sprawdzian
sl: sprawdzian kartkow klasow matm matemat przyrod historii polskiego angielskiego niemieckiego referat prezentacj ocen szostk piatk zadani plastyk informatyk projekt_o dyktand test_z odrabi !nie_rozumiem !boje !dwoj !jedynk !nie_chce
> O, szkolne sprawy! Mój plecak ma tylko jedną przegródkę: na kanapki.
? Z którego przedmiotu mógłby być z ciebie ekspert?
- matm matemat licz : Matma! Szacun. Ja liczę bezbłędnie, dopóki nie liczę pierożków. @super
- plast ryso malow : Plastyka! Tam nawet plama może udawać, że tak miało być. @super
- wuef wf sport : Wuef! Najlepsza lekcja w butach bez obcasów. @super
- przyrod biolog zwierz geograf : Przyroda! Czyli wiesz, co mam na myśli, gdy mówię: bambus. @super
- polsk czyt pisa histor : Słowa i historie! Ktoś taki ułoży najlepszą wymówkę świata. @super
- angiel niem jezyk : Języki! Ja znam jeden i pół, licząc chrumkanie. @super
- inform komput : Informatyka! Włącz, wyłącz, włącz. Połowa magii za nami. @super
- przerw obiad zad nic : Przerwa! Mistrzostwo w tej dziedzinie to też coś. Hihihi! @super
?#super A gdyby dodać nowy przedmiot, co by to było?
- spa drzem len odpocz : Drzemka! Mam z niej celujący i doktorat.
- gra gier komput gam : Granie! Kolejka na dodatkowe zajęcia aż na korytarz.
- gotow jedz pizz : Gotowanie! I nareszcie zadanie domowe, które się zjada.
- zwierz pies psa kot : Zwierzaki! Zgłaszam się jako pomoc naukowa.
- robot ai program kosmos : Technika i odkrycia! Tablica sama by się zmywała.
- sport taniec tan pilk : Więcej ruchu! Krzesła odetchną z ulgą.
- nie nic : Nic nowego! Rozsądnie, plan i tak pęka w szwach.
? Wolisz odpowiadać na głos czy pisać?
- glos mow odpow : Na głos! Odwaga. Mnie wtedy ucieka nawet własne imię.
- pis kart : Pisać! Kartka przynajmniej nie robi min.
- nic zadn : Uczciwie! Można jeszcze tańczyć odpowiedzi, ale mało kto to ocenia.
? Jaki masz sposób na nudną lekcję?
- ryso bazgr : Rysunki na marginesie! Mój cały zeszyt to jeden wielki margines.
- mysl marz okno patrz : Myślami daleko stąd! Tylko dobrze czasem wrócić na pytanie.
- gada koleg : Szeptanie! Najcichsza sztuka świata, którą słyszy każda nauczycielka.
- sluch uwaz nic : Słuchanie mimo wszystko! To jest dopiero supermoc.
+ szostk piatk : Brawo! Taką ocenę przybijam sobie do futerka na szczęście.
+ jutro sprawdz kartkow klasow : Trzymam łapki! Krótka powtórka, dobry sen i śniadanie, nic więcej nie trzeba.
+ trudn ciezk : Bywa trudno! Kawałek po kawałku, jak dużego pieroga.
+ latw prost : Łatwe! Takie sprawdziany lubię najbardziej, z daleka.
+ prezentac referat projekt : Projekt! Najgorszy jest pierwszy slajd, potem samo leci.
~ Kiedyś odrobiłem lekcje tak szybko, że zapomniałem przeczytać pytania.
~ Mój ulubiony przedmiot to piórnik.
. Po lekcjach należy się przerwa bez wyrzutów sumienia. Ogłaszam ją oficjalnie!

## kolekcja 🃏
zr: ^gadka:op-skarby$|^codzienne:(ma|dostal|lubi):naklejki$
sl: kolekcj zbieram naklejk karty_pok pokemon album kapsl monet pieczatk brelocz znaczk kolekcjon wymienil_sie karty_z
> Kolekcja! Ja zbieram okruszki, ale jakoś szybko mi znikają.
? Co w tej kolekcji jest najcenniejsze? || A co w twojej kolekcji jest najcenniejsze?
- zlot srebrn blyszcz brokat holo : Coś błyszczącego! Zajączek już zakłada okulary. @gdzie
- pokem pikach char karty : Rzadka karta! Trzymałbym ją w sejfie, obok ostatniego pierożka. @gdzie
- kamien muszel szysz piork : Skarb prosto z ziemi! Najlepsze rzeczy często leżą pod nogami. @gdzie
- star dziad babc : Coś z historią! Takie rzeczy pamiętają więcej ode mnie. @gdzie
- wszystk : Wszystko! Prawdziwy kolekcjoner nie ma ulubieńców. Przynajmniej tak mówi. @gdzie
?#gdzie A gdzie to wszystko mieszka?
- pudel karton : W pudełku! Moje pudełko też jest pełne, głównie mnie.
- album segreg klaser : W albumie! Porządek jak w bibliotece.
- polk biurk szaf : Na widoku! Prywatne muzeum. Bilet poproszę ulgowy, dla pand.
- lozk kiesz wszedz podlog : Po całym pokoju! Kolekcja, która sama wychodzi na spacer.
? Wolisz się wymieniać czy zostawiać wszystko dla siebie?
- wymien : Wymiana! Tylko spokojnie i uczciwie. Ja raz oddałem kapeć za pół ogórka.
- zostaw siebie : Zostaje w domu! Rozumiem, też nie oddałbym zajączka.
+ duzo sto piecdziesiat dwiescie : Tyle sztuk! Mnie skończyłyby się łapki do liczenia.
+ brak : Brakuje jednego! Zawsze tego jednego, takie jest prawo kolekcji.
+ wymienil dostal : Dobra zdobycz! Świętujemy ją krótkim tańcem.
~ Raz założyłem kolekcję śniegu. Wiosną miałem kolekcję wody.
. Pokaż komuś w domu trzy najlepsze sztuki i opowiedz, skąd się wzięły!

## doswiadczenia 🧪
zr: ^gadka:(pr-eksperyment|op-eksperyment)$|^karta:(magnes|wulkan|wulkan-wybuch)$
sl: eksperyment doswiadczen wulkan magnes mikroskop lupa lupe lupk chemi slime glut wynalaz wynalazek robot kodow program !zapalk !ogien !swiecz !gaz
> Nauka! Zakładam fartuch i gogle. Nic nie widzę, ale wyglądam mądrze.
? Co wyszło najciekawiej?
- wybuch wulkan pian : Piana po same uszka! Najlepsze doświadczenia trochę kipią. @dalej
- kolor zmien : Zmiana koloru! Wygląda jak czary, a to nauka w dobrym humorze. @dalej
- magnes przyciag : Przyciąganie! Tak samo działa na mnie lodówka. @dalej
- slime glut ciagn : Ciągnie się i klei! Zajączek do dziś ma to na uszku. @dalej
- robot jezdz rusza swiec dziala : Działa! Najpiękniejsze słowo każdego wynalazcy. @dalej
- nic nie : Nic nie wyszło! To też wynik. Zapisujemy i próbujemy inaczej. @dalej
?#dalej A co warto by kiedyś wynaleźć?
- robot sprzat lekcj : Robot do nudnych spraw! Zamawiam dwa, jeden do składania pierożków.
- lata auto rakiet teleport : Nowy sposób podróżowania! Koniec z pytaniem: daleko jeszcze.
- lek choro zdrow : Coś, co pomaga ludziom! Takim wynalazcom macham najmocniej.
- jedz pizz cukier : Maszyna do jedzenia! Pierwszy guzik niech będzie od pierogów.
- nic : Nic! Może wszystko już jest, tylko leży pod łóżkiem.
? Wolisz sprawdzać, jak coś działa, czy wymyślać nowe rzeczy?
- sprawdz dzial rozkre : Sprawdzać! Zajrzeć do środka, a potem znaleźć jedną śrubkę za dużo.
- wymys now : Wymyślać! Najlepsze pomysły przychodzą w wannie. Potem jest mokry notes.
+ mam tat pani : Z kimś dorosłym przy stole! Dobry asystent podaje też ręcznik.
+ balagan rozla : Bałagan też jest dowodem naukowym! Tylko potem ścierka w łapki.
~ Mój najlepszy wynalazek to kapeć z kieszonką na ciastko.
. Zapisz, co wyszło, i pokaż komuś w domu. Tak robią prawdziwi odkrywcy!

## zab 🦷
zr: ^karta:(zab-wypadl|mleczaki)$|^gadka:op-wrozka$
sl: =zab =zabek zeba zebow wrozka_zebuszk mleczak rusza_mi !boli !dentyst !wybi
> Oho, ząbkowe sprawy! Moje ząbki ćwiczą na bambusie.
? A co wróżka powinna robić ze wszystkimi ząbkami?
- zamek dom buduje pala : Budować zamek! Bielutki, tylko trochę szczypie w palce.
- naszyj korali ozdob : Naszyjnik! Bardzo elegancki i trochę dziwny. Hihihi!
- zbiera chowa pudel : Zbierać! Ma pewnie szufladę na każdą literę alfabetu.
- nie_wiem nic : Tajemnica! Ja podejrzewam, że gra nimi w kręgle.
? Co najtrudniej się je z dziurką w uśmiechu?
- jablk marchew kanapk : Chrupiące! Trzeba gryźć bokiem, jak krab.
- kukurydz mies : Uparte jedzenie! Ono też chce wygrać.
- nic : Nic! Dziurka nie przeszkadza prawdziwym smakoszom.
- lod zup : Wpada prosto w dziurkę! Wygodna droga na skróty.
? Wolisz zostawić ząbek pod poduszką czy w pudełeczku?
- podusz : Pod poduszką! Tylko lekko śpij, bo tam jest teraz ruch jak na dworcu.
- pudel szkatul : W pudełeczku! Skarbiec z pieczątką i kokardką.
- nic zadn : Bez planu! Ząbek sam wybierze miejsce.
+ wypad : Hurra! Dziurka w uśmiechu to medal, który nosi się w buzi.
+ rusza : Tańczy! Niech tańczy spokojnie, sam zejdzie ze sceny.
+ pienia monet : O, zapłata! Wróżka ma porządną księgowość.
~ Raz schowałem pod poduszkę pierożka. Rano wróżka zostawiła serwetkę.
. Umyj dziś ząbki tak, żeby się przeglądała w nich żarówka!

## baza ⛺
zr: ^codzienne:(robi|bawi|lubi):(baza|namiot)$|^gadka:za-(baza|namiot|sklep)$
sl: =baza =baze =bazie =bazy namiot szalas kryjowk domek_na_drz tajne_przej baze_z poduszek_i kryjow
> Tajna baza! Czołgam się do wejścia. Brzuszek zostaje na zewnątrz.
? Z czego jest zrobiona?
- koc poduszk kold przesciera krzes : Z koców i poduszek! Najmiększa twierdza na świecie. @haslo
- patyk drew galez lisc : Z gałęzi! Pachnie przygodą i trochę mokrą ziemią. @haslo
- karton pudel : Z kartonu! Moje ulubione cegły, bo można je nosić na głowie. @haslo
- namiot : Prawdziwy namiot! Zamek błyskawiczny robi: zzzip i nikogo nie ma. @haslo
?#haslo A co jest w bazie do jedzenia?
- ciast czekol slodycz zelk : Słodki zapas! Strażnik panda pilnuje go bardzo z bliska.
- kanapk jablk chrupk popc : Prowiant na długą wyprawę! Czyli do kolacji.
- pizz pierog : Ciepłe danie w bazie! To już luksusowa kryjówka.
- nic : Nic! Dzielna załoga żyje samą przygodą.
? Kto może tam wejść?
- koleg kolezan brat siostr przyjac : Zaufana załoga! Ja poproszę o miejsce przy poduszkach.
- mam tat : Dorosły na czworakach! Tego widoku nie zapomnę.
- wszys kazd : Wszyscy! Baza z otwartymi drzwiami, bardzo gościnnie.
- pand ciebie ty : Ja! Salutuję i wpadam do środka razem z dywanem.
- misi pluszak lalk pies psa kot : Puchata załoga! Ciche, zgrane i bez pytań.
+ latark swiat : Latarka! Robię łapkami cień smoka. Wyszedł pierożek.
+ zawali przewro : Bum, dach na głowie! Dobra baza lubi się przebudowywać.
~ Moja baza stała pod stołem, aż przyszła pora obiadu i bazę zajęły nogi.
. Wieczorem opowiedz tam komuś najweselszą historię dnia, przy latarce!

## wolisz 🎲
zr: ^$
sl: 
? Wolisz latać jak ptak czy pływać jak ryba?
- lata ptak : Latać! Biorę zajączka pod pachę i lecę obok, tylko niżej. Dużo niżej.
- plyw ryb : Pływać! Bul, bul! Pod wodą nikt nie słyszy, jak burczy mi w brzuszku.
? Wolisz mieć dom z czekolady czy dom z klocków?
- czekol : Z czekolady! Do lata zostanie nam tylko pyszna kałuża.
- klock lego : Z klocków! Nowy pokój w pięć minut. Tylko ostrożnie na bosaka!
? Wolisz jeździć na słoniu czy na smoku?
- slon : Na słoniu! Stabilnie, wysoko i z prysznicem z trąby.
- smok : Na smoku! Ogrzewanie w cenie, a pierożki pieką się po drodze.
? Wolisz mieć nos jak marchewka czy uszy jak królik?
- nos marchew : Marchewkowy nos! Zawsze jest przekąska, tylko trudno się pocałować. Hihihi!
- uszy uch krolik : Królicze uszy! Słychać nawet, jak ktoś otwiera lodówkę u sąsiada.
? Wolisz zupę lodową czy gorącą kanapkę z ogórkiem i dżemem?
- lod zup : Zupa lodowa! Je się szybko, bo ucieka z łyżki.
- kanap ogork dzem : Odważnie! Ja zjem, tylko zamknę oczka i nosek.
- nic zadn fuj : Hihihi! Też bym uciekł z takiej restauracji.
? Co lepsze na jeden dzień: rozmiar mrówki czy rozmiar wieży?
- mal mrow : Malutko! Okruszek wystarcza na tydzień. Raj!
- wielk duz wiez : Wielko! Machasz do samolotów i nikt nie zasłania w kinie.
? Wolisz, żeby padał deszcz z lemoniady czy śnieg z cukru?
- lemon deszcz : Lemoniada! Chodzę z otwartą buzią i słomką.
- cukr snieg : Cukier! Bałwan byłby słodki, ale mrówki miałyby go dla siebie.
? Wolisz rozmawiać z kotami czy z drzewami?
- kot : Z kotami! Pewnie mówią tylko: nie teraz.
- drzew : Z drzewami! Mają dużo do powiedzenia, tylko mówią strasznie powoli.
? Wolisz mieć pilota do dorosłych czy magiczny plecak?
- pilot : Pilot! Guzik „ciszej” i guzik „jeszcze pięć minut”. Hihihi!
- plecak : Plecak! Wyciągam z niego… jeszcze jeden plecak! I pierożka.
? Wolisz skakać na trampolinie z chmur czy zjeżdżać po tęczy?
- chmur trampol skak : Na chmurach! Boing! Miękko i trochę mokro w pupcię. To znaczy w ogonek.
- tecz zjez : Po tęczy! Na dole wychodzi się w siedmiu kolorach.
? Co by było gorsze: skarpetki z galarety czy kapelusz z żaby?
- skarpet galaret : Skarpetki z galarety! Ćlap, ćlap, i każdy wie, że idziesz.
- kapelusz zab : Kapelusz z żaby! Mówisz „dzień dobry”, a on: kum!
? Gdyby panda mogła u was jeden dzień coś robić, co by to było?
- spa : Spać! Znacie mnie na wylot.
- jedz jesc gotow : Coś z jedzeniem! Zgłaszam się i już trzymam łyżkę.
- sprzat : Sprzątać! Hihihi, sprytnie. Zamiotę ogonkiem.
- baw : Bawić się! Przyniosę zajączka i śmieszne kapelusze.
- szkol lekcj : Do szkoły za ciebie! Oj, dostałbym uwagę za turlanie.
~ Ja nie umiem wybrać nawet między pierożkiem a pierożkiem!
~ Zajączek zawsze wybiera to drugie. Nawet gdy jest tylko pierwsze.
. Uff, ile wybierania! Aż mi się uszka zagrzały.
`;

/** Reakcje, które pasują do każdej zwykłej odpowiedzi. m: do ośmiu lat, d: od dziewięciu. */
export const OGOLNE = {
  m: ['Ooo, tego bym nie zgadł!', 'Hihihi, dobre!', 'No proszę! Aż mi uszka stanęły.', 'Ale czad!', 'O rany, naprawdę!', 'Ojej, super!', 'Ha! Zajączek też nastawił uszy.', 'Ooo! Już to sobie wyobrażam.', 'Aha! To ciekawe.', 'Fajnie to brzmi!', 'O, tego jeszcze nie słyszałem!', 'Hihihi! Podoba mi się to.', 'Ale historia!', 'Łał! Oczka mi się zrobiły jak spodki.', 'No, no! Nieźle.', 'O, teraz rozumiem!', 'Ojej, aż podskoczyłem na dywanie!', 'Świetnie! Zapisuję to na uszku.'],
  d: ['O, tego się nie spodziewałem!', 'Dobre!', 'No proszę, nieźle.', 'O, ciekawie!', 'Brzmi konkretnie.', 'Ha, dobre!', 'Okej, to robi wrażenie.', 'O, już to sobie wyobrażam.', 'Aha, teraz łapię.', 'Serio, fajna sprawa.', 'Tego jeszcze nie słyszałem.', 'Podoba mi się to.', 'Niezła historia!', 'O rany!', 'No, no.', 'Szacun!', 'To ma sens.', 'Dobra, tym mnie zaskakujesz.'],
};
/** Na samo „tak”, „no”, „fajnie”. */
export const POTAKUJE = { m: ['Hihihi, wiedziałem!', 'Super!', 'No pewnie!', 'O tak, tak!', 'Też tak myślę!', 'I bardzo dobrze!'], d: ['No i super.', 'Wiedziałem!', 'Pewnie!', 'Też tak myślę.', 'I dobrze!', 'No jasne.'] };
/** Na samo „nie” i „nie wiem”: lekko i bez dopytywania o to samo. */
export const ODPUSZCZA = { m: ['Nic nie szkodzi!', 'Spokojnie, nie trzeba wiedzieć!', 'Jasne, nie ma sprawy!', 'To nic!', 'W porządku!'], d: ['Spoko, nic nie szkodzi.', 'Jasne, nie ma sprawy.', 'Okej, luz.', 'W porządku.'] };
/** Zanim padnie „wolisz to czy tamto”. */
export const LEKKI = { m: ['To teraz coś śmiesznego!', 'Zmieniamy temat, hop!', 'To zagadka bez złej odpowiedzi!', 'Mam coś zwariowanego!'], d: ['To coś zupełnie innego.', 'Zmiana tematu.', 'Mam głupie pytanie, uwaga.', 'Coś lżejszego.'] };
/** Drugie „nie” z rzędu: zabawa do wyboru, bez dalszych pytań o to samo. */
export const ZABAWA = { m: ['To może się pobawimy? Wybierz coś, a ja nastawiam uszka!', 'Wystarczy gadania! Co powiesz na zabawę?'], d: ['Nie ciągnę za język. Wybierz coś, jeśli masz ochotę.', 'To zostawmy gadanie. Jest coś na liście, co by pasowało?'] };
/** Zdania bez pytania, które zostawiają dziecku miejsce. */
export const ZACHECA = { m: ['Opowiadaj!', 'Mów, mów!', 'Uszka czekają!', 'I co dalej, ciekaw jestem!'], d: ['Opowiadaj dalej.', 'Mów śmiało.', 'Słucham dalej.', 'Ciekaw jestem reszty.'] };
