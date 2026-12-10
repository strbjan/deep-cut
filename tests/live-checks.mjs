import assert from "node:assert/strict";
import {resolveOnline} from "../live.js";
const claim = value => ({rank:"normal",mainsnak:{datavalue:{value}}});
const ids = (...items) => items.map(id => claim({id}));
const project = (title, year, performerIds = ["Q162634"], genres = ["Q11401"], kinds = ["Q482994","Q169930"]) => ({
  labels:{en:{value:title}},claims:{
    P31:ids(...kinds), P175:ids(...performerIds), P136:ids(...genres),
    P577:year ? [claim({time:"+" + year + "-01-01T00:00:00Z",precision:11})] : []
  }
});
const records = {
  Q3278730:project("The Mail Man",1993),
  Q001:project("Tha Hall of Game",1996,["Q162634"],["Q11401"],["Q208569"]),
  Q002:project("Another Mail Man",1996,["Q900"],["Q11401"],["Q208569"]),
  Q003:project("Another Mail Man",1996,["Q162634"],["Q11401"],["Q208569"]),
  Q004:project("Missing Year",null),
  Q900:{labels:{en:{value:"Other Artist"}},aliases:{en:[{value:"Otherartist"}]}}
};
let calls = 0;
globalThis.fetch = async (target, options) => {
  calls++;
  const url = new URL(target);
  assert.equal(url.origin,"https://www.wikidata.org");
  assert.equal(url.searchParams.get("origin"),"*");
  assert.equal(options.credentials,"omit");
  if (url.searchParams.get("action") === "wbsearchentities") {
    const term = url.searchParams.get("search").toLowerCase();
    if (term === "offline") return new Response("",{status:429});
    return Response.json({search:Object.entries(records).filter(([,e])=>e.labels.en.value.toLowerCase()===term)
      .map(([id,e])=>({id,label:e.labels.en.value}))});
  }
  return Response.json({entities:Object.fromEntries(url.searchParams.get("ids").split("|").map(id=>[id,records[id]]))});
};
const e40 = {status:"accepted",answer:{title:"The Mail Man",artist:"E-40",year:1993,points:45}};
assert.deepEqual(await resolveOnline(1,"The Mail Man von E-40"),e40);
const afterFirst = calls;
assert.deepEqual(await resolveOnline(1,"The Mail Man von E-40"),e40);
assert.equal(calls,afterFirst,"success did not use cached result");
assert.deepEqual(await resolveOnline(1,"E40 – The Mail Man"),e40);
assert.equal((await resolveOnline(1,"The Mail Man von E-41")).status,"unverified");
assert.equal((await resolveOnline(3,"The Mail Man von E-40")).status,"unverified");
assert.equal((await resolveOnline(1,"Tha Hall of Game von E40")).status,"accepted");
assert.match((await resolveOnline(1,"Another Mail Man")).message,/Mehrere/);
assert.equal((await resolveOnline(1,"Another Mail Man von E-40")).status,"accepted");
assert.equal((await resolveOnline(1,"Missing Year")).status,"unverified");
assert.equal((await resolveOnline(1,"Unknown")).status,"not-found");
assert.equal((await resolveOnline(1,"Offline")).status,"unavailable");
console.log("Live lookup: example, variant, other album, category, ambiguity, missing metadata, cache, and rate-limit checks passed.");
