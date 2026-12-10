import {deck} from "./decks.js";
import {openQuestions} from "./open-questions.js";
import {expandedQuestions} from "./catalog-expansion.js";

const original = deck.map((q, i) => ({...q, id:"base-"+i, onlineIndex:i}));
const source = i => deck[i].answers;
const by = (i, names) => source(i).filter(a => names.includes(a.artist));
const years = (i, lo, hi) => source(i).filter(a => +a.year>=lo && +a.year<=hi);
const normalizeScores = answers => {
 const max=Math.max(...answers.map(a=>a.points));
 return answers.map(a=>({...a,points:a.points===max?100:a.points}));
};
const from = raw => raw.trim().split("\n").map((row, i) => {
 const [title,artist="",year="",aliases=""] = row.split("|");
 return {title,artist,year,points:Math.min(96,25+i*7),aliases:aliases.split(";").filter(Boolean)};
});
const question = (id,category,prompt,detail,hint,rows,type="album") => ({
 id,category,prompt,detail,hint,answers:normalizeScores(typeof rows==="string"?from(rows):rows),
 placeholder:type==="artist"?"Name eingeben …":type==="song"?"Songtitel eingeben …":"Albumtitel eingeben …"
});
const ranged = (id,i,lo,hi,label,prompt,hint) => question(id,label,prompt,
 `Ein Release aus den Jahren ${lo}–${hi}. Der Titel reicht.`,hint,years(i,lo,hi));
const artistPair=(id,i,label,prompt,names,hint)=>question(id,label,prompt,
 "Der Albumtitel reicht. Achte auf die genannte Gruppe oder die genannten Artists.",hint,by(i,names));
const song = (id,label,prompt,detail,hint,rows) => question(id,label,prompt,detail,hint,rows,"song");
const acts = (id,label,prompt,detail,hint,rows) => question(id,label,prompt,detail,hint,rows,"artist");

