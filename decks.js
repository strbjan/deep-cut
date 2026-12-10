const parse = source => source.trim().split("\n").map(line => {
  const [title,artist,year,points,aliases=""] = line.split("|");
  return {title,artist,year,points:Number(points),aliases:aliases.split(";").filter(Boolean)};
});
export const deck = [
{
  category:"Soul rap", prompt:"Name a soul rap album.", detail:"Ein Rap-Album mit hörbarem Soul-Einfluss. Der Albumtitel reicht.", placeholder:"Albumtitel eingeben …",
  hint:"Denk an den Soul-Sampling-Sound von Little Brother. Ihr Debüt reicht schon.",
  answers:parse(`
The College Dropout|Kanye West|2004|20|College Dropout
Late Registration|Kanye West|2005|23
Be|Common|2005|28
Like Water for Chocolate|Common|2000|40
The Miseducation of Lauryn Hill|Lauryn Hill|1998|23|Miseducation of Lauryn Hill
The Blueprint|Jay-Z|2001|21|Blueprint
Below the Heavens|Blu & Exile|2007|53
Modal Soul|Nujabes|2005|47|Modal Soul von Nujabes;Nujabes Modal Soul
The Listening|Little Brother|2003|62|Listening
The Minstrel Show|Little Brother|2005|51|Minstrel Show
Murray's Revenge|Murs & 9th Wonder|2006|74|Murray’s Revenge
Murs 3:16: The 9th Edition|Murs & 9th Wonder|2004|73|Murs 316 The 9th Edition;Murs 3:16
The Ownerz|Gang Starr|2003|53|Ownerz
The Healing|Strange Fruit Project|2006|91|Healing
The Good Fight|Oddisee|2015|68|Good Fight
People Hear What They See|Oddisee|2012|81
One for All|Brand Nubian|1990|60
Madvillainy|Madvillain|2004|31
Mos Def & Talib Kweli Are Black Star|Black Star|1998|48|Mos Def and Talib Kweli Are Black Star;Black Star
Train of Thought|Reflection Eternal|2000|56
Soul Survivor|Pete Rock|1998|74
A Piece of Strange|CunninLynguists|2006|67|Piece of Strange
Strange Journey Volume Three|CunninLynguists|2014|91|Strange Journey Vol 3
The Scenic Route|Panacea|2007|92|Scenic Route
A Prince Among Thieves|Prince Paul|1999|61|A Prince Among Thieves
The Great Escape|Larry June & The Alchemist|2023|51|Great Escape
Dice Game|Apollo Brown & Guilty Simpson|2012|78|Dice Game
Trophies|Apollo Brown & O.C.|2012|80
Everything’s Fine|Jean Grae & Quelle Chris|2018|83|Everythings Fine
The Preface|Elzhi|2008|76|Preface
Detroit Deli (A Taste of Detroit)|Slum Village|2004|79|Detroit Deli
Fantastic, Vol. 2|Slum Village|2000|47|Fantastic Vol 2;Fantastic Volume 2
Chitlin Circuit 1.5|Little Brother|2005|80|The Chitlin Circuit 1.5
Dream Merchant Vol. 2|9th Wonder|2007|84|The Dream Merchant Vol 2;The Dream Merchant Volume 2
`).filter(a=>!["The SPINNA","Conscious Daughters","The American Way","The Scenic Route EP"].includes(a.title))
},{
 category:"West Coast · 90s",prompt:"Name a ’90s West Coast rap project.",detail:"1990–1999, von einem Act der Westküsten-Szene. Alben und EPs zählen.",placeholder:"Albumtitel eingeben …",
 hint:"Los Angeles ist nicht die ganze West Coast. Denk an Oakland, Vallejo oder Sacramento.",
 answers:parse(`
The Chronic|Dr. Dre|1992|19|Chronic
Doggystyle|Snoop Doggy Dogg|1993|20
All Eyez on Me|2Pac|1996|21
Me Against the World|2Pac|1995|25
The Don Killuminati: The 7 Day Theory|Makaveli|1996|32|7 Day Theory;The Don Killuminati
AmeriKKKa's Most Wanted|Ice Cube|1990|34
Death Certificate|Ice Cube|1991|33
Lethal Injection|Ice Cube|1993|44
The Predator|Ice Cube|1992|38|Predator
Regulate… G Funk Era|Warren G|1994|35|Regulate G Funk Era
Dogg Food|Tha Dogg Pound|1995|44
Safe + Sound|DJ Quik|1995|59|Safe and Sound;Safe Sound
Quik Is the Name|DJ Quik|1991|55
Way 2 Fonky|DJ Quik|1992|65
In a Major Way|E-40|1995|56
Federal|E-40|1993|74
The Mail Man|E-40|1993|78|Mail Man;The Mailman;The Mail Man von E-40;Mail Man von E-40
Operation Stackola|Luniz|1995|64
93 'til Infinity|Souls of Mischief|1993|48|93 til Infinity;93 till Infinity
Fear Itself|Casual|1994|79
Focused Daily|Defari|1999|93
Season of da Siccness|Brotha Lynch Hung|1995|78|Season of the Siccness
Music to Driveby|Compton's Most Wanted|1992|77|Music to Drive By
It's a Compton Thang|Compton's Most Wanted|1990|89|Its a Compton Thang
187 He Wrote|Spice 1|1993|81
Kill My Landlord|The Coup|1993|86
Genocide & Juice|The Coup|1994|88|Genocide and Juice
Bizarre Ride II the Pharcyde|The Pharcyde|1992|43|Bizarre Ride II;Bizarre Ride 2 The Pharcyde
Labcabincalifornia|The Pharcyde|1995|52|Lab Cabin California
`).filter(a=>!["Riders of the Storm: The Underwater Album","Return of the Funky Man"].includes(a.title))
},{
 category:"Shaolin",prompt:"Name a solo album by a Wu-Tang Clan member.",detail:"Die Mitglieder selbst, nicht der Clan als Gruppe und keine Affiliate-Acts.",placeholder:"Soloalbum eingeben …",
 hint:"Denk auch an Alben der 2000er von Masta Killa, Inspectah Deck oder U-God.",
 answers:parse(`
Tical|Method Man|1994|22
Tical 2000: Judgement Day|Method Man|1998|46|Tical 2000;Tical 2000 Judgment Day
Tical 0: The Prequel|Method Man|2004|71|Tical 0
4:21… The Day After|Method Man|2006|71|421 The Day After
Liquid Swords|GZA|1995|20
Beneath the Surface|GZA|1999|54
Legend of the Liquid Sword|GZA|2002|67
Pro Tools|GZA|2008|79
Only Built 4 Cuban Linx…|Raekwon|1995|22|Only Built 4 Cuban Linx;Only Built For Cuban Linx
Immobilarity|Raekwon|1999|57
The Lex Diamond Story|Raekwon|2003|78|Lex Diamond Story
Only Built 4 Cuban Linx… Pt. II|Raekwon|2009|46|Only Built 4 Cuban Linx 2;Only Built 4 Cuban Linx Pt 2;Only Built 4 Cuban Linx Part II
Ironman|Ghostface Killah|1996|23|Iron Man
Supreme Clientele|Ghostface Killah|2000|28
Bulletproof Wallets|Ghostface Killah|2001|57
The Pretty Toney Album|Ghostface Killah|2004|66|Pretty Toney Album
Fishscale|Ghostface Killah|2006|40|Fish Scale
More Fish|Ghostface Killah|2006|70
The Big Doe Rehab|Ghostface Killah|2007|78|Big Doe Rehab
Return to the 36 Chambers: The Dirty Version|Ol' Dirty Bastard|1995|33|Return to the 36 Chambers;Return to 36 Chambers
Nigga Please|Ol' Dirty Bastard|1999|46
Bobby Digital in Stereo|RZA|1998|46
Digital Bullet|RZA|2001|75
Birth of a Prince|RZA|2003|76
Uncontrolled Substance|Inspectah Deck|1999|50
The Movement|Inspectah Deck|2003|81|Movement
The Resident Patient|Inspectah Deck|2006|91|Resident Patient
No Said Date|Masta Killa|2004|64
Made in Brooklyn|Masta Killa|2006|79
Selling My Soul|Masta Killa|2012|94
Loyalty Is Royalty|Masta Killa|2017|98
Golden Arms Redemption|U-God|1999|71|Golden Arms
Mr. Xcitement|U-God|2005|87|Mr Xcitement
Dopium|U-God|2009|87
The Pillage|Cappadonna|1998|63|Pillage
The Yin and the Yang|Cappadonna|2001|91|Yin and the Yang
`)
},{
 category:"Dirty South · 90s",prompt:"Name a ’90s Southern rap album.",detail:"1990–1999, aus der Southern-Rap-Szene. Studioalben zählen.",placeholder:"Albumtitel eingeben …",
 hint:"Houston, Memphis, New Orleans, Atlanta: Such einen anderen Ort als beim ersten Einfall.",
 answers:parse(`
Southernplayalisticadillacmuzik|OutKast|1994|23|Southernplayalistic Cadillac Muzik
ATLiens|OutKast|1996|19
Aquemini|OutKast|1998|21
Soul Food|Goodie Mob|1995|42
Still Standing|Goodie Mob|1998|68
World Party|Goodie Mob|1999|79
We Can't Be Stopped|Geto Boys|1991|42
Till Death Do Us Part|Geto Boys|1993|59|Til Death Do Us Part
The Resurrection|Geto Boys|1996|66|Resurrection
Mr. Scarface Is Back|Scarface|1991|50|Mr Scarface Is Back
The World Is Yours|Scarface|1993|60|World Is Yours
The Diary|Scarface|1994|33|Diary
The Untouchable|Scarface|1997|52|Untouchable
Too Hard to Swallow|UGK|1992|56
Super Tight|UGK|1994|57
Ridin' Dirty|UGK|1996|28|Ridin Dirty;Riding Dirty
Mystic Stylez|Three 6 Mafia|1995|38|Mystic Styles
Chapter 1: The End|Three 6 Mafia|1996|57|Chapter 1 The End
Chapter 2: World Domination|Three 6 Mafia|1997|62|Chapter 2 World Domination
Ghetty Green|Project Pat|1999|73
400 Degreez|Juvenile|1998|32|400 Degrees
Chopper City in the Ghetto|B.G.|1999|54
Guerrilla Warfare|Hot Boys|1999|56|Guerilla Warfare
Ice Cream Man|Master P|1996|48
Ghetto D|Master P|1997|39
Life or Death|C-Murder|1998|63
Charge It 2 da Game|Silkk the Shocker|1998|67|Charge It To Da Game
Comin' Out Hard|8Ball & MJG|1993|67|Coming Out Hard
On the Outside Looking In|8Ball & MJG|1994|82
On Top of the World|8Ball & MJG|1995|59
In Our Lifetime, Vol. 1|8Ball & MJG|1999|77|In Our Lifetime
All in the Game|Crime Boss|1995|91
The Dude|Devin the Dude|1998|72|Dude
`).filter(a=>!["2 Low Life Muthas","Da Game Is to Be Sold, Not to Be Told"].includes(a.title))
},{
 category:"Underground · 00s",prompt:"Name an underground rap album from the 2000s.",detail:"2000–2009, aus der Indie- oder Underground-Szene. Der Albumtitel reicht.",placeholder:"Albumtitel eingeben …",
 hint:"Labels wie Def Jux, Anticon, Rhymesayers, Stones Throw oder Rawkus sind gute Startpunkte.",
 answers:parse(`
Madvillainy|Madvillain|2004|23
Mm.. Food|MF DOOM|2004|24|MM Food
Take Me to Your Leader|King Geedorah|2003|43
Vaudeville Villain|Viktor Vaughn|2003|44
The Mouse and the Mask|Danger Doom|2005|44|Mouse and the Mask
Venomous Villain|Viktor Vaughn|2004|76
Deltron 3030|Deltron 3030|2000|42
Labor Days|Aesop Rock|2001|46
Float|Aesop Rock|2000|58
Bazooka Tooth|Aesop Rock|2003|61
None Shall Pass|Aesop Rock|2007|43
The Cold Vein|Cannibal Ox|2001|55|Cold Vein
Fantastic Damage|El-P|2002|59
I'll Sleep When You're Dead|El-P|2007|55|Ill Sleep When Youre Dead
God Loves Ugly|Atmosphere|2002|43
You Can't Imagine How Much Fun We're Having|Atmosphere|2005|68
Lucy Ford: The Atmosphere EPs|Atmosphere|2001|67|Lucy Ford
When Life Gives You Lemons, You Paint That Shit Gold|Atmosphere|2008|48|When Life Gives You Lemons
Shadows on the Sun|Brother Ali|2003|66
The Undisputed Truth|Brother Ali|2007|66|Undisputed Truth
The Many Faces of Oliver Hart|Eyedea|2002|93|How Eye One the Write Too Think
First Born|Eyedea & Abilities|2001|74
E&A|Eyedea & Abilities|2004|78|E and A
Beauty and the Beat|Edan|2005|78
Primitive Plus|Edan|2002|91
Temporary Forever|Busdriver|2002|88
RoadKillOvercoat|Busdriver|2007|89|Road Kill Overcoat
Hope|Sage Francis & Joe Beats|2002|82|Hope Non Prophets
Personal Journals|Sage Francis|2002|67
A Healthy Distrust|Sage Francis|2005|69
The Best Part|J-Live|2001|76|Best Part
All of the Above|J-Live|2002|84
Below the Heavens|Blu & Exile|2007|49
The Listening|Little Brother|2003|51|Listening
The Minstrel Show|Little Brother|2005|48|Minstrel Show
Murray's Revenge|Murs & 9th Wonder|2006|68
A Piece of Strange|CunninLynguists|2006|55|Piece of Strange
Will Rap for Food|CunninLynguists|2001|77
SouthernUnderground|CunninLynguists|2003|77|Southern Underground
Accepted Eclectic|Aceyalone|2001|89
Masters of the Universe|Binary Star|2000|70|Masters of the Universe
`).filter(a=>a.year>="2000")
},{
 category:"Golden Era · Queens",prompt:"Name a ’90s rap album by a Queens act.",detail:"1990–1999, von einer Crew oder einem Rapper aus der Queens-Szene. Studioalben zählen.",placeholder:"Albumtitel eingeben …",
 hint:"Queensbridge ist ein guter Start. Denk aber auch an Jamaica oder Hollis.",
 answers:parse(`
Illmatic|Nas|1994|18
It Was Written|Nas|1996|24
I Am…|Nas|1999|35|I Am
Nastradamus|Nas|1999|53
The Infamous|Mobb Deep|1995|23|Infamous
Hell on Earth|Mobb Deep|1996|34
Juvenile Hell|Mobb Deep|1993|75
Murda Muzik|Mobb Deep|1999|51|Murder Muzik
The War Report|Capone-N-Noreaga|1997|41|War Report
N.O.R.E.|Noreaga|1998|56|NORE
Melvin Flynt – Da Hustler|Noreaga|1999|83|Melvin Flynt Da Hustler
Live and Let Die|Kool G Rap & DJ Polo|1992|59
Wanted: Dead or Alive|Kool G Rap & DJ Polo|1990|55
4,5,6|Kool G Rap|1995|61|456;4 5 6
Roots of Evil|Kool G Rap|1998|75
Mr. Smith|LL Cool J|1995|43|Mr Smith
Mama Said Knock You Out|LL Cool J|1990|35
14 Shots to the Dome|LL Cool J|1993|65|Fourteen Shots to the Dome
Phenomenon|LL Cool J|1997|63
The Low End Theory|A Tribe Called Quest|1991|20|Low End Theory
Midnight Marauders|A Tribe Called Quest|1993|20
People's Instinctive Travels and the Paths of Rhythm|A Tribe Called Quest|1990|39|Peoples Instinctive Travels;People's Instinctive Travels
Beats, Rhymes and Life|A Tribe Called Quest|1996|42|Beats Rhymes Life
The Love Movement|A Tribe Called Quest|1998|49|Love Movement
Bacdafucup|Onyx|1993|46|Back the Fuck Up
All We Got Iz Us|Onyx|1995|54|All We Got Is Us
Shut 'Em Down|Onyx|1998|50|Shut Em Down
Back From Hell|Run-D.M.C.|1990|67
Down with the King|Run-D.M.C.|1993|49
Street Level|The Beatnuts|1994|74|The Beatnuts;Street Level The Beatnuts
Stone Crazy|The Beatnuts|1997|67
A Musical Massacre|The Beatnuts|1999|73|Musical Massacre
`).filter(a=>a.artist!=="Diamond D")
}];

// The rarest curated answer in each round is worth 100 points.
for (const round of deck) {
  const best = Math.max(...round.answers.map(answer => answer.points));
  for (const answer of round.answers) if (answer.points === best) answer.points = 100;
}
