// General-knowledge prompts. This intentionally keeps the question accessible,
// while the answer list spans familiar names and less commonly suggested picks.
const lines=s=>s.trim().split("\n").map(row=>{
 const [title,artist,year,aliases=""]=row.split("|");return {title,artist,year,aliases:aliases.split(";").filter(Boolean)};
});
const score=rows=>rows.map((entry,i)=>({...entry,points:Math.min(96,22+Math.round(i*74/Math.max(1,rows.length-1)))}));
const make=(id,de,en,rows,kind="album")=>({
 id,category:en[0],prompt:en[1],detail:de[2],hint:de[3],placeholder:kind==="act"?"Name eingeben …":"Albumtitel eingeben …",
 answers:score(typeof rows==="string"?lines(rows):rows),
 copy:{de:{category:de[0],prompt:de[1],detail:de[2],hint:de[3]},en:{category:en[0],prompt:en[1],detail:en[2],hint:en[3],placeholder:kind==="act"?"Enter a name …":"Enter an album title …"}}
});
const era=(id,decade,deHint,enHint,rows)=>make(id,
 [`ALBEN · ${decade}ER`,`Nenne ein Rap-Album aus den ${decade}er-Jahren.`,"Das Jahr der Erstveröffentlichung zählt. Der Albumtitel reicht.",deHint],
 [`ALBUMS · ${decade}S`,`Name a rap album from the ${decade}s.`,"Use the album’s original release year. The title is enough.",enHint],rows);
