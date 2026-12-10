export const SPOT_KEY="deepcut-ocean-spots-v1";
export const OCEAN_SPOTS=Object.freeze({
 coral:{en:"Coral Garden",de:"Korallengarten",wildlife:["turtle","seahorse","ray"]},
 kelp:{en:"Kelp Forest",de:"Kelpwald",wildlife:["seal","seahorse","crab"]},
 wreck:{en:"Wreck Bay",de:"Wrackbucht",wildlife:["shark","ray","octopus"]},
 basalt:{en:"Basalt Canyon",de:"Basaltschlucht",wildlife:["squid","crab","eel"]},
 ice:{en:"Ice Shelf",de:"Eisschelf",wildlife:["narwhal","penguin","seal"]},
});
const keys=Object.keys(OCEAN_SPOTS);
const known=key=>Object.hasOwn(OCEAN_SPOTS,key);

export function createOceanSpots(saved,rng=Math.random){
 let current=known(saved?.current)?saved.current:null;
 let rest=current&&Array.isArray(saved.rest)?[...new Set(saved.rest.filter(id=>known(id)&&id!==current))]:[];
 const advance=()=>{
  if(!rest.length){
   // Exhaust this bag before reshuffling. Exclude the last pick from the
   // first draw of the next bag without removing it from the cycle.
   const candidates=keys.filter(id=>id!==current);
   const id=candidates[Math.floor(rng()*candidates.length)];
   rest=keys.filter(key=>key!==id);
   current=id;
   return current;
  }
  current=rest.splice(Math.floor(rng()*rest.length),1)[0];
  return current;
 };
 if(!current)advance();
 return {current:()=>current,advance,snapshot:()=>({current,rest:[...rest]})};
}
