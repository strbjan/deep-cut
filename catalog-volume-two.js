import {anchorRows} from "./catalog-volume-two-data.js";
const rows=s=>s.trim().split("\n").map(row=>row.split("|"));
const words=s=>String(s).normalize("NFKD").toLowerCase().replace(/\p{M}/gu,"").replace(/[^\p{L}\p{N}]+/gu," ").trim().split(/\s+/u);
const key=s=>words(s).join("-");
const split=s=>String(s||"").split(";").filter(Boolean);
const fixed=(title,aliases=[],artist="",year="",points=36)=>({title,aliases,artist,year,points});
const once=(items,id)=>{
 const found=new Set();
 return items.filter(item=>{const k=id(item);if(found.has(k))return false;found.add(k);return true;});
};
const familiar=new Set("Nas|Jay-Z|Kanye West|Kendrick Lamar|Eminem|The Notorious B.I.G.|2Pac|Makaveli|Dr. Dre|Snoop Dogg|Ice Cube|N.W.A.|Eazy-E|Warren G|OutKast|Goodie Mob|UGK|Scarface|Geto Boys|Three 6 Mafia|Master P|Juvenile|Lil Wayne|T.I.|Future|Travis Scott|Mobb Deep|Wu-Tang Clan|GZA|Raekwon|Ghostface Killah|Method Man|Ol' Dirty Bastard|A Tribe Called Quest|De La Soul|Black Star|Mos Def|Common|Gang Starr|The Pharcyde|MF DOOM|Madvillain|J Dilla|Nujabes|Lauryn Hill|Missy Elliott|Nicki Minaj|Cardi B|Megan Thee Stallion|Queen Latifah|Lil' Kim|Foxy Brown|Little Simz|Tyler, the Creator|Mac Miller|Drake|J. Cole|JID|Denzel Curry|Pusha T|Freddie Gibbs & Madlib|ScHoolboy Q|A$AP Rocky|Kid Cudi|BROCKHAMPTON|Skepta|Stormzy|Dave|Dizzee Rascal|The Streets|Run the Jewels|Big L|Big Pun|DMX|50 Cent|The Game|Busta Rhymes|Public Enemy|Beastie Boys|Run-DMC|Eric B. & Rakim|Big Daddy Kane|KRS-One|Slick Rick|LL Cool J|Cypress Hill|Redman|The Roots|Lupe Fiasco".split("|"));
const aliasesFor=Object.fromEntries(rows(`
The Notorious B.I.G.|Biggie;Biggie Smalls;Notorious BIG
Dr. Dre|Dre;Dr Dre
Snoop Dogg|Snoop Doggy Dogg;Snoop
2Pac|Tupac;Tupac Shakur;2 Pac;Makaveli
Makaveli|2Pac;Tupac;Tupac Shakur
Nas|Nasty Nas
Kanye West|Ye;Kanye
Jay-Z|Jay Z;JayZ
Kendrick Lamar|Kendrick;K Dot
OutKast|Out Kast
Eminem|Slim Shady;Marshall Mathers
ScHoolboy Q|Schoolboy Q
A$AP Rocky|ASAP Rocky
Black Star|Mos Def and Talib Kweli;Mos Def & Talib Kweli
Ol' Dirty Bastard|ODB;Ol Dirty Bastard
Mos Def|Yasiin Bey
Lauryn Hill|Ms. Lauryn Hill
Pete Rock & CL Smooth|Pete Rock and CL Smooth;Pete Rock and C.L. Smooth
Eric B. & Rakim|Eric B and Rakim
Tha Dogg Pound|Dogg Pound;DPG
Reflection Eternal|Talib Kweli and Hi-Tek;Talib Kweli & Hi-Tek
J Dilla|Jay Dee;JDilla
Jay Dee|J Dilla;JDilla
The Diplomats|Dipset
Lil' Kim|Lil Kim
Young Jeezy|Jeezy
Puff Daddy & the Family|Puff Daddy and the Family
KRS-One|KRS One
Run the Jewels|RTJ
The Pharcyde|Pharcyde
BROCKHAMPTON|Brock Hampton
Madvillain|MF DOOM and Madlib;Madlib & MF DOOM
Viktor Vaughn|MF DOOM;DOOM
King Geedorah|MF DOOM;DOOM
Freddie Gibbs & Madlib|Freddie Gibbs and Madlib;MadGibbs
Freddie Gibbs & The Alchemist|Freddie Gibbs and The Alchemist;Freddie Gibbs & Alchemist
Blu & Exile|Blu and Exile
Apollo Brown & O.C.|Apollo Brown and OC
O.C.|OC
Joey Bada$$|Joey Badass;Joey Bada
JID|J.I.D.
The Game|Game
Little Simz|Simz
Dizzee Rascal|Dizzee
Organized Konfusion|Pharoahe Monch and Prince Po
Method Man|Meth
Wu-Tang Clan|Wu Tang;Wu-Tang
A Tribe Called Quest|ATCQ;Tribe Called Quest
Boogie Down Productions|BDP
`).map(([artist,a])=>[artist,split(a)]));
const records=anchorRows.map(([title,artist,year,song,aliases])=>({
 title,artist,year:+year,song,aliases:split(aliases),artistAliases:aliasesFor[artist]||[]
})).filter(a=>a.title&&a.artist&&a.song&&a.year>1978);
const books=once(records,a=>key(a.title)+"~"+key(a.artist));
const albumByTitle=new Map(books.map(a=>[a.title,a]));
const albumAnswer=(a,points=36,aliases=[])=>({...fixed(a.title,[...a.aliases,...aliases],a.artist,String(a.year),points),artistAliases:a.artistAliases});

