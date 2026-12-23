import assert from "node:assert/strict";
import {initAnalytics,referrerCategory,deviceCategory,optedOut} from "../analytics.js";

const endpoint="https://vinyl.jnstbr.com/api/analytics/view";
const ownerEndpoint="https://vinyl.jnstbr.com/api/analytics/owner";
const tick=()=>new Promise(resolve=>setImmediate(resolve));
function fixture({owner=false, origin="https://deepcut.jnstbr.com", referrer="", nav={}, hidden=false, prerendering=false, pointer="fine", small=false, respondOwner}={}) {
  const dEvents=new Map(),wEvents=new Map(),calls=[];
  const menu={hidden:false,open:true};
  const doc={getElementById:id=>id==="deepcut-admin"?menu:null,referrer,visibilityState:hidden?"hidden":"visible",prerendering,
    addEventListener:(name,fn)=>dEvents.set(name,fn)};
  const win={location:{origin,href:origin+"/?query=SECRET#PRIVATE"},
    matchMedia:query=>({matches:query==="(pointer: coarse)"?pointer==="coarse":query==="(pointer: fine)"?pointer==="fine":small}),
    addEventListener:(name,fn)=>wEvents.set(name,fn)};
  const request=async(url,options)=>{
    calls.push({url,options});
    if (url===ownerEndpoint) return respondOwner?respondOwner():{ok:true,json:async()=>({owner})};
    return {ok:true};
  };
  initAnalytics(win,doc,nav,request);
  return {doc,win,menu,calls,fireDoc:name=>dEvents.get(name)?.(),fireWindow:name=>wEvents.get(name)?.(),
    views:()=>calls.filter(x=>x.url===endpoint),owners:()=>calls.filter(x=>x.url===ownerEndpoint)};
}

assert.equal(referrerCategory(""),"direct");
assert.equal(referrerCategory("https://vinyl.jnstbr.com/discover?q=secret"),"internal");
assert.equal(referrerCategory("https://www.google.at/search?q=secret"),"search");
assert.equal(referrerCategory("https://old.reddit.com/r/private"),"social");
assert.equal(referrerCategory("https://eviljnstbr.com/x"),"external");
assert.equal(referrerCategory("https://jnstbr.com.evil.example/x"),"external");
assert.equal(referrerCategory("https://jnstbr.com@evil.example/x"),"external");
assert.equal(referrerCategory("https://some-private.example/path?q=sensitive#record"),"external");
assert.equal(deviceCategory({matchMedia:s=>({matches:s==="(pointer: coarse)"||s==="(max-width: 700px)"})}),"mobile");
assert.equal(deviceCategory({matchMedia:s=>({matches:s==="(pointer: coarse)"})}),"tablet");
assert.equal(deviceCategory({matchMedia:s=>({matches:s==="(pointer: fine)"})}),"desktop");
assert.equal(deviceCategory({}),"unknown");
assert.equal(optedOut({}, {globalPrivacyControl:true}),true);
assert.equal(optedOut({doNotTrack:"1"},{}),true);

const anonymous=fixture({referrer:"https://www.google.at/search?q=secret"});
await tick();
assert.equal(anonymous.menu.hidden,true);
assert.equal(anonymous.views().length,1);
assert.equal(anonymous.owners().length,1);
const view=anonymous.views()[0];
assert.deepEqual(JSON.parse(view.options.body),{view:"game",referrer:"search",device:"desktop"});
assert.deepEqual(Object.keys(JSON.parse(view.options.body)).sort(),["device","referrer","view"]);
assert.equal(view.options.method,"POST");
assert.equal(view.options.credentials,"omit");
assert.equal(view.options.referrerPolicy,"no-referrer");
assert.equal(view.options.headers["Content-Type"],"text/plain");
assert.equal(view.options.body.includes("secret"),false);
assert.equal(anonymous.owners()[0].options.credentials,"include");
assert.equal(anonymous.owners()[0].options.referrerPolicy,"no-referrer");
assert.equal(anonymous.owners()[0].options.body,undefined);
anonymous.fireWindow("pageshow");anonymous.fireDoc("visibilitychange");
assert.equal(anonymous.views().length,1);assert.equal(anonymous.owners().length,1);

const owner=fixture({owner:true});
assert.equal(owner.menu.hidden,true);
await tick();assert.equal(owner.menu.hidden,false);
owner.menu.open=true;owner.fireWindow("pagehide");
assert.equal(owner.menu.hidden,true);assert.equal(owner.menu.open,false);
owner.fireWindow("pageshow");await tick();
assert.equal(owner.menu.hidden,false);assert.equal(owner.views().length,1);
assert.equal(owner.owners().length,2);

const malformed=fixture({respondOwner:()=>({ok:true,json:async()=>({owner:"true"})})});
await tick();assert.equal(malformed.menu.hidden,true);
const denied=fixture({respondOwner:()=>({ok:false,json:async()=>({owner:true})})});
await tick();assert.equal(denied.menu.hidden,true);
const fault=fixture({respondOwner:()=>Promise.reject(Error("network"))});
await tick();assert.equal(fault.menu.hidden,true);
const wrong=fixture({origin:"https://evil.example"});
await tick();assert.equal(wrong.calls.length,0);assert.equal(wrong.menu.hidden,true);
const dnt=fixture({nav:{doNotTrack:"1"}});
assert.equal(dnt.views().length,0);assert.equal(dnt.owners().length,1);
const gpc=fixture({nav:{globalPrivacyControl:true}});
assert.equal(gpc.views().length,0);assert.equal(gpc.owners().length,1);
const prerender=fixture({prerendering:true,hidden:true});
assert.equal(prerender.calls.length,0);
prerender.doc.prerendering=false;prerender.doc.visibilityState="visible";prerender.fireDoc("prerenderingchange");prerender.fireWindow("pageshow");
assert.equal(prerender.views().length,1);assert.equal(prerender.owners().length,1);

let late;
const sleeping=fixture({respondOwner:()=>new Promise(r=>late=r)});
sleeping.doc.visibilityState="hidden";sleeping.fireDoc("visibilitychange");
late({ok:true,json:async()=>({owner:true})});
await tick();assert.equal(sleeping.menu.hidden,true);
assert.equal(sleeping.views().length,1);
console.log("Deep Cut analytics: privacy fields, page entry deduplication, owner-only visibility, errors, lifecycle, DNT/GPC and dev origins verified.");
