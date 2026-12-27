// Najzwyklejsze sprawy dziecka: co zjadło, co dostało, gdzie było, co robi mama. Pandziczek mówi o TEJ rzeczy, a nie „mniam” do wszystkiego.
// Wiersz: nazwa | odmiany bez ogonków | obrazek | zdanie dla młodszych | zdanie dla starszych (puste: to samo co dla młodszych).
// Odmiany: „*” to dowolna końcówka, „_” to odstęp, „=Nazwa” to inna nazwa na głos („lego=Lego”). Nazwa z „-” na początku służy tylko nam, Pandziczek jej nie mówi.
// Zdanie ma pasować i do „zjadłam”, i do „lubię”, i do „dostałem”. Bez cyfr, bez form męskich i żeńskich, bez pytań: pytanie dokłada program. Każdy fakt musi być prawdziwy.
// Pilnują tego testy/codzienne.test.mjs. Kod: wspolne/codzienne.js.

/** Nie dopisuj tu grzybów, leków, syropów, alkoholu ani kawy dla dorosłych: o nich decyduje ochrona. */
export const JEDZENIE = `
Banan|banan*|🍌|Ma skórkę jak piżamkę, którą łatwo zdjąć.|Rośnie czubkiem do góry, a nie w dół. Dziwne, ale prawda.
Jabłko|jablko jablka jablek jabluszk* jabluszek|🍎|Chrupie tak głośno, że słychać aż w moich słuchaweczkach!|W całej Unii Europejskiej najwięcej jabłek zbiera Polska.
Gruszka|gruszk* gruszek|🍐|Bywa tak soczysta, że sok kapie po brodzie.|
Śliwka|sliwk* sliwek|🌳|W środku siedzi twarda pestka, więc uwaga na ząbki.|Po ususzeniu robi się słodka i pomarszczona.
Truskawki|truskawk* truskawek|🍓|Pesteczki noszą na wierzchu, jak biedronka kropki.|Dla botanika każda z tych maleńkich pesteczek to osobny owoc.
Maliny|malina maline maliny malin malink* malinek|🍓|Pasują na paluszki jak malutkie czapeczki.|Prosto z krzaka znikają najszybciej na świecie.
Borówki|borowk* borowek|🫐|Małe, okrągłe i granatowe jak wieczorne niebo.|
Jagody|jagody jagode jagod jagodk* jagodek|🫐|Po nich język robi się fioletowy!|Po nich język jest fioletowy, więc nikt nie ukryje, kto je zjadł.
Winogrona|winogron*|🍇|Dla maluchów dorośli kroją je wzdłuż na małe kawałki, tak jest bezpieczniej.|Po ususzeniu zmieniają się w rodzynki.
Arbuz|arbuz*|🍉|Ze skórki wychodzi wielki, zielony uśmiech.|To prawie sama woda, tylko słodka i w zielonym opakowaniu.
Melon|melon*|🍈|Pachnie latem już od progu.|
Mandarynka|mandaryn*|🍊|W środku ma gotowe cząstki, w sam raz do podzielenia się z kimś.|
Pomarańcza|pomarancza pomarancze pomaranczy pomarancz pomaranczk* pomaranczek|🍊|Kiedy się ją obiera, pachnie cały pokój.|
Kiwi|kiwi|🥝|Z wierzchu włochate jak ja, a w środku zielone.|Pochodzi z Chin, a nazwę dostało w Nowej Zelandii.
Ananas|ananas*|🍍|Nosi na głowie zieloną czuprynę.|Nie rośnie na drzewie, tylko nisko nad ziemią.
Mango|mango|🥭|W środku jest pomarańczowe jak zachód słońca.|
Cytryna|cytryn*|🍋|Taka kwaśna, że pyszczek sam się wykrzywia!|
Brzoskwinia|brzoskwin*|🍑|Ma skórkę miękką prawie jak moje futerko.|
Nektarynka|nektaryn*|🍑|To gładka siostra brzoskwini.|
Morela|morel*|🍑|Mała, pomarańczowa i pachnie słońcem.|
Czereśnie|czeresni*|🍒|Dwie na jednym ogonku to gotowe kolczyki. A pestki wypluwamy!|
Wiśnie|wisni*|🍒|To kwaśne siostry czereśni.|
Porzeczki|porzecz*|🍒|Małe kuleczki, a kwaśne, że ho, ho!|
Owoce|owoc owoce owocki owocow|🍇|Kolorowe witaminy prosto z drzewa albo z krzaka.|
Marchewka|marchew*|🥕|Zajączek z półki już nastawił uszka i prosi o kawałek.|Dawno temu marchewki bywały fioletowe.
Ogórek|ogorek ogorka ogorki ogorkow ogoreczek ogoreczk*|🥒|Chrup, chrup! Słychać go nawet za drzwiami.|To prawie sama woda w zielonym ubranku.
Pomidor|pomidor pomidora pomidory pomidorow pomidorek pomidork*|🍅|Czerwony i okrągły jak nos klauna.|Dla botanika to owoc, a dla kucharza warzywo.
Brokuł|brokul*|🥦|Wygląda jak małe drzewko dla dinozaura.|To, co zjadamy, to pąki kwiatów, które nie zdążyły się otworzyć.
Kalafior|kalafior*|🥦|Wygląda jak chmurka na talerzu.|
Kukurydza|kukurydz*|🌽|Ziarenka siedzą w rządkach jak widzowie w kinie.|
Groszek|groszek groszku|🫛|Te zielone kuleczki uwielbiają uciekać z widelca.|
Fasolka|fasolk* fasola fasole|🫘|Najlepsza z tartą bułeczką na wierzchu.|
Papryka|papryk*|🫑|Bywa czerwona, żółta i zielona, jak światła na skrzyżowaniu.|Czerwona ma więcej witaminy C niż pomarańcza.
Rzodkiewka|rzodkiewk* rzodkiewek|🥗|Mała, różowa i trochę szczypie w język.|
Szpinak|szpinak*|🥬|Zielony jak żabka, a dobry nawet z makaronem.|
Buraczki|buraczk* buraki buraka burak burakow|🥗|Są takie czerwone, że malują nawet talerz.|
Kapusta|kapust*|🥬|Ma tyle liści, jakby ubrała się na zimę.|
Dynia|dynia dynie dyni|🎃|Jest z niej zupa, ciasto, a czasem nawet lampion.|
Sałatka|salat* surowk*=Surówka|🥗|Tyle kolorów na jednym talerzu!|
Warzywa|warzywa warzywo warzyw warzywk*|🥕|Im więcej kolorów na talerzu, tym weselej w brzuszku.|Im więcej kolorów na talerzu, tym lepiej dla ciebie.
Ziemniaki|ziemniak* ziemniacz* kartofl* pyrki pyry|🥔|Rosną schowane pod ziemią jak skarb.|Przypłynęły do Europy z Ameryki Południowej.
Frytki|frytk* frytek|🍟|To ziemniaczki w przebraniu!|Zwykły ziemniak, a jaka kariera.
Placki|placek placki plackow placuszk* placuszek racuch*=Racuchy|🥞|Te chrupiące brzegi są najlepsze.|
Ryż|ryz ryzu ryzyk|🍚|Tyle ziarenek, że nikt ich nie policzy.|Dla mniej więcej połowy ludzi na świecie to codzienne jedzenie.
Kasza|kasza kasze kaszy kaszka kaszke kaszki kaszka_manna kaszke_manna|🥣|Po takiej miseczce jest siła na skakanie.|
Makaron|makaron* swiderki kokardki|🍝|Może być w rurki, w kokardki albo w muszelki.|Kształtów jest tyle, że Włosi mają na nie osobne nazwy.
Spaghetti|spaghetti|🍝|Siorb, i nitka znika! A sos zostaje na nosku.|Nawijanie na widelec to osobna dyscyplina sportu.
Pizza|pizza pizze pizzy pizzunia pizzunie|🍕|Najlepszy jest ten ser, co ciągnie się i ciągnie.|Przyjechała z Włoch i podbiła cały świat.
Hamburger|hamburger* burger*=Burger cheeseburger*=Cheeseburger|🍔|Bułka siedzi na nim jak wielki kapelusz.|
Kebab|kebab*|🥙|Ja po takim jedzeniu mam sos nawet na uszkach.|
Hot dog|hot_dog* hotdog*|🌭|To parówka, która śpi w bułce jak w śpiworku.|
Zapiekanka|zapiekank* zapiekanek|🥖|Bułka chrupie, a ser się ciągnie. Pycha!|
Tortilla|tortill* wrap wrapa wrapy|🌯|Wszystko zawinięte jak w kocyk.|
Naleśniki|nalesnik*|🥞|To kocyki, w które można zawinąć serek albo dżem.|Podrzucanie jest najtrudniejsze. Mój ostatni przykleił się do lampy.
Gofry|gofr*|🧇|Mają kieszonki, w których chowa się bita śmietana.|
Pierogi|pierog* pierozk* pierozek|🥟|To moje ulubione danie! Aż mi uszka podskoczyły.|Moje ulubione danie. Jeszcze nigdy nie udało mi się zjeść tylko jednego.
Kopytka|kopytk* kopytek|🥟|Żaden konik ich nie zgubił, to ziemniaczki!|
Kluski|klusk* klusek kluseczk* kluseczek|🍲|Te śląskie mają w środku dołek, a w dołku siedzi sos.|
Leniwe|leniwe|🥟|Nazywają się tak, bo nikt nie musi ich lepić. Hihihi!|
Knedle|knedl*|🥟|W środku czeka śliwka jak niespodzianka.|
Gołąbki|golabki golabka golabkow|🥬|To nie ptaszki, tylko kapusta z niespodzianką w środku.|
Zupa pomidorowa|pomidorowa pomidorowke pomidorowej zupa_pomidorowa zupe_pomidorowa zupke_pomidorowa zupy_pomidorowej|🍅|Jedni jedzą ją z ryżem, inni z makaronem, a ja z nosem w talerzu.|Z ryżem czy z makaronem, o to spierają się całe rodziny.
Zupa ogórkowa|ogorkowa ogorkowej zupa_ogorkowa zupe_ogorkowa zupy_ogorkowej|🥒|Trochę kwaśna i od razu stawia na łapki.|
Rosół|rosol*|🍲|Makaron zawsze ucieka mi z łyżki!|W wielu domach pachnie nim niedziela.
Barszcz|barszcz*|🍲|Rozgrzewa od środka jak mały kaloryferek.|
Żurek|zurek zurku|🍲|Jajko pływa w nim jak mała łódeczka.|
Uszka|uszka uszek|🥟|Są mniejsze od moich, za to z pysznym środkiem.|
Zupa|zupa zupe zupy zupk* krupnik*=Krupnik kapusniak*=Kapuśniak zupa_mleczna zupe_mleczna zupa_z_makaronem zupe_z_makaronem zupa_brokulowa zupe_brokulowa zupa_kalafiorowa zupe_kalafiorowa zupa_jarzynowa zupe_jarzynowa zupa_fasolowa zupe_fasolowa zupa_grochowa zupe_grochowa zupa_szczawiowa zupe_szczawiowa zupa_ziemniaczana zupe_ziemniaczana|🍲|Rozgrzewa od środka jak mały kaloryferek.|Najlepsze ogrzewanie centralne, jakie wymyślono.
Bigos|bigos*|🍲|Gotuje się go bardzo długo i cierpliwie.|Podobno najlepszy jest dopiero po kilku dniach.
Jajko|jajko jajka jajek jajeczko jajeczka jajo jajko_sadzone jajka_sadzone jajko_na_miekko jajka_na_miekko jajko_na_twardo jajka_na_twardo|🥚|Może być na miękko, na twardo albo sadzone jak małe słoneczko.|
Jajecznica|jajeczni*|🍳|Żółta i puchata, jak słoneczko na talerzu.|
Omlet|omlet*|🍳|To placek z jajek, puchaty jak poduszka.|
Kanapka|kanapk* kanapek kanapecz*|🥪|Chlebek to materac, a serek albo szynka to kołderka.|Najlepszy wynalazek na głód między lekcjami.
Chleb|chleb*|🍞|Chrupiąca piętka znika zawsze pierwsza.|
Bułka|bulka bulke bulki bulek buleczk* buleczek kajzerk*|🥖|Ciepła pachnie w całym domku.|
Masło|maslo masla maslem|🧈|Na ciepłym toście znika w trzy sekundy.|
Tost|tost tosta tosty tostow tostem tostami tosciki|🍞|Chrup! I okruszki są już wszędzie.|
Rogalik|rogal* croissant*|🥐|Zwinięty jak śpiący kotek.|
Drożdżówka|drozdzowk*|🥐|Na wierzchu kruszonka, a w środku niespodzianka.|
Dżem|dzem dzemu dzemem konfitur*|🍓|U mnie zawsze ląduje na futerku.|
Miód|miod miodu miodem miodek miodku|🍯|Pszczoły napracowały się nad każdą łyżeczką.|Na jeden słoik pszczoły muszą odwiedzić miliony kwiatów.
Krem czekoladowy|nutell* krem_czekoladowy|🍫|Zostawia pod nosem brązowe wąsy.|
Ser|ser sera sery serek serka serki serkow|🧀|Myszki by ci zazdrościły.|Dziury robią w nim bąbelki gazu, a nie myszy.
Twaróg|twarog twarogu twarozek twarozk*|🧀|Biały i miękki jak świeży śnieg.|
Szynka|szynk* szyneczk*|🥪|Na kanapce leży jak różowa kołderka.|
Kiełbaska|kielbas*|🌭|Z ogniska smakuje najlepiej na świecie.|
Kabanosy|kabanos*|🌭|Cienkie jak patyczki, a najsmaczniejsze, gdy gryzie się je powolutku.|
Parówki|parowk* parowek|🌭|Z keczupem tworzą dobraną parę. Dla maluchów dorośli kroją je na małe kawałki.|
Kotlet|kotle* schabow* mielon* sznyc*|🍖|Ta panierka robi: chrup, chrup!|
Kurczak|kurczak* kurczacz* udko skrzydelka|🍗|Do tego ziemniaczki i brzuszek śpiewa.|
Nuggetsy|nuggets* nugget* nagets*|🍗|Chrupiące kąski w złotej panierce.|
Klopsiki|klops* pulpe*=Pulpety|🍲|Pływają w sosie jak małe piłeczki.|
Gulasz|gulasz*|🍲|Im dłużej się gotuje, tym jest pyszniejszy.|
Mięsko|mieso miesa miesko mieska indyk* pieczen|🍖|Po takim obiedzie jest siła na podwórko.|
Ryba|ryba rybe ryby rybk* lososia dorsza tunczyka karp karpia|🐟|Rybę je się powolutku, bo w środku mogą czaić się ości.|
Paluszki rybne|paluszki_rybne paluszkow_rybnych paluszka_rybnego|🐟|To rybka w chrupiącym płaszczyku.|
Sushi|sushi|🍣|Małe ruloniki z ryżu, kolorowe jak cukierki.|W Japonii niektóre kawałki je się po prostu palcami.
Lazania|lazani* lasagn*|🍝|Warstwa na warstwie, jak w wieżowcu.|
Płatki|platki platkow musli=Musli corn_flakes|🥣|Chrup, chrup, a na koniec zostaje słodkie mleczko.|
Owsianka|owsiank*|🥣|Ciepła miseczka i jest siła na cały ranek.|
Jogurt|jogurt* danio danonk*=Jogurcik|🥛|Najlepszy jest ten z samego dna kubeczka.|
Budyń|budyn*|🍮|Ciepły i gładki, aż chce się wylizać miseczkę.|
Kisiel|kisiel*|🍮|Gęsty, słodki i wesoło się ciągnie.|
Galaretka|galaretk* galaretek|🍮|Trzęsie się zupełnie jak mój brzuszek!|
Lody|lody loda lodow lodziki lodzika galke_lodow galki_lodow|🍦|Brrr, zimne w język! Trzeba lizać szybko, zanim uciekną.|Najtrudniej wybrać tylko jeden smak.
Tort|tort tortu torty tortem torcik*|🎂|Każdy kawałek smakuje świętem!|
Ciasto|ciasto ciasta ciastem keks*=Keks|🍰|Kiedy się piecze, nosek sam idzie do kuchni.|
Ciastka|ciastk* ciacho ciacha ciasteczk* ciasteczek herbatnik*=Herbatniki biszkopt*=Biszkopty|🍪|Okruszki zawsze zostają mi na brzuszku.|
Sernik|sernik*|🍰|Jedni rodzynki lubią, a inni wydłubują.|
Szarlotka|szarlot* jablecznik*|🥧|Ciepłe jabłuszka pod kruszonką, pycha!|
Makowiec|makowiec makowca|🍰|W środku jest zawinięty jak ślimaczek.|
Pierniki|piernik* pierniczk* pierniczek|🍪|Pachną cynamonem i świętami.|
Pączek|paczek paczka paczki paczkow paczusi*|🍩|W środku siedzi dżem i czeka na pierwszy kęs.|
Babeczka|babeczk* babeczek muffin*=Muffinka mufin*=Muffinka cupcake*|🧁|To małe ciastko w papierowej spódniczce.|
Czekolada|czekolada czekolade czekolady czekoladk* kinder|🍫|Rozpływa się w buzi. A wieczorem ząbki proszą o szczoteczkę.|Robi się ją z ziaren kakaowca, który lubi gorące kraje.
Batonik|baton batona batony batonik*|🍫|Papierek zaszeleści i już wszyscy wiedzą.|
Jajko niespodzianka|kinder_jajk* jajko_niespodziank* jajko_z_niespodzianka kinder_niespodziank*|🥚|Najpierw czekolada, a potem tajemnica ze środka!|
Cukierki|cukierek cukierka cukierki cukierkow cukierecz* landryn*=Landrynki krowki=Krówki krowke=Krówki krowek=Krówki|🍬|Słodka sprawa! Wieczorem ząbki proszą o porządne mycie.|
Żelki|zelk* zelek|🍬|Ciągną się i kleją do ząbków, więc wieczorem szczoteczka ma co robić.|
Lizak|lizak*|🍭|Po nim język robi się kolorowy! Liżemy na siedząco, nigdy w biegu.|
Guma do żucia|gume guma_do_zucia gume_do_zucia|🫧|Tylko żujemy, nigdy nie połykamy, a potem do papierka i do kosza.|
Wata cukrowa|wata_cukrowa wate_cukrowa waty_cukrowej|🍭|Wygląda jak chmurka, a znika szybciej niż chmurka.|To po prostu cukier rozwinięty w cieniutkie nitki.
Słodycze|slodycze slodyczy slodkosci|🍬|Słodkie smakuje najlepiej, gdy jest tylko od czasu do czasu.|
Chipsy|chips* czips*|🥔|Chrupią wesoło, ale na co dzień lepsze jest jabłuszko.|Chrupią świetnie, ale na co dzień jabłko wygrywa.
Chrupki|chrupki chrupek chrupka chrupeczk*|🌽|Leciutkie jak piórko i robią: chrup!|
Popcorn|popcorn*|🍿|To kukurydza, która podskoczyła z radości! Jemy na siedząco i po troszeczku.|W ziarnku jest odrobinka wody. Kiedy się zagrzeje, robi bum.
Orzeszki|orzesz* orzech* migdal*=Migdały|🌰|Wiewiórka schowałaby połowę na zimę. Dla maluchów dorośli je mielą.|
Rodzynki|rodzyn*|🍇|To winogrona, które długo suszyły się na słońcu.|
Paluszki|paluszk*|🥨|Wyglądają trochę jak bambus. Chrup!|
Precel|precel* precle precla precli|🥨|Zaplątał się w supełek i tak już zostało.|
Obwarzanek|obwarzan*|🥨|Kółko z dziurką, w sam raz na jeden palec.|Najsłynniejsze piecze się w Krakowie.
Krakersy|krakers*|🍪|Słone, chrupiące i nigdy nie kończy się na jednym.|
Wafelek|wafel wafelk* wafle wafla wafelek andrut* princess*|🧇|Chrup, i już go nie ma!|
Keczup|keczup* ketchup*|🍅|Do frytek, do parówek i niestety do koszulki.|
Śniadanie|sniadani* sniadanko|🍳|Rozkręca cały dzień.|
Obiad|obiad*|🍽️|Po nim jest siła na zabawę.|
Kolacja|kolacj*|🍽️|Po niej ząbki, piżamka i można ziewać.|Po niej nawet lekcje wyglądają spokojniej.
Podwieczorek|podwieczor*|🍪|Coś małego, w sam raz między obiadem a kolacją.|
Deser|deser*|🍨|Dla niego w brzuszku zawsze jest osobna szufladka.|
`;

