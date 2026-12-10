import {questionCopy} from "./prompt-translations.js";

export const LANGUAGE_KEY="deepcut-language-v1";
export const ui={
 de:{
  meta:"Sechs oder zehn Hip-Hop-Fragen. Je seltener deine richtige Antwort, desto tiefer tauchst du.",
  edition:"HIP-HOP UNTER WASSER",sound:"Beat",soundOff:"aus",soundOn:"an",soundReady:"bereit",brand:"DEEP CUT Startseite",language:"Sprache",rules:"Spielregeln",questionMode:"Fragenmodus",openMode:"Mix",expertMode:"Nische",
  active:"TAUCHGANG AKTIV",pool:(n,k)=>`${n}+ FRAGEN · ${k} PRO TAUCHGANG`,
  length:"Tauchganglänge",dives:n=>`${n} Runden`,depth:"TAUCHTIEFE",points:n=>n===1?"1 Punkt":`${n} Punkte`,
  round:"RUNDE",pick:"Deine Antwort",submit:"Antwort prüfen",checking:"Prüfe …",skip:"Überspringen",hint:"Tipp anzeigen",
  online:"KATALOG + ONLINE",curated:"KURATIERTER KATALOG",progress:"Rundenfortschritt",
  surface:"OBERFLÄCHE",light:"LICHTZONE",twilight:"DÄMMERZONE",deep:"TIEFSEE",midnight:"MITTERNACHTSZONE",abyss:"ABYSSALZONE",hadal:"HADALZONE",fact:"MEERESFAKT",factSource:"Quelle",
  next:"Nächste Runde",showResult:"Ergebnis anzeigen",onlineAccepted:"ONLINE BESTÄTIGT",dusty:"SELTENER FUND",deepCut:"GEHEIMTIPP",
  solid:"GUTER TREFFER",classic:"KLASSIKER",skipped:"Übersprungen",possible:"Ein möglicher Geheimtipp",withHint:"mit Tipp",
  finished:"TAUCHGANG ABGESCHLOSSEN",finishTitle:"Das war dein Tauchgang.",finishDepth:"Tauchtiefe",restart:"Nochmal spielen",copy:"Ergebnis kopieren",copied:"Ergebnis kopiert.",
  footBrand:"DEEP CUT / HIP-HOP UNTER WASSER",footNote:"Kuratierte Seltenheit · Online-Abgleich je nach Frage",closeRules:"Spielregeln schließen",
  rulesLabel:"DEEP CUT / SPIELANLEITUNG",rulesTitle:"Je seltener, desto besser.",
  rule1:"Im Mix kommen breite Kategorien; Nische spielt Fragen zu bestimmten Artists, Crews und Tracklists. Wähle Modus und Länge vor dem ersten gewerteten Versuch. ",
  rule2:"Jeder Punkt bringt dich 10 Meter tiefer. Die Seltenheit im festen Katalog ist redaktionell geschätzt und keine Spielerstatistik. Online bestätigte Antworten erhalten einen festen Punktwert.",
  rule3:"Die feste Antwortliste wird zuerst geprüft. Bei „Katalog + Online“ wird ein unbekannter Musiktitel zusätzlich in Wikidata nachgeschlagen. Fehlen eindeutige Daten, ist die Antwort nicht automatisch falsch.",
  rulesNote:"Maximal 6.000 Meter bei 6 Runden oder 10.000 Meter bei 10 Runden. Ein Tipp begrenzt die Runde auf 60 Punkte.",
  rulesDone:"Los geht’s",empty:"Gib zuerst eine Antwort ein.",loading:"Nicht im Startkatalog. Ich prüfe den Titel online …",hintLimit:"Max. 60 Punkte in dieser Runde.",
  onlyCatalog:"Nicht im Antwortkatalog dieser Runde. Das heißt nicht automatisch, dass deine Antwort falsch ist.",
  unavailable:"Der Online-Katalog ist gerade nicht erreichbar. Versuch’s noch einmal oder überspringe die Runde.",
  notFound:"Kein eindeutiger Titeleintrag. Versuch es mit „Albumtitel von Künstler“.",
  unverified:"Der Titel lässt sich für diese Frage nicht eindeutig bestätigen. Das heißt nicht, dass die Antwort falsch ist.",
  ambiguous:"Mehrere Veröffentlichungen tragen diesen Titel. Ergänze den Künstler: „Albumtitel von Künstler“.",
  outOfCategory:"Diesen Titel gibt es, aber die Metadaten passen nicht zur Regel dieser Runde.",
  missingMetadata:"Der Titel wurde gefunden, aber die Metadaten reichen nicht aus, um die Regel zu bestätigen.",
  enterTitle:"Gib einen konkreten Albumtitel ein."
 },
 en:{
  meta:"Six or ten hip-hop questions. The rarer your valid answer, the deeper you dive.",
  edition:"UNDERWATER HIP-HOP ARCADE",sound:"Beat",soundOff:"off",soundOn:"on",soundReady:"ready",brand:"DEEP CUT home",language:"Language",rules:"How to play",questionMode:"Question mode",openMode:"Mix",expertMode:"Niche",
  active:"DIVE ACTIVE",pool:(n,k)=>`${n}+ QUESTIONS · ${k} PER DIVE`,
  length:"Dive length",dives:n=>`${n} rounds`,depth:"DIVE DEPTH",points:n=>n===1?"1 point":`${n} points`,
  round:"ROUND",pick:"Your pick",submit:"Lock in",checking:"Checking …",skip:"Skip",hint:"Show hint",
  online:"CATALOG + ONLINE",curated:"CURATED CATALOG",progress:"Round progress",
  surface:"SURFACE",light:"SUNLIGHT ZONE",twilight:"TWILIGHT ZONE",deep:"DEEP SEA",midnight:"MIDNIGHT ZONE",abyss:"ABYSSAL ZONE",hadal:"HADAL ZONE",fact:"OCEAN FACT",factSource:"Source",
  next:"Next round",showResult:"Show results",onlineAccepted:"VERIFIED ONLINE",dusty:"DUSTY CRATE",deepCut:"DEEP CUT",
  solid:"SOLID PICK",classic:"CLASSIC",skipped:"Skipped",possible:"One possible deep cut",withHint:"with hint",
  finished:"DIVE COMPLETE",finishTitle:"That’s your dive.",finishDepth:"dive depth",restart:"Play again",copy:"Copy result",copied:"Result copied.",
  footBrand:"DEEP CUT / UNDERWATER ARCADE",footNote:"Curated rarity · Online lookup on selected prompts",closeRules:"Close rules",
  rulesLabel:"DEEP CUT / HOW TO PLAY",rulesTitle:"The rarer, the better.",
  rule1:"Mix gives you broad categories. Niche is for artist discographies, crews and tracklists. Choose mode and length before your first scored pick or skip.",
  rule2:"Every point takes you 10 metres deeper. Rarity in the built-in catalog is editorial, not based on player stats. Answers verified online earn a fixed score.",
  rule3:"The game checks its built-in answers first. If you see “Catalog + Online”, unfamiliar music titles are checked against Wikidata. An unverified title isn’t necessarily wrong.",
  rulesNote:"Up to 6,000 metres in a 6-round dive or 10,000 metres in a 10-round dive. Using a hint caps that round at 60 points.",
  rulesDone:"Let’s dive",empty:"Enter an answer first.",loading:"Not in the built-in catalog. Checking the title online …",hintLimit:"Up to 60 points in this round.",
  onlyCatalog:"That isn’t in this round’s answer catalog. It doesn’t necessarily mean the answer is wrong.",
  unavailable:"The online catalog isn’t available right now. Try again or skip the round.",
  notFound:"No clear title match. Try “album title by artist”.",
  unverified:"That title couldn’t be verified for this prompt. It doesn’t mean the answer is wrong.",
  ambiguous:"Several releases share this title. Add the artist: “album title by artist”.",
  outOfCategory:"That title exists, but its metadata doesn’t match this round’s rule.",
  missingMetadata:"The title was found, but there isn’t enough metadata to verify the rule.",
  enterTitle:"Enter a specific album title."
 }
};
export const formatters={de:new Intl.NumberFormat("de-AT"),en:new Intl.NumberFormat("en-GB")};
export function getQuestionCopy(d,language){return {...d,...questionCopy[d.id]?.[language],...d.copy?.[language]};}
export function lookupFeedback(result){
 const known={lookupInvalid:"enterTitle",lookupNotFound:"notFound",lookupAmbiguous:"ambiguous",lookupUnverified:"unverified",lookupUnavailable:"unavailable",ambiguous:"ambiguous",category:"outOfCategory","out-of-category":"outOfCategory",metadata:"missingMetadata","missing-metadata":"missingMetadata","invalid-input":"enterTitle"};
 if(result?.messageKey && known[result.messageKey])return known[result.messageKey];
 if(result?.message?.startsWith("Mehrere Projekte"))return "ambiguous";
 return {"not-found":"notFound",unverified:"unverified",unavailable:"unavailable",ambiguous:"ambiguous","category-mismatch":"outOfCategory","out-of-category":"outOfCategory","missing-metadata":"missingMetadata"}[result?.status] || "unverified";
}
