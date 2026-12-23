// Privacy-minimal pageview and owner-only Analytics launcher for Deep Cut.
// No identifiers, cookies, browser storage, user input, scores, or URL data
// are included in analytics. The separate owner check uses the existing
// Vinylify session solely to decide whether to reveal the private link.
const SITE_ORIGIN="https://deepcut.jnstbr.com";
const COLLECTOR="https://vinyl.jnstbr.com/api/analytics/view";
const OWNER_CHECK="https://vinyl.jnstbr.com/api/analytics/owner";
const VIEW="game";

export function referrerCategory(value) {
  if (!value) return "direct";
  try {
    const url=new URL(value);
    if (!["http:","https:"].includes(url.protocol)) return "external";
    const host=url.hostname.toLowerCase();
    if (host==="jnstbr.com" || host.endsWith(".jnstbr.com")) return "internal";
    if (/^(?:www\.)?google\.(?:com|at|de|ch|co\.uk|fr|it|es|nl|ca|com\.au)$/.test(host)
        || ["bing.com","www.bing.com","search.yahoo.com","duckduckgo.com","www.duckduckgo.com","search.brave.com","www.ecosia.org"].includes(host)) return "search";
    if (["reddit.com","facebook.com","instagram.com","youtube.com","tiktok.com","linkedin.com","twitter.com","x.com","bsky.app"].some(root=>host===root || host.endsWith("."+root)) || ["t.co","youtu.be"].includes(host)) return "social";
  } catch { /* No referrer text is retained. */ }
  return "external";
}
export function deviceCategory(win) {
  try {
    const media=query=>win.matchMedia(query).matches;
    if (media("(pointer: coarse)")) return media("(max-width: 700px)") ? "mobile" : "tablet";
    if (media("(pointer: fine)")) return "desktop";
  } catch { /* Unsupported media query API. */ }
  return "unknown";
}
export function optedOut(win,nav) {
  return nav.globalPrivacyControl===true ||
    [nav.doNotTrack,win.doNotTrack,nav.msDoNotTrack].some(value=>value==="1" || value==="yes" || value===1);
}
export function initAnalytics(win,doc,nav,request) {
  const menu=doc.getElementById("deepcut-admin");
  if (menu) { menu.hidden=true; menu.open=false; }
  // Development builds and copies on arbitrary origins must never collect.
  if (win.location.origin!==SITE_ORIGIN || typeof request!=="function") return;
  let active=false,viewSent=false,ownerEpoch=0;
  function deactivate() {
    active=false;
    ownerEpoch++;
    if (menu) { menu.hidden=true; menu.open=false; }
  }
  async function checkOwner(epoch) {
    try {
      const response=await request(OWNER_CHECK,{method:"GET",credentials:"include",mode:"cors",cache:"no-store",referrerPolicy:"no-referrer"});
      if (!response.ok) return;
      const result=await response.json();
      if (active && epoch===ownerEpoch && result?.owner===true) menu.hidden=false;
    } catch { /* Fail closed, without affecting gameplay. */ }
  }
  function activate() {
    if (doc.prerendering || doc.visibilityState==="hidden" || active) return;
    active=true;
    if (!viewSent) {
      // A single actual document entry, not rounds, language changes or renders.
      viewSent=true;
      if (!optedOut(win,nav)) {
        const payload={view:VIEW,referrer:referrerCategory(doc.referrer),device:deviceCategory(win)};
        try {
          Promise.resolve(request(COLLECTOR,{
            method:"POST",mode:"cors",credentials:"omit",cache:"no-store",
            referrerPolicy:"no-referrer",headers:{"Content-Type":"text/plain"},
            body:JSON.stringify(payload)
          })).catch(()=>{});
        } catch { /* Analytics must not interfere with the game. */ }
      }
    }
    if (menu) void checkOwner(++ownerEpoch);
  }
  doc.addEventListener("visibilitychange",()=>{ if (doc.visibilityState==="hidden") deactivate(); else activate(); });
  doc.addEventListener("prerenderingchange",activate);
  win.addEventListener("pagehide",deactivate);
  win.addEventListener("pageshow",activate);
  activate();
}

if (typeof window!=="undefined" && typeof document!=="undefined" && typeof navigator!=="undefined")
  initAnalytics(window,document,navigator,typeof fetch==="function" ? fetch.bind(window) : undefined);