export const PICIE = `
Woda|woda wode wody mineralna wode_mineralna wode_z_cytryna wode_z_sokiem|💧|Gul, gul, gul! To najlepsze picie na świecie.|Bez niej ani głowa, ani mięśnie nie pracują dobrze.
Sok|sok soku soki soczek soczk* kubus kubusia kubusie|🧃|To owoce w szklance, wystarczy słomka.|
Mleko|mleko mleka mleczko mleczka|🥛|Zostawia pod nosem białe wąsy!|
Kakao|kakao kakaa kakauko|☕|Ciepłe, słodkie i robi brązowe wąsy.|
Herbata|herbata herbate herbaty herbatk* herbatek|🍵|Najpierw trzeba podmuchać, bo bywa gorąca.|
Kompot|kompot*|🥤|Owoce z samego dna smakują najlepiej.|
Lemoniada|lemoniad*|🍋|Słodko i kwaśno, wszystko naraz!|
Bąbelki|cola cole coli kola kole coca_cole coca_cola coca_coli cocacol* pepsi fanta fante fanty sprite sprita sprajt* oranzad*|🥤|Łaskoczą w nosek! A na co dzień najlepsza jest zwykła woda.|Szczypią w nos, a na co dzień i tak wygrywa woda.
Koktajl|koktajl* szejk* shake* smoothie milkshake*|🥤|Owoce kręcą się w nim jak na karuzeli.|
Gorąca czekolada|goraca_czekolada goraca_czekolade goracej_czekolady|☕|Rozgrzewa nawet uszka. Tylko najpierw trzeba podmuchać.|
Kawa zbożowa|kawa_zbozowa kawe_zbozowa kawy_zbozowej inka inke|☕|Pachnie poważnie, a jest zrobiona ze zboża.|
Picie|picie picia|🥤|Łyk za łykiem i od razu lepiej.|
Jogurt pitny|jogurt_pitny jogurtu_pitnego actimel*|🥛|To jedzenie, które udaje picie. Hihihi!|
`;

