import {questionSets,reserve,consume,bagKey,legacyBagKey,upgradeBag,catalogBucket,RUN_LENGTH} from "./pool.js";
import * as online from "./live.js?v=fbf40e4497";
import {ui,formatters,getQuestionCopy,lookupFeedback,LANGUAGE_KEY} from "./i18n.js";
import {createFactFeed,makeShipController,oceanZone} from "./depth-travel.js";
import {depthFacts} from "./depth-facts-data.js";
import {startSeaLife} from "./pixel-life.js?v=0d8b2738ca";
import {createOceanSpots,OCEAN_SPOTS,SPOT_KEY} from "./ocean-spots.js";
import {bindBeat} from "./dive-beat.js";
import {createRewardFX,rewardTier} from "./dive-rewards.js";

const $=id=>document.getElementById(id);
const factFeed=createFactFeed(depthFacts);
const stage=$("dive-scene");
let savedSpot;
try{savedSpot=JSON.parse(localStorage.getItem(SPOT_KEY)||"null");}catch{/* In-memory site bag. */}
const diveSites=createOceanSpots(savedSpot);
function showDiveSite(){
 const id=diveSites.current();
 const art=$("ocean-location");
 // Keep the site fixed while changing question mode, length or language.
 if(stage.dataset.spot!==id){art.setAttribute("src","spot-"+id+".webp");stage.dataset.spot=id;}
 $("dive-site").textContent=OCEAN_SPOTS[id][language];
 try{localStorage.setItem(SPOT_KEY,JSON.stringify(diveSites.snapshot()));}catch{/* In-memory site bag. */}
}
bindBeat($("sound"),stage);
const rewardFX=createRewardFX(stage,$("reward-pop"),$("reward-shade"));
if(typeof ResizeObserver==="function"){
 const updateViewport=()=>stage.style.setProperty("--scene-height",stage.clientHeight+"px");
 new ResizeObserver(updateViewport).observe(stage);updateViewport();
}
const steer=makeShipController(stage,document.querySelector(".sub"),document.querySelector(".sub-body"));
let round=0, results=[], hinted=false, finished=false, checking=false, rounds=[], pending=[], selectedLength=RUN_LENGTH;
let feedbackState=null,copyState=null;
const MODE_KEY="deepcut-question-mode-v1";
let selectedMode="open";
try{if(localStorage.getItem(MODE_KEY)==="expert")selectedMode="expert";}catch{/* In-memory mode. */}
let activeMode=selectedMode;
let language="de";
try{if(localStorage.getItem(LANGUAGE_KEY)==="en")language="en";}catch{/* In-memory language. */}
const t=()=>ui[language], number=n=>formatters[language].format(n), current=()=>getQuestionCopy(rounds[round],language);
const hasLookup=d=>online.canLookupQuestion?.(d)??Number.isInteger(d.onlineIndex);
const lookup=(d,guess)=>online.resolveQuestionOnline?online.resolveQuestionOnline(d,guess):online.resolveOnline(d.onlineIndex,guess);

