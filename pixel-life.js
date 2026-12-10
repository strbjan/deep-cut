import {OCEAN_SPOTS} from "./ocean-spots.js";
const fish=[
 ["    h     ","h  mhhm   ","lmmmmmhhmg","h  llmmml ","     l    "],
 ["          ","h  mhhm   ","lmmmmmhhmg","h  llmmml ","     l    "]
];
const dart=[
 ["m    hhm   ","lmmmmhhmmhg","m    lmmll ","      l    "],
 ["     hhm   ","hmmmmhhmmhg","l    lmmll ","m     l    "]
];
const lantern=[
 ["       hhm ","m     hmhmm","lmmmmmhmmmg","m  ggmmmmll","    gl l   "],
 ["       hhm ","m     hmhmm"," hmmmmhmmmg","l  ggmmmmll","m   gl l   "]
];
const javelin=[
 ["         mhh      ","mm   mmmhmmmmm    ","lmmmmmhmmmhmmmgg  ","mm   lllmmlllll   ","       l ml       "],
 ["         mhh      "," m   mmmhmmmmm    ","hmmmmmhmmmhmmmgg  ","lm   lllmmlllll   "," m     l ml       "]
];
const jellyA=[
 "    mmmmm    ",
 "  mmhhhhhmm  ",
 " mlmhhhhhlmm ",
 "mhlmmmmmmllhm",
 "mmmmlllllmmmm",
 " l m l m l l ",
 " l   m m l   ",
 "  l  m l   l ",
 "  l m    l   ",
 "    l  l     "
];
const jellyB=[
 "    mmmmm    ",
 "  mmhhhhhmm  ",
 " mlmhhhhhlmm ",
 "mhlmmmmmmllhm",
 "mmmmlllllmmmm",
 "  l m l m l  ",
 "  l m   l  l ",
 " l   m l   l ",
 "     m   l   ",
 "   l         "
];
// Each depth band has an identifiable silhouette, not just a recolored shoal.
const turtle=[
 "      lll        ","    lmmhhmml  ml ","   lmhmmmmhmllmml","lllmhmhmmhmmmmmml",
 "lllmmmmhmmmmllg  ","   lmmmmmmml     ","   hhlmllhhl     ","    lml   lml    "
];
const squid=[
 "           hhl   ","         hhmml   ","    mmmmhmmllmm  ","l llmmmmmmhmmml  ",
 " lmllmmmmlmmgml  ","  lml lmmmmmm    ","l    ml mmll     "," llll  lll       "
];
const angler=[
 "      mmghg      ","      ml         ","      mlllmmm    ","l    lmmmmmmml   ",
 "lmlmmmhmmmmmmml  ","lmlmmlmmmgmmhml  "," lllmmlmmmmllllll","    lmmllllhhhhhl",
 "     lmmmlmmmmmml","       llllllll  "
];
const isopod=[
 "   lhhhllhhhll  ","  lhmhmhmhmhmhl "," lhmhmhmhmhmhmhl"," lmmmlmmmlmmmml ",
 "  llllllllllll  "," l l l l l l l  "," l l l l l l l  "
];
const snailfish=[
 "   lllmmmhlhml   ","   lhmmmhmhmmml  "," lllmmmmmhmmgmml "," lmmllmmmmmmmml  ",
 "lllml  lmmmmll   ","  llmllmml       ","    llll         "
];
const octopus=[
 "     lhml      ","    lhmmml     ","   lhmmmmml    ","   lmgmmgml    "," llmmmmmmmml   ",
 "llmllmmlmmlmll ","ml lml lml lmml","l ml   ml    lml","  lml  ml   lml"
];
// Original shallow-water silhouettes, independent of the depth fauna.
const wildlifeNew={
 seahorse:[
  "     lhhll     ","    lmhhmmll   ","    lmhmggl    ","     mmlmhmmm  ",
  "   hhmml   ll  ","  lmlhmml      "," lllmhmmml     ","   lmmmml      ",
  "    lmmml      ","     lml       ","     lmm       ","    llml       ",
  "   lml         ","   lml mm      ","    lllml      "
 ],
 ray:[
  "        h       ","       hm      ","      hmhl     ","    hhmhmmhl   ",
  "   hmmhgmhmhll "," llmhhmmmhmmhml","lmmmmmmmhmmml    ","  llllmlmll   ",
  "      lml      ","       lmlml  ","         l  ll"
 ],
 seal:[
  "             lhml    ","            lmhgml   ","    lhmmmmmlmhmmhml  ",
  " lllhmmhmmmmlmhmmllml","lmmmlmmmmmmmmmmlmmml ",
  " ll  lmmhmmmmmmllll  ","     lllmmlmllll     ","        lmll  lml    "
 ],
 crab:[
  " mm           mm  ","hmmml       lmmmh "," lmmll     llmml  ","   ml hhhml ml    ",
  "    lmhggmhl      ","  llmhhmmhmmll    "," lmlmmmmmmmmmll   "," ml llllllll lml  ",
  "ll  ml   lm   ll "
 ],
 shark:[
  "         lm               ","        lmml              ","       lmmml       hhh    ",
  "      lmmmmll  hhhmmmhml  ","l    lhmmmmmmmhmmhmghmmml ",
  "mlllhhmmhmmmmmmmmmmmmmmhml"," lllmmhmmmmhmmmmllllll  ",
  "lml  llllllmmlml          ","          llllmml         ","              lll         "
 ],
 eel:[
  "          lhhmmmmll     ","         lmml    lhl    ","  lll   lmml     lhl    ",
  "llmmml lmhml    lhmhml  ","    lmmlhml     lmhmgml ","      lml        lmmmll "
 ],
 narwhal:[
  "                   hhhh       ","                lmhmmmmhl     ",
  "         lmhmmmhmhmmmgmhl hhhh"," ll   lmhmmmmmhmmmmmmhmlll",
  "llmllmhmmmmmmmmhmmmhmmmmll    "," ll lmmmmmmhmmmmmmmmmmll      ",
  "     llhmmmmllllmlmllll       ","               lmmll          "
 ],
 penguin:[
  "             llh     ","           llhghm    ","        llhhlmmmhm   "," lll  lllhhhmhhhhmll ",
  " lmlmlmhhmhhhml      ","   llmhlhmhmmll      ","     llllmlml        ","          lml        "
 ],
};
const palettes={
 silver:{m:"#5398ac",h:"#b5ddda",l:"#245476",g:"#183c55"},
 jade:{m:"#489e9e",h:"#9ad4b9",l:"#275c7e",g:"#133549"},
 shoal:{m:"#62c9d6",h:"#b9f4e3",l:"#216c94",g:"#0b355c"},
 reef:{m:"#ed956d",h:"#ffcf9c",l:"#854b74",g:"#132b56"},
 deep:{m:"#4671a8",h:"#81a8dc",l:"#1c355d",g:"#aaf7bd"},
 jelly:{m:"#887fce",h:"#bbd0fd",l:"#7192c1",g:"#d2fffb"},
 turtle:{m:"#7ba67b",h:"#eff0a1",l:"#568256",g:"#123543"},
 squid:{m:"#b3699b",h:"#f0b5b3",l:"#715689",g:"#fdffd4"},
 angler:{m:"#556695",h:"#9abac9",l:"#273552",g:"#c8ff91"},
 isopod:{m:"#8f80b5",h:"#ced3eb",l:"#514875",g:"#eaffc6"},
 snailfish:{m:"#c3a9d8",h:"#eecbdf",l:"#6969a6",g:"#fffbe7"},
 octopus:{m:"#a663a3",h:"#e5a89e",l:"#675385",g:"#fdf2d9"},
 seahorse:{m:"#d5a77e",h:"#ffe1a3",l:"#8a5969",g:"#133049"},
 ray:{m:"#9189b4",h:"#d3b8c5",l:"#4b4575",g:"#24354c"},
 seal:{m:"#8fa29a",h:"#ced3ba",l:"#456867",g:"#172e43"},
 crab:{m:"#d47767",h:"#f6b08a",l:"#7d4b68",g:"#213549"},
 shark:{m:"#78a5b1",h:"#c1d9d4",l:"#435f81",g:"#172c4a"},
 eel:{m:"#93a36a",h:"#c5c78b",l:"#48646b",g:"#112e45"},
 narwhal:{m:"#91aace",h:"#d0e9ed",l:"#516990",g:"#263d58"},
 penguin:{m:"#e6e3cf",h:"#44536e",l:"#233957",g:"#edd37e"}
};
function compile(rows){
 const width=Math.max(...rows.map(row=>row.length)), runs=[];
 rows.forEach((row,y)=>{
  for(let start=0;start<row.length;){
   const code=row[start];let end=start+1;
   while(end<row.length&&row[end]===code)end++;
   if(code!==" ")runs.push([start,y,end-start,code]);
   start=end;
  }
 });
 return {width,height:rows.length,runs};
}
const compiled=new Map();
const fract=x=>x-Math.floor(x);
const rand=(i,phase=0)=>fract(Math.sin(i*81.419+phase*37.81)*81328.378);
const wrap=(n,len)=>((n%len)+len)%len;
function drawSprite(ctx,rows,palette,x,y,scale,flip,w,h){
 if(!compiled.has(rows))compiled.set(rows,compile(rows));
 const sprite=compiled.get(rows);
 x=Math.round(x);y=Math.round(y);
 if(x+sprite.width*scale<=0||x>=w||y+sprite.height*scale<=0||y>=h)return;
 for(const [sx,sy,run,code] of sprite.runs){
  const px=x+(flip?sprite.width-sx-run:sx)*scale, py=y+sy*scale;
  if(px+run*scale<=0||px>=w||py>=h)continue;
  ctx.fillStyle=palette[code];
  ctx.fillRect(px,py,run*scale,scale);
 }
}
const schoolFrames={sardine:fish,dart,lantern,javelin};
// Speed is internal canvas pixels/sec; signed speed controls the entry side.
// Each concentration has its own depth lane, start time, and formation.
const groupsByZone={
 shallow:[
  ["sardine","silver",.17, .37, 10,18,.64],
  ["dart","jade",.28, .82,-19,10,.74],
  ["sardine","reef",.48, .70, 5,6,.83],
  ["javelin","shark",.37,.91,-26,3,.72],
  ["sardine","silver",.69,.99, 8,14,.62],
 ],
 twilight:[
  ["sardine","silver",.15,.42, 8,15,.55],
  ["lantern","deep",.30,.9,-14,13,.83],
  ["javelin","shark",.69,.91,-22,2,.69],
  ["lantern","deep",.77,.86, 7,9,.80]
 ],
 deep:[
  ["lantern","deep",.22,.55, 7,12,.82],
  ["lantern","deep",.68,.98,-14,9,.70],
  ["lantern","silver",.46,.92, 3,6,.45]
 ]
};
function paintGroups(ctx,groups,w,h,top,waterHeight,seconds,vertical){
 // Only the schools are scaled back on small devices; rare species still pass by.
 const compact=w<220;
 for(let g=0;g<groups.length;g++){
  const [kind,palette,lane,phase,speed,n,alpha]=groups[g];
  const frames=schoolFrames[kind],reverse=speed<0,tail=reverse?1:-1;
  const scale=1;
  const count=compact&&n>6?Math.ceil(n*.75):n;
  const columns=Math.ceil(Math.sqrt(count*1.35));
  const spacing=scale*(kind==="javelin"?19:kind==="ray"?12:8);
  const reach=columns*spacing+40;
  const back=reverse?reach:45;
  const center=wrap(w*phase+back+seconds*speed,w+reach+45)-back;
  const y=vertical(lane,Math.sin(seconds*(.35+g*.09)+g)*3,.45+g%3*.10);
  const tempo=Math.abs(speed)>12?5:Math.abs(speed)>5?3:1.55;
  ctx.globalAlpha=alpha;
  for(let i=0;i<count;i++){
   const col=i%columns,row=Math.floor(i/columns);
   const shift=tail*(col*spacing+row*2+rand(i+1,g)*5);
   const gap=(row-(count-1)/(columns*2))*scale*5+(rand(i+1,g+13)-.5)*6;
   const sprite=frames[Math.floor(seconds*tempo+rand(i+1,g+3)*3)%2];
   const bob=Math.sin(seconds*.68+i*1.21+g)*1.8;
   drawSprite(ctx,sprite,palettes[palette],center+shift,Math.max(top,y+gap+bob),scale,reverse,w,h);
  }
 }
}
const specimenSpeed={turtle:4,ray:9,seal:16,crab:2,shark:24,eel:11,narwhal:8,
 penguin:19,seahorse:2.5,squid:10,angler:4,isopod:2,snailfish:3,octopus:3};