const eighties=lines(`
Straight Outta Compton|N.W.A.|1988
It Takes a Nation of Millions to Hold Us Back|Public Enemy|1988|It Takes a Nation of Millions
Licensed to Ill|Beastie Boys|1986|License to Ill
Paid in Full|Eric B. & Rakim|1987|Paid In Full
The Great Adventures of Slick Rick|Slick Rick|1988|Great Adventures of Slick Rick
Raising Hell|Run-DMC|1986
3 Feet High and Rising|De La Soul|1989|Three Feet High and Rising
Long Live the Kane|Big Daddy Kane|1988
Strictly Business|EPMD|1988
Critical Beatdown|Ultramagnetic MCs|1988
By All Means Necessary|Boogie Down Productions|1988
Criminal Minded|Boogie Down Productions|1987
Road to the Riches|Kool G Rap & DJ Polo|1989
Unfinished Business|EPMD|1989
Follow the Leader|Eric B. & Rakim|1988
A Salt with a Deadly Pepa|Salt-N-Pepa|1988
All Hail the Queen|Queen Latifah|1989
Radio|LL Cool J|1985
The Cactus Album|3rd Bass|1989|The Cactus Cee/D
Done by the Forces of Nature|Jungle Brothers|1989
Power|Ice-T|1988
No One Can Do It Better|The D.O.C.|1989
`);
const nineties=lines(`
Illmatic|Nas|1994
Ready to Die|The Notorious B.I.G.|1994
All Eyez on Me|2Pac|1996|All Eyes on Me
The Chronic|Dr. Dre|1992
Enter the Wu-Tang (36 Chambers)|Wu-Tang Clan|1993|36 Chambers
Doggystyle|Snoop Dogg|1993
The Miseducation of Lauryn Hill|Lauryn Hill|1998
The Low End Theory|A Tribe Called Quest|1991
The Infamous|Mobb Deep|1995
Aquemini|OutKast|1998
The Slim Shady LP|Eminem|1999
Only Built 4 Cuban Linx…|Raekwon|1995|Only Built 4 Cuban Linx
Capital Punishment|Big Pun|1998
Reasonable Doubt|Jay-Z|1996
The Diary|Scarface|1994
Doe or Die|AZ|1995
Hard to Earn|Gang Starr|1994
The War Report|Capone-N-Noreaga|1997
93 'til Infinity|Souls of Mischief|1993|93 Til Infinity
Resurrection|Common Sense|1994
The Sun Rises in the East|Jeru the Damaja|1994
Stress: The Extinction Agenda|Organized Konfusion|1994
Nocturnal|Heltah Skeltah|1996
Labcabincalifornia|The Pharcyde|1995
Soul on Ice|Ras Kass|1996
`);
const zeroes=lines(`
The College Dropout|Kanye West|2004
The Marshall Mathers LP|Eminem|2000
Get Rich or Die Tryin'|50 Cent|2003
The Blueprint|Jay-Z|2001
Stankonia|OutKast|2000
Graduation|Kanye West|2007
Tha Carter III|Lil Wayne|2008|The Carter III;Carter 3
Madvillainy|Madvillain|2004
MM..Food|MF DOOM|2004|MM Food
Be|Common|2005
The Documentary|The Game|2005
Supreme Clientele|Ghostface Killah|2000
The Black Album|Jay-Z|2003
Hell Hath No Fury|Clipse|2006
Below the Heavens|Blu & Exile|2007
The Minstrel Show|Little Brother|2005
The Cold Vein|Cannibal Ox|2001
The Listening|Little Brother|2003
Quality Control|Jurassic 5|2000
Disposable Arts|Masta Ace|2001
Labor Days|Aesop Rock|2001
The Fix|Scarface|2002
The Best Part|J-Live|2001
`);
const tens=lines(`
good kid, m.A.A.d city|Kendrick Lamar|2012|GKMC
To Pimp a Butterfly|Kendrick Lamar|2015|TPAB
Astroworld|Travis Scott|2018
My Beautiful Dark Twisted Fantasy|Kanye West|2010|MBDTF
2014 Forest Hills Drive|J. Cole|2014
DAMN.|Kendrick Lamar|2017
The Life of Pablo|Kanye West|2016|TLOP
Take Care|Drake|2011
The Pinkprint|Nicki Minaj|2014
Run the Jewels 2|Run the Jewels|2014|RTJ2
Piñata|Freddie Gibbs & Madlib|2014|Pinata
Oxymoron|ScHoolboy Q|2014
Atrocity Exhibition|Danny Brown|2016
B4.Da.$$|Joey Bada$$|2015|Before Da Money
The Sun's Tirade|Isaiah Rashad|2016|Suns Tirade
Hiding Places|billy woods & Kenny Segal|2019
Veteran|JPEGMAFIA|2018
The Impossible Kid|Aesop Rock|2016
`);
const twenties=lines(`
Mr. Morale & the Big Steppers|Kendrick Lamar|2022|Mr Morale and the Big Steppers
UTOPIA|Travis Scott|2023
GNX|Kendrick Lamar|2024
The Off-Season|J. Cole|2021|The Off Season
Heroes & Villains|Metro Boomin|2022|Heroes and Villains
Melt My Eyez See Your Future|Denzel Curry|2022
King's Disease|Nas|2020|Kings Disease
Sometimes I Might Be Introvert|Little Simz|2021|SIMBI
The Forever Story|JID|2022
Alfredo|Freddie Gibbs & The Alchemist|2020
RTJ4|Run the Jewels|2020|Run the Jewels 4
Cheat Codes|Danger Mouse & Black Thought|2022
The House Is Burning|Isaiah Rashad|2021
Aethiopes|billy woods|2022
Maps|billy woods & Kenny Segal|2023
Laughing So Hard, It Hurts|Mavi|2022
Spirit World Field Guide|Aesop Rock|2020
Pray for Paris|Westside Gunn|2020
Balens Cho (Hot Candles)|Mach-Hommy|2021|Balens Cho
Unlearning Vol. 1|Evidence|2021
The Patience|Mick Jenkins|2023
`);
const interleave=(...pools)=>pools[0].flatMap((_,i)=>pools.flatMap(p=>p[i]?[p[i]]:[]));
export const openQuestions=[
 era("era-80",1980,"Denk an die ersten Alben von Public Enemy, N.W.A. oder Beastie Boys.","Think of early Public Enemy, N.W.A. or Beastie Boys records.",eighties),
 era("era-90",1990,"Nas, 2Pac, OutKast und der Wu-Tang Clan haben dir viele Optionen gelassen.","Nas, 2Pac, OutKast and Wu-Tang Clan left you plenty of options.",nineties),
 era("era-00",2000,"Denk an die ersten Alben von Kanye West, Lil Wayne oder 50 Cent.","Think of albums by Kanye West, Lil Wayne or 50 Cent.",zeroes),
 era("era-10",2010,"Kendrick, Nicki Minaj und Travis Scott sind gute Startpunkte.","Kendrick, Nicki Minaj and Travis Scott are good places to start.",tens),
 era("era-20",2020,"Seit 2020 geht es von Kendrick und Travis bis Little Simz und JID.","Since 2020, there’s everything from Kendrick and Travis to Little Simz and JID.",twenties),
 make("any-rap-album",["ALBEN · FREIE WAHL","Nenne ein Rap-Album.","Ein Studioalbum aus einer beliebigen Ära. Titel genügt.","Von den 80ern bis heute. Das ist deine Chance für einen absoluten Geheimtipp."],
 ["ALBUMS · OPEN PICK","Name a rap album.","A studio album from any era. The title is enough.","Anything from the ’80s to now. This is your chance to dig deep."],interleave(eighties,nineties,zeroes,tens,twenties)),
 make("hiphop-groups",["GRUPPEN","Nenne eine Hip-Hop-Gruppe.","Duos und größere Gruppen mit gemeinsamen Veröffentlichungen zählen.","Von Wu-Tang und OutKast bis zu lokalen Crews: Der Gruppenname reicht."],
 ["GROUPS","Name a hip-hop group.","Duos and larger groups with shared releases count.","From Wu-Tang and OutKast to local crews: the group name is enough."],`
Wu-Tang Clan|New York|1992|Wu Tang;Wu-Tang
OutKast|Atlanta|1992|Out Kast
N.W.A.|Los Angeles|1987|NWA
A Tribe Called Quest|New York|1985|ATCQ;Tribe Called Quest
Mobb Deep|New York|1991
Public Enemy|Long Island|1985
Beastie Boys|New York|1981
Run-DMC|New York|1983|Run DMC
De La Soul|Long Island|1988
Cypress Hill|Los Angeles|1988
Run the Jewels|American|2013|RTJ
The Roots|Philadelphia|1987|Roots
Fugees|New Jersey|1990|The Fugees
Three 6 Mafia|Memphis|1991|Three Six Mafia;36 Mafia
Bone Thugs-n-Harmony|Cleveland|1991|Bone Thugs and Harmony
Gang Starr|Boston/New York|1985|Gangstarr
UGK|Port Arthur|1987|Underground Kingz
The Pharcyde|Los Angeles|1989|Pharcyde
The LOX|Yonkers|1994|LOX
Geto Boys|Houston|1987|Ghetto Boys
Black Star|Brooklyn|1997|Mos Def and Talib Kweli;Blackstar
Hieroglyphics|Oakland|1991
Digable Planets|American|1990
Company Flow|New York|1992|Co Flow
Souls of Mischief|Oakland|1991
Organized Konfusion|New York|1987|Organized Confusion
Heltah Skeltah|Brooklyn|1994
Binary Star|Michigan|1998
CunninLynguists|Southern|2000|Cunnin Lynguists
People Under the Stairs|Los Angeles|1997
Jedi Mind Tricks|Philadelphia|1993
The Coup|Oakland|1991
`,"act"),
 make("women-in-rap",["KÜNSTLERINNEN","Nenne eine Rapperin.","Solo-Künstlername. Alle Jahrzehnte und Länder zählen.","Denk an Lauryn Hill, Nicki Minaj oder prägende Namen der 80er und 90er."],
 ["ARTISTS","Name a woman rapper.","Use her solo artist name. Any decade or country counts.","Think Lauryn Hill, Nicki Minaj, or an earlier trailblazer."],`
Nicki Minaj||
Lauryn Hill|||Ms Lauryn Hill
Missy Elliott|||Missy Elliot;Missy
Cardi B||
Megan Thee Stallion|||Megan
Doja Cat||
Queen Latifah||
Lil' Kim|||Lil Kim
Ice Spice||
Little Simz|||Simz
Latto|||Mulatto
Rapsody||
Foxy Brown||
Eve||
Remy Ma||
Da Brat||
MC Lyte||
Rico Nasty||
Noname|||Noname Gypsy
Jean Grae||
Bahamadia||
Gangsta Boo||
Lady of Rage|||The Lady of Rage
Rah Digga||
Snow Tha Product||
Tkay Maidza||
Sa-Roc|||Sa Roc
Leikeli47||
Che Noir||
Sampa the Great||
Tierra Whack||
Yugen Blakrok||
Lin Que|||Isis
Roxanne Shanté|||Roxanne Shante
Monie Love||
Ladybug Mecca|||Ladybug
`,"act"),
 make("jazz-rap",["GENRE · JAZZ-RAP","Nenne ein Jazz-Rap-Album.","Rap-Alben mit erkennbarem Jazz-Einfluss zählen. Der Titel reicht.","A Tribe Called Quest und Digable Planets sind gute Startpunkte."],
 ["GENRE · JAZZ RAP","Name a jazz rap album.","Rap albums with a clear jazz influence count. The title is enough.","A Tribe Called Quest and Digable Planets are good entry points."],`
The Low End Theory|A Tribe Called Quest|1991
Midnight Marauders|A Tribe Called Quest|1993
To Pimp a Butterfly|Kendrick Lamar|2015|TPAB
Aquemini|OutKast|1998
Reachin' (A New Refutation of Time and Space)|Digable Planets|1993|Reachin
Blowout Comb|Digable Planets|1994
93 'til Infinity|Souls of Mischief|1993|93 Til Infinity
Bizarre Ride II the Pharcyde|The Pharcyde|1992|Bizarre Ride II
Do You Want More?!!!??!|The Roots|1995|Do You Want More
Jazzmatazz, Vol. 1|Guru|1993|Jazzmatazz;Jazzmatazz Volume 1
Hard to Earn|Gang Starr|1994
Moment of Truth|Gang Starr|1998
Resurrection|Common Sense|1994
Labcabincalifornia|The Pharcyde|1995
The Main Ingredient|Pete Rock & CL Smooth|1994
Mecca and the Soul Brother|Pete Rock & CL Smooth|1992
The Sun Rises in the East|Jeru the Damaja|1994
Things Fall Apart|The Roots|1999
Step in the Arena|Gang Starr|1991
Word...Life|O.C.|1994|Word Life
A Book of Human Language|Aceyalone|1998
`),
 make("g-funk",["GENRE · G-FUNK","Nenne ein G-Funk-Album.","Westcoast-Rap mit typischem G-Funk-Sound. Der Albumtitel reicht.","Dr. Dre, Warren G und Snoop sind naheliegend, aber nicht die einzigen."],
 ["GENRE · G-FUNK","Name a G-funk album.","Look for the G-funk sound. The album title is enough.","Dr. Dre, Warren G and Snoop are obvious starting points, not the only ones."],`
The Chronic|Dr. Dre|1992
Doggystyle|Snoop Dogg|1993
Regulate… G Funk Era|Warren G|1994|Regulate G Funk Era
All Eyez on Me|2Pac|1996|All Eyes on Me
Dogg Food|Tha Dogg Pound|1995
Tha Doggfather|Snoop Doggy Dogg|1996|Doggfather;The Doggfather
Safe + Sound|DJ Quik|1995|Safe and Sound
Quik Is the Name|DJ Quik|1991|Quick Is the Name
G-Funk Classics, Vol. 1 & 2|Nate Dogg|1998|G Funk Classics
Take a Look Over Your Shoulder|Warren G|1997
Conversation|Twinz|1995|The Conversation
Uncle Sam's Curse|Above the Law|1994|Uncle Sams Curse
Black Mafia Life|Above the Law|1993
Sittin' on Chrome|Masta Ace Incorporated|1995|Sittin on Chrome
We Come Strapped|MC Eiht|1994
`),
 make("title-number",["TITELREGEL · ZAHL","Nenne ein Rap-Album mit einer Ziffer im Titel.","Mindestens eine Ziffer im offiziellen Albumtitel, etwa 1 oder 2. Ausgeschriebene Zahlen zählen hier nicht.","Denk an ein Jahr im Titel oder eine nummerierte Fortsetzung."],
 ["TITLE RULE · NUMBER","Name a rap album with a digit in its title.","At least one digit (0–9) in the official album title. Spelled-out numbers don’t count.","Think of a year in a title or a numbered sequel."],`
2001|Dr. Dre|1999
2014 Forest Hills Drive|J. Cole|2014
Enter the Wu-Tang (36 Chambers)|Wu-Tang Clan|1993|36 Chambers
The Blueprint 3|Jay-Z|2009|Blueprint 3
Run the Jewels 2|Run the Jewels|2014|RTJ2
3 Feet High and Rising|De La Soul|1989|Three Feet High and Rising
93 'til Infinity|Souls of Mischief|1993|93 Til Infinity
Vol. 2... Hard Knock Life|Jay-Z|1998|Vol 2 Hard Knock Life
400 Degreez|Juvenile|1998|400 Degrees
The Blueprint 2: The Gift & The Curse|Jay-Z|2002|Blueprint 2
4:44|Jay-Z|2017|444
B4.Da.$$|Joey Bada$$|2015|Before Da Money
6 Feet Deep|Gravediggaz|1994|Six Feet Deep
Tical 2000: Judgement Day|Method Man|1998|Tical 2000
Murs 3:16: The 9th Edition|Murs & 9th Wonder|2004|Murs 316
`)
];