function readBag(){
 try{
  const fresh=localStorage.getItem(bagKey(activeMode));
  if(fresh!==null&&fresh!==undefined)return JSON.parse(fresh);
  return upgradeBag(JSON.parse(localStorage.getItem(legacyBagKey(activeMode))||"[]"),questionSets[activeMode]);
 }catch{return [];}
}
function persistBag(){try{localStorage.setItem(bagKey(activeMode),JSON.stringify(pending));}catch{/* Still playable without storage. */}}
function startRun(){
 if(activeMode!==selectedMode){activeMode=selectedMode;pending=readBag();}
 const next=reserve(pending,Math.random,selectedLength,questionSets[activeMode]);
 rounds=next.rounds;pending=next.queue;persistBag();drawScale();
}
function drawScale(){
 $("pool-size").textContent=t().pool(catalogBucket,rounds.length);
 const ticks=[];
 for(let meters=0;meters<=rounds.length*1000;meters+=250){
  const tick=document.createElement("span");
  tick.style.setProperty("--tick",meters);
  tick.className=meters%500===0?"major":"minor";
  if(meters%500===0)tick.textContent=number(meters)+" m";
  ticks.push(tick);
 }
 $("depth-scale").replaceChildren(...ticks);
}
const normalized=s=>s.normalize("NFKD").toLowerCase().replace(/\p{M}/gu,"").replace(/&/g," and ").replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/\s+/g," ");
const variants=s=>{const n=normalized(s);return [n,n.replace(/^(the|a|an) /,""),n.replace(/ /g,"")];};
const names=a=>[a.title,...a.aliases].flatMap(t=>[
 ...variants(t),...[a.artist,...(a.artistAliases||[])].filter(Boolean).flatMap(n=>[...variants(n+" "+t),...variants(t+" "+n),...variants(t+" von "+n),...variants(t+" by "+n)])]);
const exact=(d,q)=>{const qs=variants(q);return d.answers.find(a=>names(a).some(x=>qs.includes(x)));};
const pad=n=>String(n).padStart(2,"0");
const resultScore=()=>results.reduce((a,b)=>a+b.score,0);
const displayAnswer=a=>a.artist?a.artist+" – "+a.title:a.title;

