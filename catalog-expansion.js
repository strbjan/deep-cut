import {compileVolumeTwo,volumeTitleChecks} from "./catalog-volume-two.js";
import {individualVocals,individualAliases} from "./catalog-recording-vocals.js";
// Distinct prompt types use explicit discographies and song credits. Free-form
// year and discography categories can still be checked in Wikidata.
const read = raw => raw.trim().split("\n").map(line => line.split("|"));
const split = value => String(value||"").split(";").filter(Boolean);
const norm = value => String(value).normalize("NFKD").toLowerCase().replace(/\p{M}/gu,"").replace(/&/g," and ").replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/\s+/g," ");
const slug = value => norm(value).replace(/ /g,"-");
const discographies = read(String.raw`
Kendrick Lamar|Kendrick|section.80~2011;good kid, m.A.A.d city~2012~GKMC;To Pimp a Butterfly~2015~TPAB;DAMN.~2017;Mr. Morale & the Big Steppers~2022;GNX~2024
Kanye West|Ye;Kanye|The College Dropout~2004;Late Registration~2005;Graduation~2007;808s & Heartbreak~2008;My Beautiful Dark Twisted Fantasy~2010~MBDTF;Yeezus~2013;The Life of Pablo~2016~TLOP;Ye~2018;Jesus Is King~2019;Donda~2021
Nas|Nasty Nas|Illmatic~1994;It Was Written~1996;I Am…~1999;Nastradamus~1999;Stillmatic~2001;God's Son~2002;Street's Disciple~2004;Hip Hop Is Dead~2006;Life Is Good~2012;Nasir~2018;King's Disease~2020;King's Disease II~2021;Magic~2021;King's Disease III~2022;Magic 2~2023;Magic 3~2023
Jay-Z|Jay Z;JAY-Z|Reasonable Doubt~1996;In My Lifetime, Vol. 1~1997;Vol. 2… Hard Knock Life~1998;Vol. 3… Life and Times of S. Carter~1999;The Dynasty: Roc La Familia~2000;The Blueprint~2001;The Blueprint 2: The Gift & the Curse~2002;The Black Album~2003;Kingdom Come~2006;American Gangster~2007;The Blueprint 3~2009;Magna Carta Holy Grail~2013;4:44~2017
Eminem|Slim Shady;Marshall Mathers|Infinite~1996;The Slim Shady LP~1999;The Marshall Mathers LP~2000;The Eminem Show~2002;Encore~2004;Relapse~2009;Recovery~2010;The Marshall Mathers LP 2~2013;Revival~2017;Kamikaze~2018;Music to Be Murdered By~2020;The Death of Slim Shady (Coup de Grâce)~2024
OutKast|Out Kast|Southernplayalisticadillacmuzik~1994;ATLiens~1996;Aquemini~1998;Stankonia~2000;Speakerboxxx/The Love Below~2003;Idlewild~2006
Snoop Dogg|Snoop Doggy Dogg;Snoop Lion|Doggystyle~1993;Tha Doggfather~1996;Da Game Is to Be Sold, Not to Be Told~1998;No Limit Top Dogg~1999;Tha Last Meal~2000;Paid tha Cost to Be da Boss~2002;R&G (Rhythm & Gangsta): The Masterpiece~2004;Tha Blue Carpet Treatment~2006;Ego Trippin'~2008;Malice n Wonderland~2009;Doggumentary~2011;Reincarnated~2013;Bush~2015;Coolaid~2016;Neva Left~2017;Bible of Love~2018;I Wanna Thank Me~2019;From tha Streets 2 tha Suites~2021;BODR~2022;Missionary~2024
Ice Cube||AmeriKKKa's Most Wanted~1990;Death Certificate~1991;The Predator~1992;Lethal Injection~1993;War & Peace Vol. 1 (The War Disc)~1998;War & Peace Vol. 2 (The Peace Disc)~2000;Laugh Now, Cry Later~2006;Raw Footage~2008;I Am the West~2010;Everythang's Corrupt~2018;Man Down~2024
Lil Wayne|Weezy|Tha Block Is Hot~1999;Lights Out~2000;500 Degreez~2002;Tha Carter~2004;Tha Carter II~2005;Tha Carter III~2008~Carter 3;Rebirth~2010;I Am Not a Human Being~2010;Tha Carter IV~2011;I Am Not a Human Being II~2013;Free Weezy Album~2015;Tha Carter V~2018;Funeral~2020;Tha Carter VI~2025
Nicki Minaj|Nicki|Pink Friday~2010;Pink Friday: Roman Reloaded~2012;The Pinkprint~2014;Queen~2018;Pink Friday 2~2023
Drake|Aubrey Drake Graham|Thank Me Later~2010;Take Care~2011;Nothing Was the Same~2013~NWTS;Views~2016;Scorpion~2018;Certified Lover Boy~2021~CLB;Honestly, Nevermind~2022;For All the Dogs~2023
J. Cole|J Cole|Cole World: The Sideline Story~2011;Born Sinner~2013;2014 Forest Hills Drive~2014;4 Your Eyez Only~2016;KOD~2018;The Off-Season~2021
Travis Scott|Travi$ Scott|Rodeo~2015;Birds in the Trap Sing McKnight~2016;Astroworld~2018;Utopia~2023
DMX||It's Dark and Hell Is Hot~1998;Flesh of My Flesh, Blood of My Blood~1998;… And Then There Was X~1999;The Great Depression~2001;Grand Champ~2003;Year of the Dog… Again~2006;Undisputed~2012;Exodus~2021
Wu-Tang Clan|Wu Tang;Wu-Tang|Enter the Wu-Tang (36 Chambers)~1993~36 Chambers;Wu-Tang Forever~1997;The W~2000;Iron Flag~2001;8 Diagrams~2007;A Better Tomorrow~2014
Missy Elliott|Missy Misdemeanor Elliott|Supa Dupa Fly~1997;Da Real World~1999;Miss E… So Addictive~2001;Under Construction~2002;This Is Not a Test!~2003;The Cookbook~2005
Busta Rhymes|Busta|The Coming~1996;When Disaster Strikes…~1997;Extinction Level Event: The Final World Front~1998~E.L.E.;Anarchy~2000;Genesis~2001;It Ain't Safe No More…~2002;The Big Bang~2006;Back on My B.S.~2009;Year of the Dragon~2012;Extinction Level Event 2: The Wrath of God~2020;Blockbusta~2023
A Tribe Called Quest|ATCQ;Tribe Called Quest|People's Instinctive Travels and the Paths of Rhythm~1990;The Low End Theory~1991;Midnight Marauders~1993;Beats, Rhymes and Life~1996;The Love Movement~1998;We Got It from Here… Thank You 4 Your Service~2016
Mobb Deep||Juvenile Hell~1993;The Infamous~1995;Hell on Earth~1996;Murda Muzik~1999;Infamy~2001;Amerikaz Nightmare~2004;Blood Money~2006;The Infamous Mobb Deep~2014
De La Soul||3 Feet High and Rising~1989~Three Feet High and Rising;De La Soul Is Dead~1991;Buhloone Mindstate~1993;Stakes Is High~1996;Art Official Intelligence: Mosaic Thump~2000;AOI: Bionix~2001;The Grind Date~2004;And the Anonymous Nobody…~2016
Run-DMC|Run DMC;Run-D.M.C.|Run-D.M.C.~1984;King of Rock~1985;Raising Hell~1986;Tougher Than Leather~1988;Back from Hell~1990;Down with the King~1993;Crown Royal~2001
Public Enemy|PE|Yo! Bum Rush the Show~1987;It Takes a Nation of Millions to Hold Us Back~1988;Fear of a Black Planet~1990;Apocalypse 91… The Enemy Strikes Black~1991;Muse Sick-n-Hour Mess Age~1994;There's a Poison Goin' On~1999;Revolverlution~2002;New Whirl Odor~2005;How You Sell Soul to a Soulless People Who Sold Their Soul?~2007;What You Gonna Do When the Grid Goes Down?~2020
Common|Common Sense|Can I Borrow a Dollar?~1992;Resurrection~1994;One Day It'll All Make Sense~1997;Like Water for Chocolate~2000;Electric Circus~2002;Be~2005;Finding Forever~2007;Universal Mind Control~2008;The Dreamer/The Believer~2011;Nobody's Smiling~2014;Black America Again~2016;Let Love~2019;A Beautiful Revolution (Pt. 1)~2020;A Beautiful Revolution (Pt. 2)~2021
Beastie Boys||Licensed to Ill~1986~License to Ill;Paul's Boutique~1989;Check Your Head~1992;Ill Communication~1994;Hello Nasty~1998;To the 5 Boroughs~2004;The Mix-Up~2007;Hot Sauce Committee Part Two~2011
Scarface||Mr. Scarface Is Back~1991;The World Is Yours~1993;The Diary~1994;The Untouchable~1997;My Homies~1998;The Last of a Dying Breed~2000;The Fix~2002;Balls and My Word~2003;My Homies Part 2~2006;Made~2007;Emeritus~2008;Deeply Rooted~2015
Redman||Whut? Thee Album~1992;Dare Iz a Darkside~1994;Muddy Waters~1996;Doc's da Name 2000~1998;Malpractice~2001;Red Gone Wild: Thee Album~2007;Reggie~2010;Mudface~2015;Muddy Waters Too~2024
Ghostface Killah|Ghostface;Tony Starks|Ironman~1996;Supreme Clientele~2000;Bulletproof Wallets~2001;The Pretty Toney Album~2004;Fishscale~2006;More Fish~2006;The Big Doe Rehab~2007;Ghostdini: Wizard of Poetry in Emerald City~2009;Apollo Kids~2010;Twelve Reasons to Die~2013;36 Seasons~2014;Twelve Reasons to Die II~2015;Ghostface Killahs~2019;Set the Tone (Guns & Roses)~2024
Cypress Hill||Cypress Hill~1991;Black Sunday~1993;Cypress Hill III: Temples of Boom~1995~Temples of Boom;IV~1998;Skull & Bones~2000;Stoned Raiders~2001;Till Death Do Us Part~2004;Rise Up~2010;Elephants on Acid~2018;Back in Black~2022
Gang Starr||No More Mr. Nice Guy~1989;Step in the Arena~1991;Daily Operation~1992;Hard to Earn~1994;Moment of Truth~1998;The Ownerz~2003;One of the Best Yet~2019
E-40|E40|Federal~1993;In a Major Way~1995;Tha Hall of Game~1996;The Element of Surprise~1998;Charlie Hustle: The Blueprint of a Self-Made Millionaire~1999;Loyalty and Betrayal~2000;Grit & Grind~2002;Breakin News~2003;My Ghetto Report Card~2006;The Ball Street Journal~2008;The Block Brochure: Welcome to the Soil 1~2012;The Block Brochure: Welcome to the Soil 2~2012;The Block Brochure: Welcome to the Soil 3~2012;Sharp on All 4 Corners: Corner 1~2014;Sharp on All 4 Corners: Corner 2~2014;The D-Boy Diary: Book 1~2016;The D-Boy Diary: Book 2~2016;Practice Makes Paper~2019;Rule of Thumb: Rule 1~2023
Too Short|Too $hort;TooShort|Born to Mack~1987;Life Is…Too Short~1988;Short Dog's in the House~1990;Shorty the Pimp~1992;Get in Where You Fit In~1993;Cocktails~1995;Gettin' It (Album Number Ten)~1996;Can't Stay Away~1999;You Nasty~2000;Chase the Cat~2001;What's My Favorite Word?~2002;Married to the Game~2003;Blow the Whistle~2006;Get Off the Stage~2007;Still Blowin'~2010;No Trespassing~2012;The Pimp Tape~2018;The Vault~2019
The Roots|Roots|Organix~1993;Do You Want More?!!!??!~1995;Illadelph Halflife~1996;Things Fall Apart~1999;Phrenology~2002;The Tipping Point~2004;Game Theory~2006;Rising Down~2008;How I Got Over~2010;Undun~2011;…And Then You Shoot Your Cousin~2014
Talib Kweli||Quality~2002;The Beautiful Struggle~2004;Eardrum~2007;Gutter Rainbows~2011;Prisoner of Conscious~2013;Gravitas~2013;Fuck the Money~2015;Radio Silence~2017
Lupe Fiasco||Lupe Fiasco's Food & Liquor~2006~Food and Liquor;Lupe Fiasco's The Cool~2007~The Cool;Lasers~2011;Food & Liquor II: The Great American Rap Album Pt. 1~2012;Tetsuo & Youth~2015;Drogas Light~2017;Drogas Wave~2018;Drill Music in Zion~2022;Samurai~2024
Pusha T|Pusha|My Name Is My Name~2013~MNIMN;King Push – Darkest Before Dawn: The Prelude~2015~Darkest Before Dawn;Daytona~2018;It's Almost Dry~2022
Denzel Curry||Nostalgic 64~2013;Imperial~2016;Ta13oo~2018~Taboo;Zuu~2019;Melt My Eyez See Your Future~2022;King of the Mischievous South~2024
Little Simz|Simz|A Curious Tale of Trials + Persons~2015;Stillness in Wonderland~2016;Grey Area~2019;Sometimes I Might Be Introvert~2021~SIMBI;No Thank You~2022;Lotus~2025
Danny Brown||The Hybrid~2010;XXX~2011;Old~2013;Atrocity Exhibition~2016;U Know What I'm Sayin?~2019;Quaranta~2023
Tyler, the Creator|Tyler;Tyler the Creator|Goblin~2011;Wolf~2013;Cherry Bomb~2015;Flower Boy~2017;Igor~2019;Call Me If You Get Lost~2021~CMIYGL;Chromakopia~2024
A$AP Rocky|ASAP Rocky|Long. Live. A$AP~2013~Long Live ASAP;At. Long. Last. A$AP~2015~At Long Last ASAP;Testing~2018
Mac Miller||Blue Slide Park~2011;Watching Movies with the Sound Off~2013;GO:OD AM~2015~Good AM;The Divine Feminine~2016;Swimming~2018;Circles~2020;Balloonerism~2025
Kid Cudi|Cudi|Man on the Moon: The End of Day~2009~Man on the Moon;Man on the Moon II: The Legend of Mr. Rager~2010~Man on the Moon 2;Indicud~2013;Satellite Flight: The Journey to Mother Moon~2014;Speedin' Bullet 2 Heaven~2015;Passion, Pain & Demon Slayin'~2016;Man on the Moon III: The Chosen~2020~Man on the Moon 3;Entergalactic~2022;Insano~2024;Insano (Nitro Mega)~2024
Future|Future Hendrix|Pluto~2012;Honest~2014;DS2~2015~Dirty Sprite 2;Evol~2016;Future~2017;Hndrxx~2017;The Wizrd~2019;High Off Life~2020;I Never Liked You~2022
Young Thug|Thugger|So Much Fun~2019;Punk~2021;Business Is Business~2023
Megan Thee Stallion|Megan|Good News~2020;Traumazine~2022;Megan~2024
Cardi B||Invasion of Privacy~2018;Am I the Drama?~2025
Queen Latifah||All Hail the Queen~1989;Nature of a Sista'~1991;Black Reign~1993;Order in the Court~1998;The Dana Owens Album~2004;Trav'lin' Light~2007;Persona~2009
MF DOOM|DOOM;Metal Fingers;Viktor Vaughn;King Geedorah|Operation: Doomsday~1999;Take Me to Your Leader~2003;Vaudeville Villain~2003;Venomous Villain~2004~VV2;Mm..Food~2004~MM Food;Born Like This~2009
Royce da 5'9"|Royce da 59;Royce 5 9|Rock City~2002;Death Is Certain~2004;Independent's Day~2005;Street Hop~2009;Success Is Certain~2011;Layers~2016;Book of Ryan~2018;The Allegory~2020
KRS-One|KRS One|Return of the Boom Bap~1993;KRS-One~1995;I Got Next~1997;The Sneak Attack~2001;Spiritual Minded~2002;Kristyles~2003;Keep Right~2004;Life~2006;Hip Hop Lives~2007;Maximum Strength~2008;The BDP Album~2012;Now Hear This~2015;Between da Protests~2020
AZ||Doe or Die~1995;Pieces of a Man~1998;9 Lives~2001;Aziatic~2002;A.W.O.L.~2005;The Format~2006;Undeniable~2008;Legendary~2009;Doe or Die II~2021;Truth Be Told~2023
Masta Ace||Take a Look Around~1990;Disposable Arts~2001;A Long Hot Summer~2004;MA Doom: Son of Yvonne~2012;The Falling Season~2016;A Breukelen Story~2018;Richmond Hill~2024
Rapsody||The Idea of Beautiful~2012;Laila's Wisdom~2017;Eve~2019;Please Don't Cry~2024
Freddie Gibbs|Gangsta Gibbs|ESGN~2013;Shadow of a Doubt~2015;You Only Live 2wice~2017;Freddie~2018;Soul Sold Separately~2022
Schoolboy Q|ScHoolboy Q|Setbacks~2011;Habits & Contradictions~2012;Oxymoron~2014;Blank Face LP~2016;Crash Talk~2019;Blue Lips~2024
` );