const chronologyPairs=rows(`
The Chronic|Doggystyle
Ready to Die|Life After Death
The Blueprint|Stillmatic
The Low End Theory|Midnight Marauders
Only Built 4 Cuban Linx…|Ironman
The Infamous|Liquid Swords
ATLiens|Aquemini
Stankonia|Tha Carter II
Supa Dupa Fly|The Miseducation of Lauryn Hill
The Marshall Mathers LP|Get Rich or Die Tryin'
The College Dropout|Late Registration
My Beautiful Dark Twisted Fantasy|good kid, m.A.A.d city
Yeezus|To Pimp a Butterfly
The Life of Pablo|DAMN.
Igor|Flower Boy
Take Care|2014 Forest Hills Drive
Scorpion|The Off-Season
The Pinkprint|Invasion of Privacy
Good News|Traumazine
Rodeo|Astroworld
Melt My Eyez See Your Future|The Forever Story
Piñata|Alfredo
Run the Jewels 2|RTJ4
3 Feet High and Rising|Midnight Marauders
Fear of a Black Planet|Raising Hell
Paid in Full|Criminal Minded
Follow the Leader|By All Means Necessary
Radio|Licensed to Ill
The Great Adventures of Slick Rick|Paul's Boutique
Black Sunday|Enter the Wu-Tang (36 Chambers)
Death Certificate|The Predator
Straight Outta Compton|AmeriKKKa's Most Wanted
Eazy-Duz-It|Regulate… G Funk Era
All Eyez on Me|Me Against the World
2001|Tha Doggfather
Hard Core|Ill Na Na
Funkdafied|Black Reign
The Diary|The Fix
Ghetto D|400 Degreez
Trap Muzik|Let's Get It: Thug Motivation 101
Ridin' Dirty|Underground Kingz
Mystic Stylez|Most Known Unknown
We Can't Be Stopped|Soul Food
Diplomatic Immunity|Purple Haze
Capital Punishment|The Big Picture
The War Report|Murda Muzik
Below the Heavens|The Minstrel Show
Labcabincalifornia|93 'til Infinity
Breaking Atoms|Mecca and the Soul Brother
Hard to Earn|Moment of Truth
Donuts|Modal Soul
Metaphorical Music|The Unseen
Madvillainy|Born Like This
Operation: Doomsday|Vaudeville Villain
Labor Days|The Cold Vein
Internal Affairs|The Sun Rises in the East
Stress: The Extinction Agenda|Wrath of the Math
The Listening|Quality Control
Word…Life|Jewelz
Trophies|The Easy Truth
B4.Da.$$|All-Amerikkkan Bada$$
Cilvia Demo|The Sun's Tirade
Control System|Blank Face LP
Sometimes I Might Be Introvert|Nothing Great About Britain
Psychodrama|Gang Signs & Prayer
Boy in da Corner|Konnichiwa
Original Pirate Material|A Grand Don't Come for Free
Telefone|Room 25
`);
const sideBySide=rows(`
Nas|Kendrick Lamar
Jay-Z|Drake
OutKast|A Tribe Called Quest
Snoop Dogg|Ice Cube
Lil Wayne|Travis Scott
J. Cole|Kendrick Lamar
Missy Elliott|Nicki Minaj
Cardi B|Megan Thee Stallion
Kanye West|Common
Tyler, the Creator|Mac Miller
Dr. Dre|Warren G
Eminem|50 Cent
Lil' Kim|Foxy Brown
Public Enemy|Beastie Boys
LL Cool J|Run-DMC
Big Daddy Kane|Slick Rick
Wu-Tang Clan|De La Soul
Denzel Curry|JID
DMX|Busta Rhymes
Lauryn Hill|Queen Latifah
Big Pun|Big L
Cypress Hill|N.W.A.
The Game|50 Cent
Pusha T|A$AP Rocky
Kid Cudi|Kanye West
The Roots|Gang Starr
Scarface|Goodie Mob
Three 6 Mafia|UGK
Master P|Juvenile
T.I.|Young Jeezy
Skepta|Stormzy
Dave|Little Simz
Dizzee Rascal|The Streets
Redman|KRS-One
GZA|Ghostface Killah
Raekwon|Method Man
E-40|Too Short
AZ|Masta Ace
The Pharcyde|Souls of Mischief
De La Soul|The Roots
J Dilla|Nujabes
Lupe Fiasco|Talib Kweli
Rapsody|Little Simz
Noname|Rapsody
Isaiah Rashad|ScHoolboy Q
Ab-Soul|JID
Danny Brown|Denzel Curry
Freddie Gibbs|Pusha T
Pharoahe Monch|Jeru the Damaja
Dilated Peoples|Jurassic 5
Blackalicious|Little Brother
Quasimoto|MF DOOM
O.C.|AZ
Run the Jewels|BROCKHAMPTON
Killer Mike|El-P
`);
const decadeTitles="The Chronic|Illmatic|Doggystyle|Straight Outta Compton|Paid in Full|Licensed to Ill|Ready to Die|ATLiens|The Low End Theory|Enter the Wu-Tang (36 Chambers)|Madvillainy|The College Dropout|The Marshall Mathers LP|Under Construction|Get Rich or Die Tryin'|Aquemini|The Blueprint|Pink Friday|Take Care|To Pimp a Butterfly|Rodeo|Igor|DS2|Invasion of Privacy|Swimming|Utopia|GNX|It's Almost Dry|Traumazine|The Forever Story|RTJ4|Psychodrama|Konnichiwa|Boy in da Corner|Modal Soul|Donuts|Below the Heavens|Room 25|Food & Liquor|Doe or Die|Hard to Earn|Original Pirate Material|Sometimes I Might Be Introvert|Bandana|Nocturnal|The Cold Vein|Dah Shinin'".split("|");
const titleVocabulary="time day days night dark dogg good god boy city street streets back power soul hard live truth story king kings hell blue dream dreams house real hit war game great theory man cold crazy radio change old forever big".split(" ");
export const volumeTitleChecks=Object.freeze(Object.fromEntries(titleVocabulary.map(w=>["v3-word-"+w,t=>words(t).includes(w)])));