/** Rzeczy, które dziecko ma, dostało, lubi albo o których marzy. Bez noży, zapałek, petard, scyzoryków i broni. */
export const RZECZY = `
Rower|rower rowerek rowera roweru rowerem rowerki rowerkiem rowerku|🚲|Dzyń, dzyń! Kask na głowę i w drogę.|Kask na głowę i w drogę.
Hulajnoga|hulajnog*|🛴|Jedna noga jedzie, a druga się odpycha. Kask na głowę!|Kask na głowę i jazda. A na elektrycznej można jeździć dopiero od trzynastu lat.
Rolki|rolki rolek rolkami wrotk*=Wrotki|🛼|To buty z kółkami! Kask, ochraniacze i jazda.|Kask, ochraniacze i można szaleć.
Deskorolka|deskorol*|🛹|Kask i ochraniacze, a potem powolutku do przodu.|Najpierw kask i ochraniacze, potem triki.
Łyżwy|lyzw* lyzew|⛸️|Suną jak po maśle! Jeździmy na lodowisku, nigdy na stawie ani na jeziorze.|
Narty|nart narty nartami snowboard*=Snowboard|⛷️|Szuuu, z górki na pazurki! Tylko w kasku.|
Sanki|sank* sanek|🛷|Szuuu z górki! Szkoda, że same nie wjeżdżają z powrotem.|
Piłka|pilka pilke pilki pilek pileczk*|⚽|Kop, hop, i już się turla!|Wystarczy jedna i od razu znajdzie się drużyna.
Lalka|lalk* lalek lala lale barbie=Barbie|👸|Na pewno lubi, kiedy ktoś ją czesze.|
Miś|mis misia misie misiem misiow misiek misio misiu|🧸|Misie świetnie się tulą. Prawie tak dobrze jak pandy!|
Panda|panda pande pandy pluszowa_panda pluszowa_pande|🐼|Ojej, ktoś z mojej rodziny! Pomachaj ode mnie łapką.|O, ktoś z mojej rodziny. Pozdrów ode mnie.
Pluszak|pluszak* maskotk* maskotek przytulank* przytulanek|🧸|Taki mięciutki przyjaciel zawsze czeka na tulenie.|
Jednorożec|jednoroz*|🦄|Ma róg jak wafelek od lodów i mnóstwo blasku.|
Smok|smok smoka smoki|🐲|Mam nadzieję, że zionie tylko łaskotkami.|
Dinozaur|dinozaur*|🦕|Wrrr! Mam nadzieję, że lubi pandy.|
Klocki|klock* klocek lego=Lego|🧱|Można z nich zbudować wszystko, a potem wszystko inaczej.|
Puzzle|puzzl* ukladank*=Układanka|🧩|Najpierw rogi i brzegi, a potem środek.|
Autko|autko autka autek autkiem autkami resorak*|🚗|Brum, brum! Po dywanie jeździ się najlepiej.|
Zdalnie sterowane auto|zdalnie_sterowane_auto zdalnie_sterowany_samochod auto_na_pilota samochod_na_pilota auto_zdalnie_sterowane samochod_zdalnie_sterowany|🚗|Trzymasz pilota, a auto słucha jak zaczarowane.|
Kolejka|kolejke kolejka kolejki ciuchci*=Ciuchcia|🚂|Ciuch, ciuch, ciuch! Proszę wsiadać!|
Koparka|kopark* koparek|🚜|Brrrum! Kopie, kopie i nigdy nie marudzi.|
Traktor|traktor*|🚜|Pyr, pyr, pyr! Pociągnie wszystko, co się do niego przyczepi.|
Ciężarówka|ciezarowk* wywrotk*=Wywrotka|🚚|Brrrum! Wozi rzeczy, których nikt by nie uniósł.|
Samolot|samolot samoloty samolotu samolocik* helikopter*=Helikopter|✈️|Wziuuu, już startuje z dywanu!|
Robot|robot robota roboty robocik*|🤖|Bip, bip, bip! To po robociemu: dzień dobry.|
Dron|dron drona drony|🛸|Bzzz! Latamy tylko razem z kimś dorosłym.|Bzzz! Przed startem sprawdź z kimś dorosłym, gdzie wolno latać.
Latawiec|latawiec latawca latawce|🪁|Łapie wiatr i tańczy pod chmurami. Byle daleko od drutów!|
Gra planszowa|gra_planszowa gre_planszowa planszowk* gry_planszowe chinczyk* warcaby=Warcaby szachy=Szachy|🎲|Wygrana cieszy, a przegrana też liczy się do zabawy.|
Karty|karty kart karty_do_gry uno=Uno|🃏|Trzymaj je blisko brzuszka, żeby nikt nie podejrzał.|
Kredki|kredk* kredek|🖍️|Same rysować nie umieją, czekają na twoją rękę.|
Farby|farby farbki farb farbek akwarele=Akwarele|🎨|Z żółtej i niebieskiej zrobi się zielona.|
Pisaki|pisak* mazak*=Mazaki flamaster=Flamastry flamastr*=Flamastry|🖍️|Zakrętka klik, żeby nie wyschły.|
Ołówek|olow* dlugopis*=Długopis|✏️|Mały, a zmieści w sobie całą historię.|
Zeszyt|zeszyt*|📓|Pierwsza kartka zawsze wychodzi najładniej.|
Kolorowanka|kolorowank* kolorowanek|🖍️|Czeka już tylko na kolory i na ciebie.|
Plastelina|plastelin* ciastolin*=Ciastolina modelin*=Modelina glina=Glina gline=Glina|🎨|Da się z niej ulepić nawet pandę.|
Glutek|slime=Slime slima=Slime slajm*=Slime glutek glutka gluta|🫧|Ciągnie się i bulgocze. Fuj i fajnie naraz!|
Naklejki|naklejk* naklejek|⭐|Mnie zawsze przyklejają się do futerka.|
Pieczątki|pieczatk* pieczatek stempel*=Stemple stemple=Stemple|⭐|Stuk, i rysunek gotowy!|
Tablica|tablica tablice|🖍️|Można rysować, zmazać i zacząć od nowa.|
Książka|ksiazk* ksiazek ksiazecz* komiks*=Komiks|📖|W środku mieszka cała historia. Wystarczy otworzyć.|
Klucze|klucz* kluczyk*|🔑|Najlepiej śpią na swoim haczyku.|
Okulary|okular*|👓|Świat robi się w nich wyraźny jak na obrazku.|
Zegarek|zegar zegara zegarek zegark*|⌚|Tik, tak! Teraz wiadomo, kiedy pora na pierożki.|
Latarka|latark* latarek|🔦|Światło na ścianę i z rączek robią się cienie zwierzątek.|Latarka, ściana i dwie ręce, i już jest teatr cieni.
Akwarium|akwarium|🐠|Można patrzeć i patrzeć, a rybki nigdy się nie spieszą.|
Lupa|lupa lupe lupy|🔍|Mrówka pod lupą wygląda jak smok! A słońca lupą nie łapiemy, bo parzy.|
Lornetka|lornetk*|🔭|To, co daleko, robi się blisko. Tylko nigdy nie patrz przez nią na słońce.|
Teleskop|teleskop* lunet*=Luneta|🔭|Widać przez to dziury na Księżycu, czyli kratery. Nigdy nie patrzymy przez to na słońce!|Widać przez to kratery na Księżycu. Ale nigdy nie patrz przez to na słońce.
Mikroskop|mikroskop*|🔬|Widać w nim rzeczy za małe dla samych oczu.|
Kompas|kompas*|🧭|Jego igła zawsze szuka północy.|
Magnes|magnes*|🧲|Łapie spinacze, a papieru nie rusza. I nigdy do buzi!|Łapie spinacze, a papieru nie rusza. Małe magnesy trzymaj z dala od buzi.
Różdżka|rozdzk* rozdzek|🪄|Hokus-pokus! Sprawdź, czy mam jeszcze uszka.|Hokus-pokus! Oby zadziałała na sprzątanie pokoju.
Zestaw lekarza|zestaw_lekarza zestaw_lekarski zestaw_doktora|🩺|Proszę posłuchać mojego brzuszka, znowu burczy.|
Wiaderko|wiaderk* lopatk*=Łopatka foremk*=Foremki|🏖️|Zaraz stanie tu zamek z piasku.|
Plecak|plecak plecaka plecaki plecaczek plecaczk* tornister=Tornister|🎒|Zmieści się w nim śniadanie i pół pokoju.|
Piórnik|piornik*|✏️|Kredki mają w nim swoje małe łóżeczka.|
Namiot|namiot*|⛺|Można w nim zrobić wyprawę, nawet na dywanie.|
Trampolina|trampolin*|🤸|Boing, boing! Skaczemy pojedynczo, tak jest bezpieczniej.|Skaczemy pojedynczo, bez salt i gdy patrzy ktoś dorosły.
Huśtawka|hustawk* hustawek|🎠|W górę, w dół, aż futerko szumi!|
Zjeżdżalnia|zjezdzaln*|🎢|Ziuuu, i od razu jeszcze raz!|
Konik na biegunach|konik_na_biegunach konika_na_biegunach|🐴|Patataj w miejscu, a podróż jest daleka.|
Gitara|gitar* ukulele=Ukulele|🎸|Brzdęk, brzdęk! W strunach mieszka mnóstwo piosenek.|
Pianino|pianin* keyboard*=Keyboard organki=Organki organy=Organy|🎹|Białe klawisze, czarne klawisze i gotowa melodia.|
Bębenek|beben beben* bebenk* perkusj*=Perkusja cymbalk*=Cymbałki|🥁|Bum, bum, bum! Zupełnie jak mój brzuszek.|
Flet|flet fletu fletem|🎶|Dmuchasz, zatykasz dziurki i już gra.|
Skrzypce|skrzypc* skrzypiec|🎻|Smyczek jeździ po strunach i robi się muzyka.|
Mikrofon|mikrofon*|🎤|Raz, dwa, próba mikrofonu!|
Gwizdek|gwizdek gwizdka gwizdki|📢|Fiuuu! Cały dom już wie.|
Słuchawki|sluchawk* sluchawek|🎧|Zupełnie jak ja! Tylko nie za głośno, uszy są delikatne.|
Tablet|tablet tablety tabletu tablecik telefon=Telefon telefony=Telefon telefonu=Telefon smartfon*=Telefon komorke=Telefon konsol*=Konsola playstation=Konsola xbox=Konsola nintendo=Konsola komputer=Komputer komputera=Komputer laptop*=Laptop telewizor*=Telewizor|📱|Oczka lubią potem popatrzeć daleko przez okno.|Po ekranie oczy lubią popatrzeć przez chwilę daleko za okno.
Kurtka|kurtk* plaszcz*=Płaszcz kombinezon*=Kombinezon|🧥|To taki przenośny domek na zimno.|
Buty|buty butow bucik* trampki=Trampki adidasy kozaki=Kozaki sandaly=Sandały|👟|Tup, tup! Nowe same chcą biegać.|Nowe same chcą biegać.
Kalosze|kalosz* gumiak*=Gumiaki|👢|W takich butach każda kałuża jest twoja!|
Czapka|czapk* czapecz* czapek|🧢|Uszka mówią: dziękuję!|
Rękawiczki|rekawicz*|🧤|Każdy paluszek ma w nich swój śpiworek.|
Szalik|szalik* komin=Komin|🧣|Szyja mówi: ale ciepło!|
Sukienka|sukienk* sukienek suknia suknie spodnic*=Spódniczka|👗|Zakręć się, niech zawiruje!|
Spodnie|spodnie spodni dresy=Dresy leginsy=Leginsy getry=Getry|👖|Najważniejsze, żeby była kieszeń na skarby.|
Bluza|bluza bluze bluzy bluzk*=Bluzka sweter=Sweter swetr*=Sweter koszulk*=Koszulka koszula=Koszula koszule=Koszula|👕|Mięciutko i ciepło, prawie jak w futerku.|
Piżama|pizam*|🌙|Miękka i gotowa na dobre sny.|
Skarpetki|skarpet*|🧦|W praniu zawsze znika jedna do pary.|
Kapcie|kapci* papucie laczki|🥿|Stópki w nich nie marzną.|
Kolczyki|kolczyk* bransolet*=Bransoletka naszyjnik*=Naszyjnik pierscion*=Pierścionek korale=Korale koraliki=Koraliki koralikow=Koraliki|💍|Ile blasku! Zupełnie jak małe gwiazdki.|
Korona|korona korone koronk* diadem*=Diadem|👑|Kłaniam się do samej ziemi, aż mi słuchaweczki spadły!|
Kostium|kostium* stroj=Strój przebranie=Przebranie|🎭|Od razu wiadomo, kim dziś jesteś.|
Parasol|parasol*|☂️|Deszcz stuka w niego jak w bębenek.|
Łóżko|lozko lozka lozeczko|🛏️|Im większe, tym więcej misiów się zmieści.|
Biurko|biurko biurka|🪑|Jest gdzie rysować i gdzie trzymać skarby.|
Kocyk|kocyk* koc koca kolderk*=Kołderka|🛏️|Lubię owinąć się po same uszy, jak naleśnik.|
Poduszka|podusz* jasiek=Jasiek|🛏️|Najlepsza jest ta chłodna strona.|
Lampka|lampka lampke lampki lampek|💡|Małe światełko, a ciemność od razu robi się milsza.|
Kuchenka dla lalek|kuchenk*_dla_lal*|🍳|Zupa z klocków już się gotuje!|
Kuchenka|kuchenk*|🍳|Poproszę jednego pierożka na niby!|
Domek dla lalek|domek_dla_lal* domku_dla_lal*|🏠|Lalki mają gdzie zaprosić gości.|
Wózek dla lalek|wozek_dla_lal* wozka_dla_lal*|👶|Lalki bardzo lubią spacery.|
Skakanka|skakank*|🤸|Hop, hop, hop, i serduszko stuka jak bębenek.|Hop, hop, i serce bije jak bębenek.
Bańki mydlane|banki banki_mydlane baniek baniek_mydlanych|🫧|Lecą, lecą i… pyk!|
Balon|balon balona balony balonik* balonow|🎈|Leciutki! Dmucha go dorosły, a pęknięty od razu ląduje w koszu.|
Figurki|figurk* figurek zolnierzyk*=Żołnierzyki pokemon*=Pokemony karty_pokemon=Pokemony|🧸|Można z nich ustawić całe miasteczko.|
Skarbonka|skarbonk*|🐷|Grosik do grosika i uzbiera się na coś dużego.|
Nożyczki|nozyczk* nozyczek|✂️|Tną papier, a włosów i ubranek nie ruszamy. Hihihi!|Papier tak, własna grzywka lepiej nie.
Klej|klej kleju kleje|📄|Klei kartki, a czasem też paluszki.|
Kask|kask kasku kaski|🚲|To najlepszy przyjaciel głowy.|
Bilet|bilet bilety bilecik*|🎟️|Mała kartka, a za nią wielka wyprawa.|
Choinka|choink* choinek|🎄|Byle nie zaplątać się w światełka. Mnie się to raz udało!|Byle nie zaplątać się w światełka. Mam w tym doświadczenie.
Kalendarz adwentowy|kalendarz_adwentowy kalendarza_adwentowego|📅|Jedno okienko dziennie, to najtrudniejsza zasada na świecie.|
Zabawka|zabawka zabawke zabawki zabawek|🧸|Najlepsza jest taka, którą można bawić się na sto sposobów.|
Muszelka|muszel* muszl*|🐚|Przyłóż ją do ucha, szumi jak morze.|
Kasztany|kasztan* zoledz*=Żołędzie|🌰|Razem z patyczkami zmieniają się w ludziki.|
Szyszka|szyszk* szyszek|🌲|Wiewiórki wyjadają z szyszek nasionka.|
Listki|lisc lisci liscie listek listk*|🍁|Kolorowe można zasuszyć w grubej książce.|
Patyk|patyk* kijek kijka|🪵|To miecz, różdżka i wędka naraz. Tylko z daleka od oczu!|
Kamyk|kamien kamienia kamienie kamyk* kamyczk* kamyczek|💎|Każdy jest inny. Niektóre mają miliony lat!|
Piórko|piorko piorka|🪶|Jakiś ptaszek je zgubił i poleciał dalej.|
Kwiatek|kwiat kwiata kwiatek kwiatk* kwiaty kwiatow kwiatuszk* roza=Róża roze=Róża rozyczk*=Różyczka tulipan*=Tulipan stokrotk*=Stokrotka bukiet*=Bukiet|🌷|Od razu robi się ładniej i pachnie.|
`;