function renderFeedback(){
 const el=$("feedback");
 el.textContent=!feedbackState?"":feedbackState.key==="hint"?current().hint+" · "+t().hintLimit:t()[feedbackState.key];
 el.dataset.kind=feedbackState?.kind||"";el.hidden=!feedbackState;
}
function writeFeedback(key="",kind=""){feedbackState=key?{key,kind}:null;renderFeedback();}
function updateMode(){ const locked=!finished&&(checking||results.length>0);$("dive-length").disabled=locked;$("question-mode").disabled=locked; }
function renderFact(){
 const current=factFeed.current();
 const card=$("depth-fact");card.hidden=!current;
 if(!current)return;
 const {fact,marker}=current;
 $("fact-label").textContent=number(marker)+" m · "+t().fact;
 $("fact-text").textContent=fact[language];
 $("fact-source").textContent=t().factSource+": "+fact.source;
 $("fact-source").setAttribute("href",fact.url);
}
function progress(){
 const score=resultScore(), depth=score*10, ratio=Math.min(1,score/(rounds.length*100));
 $("score").textContent=number(depth);$("point-score").textContent=t().points(score);
 stage.style.setProperty("--dive",ratio);stage.style.setProperty("--darken",depth/10000*.29);
 steer(depth,rounds.length*1000,results.filter(({score})=>score>0).length);
 const zone=oceanZone(depth);stage.dataset.zone=zone;
 $("dive-zone").textContent=t()[zone];
 factFeed.advance(depth);renderFact();
 $("progress").replaceChildren(...rounds.map((_,i)=>{const n=document.createElement("li");n.textContent=pad(i+1);n.dataset.state=i<results.length?"done":i===round&&!finished?"current":"later";if(n.dataset.state==="current")n.setAttribute("aria-current","step");return n;}));
}
function updateRoundCounter(){
 $("round-no").textContent=t().round+" "+pad(round+1)+" / "+pad(rounds.length);
 $("next").textContent=round===rounds.length-1?t().showResult:t().next;
}
function updateQuestion(){
 const d=current();
 $("category").textContent=d.category;
 $("lookup-mode").textContent=hasLookup(d)?t().online:t().curated;
 $("prompt").textContent=d.prompt;$("prompt-detail").textContent=d.detail;
 $("guess").placeholder=d.placeholder;
 $("submit").textContent=checking?t().checking:t().submit;
 updateRoundCounter();
}
function floatIn(panel){
 if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const content=panel.querySelector(".panel-content");
 for(const animation of content.getAnimations())animation.cancel();
 content.animate([{opacity:.3,transform:"translateY(12px)"},{opacity:1,transform:"translateY(0)"}],{duration:380,easing:"cubic-bezier(.21,.65,.31,1)"});
}
function draw(){
 pending=consume(pending,rounds[round].id);persistBag();
 $("guess").value="";$("guess").disabled=false;$("submit").disabled=false;
 $("skip").disabled=false;$("hint").disabled=false;$("reveal").hidden=true;$("play").removeAttribute("data-revealed");$("play").setAttribute("aria-labelledby","prompt");$("guess-form").hidden=false;
 hinted=false;writeFeedback();updateQuestion();progress();updateMode();floatIn($("play"));
}
function renderReveal(r){
 const a=r.answer;
 if(a){
  $("tier").textContent=t()[rewardTier(r)];
  $("result-title").textContent=a.title;
  $("result-meta").textContent=[a.artist,a.year,r.hinted?t().withHint:""].filter(Boolean).join(" · ");
 }else{
  const deep=[...rounds[round].answers].sort((a,b)=>b.points-a.points)[0];
  $("tier").textContent=t().skipped.toUpperCase();$("result-title").textContent=t().possible;
  $("result-meta").textContent=displayAnswer(deep)+" ("+t().points(deep.points)+")";
 }
 $("earned").textContent="+"+number(r.score*10)+" m";
 $("earned-points").textContent="+"+t().points(r.score);
 $("reward-score").textContent=$("earned-points").textContent;
 $("reward-label").textContent=$("tier").textContent;
}
function record(a){
 if(results.length!==round||finished)return;
 const score=a?(hinted?Math.min(a.points,60):a.points):0;
 const r={answer:a,score,hinted};
 results.push(r);progress();updateMode();writeFeedback();
 $("guess").disabled=true;$("submit").disabled=true;$("skip").disabled=true;$("hint").disabled=true;
 $("guess-form").hidden=true;$("reveal").hidden=false;renderReveal(r);
 if(score)rewardFX.show(rewardTier(r));else rewardFX.clear();
 $("play").setAttribute("data-revealed","");$("play").setAttribute("aria-labelledby","result-title");
 $("next").focus();
}
function renderFinish(){
 $("finish-score").textContent=number(resultScore()*10)+" m "+t().finishDepth+" · "+t().points(resultScore());
 $("tracklist").replaceChildren(...results.map((r,i)=>{
  const li=document.createElement("li"), block=document.createElement("div"), h=document.createElement("strong"), subtitle=document.createElement("small"), score=document.createElement("strong");
  h.textContent=r.answer?displayAnswer(r.answer):t().skipped;
  subtitle.textContent=pad(i+1)+" · "+getQuestionCopy(rounds[i],language).category;score.textContent="+"+number(r.score*10)+" m";block.append(h,subtitle);li.append(block,score);return li;
 }));
}
function end(){
 finished=true;$("play").hidden=true;$("finish").hidden=false;progress();updateMode();renderFinish();
 floatIn($("finish"));$("finish-title").tabIndex=-1;$("finish-title").focus();
}
function shareText(){
 return "DEEP CUT · "+t().dives(rounds.length)+" · "+number(resultScore()*10)+" m · "+t().points(resultScore())+
 "\n"+results.map((r,i)=>pad(i+1)+": "+(r.answer?displayAnswer(r.answer):t().skipped)+" (+"+r.score+")").join("\n")+"\n"+location.href;
}
function renderCopy(){$("copied").textContent=copyState==="success"?t().copied:copyState==="fallback"?shareText():"";}
function refreshLanguage(){
 document.documentElement.lang=language;
 showDiveSite();
 document.querySelector('meta[name=description]').content=t().meta;
 $("language-"+language).checked=true;
 document.querySelectorAll("[data-copy]").forEach(el=>{el.textContent=t()[el.dataset.copy];});
 document.querySelectorAll("[data-aria-copy]").forEach(el=>{el.setAttribute("aria-label",t()[el.dataset.ariaCopy]);});
 document.querySelectorAll("[data-dives]").forEach(el=>{el.textContent=t().dives(+el.dataset.dives);});
 drawScale();updateQuestion();progress();renderFeedback();
 if(finished)renderFinish();else if(results[round])renderReveal(results[round]);
 renderCopy();
}
$("guess-form").addEventListener("submit",async event=>{
 event.preventDefault();
 if(checking || finished || results.length!==round)return;
 const value=$("guess").value.trim();
 if(!value){writeFeedback("empty","bad");$("guess").focus();return;}
 const d=rounds[round],answer=exact(d,value);
 if(answer){record(answer);return;}
 if(!hasLookup(d)){
  writeFeedback("onlyCatalog","bad");$("guess").focus();return;
 }
 checking=true;updateMode();
 $("guess-form").setAttribute("aria-busy","true");
 $("submit").disabled=true;$("skip").disabled=true;$("hint").disabled=true;
 $("submit").textContent=t().checking;writeFeedback("loading");
 let external;
 try{external=await lookup(d,value);}catch{external={status:"unavailable"};}
 finally{
  checking=false;updateMode();$("guess-form").removeAttribute("aria-busy");
  $("submit").disabled=false;$("skip").disabled=false;$("hint").disabled=hinted;
  $("submit").textContent=t().submit;
 }
 if(external?.status==="accepted"){record({...external.answer,online:true});return;}
 writeFeedback(lookupFeedback(external),"bad");$("guess").focus();
});
$("hint").addEventListener("click",()=>{hinted=true;$("hint").disabled=true;writeFeedback("hint");});
$("skip").addEventListener("click",()=>record(null));
$("next").addEventListener("click",()=>{if(round+1===rounds.length)end();else{round++;draw();$("guess").focus();}});
$("restart").addEventListener("click",()=>{rewardFX.clear();round=0;results=[];finished=false;factFeed.reset();diveSites.advance();showDiveSite();startRun();$("finish").hidden=true;$("play").hidden=false;copyState=null;renderCopy();draw();$("guess").focus();});
$("copy").addEventListener("click",async()=>{
 try{await navigator.clipboard.writeText(shareText());copyState="success";}catch{copyState="fallback";}
 renderCopy();
});
$("rules-open").addEventListener("click",()=>$("rules").showModal());
$("language-switch").addEventListener("change",event=>{
 if(event.target.name!=="language"||!["de","en"].includes(event.target.value)||event.target.value===language)return;
 language=event.target.value;
 try{localStorage.setItem(LANGUAGE_KEY,language);}catch{/* In-memory language. */}
 refreshLanguage();
});
$("dive-length").addEventListener("change",event=>{
 if(event.target.name!=="dive-length" || (!finished&&(checking||results.length>0)))return;
 selectedLength=Number(event.target.value);
 if(finished)return;
 pending=[rounds[0].id,...pending];
 startRun();
 pending=consume(pending,rounds[0].id);persistBag();
 updateRoundCounter();progress();
});
$("question-mode").addEventListener("change",event=>{
 if(event.target.name!=="question-mode"||(!finished&&(checking||results.length>0)))return;
 const mode=event.target.value;
 if(!Object.hasOwn(questionSets,mode)||selectedMode===mode)return;
 selectedMode=mode;
 try{localStorage.setItem(MODE_KEY,mode);}catch{/* In-memory mode. */}
 if(finished)return;
 // The current question wasn't played. Keep it at the front of its own bag.
 pending=[rounds[0].id,...pending];persistBag();
 startRun();draw();
});
$("mode-open").checked=selectedMode==="open";
$("mode-expert").checked=selectedMode==="expert";
$("dive-6").checked=true;
pending=readBag();startRun();draw();refreshLanguage();
startSeaLife($("sea-life"),()=>oceanZone(resultScore()*10),diveSites.current);