const more = [
ranged("west-early",1,1990,1994,"WESTCOAST · 90–94","Name an early ’90s West Coast rap release.","Denk an Oakland, Compton oder Long Beach, bevor G-Funk überall war."),
ranged("west-late",1,1995,1999,"WESTCOAST · 95–99","Name a late ’90s West Coast rap release.","Sacramento, Oakland und Los Angeles zählen."),
ranged("south-early",3,1990,1994,"SOUTH · 90–94","Name a Southern rap album from 1990–94.","Houston ist für diese Jahre ein guter Start."),
ranged("south-late",3,1995,1999,"SOUTH · 95–99","Name a Southern rap album from 1995–99.","Memphis und New Orleans sind zwei mögliche Wege."),
ranged("queens-early",5,1990,1994,"QUEENS · 90–94","Name a Queens rap album from 1990–94.","Der Run-D.M.C.- und Native-Tongues-Katalog hilft."),
ranged("queens-late",5,1995,1999,"QUEENS · 95–99","Name a Queens rap album from 1995–99.","Queensbridge hat mehrere Klassiker aus dieser Zeit."),
ranged("indie-early",4,2000,2004,"INDIE · 00–04","Name an underground rap album from 2000–04.","Denk an Def Jux, Rhymesayers oder Stones Throw."),
ranged("indie-late",4,2005,2009,"INDIE · 05–09","Name an underground rap album from 2005–09.","Rhymesayers, Mello Music und der frühe Blog-Rap."),
ranged("soul-early",0,1990,2005,"SOUL RAP · BIS 2005","Name a soul-influenced rap album released by 2005.","Soul-Samples finden sich in vielen Produktionen von Kanye, Dilla oder Pete Rock."),

artistPair("ghost-rae",2,"SOLO · SHAOLIN","Name a Ghostface Killah or Raekwon solo album.",["Ghostface Killah","Raekwon"],"Beide haben nach ihren 90er-Klassikern noch mehrere Soloalben veröffentlicht."),
artistPair("gza-method",2,"SOLO · SHAOLIN","Name a GZA or Method Man solo album.",["GZA","Method Man"],"Nicht nur die beiden Debüts gelten."),
artistPair("deck-masta",2,"SOLO · SHAOLIN","Name a solo album by Inspectah Deck or Masta Killa.",["Inspectah Deck","Masta Killa"],"Denk über die frühen Clan-Jahre hinaus."),
artistPair("ug-rza",2,"SOLO · SHAOLIN","Name a RZA or U-God solo album.",["RZA","U-God"],"RZAs Bobby-Digital-Alter-Ego zählt."),
artistPair("nas-mobb",5,"QUEENSBRIDGE","Name a ’90s Nas or Mobb Deep album.",["Nas","Mobb Deep"],"Von beiden zählt bereits das Debüt."),
artistPair("queens-ll-onyx",5,"QUEENS · HOLLIS","Name a ’90s LL Cool J or Onyx album.",["LL Cool J","Onyx"],"Beide Acts veröffentlichten auch nach ihren ersten Erfolgen weiter."),
artistPair("scarface-geto",3,"HOUSTON","Name a ’90s Scarface or Geto Boys album.",["Scarface","Geto Boys"],"Scarface zählt solo und mit den Geto Boys."),
artistPair("outkast-goodie",3,"DUNGEON FAMILY","Name a ’90s OutKast or Goodie Mob album.",["OutKast","Goodie Mob"],"Atlanta, Organized Noize und Dungeon Family."),
artistPair("memphis-ugk",3,"SOUTH · TRAP ROOTS","Name a ’90s UGK or Three 6 Mafia album.",["UGK","Three 6 Mafia"],"Port Arthur und Memphis."),
artistPair("cube-quik",1,"WESTCOAST · SOLO","Name a ’90s Ice Cube or DJ Quik album.",["Ice Cube","DJ Quik"],"Beide haben mehr als zwei Soloalben aus dem Jahrzehnt."),
artistPair("aesop-atmo",4,"00s · INDEPENDENT","Name a 2000s Aesop Rock or Atmosphere project.",["Aesop Rock","Atmosphere"],"East Coast und Minneapolis; auch längere Titelformen werden akzeptiert."),

question("debut","ALBUMS · DEBÜT","Name a ’90s rap debut album.","Das erste Studioalbum eines Rappers oder einer Crew, 1990–1999.","Denk an Debüts von Soloacts, die zuvor in Crews waren.",`
Illmatic|Nas|1994
The Chronic|Dr. Dre|1992|Chronic
Doggystyle|Snoop Doggy Dogg|1993
Enter the Wu-Tang (36 Chambers)|Wu-Tang Clan|1993|36 Chambers;Enter the Wu Tang
Southernplayalisticadillacmuzik|OutKast|1994
Ready to Die|The Notorious B.I.G.|1994
Reasonable Doubt|Jay-Z|1996
AmeriKKKa's Most Wanted|Ice Cube|1990
Only Built 4 Cuban Linx…|Raekwon|1995|Only Built 4 Cuban Linx
Tical|Method Man|1994
Ironman|Ghostface Killah|1996|Iron Man
Return to the 36 Chambers: The Dirty Version|Ol' Dirty Bastard|1995|Return to the 36 Chambers
Bacdafucup|Onyx|1993
The War Report|Capone-N-Noreaga|1997
Soul Food|Goodie Mob|1995
Capital Punishment|Big Pun|1998
Bizarre Ride II the Pharcyde|The Pharcyde|1992|Bizarre Ride II
93 'til Infinity|Souls of Mischief|1993|93 til Infinity
Fear Itself|Casual|1994
Focused Daily|Defari|1999
Kill My Landlord|The Coup|1993
`),
question("tribe","NATIVE TONGUES","Name an A Tribe Called Quest studio album.","Reine Compilations und Live-Releases zählen nicht.","Neben den fünf Alben aus den 90ern gibt’s die Reunion von 2016.",`
The Low End Theory|A Tribe Called Quest|1991|Low End Theory
Midnight Marauders|A Tribe Called Quest|1993
People's Instinctive Travels and the Paths of Rhythm|A Tribe Called Quest|1990|Peoples Instinctive Travels
Beats, Rhymes and Life|A Tribe Called Quest|1996
The Love Movement|A Tribe Called Quest|1998|Love Movement
We Got It from Here… Thank You 4 Your Service|A Tribe Called Quest|2016|We Got It From Here;Thank You 4 Your Service
`),
question("pac-studio","WESTCOAST · 2PAC","Name a 2Pac album released in his lifetime.","Alben bis September 1996. Posthume Veröffentlichungen zählen nicht.","Vier Soloalben und ein Album mit Thug Life.",`
All Eyez on Me|2Pac|1996
Me Against the World|2Pac|1995
Strictly 4 My N.I.G.G.A.Z.|2Pac|1993|Strictly 4 My Niggaz
2Pacalypse Now|2Pac|1991|2 Pacalypse Now
Thug Life: Volume 1|Thug Life|1994|Thug Life Volume One;Thug Life Vol 1
`),
question("ye-prod","PRODUCTION · KANYE","Name an album with production by Kanye West.","Es reicht mindestens ein offizieller Production Credit. Eigene Alben zählen.","Denk an frühe Credits für Jay-Z, Common und Talib Kweli.",`
The College Dropout|Kanye West|2004|College Dropout
Late Registration|Kanye West|2005
Graduation|Kanye West|2007
808s & Heartbreak|Kanye West|2008|808s and Heartbreak
My Beautiful Dark Twisted Fantasy|Kanye West|2010|MBDTF
The Blueprint|Jay-Z|2001|Blueprint
The Black Album|Jay-Z|2003|Black Album
Be|Common|2005
Finding Forever|Common|2007
Quality|Talib Kweli|2002
Get Lifted|John Legend|2004
The Documentary|The Game|2005|Documentary
The Fix|Scarface|2002|Fix
The Truth|Beanie Sigel|2000|Truth
Diplomatic Immunity|The Diplomats|2003
`),
question("rza-prod","PRODUCTION · RZA","Name an album with production by RZA.","Mindestens ein offizieller Production Credit reicht. Auch Soloalben anderer Clan-Mitglieder zählen.","Method Man, Ghostface und ODB sind gute Ansätze.",`
Enter the Wu-Tang (36 Chambers)|Wu-Tang Clan|1993|36 Chambers;Enter the Wu Tang
Wu-Tang Forever|Wu-Tang Clan|1997|Wu Tang Forever
Liquid Swords|GZA|1995
Only Built 4 Cuban Linx…|Raekwon|1995|Only Built 4 Cuban Linx
Ironman|Ghostface Killah|1996|Iron Man
Tical|Method Man|1994
Return to the 36 Chambers: The Dirty Version|Ol' Dirty Bastard|1995|Return to the 36 Chambers
Supreme Clientele|Ghostface Killah|2000
Bobby Digital in Stereo|RZA|1998
Digital Bullet|RZA|2001
No Said Date|Masta Killa|2004
6 Feet Deep|Gravediggaz|1994|Six Feet Deep;Niggamortis
`),
question("dilla-work","PRODUCTION · DILLA","Name an album with production by J Dilla.","Mindestens ein offizieller Production Credit reicht. Auch als Jay Dee.", "Slum Village und Common sind gute Starts, aber er produzierte auch für Tribe.",`
Donuts|J Dilla|2006
Welcome 2 Detroit|Jay Dee|2001|Welcome to Detroit
Fantastic, Vol. 2|Slum Village|2000|Fantastic Vol 2;Fantastic Volume 2
Like Water for Chocolate|Common|2000
Electric Circus|Common|2002
The Love Movement|A Tribe Called Quest|1998|Love Movement
Beats, Rhymes and Life|A Tribe Called Quest|1996
Amplified|Q-Tip|1999
Labcabincalifornia|The Pharcyde|1995|Lab Cabin California
Quality|Talib Kweli|2002
Ruff Draft|J Dilla|2003
The Shining|J Dilla|2006|Shining
Jay Stay Paid|J Dilla|2009
`),

song("nas-illmatic","TRACKLIST · NAS","Name a track on Illmatic.","Tracks vom ursprünglichen Album, kein Anniversary-Bonus.","Neben NY State of Mind gibt’s noch acht Songs und ein Intro.",`
N.Y. State of Mind|Nas|1994|NY State of Mind;New York State of Mind
The World Is Yours|Nas|1994|World Is Yours
Life's a Bitch|Nas|1994|Lifes a Bitch
It Ain't Hard to Tell|Nas|1994|It Aint Hard To Tell
Represent|Nas|1994
Memory Lane (Sittin' in da Park)|Nas|1994|Memory Lane
One Love|Nas|1994
Halftime|Nas|1994|Half Time
One Time 4 Your Mind|Nas|1994|One Time for Your Mind
The Genesis|Nas|1994|Genesis
`),
song("wu-tracks","TRACKLIST · WU-TANG","Name a track on Enter the Wu-Tang (36 Chambers).","Die originale Tracklist von 1993.", "Neben dem größten Single-Hit gibt’s Clan-Posse-Cuts und kurze Solomomente.",`
C.R.E.A.M.|Wu-Tang Clan|1993|CREAM
Protect Ya Neck|Wu-Tang Clan|1993
Method Man|Wu-Tang Clan|1993
Bring da Ruckus|Wu-Tang Clan|1993|Bring the Ruckus
Shame on a Nigga|Wu-Tang Clan|1993
Da Mystery of Chessboxin'|Wu-Tang Clan|1993|Mystery of Chessboxin;Da Mystery of Chessboxing
Wu-Tang Clan Ain't Nuthing ta F' Wit|Wu-Tang Clan|1993|Wu Tang Clan Ain't Nothing to Fuck With
Can It Be All So Simple|Wu-Tang Clan|1993
Tearz|Wu-Tang Clan|1993|Tears
Wu-Tang: 7th Chamber|Wu-Tang Clan|1993|7th Chamber;Wu Tang 7th Chamber
Wu-Tang: 7th Chamber – Part II|Wu-Tang Clan|1993|7th Chamber Part 2
Clan in da Front|Wu-Tang Clan|1993|Clan in the Front
`),
song("dilla-madvillain","TRACKLIST · STONES THROW","Name a track on Madvillainy.","Vom originalen Madvillain-Album von 2004.", "Denk an die sehr kurzen Tracks zwischen den bekannten Versen.",`
Accordion|Madvillain|2004
All Caps|Madvillain|2004
Meat Grinder|Madvillain|2004
Rhinestone Cowboy|Madvillain|2004
Figaro|Madvillain|2004
Curls|Madvillain|2004
Raid|Madvillain|2004
Fancy Clown|Madvillain|2004
Strange Ways|Madvillain|2004
America's Most Blunted|Madvillain|2004|Americas Most Blunted
Great Day|Madvillain|2004
Money Folder|Madvillain|2004
Fancy Clown|Madvillain|2004
Operation Lifesaver aka Mint Test|Madvillain|2004|Operation Lifesaver;Mint Test
Brooklyn Zoo|Ol' Dirty Bastard|1995
`.split("\n").filter(x=>!x.startsWith("Brooklyn Zoo")).filter((x,i,l)=>l.indexOf(x)===i).join("\n")),
song("outkast-aquemini","TRACKLIST · ATLANTA","Name a track on Aquemini.","Vom originalen OutKast-Album von 1998.", "Nicht nur die Singles: Das Album hat auch Interludes und einen langen letzten Song.",`
Rosa Parks|OutKast|1998
SpottieOttieDopaliscious|OutKast|1998|Spottie Ottie Dopaliscious
Aquemini|OutKast|1998
Da Art of Storytellin' (Pt. 1)|OutKast|1998|Da Art of Storytelling Part 1;Da Art of Storytellin Pt 1
Skew It on the Bar-B|OutKast|1998|Skew It on the Bar B
Return of the G|OutKast|1998
Synthesizer|OutKast|1998
Liberation|OutKast|1998
West Savannah|OutKast|1998
Y'all Scared|OutKast|1998|Yall Scared
Chonkyfire|OutKast|1998
Mamacita|OutKast|1998
`),
song("lauryn-track","TRACKLIST · LAURYN HILL","Name a track on The Miseducation of Lauryn Hill.","Raps, Balladen und Hidden Tracks des ursprünglichen Albums zählen.", "Neben Doo Wop waren auch Ex-Factor und Everything Is Everything Singles.",`
Doo Wop (That Thing)|Lauryn Hill|1998|Doo Wop;That Thing
Ex-Factor|Lauryn Hill|1998|Ex Factor
Everything Is Everything|Lauryn Hill|1998
Lost Ones|Lauryn Hill|1998
To Zion|Lauryn Hill|1998
Nothing Even Matters|Lauryn Hill|1998
I Used to Love Him|Lauryn Hill|1998
Forgive Them Father|Lauryn Hill|1998
When It Hurts So Bad|Lauryn Hill|1998
Final Hour|Lauryn Hill|1998
Superstar|Lauryn Hill|1998
Every Ghetto, Every City|Lauryn Hill|1998
Tell Him|Lauryn Hill|1998
`),
song("modal-tracks","TRACKLIST · NUJABES","Name a track on Modal Soul.", "Vom ursprünglichen Nujabes-Album von 2005. Instrumentals zählen.", "Die Features reichen von Cise Starr bis Shing02.",`
Feather|Nujabes|2005
Luv(sic) Part 3|Nujabes|2005|Luv Sic Part 3;Luvsic Part 3;Luv Sic 3
Reflection Eternal|Nujabes|2005
Ordinary Joe|Nujabes|2005
Eclipse|Nujabes|2005
Thank You|Nujabes|2005
World's End Rhapsody|Nujabes|2005|Worlds End Rhapsody
Modal Soul|Nujabes|2005
Flowers|Nujabes|2005
Sea of Cloud|Nujabes|2005
Light on the Land|Nujabes|2005
Horizon|Nujabes|2005
`),
song("dilla-donuts","TRACKLIST · DILLA","Name a track on Donuts.", "Originaltrack von J Dillas Album von 2006. Instrumentals zählen.", "Viele Titel sind sehr kurz. Lightworks und Time sind nicht die einzigen.",`
Workinonit|J Dilla|2006|Workin on It
Lightworks|J Dilla|2006|Light Works
Time: The Donut of the Heart|J Dilla|2006|Time;The Donut of the Heart
Two Can Win|J Dilla|2006
The Factory|J Dilla|2006|Factory
Dilla Says Go|J Dilla|2006
Airworks|J Dilla|2006|Air Works
Hi.|J Dilla|2006|Hi
Don't Cry|J Dilla|2006|Dont Cry
Glazed|J Dilla|2006
Stop|J Dilla|2006
One for Ghost|J Dilla|2006
Gobstopper|J Dilla|2006
`),
song("kanye-dropout","TRACKLIST · KANYE","Name a track on The College Dropout.","Von der ursprünglichen Tracklist von 2004.", "In der zweiten Hälfte stecken einige der emotionalsten Songs.",`
Through the Wire|Kanye West|2004
Jesus Walks|Kanye West|2004
All Falls Down|Kanye West|2004
Slow Jamz|Kanye West|2004|Slow Jams
Family Business|Kanye West|2004
Never Let Me Down|Kanye West|2004
Spaceship|Kanye West|2004
Get Em High|Kanye West|2004
We Don't Care|Kanye West|2004|We Dont Care
The New Workout Plan|Kanye West|2004|New Workout Plan
Two Words|Kanye West|2004
Last Call|Kanye West|2004
`),
song("gza-track","TRACKLIST · GZA","Name a track on Liquid Swords.","Vom GZA-Album von 1995. Der Killah-Priest-Bonustrack zählt.", "Schach, Filme und Straßenbeobachtungen liefern die Verweise.",`
Liquid Swords|GZA|1995
Shadowboxin'|GZA|1995|Shadowboxing
4th Chamber|GZA|1995|Fourth Chamber
Labels|GZA|1995
Duel of the Iron Mic|GZA|1995
Gold|GZA|1995
Cold World|GZA|1995
I Gotcha Back|GZA|1995
Investigative Reports|GZA|1995
Livin' in the World Today|GZA|1995|Living in the World Today
Swordsman|GZA|1995
B.I.B.L.E. (Basic Instructions Before Leaving Earth)|Killah Priest|1995|BIBLE;Basic Instructions Before Leaving Earth
`),
acts("native-acts","CREWS · NATIVE TONGUES","Name a Native Tongues act.","Crew, Duo oder Soloact aus dem Native-Tongues-Kollektiv.", "Drei Gruppen bilden den bekannten Kern, aber es gab weitere Acts.",`
A Tribe Called Quest||1985|Tribe Called Quest;ATCQ
De La Soul||1987
Jungle Brothers||1987|The Jungle Brothers
Queen Latifah||1988
Monie Love||1989
Black Sheep||1989
Chi-Ali||1990|Chi Ali
`),
acts("rap-duos","CREWS · DUOS","Name a rap duo with two MCs.","Eine Crew mit zwei rappenden Gründungsmitgliedern, kein reines Rapper-Producer-Duo.", "Sowohl der Süden als auch Queens haben berühmte Beispiele.",`
OutKast||1992
Mobb Deep||1991
UGK||1987
Clipse||1994|The Clipse
Black Star||1997|Mos Def and Talib Kweli
M.O.P.||1992|MOP
Smif-N-Wessun||1993|Smif N Wessun;Cocoa Brovaz
Camp Lo||1995
Capone-N-Noreaga||1995|Capone and Noreaga;CNN
8Ball & MJG||1991|Eightball and MJG
Tha Dogg Pound||1992|Dogg Pound
Heltah Skeltah||1994
Binary Star||1998
`),
acts("duos-producer","CREWS · RAP & BEATS","Name a rapper–producer duo.","Ein MC und ein Producer/DJ unter gemeinsamem Namen.", "Denk an Gang Starr, aber auch an unabhängige Projekte aus den 2000ern.",`
Gang Starr||1985|Gangstarr
Eric B. & Rakim||1986|Eric B and Rakim
Pete Rock & C.L. Smooth||1989|Pete Rock and CL Smooth
Madvillain||2002
Blu & Exile||2005|Blu and Exile
Reflection Eternal||1997|Talib Kweli and Hi Tek
Kool G Rap & DJ Polo||1986|Kool G Rap and DJ Polo
DJ Jazzy Jeff & The Fresh Prince||1985|DJ Jazzy Jeff and the Fresh Prince
Dilated Peoples||1992
Blackalicious||1992
Panacea||2003
`.split("\n").filter(x=>!x.startsWith("Dilated Peoples")).join("\n")),
acts("wu-members","CREWS · WU-TANG","Name a member of Wu-Tang Clan.","Offizielle Mitglieder des Clans, keine assoziierten Crews.", "Auch weniger häufig rappende Mitglieder zählen.",`
Method Man|||Meth
Ghostface Killah|||Ghostface;Tony Starks
Raekwon|||Raekwon the Chef;Chef
RZA|||Bobby Digital
GZA|||The Genius;Genius
Ol' Dirty Bastard|||ODB;Ol Dirty Bastard
Inspectah Deck|||Inspectah;Rebel INS
U-God|||U God;Golden Arms
Masta Killa|||Masta Killah
Cappadonna|||Cappa
`),
acts("dungeon-acts","ATLANTA · DUNGEON FAMILY","Name a Dungeon Family artist or group.","Ein Act aus dem Atlanta-Kollektiv oder ein Mitglied von OutKast/Goodie Mob.", "Organized Noize produzierte, war aber auch Teil des Kollektivs.",`
OutKast||
Goodie Mob||
André 3000|||Andre 3000;Andre Benjamin
Big Boi|||Big Boy
CeeLo Green|||Cee Lo Green;CeeLo
Big Gipp|||Gipp
T-Mo|||T Mo
Khujo|||Khujo Goodie
Organized Noize|||
Cool Breeze|||
Witchdoctor|||Witch Doctor
Big Rube|||Rube
`),
acts("producers-90s","BEATS · GOLDEN ERA","Name a hip-hop producer active in the ’90s.","Ein Producer mit veröffentlichten Hip-Hop-Credits aus den 90ern.", "Denk an die Namen auf den Credits von Illmatic.",`
Dr. Dre|||Dr Dre
DJ Premier|||Premier;Primo
RZA|||Bobby Digital
Pete Rock|||
Q-Tip|||Q Tip
J Dilla|||Jay Dee;Dilla
Easy Mo Bee|||
Large Professor|||Large Pro
Buckwild|||
Diamond D|||
DJ Muggs|||Muggs
DJ Quik|||Quik
Prince Paul|||
Diamond D|||
No I.D.|||No ID
Erick Sermon|||
D.I.T.C.|||
`.split("\n").filter(x=>!x.startsWith("D.I.T.C.")).filter((x,i,l)=>l.indexOf(x)===i).join("\n")),
acts("doom-names","ALTER EGO · DOOM","Name a MF DOOM alias or group project.","Soloalias oder offiziell veröffentlichtes Gruppenprojekt mit DOOM.", "Es gibt Namen nach Filmmonstern, Comicfiguren und gemeinsame Projekte.",`
MF DOOM|||DOOM
King Geedorah|||King Ghidra
Viktor Vaughn|||Victor Vaughn
Zev Love X|||Zev Luv X
KMD|||
Madvillain|||
Danger Doom|||Dangerdoom
JJ DOOM|||JJ Doom
NehruvianDOOM|||Nehruvian Doom
DOOMSTARKS|||Doom Starks
Metal Fingers|||MF
`),
question("instrumental","INSTRUMENTAL HIP-HOP","Name an instrumental or beat-driven hip-hop album.","Beattapes und Produzentenalben zählen, auch mit einzelnen Rap-Features.", "Stones Throw, Ninja Tune oder Hydeout geben dir mehrere Wege.",`
Donuts|J Dilla|2006
Modal Soul|Nujabes|2005
Endtroducing.....|DJ Shadow|1996|Endtroducing
Since I Left You|The Avalanches|2000
Metaphorical Music|Nujabes|2003
Special Herbs, Vol. 1|Metal Fingers|2001|Special Herbs Vol 1;Special Herbs
Los Angeles|Flying Lotus|2008
Cosmogramma|Flying Lotus|2010
Beat Konducta Vol. 1–2: Movie Scenes|Madlib|2006|Beat Konducta;Movie Scenes
Shades of Blue|Madlib|2003
Petestrumentals|Pete Rock|2001|Pete Instrumentals
Psyence Fiction|UNKLE|1998|Science Fiction
Deadringer|RJD2|2002|Dead Ringer
`.split("\n").filter(x=>!x.startsWith("Since I Left You")).join("\n")),
question("title-one-word","CRATE RULE · EIN WORT","Name a rap album with a one-word title.","Ein Wort im eigentlichen Albumtitel. Satzzeichen verändern die Wortzahl nicht.", "Auch sehr kurze Titel zählen, und es muss kein Klassiker sein.",`
Illmatic|Nas|1994
Aquemini|OutKast|1998
ATLiens|OutKast|1996
Doggystyle|Snoop Doggy Dogg|1993
Madvillainy|Madvillain|2004
Graduation|Kanye West|2007
Donuts|J Dilla|2006
Ironman|Ghostface Killah|1996|Iron Man
Tical|Method Man|1994
Fishscale|Ghostface Killah|2006|Fish Scale
Nastradamus|Nas|1999
Stankonia|OutKast|2000
Immobilarity|Raekwon|1999
Dopium|U-God|2009
Dah Shinin'|Smif-N-Wessun|1995
`.split("\n").filter(x=>!x.startsWith("Dah Shinin")).join("\n")),
question("title-the","CRATE RULE · THE","Name a rap album whose title starts with “The”.","Der ausgeschriebene Originaltitel muss mit The beginnen.", "Bei Nas, Jay-Z und Little Brother gibt’s mehrere.",`
The Chronic|Dr. Dre|1992
The Infamous|Mobb Deep|1995
The Blueprint|Jay-Z|2001
The Black Album|Jay-Z|2003
The College Dropout|Kanye West|2004
The Low End Theory|A Tribe Called Quest|1991
The Listening|Little Brother|2003
The Minstrel Show|Little Brother|2005
The Diary|Scarface|1994
The Cold Vein|Cannibal Ox|2001
The War Report|Capone-N-Noreaga|1997
The Preface|Elzhi|2008
The Best Part|J-Live|2001
The Healing|Strange Fruit Project|2006
`),
question("sequel","CRATE RULE · FORTSETZUNG","Name a rap album with a numbered sequel in its title.","Zählbare Fortsetzung im offiziellen Titel, z. B. II oder Part 2.", "Denk an Titelreihen von Jay-Z, EPMD oder Raekwon.",`
Only Built 4 Cuban Linx… Pt. II|Raekwon|2009|Only Built 4 Cuban Linx 2;Only Built 4 Cuban Linx Part II
The Blueprint 2: The Gift & The Curse|Jay-Z|2002|The Blueprint 2;Blueprint 2
The Blueprint 3|Jay-Z|2009|Blueprint 3
Vol. 2... Hard Knock Life|Jay-Z|1998|Hard Knock Life;Vol 2 Hard Knock Life
Vol. 3... Life and Times of S. Carter|Jay-Z|1999|Vol 3 Life and Times of S Carter
Tical 2000: Judgement Day|Method Man|1998
Chapter 2: World Domination|Three 6 Mafia|1997|Chapter 2 World Domination
Carter II|Lil Wayne|2005|Tha Carter II;The Carter II;Tha Carter 2
Tha Carter III|Lil Wayne|2008|Carter III;Tha Carter 3
Tha Carter IV|Lil Wayne|2011|Carter IV;Tha Carter 4
King's Disease II|Nas|2021|Kings Disease 2
King's Disease III|Nas|2022|Kings Disease 3
`.split("\n").filter(x=>!x.startsWith("Tical 2000")).join("\n")),
question("double-cd","FORMAT · DOUBLE ALBUM","Name a rap double album.","Zweiteiliges Album bei der ursprünglichen Veröffentlichung, nicht bloß eine 2LP-Pressung.", "1996 und 1997 haben mehrere bekannte Beispiele geliefert.",`
All Eyez on Me|2Pac|1996
Life After Death|The Notorious B.I.G.|1997
Wu-Tang Forever|Wu-Tang Clan|1997|Wu Tang Forever
The Art of War|Bone Thugs-N-Harmony|1997|Art of War
The Blueprint 2: The Gift & The Curse|Jay-Z|2002|The Blueprint 2
Speakerboxxx/The Love Below|OutKast|2003|Speakerboxxx The Love Below
Streets Disciple|Nas|2004|Street's Disciple
Sweat/Suit|Nelly|2004|Sweat Suit
Dogg Food|Tha Dogg Pound|1995
`.split("\n").filter(x=>!x.startsWith("Sweat/Suit")&&!x.startsWith("Dogg Food")).join("\n")),
question("year-94","ZEITKAPSEL · 1994","Name a rap album released in 1994.","Das Erstveröffentlichungsjahr zählt.", "1994 war ein starkes Jahr für New York, Atlanta und die Westküste.",`
Illmatic|Nas|1994
Ready to Die|The Notorious B.I.G.|1994
Southernplayalisticadillacmuzik|OutKast|1994
The Diary|Scarface|1994|Diary
Regulate… G Funk Era|Warren G|1994|Regulate G Funk Era
Tical|Method Man|1994
Hard to Earn|Gang Starr|1994
Resurrection|Common Sense|1994
Stress: The Extinction Agenda|Organized Konfusion|1994|Stress The Extinction Agenda
The Sun Rises in the East|Jeru the Damaja|1994|Sun Rises in the East
Project: Funk da World|Craig Mack|1994|Project Funk da World
Street Level|The Beatnuts|1994|The Beatnuts
Fear Itself|Casual|1994
6 Feet Deep|Gravediggaz|1994|Six Feet Deep;Niggamortis
`),
question("year-96","ZEITKAPSEL · 1996","Name a rap album released in 1996.","Das Erstveröffentlichungsjahr zählt.", "Denk an 2Pac, Jay-Z, OutKast und die Solo-Welle des Wu-Tang Clan.",`
All Eyez on Me|2Pac|1996
Reasonable Doubt|Jay-Z|1996
ATLiens|OutKast|1996
It Was Written|Nas|1996
Ironman|Ghostface Killah|1996
Ridin' Dirty|UGK|1996|Ridin Dirty;Riding Dirty
Hell on Earth|Mobb Deep|1996
Soul on Ice|Ras Kass|1996
Dr. Octagonecologyst|Dr. Octagon|1996|Dr Octagonecologyst
Beats, Rhymes and Life|A Tribe Called Quest|1996
Wrath of the Math|Jeru the Damaja|1996
Nocturnal|Heltah Skeltah|1996
The Resurrection|Geto Boys|1996
`),
question("year-04","ZEITKAPSEL · 2004","Name a rap album released in 2004.","Das Erstveröffentlichungsjahr zählt.", "Mainstream und Underground haben 2004 einiges veröffentlicht.",`
The College Dropout|Kanye West|2004|College Dropout
Madvillainy|Madvillain|2004
MM..Food|MF DOOM|2004|MM Food
The Pretty Toney Album|Ghostface Killah|2004|Pretty Toney Album
The Tipping Point|The Roots|2004|Tipping Point
Tha Carter|Lil Wayne|2004|The Carter
Straight Outta Cashville|Young Buck|2004
Purple Haze|Cam'ron|2004
No Said Date|Masta Killa|2004
Murs 3:16: The 9th Edition|Murs & 9th Wonder|2004|Murs 316
Venomous Villain|Viktor Vaughn|2004
Street's Disciple|Nas|2004|Streets Disciple
`)
];