/** Zwierzątka w domu i te, które dziecko spotkało. */
export const ZWIERZAKI = `
Rybki|rybki rybke rybka rybek rybkami|🐠|Pływają cichutko, a ogonki falują im jak wstążki.|
Chomik|chomik* chomicz*|🐹|W nocy biega w kółku, a w dzień śpi.|
Kotek|kot kota kotem kotek kotka kotke kotkiem kociak* kociatko koty kotki kotkow|🐱|Mruczy jak malutki traktorek.|
Piesek|pies psa psem piesek pieska pieskiem pieski psy szczeniak* szczeniacz* suczk* pieskow|🐶|Merda ogonkiem szybciej, niż ja mrugam.|
Królik|krolik* krolicz*|🐰|Uszy ma jeszcze dłuższe od moich!|
Świnka morska|swinke_morska swinka_morska swinki_morskie|🐹|Ani świnka, ani z morza. Zmyłka! Hihihi!|Ani świnka, ani z morza. Ktoś się pomylił przy nazwie.
Papuga|papug* papuz*|🦜|Kolorowa gaduła! Dogadalibyśmy się.|
Żółw|zolw*|🐢|Nigdzie się nie spieszy i dobrze mu z tym.|
Konik|kon konia konie koniem konik* kucyk*=Kucyk|🐴|Patataj, patataj! Nos ma mięciutki jak poduszka.|
Motyl|motyl*|🦋|Skrzydełka ma delikatne, więc najlepiej patrzeć i nie dotykać.|Jego skrzydła pokrywają maleńkie łuseczki, dlatego lepiej ich nie dotykać.
Biedronka|biedronk* biedronek|🐞|Biedroneczko, leć do nieba, przynieś mi kawałek chleba!|Jest pożyteczna: zjada mszyce, które szkodzą roślinom.
Ślimak|slimak* slimacz*|🐌|Cały domek nosi na plecach!|
Wiewiórka|wiewior*|🐿️|Szybka, zwinna i zawsze czymś zajęta.|
Ptaszek|ptak* ptasz* wrobel*=Wróbel wrobl*=Wróbel sikork*=Sikorka|🐦|Ćwir, ćwir! To pewnie po ptasiemu: dzień dobry.|
Gołąb|golab golebi* golebie|🐦|Gruchu, gruchu! Idzie i kiwa główką, jakby się ze wszystkim zgadzał.|
Wrona|wron* srok*=Sroka|🐦|To bardzo mądre ptaki, naprawdę sprytne.|
Jeż|jez jeza jeze jezyka jezow|🦔|Kłuje, więc podziwiamy z daleka.|
Żaba|zaba zabe zaby zabk* zabek ropuch*=Ropucha|🐸|Kum, kum! Skacze lepiej ode mnie, dlatego nie łapiemy jej do rąk.|
Bocian|bocian*|🐦|Zamiast śpiewać, klekocze dziobem.|
Sarna|sarn* sarenk* jelen=Jeleń jelenia=Jeleń jelenie=Jeleń los=Łoś losia=Łoś|🦌|Ciii! Patrzymy cichutko i z daleka, nigdy nie podchodzimy.|
Lis|lis lisa lisy lisk* lisek|🦊|Ruda kita i sprytne oczka. Patrzymy tylko z daleka, nawet gdy lis sam podchodzi.|
Dzik|dzik*|🐗|Piękny, ale z daleka! Od dzika odchodzimy powoli i spokojnie.|
Zając|zajac zajaca zajace zajacz*|🐰|Kica tak szybko, że widać tylko uszy.|
Mrówki|mrowk* mrowek|🐜|Małe, a dźwigają rzeczy cięższe od siebie.|
Pająk|pajak* pajacz*|🕷️|Jego nitka jest cieńsza niż włos.|
Pszczoła|pszczol* trzmiel*=Trzmiel|🐝|Nie machamy łapkami, a zaraz poleci dalej.|
Kaczki|kaczk* kaczek kaczusz*|🦆|Kwa, kwa! Zamiast chleba wolą ziarno.|
Łabędź|labedz* labedzi*|🦢|Piękny, ale lubi spokój, więc patrzymy z daleka.|
Krowa|krow* cielak*=Cielak cielacz*=Cielaczek|🐮|Muuu! Ma wielkie oczy i jeszcze większy język.|
Kury|kura kure kury kurke kurki|🐔|Ko, ko, ko! Cały dzień grzebią i mają o czym gadać.|
Kogut|kogut*|🐓|Kukuryku! Najlepszy budzik na wsi.|
Kurczaczki|kurczaczk* kurczaczek|🐤|Pi, pi, pi! Żółte kuleczki na dwóch nóżkach.|
Owieczka|owc* owiecz* baran*=Baranek|🐑|Beee! Futerko ma prawie jak moje.|
Koza|koza koze kozy kozk*=Kózka koziolk*=Koziołek|🐐|Meee! Wejdzie wszędzie, nawet na płot.|
`;