export function compileVolumeTwo({prompt,actAnswer,discographies,albums}){
 const publish=(id,family,open,kind,de,en,base,online)=>({
  ...prompt("catalog-v3-"+id,family,open,kind,de,en,base,online),catalogRelease:3
 });
 const oldArtists=new Set(discographies.map(r=>key(r[0])));
 const selectedTracks=[];
 const actUsage=new Map();
 for(const a of books){
  const n=actUsage.get(a.artist)||0;
  if(n>=2)continue;
  actUsage.set(a.artist,n+1);
  selectedTracks.push(a);
 }
 const fromTrack=selectedTracks.map((a,i)=>publish("song-"+key(a.artist)+"-"+key(a.song),"song-to-album",
 familiar.has(a.artist)&&((i%3!==2)||actUsage.get(a.artist)===1),"album",
 ["TRACK → ALBUM",`Auf welchem Release von ${a.artist} erschien „${a.song}“?`,"Gesucht ist der Release, auf dessen Original-Tracklist der Song steht; kein späteres Best-of.",`Albumjahr: ${a.year}.`],
 ["TRACK → ALBUM",`Which release by ${a.artist} features “${a.song}”?`,"Use the release whose original tracklist includes it, not a later hits collection.",`Album year: ${a.year}.`],
 [albumAnswer(a,familiar.has(a.artist)?44:72)]));
 const artistCards=once(books.filter(a=>!oldArtists.has(key(a.artist))),a=>key(a.artist)).filter(a=>key(a.title)!==key(a.artist)).map(a=>publish(
 "act-"+key(a.artist)+"-"+key(a.title),"album-to-act",familiar.has(a.artist),"act",
 ["ALBUM → ACT",`Wem wird das Album „${a.title}“ (${a.year}) zugeschrieben?`,"Gesucht ist der Act auf dem Originalalbum, nicht ein Gast oder Producer.",`Der Name beginnt mit „${a.artist[0]}“.`],
 ["ALBUM → ACT",`Who is credited as the lead act on “${a.title}” (${a.year})?`,"Name the artist billed on the original album, not a guest or producer.",`The name starts with “${a.artist[0]}”.`],
 [{...actAnswer(a.artist,a.title,String(a.year)),aliases:a.artistAliases,points:familiar.has(a.artist)?33:61}]));
 const existing=albums.map(a=>({...a,year:+a.year})).filter(a=>a.year);
 const knownAlbums=once([...books,...existing],a=>key(a.title)+"~"+key(a.artist));
 const timeline=chronologyPairs.map(([a,b],i)=>{
  const left=albumByTitle.get(a)||knownAlbums.find(x=>x.title===a);
  const right=albumByTitle.get(b)||knownAlbums.find(x=>x.title===b);
  if(!left||!right||left.year===right.year)return null;
  const earlier=i%2===0;
  const answer=(left.year<right.year)===earlier?left:right;
  const option=answer===left?"A":"B";
  return publish("order-"+key(a)+"-"+key(b),"release-order",familiar.has(left.artist)&&familiar.has(right.artist)&&i%4!==3,"album",
  ["ZEITACHSE",`Welcher Release erschien ${earlier?"früher":"später"}: „${a}“ oder „${b}“?`,
   `A: ${left.artist} · B: ${right.artist}. Gib A, B oder den Titel ein.`,`„${a}“ ist von ${left.year}.`],
  ["TIMELINE",`Which release came out ${earlier?"first":"later"}: “${a}” or “${b}”?`,
   `A: ${left.artist} · B: ${right.artist}. Enter A, B, or the album title.`,`“${a}” was released in ${left.year}.`],
  [albumAnswer(answer,31,[option,`Option ${option}`])]);
 }).filter(Boolean);
 const nonStudio=new Set(["Cilvia Demo","Telefone","Lucy Ford: The Atmosphere EPs","The Hybrid","SATURATION","SATURATION II","SATURATION III","Circles","The Dana Owens Album","Trav'lin' Light","Reincarnated","Bible of Love","Entergalactic","Rebirth","Honestly, Nevermind","The Mix-Up"]);
 const artistToAlbums=new Map();
 for(const a of knownAlbums){
  if(nonStudio.has(a.title))continue;
  if(!artistToAlbums.has(a.artist))artistToAlbums.set(a.artist,[]);
  artistToAlbums.get(a.artist).push(a);
 }
 const twoActs=sideBySide.map(([a,b],i)=>{
  const releases=[...(artistToAlbums.get(a)||[]),...(artistToAlbums.get(b)||[])];
  if(!artistToAlbums.has(a)||!artistToAlbums.has(b)||releases.length<4)return null;
  const possible=[a,b,...(aliasesFor[a]||[]),...(aliasesFor[b]||[])];
  return publish("either-"+key(a)+"-"+key(b),"two-discographies",i<42,"album",
   ["DISKOGRAFIEN",`Nenne ein Studioalbum von ${a} oder ${b}.`,"Ein Album von einem der beiden Acts reicht; Livealben und Best-ofs zählen nicht.",`Ein möglicher Einstieg ist das Jahr ${releases[0].year}.`],
   ["DISCOGRAPHIES",`Name a studio album by either ${a} or ${b}.`,"One album by either act is enough. Live albums and hits compilations do not count.",`One possible starting point is ${releases[0].year}.`],
   releases.map((x,j)=>albumAnswer(x,[27,36,48,57,65,69,76][Math.min(j,6)])),{artist:possible});
 }).filter(Boolean);
 const eraCards=decadeTitles.map((title,i)=>{
  const a=albumByTitle.get(title);
  if(!a)return null;
  const decade=Math.floor(a.year/10)*10, short=String(decade).slice(-2);
  return publish("decade-"+key(a.artist)+"-"+key(title),"album-decade",familiar.has(a.artist)&&i%3!==2,"act",
  ["JAHRZEHNT",`In welchem Jahrzehnt erschien „${title}“ von ${a.artist} erstmals?`,"Gib das Jahrzehnt ein, zum Beispiel 1990er. Das ursprüngliche Jahr zählt.",`Das Jahr beginnt mit ${String(decade).slice(0,2)}.`],
  ["DECADE",`In which decade was “${title}” by ${a.artist} first released?`,"Enter a decade, for example 1990s. Use the original release, not a reissue.",`The year begins with ${String(decade).slice(0,2)}.`],
  [fixed(String(decade),[`${decade}s`,`${decade}er`,`${decade}er Jahre`,`${short}s`,`${short}er`,decade+"-"+(decade+9),String(a.year)],a.artist,String(a.year),30)]);
 }).filter(Boolean);
 const priorSets=new Set();
 const vocabulary=titleVocabulary.map(w=>{
  const matching=knownAlbums.filter(a=>!nonStudio.has(a.title)&&volumeTitleChecks["v3-word-"+w](a.title));
  if(matching.length<3)return null;
  const signature=matching.map(a=>key(a.title)).sort().join("|");
  if(priorSets.has(signature))return null;
  priorSets.add(signature);
  return publish("word-"+w,"title-vocabulary",true,"album",
   ["TITELREGEL",`Nenne ein Rap-Album mit dem eigenständigen Wort „${w}“ im Titel.`,"Das Wort muss im offiziellen Titel allein stehen; Wortteile zählen nicht.",`Ein Titel ist aus dem Jahr ${matching[0].year}.`],
   ["TITLE RULE",`Name a rap album with the standalone word “${w}” in its title.`,"Match the whole word in the album's canonical title, not a substring.",`One title is from ${matching[0].year}.`],
   matching.map((a,i)=>albumAnswer(a,Math.min(89,28+i*10))),{title:"v3-word-"+w});
 }).filter(Boolean);
 return [...fromTrack,...artistCards,...timeline,...twoActs,...eraCards,...vocabulary];
}