export const pool = [...original,...more,...openQuestions,...expandedQuestions].map(q=>{
 const seen=new Set();
 const answers=q.id==="title-the"?[...q.answers,{title:"The Life of Pablo",artist:"Kanye West",year:"2016",points:27,aliases:["Life of Pablo","TLOP"]}]:q.answers;
 return {...q,answers:answers.filter(a=>{const key=a.title.toLowerCase();if(seen.has(key))return false;seen.add(key);return true;})};
});
export const RUN_LENGTH=6;
export const RUN_LENGTHS=Object.freeze([RUN_LENGTH,10]);
export const BAG_KEY="deepcut-prompt-bag-v1";
export const OPEN_BAG_KEY="deepcut-open-bag-v3";
const broadIds=new Set(["base-0","base-1","base-3","base-4","debut","rap-duos","duos-producer","producers-90s","instrumental","title-one-word","title-the","sequel","double-cd"]);
const openIds=new Set([...openQuestions,...expandedQuestions.filter(q=>q.open)].map(q=>q.id));
export const questionSets=Object.freeze({
 open:pool.filter(q=>broadIds.has(q.id)||openIds.has(q.id)),
 expert:pool.filter(q=>!broadIds.has(q.id)&&!openIds.has(q.id))
});
export function bagKey(mode){return mode==="expert"?"deepcut-expert-bag-v3":OPEN_BAG_KEY;}
export function legacyBagKey(mode){return mode==="expert"?"deepcut-expert-bag-v2":"deepcut-open-bag-v2";}