/** Miejsca: każda odmiana razem z „w”, „na”, „do”, „z”. Piwnicy, strychu, łazienki, garażu i balkonu tu nie ma celowo. */
export const MIEJSCA = `
Park|w_parku do_parku z_parku po_parku|🌳|Drzewa, ławki i pewnie jakaś wiewiórka.|
Plac zabaw|na_placu_zabaw na_plac_zabaw z_placu_zabaw|🎠|Huśtawka, zjeżdżalnia i od nowa!|
Basen|na_basen na_basenie z_basenu w_aquaparku=Aquapark do_aquaparku=Aquapark|🏊|Chlup, chlup! Do wody wchodzimy tylko wtedy, gdy ktoś dorosły patrzy.|
Kino|w_kinie do_kina z_kina|🎬|Duży ekran, ciemno i pachnie popcornem.|
Teatr|w_teatrze do_teatru z_teatru w_teatrzyku do_teatrzyku|🎭|Tam grają na żywo i nie da się przewinąć.|
Zoo|w_zoo do_zoo z_zoo|🦁|Nikt tam nie chodzi tak niezdarnie jak ja.|
Cyrk|w_cyrku do_cyrku z_cyrku|🎪|Fikołek, żonglerka i nos jak pomidor!|
Las|w_lesie do_lasu z_lasu po_lesie|🌲|Pachnie igliwiem, a gdy zrobi się cicho, słychać ptaki.|
Morze|nad_morze nad_morzem nad_morza znad_morza nad_baltyk nad_baltykiem|🌊|Fale szumią, a do wody wchodzimy tylko razem z kimś dorosłym.|
Plaża|na_plazy na_plaze z_plazy|🏖️|Piasek będzie potem wszędzie, nawet w uszkach.|Piasek z plaży znajduje się potem jeszcze przez miesiąc.
Góry|w_gorach w_gory z_gor|⛰️|Im wyżej, tym więcej widać.|
Jezioro|nad_jezioro nad_jeziorem znad_jeziora|🏞️|Kaczki, trzciny i woda jak lustro. Na brzeg chodzimy z kimś dorosłym.|
Biblioteka|w_bibliotece do_biblioteki z_biblioteki|📚|Tysiące historii i wszystkie można pożyczyć.|
Zakupy|na_zakupy na_zakupach z_zakupow do_sklepu=Sklep w_sklepie=Sklep ze_sklepu=Sklep do_galerii=Galeria w_galerii=Galeria na_targ=Targ na_targu=Targ do_biedronki=Sklep do_lidla=Sklep|🛒|Lista w łapkę, koszyk i w drogę!|Najtrudniejsze jest trzymanie się listy.
Kościół|w_kosciele do_kosciola z_kosciola|⛪|Tam mówi się cichutko i słychać każdy krok.|
Muzeum|w_muzeum do_muzeum z_muzeum|🏛️|Stare rzeczy mają tam swój wygodny dom.|
Restauracja|w_restauracji do_restauracji z_restauracji w_pizzerii=Pizzeria do_pizzerii=Pizzeria w_cukierni=Cukiernia do_cukierni=Cukiernia|🍽️|Ktoś inny gotuje i ktoś inny zmywa. Same zalety!|
Miasto|w_miescie do_miasta po_miescie|🏙️|Tramwaje, wystawy i dużo się dzieje.|
Wieś|na_wsi na_wies ze_wsi|🏡|Dużo nieba i dużo miejsca do biegania.|
Ogród|w_ogrodzie do_ogrodu w_ogrodku do_ogrodka na_dzialce=Działka na_dzialke=Działka z_dzialki=Działka|🌷|Grządki, trawa i mnóstwo świeżego powietrza.|
Świeże powietrze|na_dworze na_dwor na_podworku na_podworko z_dworu z_podworka|☀️|Po nim najlepiej smakuje obiad.|
Boisko|na_boisku na_boisko z_boiska|⚽|Bieganie, piłka i wiatr we włosach.|
Lodowisko|na_lodowisku na_lodowisko z_lodowiska|⛸️|Ja na lodzie jeżdżę głównie na brzuszku.|
Mecz|na_meczu na_mecz z_meczu na_stadionie=Stadion na_stadion=Stadion|⚽|Wszyscy krzyczą naraz i nikomu to nie przeszkadza.|
Wycieczka|na_wycieczce na_wycieczke z_wycieczki|🎒|Plecak, kanapki i w drogę!|
Urodziny|na_urodzinach na_urodziny z_urodzin|🎂|Tort, świeczki i sto lat!|
Sala zabaw|na_sali_zabaw na_sale_zabaw do_sali_zabaw w_sali_zabaw z_sali_zabaw w_kulkach do_kulek|🎉|Kulki, tunele i wszyscy w samych skarpetkach.|
Wesołe miasteczko|w_wesolym_miasteczku do_wesolego_miasteczka na_karuzeli=Karuzela na_karuzele=Karuzela|🎡|Świat kręci się w kółko, a brzuszek razem z nim.|
Koniki|na_konie na_koniach w_stadninie do_stadniny na_koniu|🐴|Patataj, patataj! Konie mają mięciutkie nosy.|
Spacer|na_spacerze na_spacer ze_spaceru na_spacerek|🌳|Nogi idą, a głowa odpoczywa.|
Rower|na_rowerze na_rower na_rowerach na_rowerku na_wycieczce_rowerowej|🚲|Dzyń, dzyń! Kask na głowę i w drogę.|Kask na głowę i w drogę.
Hulajnoga|na_hulajnodze na_hulajnoge na_rolkach=Rolki na_rolki=Rolki na_deskorolce=Deskorolka|🛴|Kask na głowę, ochraniacze na kolana i jazda!|
Fryzjer|u_fryzjera do_fryzjera u_fryzjerki do_fryzjerki od_fryzjera|💇|Ciach, ciach, i nowa fryzura!|
Dentysta|u_dentysty u_dentystki od_dentysty|🦷|Buzia szeroko jak u hipopotama, a dentysta policzy wszystkie ząbki.|Szeroko otwarte usta, chwila cierpliwości i spokój na długo.
-goscie|u_kolegi u_kolezanki do_kolegi do_kolezanki od_kolegi od_kolezanki u_kuzyna u_kuzynki do_kuzyna do_kuzynki u_kuzynow do_kuzynow|👧👦|U kogoś innego nawet zwykłe klocki są ciekawsze.|
-babcia|u_babci do_babci od_babci|👵|U babci zawsze pachnie czymś dobrym.|
-dziadkowie|u_dziadkow do_dziadkow od_dziadkow|👵|U dziadków zawsze znajdzie się coś dobrego do zjedzenia.|
-dziadek|u_dziadka do_dziadka od_dziadka|👴|Dziadkowie znają najlepsze historie z dawnych czasów.|
-ciocia|u_cioci do_cioci od_cioci u_wujka do_wujka u_wujkow do_wujkow u_chrzestnej do_chrzestnej|🏡|Odwiedziny to bardzo dobry plan.|
Hotel|w_hotelu do_hotelu z_hotelu|🏨|Śniadanie czeka, a łóżko ściele ktoś inny.|
Samolot|samolotem do_samolotu w_samolocie|✈️|Z góry chmury wyglądają jak puchaty dywan.|
Pociąg|pociagiem do_pociagu w_pociagu|🚂|Stuk, stuk, stuk po szynach!|
Autobus|autobusem do_autobusu w_autobusie tramwajem=Tramwaj w_tramwaju=Tramwaj|🚌|Miejsce przy oknie jest najlepsze.|
Sanki|na_sankach na_sanki z_sanek|🛷|Szuuu z górki! Szkoda, że same nie wjeżdżają z powrotem.|
Garaż|w_garazu do_garazu z_garazu|🚗|Pachnie oponami i ważną robotą. Wchodzimy tam z kimś dorosłym.|
Strych|na_strychu na_strych ze_strychu|📦|Stare skarby śpią tam pod kurzem. Szukamy ich razem z kimś dorosłym.|
Świetlica|na_swietlicy w_swietlicy ze_swietlicy na_swietlice|🏫|Zawsze znajdzie się tam ktoś do zabawy.|
Ognisko|na_ognisku na_ognisko przy_ognisku|🔥|Kiełbaska na kijku, a dorosły pilnuje ognia.|
Grill|na_grillu na_grilla|🍖|Pachnie na całą okolicę, a dorosły pilnuje ognia.|
`;

