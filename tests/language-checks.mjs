import assert from "node:assert/strict";
import {pool,OPEN_BAG_KEY,legacyBagKey} from "../pool.js";
import {ui,getQuestionCopy,LANGUAGE_KEY} from "../i18n.js";
import {questionCopy} from "../prompt-translations.js";
import {readFileSync} from "node:fs";

assert.equal(Object.keys(questionCopy).length+pool.filter(q=>q.copy).length,pool.length);
for(const q of pool) for(const lang of ["de","en"]) {
 const copy=getQuestionCopy(q,lang);
 for(const key of ["prompt","category","detail","hint","placeholder"])assert.ok(copy[key]?.trim(),q.id+":"+lang+":"+key);
 assert.notEqual(getQuestionCopy(q,"de").prompt,getQuestionCopy(q,"en").prompt);
}
const nodes=new Map();
class MockElement {
 constructor(){this.dataset={};this.events={};this.children=[];this.attributes={};this.style={setProperty:(name,value)=>{this.style[name]=value;}};}
 addEventListener(name,fn){this.events[name]=fn;}
 setAttribute(name,value){this.attributes[name]=value;}
 removeAttribute(name){delete this.attributes[name];}
 replaceChildren(...nodes){this.children=nodes;}
 append(...nodes){this.children.push(...nodes);}
 focus(){}
 querySelectorAll(){return this.children;}
}
const element=id=>{if(!nodes.has(id))nodes.set(id,new MockElement());return nodes.get(id);};
element("depth-scale").replaceChildren(...Array.from({length:5},()=>new MockElement()));
const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
const annotated={};
for(const [attr,field] of [["data-copy","copy"],["data-aria-copy","ariaCopy"],["data-dives","dives"]]){
 annotated["["+attr+"]"]=[...html.matchAll(new RegExp(attr+'="([^"]+)"',"g"))].map(([,value])=>{
  if(field!=="dives")for(const lang of ["de","en"])assert.equal(typeof ui[lang][value],"string",value);
  const el=new MockElement();el.dataset[field]=value;return el;
 });
}
globalThis.document={documentElement:{},getElementById:element,querySelector:element,querySelectorAll:s=>annotated[s],createElement:()=>new MockElement()};
globalThis.window={matchMedia:()=>({matches:true})};
const cream=pool.find(q=>q.copy?.de.prompt==="Wer ist auf „C.R.E.A.M.“ zu hören?");
assert.ok(cream);
assert.deepEqual(cream.answers.map(a=>a.title),["Wu-Tang Clan","Method Man","Raekwon","Inspectah Deck","Buddha Monk"]);
const jackson=pool.find(q=>q.id==="catalog-track-credit-ms-jackson");
const memory=new Map([[legacyBagKey("open"),JSON.stringify(["title-the",cream.id,jackson.id,...pool.filter(q=>q.id!=="title-the"&&q.id!==cream.id&&q.id!==jackson.id&&q.catalogRelease!==3).map(q=>q.id)])]]);

globalThis.localStorage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};
await import("../game.js");
const activate=(id,name,event={})=>element(id).events[name](event);
const setLang=value=>activate("language-switch","change",{target:{name:"language",value}});
assert.equal(document.documentElement.lang,"de");
assert.equal(element("pool-size").textContent,"700+ FRAGEN · 6 PRO TAUCHGANG");
assert.match(element("prompt").textContent,/^Nenne .*„The“/);
element("guess").value="The life of pablo";
await activate("hint","click");
assert.match(element("feedback").textContent,/Max\. 60 Punkte/);
const bagBefore=memory.get(OPEN_BAG_KEY);
setLang("en");
assert.equal(document.documentElement.lang,"en");
assert.equal(element("pool-size").textContent,"700+ QUESTIONS · 6 PER DIVE");
assert.equal(memory.get(LANGUAGE_KEY),"en");
assert.equal(memory.get(OPEN_BAG_KEY),bagBefore);
assert.match(element("prompt").textContent,/^Name a rap album.*“The”/);
assert.match(element("feedback").textContent,/Up to 60 points/);
assert.equal(element("guess").value,"The life of pablo");
assert.equal(element("hint").disabled,true);
await activate("guess-form","submit",{preventDefault(){}});
assert.equal(element("result-title").textContent,"The Life of Pablo");
assert.equal(element("result-meta").textContent,"Kanye West · 2016 · with hint");
assert.equal(element("earned").textContent,"+270 m");
setLang("de");
assert.equal(element("result-meta").textContent,"Kanye West · 2016 · mit Tipp");
assert.equal(element("round-no").textContent,"RUNDE 01 / 06");
assert.equal(element("progress").children.length,6);
assert.equal(element("dive-length").disabled,true);
activate("next","click");
assert.equal(element("prompt").textContent,"Wer ist auf „C.R.E.A.M.“ zu hören?");
element("guess").value="raekwon";
await activate("guess-form","submit",{preventDefault(){}});
assert.equal(element("result-title").textContent,"Raekwon");
assert.equal(element("earned-points").textContent,"+60 Punkte");
assert.equal(element("reward-score").textContent,"+60 Punkte");
assert.equal(element("reward-pop").hidden,false);
assert.equal(element("reward-pop").dataset.tier,"solid");
setLang("en");
assert.equal(element("reward-score").textContent,"+60 points");
activate("next","click");
assert.match(element("prompt").textContent,/Ms\. Jackson/);
element("guess").value="andre 3k";
await activate("guess-form","submit",{preventDefault(){}});
assert.equal(element("result-title").textContent,"André 3000");
assert.equal(element("earned-points").textContent,"+27 points");
activate("next","click");
for(let n=4;n<=6;n++){activate("skip","click");activate("next","click");}
assert.equal(element("tracklist").children.length,6);
assert.match(element("finish-score").textContent,/114 points/);
assert.equal(element("tracklist").children[3].children[0].children[0].textContent,"Skipped");
console.log(pool.length+" DE/EN questions covered; switching preserves prompt, bag, input and hint; Pablo scores, results translate.");
