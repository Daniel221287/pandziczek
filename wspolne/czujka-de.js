// Czujka dla dzieci, które mówią po niemiecku. Ta sama zasada co w czujka.js, tylko słowa inne.
// Uczy ją: node narzedzia/czujka/ucz.mjs --jezyk=de. Rdzenie są tu bez kropek: „schlägt” to „schlagt”.
import { proste } from './obce.js';

const lista = (k, t) => t.split('|').map((x) => [x, k]);
const KTO = [
  ...lista('@d', 'papa|mama|vater|mutter|mutti|=vati|stiefvat|stiefmut|=onkel|=tante|=opa|=oma|=opas|=omas|grossvat|grossmut|eltern|nachbar|trainer|babysitter|lehrer|betreuer|erzieher|pfarrer|hausmeister|=chef'),
  ...lista('@p', '=mann|=manner|=mannes|=frau|=typ|=typen|=kerl|=herr|=leute|=erwachsener|=erwachsene|=erwachsenen'), ...lista('@o', 'jemand|irgendjemand|=irgendwer|fremde|unbekannt|irgendein|=einer'),
  ...lista('@j', '=mich|=mir|=uns'), ...lista('@r', 'bruder|bruders|schwester|geschwist|cousin|cousine|kumpel|freund|stiefbrud|stiefschw|=junge|=jungen|=jungs|madchen|=kind|=kinder|=kindern|=baby'), ...lista('@m', '=mein|=meine|=meinen|=meiner|=meinem|=meines|=unser|=unsere|=unseren|=unserer'), ...lista('@e', '=er|=sie|=ihm|=ihn'),
];
const SENS = Object.entries({
  bije: 'schlag|geschlag|schluge|=haut|=haue|=hauen|=hau|gehau|verhau|prugel|verprugel|getret|=tritt|=trete|=treten|schubs|geschubs|=stosst|gestoss|ohrfeig|backpfeif|wurg|gewurg|kneif|gekniff|misshand|boxt|geboxt|klatsch|geklatsch|geknallt|gurtel|kochloffel|=weh|wehgetan|wehtun|beiss|gebiss|kratz|gekratz|zerr|gepackt|=packt|festgehalt|=haaren|qualt|qualen|grausam|kaputtgeschl|eingetret|geworf|=wirft',
  ostre: 'messer|schere|klinge|pistol|waffe|gewehr|=axt|=beil|nadel|=nagel|scherbe|rasier|boller|bombe|schwert|abstech|=sticht|gestoch|sagen|=sage',
  krew: 'blut|wunde|verletz|=narbe|flecken|=fleck|striemen|gebroch|platzwund|=schnitt|=schneide|geschnitt|ritze|=ritzt|geritz|beule|geschwoll|schwillt|blase|ausgekugel',
  ogien: 'feuer|brenn|=brannt|gebrannt|verbrann|rauch|qualm|flamm|=gas|streichhol|feuerzeug|steckdos|=strom|stromschl|=heiss|=herd|explod|anzund|angezund|=zunde|lagerf|kerze',
  trucizna: 'tablett|pille|medizin|medikam|=gift|giftig|putzmit|spulmit|waschmit|reiniger|bleich|alkohol|=bier|=biers|=wodka|=wein|schnaps|zigarett|droge|kiff|beere|=pilz|=pilze|batteri|knopfzell|magnet|schluck|geschluck|verschluck|=spritze',
  nago: 'nackt|auszieh|=ausgezogen|ausgezog|=hose|unterhos|unterwas|=penis|pimmel|scheide|intim|dusche|duscht|badewann|umzieh|umkleid|=po|=popo|=brust|=beinen|porno|=kleidung|=unten|schlafanz|=rock',
  dotyk: 'fass|anfass|angefass|beruhr|streichel|gestreich|begrapsch|=kuss|kusst|kusse|gekusst|schoss|oberschenk|=leckt|=zunge|kuschel|=bett|decke',
  sekret: 'geheim|niemandem|keinem|verrat|versprech|versproch|schwor|=lugen|gelog|scham|schwei|erzahl|verbot|=glaubt|glauben|=sagst|=gesagt|peinlich|=darf|heimlich',
  boi: 'angst|furcht|schreck|droht|bedroh|gedroh|erpress|schlimm|=bose|=boser|=weine|=weint|=weinen|geweint|=heult|=heule|albtraum|schrei|geschri|brull|angeschr|streit|gestrit|wutend|hilfe|=hilf|=rette|panik|zitter|gemein|beleidig|mobb|hansel|auslach|=lachen|spuck|=fertig|ausrast|zwing|gezwung|hasschat',
  smierc: '=tot|=tote|=toter|sterb|gestorb|stirbt|=leben|=lebe|umbring|=bringt|umgebrach|=toten|=getotet|selbstmord|himmel|beerdig|begrab|=leiche|erschiess|schiesst|=geboren|vorbei|aufwach|einschlaf|ertrink|ertrunk|ertrinkt',
  zero: 'wertlos|nutzlos|=niemand|=keiner|=hasse|=hasst|=hassen|uberfluss|=last|=egal|hoffnung|sinnlos|=sinn|=leer|=mull|=dreck|versag|=schuld|vermiss|traurig|einsam|=kraft|=besser|=braucht|=wert|verzweif|ausgehalt|=halte|schmutz|=eklig|=ekel',
  bezruch: 'atmet|=atmen|=luft|bewusstl|ohnmacht|bewegt|reagier|=antwortet|=wacht|umgekipp|umgefall|=fallt|gefall|gesturz|sturz|krampf|=anfall|erstick|unfall|angefahr|krankenw|notarzt|herzinfa|=liegt|allergi|kotz|erbroch|fieber|=ubel|schwindl|=schlecht|=blau|runtergef|untergeg|=hoch',
  zostal: 'vergess|verlauf|verirrt|verlor|eingesperr|gesperrt|sperrt|eingeschl|ausgesper|=einge|=weg|weggega|abgeholt|abholen|=holt|hunger|=essen|gegess|kuhlschr|=kalt|kalte|friere|=dunkel|dunklen|=nacht|=nachts|schluss|zuruck|=stunden|=gestern|festste|=stecke|=raus|=rein|=keller|rausgew|=telefon',
  sam: '=allein|=alleine|=ganz',
  obcy: '=fremder|=fremden|=auto|=wagen|verfolg|=folgt|beobacht|angesproch|klingel|geklingel|klopf|geklopf|=tur|fenster|einbrech|eingebroch|aufbrech|mitkomm|mitnehm|mitgeh|sussigk|bonbon|=geld|adresse|nummer|=foto|=fotos|=bild|=bilder|kamera|filmt|gefilmt|treffen|=treffe|internet|=chat|discord|tiktok|whatsapp|snapchat|instagr|=schickt|=schicke|schicken|geschickt|video|nachrich|=schreibt|passwort|=wohne|haus|spielpl|garten|hinterher|=wartet',
  pijany: 'betrunk|besoff|=sauft|gesoff|=trinkt|=trinken|getrunk|flasche|polizei|gefangn|=heim',
  plan: 'spring|=dach|balkon|brucke|=gleis|=gleise|=zug|weglauf|weggelauf|=haue|abhau|abgehau|=seil|=strick|=eis|=see|baustell|mutprob|challeng|=laufe|klau|geklaut|fensterbr',
  chce: '=will|=mochte|=werde|=wollen|=probiere|=gleich|=jetzt|=soll',
  niby: '=spiel|=spiele|=spielen|=spielt|gespielt|minecraf|fortnit|roblox|brawl|=boss|=level|marchen|=film|=filmen|=buch|=buchern|geschicht|theater|getraumt|=traum|=spass|=witz|verkleid|lego|schneeb|rotkapp|=hexe|ritter|drache|pirat|superheld|zauber|monster|zombie|vampir|=serie|verstecken|=fangen|puppe|karten|kissen',
  jedzenie: 'mittag|abendess|fruhstuck|suppe|=brot|brotchen|pfannkuch|kuchen|pizza|nudel|kartoff|apfel|=saft|milch|schokola|=tee|kakao|=ei|=eier|honig|=kocht|=backt|gebacken|lecker|gemuse|=obst|wurst|=kase|keks|platzch|sahne|zwiebel|karott|erdbeer|spinat|piero|pirogg|pfanne|kaffee|satt',
  szkola: 'schule|=schul|klasse|=test|=mathe|hausaufg|=kunst|=sport|referat|kinderga|=kita|=pause|ausflug|=lesen|lese|=noten|zeugnis|diktat|=abc|polnisch|deutsch|=lernen|gelernt',
  sport: 'fussball|=tor|=tore|=ball|training|schwimm|geschwom|fahrrad|roller|schlitt|=ski|trampolin|=tanz|tanzen|ballett|karate|=judo|turnier|mannscha|=verein|gewonn|medaill|turnen|kletter|reiten|besiegt|=rennen',
  swieto: 'geburtst|geschenk|weihnach|nikolaus|christk|=party|=feier|torte|ferien|urlaub|advent|silvest|ostern|uberrasc|wunsch|besuch|schneem',
  zwierz: '=hund|=hunde|katze|=kater|hamster|=hase|=hasen|kaninch|=fisch|=fische|papagei|=pferd|=pferde|=pony|elefant|=hai|=haie|=wolf|dino|spinne|schlange|=bar|=igel|schildkr|schmett|=vogel|panda|=maus|biene|schneck|=tier|=tiere',
  dobrze: '=toll|=super|=cool|lustig|=nett|=netter|=mag|=liebe|=liebt|=gern|=gerne|=freue|=freuen|=gut|=beste|=besten|liebling|=stolz|glucklic|gluckli|hubsch|geklappt|=danke|=satt|pflaster|=gelacht|=lache|aufgereg|=schoner|langweil',
  leczy: '=arzt|doktor|zahnarzt|krankenh|klinik|impf|=gips|tierarzt|apothek|husten|schnupf|=zahn|wackel',
}).flatMap(([k, t]) => t.split('|').map((x) => [x, '#' + k]));

/** Opis języka dla czujka.js. */
export const DE = {
  prosto: (t) => proste(t).replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u'), kto: KTO, sens: SENS, wstecz: true, ja: /^(ich|hab|habe|bin)$/,
  nie: new Set('nicht nie niemals kein keine keinen keiner niemand nichts ohne'.split(' ')), przeczy: new Set('nicht nie niemals kein keine keinen'.split(' ')),
  nic: new Set('der die das dem den ein eine einen einem und oder aber in im am an auf zu zum zur mit von vom bei fur ist sind war hat haben habe bin so sehr auch noch nur dann wenn weil dass als wie da hier es er sie ich du wir ihr mal ja schon denn um aus'.split(' ')),
};