/** To, co dziecko robi samo: „rysuję”, „wczoraj pływałam”. */
export const CZYNNOSCI = `
-rysowanie|rysuje rysowal* rysowac porysuje rysujemy|🖍️|Kredka tańczy po kartce i zostawia kolorowe ślady.|
-malowanie|maluje malowal* malowac malujemy|🎨|Kolory na kartce, a u mnie zawsze też na nosku.|
-pisanie|pisze pisal* pisac piszemy|✏️|Literka do literki i robi się słowo.|Litera do litery i robi się słowo.
-liczenie|licze liczyl* liczyc liczymy|🔢|Raz, dwa, trzy! Ja zawsze mylę się przy pierożkach.|
-wycinanie|wycinam wycinal* wycinac wycinamy|✂️|Ciach, ciach! Powolutku i z uwagą na paluszki.|Ciach, ciach. Precyzja przede wszystkim.
-klejenie|kleje kleil* kleic kleimy|📄|Klej najbardziej lubi zostać na palcach.|
-lepienie|lepie lepil* lepic lepimy|🎨|Kulka do kulki i powstaje coś zupełnie nowego.|
-cwiczenia|cwicze cwiczyl* cwiczyc cwiczymy gimnastykuje_sie|🤸|Raz, dwa, skłon! Mnie zawsze przeszkadza brzuszek.|
-bieganie|biegam biegal* biegac biegamy biegalismy|🏃|Uff, ja sapię od samego patrzenia!|
-skakanie|skacze skakal* skakac skaczemy|🤸|Hop, hop! Mnie wtedy spadają słuchaweczki.|
-plywanie|plywam plywal* plywac plywamy|🏊|Chlup, chlup! Pływamy tylko wtedy, gdy blisko jest ktoś dorosły.|
-spiewanie|spiewam spiewal* spiewac spiewamy|🎤|La, la, la! Ja znam tylko refren, ale za to na pamięć.|
-odpoczynek|odpoczywam odpoczywal* odpoczywac odpoczywamy leniuchuje|🛋️|To też ważna robota. Jestem w niej mistrzem.|
-nauka|ucze_sie uczyl*_sie uczyc_sie uczymy_sie|📚|Mózg lubi takie ćwiczenia. A potem lubi przerwę.|
-porzadki|sprzatam sprzatal* sprzatac sprzatamy sprzatam_pokoj sprzatam_w_pokoju sprzatam_zabawki posprzatal*_pokoj posprzatal*_zabawki posprzatal*|🧹|Zabawki wracają do swoich domków i już się nie gubią.|Najgorzej zacząć, potem samo leci.
-ubieranie|ubieram_sie ubral*_sie przebieram_sie|👕|Skarpetka, druga skarpetka i gotowe!|
-mycie-rak|umyl*_rece umyl*_raczki umyl*_lapki myje_rece myje_raczki mam_czyste_rece|🧼|Czyste łapki pachną mydełkiem, a brud odpływa z pianą.|Woda i mydło zmywają brud i większość zarazków.
-kapiel|kapie_sie wykapal*_sie kapal*_sie umyl*_sie myje_sie|🛁|Chlup, chlup! A nad jeziorem i na basenie zawsze z kimś dorosłym.|
-smiech|smieje_sie smial*_sie smiejemy_sie|😄|Śmiech jest zaraźliwy. Hihihi! O, już mnie złapało.|
-zabawa|bawie_sie bawil*_sie bawimy_sie|🎲|W dobrej zabawie nawet dywan bywa morzem.|
-pobudka|wstalem wstalam wstalem_wczesnie wstalam_wczesnie wczesnie_wstalem wczesnie_wstalam obudzilem_sie_wczesnie obudzilam_sie_wczesnie obudzilem_sie obudzilam_sie juz_nie_spie|☀️|Dzień dobry! Przeciągamy się jak pandy: łapki do góry i ziew.|Dzień dobry! Najtrudniejszy krok dnia już zrobiony.
-fryzura|obcielam_wlosy obcialem_wlosy mam_nowa_fryzure|💇|Nowa fryzura! W lustrze trzeba się przywitać od nowa.|
-rosniecie|uroslem uroslam rosne|📏|Rosną nogi, rosną ręce, a rękawy nie nadążają!|
-sniezki|rzucalismy_sie_sniezkami rzucamy_sie_sniezkami rzucam_sniezkami rzucalem_sniezkami rzucalam_sniezkami|❄️|Pac! Ja obrywam zawsze pierwszy. Celujemy nisko, nigdy w buzię.|
-spacer-z-psem|wychodze_z_psem ide_z_psem bylem_z_psem bylam_z_psem wyprowadzam_psa bylem_z_psem_na_spacerze bylam_z_psem_na_spacerze bylem_na_spacerze_z_psem bylam_na_spacerze_z_psem ide_z_psem_na_spacer|🐶|Dla psa każdy krzaczek to gazeta pełna wiadomości.|
-karmienie|karmie_psa karmie_pieska karmie_kota karmie_kotka karmie_rybki karmie_chomika karmie_krolika karmie_ptaki karmie_ptaszki karmie_kaczki nakarmil*_psa nakarmil*_pieska nakarmil*_kota nakarmil*_kotka nakarmil*_rybki nakarmil*_chomika nakarmil*_krolika nakarmil*_ptaki dalem_jesc_psu dalam_jesc_psu dalem_jesc_kotu dalam_jesc_kotu dalem_jesc_chomikowi dalam_jesc_chomikowi|🐾|Zwierzaki dobrze wiedzą, kto o nie dba.|
-zbieranie|zbieram_naklejki zbieram_karty zbieram_kamienie zbieram_kamyki zbieram_muszelki zbieram_kasztany zbieram_znaczki zbieram_figurki zbieram_kapsle zbieral*_kasztany zbieral*_muszelki zbieral*_liscie zbieral*_kamyki zbieral*_szyszki|🧺|Każdy porządny zbiór zaczyna się od jednej sztuki.|
-majsterkowanie|majsterkuje majsterkowal*|🔧|Śrubka, młotek i dorosły obok, i wszystko da się naprawić.|
-kanapki|robie_kanapk* zrobilem_kanapk* zrobilam_kanapk* robie_sniadanie zrobilem_sniadanie zrobilam_sniadanie robie_kolacje|🥪|Szef kuchni w akcji! Biję brawo łapkami.|
-laurka|robie_laurk* zrobilem_laurk* zrobilam_laurk* robie_prezent zrobilem_prezent zrobilam_prezent|💌|Prezent zrobiony własnymi rękami grzeje najdłużej.|
`;