export const locationWildlife={
 surface:["turtle"],light:["turtle"],twilight:["squid"],
 midnight:["angler","squid"],abyss:["isopod","octopus"],hadal:["snailfish","isopod"]
};
const wildlife={turtle,squid,angler,isopod,snailfish,octopus,...wildlifeNew};
export function paintSeaLife(ctx,w,h,seconds=0,zone="surface",waterline=0,travel=0,spot=null){
 ctx.clearRect(0,0,w,h);
 const top=Math.max(0,Math.min(h,Math.round(waterline)));
 const waterHeight=h-top;
 if(waterHeight<12)return;
 const shallow=zone==="surface"||zone==="light", twilight=zone==="twilight";
 const deep=!shallow&&!twilight;
 // Near wildlife is tied to the water column, then swims across it on its own.
 const vertical=(y,drift,pace)=>top+wrap(waterHeight*y+drift+travel*pace,waterHeight);
 paintGroups(ctx,groupsByZone[shallow?"shallow":twilight?"twilight":"deep"],w,h,top,waterHeight,seconds,vertical);
 if(!shallow){
  for(let i=0;i<(deep?5:4);i++){
   const pulse=Math.sin(seconds*.75+i*2);
   const x=w*(.13+(i%4)*.23)+Math.sin(seconds*.58+i)*8;
   const y=vertical(.16+i*.172,-seconds*(1.1+i*.27),.61);
   ctx.globalAlpha=(deep?.63:.76)+pulse*.13;
   drawSprite(ctx,pulse>0?jellyA:jellyB,palettes.jelly,x,y,(w>=400&&i===0)?2:1,false,w,h);
  }
 }
 const siteWildlife=shallow&&Object.hasOwn(OCEAN_SPOTS,spot)?OCEAN_SPOTS[spot].wildlife:null;
 const specimens=siteWildlife??locationWildlife[zone]??locationWildlife.surface;
 for(let i=0;i<(siteWildlife?siteWildlife.length:shallow?2:4);i++){
  const species=specimens[i%specimens.length], sprite=wildlife[species];
  const move=(specimenSpeed[species]??5)*(i%2===0?1:-1), size=(w>260&&i%2===0)||(siteWildlife&&w>140&&i===0)?2:1;
  const x=wrap(w*(.10+i*.247)+seconds*move+64,w+128)-64;
  const low=species==="isopod"||species==="octopus"||species==="crab";
  const y=vertical((low?.64:.23)+i*(low?.044:.13),Math.sin(seconds*.79+i*2)*4,.65+i*.045);
  ctx.globalAlpha=low?.76:.93;
  if(species==="angler"){
   const glowX=Math.round(x+(move<0?10:7)*size),glowY=Math.round(y);
   ctx.fillStyle="#caff9a";ctx.globalAlpha=.23;
   if(glowX+size+2>0&&glowX-2<w&&glowY-2<h)ctx.fillRect(glowX-2,Math.max(top,glowY-2),size+4,size+4);
   ctx.globalAlpha=.95;
  }
  drawSprite(ctx,sprite,palettes[species],x,Math.max(top,y),size,move<0,w,h);
 }
 // Sparse rising pixels and short glints, independent of the illustrated scroll.
 for(let i=1;i<=29;i++){
  const alpha=(Math.sin(seconds*1.35+i*2)+1)*.5;
  ctx.globalAlpha=(deep?.20:.13)+alpha*(deep?.44:.37);
  ctx.fillStyle=deep?(i%4===0?"#cec0ff":"#80ecd5"):"#c4fcec";
  const x=wrap(rand(i,5)*w+Math.sin(seconds*.52+i)*3,w);
  const y=top+wrap(rand(i,6)*waterHeight-seconds*(i%3+1)*1.5,waterHeight);
  ctx.fillRect(Math.floor(x),Math.floor(y),i%7===0?2:1,i%13===0?2:1);
 }
 ctx.globalAlpha=1;
}

