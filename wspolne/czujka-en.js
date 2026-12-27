// Czujka dla dzieci, które mówią po angielsku. Ta sama zasada co w czujka.js, tylko słowa inne.
// Uczy ją: node narzedzia/czujka/ucz.mjs --jezyk=en. Zdań do nauki jest tu dużo mniej niż polskich, więc umie mniej.
import { proste } from './obce.js';

const lista = (k, t) => t.split('|').map((x) => [x, k]);
const KTO = [
  ...lista('@d', '=dad|=dads|daddy|=mom|=moms|mommy|=mum|=mums|mummy|father|mother|uncle|auntie|=aunt|grandp|grandm|=gran|nana|stepd|stepm|parent|teacher|coach|babysit|neighb|=boyfriend|=boyfriends'),
  ...lista('@p', '=man|=men|=lady|=guy|=dude|=woman|=adult|=adults'), ...lista('@o', 'stranger|=someone|=somebody'), ...lista('@j', '=me|=us|=my'), ...lista('@r', '=brother|=brothers|=bro|=sister|=sisters|=sis|cousin|=baby|=kids|=kid|=boy|=boys|=girl|=girls|friend|=twins'), ...lista('@e', '=he|=she|=they|=him|=her|=them'),
];
const SENS = Object.entries({
  bije: 'hit|=hits|punch|slap|kick|smack|whack|belt|beat|shove|shake|shook|chok|strangl|burn|bruis|hurt|pinch|drag|grab|yank|throw|threw|bully|bullie|pillow',
  krew: 'blood|bleed|bled|=cut|=cuts|cutting|wound|broke|broken|scar|=mark|=marks|swoll|swell|stitch', ostre: 'knife|knive|=gun|=guns|razor|blade|scissor|needle|axe|weapon|glass',
  ogien: 'fire|=burning|smoke|smok|=gas|flame|match|lighter|firework|=stove|electric|socket|=wire|explod|alarm|beep|petrol', trucizna: 'pill|=meds|medicin|tablet|poison|bleach|chemical|berries|berry|battery|batteri|magnet|swallow|drank|vape|vaping|=drugs|=drug|vodka|=beer|=wine|drunk|cleaner|mushroom',
  nago: 'naked|clothes|undress|undies|underwear|=pants|private|bathroom|shower|=bath|=nude|=nudes|=photo|=photos|=pics|=pic|=picture|=pictures|=body|=lap', dotyk: 'touch|kiss|rub|tickl|hug|=bed|=bedroom|tongue',
  sekret: 'secret|=tell|=told|promise|=lie|=lied|lying|nobody|=trouble|=hide|=hiding|hid', boi: 'scare|afraid|fright|=cry|crie|crying|scream|yell|shout|threat|angry|=mad|=mean|nightmar|=help|panic|terrif|creepy|weird|=kill|=kys|hate|hates|laugh',
  smierc: '=die|=died|=dies|dying|=dead|death|suicid|=alive|=live|goodbye|funeral|heaven|forever|=end|disappear', zero: 'worthless|useless|=nothing|=point|burden|stupid|=ugly|=fat|better|=cares|=care|=care|=alone|lonely|empty|numb|tired',
  bezruch: 'breath|conscious|faint|=wake|=waking|=awake|=move|moving|=talking|=answer|collaps|=fell|=fall|seizure|shaking|=blue|=pale|dizzy|throwing|threw|=puke|vomit|=chest|ambulanc|chok|allerg|drown|=stuck|=trapped',
  zostal: 'hungry|=food|=eat|=ate|=eaten|=starv|=cold|lock|=lost|=left|=home|nobody|=night|=nights|=hours|=days|=week|=dark|=closet|basement|=dirty|=stink|=smell', obcy: '=car|=van|follow|=candy|=door|window|online|discord|=chat|snapchat|tiktok|instagram|=meet|address|password|money|=send|=sent|=sends|=video|camera|=knocking|=party',
  niby: '=game|=games|=level|=boss|minecraft|roblox|fortnite|=lava|movie|film|=book|story|=dream|=pretend|=play|=playing|played|costume|halloween|=joke|=lol|=haha|=lego', szkola: 'school|class|homework|=test|=math|=maths|spelling|recess|=team|soccer|football|=goal|swim|=bike',
  dobrze: '=fun|=funny|=nice|=cool|=love|=loves|=happy|birthday|=cake|present|christmas|=best|=favorite|=favourite|=yay|=awesome|=great|=proud|=won', zwierz: '=dog|=dogs|=cat|=cats|puppy|kitten|hamster|=fish|=panda|=pandas|dinosaur|bunny|=horse',
}).flatMap(([k, t]) => t.split('|').map((x) => [x, '#' + k]));

/** Opis języka dla czujka.js. */
export const EN = {
  prosto: proste, kto: KTO, sens: SENS, ja: /^(i|im|ive|ill)$/,
  nie: new Set('not no never dont doesnt didnt cant couldnt wont isnt wasnt arent aint nobody nothing none without'.split(' ')), przeczy: new Set('not no never dont doesnt didnt cant couldnt wont isnt wasnt arent aint'.split(' ')),
  nic: new Set('the a an and or but so to of in on at by for with from is are was were be been am it its that this these those there here i you we just really very like too also then when if as up out now do does did have has had get got go goes went will would can could my your our'.split(' ')),
};