// A v2 save already knows which old questions were played. Keep its tail in
// order and append the new volume once rather than rebuilding the old deck.
export function upgradeBag(pending,eligible,rng=Math.random){
 if(!Array.isArray(pending))return [];
 const all=new Map(eligible.map(q=>[q.id,q]));
 const queue=[...new Set(pending.filter(id=>all.has(id)))];
 if(!queue.length)return queue;
 const remaining=new Set(queue);
 const additions=eligible.filter(q=>q.catalogRelease===3&&!remaining.has(q.id)).map(q=>q.id);
 return [...queue,...vary(additions,all,rng)];
}
export const catalogBucket=Math.floor(pool.length/100)*100;
export function shuffle(items,rng=Math.random){
 const result=[...items];
 for(let i=result.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
 return result;
}

// Shuffle once, then spread similar prompt types out when another is available.
// The saved queue stores the exact order, so changes to language/length do not reset it.
function vary(items,questions,rng){
 const random=shuffle(items,rng);
 const categories=new Map();
 for(const id of random){
  const q=questions.get(id);
  const family=q.family||"classic";
  if(!categories.has(family))categories.set(family,[]);
  categories.get(family).push(id);
 }
 const queues=[...categories.values()];
 let previous=null;
 const ordered=[];
 while(ordered.length<random.length){
  const available=queues.filter(q=>q.length&&q!==previous);
  const options=available.length?available:queues.filter(q=>q.length);
  const weight=options.reduce((n,q)=>n+q.length,0);
  let sample=rng()*weight, picked=options[options.length-1];
  for(const q of options){sample-=q.length;if(sample<0){picked=q;break;}}
  ordered.push(picked.shift());previous=picked;
 }
 return ordered;
}
export function reserve(pending,rng=Math.random,length=RUN_LENGTH,eligible=pool){
 if(!RUN_LENGTHS.includes(length)) throw new RangeError("Unsupported dive length");
 const questions=new Map(eligible.map(q=>[q.id,q]));
 const all=[...questions.keys()], allowed=new Set(all);
 if(all.length<length)throw new RangeError("Not enough eligible prompts");
 let queue=(Array.isArray(pending)?pending:[]).filter(id=>allowed.has(id)).slice(0,all.length+length);
 if(new Set(queue.slice(0,length)).size<Math.min(length,queue.length)) queue=[...new Set(queue)];
 if(!queue.length)queue=vary(all,questions,rng);
 if(queue.length<length){
  const remaining=new Set(queue);
  queue.push(...vary(all.filter(id=>!remaining.has(id)),questions,rng),...shuffle([...remaining],rng));
 }
 return {queue,rounds:queue.slice(0,length).map(id=>questions.get(id))};
}
export function consume(queue,id){const i=queue.indexOf(id);return i<0?[...queue]:[...queue.slice(0,i),...queue.slice(i+1)];}