// C.R.E.A.M. performers: RCA/Sony's official release metadata and audio
// https://www.youtube.com/watch?v=OhVn19ICQZc
// https://music.apple.com/us/song/1746566980
const trackCredits = read(`
Nuthin' but a "G" Thang|Dr. Dre;Snoop Dogg|1992|Nuthin But a G Thang;Nothin But a G Thang
California Love|2Pac;Dr. Dre;Roger Troutman|1995
Juicy|The Notorious B.I.G.|1994
Lose Yourself|Eminem|2002
Gin and Juice|Snoop Dogg|1993
C.R.E.A.M.|Wu-Tang Clan;Method Man;Raekwon;Inspectah Deck;Buddha Monk|1993|CREAM
Ms. Jackson|OutKast|2000|Miss Jackson
Work It|Missy Elliott|2002
Doo Wop (That Thing)|Lauryn Hill|1998|Doo Wop;That Thing
Shook Ones, Pt. II|Mobb Deep|1995|Shook Ones;Shook Ones Part 2
Still D.R.E.|Dr. Dre;Snoop Dogg|1999|Still Dre
99 Problems|Jay-Z|2003
Gold Digger|Kanye West;Jamie Foxx|2005
A Milli|Lil Wayne|2008
Super Bass|Nicki Minaj|2010
HUMBLE.|Kendrick Lamar|2017
Hotline Bling|Drake|2015
No Role Modelz|J. Cole|2014
It Was a Good Day|Ice Cube|1992|Today Was a Good Day
In da Club|50 Cent|2003|In the Club
Rapper's Delight|The Sugarhill Gang|1979|Rappers Delight
Fight the Power|Public Enemy|1989
Push It|Salt-N-Pepa|1987
Walk This Way|Run-DMC;Aerosmith|1986
Sabotage|Beastie Boys|1994
U.N.I.T.Y.|Queen Latifah|1993|UNITY
Get Ur Freak On|Missy Elliott|2001|Get Your Freak On
Hypnotize|The Notorious B.I.G.|1997
Changes|2Pac;Talent|1998
Ruff Ryders' Anthem|DMX|1998|Ruff Ryders Anthem
It's Tricky|Run-DMC|1986
Regulate|Warren G;Nate Dogg|1994
Rosa Parks|OutKast|1998
Scenario|A Tribe Called Quest;Leaders of the New School|1991
B.O.B. (Bombs Over Baghdad)|OutKast|2000|Bombs Over Baghdad;BOB
Electric Relaxation|A Tribe Called Quest|1993
T.R.O.Y. (They Reminisce Over You)|Pete Rock & CL Smooth|1992|They Reminisce Over You;TROY
93 'til Infinity|Souls of Mischief|1993|93 Til Infinity
Mass Appeal|Gang Starr|1994
Respiration|Black Star;Common|1998
Brooklyn Zoo|Ol' Dirty Bastard|1995
Triumph|Wu-Tang Clan;Cappadonna|1997
Ante Up (Robbin-Hoodz Theory)|M.O.P.|2000|Ante Up
Hip Hop|Dead Prez|2000
All Caps|Madvillain|2004
Accordion|Madvillain|2004
Kick, Push|Lupe Fiasco|2006
Day 'n' Nite|Kid Cudi|2008|Day and Night
Crank That (Soulja Boy)|Soulja Boy Tell'em|2007|Crank That
Lemonade|Gucci Mane|2009
March Madness|Future|2015
Bodak Yellow|Cardi B|2017
Savage|Megan Thee Stallion|2020
Ultimate|Denzel Curry|2015
Yonkers|Tyler, the Creator|2011
Peso|A$AP Rocky|2011
Self Care|Mac Miller|2018
King Kunta|Kendrick Lamar|2015
151 Rum|JID|2018
Wesley's Theory|Kendrick Lamar;George Clinton;Thundercat|2015
Thieves in the Night|Black Star|1998
`);