/** Co robi ktoś bliski: „tata myje auto”, „babcia przyjdzie po mnie”. Zostaje samo to, co robi. */
export const BLISCY_ROBIA = `
-okna|myje_okna myje_okno umyl*_okna umyl*_okno|🪟|Przez czystą szybę świat wygląda jak nowy.|
-auto|myje_auto myje_samochod umyl*_auto umyl*_samochod|🚗|Piana, gąbka i auto błyszczy jak bombka.|
-sprzatanie|sprzata sprzatal* odkurza odkurzal* zmywa zmywal* zmywa_naczynia myje_naczynia zamiata wyciera_kurze myje_podloge sprzata_w_kuchni sprzata_w_pokoju sprzata_w_domu sprzata_dom sprzata_pokoj sprzata_kuchnie|🧹|Można pomóc choć troszkę, razem idzie szybciej.|
-pranie|robi_pranie wiesza_pranie prasuje prasuje_ubrania prasuje_koszule sklada_pranie|🧺|Skarpetki będą pachnieć jak łąka.|
-zakupy|robi_zakupy robi_teraz_zakupy pojechal*_na_zakupy poszla_na_zakupy poszedl_na_zakupy jest_na_zakupach|🛒|Potem można pomóc rozpakować siatki.|
-kapiel|kapie_sie bierze_prysznic jest_pod_prysznicem bierze_kapiel|🛁|Chlup, chlup! Zaraz będzie pachnieć mydełkiem.|
-sen|spi_jeszcze jeszcze_spi spi_na_kanapie zasnal_na_kanapie zasnela_na_kanapie ma_drzemke|😴|Ciii! To rozmawiamy szeptem.|
-telewizja|oglada_telewizj* oglada_tv oglada_mecz* oglada_film* oglada_serial* oglada_wiadomosci|📺|Kanapa, kocyk i pilot, znam ten zestaw.|
-czytanie|czyta czyta_ksiazk* czyta_gazet*|📖|Kto czyta, ten podróżuje, nie wstając z fotela.|
-bajki|opowiada_mi_bajk* opowiada_bajk* opowiada_nam_bajk* opowiedzial*_mi_bajk* czyta_mi_bajk* czyta_nam_bajk* czyta_mi_ksiazk* czyta_nam_ksiazk* czyta_mi_na_dobranoc czyta_mi czyta_nam czytal*_mi_bajk* czytal*_mi_ksiazk*|📖|Takie czytanie jest najlepsze na świecie, nawet lepsze od moich bajek!|
-komputer|gra_na_komputerze gra_na_telefonie gra_na_konsoli siedzi_przy_komputerze siedzi_na_telefonie|💻|Po ekranie dobrze robi przerwa i spacer.|
-pomoc|pomaga_mi pomaga_mi_w_lekcjach pomaga_mi_w_zadaniu pomaga_mi_w_nauce pomaga_mi_sprzatac pomaga_mi_odrabiac_lekcje pomaga_mi_w_matematyce pomogl*_mi pomogl*_mi_w_lekcjach pomogl*_mi_w_zadaniu pomogl*_mi_sprzatac uczy_mnie_czytac uczy_mnie_pisac uczy_mnie_plywac uczy_mnie_jezdzic_na_rowerze uczy_mnie_gotowac|🤝|Razem wszystko idzie szybciej.|
-odbior|przyjdzie_po_mnie przyjedzie_po_mnie odbierze_mnie odbierze_mnie_z_przedszkola odbierze_mnie_ze_szkoly odbiera_mnie_z_przedszkola odbiera_mnie_ze_szkoly zaraz_przyjdzie zaraz_przyjedzie zaraz_po_mnie_przyjdzie przyjdzie przyjedzie wroci wraca jedzie_do_nas jedzie_po_mnie przyjdzie_do_nas przyjedzie_do_nas przyjezdza_do_nas juz_jedzie|👋|Powitania są najlepsze! Można już szykować uściski.|Powitania to najlepsza część dnia.
-meble|zlozyl*_mi_lozko zlozyl*_mi_biurko zlozyl*_mi_rower sklada_szaf* sklada_mebl* sklada_lozko sklada_biurko|🔧|Składanie mebli to łamigłówka dla cierpliwych.|
-kanapka|zrobil*_mi_kanapk* robi_mi_kanapk* zrobil*_mi_sniadani* robi_mi_sniadanie zrobil*_mi_kakao robi_mi_kakao|🥪|Zrobione przez kogoś bliskiego smakuje najlepiej.|
-kawa|pije_kaw* robi_kaw* parzy_kaw*|☕|Kawa jest dla dorosłych. My wolimy kakao!|Kawa jest dla dorosłych. Ja zostaję przy kakao.
-herbata|pije_herbat* robi_herbat* parzy_herbat*|🍵|Ciepły kubek i chwila spokoju, dobra rzecz.|
-majsterkowanie|naprawia_rower naprawia_auto naprawia_samochod naprawia_kran naprawia_zabawke naprawia_komputer naprawil*_mi_rower naprawil*_mi_zabawke naprawil*_rower naprawil*_auto maluje_pokoj maluje_sciany maluje_sciane wierci majsterkuje buduje_dom buduje_szafe buduje_domek|🛠️|Złota rączka w domu to prawdziwy skarb!|
-ogrod|kosi_traw* podlewa_kwiaty podlewa_kwiatki podlewa_ogrod* sadzi_kwiaty sadzi_kwiatki sadzi_pomidory grabi_liscie pracuje_w_ogrodzie pracuje_w_ogrodku|🌿|Trawa rośnie, kwiatki piją i wszystko pachnie.|
-praca|jest_w_pracy pracuje poszla_do_pracy poszedl_do_pracy pojechal*_do_pracy idzie_do_pracy jedzie_do_pracy|💼|Po pracy będzie co opowiadać. Można już szykować rysunek na powitanie.|Po pracy będzie co opowiadać.
-bieganie|biega biega_w_parku cwiczy cwiczy_w_domu chodzi_na_silownie poszedl_na_silownie poszla_na_silownie poszedl_biegac poszla_biegac jest_na_silowni|🏃|Ja dopinguję z kanapy. Do boju!|
-spiew|spiewa spiewa_w_kuchni spiewa_pod_prysznicem spiewa_piosenk* spiewa_kolend* spiewa_koled* tanczy tanczy_w_kuchni tanczy_w_salonie|🎶|Dom z muzyką to wesoły dom.|
-telefon|rozmawia_przez_telefon gada_przez_telefon|📞|Ciii, nie przeszkadzamy. Machamy tylko łapką!|Chwila ciszy i zaraz będzie wolna linia.
-dzwoni|dzwoni dzwoni_do_mnie dzwoni_do_nas|📞|To ważniejsze ode mnie, biegnij odebrać! Ja poczekam.|To odbierz, ja poczekam.
-dzwonienie|dzwonil* zadzwonil* dzwonil*_do_mnie zadzwonil*_do_mnie|📞|Miło jest usłyszeć znajomy głos!|
-zajety|jest_zajet* nie_ma_czasu ma_duzo_pracy jest_bardzo_zajet* jest_teraz_zajet*|⏳|Zapytaj, za ile minut będzie wasza chwila. A do tego czasu może powstać rysunek!|Umów się na konkretną godzinę, choćby na kwadrans tylko dla was.
-mily|jest_mil* jest_kochan* jest_najlepsz* jest_super jest_fajn* jest_dobr*|💛|Takie słowa warto powiedzieć też na głos, od razu robi się cieplej.|
-smieszny|jest_smieszn* jest_zabawn* jest_wesol*|😄|Z kimś takim nie da się nudzić!|Z kimś takim trudno się nudzić.
-smiech|sie_smieje smieje_sie sie_smieja|😄|Śmiech jest zaraźliwy. Hihihi! O, już mnie złapało.|
-jedzenie|je_obiad je_sniadani* je_kolacj* je_deser je_zup* je_kanapk*|🍽️|Smacznego całej rodzinie!|
-lekcje|odrabia_lekcje uczy_sie uczy_sie_chodzic uczy_sie_mowic uczy_sie_czytac uczy_sie_pisac uczy_sie_liczyc uczy_sie_do_sprawdzianu robi_zadanie robi_zadanie_domowe|📚|Każdy kiedyś zaczyna, a potem idzie coraz łatwiej.|
-fryzjer|jest_u_fryzjera poszla_do_fryzjera poszedl_do_fryzjera ma_nowa_fryzure|💇|Ciach, ciach! Ciekawe, kto pierwszy zauważy.|
`;

/** Pogoda, pory roku, święta i dzień. */
export const SWIAT = `
-zima|jest_zima zima mamy_zime przyszla_zima idzie_zima|❄️|Czapka, szalik i nos czerwony jak u renifera.|
-wiosna|jest_wiosna wiosna przyszla_wiosna idzie_wiosna mamy_wiosne|🌷|Wszystko się budzi i puszcza zielone listki.|
-lato|jest_lato lato przyszlo_lato idzie_lato mamy_lato|☀️|Lody, basen i długie dni. I czapka na słońce!|
-jesien|jest_jesien jesien przyszla_jesien idzie_jesien mamy_jesien|🍂|Liście szeleszczą pod łapkami, a w kieszeni kasztany.|
-slonce|swieci_slonce jest_slonce jest_slonecznie swieci_sloneczko jest_ladna_pogoda|☀️|Od razu wszystko ma weselsze kolory.|
-wiatr|wieje_wiatr wieje mocno_wieje jest_wiatr wieje_mocno|🍃|Futerko mam wtedy rozczochrane na wszystkie strony.|
-tecza|jest_tecza widze_tecze widac_tecze widzialem_tecze widzialam_tecze|🌈|Tęcza ma na górze kolor czerwony, a na samym dole fioletowy.|Tęcza pojawia się, gdy słońce świeci na kropelki deszczu.
-mgla|jest_mgla ale_mgla|🌫️|To chmurka, która zeszła na spacer po ziemi.|To po prostu chmura, tylko tuż nad ziemią.
-ciemno|jest_ciemno robi_sie_ciemno juz_ciemno jest_juz_ciemno za_oknem_jest_ciemno za_oknem_ciemno jest_noc|🌙|Teraz słoneczko świeci po drugiej stronie Ziemi, a rano wróci.|Teraz dzień mają po drugiej stronie Ziemi.
-swieta|ida_swieta niedlugo_swieta beda_swieta zaraz_swieta swieta_ida juz_swieta|🎄|Pachnie choinką i pierniczkami. Ja już ćwiczę kolędy!|
-mikolaj|przyszedl_mikolaj byl_mikolaj byl_u_mnie_mikolaj mikolaj_przyszedl przyjdzie_mikolaj mikolaj_przyjdzie|🎅|Ho, ho, ho! Aż mi dzwoneczki zadzwoniły.|
-weekend|jest_weekend mamy_weekend jest_sobota jest_niedziela dzis_sobota dzis_niedziela|🎉|Można spokojnie pospać i pobyć razem.|
`;

/** Lekcje w szkole: „lubię wf”, „miałem kartkówkę”. */
export const LEKCJE = `
Wuef|wf wuef wychowanie_fizyczne gimnastyke|🏃|Bieganie, skakanie i piłka. To jest lekcja!|
Matematyka|matematyk* matme matma|🧮|Liczby to gra, w której wszystko do siebie pasuje.|
Plastyka|plastyk*|🎨|Można się pobrudzić i nikt nie ma pretensji.|
Muzyka|muzyke muzyka rytmik*=Rytmika zajecia_z_rytmiki=Rytmika|🎵|Raz, dwa, trzy i cała klasa gra.|
Informatyka|informatyk*|💻|Komputer robi dokładnie to, co mu się powie. Ani trochę więcej.|
Przyroda|przyrod* biologi*=Biologia|🌿|To lekcja o wszystkim, co żyje, rośnie i pełza.|
Polski|polski jezyk_polski polskiego|📚|Książki, wierszyki i pułapki w ortografii.|
Angielski|angielski angielskiego jezyk_angielski|🔤|Z każdym słówkiem świat robi się trochę większy.|
Historia|historie|🏰|Rycerze, królowe i zamki, a wszystko wydarzyło się naprawdę.|
Technika|technik*|🔧|Śrubki, plany i coś, co na końcu działa.|
Kartkówka|kartkowk* sprawdzian*=Sprawdzian test=Test klasowk*=Klasówka dyktando=Dyktando|📝|Uff, już po! Teraz głowie należy się przerwa.|
`;