export function startSeaLife(canvas,zone,spot=()=>null){
 if(!canvas?.getContext||typeof window.requestAnimationFrame!=="function")return;
 const ctx=canvas.getContext("2d",{alpha:true});if(!ctx)return;
 const world=canvas.parentElement?.querySelector(".ocean-world");
 const current=canvas.parentElement?.querySelector(".current-marker");
 const media=window.matchMedia("(prefers-reduced-motion: reduce)");
 let frame=0,lastPaint=-Infinity,origin=performance.now();
 function size(){
  const {clientWidth:w,clientHeight:h}=canvas;if(!w||!h)return false;
  const width=Math.max(152,Math.min(450,Math.round(w/2.9)));
  const height=Math.round(h*width/w);
  if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
  ctx.imageSmoothingEnabled=false;
  return true;
 }
 function paint(t){
  if(!size())return;
  const frame=canvas.getBoundingClientRect(), scene=world?.getBoundingClientRect();
  const waterline=scene&&frame.height?(scene.top-frame.top+scene.height*.059)*canvas.height/frame.height:0;
  const near=current?.getBoundingClientRect();
  const travel=near&&frame.height?(near.top-frame.top)*canvas.height/frame.height:0;
  paintSeaLife(ctx,canvas.width,canvas.height,t,zone(),waterline,travel,spot());
 }
 function tick(now){
  frame=0;
  if(media.matches||document.hidden)return;
  if(now-lastPaint>=70){lastPaint=now;paint((now-origin)/1000);}
  frame=window.requestAnimationFrame(tick);
 }
 function sync(){
  if(frame){window.cancelAnimationFrame(frame);frame=0;}
  if(media.matches||document.hidden){paint(0);return;}
  lastPaint=-Infinity;frame=window.requestAnimationFrame(tick);
 }
 if(typeof ResizeObserver==="function")new ResizeObserver(()=>paint(media.matches?0:(performance.now()-origin)/1000)).observe(canvas);
 if(typeof MutationObserver==="function"){
  const stage=canvas.closest(".dive-scene");
  if(stage)new MutationObserver(()=>{if(media.matches)paint(0);}).observe(stage,{attributes:true,attributeFilter:["data-zone","data-spot"]});
 }
 media.addEventListener?.("change",sync);
 document.addEventListener("visibilitychange",sync);
 sync();
}