const answersOf=(person,items,artistAliases="")=>items.split(";").map(item=>{
 const [title,year,aliases]=item.split("~");return {title,year,aliases:split(aliases),artist:person,artistAliases:split(artistAliases)};
});
const nonRap=new Set(["Reincarnated","Bible of Love","The Mix-Up","The Dana Owens Album","Trav'lin' Light","Rebirth","Honestly, Nevermind","Speedin' Bullet 2 Heaven","Circles","Entergalactic"]);
const albums=discographies.flatMap(([act,aliases,items])=>answersOf(act,items,aliases)).filter(a=>!nonRap.has(a.title));
const actAnswer=(name, detail="",year="")=>{
 const known=discographies.find(([artist,aliases])=>artist===name||split(aliases).includes(name));
 const extra={
 "2Pac":["Tupac","Tupac Shakur","Makaveli","2 Pac"],
 "The Notorious B.I.G.":["Notorious BIG","Biggie","Biggie Smalls"],
 "Dr. Dre":["Dr Dre","Dre"],
 "Wu-Tang Clan":["Wu Tang","Wu-Tang"],
 "Method Man":["Meth","Clifford Smith"],
 "Raekwon":["Raekwon the Chef","Rae","Corey Woods"],
 "Inspectah Deck":["Inspectah","Deck","Rebel INS","Jason Hunter"],
 "Buddha Monk":["Buddah Monk"],
 "Lauryn Hill":["Ms. Lauryn Hill"],
 "Grandmaster Flash and the Furious Five":["Grandmaster Flash & the Furious Five"],
 "The Sugarhill Gang":["Sugarhill Gang","Sugar Hill Gang"],
 "Salt-N-Pepa":["Salt N Pepa","Salt and Pepa"],
 "Pete Rock & CL Smooth":["Pete Rock and CL Smooth","Pete Rock & C.L. Smooth","Pete Rock & CL"],
 "Black Star":["Mos Def & Talib Kweli","Mos Def and Talib Kweli","Yasiin Bey & Talib Kweli"],
 "Ol' Dirty Bastard":["ODB","Ol Dirty Bastard"],
 "M.O.P.":["MOP","Mash Out Posse"],
 "Madvillain":["MF DOOM & Madlib","MF Doom and Madlib","Madlib & MF DOOM","Madlib and MF DOOM"],
 "Soulja Boy Tell'em":["Soulja Boy","Soulja Boy Tell Em"],
 "JID":["J.I.D."]
 }[name]||[];
 return {title:name,artist:detail,year,aliases:[...new Set([...split(known?.[1]),...extra,...(individualAliases[name]||[])])]};
};
const prompt = (id,family,open,kind,de,en,base,online)=>({
 id,family,open,
 category:en[0],prompt:en[1],detail:de[2],hint:de[3],placeholder:kind==="act"?"Name eingeben …":kind==="track"?"Songtitel eingeben …":"Albumtitel eingeben …",
 copy:{de:{category:de[0],prompt:de[1],detail:de[2],hint:de[3]},en:{category:en[0],prompt:en[1],detail:en[2],hint:en[3],placeholder:kind==="act"?"Enter a name …":kind==="track"?"Enter a song title …":"Enter an album title …"}},
 answers:base.map((a,i)=>({...a,points:a.points ?? (base.length===1?68:Math.min(96,24+Math.round(i*72/(base.length-1))))})),
 ...(online?{catalogLookup:online}:{})
});
const standard=["Der Titel des Originalalbums reicht. Reissues zählen nicht.","Use the original release, not a reissue. The title is enough."];
const decades=year=>Math.floor(+year/10)*10;
const yrText=year=>String(year);
const eraQuestions=Array.from({length:36},(_,i)=>1989+i).filter(y=>![1994,1996,2004].includes(y)).map(year=>{
 const known=albums.filter(a=>+a.year===year);

 return prompt("catalog-year-"+year,"year",true,"album",
 [`ALBEN · ${year}`,`Nenne ein Rap-Album, das ${year} erstmals erschien.`,standard[0],`Ein möglicher Artist: ${known[0]?.artist||"Nas"}.`],
 [`ALBUMS · ${year}`,`Name a rap album first released in ${year}.`,standard[1],`One possible artist: ${known[0]?.artist||"Nas"}.`],known,{year});
}).filter(q=>q.answers.length>0);
const popular=new Set(["Kendrick Lamar","Kanye West","Nas","Jay-Z","Eminem","OutKast","Snoop Dogg","Ice Cube","Lil Wayne","Nicki Minaj","Drake","J. Cole","Travis Scott","DMX","Wu-Tang Clan","Missy Elliott","Busta Rhymes","A Tribe Called Quest","Mobb Deep","De La Soul","Run-DMC","Public Enemy","Common","Beastie Boys","Cypress Hill","Tyler, the Creator"]);
const discographyQuestions=discographies.map(([act,aliases,items])=>{
 const records=answersOf(act,items,aliases);
 const years=[...new Set(records.map(a=>decades(a.year)))].filter(Boolean).join(" / ");
 return prompt("catalog-release-"+slug(act),"discography",popular.has(act),"album",
 ["DISKOGRAFIE",`Nenne ein Studioalbum von ${act}.`,"Ein Studioalbum unter diesem Namen oder einem offiziellen Alias zählt. Gemeinsame Alben unter mehreren Namen zählen hier nicht.",`Mindestens ein Album erschien ${records[0].year}. Weitere Ären: ${years}.`],
 ["DISCOGRAPHY",`Name a studio album by ${act}.`,"Studio albums under this name or an official alias count. Joint albums credited to multiple acts do not.",`At least one album came out in ${records[0].year}. Eras in the catalog: ${years}.`],
 records,{artist:[act,...split(aliases)]});
});
// Credit order is not a rarity scale: lead acts are obvious even on solo songs.
const performerPoints = {
 "Nuthin' but a \"G\" Thang": {"Snoop Dogg": 36},
 "California Love": {"Dr. Dre": 36, "Roger Troutman": 58},
 "C.R.E.A.M.": {"Method Man": 60, "Raekwon": 60, "Inspectah Deck": 60, "Buddha Monk": 90},
 "Still D.R.E.": {"Snoop Dogg": 36},
 "Gold Digger": {"Jamie Foxx": 36},
 "Walk This Way": {"Aerosmith": 36},
 "Changes": {"Talent": 74},
 "Regulate": {"Nate Dogg": 36},
 "Scenario": {"Leaders of the New School": 58},
};
const tracks=trackCredits.map(([title,credits,year,aliases],i)=>{
 // Keep the billed group and add only verified voices on this recording.
 const billed=split(credits);
 const vocals=individualVocals[title]||{};
 const performers=[...new Set([...billed,...Object.keys(vocals)])];
 return prompt("catalog-track-credit-"+slug(title),"track-credit",i<37,"act",
 ["SONGS · CREDITS",`Wer ist auf „${title}“ zu hören?`,`Nenne eine Stimme der Originalversion (${year}) oder den auftretenden Act. Nur weil jemand Mitglied ist oder produziert, zählt der Name nicht.`,`Der gesuchte Name beginnt zum Beispiel mit „${performers[0].slice(0,1)}“.`],
 ["SONGS · CREDITS",`Who performs on “${title}”?`,`Name a voice heard on the original recording (${year}) or the billed performing act. Group membership or production alone doesn’t count.`,`One performer’s name starts with “${performers[0].slice(0,1)}”.`],
 performers.map((p,index)=>({...actAnswer(p,title,year),points:index===0?27:(performerPoints[title]?.[p]??vocals[p]??48)})));
});
const duoTitles = [
 ["Kendrick Lamar","To Pimp a Butterfly","DAMN."],
 ["Kanye West","Late Registration","Yeezus"],
 ["Nas","Illmatic","Stillmatic"],
 ["Jay-Z","Reasonable Doubt","4:44"],
 ["Eminem","Encore","Relapse"],
 ["OutKast","ATLiens","Aquemini"],
 ["Snoop Dogg","Doggystyle","Tha Last Meal"],
 ["Ice Cube","Death Certificate","The Predator"],
 ["Lil Wayne","Tha Carter II","Tha Block Is Hot"],
 ["Nicki Minaj","The Pinkprint","Pink Friday"],
 ["Drake","Take Care","Views"],
 ["J. Cole","Born Sinner","2014 Forest Hills Drive"],
 ["Travis Scott","Rodeo","Astroworld"],
 ["DMX","Grand Champ","It's Dark and Hell Is Hot"],
 ["Wu-Tang Clan","Wu-Tang Forever","Iron Flag"],
 ["Missy Elliott","Supa Dupa Fly","The Cookbook"],
 ["Busta Rhymes","The Coming","Genesis"],
 ["A Tribe Called Quest","The Low End Theory","Midnight Marauders"],
 ["Mobb Deep","The Infamous","Murda Muzik"],
 ["De La Soul","3 Feet High and Rising","Stakes Is High"],
 ["Run-DMC","Raising Hell","Tougher Than Leather"],
 ["Public Enemy","Fear of a Black Planet","It Takes a Nation of Millions to Hold Us Back"],
 ["Common","Be","Like Water for Chocolate"],
 ["Beastie Boys","Licensed to Ill","Paul's Boutique"],
 ["Ghostface Killah","Supreme Clientele","Fishscale"],
 ["Tyler, the Creator","Flower Boy","Igor"],
 ["Mac Miller","Swimming","Circles"],
 ["Cardi B","Invasion of Privacy","Am I the Drama?"],
 ["Megan Thee Stallion","Good News","Traumazine"],
 ["A$AP Rocky","Testing","At. Long. Last. A$AP"],
 ["Kid Cudi","Indicud","Passion, Pain & Demon Slayin'"],
 ["Future","DS2","Hndrxx"],
 ["Young Thug","So Much Fun","Punk"],
 ["Queen Latifah","All Hail the Queen","Black Reign"],
 ["The Roots","Things Fall Apart","Phrenology"],
 ["MF DOOM","Operation: Doomsday","Mm..Food"],
 ["E-40","In a Major Way","My Ghetto Report Card"],
 ["Too Short","Born to Mack","Get in Where You Fit In"],
 ["Talib Kweli","Quality","Eardrum"],
 ["Lupe Fiasco","Tetsuo & Youth","Drill Music in Zion"],
 ["Denzel Curry","Ta13oo","Melt My Eyez See Your Future"],
 ["Pusha T","Daytona","It's Almost Dry"],
 ["Danny Brown","Atrocity Exhibition","XXX"],
 ["Little Simz","Grey Area","Sometimes I Might Be Introvert"],
 ["Scarface","The Diary","The Fix"],
 ["Redman","Muddy Waters","Dare Iz a Darkside"],
 ["Gang Starr","Step in the Arena","Moment of Truth"],
 ["Cypress Hill","Black Sunday","Skull & Bones"],
 ["AZ","Doe or Die","The Format"],
 ["Rapsody","Laila's Wisdom","Eve"],
 ["Masta Ace","Disposable Arts","A Long Hot Summer"],
 ["Schoolboy Q","Oxymoron","Blank Face LP"],
 ["Freddie Gibbs","ESGN","Soul Sold Separately"],
 ["KRS-One","Return of the Boom Bap","I Got Next"],
 ["Royce da 5'9\"","Layers","Book of Ryan"]
];
const pairQuestions=duoTitles.map(([act,a,b],i)=>prompt("catalog-pair-"+slug(act),"album-pair",i<28,"act",
 ["ALBEN · GLEICHER ACT",`Wer veröffentlichte sowohl „${a}“ als auch „${b}“?`,"Gesucht ist der Act, dem beide Alben zugeschrieben sind.",`Der Name beginnt mit „${act[0]}“.`],
 ["ALBUMS · SAME ACT",`Who released both “${a}” and “${b}”?`,"Name the act credited as the lead on both records.",`The name starts with “${act[0]}”.`],
 [actAnswer(act,a+" / "+b)]));