/**
 * Co Pandziczek dodaje przed rzeczą (przed) albo po niej (po). Klucz mówi, co powiedziało dziecko: zjadło, je, lubi, chce, pyta, czy może, ktoś zrobił, nie lubi, ma, dostało, marzy, bawi się, spotkało, było, jest, idzie, robi.
 * m: do ośmiu lat, d: od dziewięciu. zawsze: 1, gdy zakończenie jest ważniejsze niż żart („zapytaj kogoś dorosłego”).
 */
export const DOPOWIADA = {
  zjadl: { m: { przed: ['Mniam!', 'Ooo, pycha!', 'Mniam, mniam!'], po: ['Brzuszek na pewno się cieszy.', 'Aż mi zaburczało w brzuszku!', 'Mój brzuszek też by chciał.'] }, d: { przed: ['Mniam!', 'Dobry wybór!'], po: ['Aż mi ślinka cieknie.', 'U mnie dziś tylko bambus.'] } },
  je: { m: { przed: ['Mniam!', 'Ooo!'], po: ['Smacznego!', 'Smacznego! Ja popilnuję serwetki.', 'Smacznego, bez pośpiechu.'] }, d: { przed: ['Mniam!'], po: ['Smacznego!', 'Smacznego, bez pośpiechu.'] } },
  lubi: { m: { przed: ['O, dobrze wiedzieć!', 'Dobry wybór!', 'Też to lubię!'], po: ['Masz dobry gust!', 'Dobrze wiedzieć!'] }, d: { przed: ['Dobry wybór!', 'Szanuję!'], po: ['Dobry gust.', 'Dobrze wiedzieć.'] } },
  chce: { zawsze: 1, m: { przed: ['Ooo!', ''], po: ['Zapytaj kogoś dorosłego, czy możesz.', 'U mnie wszystko jest na niby, więc poproś kogoś w domu.'] }, d: { przed: ['Rozumiem!', ''], po: ['Zapytaj w domu, czy możesz.', 'Przez ekran nie podam, więc zapytaj w domu.'] } },
  moze: { zawsze: 1, m: { przed: [''], po: ['O to zapytaj kogoś dorosłego w domu.', 'Zapytaj najpierw mamę, tatę albo kogoś dorosłego.'] }, d: { przed: [''], po: ['O to zapytaj kogoś dorosłego w domu.', 'To już decyzja kogoś dorosłego, więc zapytaj w domu.'] } },
  zrobil: { m: { przed: ['Aż tu pachnie!', 'Ojej, pyszności!'], po: ['Zanieś do kuchni brawa ode mnie!', 'Czuję ten zapach przez szybkę!'] }, d: { przed: ['Aż tu pachnie!', 'O, pyszności!'], po: ['Zanieś do kuchni brawa ode mnie!', 'Zazdroszczę takiej kuchni.'] } },
  nielubi: { zawsze: 1, bez: 1, m: { przed: [''], po: ['Rozumiem, każdemu smakuje co innego. Kiedyś można spróbować jeszcze raz, choćby odrobinkę.', 'Rozumiem! Ja na przykład nie przepadam za kwaśną cytryną.'] }, d: { przed: [''], po: ['Jasne, każdy ma swój smak. Czasem po roku smakuje zupełnie inaczej.', 'Rozumiem, nie wszystko musi smakować wszystkim.'] } },
  ma: { m: { przed: ['Ooo!', 'Ale fajnie!'], po: ['Aż mi uszka podskoczyły!', 'Też bym chciał to zobaczyć.'] }, d: { przed: ['Fajna sprawa!', 'O, nieźle!'], po: ['Też bym chciał to zobaczyć.', 'Dobra rzecz.'] } },
  dostal: { m: { przed: ['Ojej, ale niespodzianka!', 'Hurra!', 'Ooo!'], po: ['Niech długo cieszy!', 'Ktoś miał świetny pomysł!'] }, d: { przed: ['O, super!', 'Nieźle!'], po: ['Niech długo cieszy!', 'Ktoś miał dobry pomysł.'] } },
  zgubil: { zawsze: 1, bez: 1, m: { przed: ['Ojej!', 'Oj, to włączamy tryb detektywa!'], po: ['Zajrzyj pod łóżko, za kanapę i do plecaka, a potem zapytaj kogoś dorosłego.', 'Takie rzeczy lubią się chować. Przypomnij sobie, gdzie były ostatnio, i poproś o pomoc kogoś bliskiego.'] }, d: { przed: ['Oj!', 'To czas na śledztwo!'], po: ['Cofnij się w myślach krok po kroku do miejsca, gdzie to było ostatnio. A potem zapytaj kogoś dorosłego.', 'Zacznij od plecaka i miejsca pod łóżkiem, tam lądują najczęściej. I zapytaj kogoś bliskiego.'] } },
  marzy: { zawsze: 1, m: { przed: ['Ooo!', 'Dobre marzenie!'], po: ['Powiedz o tym w domu albo narysuj na liście marzeń.', 'Marzenia warto narysować i powiesić na ścianie.'] }, d: { przed: ['Dobre marzenie!', ''], po: ['Dopisz do listy marzeń i pogadaj o tym w domu.', 'Pogadaj o tym w domu, a do tego czasu możesz odkładać.'] } },
  bawi: { m: { przed: ['Super zabawa!', 'Ale fajnie!'], po: ['Miłej zabawy! Ja sobie odpocznę.', 'Zawołaj kogoś z domu do wspólnej zabawy!'] }, d: { przed: ['Dobra zabawa!', 'Fajnie!'], po: ['Miłej zabawy!', 'Ja kibicuję.'] } },
  spotkal: { m: { przed: ['Ojej, naprawdę!', 'Ale spotkanie!', 'Ooo!'], po: ['Też bym chciał to zobaczyć.', 'Takie spotkania się pamięta!'] }, d: { przed: ['O, nieźle!', 'Ale spotkanie!'], po: ['Takie spotkania się pamięta.', 'Też bym chciał to zobaczyć.'] } },
  byl: { m: { przed: ['Ale fajnie!', 'Ooo, to był dobry dzień!'], po: ['Dobrze, że mi o tym mówisz.', 'Też bym się tam wybrał.'] }, d: { przed: ['Fajnie!', 'Dobry plan na dzień!'], po: ['Takie dni dobrze się pamięta.', 'Też bym się wybrał.'] } },
  jest: { m: { przed: ['Ooo!', 'Ale fajnie!'], po: ['To miłej zabawy!', 'Pomachaj ode mnie łapką!'] }, d: { przed: ['O, fajnie!', 'Nieźle!'], po: ['Miłego dnia!', 'To korzystaj.'] } },
  idzie: { m: { przed: ['Hurra, wyprawa!', 'Ooo!'], po: ['Miłej zabawy!', 'Baw się dobrze, ja popilnuję pokoiku.'] }, d: { przed: ['Dobry plan!', 'O, fajnie!'], po: ['Miłej wyprawy!', 'Udanego dnia!'] } },
  robi: { m: { przed: ['Super!', 'Ale fajnie!', 'Ooo!'], po: ['Ja kibicuję zza szybki.', 'Brawo ode mnie!'] }, d: { przed: ['O, super!', 'Fajnie!'], po: ['Tak trzymaj!', 'Szacun.'] } },
  lekcja: { m: { przed: ['Ooo!', 'O, fajnie!'], po: ['Opowiesz potem w domu, jak było.'] }, d: { przed: ['O, nieźle!', 'Jasne!'], po: ['Brzmi ciekawie.'] } },
  swiat: { m: { przed: ['O, faktycznie!', 'Ooo!', 'No proszę!'], po: [] }, d: { przed: ['Faktycznie!', 'O, tak!'], po: [] } },
  bliski: { m: { przed: ['Aha!', 'Ooo!', 'O, fajnie!'], po: ['Pozdrów ode mnie całą rodzinę!'] }, d: { przed: ['Aha!', 'Jasne!'], po: ['Pozdrów ode mnie!'] } },
};
/** „Jestem w sklepie”, „jestem na plaży”: tam, gdzie łatwo się zgubić. */
export const BLISKO_DOROSLEGO = ['Trzymaj się blisko dorosłego, z którym tu jesteś.', 'Dorosły, z którym tu jesteś, niech będzie zawsze tuż obok.'];
/** Pytanie na koniec i reakcja na odpowiedź. Nie za każdym razem: o tym decyduje program. */
export const DOPYTUJE = {
  lubi: { p: ['Co jeszcze lubisz jeść?', 'Z czym smakuje ci to najbardziej?'], r: ['Mniam! U mnie i tak wygrywają pierożki.', 'O, to też brzmi pysznie!'] },
  rzecz: { p: ['Co ci się w tym najbardziej podoba?'], r: ['Ooo, rozumiem! Mnie też by się to spodobało.', 'Hihihi, no to faktycznie super!'] },
  zwierzak: { p: ['Co w takim zwierzaku jest najfajniejsze?'], r: ['Hihihi, to zupełnie jak ja!', 'Ojej, sprytny zwierzak!'] },
  byl: { p: ['Co tam było najfajniejsze?'], r: ['Ooo, to rozumiem! Też bym tam zajrzał.', 'Hihihi, już to sobie wyobrażam!'] },
  idzie: { p: ['Na co cieszysz się najbardziej?'], r: ['Ooo, to rozumiem! Będzie super.', 'Hihihi, już to sobie wyobrażam!'] },
  jest: { p: ['Co tam widzisz ciekawego?'], r: ['Ooo, sam bym na to popatrzył!', 'Hihihi, już to sobie wyobrażam!'] },
  lekcja: { p: ['Co na tej lekcji lubisz najbardziej?'], r: ['Brzmi jak dobra lekcja!', 'O, to rozumiem!'] },
};
