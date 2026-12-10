import {OCEAN_SPOTS} from "./ocean-spots.js";
const fishA=[
 "   hh          ",
 "  hhl    mm    ",
 "   lm   mhhmm  ",
 "   mlmmmhhlmhmm",
 "   mmmllmmmlmlg",
 "   lm   mmmmm  ",
 "  mml     m    ",
 "   mm          "
];
const fishB=[
 "         m     ",
 "   m    mhhm   ",
 "   lmm mmhmmhm ",
 "   mmmmhhlmhmml",
 "   lmmllmmlmlmg",
 "   mmm  mmmlmm ",
 "   m     mmm   ",
 "          m    "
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
const fract=x=>x-Math.floor(x);
const rand=(i,phase=0)=>fract(Math.sin(i*81.419+phase*37.81)*81328.378);
const wrap=(n,len)=>((n%len)+len)%len;
function drawSprite(ctx,rows,palette,x,y,scale,flip=false){
 x=Math.round(x);y=Math.round(y);
 for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){
  const color=palette[rows[j][i]];if(!color)continue;
  ctx.fillStyle=color;
  ctx.fillRect(x+(flip?rows[j].length-1-i:i)*scale,y+j*scale,scale,scale);
 }
}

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
 const groups=shallow?8:twilight?6:4;
 // Near wildlife is tied to the water column, then swims across it on its own.
 const vertical=(y,drift,pace)=>top+wrap(waterHeight*y+drift+travel*pace,waterHeight);
 for(let group=0;group<groups;group++){
  const reverse=group%2===1,scale=group===0&&w>=400?2:1;
  const speed=(group%3+3)*(reverse?-.84:1);
  const x=wrap(w*(.58+group*.177)+seconds*speed,w+120)-48;
  const y=vertical(.10+group*.094,Math.sin(seconds*.60+group)*3,.45+group%3*.10);
  const n=deep?3:group%3+4;
  for(let i=0;i<n;i++){
   const shift=reverse?1:-1;
   const body=Math.floor(seconds*5+i+group)%3===1?fishB:fishA;
   const palette=palettes[deep?"deep":group%4===0?"reef":"shoal"];
   ctx.globalAlpha=deep?.63:group%3===0?.81:.61;
   drawSprite(ctx,body,palette,x+shift*(i*11+rand(i,group)*12),y+rand(i,group*2)*22,scale,reverse);
  }
 }
 if(!shallow){
  for(let i=0;i<(deep?5:4);i++){
   const pulse=Math.sin(seconds*.75+i*2);
   const x=w*(.13+(i%4)*.23)+Math.sin(seconds*.58+i)*8;
   const y=vertical(.16+i*.172,-seconds*(1.1+i*.27),.61);
   ctx.globalAlpha=(deep?.63:.76)+pulse*.13;
   drawSprite(ctx,pulse>0?jellyA:jellyB,palettes.jelly,x,y,(w>=400&&i===0)?2:1);
  }
 }
 const siteWildlife=shallow&&Object.hasOwn(OCEAN_SPOTS,spot)?OCEAN_SPOTS[spot].wildlife:null;
 const specimens=siteWildlife??locationWildlife[zone]??locationWildlife.surface;
 for(let i=0;i<(siteWildlife?siteWildlife.length:shallow?2:4);i++){
  const species=specimens[i%specimens.length], sprite=wildlife[species];
  const move=[6,-4,3,-7][i], size=(w>260&&i%2===0)||(siteWildlife&&w>140&&i===0)?2:1;
  const x=wrap(w*(.10+i*.247)+seconds*move,w+100)-24;
  const low=species==="isopod"||species==="octopus"||species==="crab";
  const y=vertical((low?.64:.23)+i*(low?.044:.13),Math.sin(seconds*.79+i*2)*4,.65+i*.045);
  ctx.globalAlpha=low?.76:.93;
  if(species==="angler"){
   const glowX=Math.round(x+(move<0?10:7)*size),glowY=Math.round(y);
   ctx.fillStyle="#caff9a";ctx.globalAlpha=.23;
   ctx.fillRect(glowX-2,Math.max(top,glowY-2),size+4,size+4);ctx.globalAlpha=.95;
  }
  drawSprite(ctx,sprite,palettes[species],x,Math.max(top,y),size,move<0);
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