const titleFilters=[
 ["question-mark","ein Fragezeichen","a question mark",s=>s.includes("?")],
 ["exclamation","ein Ausrufezeichen","an exclamation mark",s=>s.includes("!")],
 ["colon","einen Doppelpunkt","a colon",s=>s.includes(":")],
 ["ampersand","ein Und-Zeichen (&)","an ampersand (&)",s=>s.includes("&")],
 ["number-at-start","eine Ziffer am Anfang","a digit at the start",s=>/^\d/u.test(s.trim())],
 ["long","mindestens sieben Wörter","at least seven words",s=>norm(s).split(" ").length>=7],
 ["exact-two","genau zwei Wörter","exactly two words",s=>norm(s).split(" ").length===2],
 ["exact-three","genau drei Wörter","exactly three words",s=>norm(s).split(" ").length===3],
 ["money","das Wort „money“","the word “money”",s=>/\bmoney\b/iu.test(s)],
 ["life","das Wort „life“","the word “life”",s=>/\blife\b/iu.test(s)],
 ["world","das Wort „world“","the word “world”",s=>/\bworld\b/iu.test(s)],
 ["black","das Wort „black“","the word “black”",s=>/\bblack\b/iu.test(s)],
 ["no","das Wort „no“ am Anfang","the word “no” at the start",s=>/^no\b/iu.test(s)],
 ["two","eine 2 oder das Wort „two“","the digit 2 or the word “two”",s=>/2|\btwo\b/iu.test(s)],
 ["love","das Wort „love“","the word “love”",s=>/\blove\b/iu.test(s)],
 ["vol","eine Volumenangabe wie „Vol.“","a volume marker such as “Vol.”",s=>/\bvol(?:ume)?\.?\s+(?:\d+|[ivx]+)\b/iu.test(s)],
 ["parentheses","einen Zusatz in runden Klammern","a parenthetical subtitle",s=>/\([^()]+\)/u.test(s)]
];
export const titleChecks=Object.freeze({...Object.fromEntries(titleFilters.map(([id,,,test])=>[id,test])),...volumeTitleChecks});
const titleQuestions=titleFilters.map(([type,de,en,test],i)=>{
 const entries=albums.filter(a=>test(a.title));
 return prompt("catalog-title-"+type,"title-rule",i<13,"album",
 ["TITELREGEL",`Nenne ein Rap-Album. Der Titel muss ${de} enthalten.`,"Nur die offizielle Schreibweise zählt. Bei Wortregeln gelten Zahlengruppen und ein & als eigene Wörter.",`Mindestens ein passendes Album ist aus dem Jahr ${entries[0]?.year||1998}.`],
 ["TITLE RULE",`Name a rap album whose title contains ${en}.`,"Use the canonical title spelling. When counting words, a group of digits or & counts as one word.",`At least one matching album is from ${entries[0]?.year||1998}.`],
 entries,{title:type});
}).filter(q=>q.answers.length>0);
const regionData=read(`
nyc-boroughs|aus einem der fünf New Yorker Bezirke|from one of New York City’s five boroughs|New York|Nas;Jay-Z;The Notorious B.I.G.;Wu-Tang Clan;A Tribe Called Quest;Big Daddy Kane;KRS-One;Mobb Deep;Nicki Minaj;Busta Rhymes;A$AP Rocky;Cam'ron;MF DOOM;Beastie Boys;Run-DMC
bay-area|aus der San Francisco Bay Area|from the San Francisco Bay Area|Oakland oder Vallejo/Oakland or Vallejo|E-40;Too Short;MC Hammer;Mac Dre;Souls of Mischief;Hieroglyphics;Keak da Sneak;The Jacka;Mistah F.A.B.;Digital Underground;Del the Funky Homosapien;Paris;Sage the Gemini;G-Eazy;Saweetie;Kamaiyah
chicago|aus Chicago|from Chicago|South Side|Kanye West;Common;Lupe Fiasco;Chance the Rapper;Twista;Chief Keef;Lil Durk;G Herbo;Noname;Mick Jenkins;Saba;Vic Mensa;Da Brat
detroit|aus Detroit|from Detroit|Motor City|Eminem;Royce da 5'9";Danny Brown;Big Sean;Proof;D12;Slum Village;J Dilla;Obie Trice;Esham;BabyTron;Boldy James;42 Dugg;Sada Baby
atlanta|aus Atlanta oder der direkten Metropolregion|from Atlanta or its immediate metro area|East Point oder Decatur/East Point or Decatur|OutKast;T.I.;Gucci Mane;Ludacris;Future;Young Thug;Migos;Lil Baby;21 Savage;Killer Mike;JID;Playboi Carti;Gunna;2 Chainz;Waka Flocka Flame;Goodie Mob;Dungeon Family;Latto;Lil Jon;Soulja Boy Tell'em
houston|aus Houston|from Houston|Texas|Scarface;Geto Boys;Lil Flip;Slim Thug;Paul Wall;Chamillionaire;Z-Ro;Trae tha Truth;Devin the Dude;Travis Scott;Megan Thee Stallion;Don Toliver;Maxo Kream;Fat Pat;DJ Screw
new-orleans|aus New Orleans|from New Orleans|Louisiana|Lil Wayne;Juvenile;Master P;Birdman;Mystikal;B.G.;C-Murder;Silkk the Shocker;Currensy;Mia X;Big Freedia;Jay Electronica;Mannie Fresh;Soulja Slim;Hot Boys
uk|aus dem Vereinigten Königreich|from the UK|London oder Manchester/London or Manchester|Little Simz;Stormzy;Dave;Skepta;Dizzee Rascal;Kano;AJ Tracey;Wiley;Roots Manuva;The Streets;Lady Leshurr;Ms Dynamite;Giggs;Loyle Carner;Central Cee;Ghetts;Akala;Krept & Konan
canada|aus Kanada|from Canada|Toronto|Drake;Kardinal Offishall;K'naan;Maestro Fresh Wes;k-os;Choclair;Shad;The Rascalz;Nav;Tory Lanez;Pressa;Jazz Cartier;Belly;Haviah Mighty;Cadence Weapon
philadelphia|aus Philadelphia|from Philadelphia|Pennsylvania|The Roots;Black Thought;Meek Mill;Freeway;Beanie Sigel;Eve;Schoolly D;DJ Jazzy Jeff & the Fresh Prince;State Property;Philly's Most Wanted;Lil Uzi Vert;Tierra Whack;Pnb Rock;Jedi Mind Tricks;Vinnie Paz
munich|aus München|from Munich|Bayern/Bavaria|Blumentopf;Main Concept;Ali As;Roger Rekless;Keno;Fatoni;Edgar Wasser
hamburg|aus Hamburg|from Hamburg|Hamburg|Beginner;Samy Deluxe;Fettes Brot;Deichkind;Fünf Sterne Deluxe;Gzuz;Bonez MC;187 Strassenbande;Dynamite Deluxe;Dendemann;Ferris MC;Jan Delay;Disarstar
`);
const geo=regionData.map(([id,de,en,hint,list],i)=>prompt("catalog-city-"+id,"scene",i<10,"act",
 ["SZENEN · HERKUNFT",`Nenne einen Rap-Act ${de}.`,"Solo-Acts und Gruppen zählen, wenn sie in der Region aufgewachsen sind oder ihre Karriere dort aufgebaut haben.",`Such in der Szene rund um ${hint.split("/")[0]}.`],
 ["SCENES · ORIGINS",`Name a rap act ${en}.`,"Solo acts and groups count if they grew up or established their career in that scene.",`Look at the scene around ${hint.split("/").at(-1)}.`],
 [...new Set(split(list).filter(name=>!name.endsWith(" OMIT")))].map(name=>actAnswer(name))));
const compiled=[...eraQuestions,...discographyQuestions,...titleQuestions,...geo,...tracks,...pairQuestions];
export const expandedQuestions=[...compiled,...compileVolumeTwo({prompt,actAnswer,discographies,albums})];

