const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cityGame-DAqAFH2t.js","./cityGame-BSlDt7_8.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Kd="modulepreload",Yd=function(s,e){return new URL(s,e).href},pu={},Jd=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=c?.nonce||c?.getAttribute("nonce");i=o(t.map(u=>{if(u=Yd(u,n),u in pu)return;pu[u]=!0;const h=u.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!n)for(let v=a.length-1;v>=0;v--){const g=a[v];if(g.href===u&&(!h||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const p=document.createElement("link");if(p.rel=h?"stylesheet":Kd,h||(p.as="script"),p.crossOrigin="",p.href=u,l&&p.setAttribute("nonce",l),document.head.appendChild(p),h)return new Promise((v,g)=>{p.addEventListener("load",v),p.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})},Zd={channel:"studio-channel",preview:"studio-preview",savePolicy:"studio-save-policy"},oa=/^[a-z0-9][a-z0-9._-]*$/;function Qd(s,e=Zd){const t=c=>{const l=s.querySelector('meta[name="'+c+'"]');return typeof l?.content=="string"&&l.content!==""?l.content:null},n=t(e.channel);let i=null,r="local";if(n!==null){const c=n.split(":");if(c.length!==2||!oa.test(c[0])||!oa.test(c[1]))throw new Error("The page's channel marker is not a game and an environment: "+n);[i,r]=c}const o=t(e.preview);if(o!==null&&!oa.test(o))throw new Error("The page's preview marker is not a release: "+o);const a=t(e.savePolicy);if(a!==null&&a!=="move-or-reset"&&a!=="migrate")throw new Error("The page names a save policy this client does not know: "+a);return{game:i,environment:r,previewRelease:o,savePolicy:a}}function $d(s,e){if(s.game!==null&&s.game!==e.game)throw new Error("This page was served for "+s.game+", and the client is "+e.game+".");return{game:e.game,environment:s.environment,profile:e.profile??"default",slot:e.slot,...s.previewRelease?{previewRelease:s.previewRelease}:{},...s.previewRelease&&e.fixture?{fixture:e.fixture}:{}}}function ep(s){const e={game:s.game,environment:s.environment,profile:s.profile,slot:s.slot,...s.previewRelease===void 0?{}:{previewRelease:s.previewRelease},...s.fixture===void 0?{}:{fixture:s.fixture}};for(const[n,i]of Object.entries(e))if(!oa.test(i))throw new Error("A save address needs a plain "+n+", not "+JSON.stringify(i));if(s.profile==="preview")throw new Error("A profile cannot be named preview.");if(s.previewRelease===void 0)return`${s.game}:${s.environment}:${s.profile}:${s.slot}`;const t=s.fixture===void 0?"":"fixture:"+s.fixture+":";return`${s.game}:${s.environment}:preview:${s.previewRelease}:${t}${s.slot}`}const tp=/\.([a-f0-9]{64})\.[a-z0-9]+$/;function gf(s){return tp.exec(s)?.[1]??null}async function mu(s){const e=globalThis.crypto?.subtle;if(!e)throw new Error("This page cannot check file hashes. Open it over HTTPS or from localhost.");return[...new Uint8Array(await e.digest("SHA-256",new TextEncoder().encode(s)))].map(n=>n.toString(16).padStart(2,"0")).join("")}async function np(s,e){const t=gf(e);let n=await s.text(e);if(t!==null&&await mu(n)!==t&&(n=await s.text(e,!0),await mu(n)!==t))throw new Error(e+": checksum mismatch");return n}async function ip(s,e){return JSON.parse(await np(s,e))}function sp(s){const e=s.fetch??globalThis.fetch.bind(globalThis),t=s.base??document.baseURI,n=s.caches??globalThis.caches,i=new Map,r=Promise.resolve().then(()=>n?.open(s.cacheName)).catch(()=>{});async function o(c,l,u=!1){const h=new URL(c.replace(/^\/+/,""),t),d=gf(c)!==null,f=d?await r:void 0,p=u?void 0:await f?.match(h).catch(()=>{});if(p)return p.text();const v=await e(h,{cache:u?"reload":d?"force-cache":"default",priority:l?"low":"high"});if(!v.ok)throw new Error("Could not load "+c+" ("+v.status+")");const g=await v.text();return l&&f&&(c.endsWith(".json")&&JSON.parse(g),await f.put(h,new Response(g)).catch(()=>{})),g}function a(c,l){let u=i.get(c);return u||(u=o(c,l).finally(()=>i.delete(c)),i.set(c,u)),u}return{json:async c=>JSON.parse(await a(c,!1)),text:(c,l)=>l?o(c,!1,!0):a(c,!1),warm:async c=>{await a(c,!0)}}}class Qi extends Error{}const gu=/^[a-z0-9]+(?:-[a-z0-9]+)*-[a-f0-9]{64}$/;async function Da(s,e){const{game:t,entry:n,pin:i}=e;let r=n;if(i!==void 0){if(!gu.test(i))throw new Qi("The saved release is not a release ID: "+i);r=n.slice(0,n.lastIndexOf("/")+1)+"pinned-"+i+".json"}let o;try{o=await s.json(r)}catch(c){throw new Qi("The release could not be read. "+(c instanceof Error?c.message:""),{cause:c})}if(!o||typeof o!="object"||Array.isArray(o))throw new Qi(r+" is not a release pointer.");const a=o;if(a.schema!==1)throw new Qi(r+" uses a pointer schema this client does not read.");if(typeof a.release!="string"||!gu.test(a.release))throw new Qi(r+" names no release.");if(typeof a.build!="string"||a.build==="")throw new Qi(r+" names no client build.");if(a.game!==t)throw new Qi("This release belongs to "+String(a.game)+", and the client is "+t+".");if(i!==void 0&&a.release!==i)throw new Qi("The retained release does not match the saved one.");return a}class eo extends Error{}const Ar="slots";async function rp(s,e=indexedDB){const t=await new Promise((n,i)=>{const r=e.open(s,1);let o=!1;r.onupgradeneeded=()=>r.result.createObjectStore(Ar),r.onblocked=()=>{o=!0,i(new Error("Close other tabs of this game and retry opening the save."))},r.onerror=()=>i(r.error),r.onsuccess=()=>{o?r.result.close():n(r.result)}});return t.onversionchange=()=>t.close(),{get:n=>new Promise((i,r)=>{const o=t.transaction(Ar,"readonly"),a=o.objectStore(Ar).get(n);o.oncomplete=()=>i(a.result),o.onabort=()=>r(o.error??new Error("Reading the save failed."))}),update:(n,i)=>new Promise((r,o)=>{const a=t.transaction(Ar,"readwrite"),c=a.objectStore(Ar),l=c.get(n);let u;l.onsuccess=()=>{try{for(const[h,d]of i(l.result))c.put(d,h)}catch(h){u=h,a.abort()}},a.oncomplete=()=>r(),a.onabort=()=>o(u??a.error??new Error("The save transaction was interrupted."))}),close:()=>t.close()}}const ka="Another tab saved first. Reload to continue saving.";function op(s,e,t){const n=e+":backup";let i,r=null,o=!1,a=!1,c=!1,l=!1,u=Promise.resolve();function h(m){if(l)return Promise.reject(new Error("The save slot is closed."));const _=u.then(m);return u=_.then(()=>{},()=>{}),_}function d(m){if(m===void 0)return 0;if(!m||!Number.isSafeInteger(m.revision)||m.revision<1)throw new Error("Damaged save slot revision.");return m.revision}async function f(){const m=await s.get(e);if(c=o=a=!1,i=d(m),r=null,m&&m.current!==null)try{if(r=t(m.current),r.header.revision!==m.revision)throw new Error("Damaged current save revision.")}catch(_){if(_ instanceof eo||!m.previous)throw _;if(r=t(m.previous),r.header.revision>=m.revision)throw new Error("Damaged previous save revision.");o=!0}return c=!0,structuredClone(r)}async function p(m,_){await s.update(e,x=>{if(d(x)!==i)throw a=!0,new Error(ka);return _(x)}),i=m,c=!0,o=!1}async function v(m){if(i===void 0||m&&!c)throw new Error("Read the existing save before writing.");if(a)throw new Error(ka);const _=i+1,x=m?{header:{...m.header,revision:_},body:m.body}:null,b=r;await p(_,()=>[[e,{revision:_,current:x,previous:x?b:null}]]),r=x}async function g(){if(i===void 0)throw new Error("Read the existing save before resetting it.");if(a)throw new Error(ka);const m=i+1;await p(m,_=>[..._?[[n,_]]:[],[e,{revision:m,current:null,previous:null}]]),r=null}return{key:e,backupKey:n,get canReset(){return i!==void 0&&!a&&!l},get recovered(){return o},get conflicted(){return a},load:()=>h(f),save(m){const _=structuredClone(m);return h(()=>v(t(_)))},reset:()=>h(()=>v(null)),setAside:()=>h(g),close(){l=!0,u.then(()=>s.close())}}}function bo(s){return!!s&&typeof s=="object"&&!Array.isArray(s)}function ap(s){const{game:e,slot:t,format:n,sections:i}=s,r=new Map;for(const a of s.migrations??[]){if(!Number.isSafeInteger(a.from)||a.from<1||a.from>=n||r.has(a.from))throw new Error("A migration must start from one earlier format, once: "+a.from);r.set(a.from,a)}const o=[n];for(let a=n-1;a>=1&&r.has(a);a--)o.unshift(a);return{game:e,slot:t,format:n,formats:o,fresh:()=>Object.fromEntries(Object.entries(i).map(([a,c])=>[a,c.initial()])),encode(a,c){return{header:{game:e,slot:t,format:n,build:c.build,...c.release===void 0?{}:{release:c.release},revision:0,savedAt:c.savedAt,sections:Object.keys(a).sort()},body:a}},parse(a){if(!bo(a)||!bo(a.header)||!bo(a.body))throw new Error("The save is not a header and a body.");const c=a.header;if(c.game!==e||c.slot!==t)throw new Error("The save belongs to "+String(c.game)+":"+String(c.slot)+", not "+e+":"+t+".");if(!Number.isSafeInteger(c.format)||c.format<1)throw new Error("The save names no format.");if(typeof c.build!="string"||!Number.isSafeInteger(c.revision)||typeof c.savedAt!="number"||c.release!==void 0&&typeof c.release!="string")throw new Error("The save's header is damaged.");const l=c.format;if(l>n)throw new eo("The save was written by a newer version of the game (format "+l+", and this one reads "+n+").");if(!o.includes(l))throw new eo("This version of the game no longer reads save format "+l+".");let u=a.body;for(let d=l;d<n;d++)if(u=r.get(d).migrate(u),!bo(u))throw new Error("The migration from format "+d+" did not return a save body.");const h={...u};for(const[d,f]of Object.entries(i))h[d]=Object.hasOwn(u,d)?f.parse(u[d]):f.initial();return{header:{game:e,slot:t,format:n,build:c.build,...c.release===void 0?{}:{release:c.release},revision:c.revision,savedAt:c.savedAt,sections:Object.keys(h).sort()},body:h}}}}function cp(s,e={}){const t=e.document??document,n=e.window??window,i=e.now??(()=>Date.now());let r,o=!1;function a(){r!==void 0||o||(r=i(),s.pause())}function c(){if(r===void 0||o)return;const d=Math.max(0,i()-r);r=void 0,s.resume(d)}const l=()=>{t.hidden?a():c()},u=d=>{a(),!(d.persisted||o)&&(o=!0,s.close())},h=()=>c();return t.addEventListener("visibilitychange",l),n.addEventListener("pagehide",u),n.addEventListener("pageshow",h),{get paused(){return r!==void 0},get closed(){return o},detach(){t.removeEventListener("visibilitychange",l),n.removeEventListener("pagehide",u),n.removeEventListener("pageshow",h)}}}function lp(s){const e=s.intervalMs??5e3;let t=!1,n=!1,i,r=Promise.resolve(),o;function a(){return clearTimeout(i),i=void 0,r=r.then(async()=>{if(t){t=!1;try{await s.save(),o=void 0}catch(c){t=!0,o=c,s.onError?.(c)}}}),r}return{touch(){n||(t=!0,i??=setTimeout(a,e))},flush:()=>a(),get error(){return o},get unsaved(){return t},stop(){n=!0,clearTimeout(i),i=void 0}}}const up={empties:{units:5,seconds:45,base_yen:150,bonus_yen:0},court:{units:3,seconds:100,base_yen:300,bonus_yen:0},letters:{units:3,seconds:150,base_yen:450,bonus_yen:0},parcel:{units:1,seconds:120,base_yen:400,bonus_yen:0},lunch:{units:1,seconds:105,base_yen:400,bonus_yen:0},driver:{units:1,seconds:230,base_yen:700,bonus_yen:0},supper:{units:1,seconds:155,base_yen:500,bonus_yen:0},market:{units:1,seconds:145,base_yen:450,bonus_yen:0},special:{units:1,seconds:190,base_yen:600,bonus_yen:0},recycle:{units:10,seconds:50,base_yen:120,bonus_yen:40},mail:{units:5,seconds:110,base_yen:350,bonus_yen:75},kitchen:{units:3,seconds:90,base_yen:250,bonus_yen:75},fishing:{units:3,seconds:150,base_yen:400,bonus_yen:100}},hp={bag:{price_yen:600,after_job:"letters"},cart:{price_yen:1200,after_job:"parcel"},tackle:{price_yen:900,after_job:"supper"}},fp={recycling:{regular:3,expert:8},cleaning:{regular:3,expert:8},post:{regular:3,expert:8},delivery:{regular:3,expert:8},cooking:{regular:3,expert:8},fishing:{regular:3,expert:8}},dp={chapter:{min_rate:150,max_rate:250,stock_bowls:6}},pp={sorting:{sack_yen:150,press_yen:300,hire_yen:1200,bundle_yen:60,rush_s:90,press_s:6,route_s:120,storage:12,offline_pct:5,offline_hours:4}},mp={casual:{sessions:2,minutes:4},regular:{sessions:3,minutes:10},engaged:{sessions:5,minutes:16}},gp={plum:{work_min:35,cost_yen:4500,active_yen_min:200},river:{work_min:42,cost_yen:6500,active_yen_min:240},bridge:{work_min:120,cost_yen:26e3,active_yen_min:320},arcade:{work_min:200,cost_yen:74e3,active_yen_min:475},club:{work_min:200,cost_yen:122e3,active_yen_min:750},harbor:{work_min:280,cost_yen:25e4,active_yen_min:1100},headquarters:{work_min:440,cost_yen:55e4,active_yen_min:1500},hillside:{work_min:440,cost_yen:78e4,active_yen_min:2e3},downtown:{work_min:880,cost_yen:188e4,active_yen_min:2600}},vp={call:{speaker:"Shizuku  /  Phone",line:"Don’t try the key. They changed the locks."},boss:{speaker:"You",line:"Where’s the boss?"},empty:{speaker:"Shizuku  /  Phone",line:"Missing. The money’s gone. It’s just us now."},gen:{speaker:"Shizuku  /  Phone",line:"Gen has the spare key. Find him at the scale."},work:{speaker:"Gen",line:"Six men used to carry your bags. Here. Carry your own."},offer:{speaker:"Gen",line:"Bring me five cans. I’ll pay you."},key:{speaker:"Gen",line:"Your pay, the key and a spare fuse."},home:{speaker:"Shizuku  /  Phone",line:"The light in his window… For a second I thought he was back."},desk:{speaker:"You",line:"Even the photo’s gone."},post:{speaker:"Gen",line:"Clear my yard. The postie needs her trolley."},parcel:{speaker:"Postal clerk",line:"One last parcel. Recognise the handwriting?"},stamp:{speaker:"You",line:"His signature. Mailed two days after he vanished."},cook:{speaker:"Cook",line:"He sent it here to keep it quiet. Stay for lunch?"},van:{speaker:"Cook",line:"Kenta’s blocking the van. We owe his crew three weeks’ pay."},kenta:{speaker:"Kenta",line:"You came back. Did you bring our money?"},reply:{speaker:"You",line:"Let the driver through. Your debt’s with me."},run:{speaker:"Kenta",line:"Bring the broth to the cook."},job:{speaker:"You",line:"I’ve got work at the yard. Want first shift?"},yes:{speaker:"Kenta",line:"In writing this time. Ask the fish seller about the last ferry."},river:{speaker:"Fish seller",line:"I saw your boss. Bring a rod. We’ll talk by the water."},clue:{speaker:"Fish seller",line:"He boarded alone. But he bought two tickets. One was in your name."},end:{speaker:"Shizuku  /  Phone",line:"I’ll get the passenger list. Leave the light on for me."},hire:{speaker:"Kenta",line:"First wages I’ve seen in weeks. Go on. I’ve got the yard."}},Fl={Rounds:up,Gear:hp,Practice:fp,Balance:dp,Yard:pp,Profiles:mp,Projects:gp,Story:vp},{Rounds:Fc,Gear:bp,Practice:xp,Balance:_p,Yard:Oc,Profiles:vf,Projects:bf}=Fl,vu=["empties","court","letters","parcel","lunch","driver","supper","market"],yp={Rounds:Fc,Gear:bp,Practice:xp,Balance:_p,Yard:Oc,Profiles:vf,Projects:bf,Story:Fl.Story},tn=(s,e,t,n)=>({id:s,label:e,type:"integer",min:t,max:n,audience:"gameplay"}),Mp={id:"after_job",label:"Available after",type:"reference",ref:"Rounds",audience:"gameplay"},hs=(s,e,t)=>({id:s,label:e,rowKey:"id",schemaVersion:1,rows:Object.keys(yp[s]),fields:t}),wp=[hs("Rounds","Paid rounds",[tn("units","Actions",1,30),tn("seconds","Round seconds",1,3600),tn("base_yen","Wage ¥",1,1e5),tn("bonus_yen","Max extra ¥",0,5e4)]),hs("Gear","Purchases",[tn("price_yen","Cost ¥",1,1e6),Mp]),hs("Practice","Skills",[tn("regular","Regular at",1,100),tn("expert","Expert at",2,500)]),hs("Balance","Targets",[tn("min_rate","Low ¥/min",1,1e4),tn("max_rate","High ¥/min",1,1e4),tn("stock_bowls","Bowls per run",1,99)]),hs("Yard","Sorting yard",[tn("sack_yen","Sack ¥",1,1e5),tn("press_yen","Press ¥",1,1e5),tn("hire_yen","Hire ¥",1,1e5),tn("bundle_yen","Bundle ¥",1,5e3),tn("rush_s","Can rush seconds",12,120),tn("press_s","Press seconds",2,120),tn("route_s","Kenta seconds",10,3600),tn("storage","Bundles",2,100),tn("offline_pct","Away %",0,100),tn("offline_hours","Hours",1,24)]),hs("Profiles","Players",[tn("sessions","Visits per day",1,12),tn("minutes","Minutes per visit",1,90)]),hs("Projects","Future projects",[tn("work_min","Personal minutes",1,5e3),tn("cost_yen","Budget ¥",1,1e8),tn("active_yen_min","Active ¥/min",1,1e5)])];function Sp(s){const e=[],t=s;function n(o,a,c,l){e.push({table:o,row:a,field:c,code:"balance",message:[o,a,c].join(".")+" — "+l})}for(const o of wp)for(const a of o.rows)for(const c of o.fields){const l=t?.[o.id]?.[a]?.[c.id];(c.type==="integer"?typeof l!="number"||!Number.isInteger(l)||l<c.min||l>c.max:!vu.slice(0,7).includes(l))&&n(o.id,a,c.id,"Missing or invalid value")}if(e.length)return e;const i=s;for(const o of Object.keys(Fc)){const a=i.Rounds[o];a.bonus_yen*2>a.base_yen&&n("Rounds",o,"bonus_yen","Limit bonuses to half the base wage."),(vu.includes(o)||o==="special")&&a.units!==Fc[o].units&&n("Rounds",o,"units","Fixed story target count.")}for(const[o,a]of Object.entries(i.Practice))a.expert<=a.regular&&n("Practice",o,"expert","Must exceed Regular.");const r=i.Balance.chapter;if(r.max_rate<=r.min_rate&&n("Balance","chapter","max_rate","Must exceed the low target."),r.stock_bowls%i.Rounds.kitchen.units&&n("Balance","chapter","stock_bowls","Supply whole kitchen shifts."),t?.Story)for(const o of Object.keys(Fl.Story))for(const a of["speaker","line"]){const c=t.Story[o]?.[a];(typeof c!="string"||!c.trim()||c.length>(a==="line"?160:40))&&n("Story",o,a,"Supply a short line.")}return e}function Ep(s){s&&typeof s=="object"&&!("Yard"in s)&&!("Profiles"in s)&&!("Projects"in s)&&(s={...s,Yard:Oc,Profiles:vf,Projects:bf});const e=s?.Yard?.sorting;e&&typeof e=="object"&&!("rush_s"in e)&&(s={...s,Yard:{sorting:{...e,rush_s:Oc.sorting.rush_s}}});const t=Sp(s);if(t.length)throw Error(t[0].message);return s}function wM(s,e,t=s.units){return t<s.units?Math.floor(s.base_yen*t/s.units):s.base_yen+Math.floor(s.bonus_yen*Math.min(e,s.units)/s.units)}const Tp=new Set(["open_shop","seats","carry","hire","expand"]);function jn(s,e){if(!s||typeof s!="object"||Array.isArray(s))throw new Error("The release's "+e+" is not a table.");return s}function $t(s,e,t){const n=s[e];if(typeof n!="number"||!Number.isFinite(n))throw new Error("The release's "+t+"."+e+" is not a number.");return n}function $i(s,e,t){const n=s[e];if(typeof n!="string")throw new Error("The release's "+t+"."+e+" is not text.");return n}function Ua(s,e){const t=Object.entries(s);if(t.length!==1)throw new Error("The release's "+e+" table must hold exactly one row for this build.");return jn(t[0][1],e+"."+t[0][0])}function Ap(s){const e=jn(s,"tables file"),t=Ua(jn(e.Player,"Player"),"Player"),n={speedMps:$t(t,"speed_mps","Player"),carryCap:$t(t,"carry_cap","Player"),loadS:$t(t,"load_s","Player"),payYenPerS:$t(t,"pay_yen_per_s","Player"),hp:$t(t,"hp","Player"),hitDamage:$t(t,"hit_damage","Player"),hitS:$t(t,"hit_s","Player"),healS:$t(t,"heal_s","Player")},i={};for(const[f,p]of Object.entries(jn(e.Goods,"Goods")))i[f]={label:$i(jn(p,"Goods."+f),"label","Goods."+f)};const r=(f,p)=>{const v=$i(f,"good",p);if(!Object.hasOwn(i,v))throw new Error(p+" names a good the release does not have.");return v},o={};for(const[f,p]of Object.entries(jn(e.Sources,"Sources"))){const v=jn(p,"Sources."+f),g="Sources."+f;o[f]={label:$i(v,"label",g),good:r(v,g),stockMax:$t(v,"stock_max",g),restockS:$t(v,"restock_s",g)}}const a={};for(const[f,p]of Object.entries(jn(e.Shops,"Shops"))){const v=jn(p,"Shops."+f),g="Shops."+f;a[f]={label:$i(v,"label",g),good:r(v,g),priceYen:$t(v,"price_yen",g),serveS:$t(v,"serve_s",g),stockCap:$t(v,"stock_cap",g),seats:$t(v,"seats",g)}}const c=[];for(const[f,p]of Object.entries(jn(e.Pads,"Pads"))){const v=jn(p,"Pads."+f),g="Pads."+f,m=$i(v,"kind",g),_=$i(v,"currency",g);if(!Tp.has(m))throw new Error(g+" has a kind this build does not know.");if(_!=="yen"&&!Object.hasOwn(i,_))throw new Error(g+" is paid in something the release does not have.");c.push({id:f,label:$i(v,"label",g),order:$t(v,"order",g),kind:m,currency:_,cost:$t(v,"cost",g),amount:$t(v,"amount",g)})}c.sort((f,p)=>f.order-p.order||(f.id<p.id?-1:1));const l=Ua(jn(e.Crews,"Crews"),"Crews"),u={label:$i(l,"label","Crews"),afterOrder:$t(l,"after_order","Crews"),count:$t(l,"count","Crews"),hp:$t(l,"hp","Crews"),hitDamage:$t(l,"hit_damage","Crews"),windS:$t(l,"wind_s","Crews"),restS:$t(l,"rest_s","Crews")},h=Ua(jn(e.Streets,"Streets"),"Streets"),d={customerS:$t(h,"customer_s","Streets"),walkMps:$t(h,"walk_mps","Streets"),porterMps:$t(h,"porter_mps","Streets")};return{player:n,goods:i,sources:o,shops:a,pads:c,crew:u,street:d}}const Ol=()=>new Error("The save's progress is damaged."),xo=s=>{if(!s||typeof s!="object"||Array.isArray(s))throw Ol();return s},ks=s=>{if(typeof s!="number"||!Number.isInteger(s)||s<0)throw Ol();return s},Na=ap({game:"lantern-district",slot:"main",format:1,sections:{progress:{parse(s){const e=xo(s),t=Object.fromEntries(Object.entries(xo(e.shops)).map(([n,i])=>{if(!/^[a-z][a-z0-9_]*$/.test(n))throw Ol();return[n,{stock:ks(xo(i).stock),cash:ks(xo(i).cash)}]}));return{yen:ks(e.yen),trust:ks(e.trust),padsDone:ks(e.padsDone),padPaid:ks(e.padPaid),crewBeaten:e.crewBeaten===!0,shops:t}},initial:()=>({yen:0,trust:0,padsDone:0,padPaid:0,crewBeaten:!1,shops:{}})}}}),Xn={halfWidth:3.2,wallX:3.9,zMin:2,zMax:50,spawn:{x:.6,z:7},ends:[{x:-1.5,z:-6},{x:1.2,z:58},{x:-5.2,z:24},{x:5.2,z:23.4}]},zc=[{x0:-3.2,x1:Xn.halfWidth,z0:Xn.zMin,z1:Xn.zMax}],Mi={streetTo:62,cross:{z0:62,z1:72,halfLength:46},square:{halfWidth:15,z0:72,z1:102}},bu=[{x0:-3.2,x1:Xn.halfWidth,z0:Xn.zMin,z1:Mi.cross.z0+1},{x0:-46+.7,x1:Mi.cross.halfLength-.7,z0:Mi.cross.z0+.7,z1:Mi.cross.z1-.7},{x0:-15+.7,x1:Mi.square.halfWidth-.7,z0:Mi.cross.z1-1,z1:Mi.square.z1-.7}];function xf(s,e,t,n=0){let i={x:e,z:t},r=1/0;for(const o of s){const a=Math.max(o.x0-n,Math.min(o.x1+n,e)),c=Math.max(o.z0-n,Math.min(o.z1+n,t)),l=(a-e)*(a-e)+(c-t)*(c-t);if(l<r&&(r=l,i={x:a,z:c},l===0))break}return i}const pa=1.45,lr={noodle_truck:{x:2.7,z:14.2},drinks_pallet:{x:2.7,z:18.4}},Ti={ramen:{door:{x:-2.6,z:12.6},till:{x:-2.6,z:20.2},front:[11.5,21.5],seats:[{x:-3.2,z:14.6},{x:-3.2,z:15.8},{x:-3.2,z:17},{x:-3.2,z:18.2}]},drinks:{door:{x:-2.6,z:27},till:{x:-2.6,z:31.6},front:[26,32.5],seats:[{x:-3.1,z:28.6},{x:-3.1,z:29.6},{x:-2.3,z:28.9},{x:-2.3,z:30}]}},As={open_ramen:{at:{x:-1.5,z:14.4},shop:"ramen",source:"noodle_truck"},ramen_seats:{at:{x:-1.4,z:16.8},shop:"ramen"},hand_truck:{at:{x:1.6,z:11.2}},open_drinks:{at:{x:-1.5,z:28.6},shop:"drinks",source:"drinks_pallet"},hire_porter:{at:{x:1.5,z:20.6},shop:"ramen",source:"noodle_truck"},next_unit:{at:{x:0,z:40}}},xu=[{x:1.9,z:15},{x:2,z:17.4},{x:1.3,z:16.2},{x:1.5,z:13.6}],Rp={x:1.8,z:60},_u={x:-1.2,z:10},ma=50,Tn=ma/1e3;function Cp(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const _o=(s,e,t=pa)=>(s.x-e.x)**2+(s.z-e.z)**2<=t*t,Rr=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z);function fs(s,e,t){const n=e.x-s.x,i=e.z-s.z,r=Math.hypot(n,i),o=t*Tn;return r<=o?(s.x=e.x,s.z=e.z,s.moving=!1,!0):(s.x+=n/r*o,s.z+=i/r*o,s.heading=Math.atan2(n,i),s.moving=!0,!1)}function Pp(s,e){const t=zc,n=Cp(e.seed),i=e.saved?.progress??null,r=[],o=s.pads,a=o.findIndex(J=>J.order===s.crew.afterOrder)+1;let c=0,l=i?.yen??0,u=i?.trust??0,h=Math.min(i?.padsDone??0,o.length),d=i?.padPaid??0,f=i?.crewBeaten??!1,p=0;const v={x:Xn.spawn.x,z:Xn.spawn.z,heading:0,moving:!1,carry:[],cap:s.player.carryCap,hp:s.player.hp,stun:0,punching:!1};let g=0,m=0,_=0,x=0,b=0,S=0;const E={};for(const[J,he]of Object.entries(s.sources))E[J]={active:!1,stock:he.stockMax,clock:0};const A={};for(const[J,he]of Object.entries(s.shops))A[J]={open:!1,stock:i?.shops[J]?.stock??0,cash:i?.shops[J]?.cash??0,seats:he.seats,taken:[!1,!1,!1,!1]};const I=[];let M=1.5,y=0;const P=[];let k=null;function O(J){const he=As[J.id];if(J.kind==="open_shop"&&he?.shop&&A[he.shop]&&(A[he.shop].open=!0),J.kind==="seats"&&he?.shop&&A[he.shop]&&(A[he.shop].seats=Math.min(4,A[he.shop].seats+J.amount)),J.kind==="carry"&&(v.cap+=J.amount),J.kind==="hire"&&he?.shop&&he.source){const ve=lr[he.source];k={x:ve.x-1,z:ve.z+3,heading:0,moving:!1,carry:0,state:"to_source",clock:0,cap:Math.max(1,J.amount),source:he.source,shop:he.shop}}}function j(){for(let J=0;J<=Math.min(h,o.length-1);J++){const he=As[o[J].id]?.source;he&&E[he]&&(E[he].active=!0)}}function F(J){for(let he=0;he<s.crew.count;he++){const ve=xu[he%xu.length];P.push({id:he,x:ve.x,z:ve.z,heading:-Math.PI/2,moving:!1,hp:s.crew.hp,state:"block",clock:0,post:ve})}J?.push({kind:"crew_arrived"})}for(let J=0;J<h;J++)O(o[J]);j(),a>0&&h>=a&&!f&&F(null);const z=()=>P.some(J=>J.state!=="flee"&&J.state!=="gone"),se=()=>h>=o.length||a>0&&h===a&&!f?null:o[h];function H(J){if(v.stun>0){v.stun=Math.max(0,v.stun-Tn),v.moving=!1;return}const he=Math.min(1,Math.hypot(g,m));if(he>.05){const Be=Math.hypot(g,m),Te=s.player.speedMps*he,D=xf(t,v.x+g/Be*Te*Tn,v.z+m/Be*Te*Tn);v.x=D.x,v.z=D.z,v.heading=Math.atan2(g,m),v.moving=!0}else v.moving=!1;const ve=z();let ne=!1;for(const[Be,Te]of Object.entries(E))if(!(!Te.active||ve||Te.stock<=0||v.carry.length>=v.cap||!_o(v,lr[Be]))){ne=!0,_+=Tn,_>=s.player.loadS&&(_=0,Te.stock--,v.carry.push(s.sources[Be].good),J.push({kind:"loaded",good:s.sources[Be].good}));break}ne||(_=0),x+=Tn;const ee=se(),ze=ee!==null&&_o(v,As[ee.id].at);if(ee&&ze){if(ee.currency==="yen"){const Be=Math.max(s.player.payYenPerS,ee.cost/2.5);p+=Be*Tn;const Te=Math.min(Math.floor(p),ee.cost-d,l);Te>0?(p-=Te,l-=Te,d+=Te,J.push({kind:"paid",pad:ee.id})):p=Math.min(p,1)}else if(x>=.14){const Be=v.carry.lastIndexOf(ee.currency);Be>=0&&(x=0,v.carry.splice(Be,1),d++,J.push({kind:"paid",pad:ee.id}))}d>=ee.cost&&(h++,d=0,p=0,O(ee),j(),J.push({kind:"pad_done",pad:ee.id,tick:c}),a>0&&h===a&&!f&&F(J),h===o.length&&J.push({kind:"block_done",tick:c}))}for(const[Be,Te]of Object.entries(A)){const D=Ti[Be];if(Te.open&&x>=.12&&Te.stock<s.shops[Be].stockCap&&_o(v,D.door)){const we=v.carry.lastIndexOf(s.shops[Be].good);we>=0&&(x=0,v.carry.splice(we,1),Te.stock++,J.push({kind:"stocked",shop:Be}))}if(Te.cash>0&&_o(v,D.till)){const we=Math.min(Te.cash,Math.ceil(Math.max(3e3,Te.cash*4)*Tn));Te.cash-=we,l+=we,J.push({kind:"collected",shop:Be,yen:we})}}let Ke=null,Ye=1.7;for(const Be of P){if(Be.state==="flee"||Be.state==="gone")continue;const Te=Rr(v,Be);Te<Ye&&(Ye=Te,Ke=Be)}v.punching=Ke!==null,Ke?(v.moving||(v.heading=Math.atan2(Ke.x-v.x,Ke.z-v.z)),b+=Tn,b>=s.player.hitS&&(b=0,Ke.hp-=s.player.hitDamage,J.push({kind:"punch",thug:Ke.id}),Ke.hp<=0&&(Ke.state="flee",J.push({kind:"thug_down",thug:Ke.id}),z()||(f=!0,J.push({kind:"crew_beaten"}))))):b=0,v.hp<s.player.hp&&!P.some(Be=>Be.state!=="gone"&&Be.state!=="flee"&&Rr(v,Be)<6)?(S+=Tn,S>=s.player.healS&&(S=0,v.hp++)):S=0}function Q(J){for(const he of P){if(he.state==="gone")continue;if(he.state==="flee"){fs(he,Rp,3.4)&&(he.state="gone");continue}const ve=Rr(v,he);if(he.moving=!1,he.state==="wind"){he.clock-=Tn,he.clock<=0&&(ve<=2&&v.stun===0?(v.hp-=s.crew.hitDamage,J.push({kind:"struck",damage:s.crew.hitDamage}),v.hp<=0&&(v.hp=s.player.hp,v.stun=1.6,v.x=_u.x,v.z=_u.z,v.heading=0,J.push({kind:"knocked"}))):J.push({kind:"dodged"}),he.state="rest",he.clock=s.crew.restS);continue}if(ve<6&&(he.heading=Math.atan2(v.x-he.x,v.z-he.z)),he.state==="rest"){he.clock-=Tn,he.clock<=0&&(he.state="block");continue}ve<=2.3&&v.stun===0?(he.state="wind",he.clock=s.crew.windS):ve<5&&ve>1.3&&Rr(he.post,v)<4.5?fs(he,v,1):ve>=5&&Rr(he,he.post)>.1&&fs(he,he.post,1)}}function q(J){if(M-=Tn,M<=0){const he=[];for(const[ve,ne]of Object.entries(A))if(ne.open)for(let ee=0;ee<ne.seats;ee++)ne.taken[ee]||he.push([ve,ee]);if(he.length){const[ve,ne]=he[Math.floor(n()*he.length)],ee=Xn.ends[Math.floor(n()*Xn.ends.length)];A[ve].taken[ne]=!0,I.push({id:++y,x:ee.x,z:ee.z+(n()-.5)*1.2,heading:0,moving:!0,state:"in",shop:ve,seat:ne,clock:0,exit:Math.floor(n()*Xn.ends.length)})}M=s.street.customerS*(.7+.6*n())}for(let he=I.length-1;he>=0;he--){const ve=I[he],ne=A[ve.shop],ee=Ti[ve.shop];if(ve.state==="in")fs(ve,ee.seats[ve.seat],s.street.walkMps)&&(ve.state="wait",ve.heading=-Math.PI/2);else if(ve.state==="wait")ne.stock>0&&(ne.stock--,ve.state="eat",ve.clock=s.shops[ve.shop].serveS);else if(ve.state==="eat"){if(ve.clock-=Tn,ve.clock<=0){const ze=s.shops[ve.shop].priceYen;ne.cash+=ze,u++,ne.taken[ve.seat]=!1,ve.state="out",J.push({kind:"served",shop:ve.shop,yen:ze})}}else fs(ve,Xn.ends[ve.exit],s.street.walkMps)&&I.splice(he,1)}}function ie(){const J=k;if(!J)return;const he=lr[J.source],ve=Ti[J.shop].door,ne=E[J.source],ee=A[J.shop];J.state==="to_source"?fs(J,{x:he.x-.9,z:he.z+.7},s.street.porterMps)&&(J.state="load"):J.state==="load"?(J.heading=Math.PI/2,J.clock+=Tn,J.carry>=J.cap?J.state="to_shop":J.clock>=s.player.loadS*1.6&&ne.stock>0&&!z()&&(J.clock=0,ne.stock--,J.carry++)):J.state==="to_shop"?fs(J,{x:ve.x+.5,z:ve.z+.9},s.street.porterMps)&&(J.state="unload"):(J.heading=-Math.PI/2,J.clock+=Tn,J.carry===0?J.state="to_source":J.clock>=.25&&ee.stock<s.shops[J.shop].stockCap&&(J.clock=0,J.carry--,ee.stock++))}const Ee=J=>({x:J.x,z:J.z,heading:J.heading,moving:J.moving});return{submit:J=>{r.push(J)},step(){c++;const J=[];for(const he of r.splice(0))he.kind==="move"&&Number.isFinite(he.x)&&Number.isFinite(he.z)?(g=he.x,m=he.z):g=m=0;for(const[he,ve]of Object.entries(E)){if(ve.stock>=s.sources[he].stockMax){ve.clock=0;continue}ve.clock+=Tn,ve.clock>=s.sources[he].restockS&&(ve.clock=0,ve.stock++)}return H(J),Q(J),q(J),ie(),J},snapshot(){const J=z(),he=se();return{tick:c,yen:l,trust:u,player:{...Ee(v),carry:[...v.carry],cap:v.cap,hp:v.hp,hpMax:s.player.hp,stun:v.stun,punching:v.punching},sources:Object.fromEntries(Object.entries(E).map(([ve,ne])=>[ve,{active:ne.active,blocked:J,stock:ne.stock}])),shops:Object.fromEntries(Object.entries(A).map(([ve,ne])=>[ve,{open:ne.open,stock:ne.stock,cash:ne.cash,seats:ne.seats}])),pads:o.map((ve,ne)=>({id:ve.id,cost:ve.cost,state:ne<h?"done":he&&he.id===ve.id?"open":"hidden",paid:ne<h?ve.cost:he&&he.id===ve.id?d:0})),customers:I.map(ve=>({...Ee(ve),id:ve.id,state:ve.state,shop:ve.shop,seat:ve.seat})),thugs:P.map(ve=>({...Ee(ve),id:ve.id,hp:Math.max(0,ve.hp),state:ve.state,wind:ve.state==="wind"?1-Math.max(0,ve.clock)/s.crew.windS:0})),porter:k?{...Ee(k),carry:k.carry}:null,crewBeaten:f,done:h>=o.length}}}}function Ip(s){const e=s.pads.find(t=>t.state==="open");return{progress:{yen:s.yen,trust:s.trust,padsDone:s.pads.filter(t=>t.state==="done").length,padPaid:e?.paid??0,crewBeaten:s.crewBeaten,shops:Object.fromEntries(Object.entries(s.shops).map(([t,n])=>[t,{stock:n.stock,cash:n.cash}]))}}}function _f(s,e){return s<Math.min(3,e)}function Lp(s,e){const t=document.createElement("div");t.className="shop-stock",t.dataset.shop=e,t.hidden=!0,t.setAttribute("role","img");const n=document.createElement("span"),i=document.createElement("i"),r=document.createElement("b");return t.append(n,i,r),s.append(t),{node:t,count:n,bar:i,change:r,changeUntil:0,used:0,oldest:1/0}}function Dp(s,e){const t=new Map(Object.keys(e.shops).map(a=>[a,Lp(s,a)])),n=new Map(e.pads.filter(a=>a.kind==="open_shop"&&a.currency!=="yen").map(a=>[a.id,a.currency])),i=new Map;let r=-1;function o({customers:a,tick:c}){if(c!==r){r=c;for(const l of t.values())l.oldest=1/0,l.used=0;for(const l of a){if(l.state!=="eat"){i.delete(l.id);continue}const u=t.get(l.shop),h=i.get(l.id);h===void 0&&(i.set(l.id,c),u.used++),u.oldest=Math.min(u.oldest,h??c)}for(const l of t.values())if(l.used){l.change.textContent="−"+l.used,l.changeUntil=c+950/ma;for(const u of l.change.getAnimations())u.currentTime=0}}}return(a,c,l,u)=>{o(a);const h=a.pads.find(p=>p.state==="open"&&n.has(p.id)),d=s.clientWidth,f=s.clientHeight*.82;for(const[p,v]of t){const{node:g,count:m,bar:_,change:x,oldest:b}=v,S=a.shops[p],E=e.shops[p],A=!S.open&&h&&As[h.id]?.shop===p?h:void 0;if(!S.open&&!A){g.hidden=!0;continue}const I=A?As[A.id].at:Ti[p].door,M=Math.hypot(a.player.x-I.x,a.player.z-I.z),y=c.toScreen(I,A?1.55:1.55+Math.min(1.25,Math.max(0,5-M)));if(g.hidden=l!==I&&M>(A?4.5:8)||!y.ahead||y.x<0||y.x>d||y.y<u+40||y.y>f,g.hidden)continue;const P=A?n.get(A.id):E.good,k=A?A.paid:S.stock,O=A?A.cost:E.stockCap,j=!A&&_f(k,O),F=k+" / "+O,z=e.goods[P].label+" "+F+(A?" delivered":" in stock")+(j?", restock":"");if(g.getAttribute("aria-label")!==z&&(m.textContent=F,g.dataset.icon=P,g.setAttribute("aria-label",z),g.classList.toggle("low",j)),x.hidden=a.tick>=v.changeUntil,_.hidden=!A&&b===1/0,!_.hidden){const H=A?k/O:(a.tick-b)*ma/(E.serveS*1e3);_.style.setProperty("--fill",Math.min(1,H)*100+"%")}const se=Math.max(43,Math.min(d-43,y.x));g.style.transform="translate("+se.toFixed(1)+"px,"+y.y.toFixed(1)+"px)"}}}const rr=s=>"¥"+Math.round(s).toLocaleString("en-US"),Bn=s=>document.getElementById(s);function Ui(s,e){s.textContent!==e&&(s.textContent=e)}function kp(s,e,t,n){if(n)return{context:"Kenta’s crew",action:"Dodge the windup",target:n,icon:"alert"};if(e.done)return{context:"First block",action:"The block is yours",icon:"complete"};const i=e.pads.find(f=>f.state==="open"),r=s.pads.find(f=>f.id===i?.id);if(!i||!r)return null;const o=As[r.id],a=i.cost-i.paid,c=(f,p)=>{const v=s.goods[f].label.toLowerCase(),g=Object.keys(s.sources).find(m=>s.sources[m].good===f);return e.player.carry.includes(f)||!g?{icon:f,action:"Deliver "+v,context:"Restock",target:p,marker:""}:{icon:f,action:"Pick up "+v,context:"Delivery bay",target:lr[g],marker:"Delivery bay"}};if(r.currency!=="yen")return{...c(r.currency,o.at),progress:i};const l=Object.keys(e.shops).filter(f=>{const p=e.shops[f];return p.open&&_f(p.stock,s.shops[f].stockCap)}),u=l.find(f=>e.player.carry.includes(s.shops[f].good))??l[0];if(e.yen>=a||e.yen>0&&!t.length&&!u)return{action:{ramen_seats:r.amount===2?"Add two seats":"Add "+r.amount+" seats",hand_truck:"Buy hand truck",open_drinks:"Open drinks stand",hire_porter:"Hire Kenta",next_unit:"Buy arcade unit"}[r.id]??r.label,context:(i.paid?"Balance ":"Cost ")+rr(a),target:o.at,marker:rr(a)};if(u){const f=s.shops[u];return c(f.good,Ti[u].door)}const h=t[0];return h?{action:"Collect "+rr(e.shops[h].cash),context:"Till",target:Ti[h].till,marker:"Till"}:{context:{ramen_seats:"Counter seats",open_drinks:"Drinks stand",hire_porter:"Hire Kenta",next_unit:"Arcade unit"}[r.id]??r.label,action:"Save "+rr(a)}}const yo={"pad:open_ramen":["Cook","Shutter's up. Keep the noodles coming and I'll keep the bowls going."],"pad:ramen_seats":["Cook","Four stools. Now it looks like a shop."],"pad:hand_truck":["Cook","A hand truck. Look at you, moving up in the world."],"pad:open_drinks":["Shizuku","My fridges are humming again. Drinks come from the bay, same as your noodles."],crew:["Kenta","Oi. This bay belongs to us now. Walk away."],beaten:["Kenta","…All right, all right. You hiring? I've got a CV."],"pad:hire_porter":["Kenta","I carry, you count. Don't tell my mother."],knocked:["Cook","Step back when he winds up. Then go in again."]};function Up(s){const e=Bn("yen"),t=Bn("trust"),n=Bn("goal"),i=Bn("load"),r=Bn("labels"),o=Bn("pointer"),a=Bn("health"),c=Bn("health-fill"),l=Bn("bubble"),u=Bn("banner"),h=Bn("rank"),d=new Map,f=Dp(r,s);let p=0,v=0,g=[],m=!1;const _=n.querySelector(":scope > span"),x=n.querySelector("small"),b=n.querySelector(".progress");function S(M){if(n.hidden=!M,!M)return;if(!_||!x||!b)return Ui(n,M.action);Ui(_,M.action),Ui(x,M.context);const y=M.icon??"yen";if(n.dataset.icon!==y&&(n.dataset.icon=y),x.hidden=!!M.progress,b.hidden=!M.progress,M.progress){const{paid:P,cost:k}=M.progress,O=P+" / "+k;b.textContent!==O&&(Ui(b.querySelector("span"),O),b.style.setProperty("--count",String(Math.min(k,10))),b.style.setProperty("--paid",P/k*100+"%"))}}function E(M,y,P,k){let O=d.get(M);O||(O=document.createElement("div"),O.className=k,k==="destination"&&O.append(document.createElement("span")),r.append(O),d.set(M,O)),Ui(O.firstElementChild??O,y),O.hidden=!P.ahead||P.y<A+28,O.style.transform="translate("+P.x.toFixed(1)+"px,"+P.y.toFixed(1)+"px)",O.dataset.live="1"}let A=0;function I(M){M&&g.push(M)}return{notice(M,y){const P=Bn("notice"),k=Bn("notice-action");P.hidden=M===null,Bn("notice-text").textContent=M??"",k.hidden=!y,y&&(k.textContent=y.label,k.onclick=y.run)},tell(M){for(const y of M)y.kind==="pad_done"&&I(yo["pad:"+y.pad]),y.kind==="crew_arrived"&&I(yo.crew),y.kind==="crew_beaten"&&I(yo.beaten),y.kind==="knocked"&&I(yo.knocked),y.kind==="collected"&&(e.classList.add("up"),setTimeout(()=>e.classList.remove("up"),140)),y.kind==="block_done"&&(m=!0)},update(M,y){const P=performance.now(),k=M.player;p+=(M.yen-p)*.25,Math.abs(M.yen-p)<1&&(p=M.yen),Ui(e,rr(p)),Ui(t,String(M.trust)),i.hidden=k.carry.length===0,Ui(i,k.carry.length+" / "+k.cap),i.classList.toggle("full",k.carry.length>=k.cap);const O=M.thugs.filter(q=>q.state!=="flee"&&q.state!=="gone");a.hidden=O.length===0&&k.hp>=k.hpMax,c.style.width=Math.max(0,k.hp/k.hpMax*100)+"%";for(const q of d.values())q.dataset.live="";const j=Object.keys(M.shops).filter(q=>M.shops[q].cash>0).sort((q,ie)=>M.shops[ie].cash-M.shops[q].cash),F=m?null:kp(s,M,j,O[0]);S(F);const z=a.hidden?n:a;A=z.offsetTop+z.offsetHeight+8;const se=F?.target;f(M,y,se,A);const H=q=>Math.hypot(k.x-q.x,k.z-q.z),Q=4.5;for(const q of j){const ie=Ti[q].till;se!==ie&&H(ie)<=Q&&E("till:"+q,rr(M.shops[q].cash),y.toScreen(ie,2.1),"soft")}if(o.hidden=!0,se&&H(se)>pa){const q=y.toScreen(se,.4),ie=r.clientWidth,Ee=r.clientHeight,J=A+14,he=30;if(!q.ahead||q.x<he||q.x>ie-he||q.y<J+20||q.y>Ee*.86){o.hidden=!1;const ne=(q.ahead?q.x:ie-q.x)-ie/2,ee=q.ahead?q.y-Ee/2:Math.abs(q.y-Ee/2)+Ee,ze=Math.atan2(ee,ne),Ke=ie/2-he,Ye=ee<0?Ee/2-J:Ee*.36,Be=Math.min(Math.abs(Ke/(Math.cos(ze)||1e-6)),Math.abs(Ye/(Math.sin(ze)||1e-6)));o.style.transform="translate("+(ie/2+Math.cos(ze)*Be-11)+"px,"+(Ee/2+Math.sin(ze)*Be-11)+"px) rotate("+(ze+Math.PI/2)+"rad)"}else if(F.marker!==void 0){E("destination",F.marker,q,"destination");const ne=d.get("destination");ne.classList.toggle("near",H(se)<=Q);const ee=ne.offsetWidth/2+5,ze=Math.min(ie-ee,Math.max(ee,q.x))-q.x;ne.style.left=ze+"px",ne.style.setProperty("--tip",-ze+"px")}}for(const q of d.values())q.dataset.live||(q.hidden=!0);if(P>v){const q=g.shift();l.hidden=!q,q&&(l.innerHTML="<b></b>",l.firstElementChild.textContent=q[0],l.append(q[1]),v=P+1400+q[1].length*45)}M.done&&Ui(h,"Brother"),m&&u.hidden&&(u.hidden=!1)}}}const Fa={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},Np=.12,Mo=s=>Math.round(s*16)/16;function Fp(s,e,t){let n,i=0,r=0,o=0,a=0,c=70,l=0;const u=new Set;function h(){const p=s.getBoundingClientRect();e.style.left=i-p.left+"px",e.style.top=r-p.top+"px",e.style.setProperty("--reach",c*2+"px"),t.style.transform="translate("+o*c+"px,"+-a*c+"px)"}s.addEventListener("pointerdown",p=>{n!==void 0||p.pointerType==="mouse"&&p.button!==0||(n=p.pointerId,l++,c=Math.min(90,Math.max(48,s.clientWidth*.2)),i=p.clientX,r=p.clientY,o=a=0,e.hidden=!1,h(),s.setPointerCapture?.(p.pointerId),p.preventDefault())}),s.addEventListener("pointermove",p=>{if(p.pointerId!==n)return;let v=(p.clientX-i)/c,g=(r-p.clientY)/c;const m=Math.hypot(v,g);m>1.35&&(i+=(v-v/m*1.35)*c,r-=(g-g/m*1.35)*c),m>1&&(v/=m,g/=m),o=v,a=g,h()});const d=p=>{p.pointerId===n&&(n=void 0,o=a=0,e.hidden=!0)};s.addEventListener("pointerup",d),s.addEventListener("pointercancel",d),s.addEventListener("contextmenu",p=>p.preventDefault());const f=p=>{Fa[p.code]&&(p.type==="keydown"?(u.size||l++,u.add(p.code)):u.delete(p.code),p.preventDefault())};return window.addEventListener("keydown",f),window.addEventListener("keyup",f),window.addEventListener("blur",()=>u.clear()),{reset(){u.clear(),n!==void 0&&s.hasPointerCapture(n)&&s.releasePointerCapture(n),n=void 0,o=a=0,e.hidden=!0},hold:()=>l,read(){if(n!==void 0)return Math.hypot(o,a)<Np?null:{x:Mo(o),y:Mo(a)};let p=0,v=0;for(const m of u)p+=Fa[m][0],v+=Fa[m][1];const g=Math.hypot(p,v);return g===0?null:{x:Mo(p/g),y:Mo(v/g)}}}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zl="180",Op=0,yu=1,zp=2,yf=1,Bp=2,Vi=3,Ji=0,On=1,Fn=2,ls=0,ur=1,pr=2,Mu=3,wu=4,Hp=5,Ss=100,Gp=101,Vp=102,Wp=103,jp=104,Xp=200,qp=201,Kp=202,Yp=203,Bc=204,Hc=205,Jp=206,Zp=207,Qp=208,$p=209,em=210,tm=211,nm=212,im=213,sm=214,Gc=0,Vc=1,Wc=2,mr=3,jc=4,Xc=5,qc=6,Kc=7,Mf=0,rm=1,om=2,Ki=0,am=1,cm=2,lm=3,um=4,hm=5,fm=6,dm=7,Su="attached",pm="detached",wf=300,gr=301,vr=302,Yc=303,Jc=304,wa=306,Ai=1e3,Wi=1001,ga=1002,Sn=1003,Sf=1004,jr=1005,ln=1006,aa=1007,Si=1008,di=1009,Ef=1010,Tf=1011,to=1012,Bl=1013,Rs=1014,hi=1015,Zi=1016,Hl=1017,Gl=1018,no=1020,Af=35902,Rf=35899,Cf=1021,Pf=1022,Kn=1023,io=1026,so=1027,Vl=1028,Wl=1029,If=1030,jl=1031,Xl=1033,ca=33776,la=33777,ua=33778,ha=33779,Zc=35840,Qc=35841,$c=35842,el=35843,tl=36196,nl=37492,il=37496,sl=37808,rl=37809,ol=37810,al=37811,cl=37812,ll=37813,ul=37814,hl=37815,fl=37816,dl=37817,pl=37818,ml=37819,gl=37820,vl=37821,bl=36492,xl=36494,_l=36495,yl=36283,Ml=36284,wl=36285,Sl=36286,Lf=2200,mm=2201,gm=2202,ro=2300,oo=2301,Oa=2302,or=2400,ar=2401,va=2402,ql=2500,vm=2501,bm=0,Df=1,El=2,xm=3200,_m=3201,kf=0,ym=1,qn="",cn="srgb",kn="srgb-linear",ba="linear",qt="srgb",Us=7680,Eu=519,Mm=512,wm=513,Sm=514,Uf=515,Em=516,Tm=517,Am=518,Rm=519,Tl=35044,Cm=35048,Tu="300 es",Ei=2e3,xa=2001;class Ls{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Au=1234567;const Kr=Math.PI/180,br=180/Math.PI;function ii(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function At(s,e,t){return Math.max(e,Math.min(t,s))}function Kl(s,e){return(s%e+e)%e}function Pm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Im(s,e,t){return s!==e?(t-s)/(e-s):0}function Yr(s,e,t){return(1-t)*s+t*e}function Lm(s,e,t,n){return Yr(s,e,1-Math.exp(-t*n))}function Dm(s,e=1){return e-Math.abs(Kl(s,e*2)-e)}function km(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Um(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Nm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Fm(s,e){return s+Math.random()*(e-s)}function Om(s){return s*(.5-Math.random())}function zm(s){s!==void 0&&(Au=s);let e=Au+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bm(s){return s*Kr}function Hm(s){return s*br}function Gm(s){return(s&s-1)===0&&s!==0}function Vm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Wm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function jm(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,c*h,c*d,a*l);break;case"YZY":s.set(c*d,a*u,c*h,a*l);break;case"ZXZ":s.set(c*h,c*d,a*u,a*l);break;case"XZX":s.set(a*u,c*p,c*f,a*l);break;case"YXY":s.set(c*f,a*u,c*p,a*l);break;case"ZYZ":s.set(c*p,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ui(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function jt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const gt={DEG2RAD:Kr,RAD2DEG:br,generateUUID:ii,clamp:At,euclideanModulo:Kl,mapLinear:Pm,inverseLerp:Im,lerp:Yr,damp:Lm,pingpong:Dm,smoothstep:km,smootherstep:Um,randInt:Nm,randFloat:Fm,randFloatSpread:Om,seededRandom:zm,degToRad:Bm,radToDeg:Hm,isPowerOfTwo:Gm,ceilPowerOfTwo:Vm,floorPowerOfTwo:Wm,setQuaternionFromProperEuler:jm,normalize:jt,denormalize:ui};class Je{constructor(e=0,t=0){Je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class vt{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const d=r[o+0],f=r[o+1],p=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=v;return}if(h!==v||c!==d||l!==f||u!==p){let g=1-a;const m=c*d+l*f+u*p+h*v,_=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const S=Math.sqrt(x),E=Math.atan2(S,m*_);g=Math.sin(g*E)/S,a=Math.sin(a*E)/S}const b=a*_;if(c=c*g+d*b,l=l*g+f*b,u=u*g+p*b,h=h*g+v*b,g===1-a){const S=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=S,l*=S,u*=S,h*=S}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+u*h+c*f-l*d,e[t+1]=c*p+u*d+l*h-a*f,e[t+2]=l*p+u*f+a*d-c*h,e[t+3]=u*p-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(i/2),h=a(r/2),d=c(n/2),f=c(i/2),p=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+i*l-r*c,this._y=i*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-i*a,this._w=o*u-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ru.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ru.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=i+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return za.copy(this).projectOnVector(e),this.sub(za)}reflect(e){return this.sub(za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const za=new L,Ru=new vt;class Mt{constructor(e,t,n,i,r,o,a,c,l){Mt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],v=i[0],g=i[3],m=i[6],_=i[1],x=i[4],b=i[7],S=i[2],E=i[5],A=i[8];return r[0]=o*v+a*_+c*S,r[3]=o*g+a*x+c*E,r[6]=o*m+a*b+c*A,r[1]=l*v+u*_+h*S,r[4]=l*g+u*x+h*E,r[7]=l*m+u*b+h*A,r[2]=d*v+f*_+p*S,r[5]=d*g+f*x+p*E,r[8]=d*m+f*b+p*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,p=t*h+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=h*v,e[1]=(i*l-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(u*t-i*c)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ba.makeScale(e,t)),this}rotate(e){return this.premultiply(Ba.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ba.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ba=new Mt;function Nf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ao(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Xm(){const s=ao("canvas");return s.style.display="block",s}const Cu={};function co(s){s in Cu||(Cu[s]=!0,console.warn(s))}function qm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Pu=new Mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new Mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Km(){const s={enabled:!0,workingColorSpace:kn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===qt&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qt&&(i.r=hr(i.r),i.g=hr(i.g),i.b=hr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qn?ba:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[kn]:{primaries:e,whitePoint:n,transfer:ba,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:e,whitePoint:n,transfer:qt,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),s}const kt=Km();function Yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function hr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ns;class Ym{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ns===void 0&&(Ns=ao("canvas")),Ns.width=e.width,Ns.height=e.height;const i=Ns.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ao("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jm=0;class Yl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Ha(i[o].image)):r.push(Ha(i[o]))}else r=Ha(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ha(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ym.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zm=0;const Ga=new L;class un extends Ls{constructor(e=un.DEFAULT_IMAGE,t=un.DEFAULT_MAPPING,n=Wi,i=Wi,r=ln,o=Si,a=Kn,c=di,l=un.DEFAULT_ANISOTROPY,u=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=ii(),this.name="",this.source=new Yl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ga).x}get height(){return this.source.getSize(Ga).y}get depth(){return this.source.getSize(Ga).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ai:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ai:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=wf;un.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,n=0,i=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,b=(f+1)/2,S=(m+1)/2,E=(u+d)/4,A=(h+v)/4,I=(p+g)/4;return x>b&&x>S?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=E/n,r=A/n):b>S?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=E/i,r=I/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=A/r,i=I/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(h-v)/_,this.z=(d-u)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qm extends Ls{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);const i={width:e,height:t,depth:n.depth},r=new un(i);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Yl(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pi extends Qm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Ff extends un{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Of extends un{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class si{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(oi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(oi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=oi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(e.matrixWorld),this.expandByPoint(oi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(e.matrixWorld),this.union(wo)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,oi),oi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cr),So.subVectors(this.max,Cr),Fs.subVectors(e.a,Cr),Os.subVectors(e.b,Cr),zs.subVectors(e.c,Cr),es.subVectors(Os,Fs),ts.subVectors(zs,Os),ds.subVectors(Fs,zs);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-ds.z,ds.y,es.z,0,-es.x,ts.z,0,-ts.x,ds.z,0,-ds.x,-es.y,es.x,0,-ts.y,ts.x,0,-ds.y,ds.x,0];return!Va(t,Fs,Os,zs,So)||(t=[1,0,0,0,1,0,0,0,1],!Va(t,Fs,Os,zs,So))?!1:(Eo.crossVectors(es,ts),t=[Eo.x,Eo.y,Eo.z],Va(t,Fs,Os,zs,So))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,oi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(oi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ni=[new L,new L,new L,new L,new L,new L,new L,new L],oi=new L,wo=new si,Fs=new L,Os=new L,zs=new L,es=new L,ts=new L,ds=new L,Cr=new L,So=new L,Eo=new L,ps=new L;function Va(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ps.fromArray(s,r);const a=i.x*Math.abs(ps.x)+i.y*Math.abs(ps.y)+i.z*Math.abs(ps.z),c=e.dot(ps),l=t.dot(ps),u=n.dot(ps);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const $m=new si,Pr=new L,Wa=new L;class Pi{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):$m.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pr.subVectors(e,this.center);const t=Pr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Pr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pr.copy(e.center).add(Wa)),this.expandByPoint(Pr.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Fi=new L,ja=new L,To=new L,ns=new L,Xa=new L,Ao=new L,qa=new L;class Sa{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ja.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(ja);const r=e.distanceTo(t)*.5,o=-this.direction.dot(To),a=ns.dot(this.direction),c=-ns.dot(To),l=ns.lengthSq(),u=Math.abs(1-o*o);let h,d,f,p;if(u>0)if(h=o*c-a,d=o*a-c,p=r*u,h>=0)if(d>=-p)if(d<=p){const v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ja).addScaledVector(To,d),f}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);const n=Fi.dot(this.direction),i=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,i,r){Xa.subVectors(t,e),Ao.subVectors(n,e),qa.crossVectors(Xa,Ao);let o=this.direction.dot(qa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);const c=a*this.direction.dot(Ao.crossVectors(ns,Ao));if(c<0)return null;const l=a*this.direction.dot(Xa.cross(ns));if(l<0||c+l>o)return null;const u=-a*ns.dot(qa);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mt{constructor(e,t,n,i,r,o,a,c,l,u,h,d,f,p,v,g){mt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,u,h,d,f,p,v,g)}set(e,t,n,i,r,o,a,c,l,u,h,d,f,p,v,g){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),o=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,f=o*h,p=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+p*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=p+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*u,f=c*h,p=l*u,v=l*h;t[0]=d+v*a,t[4]=p*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-p,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*u,f=c*h,p=l*u,v=l*h;t[0]=d-v*a,t[4]=-o*h,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*u,f=o*h,p=a*u,v=a*h;t[0]=c*u,t[4]=p*l-f,t[8]=d*l+v,t[1]=c*h,t[5]=v*l+d,t[9]=f*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,p=a*c,v=a*l;t[0]=c*u,t[4]=v-d*h,t[8]=p*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+p,t[10]=d-v*h}else if(e.order==="XZY"){const d=o*c,f=o*l,p=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(e0,e,t0)}lookAt(e,t,n){const i=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),is.crossVectors(n,Vn),is.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),is.crossVectors(n,Vn)),is.normalize(),Ro.crossVectors(Vn,is),i[0]=is.x,i[4]=Ro.x,i[8]=Vn.x,i[1]=is.y,i[5]=Ro.y,i[9]=Vn.y,i[2]=is.z,i[6]=Ro.z,i[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],v=n[6],g=n[10],m=n[14],_=n[3],x=n[7],b=n[11],S=n[15],E=i[0],A=i[4],I=i[8],M=i[12],y=i[1],P=i[5],k=i[9],O=i[13],j=i[2],F=i[6],z=i[10],se=i[14],H=i[3],Q=i[7],q=i[11],ie=i[15];return r[0]=o*E+a*y+c*j+l*H,r[4]=o*A+a*P+c*F+l*Q,r[8]=o*I+a*k+c*z+l*q,r[12]=o*M+a*O+c*se+l*ie,r[1]=u*E+h*y+d*j+f*H,r[5]=u*A+h*P+d*F+f*Q,r[9]=u*I+h*k+d*z+f*q,r[13]=u*M+h*O+d*se+f*ie,r[2]=p*E+v*y+g*j+m*H,r[6]=p*A+v*P+g*F+m*Q,r[10]=p*I+v*k+g*z+m*q,r[14]=p*M+v*O+g*se+m*ie,r[3]=_*E+x*y+b*j+S*H,r[7]=_*A+x*P+b*F+S*Q,r[11]=_*I+x*k+b*z+S*q,r[15]=_*M+x*O+b*se+S*ie,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],v=e[7],g=e[11],m=e[15];return p*(+r*c*h-i*l*h-r*a*d+n*l*d+i*a*f-n*c*f)+v*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*u-r*c*u)+g*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+m*(-i*a*u-t*c*h+t*a*d+i*o*h-n*o*d+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],v=e[13],g=e[14],m=e[15],_=h*g*l-v*d*l+v*c*f-a*g*f-h*c*m+a*d*m,x=p*d*l-u*g*l-p*c*f+o*g*f+u*c*m-o*d*m,b=u*v*l-p*h*l+p*a*f-o*v*f-u*a*m+o*h*m,S=p*h*c-u*v*c-p*a*d+o*v*d+u*a*g-o*h*g,E=t*_+n*x+i*b+r*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=_*A,e[1]=(v*d*r-h*g*r-v*i*f+n*g*f+h*i*m-n*d*m)*A,e[2]=(a*g*r-v*c*r+v*i*l-n*g*l-a*i*m+n*c*m)*A,e[3]=(h*c*r-a*d*r-h*i*l+n*d*l+a*i*f-n*c*f)*A,e[4]=x*A,e[5]=(u*g*r-p*d*r+p*i*f-t*g*f-u*i*m+t*d*m)*A,e[6]=(p*c*r-o*g*r-p*i*l+t*g*l+o*i*m-t*c*m)*A,e[7]=(o*d*r-u*c*r+u*i*l-t*d*l-o*i*f+t*c*f)*A,e[8]=b*A,e[9]=(p*h*r-u*v*r-p*n*f+t*v*f+u*n*m-t*h*m)*A,e[10]=(o*v*r-p*a*r+p*n*l-t*v*l-o*n*m+t*a*m)*A,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*A,e[12]=S*A,e[13]=(u*v*i-p*h*i+p*n*d-t*v*d-u*n*g+t*h*g)*A,e[14]=(p*a*i-o*v*i-p*n*c+t*v*c+o*n*g-t*a*g)*A,e[15]=(o*h*i-u*a*i+u*n*c-t*h*c-o*n*d+t*a*d)*A,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,u*a+n,u*c-i*o,0,l*c-i*a,u*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,p=r*h,v=o*u,g=o*h,m=a*h,_=c*l,x=c*u,b=c*h,S=n.x,E=n.y,A=n.z;return i[0]=(1-(v+m))*S,i[1]=(f+b)*S,i[2]=(p-x)*S,i[3]=0,i[4]=(f-b)*E,i[5]=(1-(d+m))*E,i[6]=(g+_)*E,i[7]=0,i[8]=(p+x)*A,i[9]=(g-_)*A,i[10]=(1-(d+v))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Bs.set(i[0],i[1],i[2]).length();const o=Bs.set(i[4],i[5],i[6]).length(),a=Bs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ai.copy(this);const l=1/r,u=1/o,h=1/a;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=u,ai.elements[5]*=u,ai.elements[6]*=u,ai.elements[8]*=h,ai.elements[9]*=h,ai.elements[10]*=h,t.setFromRotationMatrix(ai),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ei,c=!1){const l=this.elements,u=2*r/(t-e),h=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i);let p,v;if(c)p=r/(o-r),v=o*r/(o-r);else if(a===Ei)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===xa)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ei,c=!1){const l=this.elements,u=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i);let p,v;if(c)p=1/(o-r),v=o/(o-r);else if(a===Ei)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===xa)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Bs=new L,ai=new mt,e0=new L(0,0,0),t0=new L(1,1,1),is=new L,Ro=new L,Vn=new L,Lu=new mt,Du=new vt;class Ri{constructor(e=0,t=0,n=0,i=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-At(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-At(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(At(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Du.setFromEuler(this),this.setFromQuaternion(Du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class zf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let n0=0;const ku=new L,Hs=new vt,Oi=new mt,Co=new L,Ir=new L,i0=new L,s0=new vt,Uu=new L(1,0,0),Nu=new L(0,1,0),Fu=new L(0,0,1),Ou={type:"added"},r0={type:"removed"},Gs={type:"childadded",child:null},Ka={type:"childremoved",child:null};class rn extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const e=new L,t=new Ri,n=new vt,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new mt},normalMatrix:{value:new Mt}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Uu,e)}rotateY(e){return this.rotateOnAxis(Nu,e)}rotateZ(e){return this.rotateOnAxis(Fu,e)}translateOnAxis(e,t){return ku.copy(e).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uu,e)}translateY(e){return this.translateOnAxis(Nu,e)}translateZ(e){return this.translateOnAxis(Fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Co.copy(e):Co.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Ir,Co,this.up):Oi.lookAt(Co,Ir,this.up),this.quaternion.setFromRotationMatrix(Oi),i&&(Oi.extractRotation(i.matrixWorld),Hs.setFromRotationMatrix(Oi),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ou),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(r0),Ka.child=e,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ou),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,e,i0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,s0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}rn.DEFAULT_UP=new L(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ci=new L,zi=new L,Ya=new L,Bi=new L,Vs=new L,Ws=new L,zu=new L,Ja=new L,Za=new L,Qa=new L,$a=new _t,ec=new _t,tc=new _t;class ti{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ci.subVectors(e,t),i.cross(ci);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ci.subVectors(i,t),zi.subVectors(n,t),Ya.subVectors(e,t);const o=ci.dot(ci),a=ci.dot(zi),c=ci.dot(Ya),l=zi.dot(zi),u=zi.dot(Ya),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-a*u)*d,p=(o*u-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return $a.setScalar(0),ec.setScalar(0),tc.setScalar(0),$a.fromBufferAttribute(e,t),ec.fromBufferAttribute(e,n),tc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector($a,r.x),o.addScaledVector(ec,r.y),o.addScaledVector(tc,r.z),o}static isFrontFacing(e,t,n,i){return ci.subVectors(n,t),zi.subVectors(e,t),ci.cross(zi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ci.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return ti.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Vs.subVectors(i,n),Ws.subVectors(r,n),Ja.subVectors(e,n);const c=Vs.dot(Ja),l=Ws.dot(Ja);if(c<=0&&l<=0)return t.copy(n);Za.subVectors(e,i);const u=Vs.dot(Za),h=Ws.dot(Za);if(u>=0&&h<=u)return t.copy(i);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Vs,o);Qa.subVectors(e,r);const f=Vs.dot(Qa),p=Ws.dot(Qa);if(p>=0&&f<=p)return t.copy(r);const v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Ws,a);const g=u*p-f*h;if(g<=0&&h-u>=0&&f-p>=0)return zu.subVectors(r,i),a=(h-u)/(h-u+(f-p)),t.copy(i).addScaledVector(zu,a);const m=1/(g+v+d);return o=v*m,a=d*m,t.copy(n).addScaledVector(Vs,o).addScaledVector(Ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Po={h:0,s:0,l:0};function nc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class it{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,kt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=kt.workingColorSpace){if(e=Kl(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=nc(o,r,e+1/3),this.g=nc(o,r,e),this.b=nc(o,r,e-1/3)}return kt.colorSpaceToWorking(this,i),this}setStyle(e,t=cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){const n=Bf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return kt.workingToColorSpace(Ln.copy(this),e),Math.round(At(Ln.r*255,0,255))*65536+Math.round(At(Ln.g*255,0,255))*256+Math.round(At(Ln.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.workingToColorSpace(Ln.copy(this),t);const n=Ln.r,i=Ln.g,r=Ln.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const u=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=kt.workingColorSpace){return kt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=cn){kt.workingToColorSpace(Ln.copy(this),e);const t=Ln.r,n=Ln.g,i=Ln.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ss),this.setHSL(ss.h+e,ss.s+t,ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ss),e.getHSL(Po);const n=Yr(ss.h,Po.h,t),i=Yr(ss.s,Po.s,t),r=Yr(ss.l,Po.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ln=new it;it.NAMES=Bf;let o0=0;class fi extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=ur,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=Hc,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Us,this.stencilZFail=Us,this.stencilZPass=Us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ur&&(n.blending=this.blending),this.side!==Ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bc&&(n.blendSrc=this.blendSrc),this.blendDst!==Hc&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Dn extends fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Mf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new L,Io=new Je;let a0=0;class sn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Tl,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),i=jt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),i=jt(i,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Tl&&(e.usage=this.usage),e}}class Bu extends sn{constructor(e,t,n){super(new Int16Array(e),t,n)}}class Jl extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Hf extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class bt extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let c0=0;const Qn=new mt,ic=new rn,js=new L,Wn=new si,Lr=new si,Mn=new L;class Yt extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nf(e)?Hf:Jl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return ic.lookAt(e),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bt(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(Wn.min,Lr.min),Wn.expandByPoint(Mn),Mn.addVectors(Wn.max,Lr.max),Wn.expandByPoint(Mn)):(Wn.expandByPoint(Lr.min),Wn.expandByPoint(Lr.max))}Wn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Mn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Mn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Mn.fromBufferAttribute(a,l),c&&(js.fromBufferAttribute(e,l),Mn.add(js)),i=Math.max(i,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new L,c[I]=new L;const l=new L,u=new L,h=new L,d=new Je,f=new Je,p=new Je,v=new L,g=new L;function m(I,M,y){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,y),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,y),u.sub(l),h.sub(l),f.sub(d),p.sub(d);const P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(v.copy(u).multiplyScalar(p.y).addScaledVector(h,-f.y).multiplyScalar(P),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(P),a[I].add(v),a[M].add(v),a[y].add(v),c[I].add(g),c[M].add(g),c[y].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let I=0,M=_.length;I<M;++I){const y=_[I],P=y.start,k=y.count;for(let O=P,j=P+k;O<j;O+=3)m(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const x=new L,b=new L,S=new L,E=new L;function A(I){S.fromBufferAttribute(i,I),E.copy(S);const M=a[I];x.copy(M),x.sub(S.multiplyScalar(S.dot(M))).normalize(),b.crossVectors(E,M);const P=b.dot(c[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,P)}for(let I=0,M=_.length;I<M;++I){const y=_[I],P=y.start,k=y.count;for(let O=P,j=P+k;O<j;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),v=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u);let f=0,p=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*u;for(let m=0;m<u;m++)d[p++]=l[f++]}return new sn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Yt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(i[c]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(t))}const r=e.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,u=o.length;l<u;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hu=new mt,ms=new Sa,Lo=new Pi,Gu=new L,Do=new L,ko=new L,Uo=new L,sc=new L,No=new L,Vu=new L,Fo=new L;class ht extends rn{constructor(e=new Yt,t=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){No.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=a[c],h=r[c];u!==0&&(sc.fromBufferAttribute(h,e),o?No.addScaledVector(sc,u):No.addScaledVector(sc.sub(t),u))}t.add(No)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(Lo.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Lo,Gu)===null||ms.origin.distanceToSquared(Gu)>(e.far-e.near)**2))&&(Hu.copy(r).invert(),ms.copy(e.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=_,S=x;b<S;b+=3){const E=a.getX(b),A=a.getX(b+1),I=a.getX(b+2);i=Oo(this,m,e,n,l,u,h,E,A,I),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const _=a.getX(g),x=a.getX(g+1),b=a.getX(g+2);i=Oo(this,o,e,n,l,u,h,_,x,b),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,v=d.length;p<v;p++){const g=d[p],m=o[g.materialIndex],_=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let b=_,S=x;b<S;b+=3){const E=b,A=b+1,I=b+2;i=Oo(this,m,e,n,l,u,h,E,A,I),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){const _=g,x=g+1,b=g+2;i=Oo(this,o,e,n,l,u,h,_,x,b),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function l0(s,e,t,n,i,r,o,a){let c;if(e.side===On?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===Ji,a),c===null)return null;Fo.copy(a),Fo.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Fo);return l<t.near||l>t.far?null:{distance:l,point:Fo.clone(),object:s}}function Oo(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Do),s.getVertexPosition(c,ko),s.getVertexPosition(l,Uo);const u=l0(s,e,t,n,Do,ko,Uo,Vu);if(u){const h=new L;ti.getBarycoord(Vu,Do,ko,Uo,h),i&&(u.uv=ti.getInterpolatedAttribute(i,a,c,l,h,new Je)),r&&(u.uv1=ti.getInterpolatedAttribute(r,a,c,l,h,new Je)),o&&(u.normal=ti.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new L,materialIndex:0};ti.getNormal(Do,ko,Uo,d.normal),u.face=d,u.barycoord=h}return u}class Ci extends Yt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],u=[],h=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(h,2));function p(v,g,m,_,x,b,S,E,A,I,M){const y=b/A,P=S/I,k=b/2,O=S/2,j=E/2,F=A+1,z=I+1;let se=0,H=0;const Q=new L;for(let q=0;q<z;q++){const ie=q*P-O;for(let Ee=0;Ee<F;Ee++){const J=Ee*y-k;Q[v]=J*_,Q[g]=ie*x,Q[m]=j,l.push(Q.x,Q.y,Q.z),Q[v]=0,Q[g]=0,Q[m]=E>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(Ee/A),h.push(1-q/I),se+=1}}for(let q=0;q<I;q++)for(let ie=0;ie<A;ie++){const Ee=d+ie+F*q,J=d+ie+F*(q+1),he=d+(ie+1)+F*(q+1),ve=d+(ie+1)+F*q;c.push(Ee,J,ve),c.push(J,he,ve),H+=6}a.addGroup(f,H,M),f+=H,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ci(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Nn(s){const e={};for(let t=0;t<s.length;t++){const n=xr(s[t]);for(const i in n)e[i]=n[i]}return e}function u0(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Gf(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}const h0={clone:xr,merge:Nn};var f0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Yn extends fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f0,this.fragmentShader=d0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xr(e.uniforms),this.uniformsGroups=u0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Vf extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const rs=new L,Wu=new Je,ju=new Je;class Rn extends Vf{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=br*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return br*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,ju),t.subVectors(ju,Wu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Xs=-90,qs=1;class Wf extends rn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Rn(Xs,qs,e,t);i.layers=this.layers,this.add(i);const r=new Rn(Xs,qs,e,t);r.layers=this.layers,this.add(r);const o=new Rn(Xs,qs,e,t);o.layers=this.layers,this.add(o);const a=new Rn(Xs,qs,e,t);a.layers=this.layers,this.add(a);const c=new Rn(Xs,qs,e,t);c.layers=this.layers,this.add(c);const l=new Rn(Xs,qs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class jf extends un{constructor(e=[],t=gr,n,i,r,o,a,c,l,u){super(e,t,n,i,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xf extends pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new jf(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ci(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:ls});r.uniforms.tEquirect.value=t;const o=new ht(i,r),a=t.minFilter;return t.minFilter===Si&&(t.minFilter=ln),new Wf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class Gt extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const p0={type:"move"};class rc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,n),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(p0)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Zl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(e),this.density=t}clone(){return new Zl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Ql extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class qf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Tl,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ii()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Un=new L;class lo{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),i=jt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),i=jt(i,this.array),r=jt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new lo(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class m0 extends fi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ks;const Dr=new L,Ys=new L,Js=new L,Zs=new Je,kr=new Je,Kf=new mt,zo=new L,Ur=new L,Bo=new L,Xu=new Je,oc=new Je,qu=new Je;class SM extends rn{constructor(e=new m0){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new Yt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qf(t,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new lo(n,3,0,!1)),Ks.setAttribute("uv",new lo(n,2,3,!1))}this.geometry=Ks,this.material=e,this.center=new Je(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),Kf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-Js.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Ho(zo.set(-.5,-.5,0),Js,o,Ys,i,r),Ho(Ur.set(.5,-.5,0),Js,o,Ys,i,r),Ho(Bo.set(.5,.5,0),Js,o,Ys,i,r),Xu.set(0,0),oc.set(1,0),qu.set(1,1);let a=e.ray.intersectTriangle(zo,Ur,Bo,!1,Dr);if(a===null&&(Ho(Ur.set(-.5,.5,0),Js,o,Ys,i,r),oc.set(0,1),a=e.ray.intersectTriangle(zo,Bo,Ur,!1,Dr),a===null))return;const c=e.ray.origin.distanceTo(Dr);c<e.near||c>e.far||t.push({distance:c,point:Dr.clone(),uv:ti.getInterpolation(Dr,zo,Ur,Bo,Xu,oc,qu,new Je),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ho(s,e,t,n,i,r){Zs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(kr.x=r*Zs.x-i*Zs.y,kr.y=i*Zs.x+r*Zs.y):kr.copy(Zs),s.copy(e),s.x+=kr.x,s.y+=kr.y,s.applyMatrix4(Kf)}const Ku=new L,Yu=new _t,Ju=new _t,g0=new L,Zu=new mt,Go=new L,ac=new Pi,Qu=new mt,cc=new Sa;class v0 extends ht{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Su,this.bindMatrix=new mt,this.bindMatrixInverse=new mt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Go),this.boundingBox.expandByPoint(Go)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Go),this.boundingSphere.expandByPoint(Go)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ac.copy(this.boundingSphere),ac.applyMatrix4(i),e.ray.intersectsSphere(ac)!==!1&&(Qu.copy(i).invert(),cc.copy(e.ray).applyMatrix4(Qu),!(this.boundingBox!==null&&cc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,cc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Su?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Yu.fromBufferAttribute(i.attributes.skinIndex,e),Ju.fromBufferAttribute(i.attributes.skinWeight,e),Ku.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Ju.getComponent(r);if(o!==0){const a=Yu.getComponent(r);Zu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(g0.copy(Ku).applyMatrix4(Zu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Yf extends rn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ea extends un{constructor(e=null,t=1,n=1,i,r,o,a,c,l=Sn,u=Sn,h,d){super(null,o,a,c,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const $u=new mt,b0=new mt;class $l{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new mt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new mt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:b0;$u.multiplyMatrices(a,t[r]),$u.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new $l(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ea(t,e,e,Kn,hi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Yf),this.bones.push(o),this.boneInverses.push(new mt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class cs extends sn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Qs=new mt,eh=new mt,Vo=[],th=new si,x0=new mt,Nr=new ht,Fr=new Pi;class Jf extends ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,x0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),th.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(th)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Fr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),e.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Qs),eh.multiplyMatrices(n,Qs),Nr.matrixWorld=eh,Nr.raycast(e,Vo);for(let o=0,a=Vo.length;o<a;o++){const c=Vo[o];c.instanceId=r,c.object=this,t.push(c)}Vo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ea(new Float32Array(i*this.count),i,this.count,Vl,hi));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const lc=new L,_0=new L,y0=new Mt;class Ms{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=lc.subVectors(n,t).cross(_0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(lc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||y0.getNormalMatrix(e),i=this.coplanarPoint(lc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gs=new Pi,M0=new Je(.5,.5),Wo=new L;class eu{constructor(e=new Ms,t=new Ms,n=new Ms,i=new Ms,r=new Ms,o=new Ms){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ei,n=!1){const i=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],x=r[13],b=r[14],S=r[15];if(i[0].setComponents(l-o,f-u,m-p,S-_).normalize(),i[1].setComponents(l+o,f+u,m+p,S+_).normalize(),i[2].setComponents(l+a,f+h,m+v,S+x).normalize(),i[3].setComponents(l-a,f-h,m-v,S-x).normalize(),n)i[4].setComponents(c,d,g,b).normalize(),i[5].setComponents(l-c,f-d,m-g,S-b).normalize();else if(i[4].setComponents(l-c,f-d,m-g,S-b).normalize(),t===Ei)i[5].setComponents(l+c,f+d,m+g,S+b).normalize();else if(t===xa)i[5].setComponents(c,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);const t=M0.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Wo.x=i.normal.x>0?e.max.x:e.min.x,Wo.y=i.normal.y>0?e.max.y:e.min.y,Wo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Wo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class tu extends fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const _a=new L,ya=new L,nh=new mt,Or=new Sa,jo=new Pi,uc=new L,ih=new L;class Ta extends rn{constructor(e=new Yt,t=new tu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)_a.fromBufferAttribute(t,i-1),ya.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=_a.distanceTo(ya);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(i),jo.radius+=r,e.ray.intersectsSphere(jo)===!1)return;nh.copy(i).invert(),Or.copy(e.ray).applyMatrix4(nh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=l){const m=u.getX(v),_=u.getX(v+1),x=Xo(this,e,Or,c,m,_,v);x&&t.push(x)}if(this.isLineLoop){const v=u.getX(p-1),g=u.getX(f),m=Xo(this,e,Or,c,v,g,p-1);m&&t.push(m)}}else{const f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=f,g=p-1;v<g;v+=l){const m=Xo(this,e,Or,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){const v=Xo(this,e,Or,c,p-1,f,p-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xo(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(_a.fromBufferAttribute(a,i),ya.fromBufferAttribute(a,r),t.distanceSqToSegment(_a,ya,uc,ih)>n)return;uc.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(uc);if(!(l<e.near||l>e.far))return{distance:l,point:ih.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const sh=new L,rh=new L;class Zf extends Ta{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)sh.fromBufferAttribute(t,i),rh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+sh.distanceTo(rh);e.setAttribute("lineDistance",new bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class w0 extends Ta{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Qf extends fi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const oh=new mt,Al=new Sa,qo=new Pi,Ko=new L;class S0 extends rn{constructor(e=new Yt,t=new Qf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(i),qo.radius+=r,e.ray.intersectsSphere(qo)===!1)return;oh.copy(i).invert(),Al.copy(e.ray).applyMatrix4(oh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,v=f;p<v;p++){const g=l.getX(p);Ko.fromBufferAttribute(h,g),ah(Ko,g,c,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let p=d,v=f;p<v;p++)Ko.fromBufferAttribute(h,p),ah(Ko,p,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ah(s,e,t,n,i,r,o){const a=Al.distanceSqToPoint(s);if(a<t){const c=new L;Al.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class EM extends un{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Sn,this.minFilter=Sn,this.generateMipmaps=!1,this.needsUpdate=!0}}class nu extends un{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Aa extends un{constructor(e,t,n=Rs,i,r,o,a=Sn,c=Sn,l,u=io,h=1){if(u!==io&&u!==so)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:h};super(d,i,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class $f extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ra extends Yt{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));const o=[],a=[],c=[],l=[],u=t/2,h=Math.PI/2*e,d=t,f=2*h+d,p=n*2+r,v=i+1,g=new L,m=new L;for(let _=0;_<=p;_++){let x=0,b=0,S=0,E=0;if(_<=n){const M=_/n,y=M*Math.PI/2;b=-u-e*Math.cos(y),S=e*Math.sin(y),E=-e*Math.cos(y),x=M*h}else if(_<=n+r){const M=(_-n)/r;b=-u+M*t,S=e,E=0,x=h+M*d}else{const M=(_-n-r)/n,y=M*Math.PI/2;b=u+e*Math.sin(y),S=e*Math.cos(y),E=e*Math.sin(y),x=h+d+M*h}const A=Math.max(0,Math.min(1,x/f));let I=0;_===0?I=.5/i:_===p&&(I=-.5/i);for(let M=0;M<=i;M++){const y=M/i,P=y*Math.PI*2,k=Math.sin(P),O=Math.cos(P);m.x=-S*O,m.y=b,m.z=S*k,a.push(m.x,m.y,m.z),g.set(-S*O,E,S*k),g.normalize(),c.push(g.x,g.y,g.z),l.push(y+I,A)}if(_>0){const M=(_-1)*v;for(let y=0;y<i;y++){const P=M+y,k=M+y+1,O=_*v+y,j=_*v+y+1;o.push(P,k,O),o.push(k,j,O)}}}this.setIndex(o),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ra(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class iu extends Yt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new L,u=new Je;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=n+h/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(a,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new iu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class mo extends Yt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],d=[],f=[];let p=0;const v=[],g=n/2;let m=0;_(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(f,2));function _(){const b=new L,S=new L;let E=0;const A=(t-e)/n;for(let I=0;I<=r;I++){const M=[],y=I/r,P=y*(t-e)+e;for(let k=0;k<=i;k++){const O=k/i,j=O*c+a,F=Math.sin(j),z=Math.cos(j);S.x=P*F,S.y=-y*n+g,S.z=P*z,h.push(S.x,S.y,S.z),b.set(F,A,z).normalize(),d.push(b.x,b.y,b.z),f.push(O,1-y),M.push(p++)}v.push(M)}for(let I=0;I<i;I++)for(let M=0;M<r;M++){const y=v[M][I],P=v[M+1][I],k=v[M+1][I+1],O=v[M][I+1];(e>0||M!==0)&&(u.push(y,P,O),E+=3),(t>0||M!==r-1)&&(u.push(P,k,O),E+=3)}l.addGroup(m,E,0),m+=E}function x(b){const S=p,E=new Je,A=new L;let I=0;const M=b===!0?e:t,y=b===!0?1:-1;for(let k=1;k<=i;k++)h.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),p++;const P=p;for(let k=0;k<=i;k++){const j=k/i*c+a,F=Math.cos(j),z=Math.sin(j);A.x=M*z,A.y=g*y,A.z=M*F,h.push(A.x,A.y,A.z),d.push(0,y,0),E.x=F*.5+.5,E.y=z*.5*y+.5,f.push(E.x,E.y),p++}for(let k=0;k<i;k++){const O=S+k,j=P+k;b===!0?u.push(j,j+1,O):u.push(j+1,j,O),I+=3}l.addGroup(m,I,b===!0?1:2),m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ed extends mo{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ed(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ii{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new Je:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new L,i=[],r=[],o=[],a=new L,c=new mt;for(let f=0;f<=e;f++){const p=f/e;i[f]=this.getTangentAt(p,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(At(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(At(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class su extends Ii{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Je){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class E0 extends su{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ru(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let d=(o-r)/l-(a-r)/(l+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+h)+(c-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Yo=new L,hc=new ru,fc=new ru,dc=new ru;class td extends Ii{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=i[(a-1)%r]:(Yo.subVectors(i[0],i[1]).add(i[0]),l=Yo);const h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Yo.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Yo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),hc.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,p,v,g),fc.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,p,v,g),dc.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,p,v,g)}else this.curveType==="catmullrom"&&(hc.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),fc.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),dc.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(hc.calc(c),fc.calc(c),dc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ch(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function T0(s,e){const t=1-s;return t*t*e}function A0(s,e){return 2*(1-s)*s*e}function R0(s,e){return s*s*e}function Jr(s,e,t,n){return T0(s,e)+A0(s,t)+R0(s,n)}function C0(s,e){const t=1-s;return t*t*t*e}function P0(s,e){const t=1-s;return 3*t*t*s*e}function I0(s,e){return 3*(1-s)*s*s*e}function L0(s,e){return s*s*s*e}function Zr(s,e,t,n,i){return C0(s,e)+P0(s,t)+I0(s,n)+L0(s,i)}class nd extends Ii{constructor(e=new Je,t=new Je,n=new Je,i=new Je){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new Je){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(e,i.x,r.x,o.x,a.x),Zr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class D0 extends Ii{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Zr(e,i.x,r.x,o.x,a.x),Zr(e,i.y,r.y,o.y,a.y),Zr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class id extends Ii{constructor(e=new Je,t=new Je){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Je){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Je){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class k0 extends Ii{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sd extends Ii{constructor(e=new Je,t=new Je,n=new Je){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Je){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Jr(e,i.x,r.x,o.x),Jr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rd extends Ii{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Jr(e,i.x,r.x,o.x),Jr(e,i.y,r.y,o.y),Jr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class od extends Ii{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Je){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(ch(a,c.x,l.x,u.x,h.x),ch(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new Je().fromArray(i))}return this}}var Ma=Object.freeze({__proto__:null,ArcCurve:E0,CatmullRomCurve3:td,CubicBezierCurve:nd,CubicBezierCurve3:D0,EllipseCurve:su,LineCurve:id,LineCurve3:k0,QuadraticBezierCurve:sd,QuadraticBezierCurve3:rd,SplineCurve:od});class U0 extends Ii{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ma[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Ma[i.type]().fromJSON(i))}return this}}class lh extends U0{constructor(e){super(),this.type="Path",this.currentPoint=new Je,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new id(this.currentPoint.clone(),new Je(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new sd(this.currentPoint.clone(),new Je(e,t),new Je(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new nd(this.currentPoint.clone(),new Je(e,t),new Je(n,i),new Je(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new od(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new su(e,t,n,i,r,o,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ad extends lh{constructor(e){super(e),this.uuid=ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new lh().fromJSON(i))}return this}}function N0(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=cd(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=H0(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let d=t;d<i;d+=t){const f=s[d],p=s[d+1];f<a&&(a=f),p<c&&(c=p),f>u&&(u=f),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return uo(r,o,t,a,c,l,0),o}function cd(s,e,t,n,i){let r;if(i===Q0(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=uh(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=uh(o/n|0,s[o],s[o+1],r);return r&&_r(r,r.next)&&(fo(r),r=r.next),r}function Cs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(_r(t,t.next)||on(t.prev,t,t.next)===0)){if(fo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function uo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&X0(s,n,i,r);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?O0(s,n,i,r):F0(s)){e.push(c.i,s.i,l.i),fo(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=z0(Cs(s),e),uo(s,e,t,n,i,r,2)):o===2&&B0(s,e,t,n,i,r):uo(Cs(s),e,t,n,i,r,1);break}}}function F0(s){const e=s.prev,t=s,n=s.next;if(on(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(i,r,o),h=Math.min(a,c,l),d=Math.max(i,r,o),f=Math.max(a,c,l);let p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Xr(i,a,r,c,o,l,p.x,p.y)&&on(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function O0(s,e,t,n){const i=s.prev,r=s,o=s.next;if(on(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,u=i.y,h=r.y,d=o.y,f=Math.min(a,c,l),p=Math.min(u,h,d),v=Math.max(a,c,l),g=Math.max(u,h,d),m=Rl(f,p,e,t,n),_=Rl(v,g,e,t,n);let x=s.prevZ,b=s.nextZ;for(;x&&x.z>=m&&b&&b.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&Xr(a,u,c,h,l,d,x.x,x.y)&&on(x.prev,x,x.next)>=0||(x=x.prevZ,b.x>=f&&b.x<=v&&b.y>=p&&b.y<=g&&b!==i&&b!==o&&Xr(a,u,c,h,l,d,b.x,b.y)&&on(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=g&&x!==i&&x!==o&&Xr(a,u,c,h,l,d,x.x,x.y)&&on(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;b&&b.z<=_;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=g&&b!==i&&b!==o&&Xr(a,u,c,h,l,d,b.x,b.y)&&on(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function z0(s,e){let t=s;do{const n=t.prev,i=t.next.next;!_r(n,i)&&ud(n,t,t.next,i)&&ho(n,i)&&ho(i,n)&&(e.push(n.i,t.i,i.i),fo(t),fo(t.next),t=s=i),t=t.next}while(t!==s);return Cs(t)}function B0(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Y0(o,a)){let c=hd(o,a);o=Cs(o,o.next),c=Cs(c,c.next),uo(o,e,t,n,i,r,0),uo(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function H0(s,e,t,n){const i=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=cd(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(K0(l))}i.sort(G0);for(let r=0;r<i.length;r++)t=V0(i[r],t);return t}function G0(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function V0(s,e){const t=W0(s,e);if(!t)return e;const n=hd(t,s);return Cs(n,n.next),Cs(t,t.next)}function W0(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,o;if(_r(s,t))return t;do{if(_r(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&ld(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){const h=Math.abs(i-t.y)/(n-t.x);ho(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&j0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function j0(s,e){return on(s.prev,s,e.prev)<0&&on(e.next,s,s.next)<0}function X0(s,e,t,n){let i=s;do i.z===0&&(i.z=Rl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,q0(i)}function q0(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Rl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function K0(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function ld(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Xr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&ld(s,e,t,n,i,r,o,a)}function Y0(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!J0(s,e)&&(ho(s,e)&&ho(e,s)&&Z0(s,e)&&(on(s.prev,s,e.prev)||on(s,e.prev,e))||_r(s,e)&&on(s.prev,s,s.next)>0&&on(e.prev,e,e.next)>0)}function on(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function _r(s,e){return s.x===e.x&&s.y===e.y}function ud(s,e,t,n){const i=Zo(on(s,e,t)),r=Zo(on(s,e,n)),o=Zo(on(t,n,s)),a=Zo(on(t,n,e));return!!(i!==r&&o!==a||i===0&&Jo(s,t,e)||r===0&&Jo(s,n,e)||o===0&&Jo(t,s,n)||a===0&&Jo(t,e,n))}function Jo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Zo(s){return s>0?1:s<0?-1:0}function J0(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&ud(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ho(s,e){return on(s.prev,s,s.next)<0?on(s,e,s.next)>=0&&on(s,s.prev,e)>=0:on(s,e,s.prev)<0||on(s,s.next,e)<0}function Z0(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function hd(s,e){const t=Cl(s.i,s.x,s.y),n=Cl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function uh(s,e,t,n){const i=Cl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function fo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Cl(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Q0(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class $0{static triangulate(e,t,n=2){return N0(e,t,n)}}class ji{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return ji.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];hh(e),fh(n,e);let o=e.length;t.forEach(hh);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,fh(n,t[c]);const a=$0.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function hh(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function fh(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class fd extends Yt{constructor(e=new ad([new Je(.5,.5),new Je(-.5,.5),new Je(-.5,-.5),new Je(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new bt(i,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:eg;let x,b=!1,S,E,A,I;m&&(x=m.getSpacedPoints(u),b=!0,d=!1,S=m.computeFrenetFrames(u,!1),E=new L,A=new L,I=new L),d||(g=0,f=0,p=0,v=0);const M=a.extractPoints(l);let y=M.shape;const P=M.holes;if(!ji.isClockWise(y)){y=y.reverse();for(let we=0,Ce=P.length;we<Ce;we++){const Se=P[we];ji.isClockWise(Se)&&(P[we]=Se.reverse())}}function O(we){const Se=10000000000000001e-36;let be=we[0];for(let Ne=1;Ne<=we.length;Ne++){const Xe=Ne%we.length,ce=we[Xe],Le=ce.x-be.x,Oe=ce.y-be.y,C=Le*Le+Oe*Oe,w=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(be.x),Math.abs(be.y)),Y=Se*w*w;if(C<=Y){we.splice(Xe,1),Ne--;continue}be=ce}}O(y),P.forEach(O);const j=P.length,F=y;for(let we=0;we<j;we++){const Ce=P[we];y=y.concat(Ce)}function z(we,Ce,Se){return Ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),we.clone().addScaledVector(Ce,Se)}const se=y.length;function H(we,Ce,Se){let be,Ne,Xe;const ce=we.x-Ce.x,Le=we.y-Ce.y,Oe=Se.x-we.x,C=Se.y-we.y,w=ce*ce+Le*Le,Y=ce*C-Le*Oe;if(Math.abs(Y)>Number.EPSILON){const oe=Math.sqrt(w),_e=Math.sqrt(Oe*Oe+C*C),ae=Ce.x-Le/oe,We=Ce.y+ce/oe,Ve=Se.x-C/_e,me=Se.y+Oe/_e,Ue=((Ve-ae)*C-(me-We)*Oe)/(ce*C-Le*Oe);be=ae+ce*Ue-we.x,Ne=We+Le*Ue-we.y;const ge=be*be+Ne*Ne;if(ge<=2)return new Je(be,Ne);Xe=Math.sqrt(ge/2)}else{let oe=!1;ce>Number.EPSILON?Oe>Number.EPSILON&&(oe=!0):ce<-Number.EPSILON?Oe<-Number.EPSILON&&(oe=!0):Math.sign(Le)===Math.sign(C)&&(oe=!0),oe?(be=-Le,Ne=ce,Xe=Math.sqrt(w)):(be=ce,Ne=Le,Xe=Math.sqrt(w/2))}return new Je(be/Xe,Ne/Xe)}const Q=[];for(let we=0,Ce=F.length,Se=Ce-1,be=we+1;we<Ce;we++,Se++,be++)Se===Ce&&(Se=0),be===Ce&&(be=0),Q[we]=H(F[we],F[Se],F[be]);const q=[];let ie,Ee=Q.concat();for(let we=0,Ce=j;we<Ce;we++){const Se=P[we];ie=[];for(let be=0,Ne=Se.length,Xe=Ne-1,ce=be+1;be<Ne;be++,Xe++,ce++)Xe===Ne&&(Xe=0),ce===Ne&&(ce=0),ie[be]=H(Se[be],Se[Xe],Se[ce]);q.push(ie),Ee=Ee.concat(ie)}let J;if(g===0)J=ji.triangulateShape(F,P);else{const we=[],Ce=[];for(let Se=0;Se<g;Se++){const be=Se/g,Ne=f*Math.cos(be*Math.PI/2),Xe=p*Math.sin(be*Math.PI/2)+v;for(let ce=0,Le=F.length;ce<Le;ce++){const Oe=z(F[ce],Q[ce],Xe);Ke(Oe.x,Oe.y,-Ne),be===0&&we.push(Oe)}for(let ce=0,Le=j;ce<Le;ce++){const Oe=P[ce];ie=q[ce];const C=[];for(let w=0,Y=Oe.length;w<Y;w++){const oe=z(Oe[w],ie[w],Xe);Ke(oe.x,oe.y,-Ne),be===0&&C.push(oe)}be===0&&Ce.push(C)}}J=ji.triangulateShape(we,Ce)}const he=J.length,ve=p+v;for(let we=0;we<se;we++){const Ce=d?z(y[we],Ee[we],ve):y[we];b?(A.copy(S.normals[0]).multiplyScalar(Ce.x),E.copy(S.binormals[0]).multiplyScalar(Ce.y),I.copy(x[0]).add(A).add(E),Ke(I.x,I.y,I.z)):Ke(Ce.x,Ce.y,0)}for(let we=1;we<=u;we++)for(let Ce=0;Ce<se;Ce++){const Se=d?z(y[Ce],Ee[Ce],ve):y[Ce];b?(A.copy(S.normals[we]).multiplyScalar(Se.x),E.copy(S.binormals[we]).multiplyScalar(Se.y),I.copy(x[we]).add(A).add(E),Ke(I.x,I.y,I.z)):Ke(Se.x,Se.y,h/u*we)}for(let we=g-1;we>=0;we--){const Ce=we/g,Se=f*Math.cos(Ce*Math.PI/2),be=p*Math.sin(Ce*Math.PI/2)+v;for(let Ne=0,Xe=F.length;Ne<Xe;Ne++){const ce=z(F[Ne],Q[Ne],be);Ke(ce.x,ce.y,h+Se)}for(let Ne=0,Xe=P.length;Ne<Xe;Ne++){const ce=P[Ne];ie=q[Ne];for(let Le=0,Oe=ce.length;Le<Oe;Le++){const C=z(ce[Le],ie[Le],be);b?Ke(C.x,C.y+x[u-1].y,x[u-1].x+Se):Ke(C.x,C.y,h+Se)}}}ne(),ee();function ne(){const we=i.length/3;if(d){let Ce=0,Se=se*Ce;for(let be=0;be<he;be++){const Ne=J[be];Ye(Ne[2]+Se,Ne[1]+Se,Ne[0]+Se)}Ce=u+g*2,Se=se*Ce;for(let be=0;be<he;be++){const Ne=J[be];Ye(Ne[0]+Se,Ne[1]+Se,Ne[2]+Se)}}else{for(let Ce=0;Ce<he;Ce++){const Se=J[Ce];Ye(Se[2],Se[1],Se[0])}for(let Ce=0;Ce<he;Ce++){const Se=J[Ce];Ye(Se[0]+se*u,Se[1]+se*u,Se[2]+se*u)}}n.addGroup(we,i.length/3-we,0)}function ee(){const we=i.length/3;let Ce=0;ze(F,Ce),Ce+=F.length;for(let Se=0,be=P.length;Se<be;Se++){const Ne=P[Se];ze(Ne,Ce),Ce+=Ne.length}n.addGroup(we,i.length/3-we,1)}function ze(we,Ce){let Se=we.length;for(;--Se>=0;){const be=Se;let Ne=Se-1;Ne<0&&(Ne=we.length-1);for(let Xe=0,ce=u+g*2;Xe<ce;Xe++){const Le=se*Xe,Oe=se*(Xe+1),C=Ce+be+Le,w=Ce+Ne+Le,Y=Ce+Ne+Oe,oe=Ce+be+Oe;Be(C,w,Y,oe)}}}function Ke(we,Ce,Se){c.push(we),c.push(Ce),c.push(Se)}function Ye(we,Ce,Se){Te(we),Te(Ce),Te(Se);const be=i.length/3,Ne=_.generateTopUV(n,i,be-3,be-2,be-1);D(Ne[0]),D(Ne[1]),D(Ne[2])}function Be(we,Ce,Se,be){Te(we),Te(Ce),Te(be),Te(Ce),Te(Se),Te(be);const Ne=i.length/3,Xe=_.generateSideWallUV(n,i,Ne-6,Ne-3,Ne-2,Ne-1);D(Xe[0]),D(Xe[1]),D(Xe[3]),D(Xe[1]),D(Xe[2]),D(Xe[3])}function Te(we){i.push(c[we*3+0]),i.push(c[we*3+1]),i.push(c[we*3+2])}function D(we){r.push(we.x),r.push(we.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tg(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Ma[i.type]().fromJSON(i)),new fd(n,e.options)}}const eg={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],u=e[i*3+1];return[new Je(r,o),new Je(a,c),new Je(l,u)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],v=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Je(o,1-c),new Je(l,1-h),new Je(d,1-p),new Je(v,1-m)]:[new Je(a,1-c),new Je(u,1-h),new Je(f,1-p),new Je(g,1-m)]}};function tg(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class dd extends Yt{constructor(e=[new Je(0,-.5),new Je(.5,0),new Je(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=At(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],u=1/t,h=new L,d=new Je,f=new L,p=new L,v=new L;let g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(p)}for(let _=0;_<=t;_++){const x=n+_*u*i,b=Math.sin(x),S=Math.cos(x);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*b,h.y=e[E].y,h.z=e[E].x*S,o.push(h.x,h.y,h.z),d.x=_/t,d.y=E/(e.length-1),a.push(d.x,d.y);const A=c[3*E+0]*b,I=c[3*E+1],M=c[3*E+0]*S;l.push(A,I,M)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){const b=x+_*e.length,S=b,E=b+e.length,A=b+e.length+1,I=b+1;r.push(S,E,I),r.push(A,I,E)}this.setIndex(r),this.setAttribute("position",new bt(o,3)),this.setAttribute("uv",new bt(a,2)),this.setAttribute("normal",new bt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dd(e.points,e.segments,e.phiStart,e.phiLength)}}class ni extends Yt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,u=c+1,h=e/a,d=t/c,f=[],p=[],v=[],g=[];for(let m=0;m<u;m++){const _=m*d-o;for(let x=0;x<l;x++){const b=x*h-r;p.push(b,-_,0),v.push(0,0,1),g.push(x/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){const x=_+l*m,b=_+l*(m+1),S=_+1+l*(m+1),E=_+1+l*m;f.push(x,b,E),f.push(b,S,E)}this.setIndex(f),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ni(e.width,e.height,e.widthSegments,e.heightSegments)}}class pd extends Yt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],c=[],l=[],u=[];let h=e;const d=(t-e)/i,f=new L,p=new Je;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){const m=r+g/n*o;f.x=h*Math.cos(m),f.y=h*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,u.push(p.x,p.y)}h+=d}for(let v=0;v<i;v++){const g=v*(n+1);for(let m=0;m<n;m++){const _=m+g,x=_,b=_+n+1,S=_+n+2,E=_+1;a.push(x,b,E),a.push(b,S,E)}}this.setIndex(a),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pd(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class md extends Yt{constructor(e=new ad([new Je(0,.5),new Je(-.5,-.5),new Je(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new bt(i,3)),this.setAttribute("normal",new bt(r,3)),this.setAttribute("uv",new bt(o,2));function l(u){const h=i.length/3,d=u.extractPoints(t);let f=d.shape;const p=d.holes;ji.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){const _=p[g];ji.isClockWise(_)===!0&&(p[g]=_.reverse())}const v=ji.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){const _=p[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){const _=f[g];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,m=v.length;g<m;g++){const _=v[g],x=_[0]+h,b=_[1]+h,S=_[2]+h;n.push(x,b,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return ng(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new md(n,e.curveSegments)}}function ng(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class Xi extends Yt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const u=[],h=new L,d=new L,f=[],p=[],v=[],g=[];for(let m=0;m<=n;m++){const _=[],x=m/n;let b=0;m===0&&o===0?b=.5/t:m===n&&c===Math.PI&&(b=-.5/t);for(let S=0;S<=t;S++){const E=S/t;h.x=-e*Math.cos(i+E*r)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(i+E*r)*Math.sin(o+x*a),p.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(E+b,1-x),_.push(l++)}u.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){const x=u[m][_+1],b=u[m][_],S=u[m+1][_],E=u[m+1][_+1];(m!==0||o>0)&&f.push(x,b,E),(m!==n-1||c<Math.PI)&&f.push(b,S,E)}this.setIndex(f),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class gd extends Yt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],u=new L,h=new L,d=new L;for(let f=0;f<=n;f++)for(let p=0;p<=i;p++){const v=p/i*r,g=f/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(h,u).normalize(),c.push(d.x,d.y,d.z),l.push(p/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=i;p++){const v=(i+1)*f+p-1,g=(i+1)*(f-1)+p-1,m=(i+1)*(f-1)+p,_=(i+1)*f+p;o.push(v,g,_),o.push(g,m,_)}this.setIndex(o),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gd(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class vd extends Yt{constructor(e=new rd(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new L,c=new L,l=new Je;let u=new L;const h=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(f,2));function v(){for(let x=0;x<t;x++)g(x);g(r===!1?t:0),_(),m()}function g(x){u=e.getPointAt(x/t,u);const b=o.normals[x],S=o.binormals[x];for(let E=0;E<=i;E++){const A=E/i*Math.PI*2,I=Math.sin(A),M=-Math.cos(A);c.x=M*b.x+I*S.x,c.y=M*b.y+I*S.y,c.z=M*b.z+I*S.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function m(){for(let x=1;x<=t;x++)for(let b=1;b<=i;b++){const S=(i+1)*(x-1)+(b-1),E=(i+1)*x+(b-1),A=(i+1)*x+b,I=(i+1)*(x-1)+b;p.push(S,E,I),p.push(E,A,I)}}function _(){for(let x=0;x<=t;x++)for(let b=0;b<=i;b++)l.x=x/t,l.y=b/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new vd(new Ma[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Ft extends fi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kf,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Li extends Ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Je(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ig extends fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class sg extends fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Qo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function rg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function og(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function dh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function bd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class go{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class ag extends go{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:or,endingEnd:or}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case ar:r=e,a=2*t-n;break;case va:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ar:o=e,c=2*n-t;break;case va:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,_=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,x=(-1-f)*g+(1.5+f)*v+.5*p,b=f*g-f*v;for(let S=0;S!==a;++S)r[S]=m*o[u+S]+_*o[l+S]+x*o[c+S]+b*o[h+S];return r}}class xd extends go{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}}class cg extends go{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class mi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qo(t,this.TimeBufferType),this.values=Qo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qo(e.times,Array),values:Qo(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ag(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ro:t=this.InterpolantFactoryMethodDiscrete;break;case oo:t=this.InterpolantFactoryMethodLinear;break;case Oa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return Oa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&rg(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Oa,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(i)c=!0;else{const h=a*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){const v=t[h+p];if(v!==t[d+p]||v!==t[f+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=oo;class wr extends mi{constructor(e,t,n){super(e,t,n)}}wr.prototype.ValueTypeName="bool";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=ro;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;class _d extends mi{constructor(e,t,n,i){super(e,t,n,i)}}_d.prototype.ValueTypeName="color";class yr extends mi{constructor(e,t,n,i){super(e,t,n,i)}}yr.prototype.ValueTypeName="number";class lg extends go{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let u=l+a;l!==u;l+=4)vt.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Ps extends mi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new lg(this.times,this.values,this.getValueSize(),e)}}Ps.prototype.ValueTypeName="quaternion";Ps.prototype.InterpolantFactoryMethodSmooth=void 0;class Sr extends mi{constructor(e,t,n){super(e,t,n)}}Sr.prototype.ValueTypeName="string";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=ro;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;class Is extends mi{constructor(e,t,n,i){super(e,t,n,i)}}Is.prototype.ValueTypeName="vector";class po{constructor(e="",t=-1,n=[],i=ql){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(hg(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(mi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const u=og(c);c=dh(c,1,u),l=dh(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new yr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let d=i[h];d||(i[h]=d=[]),d.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,p,v){if(f.length!==0){const g=[],m=[];bd(f,g,m,p),g.length!==0&&v.push(new h(d,g,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let h=0;h<l.length;h++){const d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let p;for(p=0;p<d.length;p++)if(d[p].morphTargets)for(let v=0;v<d[p].morphTargets.length;v++)f[d[p].morphTargets[v]]=-1;for(const v in f){const g=[],m=[];for(let _=0;_!==d[p].morphTargets.length;++_){const x=d[p];g.push(x.time),m.push(x.morphTarget===v?1:0)}i.push(new yr(".morphTargetInfluence["+v+"]",g,m))}c=f.length*o}else{const f=".bones["+t[h].name+"]";n(Is,f+".position",d,"pos",i),n(Ps,f+".quaternion",d,"rot",i),n(Is,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function ug(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return yr;case"vector":case"vector2":case"vector3":case"vector4":return Is;case"color":return _d;case"quaternion":return Ps;case"bool":case"boolean":return wr;case"string":return Sr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function hg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=ug(s.type);if(s.times===void 0){const t=[],n=[];bd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const qi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class fg{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const dg=new fg;class Er{constructor(e){this.manager=e!==void 0?e:dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Er.DEFAULT_MATERIAL_NAME="__DEFAULT";const Hi={};class pg extends Error{constructor(e,t){super(e),this.response=t}}class yd extends Er{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=qi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:n,onError:i});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=Hi[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let v=0;const g=new ReadableStream({start(m){_();function _(){h.read().then(({done:x,value:b})=>{if(x)m.close();else{v+=b.byteLength;const S=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:f});for(let E=0,A=u.length;E<A;E++){const I=u[E];I.onProgress&&I.onProgress(S)}m.enqueue(b),_()}},x=>{m.error(x)})}}});return new Response(g)}else throw new pg(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{qi.add(`file:${e}`,l);const u=Hi[e];delete Hi[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=Hi[e];if(u===void 0)throw this.manager.itemError(e),l;delete Hi[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const $s=new WeakMap;class mg extends Er{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=qi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=$s.get(o);h===void 0&&(h=[],$s.set(o,h)),h.push({onLoad:t,onError:i})}return o}const a=ao("img");function c(){u(),t&&t(this);const h=$s.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}$s.delete(this),r.manager.itemEnd(e)}function l(h){u(),i&&i(h),qi.remove(`image:${e}`);const d=$s.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(h)}$s.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),qi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}}class vo extends Er{constructor(e){super(e)}load(e,t,n,i){const r=new un,o=new mg(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Ca extends rn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class TM extends Ca{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const pc=new mt,ph=new L,mh=new L;class ou{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eu,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ph.setFromMatrixPosition(e.matrixWorld),t.position.copy(ph),mh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mh),t.updateMatrixWorld(),pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class gg extends ou{constructor(){super(new Rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=br*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class vg extends Ca{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new gg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const gh=new mt,zr=new L,mc=new L;class bg extends ou{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Je(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),zr.setFromMatrixPosition(e.matrixWorld),n.position.copy(zr),mc.copy(n.position),mc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(mc),n.updateMatrixWorld(),i.makeTranslation(-zr.x,-zr.y,-zr.z),gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh,n.coordinateSystem,n.reversedDepth)}}class Md extends Ca{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Pa extends Vf{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class xg extends ou{constructor(){super(new Pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wd extends Ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new xg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Qr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class _g extends Yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const gc=new WeakMap;class yg extends Er{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=qi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(gc.has(o)===!0)i&&i(gc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return qi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),gc.set(c,l),qi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});qi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Mg extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class wg{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){vt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;vt.multiplyQuaternionsFlat(e,o,e,t,e,n),vt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const au="\\[\\]\\.:\\/",Sg=new RegExp("["+au+"]","g"),cu="[^"+au+"]",Eg="[^"+au.replace("\\.","")+"]",Tg=/((?:WC+[\/:])*)/.source.replace("WC",cu),Ag=/(WCOD+)?/.source.replace("WCOD",Eg),Rg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cu),Cg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cu),Pg=new RegExp("^"+Tg+Ag+Rg+Cg+"$"),Ig=["material","materials","bones","map"];class Lg{constructor(e,t,n){const i=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ht{constructor(e,t,n){this.path=t,this.parsedPath=n||Ht.parseTrackName(t),this.node=Ht.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Ht.Composite(e,t,n):new Ht(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sg,"")}static parseTrackName(e){const t=Pg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Ig.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=Ht.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ht.Composite=Lg;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Dg{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),c={endingStart:or,endingEnd:or};for(let l=0;l!==o;++l){const u=r[l].createInterpolant(null);a[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=mm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case vm:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulateAdditive(a);break;case ql:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(o),l[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===gm;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===Lf){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=ar,i.endingEnd=ar):(e?i.endingStart=this.zeroSlopeAtStart?ar:or:i.endingStart=va,t?i.endingEnd=this.zeroSlopeAtEnd?ar:or:i.endingEnd=va)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}}const kg=new Float32Array(1);class lu extends Ls{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){const d=i[h],f=d.name;let p=u[f];if(p!==void 0)++p.referenceCount,o[h]=p;else{if(p=o[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,f));continue}const v=t&&t._propertyBindings[h].binding.parsedPath;p=new wg(Ht.create(n,f,v),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,f),o[h]=p}a[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;const h=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete h[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new xd(new Float32Array(2),new Float32Array(2),1,kg),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?po.findByName(i,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ql),c!==void 0){const h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const u=new Dg(this,o,t,n);return this._bindAction(u,l),this._addInactiveAction(u,a,r),u}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?po.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function vh(s,e,t,n){const i=Ug(n);switch(t){case Cf:return s*e;case Vl:return s*e/i.components*i.byteLength;case Wl:return s*e/i.components*i.byteLength;case If:return s*e*2/i.components*i.byteLength;case jl:return s*e*2/i.components*i.byteLength;case Pf:return s*e*3/i.components*i.byteLength;case Kn:return s*e*4/i.components*i.byteLength;case Xl:return s*e*4/i.components*i.byteLength;case ca:case la:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ua:case ha:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Qc:case el:return Math.max(s,16)*Math.max(e,8)/4;case Zc:case $c:return Math.max(s,8)*Math.max(e,8)/2;case tl:case nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case al:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ll:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ul:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case hl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case fl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case pl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case ml:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case gl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case vl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case bl:case xl:case _l:return Math.ceil(s/4)*Math.ceil(e/4)*16;case yl:case Ml:return Math.ceil(s/4)*Math.ceil(e/4)*8;case wl:case Sl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ug(s){switch(s){case di:case Ef:return{byteLength:1,components:1};case to:case Tf:case Zi:return{byteLength:2,components:1};case Hl:case Gl:return{byteLength:2,components:4};case Rs:case Bl:case hi:return{byteLength:4,components:1};case Af:case Rf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ng(s){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,h=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,a),h.length===0)s.bufferSubData(l,0,u);else{h.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<h.length;f++){const p=h[d],v=h[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,p=h.length;f<p;f++){const v=h[f];s.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Og=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,zg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Wg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Xg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Jg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,iv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,ov=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,av=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,cv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dv="gl_FragColor = linearToOutputTexel( gl_FragColor );",pv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ev=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Cv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Pv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Iv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Uv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Nv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Fv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,$v=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ib=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ob=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ab=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ub=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,fb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,db=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,xb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_b=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,yb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Mb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Eb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Tb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ab=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ib=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ub=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Nb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Wb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,jb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Zb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$b=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ex=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,tx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ix=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ox=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,ax=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ux=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,hx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,px=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,mx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Et={alphahash_fragment:Fg,alphahash_pars_fragment:Og,alphamap_fragment:zg,alphamap_pars_fragment:Bg,alphatest_fragment:Hg,alphatest_pars_fragment:Gg,aomap_fragment:Vg,aomap_pars_fragment:Wg,batching_pars_vertex:jg,batching_vertex:Xg,begin_vertex:qg,beginnormal_vertex:Kg,bsdfs:Yg,iridescence_fragment:Jg,bumpmap_pars_fragment:Zg,clipping_planes_fragment:Qg,clipping_planes_pars_fragment:$g,clipping_planes_pars_vertex:ev,clipping_planes_vertex:tv,color_fragment:nv,color_pars_fragment:iv,color_pars_vertex:sv,color_vertex:rv,common:ov,cube_uv_reflection_fragment:av,defaultnormal_vertex:cv,displacementmap_pars_vertex:lv,displacementmap_vertex:uv,emissivemap_fragment:hv,emissivemap_pars_fragment:fv,colorspace_fragment:dv,colorspace_pars_fragment:pv,envmap_fragment:mv,envmap_common_pars_fragment:gv,envmap_pars_fragment:vv,envmap_pars_vertex:bv,envmap_physical_pars_fragment:Cv,envmap_vertex:xv,fog_vertex:_v,fog_pars_vertex:yv,fog_fragment:Mv,fog_pars_fragment:wv,gradientmap_pars_fragment:Sv,lightmap_pars_fragment:Ev,lights_lambert_fragment:Tv,lights_lambert_pars_fragment:Av,lights_pars_begin:Rv,lights_toon_fragment:Pv,lights_toon_pars_fragment:Iv,lights_phong_fragment:Lv,lights_phong_pars_fragment:Dv,lights_physical_fragment:kv,lights_physical_pars_fragment:Uv,lights_fragment_begin:Nv,lights_fragment_maps:Fv,lights_fragment_end:Ov,logdepthbuf_fragment:zv,logdepthbuf_pars_fragment:Bv,logdepthbuf_pars_vertex:Hv,logdepthbuf_vertex:Gv,map_fragment:Vv,map_pars_fragment:Wv,map_particle_fragment:jv,map_particle_pars_fragment:Xv,metalnessmap_fragment:qv,metalnessmap_pars_fragment:Kv,morphinstance_vertex:Yv,morphcolor_vertex:Jv,morphnormal_vertex:Zv,morphtarget_pars_vertex:Qv,morphtarget_vertex:$v,normal_fragment_begin:eb,normal_fragment_maps:tb,normal_pars_fragment:nb,normal_pars_vertex:ib,normal_vertex:sb,normalmap_pars_fragment:rb,clearcoat_normal_fragment_begin:ob,clearcoat_normal_fragment_maps:ab,clearcoat_pars_fragment:cb,iridescence_pars_fragment:lb,opaque_fragment:ub,packing:hb,premultiplied_alpha_fragment:fb,project_vertex:db,dithering_fragment:pb,dithering_pars_fragment:mb,roughnessmap_fragment:gb,roughnessmap_pars_fragment:vb,shadowmap_pars_fragment:bb,shadowmap_pars_vertex:xb,shadowmap_vertex:_b,shadowmask_pars_fragment:yb,skinbase_vertex:Mb,skinning_pars_vertex:wb,skinning_vertex:Sb,skinnormal_vertex:Eb,specularmap_fragment:Tb,specularmap_pars_fragment:Ab,tonemapping_fragment:Rb,tonemapping_pars_fragment:Cb,transmission_fragment:Pb,transmission_pars_fragment:Ib,uv_pars_fragment:Lb,uv_pars_vertex:Db,uv_vertex:kb,worldpos_vertex:Ub,background_vert:Nb,background_frag:Fb,backgroundCube_vert:Ob,backgroundCube_frag:zb,cube_vert:Bb,cube_frag:Hb,depth_vert:Gb,depth_frag:Vb,distanceRGBA_vert:Wb,distanceRGBA_frag:jb,equirect_vert:Xb,equirect_frag:qb,linedashed_vert:Kb,linedashed_frag:Yb,meshbasic_vert:Jb,meshbasic_frag:Zb,meshlambert_vert:Qb,meshlambert_frag:$b,meshmatcap_vert:ex,meshmatcap_frag:tx,meshnormal_vert:nx,meshnormal_frag:ix,meshphong_vert:sx,meshphong_frag:rx,meshphysical_vert:ox,meshphysical_frag:ax,meshtoon_vert:cx,meshtoon_frag:lx,points_vert:ux,points_frag:hx,shadow_vert:fx,shadow_frag:dx,sprite_vert:px,sprite_frag:mx},ot={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Mt}},envmap:{envMap:{value:null},envMapRotation:{value:new Mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Mt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0},uvTransform:{value:new Mt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Mt},alphaMap:{value:null},alphaMapTransform:{value:new Mt},alphaTest:{value:0}}},wi={basic:{uniforms:Nn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Nn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new it(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Nn([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Nn([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Nn([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new it(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Nn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Nn([ot.points,ot.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Nn([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Nn([ot.common,ot.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Nn([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Nn([ot.sprite,ot.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new Mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Mt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:Nn([ot.common,ot.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:Nn([ot.lights,ot.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};wi.physical={uniforms:Nn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Mt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Mt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Mt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Mt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Mt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Mt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};const $o={r:0,b:0,g:0},vs=new Ri,gx=new mt;function vx(s,e,t,n,i,r,o){const a=new it(0);let c=r===!0?0:1,l,u,h=null,d=0,f=null;function p(x){let b=x.isScene===!0?x.background:null;return b&&b.isTexture&&(b=(x.backgroundBlurriness>0?t:e).get(b)),b}function v(x){let b=!1;const S=p(x);S===null?m(a,c):S&&S.isColor&&(m(S,1),b=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,b){const S=p(b);S&&(S.isCubeTexture||S.mapping===wa)?(u===void 0&&(u=new ht(new Ci(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:xr(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),vs.copy(b.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(gx.makeRotationFromEuler(vs)),u.material.toneMapped=kt.getTransfer(S.colorSpace)!==qt,(h!==S||d!==S.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=S,d=S.version,f=s.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ht(new ni(2,2),new Yn({name:"BackgroundMaterial",uniforms:xr(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=kt.getTransfer(S.colorSpace)!==qt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||d!==S.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=S,d=S.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,b){x.getRGB($o,Gf(s)),n.buffers.color.setClear($o.r,$o.g,$o.b,b,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),c=b,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:v,addToRenderList:g,dispose:_}}function bx(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(y,P,k,O,j){let F=!1;const z=h(O,k,P);r!==z&&(r=z,l(r.object)),F=f(y,O,k,j),F&&p(y,O,k,j),j!==null&&e.update(j,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,b(y,P,k,O),j!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function h(y,P,k){const O=k.wireframe===!0;let j=n[y.id];j===void 0&&(j={},n[y.id]=j);let F=j[P.id];F===void 0&&(F={},j[P.id]=F);let z=F[O];return z===void 0&&(z=d(c()),F[O]=z),z}function d(y){const P=[],k=[],O=[];for(let j=0;j<t;j++)P[j]=0,k[j]=0,O[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:O,object:y,attributes:{},index:null}}function f(y,P,k,O){const j=r.attributes,F=P.attributes;let z=0;const se=k.getAttributes();for(const H in se)if(se[H].location>=0){const q=j[H];let ie=F[H];if(ie===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ie=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ie=y.instanceColor)),q===void 0||q.attribute!==ie||ie&&q.data!==ie.data)return!0;z++}return r.attributesNum!==z||r.index!==O}function p(y,P,k,O){const j={},F=P.attributes;let z=0;const se=k.getAttributes();for(const H in se)if(se[H].location>=0){let q=F[H];q===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(q=y.instanceColor));const ie={};ie.attribute=q,q&&q.data&&(ie.data=q.data),j[H]=ie,z++}r.attributes=j,r.attributesNum=z,r.index=O}function v(){const y=r.newAttributes;for(let P=0,k=y.length;P<k;P++)y[P]=0}function g(y){m(y,0)}function m(y,P){const k=r.newAttributes,O=r.enabledAttributes,j=r.attributeDivisors;k[y]=1,O[y]===0&&(s.enableVertexAttribArray(y),O[y]=1),j[y]!==P&&(s.vertexAttribDivisor(y,P),j[y]=P)}function _(){const y=r.newAttributes,P=r.enabledAttributes;for(let k=0,O=P.length;k<O;k++)P[k]!==y[k]&&(s.disableVertexAttribArray(k),P[k]=0)}function x(y,P,k,O,j,F,z){z===!0?s.vertexAttribIPointer(y,P,k,j,F):s.vertexAttribPointer(y,P,k,O,j,F)}function b(y,P,k,O){v();const j=O.attributes,F=k.getAttributes(),z=P.defaultAttributeValues;for(const se in F){const H=F[se];if(H.location>=0){let Q=j[se];if(Q===void 0&&(se==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),se==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){const q=Q.normalized,ie=Q.itemSize,Ee=e.get(Q);if(Ee===void 0)continue;const J=Ee.buffer,he=Ee.type,ve=Ee.bytesPerElement,ne=he===s.INT||he===s.UNSIGNED_INT||Q.gpuType===Bl;if(Q.isInterleavedBufferAttribute){const ee=Q.data,ze=ee.stride,Ke=Q.offset;if(ee.isInstancedInterleavedBuffer){for(let Ye=0;Ye<H.locationSize;Ye++)m(H.location+Ye,ee.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Ye=0;Ye<H.locationSize;Ye++)g(H.location+Ye);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Ye=0;Ye<H.locationSize;Ye++)x(H.location+Ye,ie/H.locationSize,he,q,ze*ve,(Ke+ie/H.locationSize*Ye)*ve,ne)}else{if(Q.isInstancedBufferAttribute){for(let ee=0;ee<H.locationSize;ee++)m(H.location+ee,Q.meshPerAttribute);y.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ee=0;ee<H.locationSize;ee++)g(H.location+ee);s.bindBuffer(s.ARRAY_BUFFER,J);for(let ee=0;ee<H.locationSize;ee++)x(H.location+ee,ie/H.locationSize,he,q,ie*ve,ie/H.locationSize*ee*ve,ne)}}else if(z!==void 0){const q=z[se];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(H.location,q);break;case 3:s.vertexAttrib3fv(H.location,q);break;case 4:s.vertexAttrib4fv(H.location,q);break;default:s.vertexAttrib1fv(H.location,q)}}}}_()}function S(){I();for(const y in n){const P=n[y];for(const k in P){const O=P[k];for(const j in O)u(O[j].object),delete O[j];delete P[k]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const k in P){const O=P[k];for(const j in O)u(O[j].object),delete O[j];delete P[k]}delete n[y.id]}function A(y){for(const P in n){const k=n[P];if(k[y.id]===void 0)continue;const O=k[y.id];for(const j in O)u(O[j].object),delete O[j];delete k[y.id]}}function I(){M(),o=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function xx(s,e,t){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let p=0;p<h;p++)f+=u[p];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],u[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let p=0;for(let v=0;v<h;v++)p+=u[v]*d[v];t.update(p,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _x(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==Kn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===Zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==di&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==hi&&!I)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:S,maxSamples:E}}function yx(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Ms,a=new Mt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const p=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=s.get(h);if(!i||p===null||p.length===0||r&&!g)r?u(null):l();else{const _=r?0:n,x=_*4;let b=m.clippingState||null;c.value=b,b=u(p,d,x,f);for(let S=0;S!==x;++S)b[S]=t[S];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,p!==!0||g===null){const m=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let x=0,b=f;x!==v;++x,b+=4)o.copy(h[x]).applyMatrix4(_,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Mx(s){let e=new WeakMap;function t(o,a){return a===Yc?o.mapping=gr:a===Jc&&(o.mapping=vr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Yc||a===Jc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Xf(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const cr=4,bh=[.125,.215,.35,.446,.526,.582],Es=20,vc=new Pa,xh=new it;let bc=null,xc=0,_c=0,yc=!1;const ws=(1+Math.sqrt(5))/2,er=1/ws,_h=[new L(-ws,er,0),new L(ws,er,0),new L(-er,0,ws),new L(er,0,ws),new L(0,ws,-er),new L(0,ws,er),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],wx=new L;class Pl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=wx}=r;bc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(bc,xc,_c),this._renderer.xr.enabled=yc,e.scissorTest=!1,ea(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gr||e.mapping===vr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bc=this._renderer.getRenderTarget(),xc=this._renderer.getActiveCubeFace(),_c=this._renderer.getActiveMipmapLevel(),yc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Zi,format:Kn,colorSpace:kn,depthBuffer:!1},i=yh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sx(r)),this._blurMaterial=Ex(r,e,t)}return i}_compileMaterial(e){const t=new ht(this._lodPlanes[0],e);this._renderer.compile(t,vc)}_sceneToCubeUV(e,t,n,i,r){const c=new Rn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(xh),h.toneMapping=Ki,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));const v=new Dn({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),g=new ht(new Ci,v);let m=!1;const _=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,m=!0):(v.color.copy(xh),m=!0);for(let x=0;x<6;x++){const b=x%3;b===0?(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[x],r.y,r.z)):b===1?(c.up.set(0,0,l[x]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[x],r.z)):(c.up.set(0,l[x],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[x]));const S=this._cubeSize;ea(i,b*S,x>2?S:0,S,S),h.setRenderTarget(i),m&&h.render(g,c),h.render(e,c)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=_}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===gr||e.mapping===vr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mh());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;ea(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,vc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_h[(i-r-1)%_h.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ht(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Es-1),v=r/p,g=isFinite(r)?1+Math.floor(u*v):Es;g>Es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Es}`);const m=[];let _=0;for(let A=0;A<Es;++A){const I=A/v,M=Math.exp(-I*I/2);m.push(M),A===0?_+=M:A<g&&(_+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/_;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=p,d.mipInt.value=x-n;const b=this._sizeLods[i],S=3*b*(i>x-cr?i-x+cr:0),E=4*(this._cubeSize-b);ea(t,S,E,3*b,2*b),c.setRenderTarget(t),c.render(h,vc)}}function Sx(s){const e=[],t=[],n=[];let i=s;const r=s-cr+1+bh.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-cr?c=bh[o-s+cr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,p=6,v=3,g=2,m=1,_=new Float32Array(v*p*f),x=new Float32Array(g*p*f),b=new Float32Array(m*p*f);for(let E=0;E<f;E++){const A=E%3*2/3-1,I=E>2?0:-1,M=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];_.set(M,v*p*E),x.set(d,g*p*E);const y=[E,E,E,E,E,E];b.set(y,m*p*E)}const S=new Yt;S.setAttribute("position",new sn(_,v)),S.setAttribute("uv",new sn(x,g)),S.setAttribute("faceIndex",new sn(b,m)),e.push(S),i>cr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function yh(s,e,t){const n=new pi(s,e,t);return n.texture.mapping=wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ea(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Ex(s,e,t){const n=new Float32Array(Es),i=new L(0,1,0);return new Yn({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Mh(){return new Yn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function wh(){return new Yn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function uu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Tx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Yc||c===Jc,u=c===gr||c===vr;if(l||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Pl(s)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new Pl(s)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ax(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&co("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Rx(s,e,t,n){const i={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(h){const d=h.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(h){const d=[],f=h.index,p=h.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let x=0,b=_.length;x<b;x+=3){const S=_[x+0],E=_[x+1],A=_[x+2];d.push(S,E,E,A,A,S)}}else if(p!==void 0){const _=p.array;v=p.version;for(let x=0,b=_.length/3-1;x<b;x+=3){const S=x+0,E=x+1,A=x+2;d.push(S,E,E,A,A,S)}}else return;const g=new(Nf(d)?Hf:Jl)(d,1);g.version=v;const m=r.get(h);m&&e.remove(m),r.set(h,g)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Cx(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,d*o,p),t.update(f,n,p))}function u(d,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];t.update(g,n,1)}function h(d,f,p,v){if(p===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],v[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_]*v[_];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Px(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Ix(s,e,t){const n=new WeakMap,i=new _t;function r(o,a,c){const l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),p===!0&&(x=2),v===!0&&(x=3);let b=a.attributes.position.count*x,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const E=new Float32Array(b*S*4*h),A=new Ff(E,b,S,h);A.type=hi,A.needsUpdate=!0;const I=x*4;for(let y=0;y<h;y++){const P=g[y],k=m[y],O=_[y],j=b*S*4*y;for(let F=0;F<P.count;F++){const z=F*I;f===!0&&(i.fromBufferAttribute(P,F),E[j+z+0]=i.x,E[j+z+1]=i.y,E[j+z+2]=i.z,E[j+z+3]=0),p===!0&&(i.fromBufferAttribute(k,F),E[j+z+4]=i.x,E[j+z+5]=i.y,E[j+z+6]=i.z,E[j+z+7]=0),v===!0&&(i.fromBufferAttribute(O,F),E[j+z+8]=i.x,E[j+z+9]=i.y,E[j+z+10]=i.z,E[j+z+11]=O.itemSize===4?i.w:1)}}d={count:h,texture:A,size:new Je(b,S)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Lx(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=e.get(c,u);if(i.get(h)!==l&&(e.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return h}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Ed=new un,Sh=new Aa(1,1),Td=new Ff,Ad=new Of,Rd=new jf,Eh=[],Th=[],Ah=new Float32Array(16),Rh=new Float32Array(9),Ch=new Float32Array(4);function Tr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Eh[i];if(r===void 0&&(r=new Float32Array(i),Eh[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function gn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function vn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ia(s,e){let t=Th[e];t===void 0&&(t=new Int32Array(e),Th[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Dx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function kx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2fv(this.addr,e),vn(t,e)}}function Ux(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;s.uniform3fv(this.addr,e),vn(t,e)}}function Nx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4fv(this.addr,e),vn(t,e)}}function Fx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Ch.set(n),s.uniformMatrix2fv(this.addr,!1,Ch),vn(t,n)}}function Ox(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Rh.set(n),s.uniformMatrix3fv(this.addr,!1,Rh),vn(t,n)}}function zx(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(gn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),vn(t,e)}else{if(gn(t,n))return;Ah.set(n),s.uniformMatrix4fv(this.addr,!1,Ah),vn(t,n)}}function Bx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Hx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2iv(this.addr,e),vn(t,e)}}function Gx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;s.uniform3iv(this.addr,e),vn(t,e)}}function Vx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4iv(this.addr,e),vn(t,e)}}function Wx(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function jx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2uiv(this.addr,e),vn(t,e)}}function Xx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;s.uniform3uiv(this.addr,e),vn(t,e)}}function qx(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4uiv(this.addr,e),vn(t,e)}}function Kx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Sh.compareFunction=Uf,r=Sh):r=Ed,t.setTexture2D(e||r,i)}function Yx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Ad,i)}function Jx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Rd,i)}function Zx(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Td,i)}function Qx(s){switch(s){case 5126:return Dx;case 35664:return kx;case 35665:return Ux;case 35666:return Nx;case 35674:return Fx;case 35675:return Ox;case 35676:return zx;case 5124:case 35670:return Bx;case 35667:case 35671:return Hx;case 35668:case 35672:return Gx;case 35669:case 35673:return Vx;case 5125:return Wx;case 36294:return jx;case 36295:return Xx;case 36296:return qx;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Zx}}function $x(s,e){s.uniform1fv(this.addr,e)}function e_(s,e){const t=Tr(e,this.size,2);s.uniform2fv(this.addr,t)}function t_(s,e){const t=Tr(e,this.size,3);s.uniform3fv(this.addr,t)}function n_(s,e){const t=Tr(e,this.size,4);s.uniform4fv(this.addr,t)}function i_(s,e){const t=Tr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function s_(s,e){const t=Tr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function r_(s,e){const t=Tr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function o_(s,e){s.uniform1iv(this.addr,e)}function a_(s,e){s.uniform2iv(this.addr,e)}function c_(s,e){s.uniform3iv(this.addr,e)}function l_(s,e){s.uniform4iv(this.addr,e)}function u_(s,e){s.uniform1uiv(this.addr,e)}function h_(s,e){s.uniform2uiv(this.addr,e)}function f_(s,e){s.uniform3uiv(this.addr,e)}function d_(s,e){s.uniform4uiv(this.addr,e)}function p_(s,e,t){const n=this.cache,i=e.length,r=Ia(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Ed,r[o])}function m_(s,e,t){const n=this.cache,i=e.length,r=Ia(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Ad,r[o])}function g_(s,e,t){const n=this.cache,i=e.length,r=Ia(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Rd,r[o])}function v_(s,e,t){const n=this.cache,i=e.length,r=Ia(t,i);gn(n,r)||(s.uniform1iv(this.addr,r),vn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Td,r[o])}function b_(s){switch(s){case 5126:return $x;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return c_;case 35669:case 35673:return l_;case 5125:return u_;case 36294:return h_;case 36295:return f_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return v_}}class x_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qx(t.type)}}class __{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b_(t.type)}}class y_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Mc=/(\w+)(\])?(\[|\.)?/g;function Ph(s,e){s.seq.push(e),s.map[e.id]=e}function M_(s,e,t){const n=s.name,i=n.length;for(Mc.lastIndex=0;;){const r=Mc.exec(n),o=Mc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Ph(t,l===void 0?new x_(a,s,e):new __(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new y_(a),Ph(t,h)),t=h}}}class fa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);M_(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Ih(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const w_=37297;let S_=0;function E_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Lh=new Mt;function T_(s){kt._getMatrix(Lh,kt.workingColorSpace,s);const e=`mat3( ${Lh.elements.map(t=>t.toFixed(4))} )`;switch(kt.getTransfer(s)){case ba:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Dh(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+E_(s.getShaderSource(e),a)}else return r}function A_(s,e){const t=T_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function R_(s,e){let t;switch(e){case am:t="Linear";break;case cm:t="Reinhard";break;case lm:t="Cineon";break;case um:t="ACESFilmic";break;case fm:t="AgX";break;case dm:t="Neutral";break;case hm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ta=new L;function C_(){kt.getLuminanceCoefficients(ta);const s=ta.x.toFixed(4),e=ta.y.toFixed(4),t=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function I_(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function L_(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function qr(s){return s!==""}function kh(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Uh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const D_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(s){return s.replace(D_,U_)}const k_=new Map;function U_(s,e){let t=Et[e];if(t===void 0){const n=k_.get(e);if(n!==void 0)t=Et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Il(t)}const N_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nh(s){return s.replace(N_,F_)}function F_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Fh(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function O_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===yf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Bp?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Vi&&(e="SHADOWMAP_TYPE_VSM"),e}function z_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case gr:case vr:e="ENVMAP_TYPE_CUBE";break;case wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case vr:e="ENVMAP_MODE_REFRACTION";break}return e}function H_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Mf:e="ENVMAP_BLENDING_MULTIPLY";break;case rm:e="ENVMAP_BLENDING_MIX";break;case om:e="ENVMAP_BLENDING_ADD";break}return e}function G_(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function V_(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=O_(t),l=z_(t),u=B_(t),h=H_(t),d=G_(t),f=P_(t),p=I_(r),v=i.createProgram();let g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(qr).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(qr).join(`
`),m.length>0&&(m+=`
`)):(g=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),m=[Fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ki?"#define TONE_MAPPING":"",t.toneMapping!==Ki?Et.tonemapping_pars_fragment:"",t.toneMapping!==Ki?R_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,A_("linearToOutputTexel",t.outputColorSpace),C_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qr).join(`
`)),o=Il(o),o=kh(o,t),o=Uh(o,t),a=Il(a),a=kh(a,t),a=Uh(a,t),o=Nh(o),a=Nh(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Tu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Tu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=_+g+o,b=_+m+a,S=Ih(i,i.VERTEX_SHADER,x),E=Ih(i,i.FRAGMENT_SHADER,b);i.attachShader(v,S),i.attachShader(v,E),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(P){if(s.debug.checkShaderErrors){const k=i.getProgramInfoLog(v)||"",O=i.getShaderInfoLog(S)||"",j=i.getShaderInfoLog(E)||"",F=k.trim(),z=O.trim(),se=j.trim();let H=!0,Q=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,S,E);else{const q=Dh(i,S,"vertex"),ie=Dh(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+q+`
`+ie)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(z===""||se==="")&&(Q=!1);Q&&(P.diagnostics={runnable:H,programLog:F,vertexShader:{log:z,prefix:g},fragmentShader:{log:se,prefix:m}})}i.deleteShader(S),i.deleteShader(E),I=new fa(i,v),M=L_(i,v)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(v,w_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=S_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=E,this}let W_=0;class j_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new X_(e),t.set(e,n)),n}}class X_{constructor(e){this.id=W_++,this.code=e,this.usedTimes=0}}function q_(s,e,t,n,i,r,o){const a=new zf,c=new j_,l=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,y,P,k,O){const j=k.fog,F=O.geometry,z=M.isMeshStandardMaterial?k.environment:null,se=(M.isMeshStandardMaterial?t:e).get(M.envMap||z),H=se&&se.mapping===wa?se.image.height:null,Q=p[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ie=q!==void 0?q.length:0;let Ee=0;F.morphAttributes.position!==void 0&&(Ee=1),F.morphAttributes.normal!==void 0&&(Ee=2),F.morphAttributes.color!==void 0&&(Ee=3);let J,he,ve,ne;if(Q){const ut=wi[Q];J=ut.vertexShader,he=ut.fragmentShader}else J=M.vertexShader,he=M.fragmentShader,c.update(M),ve=c.getVertexShaderID(M),ne=c.getFragmentShaderID(M);const ee=s.getRenderTarget(),ze=s.state.buffers.depth.getReversed(),Ke=O.isInstancedMesh===!0,Ye=O.isBatchedMesh===!0,Be=!!M.map,Te=!!M.matcap,D=!!se,we=!!M.aoMap,Ce=!!M.lightMap,Se=!!M.bumpMap,be=!!M.normalMap,Ne=!!M.displacementMap,Xe=!!M.emissiveMap,ce=!!M.metalnessMap,Le=!!M.roughnessMap,Oe=M.anisotropy>0,C=M.clearcoat>0,w=M.dispersion>0,Y=M.iridescence>0,oe=M.sheen>0,_e=M.transmission>0,ae=Oe&&!!M.anisotropyMap,We=C&&!!M.clearcoatMap,Ve=C&&!!M.clearcoatNormalMap,me=C&&!!M.clearcoatRoughnessMap,Ue=Y&&!!M.iridescenceMap,ge=Y&&!!M.iridescenceThicknessMap,Me=oe&&!!M.sheenColorMap,qe=oe&&!!M.sheenRoughnessMap,De=!!M.specularMap,le=!!M.specularColorMap,W=!!M.specularIntensityMap,U=_e&&!!M.transmissionMap,Z=_e&&!!M.thicknessMap,ue=!!M.gradientMap,Pe=!!M.alphaMap,xe=M.alphaTest>0,fe=!!M.alphaHash,He=!!M.extensions;let nt=Ki;M.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(nt=s.toneMapping);const lt={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:J,fragmentShader:he,defines:M.defines,customVertexShaderID:ve,customFragmentShaderID:ne,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ye,batchingColor:Ye&&O._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&O.instanceColor!==null,instancingMorph:Ke&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?s.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:kn,alphaToCoverage:!!M.alphaToCoverage,map:Be,matcap:Te,envMap:D,envMapMode:D&&se.mapping,envMapCubeUVHeight:H,aoMap:we,lightMap:Ce,bumpMap:Se,normalMap:be,displacementMap:d&&Ne,emissiveMap:Xe,normalMapObjectSpace:be&&M.normalMapType===ym,normalMapTangentSpace:be&&M.normalMapType===kf,metalnessMap:ce,roughnessMap:Le,anisotropy:Oe,anisotropyMap:ae,clearcoat:C,clearcoatMap:We,clearcoatNormalMap:Ve,clearcoatRoughnessMap:me,dispersion:w,iridescence:Y,iridescenceMap:Ue,iridescenceThicknessMap:ge,sheen:oe,sheenColorMap:Me,sheenRoughnessMap:qe,specularMap:De,specularColorMap:le,specularIntensityMap:W,transmission:_e,transmissionMap:U,thicknessMap:Z,gradientMap:ue,opaque:M.transparent===!1&&M.blending===ur&&M.alphaToCoverage===!1,alphaMap:Pe,alphaTest:xe,alphaHash:fe,combine:M.combine,mapUv:Be&&v(M.map.channel),aoMapUv:we&&v(M.aoMap.channel),lightMapUv:Ce&&v(M.lightMap.channel),bumpMapUv:Se&&v(M.bumpMap.channel),normalMapUv:be&&v(M.normalMap.channel),displacementMapUv:Ne&&v(M.displacementMap.channel),emissiveMapUv:Xe&&v(M.emissiveMap.channel),metalnessMapUv:ce&&v(M.metalnessMap.channel),roughnessMapUv:Le&&v(M.roughnessMap.channel),anisotropyMapUv:ae&&v(M.anisotropyMap.channel),clearcoatMapUv:We&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:Ve&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:qe&&v(M.sheenRoughnessMap.channel),specularMapUv:De&&v(M.specularMap.channel),specularColorMapUv:le&&v(M.specularColorMap.channel),specularIntensityMapUv:W&&v(M.specularIntensityMap.channel),transmissionMapUv:U&&v(M.transmissionMap.channel),thicknessMapUv:Z&&v(M.thicknessMap.channel),alphaMapUv:Pe&&v(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(be||Oe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(Be||Pe),fog:!!j,useFog:M.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ze,skinning:O.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Ee,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:nt,decodeVideoTexture:Be&&M.map.isVideoTexture===!0&&kt.getTransfer(M.map.colorSpace)===qt,decodeVideoTextureEmissive:Xe&&M.emissiveMap.isVideoTexture===!0&&kt.getTransfer(M.emissiveMap.colorSpace)===qt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Fn,flipSided:M.side===On,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:He&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&M.extensions.multiDraw===!0||Ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function m(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)y.push(P),y.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(_(y,M),x(y,M),y.push(s.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function _(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function x(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function b(M){const y=p[M.type];let P;if(y){const k=wi[y];P=h0.clone(k.uniforms)}else P=M.uniforms;return P}function S(M,y){let P;for(let k=0,O=u.length;k<O;k++){const j=u[k];if(j.cacheKey===y){P=j,++P.usedTimes;break}}return P===void 0&&(P=new V_(s,y,M,r),u.push(P)),P}function E(M){if(--M.usedTimes===0){const y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function A(M){c.remove(M)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:S,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:I}}function K_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function Y_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Oh(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function zh(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,p,v,g){let m=s[e];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:p,renderOrder:h.renderOrder,z:v,group:g},s[e]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=h.renderOrder,m.z=v,m.group=g),e++,m}function a(h,d,f,p,v,g){const m=o(h,d,f,p,v,g);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function c(h,d,f,p,v,g){const m=o(h,d,f,p,v,g);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function l(h,d){t.length>1&&t.sort(h||Y_),n.length>1&&n.sort(d||Oh),i.length>1&&i.sort(d||Oh)}function u(){for(let h=e,d=s.length;h<d;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:u,sort:l}}function J_(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new zh,s.set(n,[o])):i>=r.length?(o=new zh,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Z_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new it};break;case"SpotLight":t={position:new L,direction:new L,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function Q_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let $_=0;function ey(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function ty(s){const e=new Z_,t=Q_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,r=new mt,o=new mt;function a(l){let u=0,h=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,_=0,x=0,b=0,S=0,E=0,A=0;l.sort(ey);for(let M=0,y=l.length;M<y;M++){const P=l[M],k=P.color,O=P.intensity,j=P.distance,F=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=k.r*O,h+=k.g*O,d+=k.b*O;else if(P.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(P.sh.coefficients[z],O);A++}else if(P.isDirectionalLight){const z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const se=P.shadow,H=t.get(P);H.shadowIntensity=se.intensity,H.shadowBias=se.bias,H.shadowNormalBias=se.normalBias,H.shadowRadius=se.radius,H.shadowMapSize=se.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=P.shadow.matrix,_++}n.directional[f]=z,f++}else if(P.isSpotLight){const z=e.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(k).multiplyScalar(O),z.distance=j,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[v]=z;const se=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,se.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[v]=se.matrix,P.castShadow){const H=t.get(P);H.shadowIntensity=se.intensity,H.shadowBias=se.bias,H.shadowNormalBias=se.normalBias,H.shadowRadius=se.radius,H.shadowMapSize=se.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=F,b++}v++}else if(P.isRectAreaLight){const z=e.get(P);z.color.copy(k).multiplyScalar(O),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[g]=z,g++}else if(P.isPointLight){const z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){const se=P.shadow,H=t.get(P);H.shadowIntensity=se.intensity,H.shadowBias=se.bias,H.shadowNormalBias=se.normalBias,H.shadowRadius=se.radius,H.shadowMapSize=se.mapSize,H.shadowCameraNear=se.camera.near,H.shadowCameraFar=se.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=P.shadow.matrix,x++}n.point[p]=z,p++}else if(P.isHemisphereLight){const z=e.get(P);z.skyColor.copy(P.color).multiplyScalar(O),z.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[m]=z,m++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==p||I.spotLength!==v||I.rectAreaLength!==g||I.hemiLength!==m||I.numDirectionalShadows!==_||I.numPointShadows!==x||I.numSpotShadows!==b||I.numSpotMaps!==S||I.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=b+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,I.directionalLength=f,I.pointLength=p,I.spotLength=v,I.rectAreaLength=g,I.hemiLength=m,I.numDirectionalShadows=_,I.numPointShadows=x,I.numSpotShadows=b,I.numSpotMaps=S,I.numLightProbes=A,n.version=$_++)}function c(l,u){let h=0,d=0,f=0,p=0,v=0;const g=u.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){const x=l[m];if(x.isDirectionalLight){const b=n.directional[h];b.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),h++}else if(x.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const b=n.rectArea[p];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),p++}else if(x.isPointLight){const b=n.point[d];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function Bh(s){const e=new ty(s),t=[],n=[];function i(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ny(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Bh(s),e.set(i,[a])):r>=o.length?(a=new Bh(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ry(s,e,t){let n=new eu;const i=new Je,r=new Je,o=new _t,a=new ig({depthPacking:_m}),c=new sg,l={},u=t.maxTextureSize,h={[Ji]:On,[On]:Ji,[Fn]:Fn},d=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:iy,fragmentShader:sy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new Yt;p.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ht(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yf;let m=this.type;this.render=function(E,A,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const M=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),k=s.state;k.setBlending(ls),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const O=m!==Vi&&this.type===Vi,j=m===Vi&&this.type!==Vi;for(let F=0,z=E.length;F<z;F++){const se=E[F],H=se.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const Q=H.getFrameExtents();if(i.multiply(Q),r.copy(H.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Q.x),i.x=r.x*Q.x,H.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Q.y),i.y=r.y*Q.y,H.mapSize.y=r.y)),H.map===null||O===!0||j===!0){const ie=this.type!==Vi?{minFilter:Sn,magFilter:Sn}:{};H.map!==null&&H.map.dispose(),H.map=new pi(i.x,i.y,ie),H.map.texture.name=se.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const q=H.getViewportCount();for(let ie=0;ie<q;ie++){const Ee=H.getViewport(ie);o.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),k.viewport(o),H.updateMatrices(se,ie),n=H.getFrustum(),b(A,I,H.camera,se,this.type)}H.isPointLightShadow!==!0&&this.type===Vi&&_(H,I),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(M,y,P)};function _(E,A){const I=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new pi(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,I,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,I,f,v,null)}function x(E,A,I,M){let y=null;const P=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)y=P;else if(y=I.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const k=y.uuid,O=A.uuid;let j=l[k];j===void 0&&(j={},l[k]=j);let F=j[O];F===void 0&&(F=y.clone(),j[O]=F,A.addEventListener("dispose",S)),y=F}if(y.visible=A.visible,y.wireframe=A.wireframe,M===Vi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const k=s.properties.get(y);k.light=I}return y}function b(E,A,I,M,y){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Vi)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);const O=e.update(E),j=E.material;if(Array.isArray(j)){const F=O.groups;for(let z=0,se=F.length;z<se;z++){const H=F[z],Q=j[H.materialIndex];if(Q&&Q.visible){const q=x(E,Q,M,y);E.onBeforeShadow(s,E,A,I,O,q,H),s.renderBufferDirect(I,null,O,q,E,H),E.onAfterShadow(s,E,A,I,O,q,H)}}}else if(j.visible){const F=x(E,j,M,y);E.onBeforeShadow(s,E,A,I,O,F,null),s.renderBufferDirect(I,null,O,F,E,null),E.onAfterShadow(s,E,A,I,O,F,null)}}const k=E.children;for(let O=0,j=k.length;O<j;O++)b(k[O],A,I,M,y)}function S(E){E.target.removeEventListener("dispose",S);for(const I in l){const M=l[I],y=E.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const oy={[Gc]:Vc,[Wc]:qc,[jc]:Kc,[mr]:Xc,[Vc]:Gc,[qc]:Wc,[Kc]:jc,[Xc]:mr};function ay(s,e){function t(){let U=!1;const Z=new _t;let ue=null;const Pe=new _t(0,0,0,0);return{setMask:function(xe){ue!==xe&&!U&&(s.colorMask(xe,xe,xe,xe),ue=xe)},setLocked:function(xe){U=xe},setClear:function(xe,fe,He,nt,lt){lt===!0&&(xe*=nt,fe*=nt,He*=nt),Z.set(xe,fe,He,nt),Pe.equals(Z)===!1&&(s.clearColor(xe,fe,He,nt),Pe.copy(Z))},reset:function(){U=!1,ue=null,Pe.set(-1,0,0,0)}}}function n(){let U=!1,Z=!1,ue=null,Pe=null,xe=null;return{setReversed:function(fe){if(Z!==fe){const He=e.get("EXT_clip_control");fe?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),Z=fe;const nt=xe;xe=null,this.setClear(nt)}},getReversed:function(){return Z},setTest:function(fe){fe?ee(s.DEPTH_TEST):ze(s.DEPTH_TEST)},setMask:function(fe){ue!==fe&&!U&&(s.depthMask(fe),ue=fe)},setFunc:function(fe){if(Z&&(fe=oy[fe]),Pe!==fe){switch(fe){case Gc:s.depthFunc(s.NEVER);break;case Vc:s.depthFunc(s.ALWAYS);break;case Wc:s.depthFunc(s.LESS);break;case mr:s.depthFunc(s.LEQUAL);break;case jc:s.depthFunc(s.EQUAL);break;case Xc:s.depthFunc(s.GEQUAL);break;case qc:s.depthFunc(s.GREATER);break;case Kc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Pe=fe}},setLocked:function(fe){U=fe},setClear:function(fe){xe!==fe&&(Z&&(fe=1-fe),s.clearDepth(fe),xe=fe)},reset:function(){U=!1,ue=null,Pe=null,xe=null,Z=!1}}}function i(){let U=!1,Z=null,ue=null,Pe=null,xe=null,fe=null,He=null,nt=null,lt=null;return{setTest:function(ut){U||(ut?ee(s.STENCIL_TEST):ze(s.STENCIL_TEST))},setMask:function(ut){Z!==ut&&!U&&(s.stencilMask(ut),Z=ut)},setFunc:function(ut,wt,Lt){(ue!==ut||Pe!==wt||xe!==Lt)&&(s.stencilFunc(ut,wt,Lt),ue=ut,Pe=wt,xe=Lt)},setOp:function(ut,wt,Lt){(fe!==ut||He!==wt||nt!==Lt)&&(s.stencilOp(ut,wt,Lt),fe=ut,He=wt,nt=Lt)},setLocked:function(ut){U=ut},setClear:function(ut){lt!==ut&&(s.clearStencil(ut),lt=ut)},reset:function(){U=!1,Z=null,ue=null,Pe=null,xe=null,fe=null,He=null,nt=null,lt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,_=null,x=null,b=null,S=null,E=null,A=new it(0,0,0),I=0,M=!1,y=null,P=null,k=null,O=null,j=null;const F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,se=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=se>=1):H.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=se>=2);let Q=null,q={};const ie=s.getParameter(s.SCISSOR_BOX),Ee=s.getParameter(s.VIEWPORT),J=new _t().fromArray(ie),he=new _t().fromArray(Ee);function ve(U,Z,ue,Pe){const xe=new Uint8Array(4),fe=s.createTexture();s.bindTexture(U,fe),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let He=0;He<ue;He++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,Pe,0,s.RGBA,s.UNSIGNED_BYTE,xe):s.texImage2D(Z+He,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xe);return fe}const ne={};ne[s.TEXTURE_2D]=ve(s.TEXTURE_2D,s.TEXTURE_2D,1),ne[s.TEXTURE_CUBE_MAP]=ve(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[s.TEXTURE_2D_ARRAY]=ve(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ne[s.TEXTURE_3D]=ve(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(s.DEPTH_TEST),o.setFunc(mr),Se(!1),be(yu),ee(s.CULL_FACE),we(ls);function ee(U){u[U]!==!0&&(s.enable(U),u[U]=!0)}function ze(U){u[U]!==!1&&(s.disable(U),u[U]=!1)}function Ke(U,Z){return h[U]!==Z?(s.bindFramebuffer(U,Z),h[U]=Z,U===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=Z),U===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=Z),!0):!1}function Ye(U,Z){let ue=f,Pe=!1;if(U){ue=d.get(Z),ue===void 0&&(ue=[],d.set(Z,ue));const xe=U.textures;if(ue.length!==xe.length||ue[0]!==s.COLOR_ATTACHMENT0){for(let fe=0,He=xe.length;fe<He;fe++)ue[fe]=s.COLOR_ATTACHMENT0+fe;ue.length=xe.length,Pe=!0}}else ue[0]!==s.BACK&&(ue[0]=s.BACK,Pe=!0);Pe&&s.drawBuffers(ue)}function Be(U){return p!==U?(s.useProgram(U),p=U,!0):!1}const Te={[Ss]:s.FUNC_ADD,[Gp]:s.FUNC_SUBTRACT,[Vp]:s.FUNC_REVERSE_SUBTRACT};Te[Wp]=s.MIN,Te[jp]=s.MAX;const D={[Xp]:s.ZERO,[qp]:s.ONE,[Kp]:s.SRC_COLOR,[Bc]:s.SRC_ALPHA,[em]:s.SRC_ALPHA_SATURATE,[Qp]:s.DST_COLOR,[Jp]:s.DST_ALPHA,[Yp]:s.ONE_MINUS_SRC_COLOR,[Hc]:s.ONE_MINUS_SRC_ALPHA,[$p]:s.ONE_MINUS_DST_COLOR,[Zp]:s.ONE_MINUS_DST_ALPHA,[tm]:s.CONSTANT_COLOR,[nm]:s.ONE_MINUS_CONSTANT_COLOR,[im]:s.CONSTANT_ALPHA,[sm]:s.ONE_MINUS_CONSTANT_ALPHA};function we(U,Z,ue,Pe,xe,fe,He,nt,lt,ut){if(U===ls){v===!0&&(ze(s.BLEND),v=!1);return}if(v===!1&&(ee(s.BLEND),v=!0),U!==Hp){if(U!==g||ut!==M){if((m!==Ss||b!==Ss)&&(s.blendEquation(s.FUNC_ADD),m=Ss,b=Ss),ut)switch(U){case ur:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pr:s.blendFunc(s.ONE,s.ONE);break;case Mu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case wu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ur:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Mu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,x=null,S=null,E=null,A.set(0,0,0),I=0,g=U,M=ut}return}xe=xe||Z,fe=fe||ue,He=He||Pe,(Z!==m||xe!==b)&&(s.blendEquationSeparate(Te[Z],Te[xe]),m=Z,b=xe),(ue!==_||Pe!==x||fe!==S||He!==E)&&(s.blendFuncSeparate(D[ue],D[Pe],D[fe],D[He]),_=ue,x=Pe,S=fe,E=He),(nt.equals(A)===!1||lt!==I)&&(s.blendColor(nt.r,nt.g,nt.b,lt),A.copy(nt),I=lt),g=U,M=!1}function Ce(U,Z){U.side===Fn?ze(s.CULL_FACE):ee(s.CULL_FACE);let ue=U.side===On;Z&&(ue=!ue),Se(ue),U.blending===ur&&U.transparent===!1?we(ls):we(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);const Pe=U.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Xe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ee(s.SAMPLE_ALPHA_TO_COVERAGE):ze(s.SAMPLE_ALPHA_TO_COVERAGE)}function Se(U){y!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),y=U)}function be(U){U!==Op?(ee(s.CULL_FACE),U!==P&&(U===yu?s.cullFace(s.BACK):U===zp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ze(s.CULL_FACE),P=U}function Ne(U){U!==k&&(z&&s.lineWidth(U),k=U)}function Xe(U,Z,ue){U?(ee(s.POLYGON_OFFSET_FILL),(O!==Z||j!==ue)&&(s.polygonOffset(Z,ue),O=Z,j=ue)):ze(s.POLYGON_OFFSET_FILL)}function ce(U){U?ee(s.SCISSOR_TEST):ze(s.SCISSOR_TEST)}function Le(U){U===void 0&&(U=s.TEXTURE0+F-1),Q!==U&&(s.activeTexture(U),Q=U)}function Oe(U,Z,ue){ue===void 0&&(Q===null?ue=s.TEXTURE0+F-1:ue=Q);let Pe=q[ue];Pe===void 0&&(Pe={type:void 0,texture:void 0},q[ue]=Pe),(Pe.type!==U||Pe.texture!==Z)&&(Q!==ue&&(s.activeTexture(ue),Q=ue),s.bindTexture(U,Z||ne[U]),Pe.type=U,Pe.texture=Z)}function C(){const U=q[Q];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function w(){try{s.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{s.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{s.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{s.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ae(){try{s.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function We(){try{s.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ve(){try{s.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{s.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{s.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ge(){try{s.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(U){J.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function qe(U){he.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),he.copy(U))}function De(U,Z){let ue=l.get(Z);ue===void 0&&(ue=new WeakMap,l.set(Z,ue));let Pe=ue.get(U);Pe===void 0&&(Pe=s.getUniformBlockIndex(Z,U.name),ue.set(U,Pe))}function le(U,Z){const Pe=l.get(Z).get(U);c.get(Z)!==Pe&&(s.uniformBlockBinding(Z,Pe,U.__bindingPointIndex),c.set(Z,Pe))}function W(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},Q=null,q={},h={},d=new WeakMap,f=[],p=null,v=!1,g=null,m=null,_=null,x=null,b=null,S=null,E=null,A=new it(0,0,0),I=0,M=!1,y=null,P=null,k=null,O=null,j=null,J.set(0,0,s.canvas.width,s.canvas.height),he.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ee,disable:ze,bindFramebuffer:Ke,drawBuffers:Ye,useProgram:Be,setBlending:we,setMaterial:Ce,setFlipSided:Se,setCullFace:be,setLineWidth:Ne,setPolygonOffset:Xe,setScissorTest:ce,activeTexture:Le,bindTexture:Oe,unbindTexture:C,compressedTexImage2D:w,compressedTexImage3D:Y,texImage2D:Ue,texImage3D:ge,updateUBOMapping:De,uniformBlockBinding:le,texStorage2D:Ve,texStorage3D:me,texSubImage2D:oe,texSubImage3D:_e,compressedTexSubImage2D:ae,compressedTexSubImage3D:We,scissor:Me,viewport:qe,reset:W}}function cy(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Je,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,w){return f?new OffscreenCanvas(C,w):ao("canvas")}function v(C,w,Y){let oe=1;const _e=Oe(C);if((_e.width>Y||_e.height>Y)&&(oe=Y/Math.max(_e.width,_e.height)),oe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ae=Math.floor(oe*_e.width),We=Math.floor(oe*_e.height);h===void 0&&(h=p(ae,We));const Ve=w?p(ae,We):h;return Ve.width=ae,Ve.height=We,Ve.getContext("2d").drawImage(C,0,0,ae,We),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+ae+"x"+We+")."),Ve}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),C;return C}function g(C){return C.generateMipmaps}function m(C){s.generateMipmap(C)}function _(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(C,w,Y,oe,_e=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ae=w;if(w===s.RED&&(Y===s.FLOAT&&(ae=s.R32F),Y===s.HALF_FLOAT&&(ae=s.R16F),Y===s.UNSIGNED_BYTE&&(ae=s.R8)),w===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ae=s.R8UI),Y===s.UNSIGNED_SHORT&&(ae=s.R16UI),Y===s.UNSIGNED_INT&&(ae=s.R32UI),Y===s.BYTE&&(ae=s.R8I),Y===s.SHORT&&(ae=s.R16I),Y===s.INT&&(ae=s.R32I)),w===s.RG&&(Y===s.FLOAT&&(ae=s.RG32F),Y===s.HALF_FLOAT&&(ae=s.RG16F),Y===s.UNSIGNED_BYTE&&(ae=s.RG8)),w===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ae=s.RG8UI),Y===s.UNSIGNED_SHORT&&(ae=s.RG16UI),Y===s.UNSIGNED_INT&&(ae=s.RG32UI),Y===s.BYTE&&(ae=s.RG8I),Y===s.SHORT&&(ae=s.RG16I),Y===s.INT&&(ae=s.RG32I)),w===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ae=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(ae=s.RGB16UI),Y===s.UNSIGNED_INT&&(ae=s.RGB32UI),Y===s.BYTE&&(ae=s.RGB8I),Y===s.SHORT&&(ae=s.RGB16I),Y===s.INT&&(ae=s.RGB32I)),w===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ae=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(ae=s.RGBA16UI),Y===s.UNSIGNED_INT&&(ae=s.RGBA32UI),Y===s.BYTE&&(ae=s.RGBA8I),Y===s.SHORT&&(ae=s.RGBA16I),Y===s.INT&&(ae=s.RGBA32I)),w===s.RGB&&(Y===s.UNSIGNED_INT_5_9_9_9_REV&&(ae=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(ae=s.R11F_G11F_B10F)),w===s.RGBA){const We=_e?ba:kt.getTransfer(oe);Y===s.FLOAT&&(ae=s.RGBA32F),Y===s.HALF_FLOAT&&(ae=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(ae=We===qt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(ae=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(ae=s.RGB5_A1)}return(ae===s.R16F||ae===s.R32F||ae===s.RG16F||ae===s.RG32F||ae===s.RGBA16F||ae===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function b(C,w){let Y;return C?w===null||w===Rs||w===no?Y=s.DEPTH24_STENCIL8:w===hi?Y=s.DEPTH32F_STENCIL8:w===to&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Rs||w===no?Y=s.DEPTH_COMPONENT24:w===hi?Y=s.DEPTH_COMPONENT32F:w===to&&(Y=s.DEPTH_COMPONENT16),Y}function S(C,w){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Sn&&C.minFilter!==ln?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function E(C){const w=C.target;w.removeEventListener("dispose",E),I(w),w.isVideoTexture&&u.delete(w)}function A(C){const w=C.target;w.removeEventListener("dispose",A),y(w)}function I(C){const w=n.get(C);if(w.__webglInit===void 0)return;const Y=C.source,oe=d.get(Y);if(oe){const _e=oe[w.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&M(C),Object.keys(oe).length===0&&d.delete(Y)}n.remove(C)}function M(C){const w=n.get(C);s.deleteTexture(w.__webglTexture);const Y=C.source,oe=d.get(Y);delete oe[w.__cacheKey],o.memory.textures--}function y(C){const w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(w.__webglFramebuffer[oe]))for(let _e=0;_e<w.__webglFramebuffer[oe].length;_e++)s.deleteFramebuffer(w.__webglFramebuffer[oe][_e]);else s.deleteFramebuffer(w.__webglFramebuffer[oe]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[oe])}else{if(Array.isArray(w.__webglFramebuffer))for(let oe=0;oe<w.__webglFramebuffer.length;oe++)s.deleteFramebuffer(w.__webglFramebuffer[oe]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let oe=0;oe<w.__webglColorRenderbuffer.length;oe++)w.__webglColorRenderbuffer[oe]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[oe]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const Y=C.textures;for(let oe=0,_e=Y.length;oe<_e;oe++){const ae=n.get(Y[oe]);ae.__webglTexture&&(s.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(Y[oe])}n.remove(C)}let P=0;function k(){P=0}function O(){const C=P;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),P+=1,C}function j(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function F(C,w){const Y=n.get(C);if(C.isVideoTexture&&ce(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){const oe=C.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(Y,C,w);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+w)}function z(C,w){const Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){ne(Y,C,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+w)}function se(C,w){const Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){ne(Y,C,w);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+w)}function H(C,w){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){ee(Y,C,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+w)}const Q={[Ai]:s.REPEAT,[Wi]:s.CLAMP_TO_EDGE,[ga]:s.MIRRORED_REPEAT},q={[Sn]:s.NEAREST,[Sf]:s.NEAREST_MIPMAP_NEAREST,[jr]:s.NEAREST_MIPMAP_LINEAR,[ln]:s.LINEAR,[aa]:s.LINEAR_MIPMAP_NEAREST,[Si]:s.LINEAR_MIPMAP_LINEAR},ie={[Mm]:s.NEVER,[Rm]:s.ALWAYS,[wm]:s.LESS,[Uf]:s.LEQUAL,[Sm]:s.EQUAL,[Am]:s.GEQUAL,[Em]:s.GREATER,[Tm]:s.NOTEQUAL};function Ee(C,w){if(w.type===hi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ln||w.magFilter===aa||w.magFilter===jr||w.magFilter===Si||w.minFilter===ln||w.minFilter===aa||w.minFilter===jr||w.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,Q[w.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Q[w.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Q[w.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,q[w.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,q[w.minFilter]),w.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,ie[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Sn||w.minFilter!==jr&&w.minFilter!==Si||w.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function J(C,w){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",E));const oe=w.source;let _e=d.get(oe);_e===void 0&&(_e={},d.set(oe,_e));const ae=j(w);if(ae!==C.__cacheKey){_e[ae]===void 0&&(_e[ae]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),_e[ae].usedTimes++;const We=_e[C.__cacheKey];We!==void 0&&(_e[C.__cacheKey].usedTimes--,We.usedTimes===0&&M(w)),C.__cacheKey=ae,C.__webglTexture=_e[ae].texture}return Y}function he(C,w,Y){return Math.floor(Math.floor(C/Y)/w)}function ve(C,w,Y,oe){const ae=C.updateRanges;if(ae.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,Y,oe,w.data);else{ae.sort((ge,Me)=>ge.start-Me.start);let We=0;for(let ge=1;ge<ae.length;ge++){const Me=ae[We],qe=ae[ge],De=Me.start+Me.count,le=he(qe.start,w.width,4),W=he(Me.start,w.width,4);qe.start<=De+1&&le===W&&he(qe.start+qe.count-1,w.width,4)===le?Me.count=Math.max(Me.count,qe.start+qe.count-Me.start):(++We,ae[We]=qe)}ae.length=We+1;const Ve=s.getParameter(s.UNPACK_ROW_LENGTH),me=s.getParameter(s.UNPACK_SKIP_PIXELS),Ue=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let ge=0,Me=ae.length;ge<Me;ge++){const qe=ae[ge],De=Math.floor(qe.start/4),le=Math.ceil(qe.count/4),W=De%w.width,U=Math.floor(De/w.width),Z=le,ue=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,W),s.pixelStorei(s.UNPACK_SKIP_ROWS,U),t.texSubImage2D(s.TEXTURE_2D,0,W,U,Z,ue,Y,oe,w.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Ve),s.pixelStorei(s.UNPACK_SKIP_PIXELS,me),s.pixelStorei(s.UNPACK_SKIP_ROWS,Ue)}}function ne(C,w,Y){let oe=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(oe=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(oe=s.TEXTURE_3D);const _e=J(C,w),ae=w.source;t.bindTexture(oe,C.__webglTexture,s.TEXTURE0+Y);const We=n.get(ae);if(ae.version!==We.__version||_e===!0){t.activeTexture(s.TEXTURE0+Y);const Ve=kt.getPrimaries(kt.workingColorSpace),me=w.colorSpace===qn?null:kt.getPrimaries(w.colorSpace),Ue=w.colorSpace===qn||Ve===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let ge=v(w.image,!1,i.maxTextureSize);ge=Le(w,ge);const Me=r.convert(w.format,w.colorSpace),qe=r.convert(w.type);let De=x(w.internalFormat,Me,qe,w.colorSpace,w.isVideoTexture);Ee(oe,w);let le;const W=w.mipmaps,U=w.isVideoTexture!==!0,Z=We.__version===void 0||_e===!0,ue=ae.dataReady,Pe=S(w,ge);if(w.isDepthTexture)De=b(w.format===so,w.type),Z&&(U?t.texStorage2D(s.TEXTURE_2D,1,De,ge.width,ge.height):t.texImage2D(s.TEXTURE_2D,0,De,ge.width,ge.height,0,Me,qe,null));else if(w.isDataTexture)if(W.length>0){U&&Z&&t.texStorage2D(s.TEXTURE_2D,Pe,De,W[0].width,W[0].height);for(let xe=0,fe=W.length;xe<fe;xe++)le=W[xe],U?ue&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,le.width,le.height,Me,qe,le.data):t.texImage2D(s.TEXTURE_2D,xe,De,le.width,le.height,0,Me,qe,le.data);w.generateMipmaps=!1}else U?(Z&&t.texStorage2D(s.TEXTURE_2D,Pe,De,ge.width,ge.height),ue&&ve(w,ge,Me,qe)):t.texImage2D(s.TEXTURE_2D,0,De,ge.width,ge.height,0,Me,qe,ge.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){U&&Z&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,De,W[0].width,W[0].height,ge.depth);for(let xe=0,fe=W.length;xe<fe;xe++)if(le=W[xe],w.format!==Kn)if(Me!==null)if(U){if(ue)if(w.layerUpdates.size>0){const He=vh(le.width,le.height,w.format,w.type);for(const nt of w.layerUpdates){const lt=le.data.subarray(nt*He/le.data.BYTES_PER_ELEMENT,(nt+1)*He/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,nt,le.width,le.height,1,Me,lt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,le.width,le.height,ge.depth,Me,le.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,xe,De,le.width,le.height,ge.depth,0,le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?ue&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,le.width,le.height,ge.depth,Me,qe,le.data):t.texImage3D(s.TEXTURE_2D_ARRAY,xe,De,le.width,le.height,ge.depth,0,Me,qe,le.data)}else{U&&Z&&t.texStorage2D(s.TEXTURE_2D,Pe,De,W[0].width,W[0].height);for(let xe=0,fe=W.length;xe<fe;xe++)le=W[xe],w.format!==Kn?Me!==null?U?ue&&t.compressedTexSubImage2D(s.TEXTURE_2D,xe,0,0,le.width,le.height,Me,le.data):t.compressedTexImage2D(s.TEXTURE_2D,xe,De,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?ue&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,le.width,le.height,Me,qe,le.data):t.texImage2D(s.TEXTURE_2D,xe,De,le.width,le.height,0,Me,qe,le.data)}else if(w.isDataArrayTexture)if(U){if(Z&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Pe,De,ge.width,ge.height,ge.depth),ue)if(w.layerUpdates.size>0){const xe=vh(ge.width,ge.height,w.format,w.type);for(const fe of w.layerUpdates){const He=ge.data.subarray(fe*xe/ge.data.BYTES_PER_ELEMENT,(fe+1)*xe/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,fe,ge.width,ge.height,1,Me,qe,He)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Me,qe,ge.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,De,ge.width,ge.height,ge.depth,0,Me,qe,ge.data);else if(w.isData3DTexture)U?(Z&&t.texStorage3D(s.TEXTURE_3D,Pe,De,ge.width,ge.height,ge.depth),ue&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Me,qe,ge.data)):t.texImage3D(s.TEXTURE_3D,0,De,ge.width,ge.height,ge.depth,0,Me,qe,ge.data);else if(w.isFramebufferTexture){if(Z)if(U)t.texStorage2D(s.TEXTURE_2D,Pe,De,ge.width,ge.height);else{let xe=ge.width,fe=ge.height;for(let He=0;He<Pe;He++)t.texImage2D(s.TEXTURE_2D,He,De,xe,fe,0,Me,qe,null),xe>>=1,fe>>=1}}else if(W.length>0){if(U&&Z){const xe=Oe(W[0]);t.texStorage2D(s.TEXTURE_2D,Pe,De,xe.width,xe.height)}for(let xe=0,fe=W.length;xe<fe;xe++)le=W[xe],U?ue&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,Me,qe,le):t.texImage2D(s.TEXTURE_2D,xe,De,Me,qe,le);w.generateMipmaps=!1}else if(U){if(Z){const xe=Oe(ge);t.texStorage2D(s.TEXTURE_2D,Pe,De,xe.width,xe.height)}ue&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me,qe,ge)}else t.texImage2D(s.TEXTURE_2D,0,De,Me,qe,ge);g(w)&&m(oe),We.__version=ae.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ee(C,w,Y){if(w.image.length!==6)return;const oe=J(C,w),_e=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+Y);const ae=n.get(_e);if(_e.version!==ae.__version||oe===!0){t.activeTexture(s.TEXTURE0+Y);const We=kt.getPrimaries(kt.workingColorSpace),Ve=w.colorSpace===qn?null:kt.getPrimaries(w.colorSpace),me=w.colorSpace===qn||We===Ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Ue=w.isCompressedTexture||w.image[0].isCompressedTexture,ge=w.image[0]&&w.image[0].isDataTexture,Me=[];for(let fe=0;fe<6;fe++)!Ue&&!ge?Me[fe]=v(w.image[fe],!0,i.maxCubemapSize):Me[fe]=ge?w.image[fe].image:w.image[fe],Me[fe]=Le(w,Me[fe]);const qe=Me[0],De=r.convert(w.format,w.colorSpace),le=r.convert(w.type),W=x(w.internalFormat,De,le,w.colorSpace),U=w.isVideoTexture!==!0,Z=ae.__version===void 0||oe===!0,ue=_e.dataReady;let Pe=S(w,qe);Ee(s.TEXTURE_CUBE_MAP,w);let xe;if(Ue){U&&Z&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,W,qe.width,qe.height);for(let fe=0;fe<6;fe++){xe=Me[fe].mipmaps;for(let He=0;He<xe.length;He++){const nt=xe[He];w.format!==Kn?De!==null?U?ue&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,0,0,nt.width,nt.height,De,nt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,W,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,0,0,nt.width,nt.height,De,le,nt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He,W,nt.width,nt.height,0,De,le,nt.data)}}}else{if(xe=w.mipmaps,U&&Z){xe.length>0&&Pe++;const fe=Oe(Me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Pe,W,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ge){U?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Me[fe].width,Me[fe].height,De,le,Me[fe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,W,Me[fe].width,Me[fe].height,0,De,le,Me[fe].data);for(let He=0;He<xe.length;He++){const lt=xe[He].image[fe].image;U?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,0,0,lt.width,lt.height,De,le,lt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,W,lt.width,lt.height,0,De,le,lt.data)}}else{U?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,De,le,Me[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,W,De,le,Me[fe]);for(let He=0;He<xe.length;He++){const nt=xe[He];U?ue&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,0,0,De,le,nt.image[fe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,He+1,W,De,le,nt.image[fe])}}}g(w)&&m(s.TEXTURE_CUBE_MAP),ae.__version=_e.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ze(C,w,Y,oe,_e,ae){const We=r.convert(Y.format,Y.colorSpace),Ve=r.convert(Y.type),me=x(Y.internalFormat,We,Ve,Y.colorSpace),Ue=n.get(w),ge=n.get(Y);if(ge.__renderTarget=w,!Ue.__hasExternalTextures){const Me=Math.max(1,w.width>>ae),qe=Math.max(1,w.height>>ae);_e===s.TEXTURE_3D||_e===s.TEXTURE_2D_ARRAY?t.texImage3D(_e,ae,me,Me,qe,w.depth,0,We,Ve,null):t.texImage2D(_e,ae,me,Me,qe,0,We,Ve,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),Xe(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,oe,_e,ge.__webglTexture,0,Ne(w)):(_e===s.TEXTURE_2D||_e>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,oe,_e,ge.__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(C,w,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,C),w.depthBuffer){const oe=w.depthTexture,_e=oe&&oe.isDepthTexture?oe.type:null,ae=b(w.stencilBuffer,_e),We=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ve=Ne(w);Xe(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ve,ae,w.width,w.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ve,ae,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ae,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,We,s.RENDERBUFFER,C)}else{const oe=w.textures;for(let _e=0;_e<oe.length;_e++){const ae=oe[_e],We=r.convert(ae.format,ae.colorSpace),Ve=r.convert(ae.type),me=x(ae.internalFormat,We,Ve,ae.colorSpace),Ue=Ne(w);Y&&Xe(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,me,w.width,w.height):Xe(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue,me,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,me,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ye(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const oe=n.get(w.depthTexture);oe.__renderTarget=w,(!oe.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),F(w.depthTexture,0);const _e=oe.__webglTexture,ae=Ne(w);if(w.depthTexture.format===io)Xe(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0);else if(w.depthTexture.format===so)Xe(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Be(C){const w=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const oe=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),oe){const _e=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,oe.removeEventListener("dispose",_e)};oe.addEventListener("dispose",_e),w.__depthDisposeCallback=_e}w.__boundDepthTexture=oe}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");const oe=C.texture.mipmaps;oe&&oe.length>0?Ye(w.__webglFramebuffer[0],C):Ye(w.__webglFramebuffer,C)}else if(Y){w.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[oe]),w.__webglDepthbuffer[oe]===void 0)w.__webglDepthbuffer[oe]=s.createRenderbuffer(),Ke(w.__webglDepthbuffer[oe],C,!1);else{const _e=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer[oe];s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,ae)}}else{const oe=C.texture.mipmaps;if(oe&&oe.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Ke(w.__webglDepthbuffer,C,!1);else{const _e=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,ae)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Te(C,w,Y){const oe=n.get(C);w!==void 0&&ze(oe.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Be(C)}function D(C){const w=C.texture,Y=n.get(C),oe=n.get(w);C.addEventListener("dispose",A);const _e=C.textures,ae=C.isWebGLCubeRenderTarget===!0,We=_e.length>1;if(We||(oe.__webglTexture===void 0&&(oe.__webglTexture=s.createTexture()),oe.__version=w.version,o.memory.textures++),ae){Y.__webglFramebuffer=[];for(let Ve=0;Ve<6;Ve++)if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer[Ve]=[];for(let me=0;me<w.mipmaps.length;me++)Y.__webglFramebuffer[Ve][me]=s.createFramebuffer()}else Y.__webglFramebuffer[Ve]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Ve=0;Ve<w.mipmaps.length;Ve++)Y.__webglFramebuffer[Ve]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(We)for(let Ve=0,me=_e.length;Ve<me;Ve++){const Ue=n.get(_e[Ve]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&Xe(C)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Ve=0;Ve<_e.length;Ve++){const me=_e[Ve];Y.__webglColorRenderbuffer[Ve]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[Ve]);const Ue=r.convert(me.format,me.colorSpace),ge=r.convert(me.type),Me=x(me.internalFormat,Ue,ge,me.colorSpace,C.isXRRenderTarget===!0),qe=Ne(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,qe,Me,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ve,s.RENDERBUFFER,Y.__webglColorRenderbuffer[Ve])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),Ke(Y.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ae){t.bindTexture(s.TEXTURE_CUBE_MAP,oe.__webglTexture),Ee(s.TEXTURE_CUBE_MAP,w);for(let Ve=0;Ve<6;Ve++)if(w.mipmaps&&w.mipmaps.length>0)for(let me=0;me<w.mipmaps.length;me++)ze(Y.__webglFramebuffer[Ve][me],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,me);else ze(Y.__webglFramebuffer[Ve],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ve,0);g(w)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(We){for(let Ve=0,me=_e.length;Ve<me;Ve++){const Ue=_e[Ve],ge=n.get(Ue);let Me=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Me=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Me,ge.__webglTexture),Ee(Me,Ue),ze(Y.__webglFramebuffer,C,Ue,s.COLOR_ATTACHMENT0+Ve,Me,0),g(Ue)&&m(Me)}t.unbindTexture()}else{let Ve=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Ve=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Ve,oe.__webglTexture),Ee(Ve,w),w.mipmaps&&w.mipmaps.length>0)for(let me=0;me<w.mipmaps.length;me++)ze(Y.__webglFramebuffer[me],C,w,s.COLOR_ATTACHMENT0,Ve,me);else ze(Y.__webglFramebuffer,C,w,s.COLOR_ATTACHMENT0,Ve,0);g(w)&&m(Ve),t.unbindTexture()}C.depthBuffer&&Be(C)}function we(C){const w=C.textures;for(let Y=0,oe=w.length;Y<oe;Y++){const _e=w[Y];if(g(_e)){const ae=_(C),We=n.get(_e).__webglTexture;t.bindTexture(ae,We),m(ae),t.unbindTexture()}}}const Ce=[],Se=[];function be(C){if(C.samples>0){if(Xe(C)===!1){const w=C.textures,Y=C.width,oe=C.height;let _e=s.COLOR_BUFFER_BIT;const ae=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,We=n.get(C),Ve=w.length>1;if(Ve)for(let Ue=0;Ue<w.length;Ue++)t.bindFramebuffer(s.FRAMEBUFFER,We.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,We.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer);const me=C.texture.mipmaps;me&&me.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Ue=0;Ue<w.length;Ue++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(_e|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(_e|=s.STENCIL_BUFFER_BIT)),Ve){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,We.__webglColorRenderbuffer[Ue]);const ge=n.get(w[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ge,0)}s.blitFramebuffer(0,0,Y,oe,0,0,Y,oe,_e,s.NEAREST),c===!0&&(Ce.length=0,Se.length=0,Ce.push(s.COLOR_ATTACHMENT0+Ue),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ce.push(ae),Se.push(ae),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Se)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ve)for(let Ue=0;Ue<w.length;Ue++){t.bindFramebuffer(s.FRAMEBUFFER,We.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,We.__webglColorRenderbuffer[Ue]);const ge=n.get(w[Ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,We.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,ge,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const w=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function Ne(C){return Math.min(i.maxSamples,C.samples)}function Xe(C){const w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ce(C){const w=o.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function Le(C,w){const Y=C.colorSpace,oe=C.format,_e=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==kn&&Y!==qn&&(kt.getTransfer(Y)===qt?(oe!==Kn||_e!==di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),w}function Oe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=k,this.setTexture2D=F,this.setTexture2DArray=z,this.setTexture3D=se,this.setTextureCube=H,this.rebindTextures=Te,this.setupRenderTarget=D,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=ze,this.useMultisampledRTT=Xe}function ly(s,e){function t(n,i=qn){let r;const o=kt.getTransfer(i);if(n===di)return s.UNSIGNED_BYTE;if(n===Hl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Af)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Rf)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ef)return s.BYTE;if(n===Tf)return s.SHORT;if(n===to)return s.UNSIGNED_SHORT;if(n===Bl)return s.INT;if(n===Rs)return s.UNSIGNED_INT;if(n===hi)return s.FLOAT;if(n===Zi)return s.HALF_FLOAT;if(n===Cf)return s.ALPHA;if(n===Pf)return s.RGB;if(n===Kn)return s.RGBA;if(n===io)return s.DEPTH_COMPONENT;if(n===so)return s.DEPTH_STENCIL;if(n===Vl)return s.RED;if(n===Wl)return s.RED_INTEGER;if(n===If)return s.RG;if(n===jl)return s.RG_INTEGER;if(n===Xl)return s.RGBA_INTEGER;if(n===ca||n===la||n===ua||n===ha)if(o===qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zc||n===Qc||n===$c||n===el)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tl||n===nl)return o===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===il)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl||n===vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bl||n===xl||n===_l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bl)return o===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yl||n===Ml||n===wl||n===Sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===no?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class fy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new $f(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Yn({vertexShader:uy,fragmentShader:hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dy extends Ls{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",g=new fy,m={},_=t.getContextAttributes();let x=null,b=null;const S=[],E=[],A=new Je;let I=null;const M=new Rn;M.viewport=new _t;const y=new Rn;y.viewport=new _t;const P=[M,y],k=new Mg;let O=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ee=S[ne];return ee===void 0&&(ee=new rc,S[ne]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(ne){let ee=S[ne];return ee===void 0&&(ee=new rc,S[ne]=ee),ee.getGripSpace()},this.getHand=function(ne){let ee=S[ne];return ee===void 0&&(ee=new rc,S[ne]=ee),ee.getHandSpace()};function F(ne){const ee=E.indexOf(ne.inputSource);if(ee===-1)return;const ze=S[ee];ze!==void 0&&(ze.update(ne.inputSource,ne.frame,l||o),ze.dispatchEvent({type:ne.type,data:ne.inputSource}))}function z(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",se);for(let ne=0;ne<S.length;ne++){const ee=E[ne];ee!==null&&(E[ne]=null,S[ne].disconnect(ee))}O=null,j=null,g.reset();for(const ne in m)delete m[ne];e.setRenderTarget(x),f=null,d=null,h=null,i=null,b=null,ve.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ne){if(i=ne,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",z),i.addEventListener("inputsourceschange",se),_.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,Ke=null,Ye=null;_.depth&&(Ye=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=_.stencil?so:io,Ke=_.stencil?no:Rs);const Be={colorFormat:t.RGBA8,depthFormat:Ye,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Be),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new pi(d.textureWidth,d.textureHeight,{format:Kn,type:di,depthTexture:new Aa(d.textureWidth,d.textureHeight,Ke,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ze={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ze),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new pi(f.framebufferWidth,f.framebufferHeight,{format:Kn,type:di,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ve.setContext(i),ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function se(ne){for(let ee=0;ee<ne.removed.length;ee++){const ze=ne.removed[ee],Ke=E.indexOf(ze);Ke>=0&&(E[Ke]=null,S[Ke].disconnect(ze))}for(let ee=0;ee<ne.added.length;ee++){const ze=ne.added[ee];let Ke=E.indexOf(ze);if(Ke===-1){for(let Be=0;Be<S.length;Be++)if(Be>=E.length){E.push(ze),Ke=Be;break}else if(E[Be]===null){E[Be]=ze,Ke=Be;break}if(Ke===-1)break}const Ye=S[Ke];Ye&&Ye.connect(ze)}}const H=new L,Q=new L;function q(ne,ee,ze){H.setFromMatrixPosition(ee.matrixWorld),Q.setFromMatrixPosition(ze.matrixWorld);const Ke=H.distanceTo(Q),Ye=ee.projectionMatrix.elements,Be=ze.projectionMatrix.elements,Te=Ye[14]/(Ye[10]-1),D=Ye[14]/(Ye[10]+1),we=(Ye[9]+1)/Ye[5],Ce=(Ye[9]-1)/Ye[5],Se=(Ye[8]-1)/Ye[0],be=(Be[8]+1)/Be[0],Ne=Te*Se,Xe=Te*be,ce=Ke/(-Se+be),Le=ce*-Se;if(ee.matrixWorld.decompose(ne.position,ne.quaternion,ne.scale),ne.translateX(Le),ne.translateZ(ce),ne.matrixWorld.compose(ne.position,ne.quaternion,ne.scale),ne.matrixWorldInverse.copy(ne.matrixWorld).invert(),Ye[10]===-1)ne.projectionMatrix.copy(ee.projectionMatrix),ne.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const Oe=Te+ce,C=D+ce,w=Ne-Le,Y=Xe+(Ke-Le),oe=we*D/C*Oe,_e=Ce*D/C*Oe;ne.projectionMatrix.makePerspective(w,Y,oe,_e,Oe,C),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert()}}function ie(ne,ee){ee===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ee.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(i===null)return;let ee=ne.near,ze=ne.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(ze=g.depthFar)),k.near=y.near=M.near=ee,k.far=y.far=M.far=ze,(O!==k.near||j!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),O=k.near,j=k.far),k.layers.mask=ne.layers.mask|6,M.layers.mask=k.layers.mask&3,y.layers.mask=k.layers.mask&5;const Ke=ne.parent,Ye=k.cameras;ie(k,Ke);for(let Be=0;Be<Ye.length;Be++)ie(Ye[Be],Ke);Ye.length===2?q(k,M,y):k.projectionMatrix.copy(M.projectionMatrix),Ee(ne,k,Ke)};function Ee(ne,ee,ze){ze===null?ne.matrix.copy(ee.matrixWorld):(ne.matrix.copy(ze.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ee.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ee.projectionMatrix),ne.projectionMatrixInverse.copy(ee.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=br*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ne){c=ne,d!==null&&(d.fixedFoveation=ne),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ne)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(ne){return m[ne]};let J=null;function he(ne,ee){if(u=ee.getViewerPose(l||o),p=ee,u!==null){const ze=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Ke=!1;ze.length!==k.cameras.length&&(k.cameras.length=0,Ke=!0);for(let D=0;D<ze.length;D++){const we=ze[D];let Ce=null;if(f!==null)Ce=f.getViewport(we);else{const be=h.getViewSubImage(d,we);Ce=be.viewport,D===0&&(e.setRenderTargetTextures(b,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(b))}let Se=P[D];Se===void 0&&(Se=new Rn,Se.layers.enable(D),Se.viewport=new _t,P[D]=Se),Se.matrix.fromArray(we.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(we.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),D===0&&(k.matrix.copy(Se.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ke===!0&&k.cameras.push(Se)}const Ye=i.enabledFeatures;if(Ye&&Ye.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=n.getBinding();const D=h.getDepthInformation(ze[0]);D&&D.isValid&&D.texture&&g.init(D,i.renderState)}if(Ye&&Ye.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let D=0;D<ze.length;D++){const we=ze[D].camera;if(we){let Ce=m[we];Ce||(Ce=new $f,m[we]=Ce);const Se=h.getCameraImage(we);Ce.sourceTexture=Se}}}}for(let ze=0;ze<S.length;ze++){const Ke=E[ze],Ye=S[ze];Ke!==null&&Ye!==void 0&&Ye.update(Ke,ee,l||o)}J&&J(ne,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),p=null}const ve=new Sd;ve.setAnimationLoop(he),this.setAnimationLoop=function(ne){J=ne},this.dispose=function(){}}}const bs=new Ri,py=new mt;function my(s,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Gf(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function i(g,m,_,x,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,_,x):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===On&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===On&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);const _=e.get(m),x=_.envMap,b=_.envMapRotation;x&&(g.envMap.value=x,bs.copy(b),bs.x*=-1,bs.y*=-1,bs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),g.envMapRotation.value.setFromMatrix4(py.makeRotationFromEuler(bs)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,x){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=x*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===On&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){const _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function gy(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){const b=x.program;n.uniformBlockBinding(_,b)}function l(_,x){let b=i[_.id];b===void 0&&(p(_),b=u(_),i[_.id]=b,_.addEventListener("dispose",g));const S=x.program;n.updateUBOMapping(_,S);const E=e.render.frame;r[_.id]!==E&&(d(_),r[_.id]=E)}function u(_){const x=h();_.__bindingPointIndex=x;const b=s.createBuffer(),S=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,S,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,b),b}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const x=i[_.id],b=_.uniforms,S=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let E=0,A=b.length;E<A;E++){const I=Array.isArray(b[E])?b[E]:[b[E]];for(let M=0,y=I.length;M<y;M++){const P=I[M];if(f(P,E,M,S)===!0){const k=P.__offset,O=Array.isArray(P.value)?P.value:[P.value];let j=0;for(let F=0;F<O.length;F++){const z=O[F],se=v(z);typeof z=="number"||typeof z=="boolean"?(P.__data[0]=z,s.bufferSubData(s.UNIFORM_BUFFER,k+j,P.__data)):z.isMatrix3?(P.__data[0]=z.elements[0],P.__data[1]=z.elements[1],P.__data[2]=z.elements[2],P.__data[3]=0,P.__data[4]=z.elements[3],P.__data[5]=z.elements[4],P.__data[6]=z.elements[5],P.__data[7]=0,P.__data[8]=z.elements[6],P.__data[9]=z.elements[7],P.__data[10]=z.elements[8],P.__data[11]=0):(z.toArray(P.__data,j),j+=se.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,x,b,S){const E=_.value,A=x+"_"+b;if(S[A]===void 0)return typeof E=="number"||typeof E=="boolean"?S[A]=E:S[A]=E.clone(),!0;{const I=S[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return S[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function p(_){const x=_.uniforms;let b=0;const S=16;for(let A=0,I=x.length;A<I;A++){const M=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,P=M.length;y<P;y++){const k=M[y],O=Array.isArray(k.value)?k.value:[k.value];for(let j=0,F=O.length;j<F;j++){const z=O[j],se=v(z),H=b%S,Q=H%se.boundary,q=H+Q;b+=Q,q!==0&&S-q<se.storage&&(b+=S-q),k.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=b,b+=se.storage}}}const E=b%S;return E>0&&(b+=S-E),_.__size=b,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function g(_){const x=_.target;x.removeEventListener("dispose",g);const b=o.indexOf(x.__bindingPointIndex);o.splice(b,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function m(){for(const _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}class vy{constructor(e={}){const{canvas:t=Xm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const p=new Uint32Array(4),v=new Int32Array(4);let g=null,m=null;const _=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let S=!1;this._outputColorSpace=cn;let E=0,A=0,I=null,M=-1,y=null;const P=new _t,k=new _t;let O=null;const j=new it(0);let F=0,z=t.width,se=t.height,H=1,Q=null,q=null;const ie=new _t(0,0,z,se),Ee=new _t(0,0,z,se);let J=!1;const he=new eu;let ve=!1,ne=!1;const ee=new mt,ze=new L,Ke=new _t,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function Te(){return I===null?H:1}let D=n;function we(T,te){return t.getContext(T,te)}try{const T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zl}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",xe,!1),D===null){const te="webgl2";if(D=we(te,T),D===null)throw we(te)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ce,Se,be,Ne,Xe,ce,Le,Oe,C,w,Y,oe,_e,ae,We,Ve,me,Ue,ge,Me,qe,De,le,W;function U(){Ce=new Ax(D),Ce.init(),De=new ly(D,Ce),Se=new _x(D,Ce,e,De),be=new ay(D,Ce),Se.reversedDepthBuffer&&d&&be.buffers.depth.setReversed(!0),Ne=new Px(D),Xe=new K_,ce=new cy(D,Ce,be,Xe,Se,De,Ne),Le=new Mx(b),Oe=new Tx(b),C=new Ng(D),le=new bx(D,C),w=new Rx(D,C,Ne,le),Y=new Lx(D,w,C,Ne),ge=new Ix(D,Se,ce),Ve=new yx(Xe),oe=new q_(b,Le,Oe,Ce,Se,le,Ve),_e=new my(b,Xe),ae=new J_,We=new ny(Ce),Ue=new vx(b,Le,Oe,be,Y,f,c),me=new ry(b,Y,Se),W=new gy(D,Ne,Se,be),Me=new xx(D,Ce,Ne),qe=new Cx(D,Ce,Ne),Ne.programs=oe.programs,b.capabilities=Se,b.extensions=Ce,b.properties=Xe,b.renderLists=ae,b.shadowMap=me,b.state=be,b.info=Ne}U();const Z=new dy(b,D);this.xr=Z,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=Ce.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ce.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(z,se,!1))},this.getSize=function(T){return T.set(z,se)},this.setSize=function(T,te,ye=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,se=te,t.width=Math.floor(T*H),t.height=Math.floor(te*H),ye===!0&&(t.style.width=T+"px",t.style.height=te+"px"),this.setViewport(0,0,T,te)},this.getDrawingBufferSize=function(T){return T.set(z*H,se*H).floor()},this.setDrawingBufferSize=function(T,te,ye){z=T,se=te,H=ye,t.width=Math.floor(T*ye),t.height=Math.floor(te*ye),this.setViewport(0,0,T,te)},this.getCurrentViewport=function(T){return T.copy(P)},this.getViewport=function(T){return T.copy(ie)},this.setViewport=function(T,te,ye,G){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,te,ye,G),be.viewport(P.copy(ie).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(Ee)},this.setScissor=function(T,te,ye,G){T.isVector4?Ee.set(T.x,T.y,T.z,T.w):Ee.set(T,te,ye,G),be.scissor(k.copy(Ee).multiplyScalar(H).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(T){be.setScissorTest(J=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){q=T},this.getClearColor=function(T){return T.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(T=!0,te=!0,ye=!0){let G=0;if(T){let B=!1;if(I!==null){const de=I.texture.format;B=de===Xl||de===jl||de===Wl}if(B){const de=I.texture.type,Fe=de===di||de===Rs||de===to||de===no||de===Hl||de===Gl,Ge=Ue.getClearColor(),$e=Ue.getClearAlpha(),at=Ge.r,ct=Ge.g,st=Ge.b;Fe?(p[0]=at,p[1]=ct,p[2]=st,p[3]=$e,D.clearBufferuiv(D.COLOR,0,p)):(v[0]=at,v[1]=ct,v[2]=st,v[3]=$e,D.clearBufferiv(D.COLOR,0,v))}else G|=D.COLOR_BUFFER_BIT}te&&(G|=D.DEPTH_BUFFER_BIT),ye&&(G|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ue.dispose(),ae.dispose(),We.dispose(),Xe.dispose(),Le.dispose(),Oe.dispose(),Y.dispose(),le.dispose(),W.dispose(),oe.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Lt),Z.removeEventListener("sessionend",Xt),Rt.stop()};function ue(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const T=Ne.autoReset,te=me.enabled,ye=me.autoUpdate,G=me.needsUpdate,B=me.type;U(),Ne.autoReset=T,me.enabled=te,me.autoUpdate=ye,me.needsUpdate=G,me.type=B}function xe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function fe(T){const te=T.target;te.removeEventListener("dispose",fe),He(te)}function He(T){nt(T),Xe.remove(T)}function nt(T){const te=Xe.get(T).programs;te!==void 0&&(te.forEach(function(ye){oe.releaseProgram(ye)}),T.isShaderMaterial&&oe.releaseShaderCache(T))}this.renderBufferDirect=function(T,te,ye,G,B,de){te===null&&(te=Ye);const Fe=B.isMesh&&B.matrixWorld.determinant()<0,Ge=bn(T,te,ye,G,B);be.setMaterial(G,Fe);let $e=ye.index,at=1;if(G.wireframe===!0){if($e=w.getWireframeAttribute(ye),$e===void 0)return;at=2}const ct=ye.drawRange,st=ye.attributes.position;let xt=ct.start*at,yt=(ct.start+ct.count)*at;de!==null&&(xt=Math.max(xt,de.start*at),yt=Math.min(yt,(de.start+de.count)*at)),$e!==null?(xt=Math.max(xt,0),yt=Math.min(yt,$e.count)):st!=null&&(xt=Math.max(xt,0),yt=Math.min(yt,st.count));const Dt=yt-xt;if(Dt<0||Dt===1/0)return;le.setup(B,G,Ge,ye,$e);let Ut,St=Me;if($e!==null&&(Ut=C.get($e),St=qe,St.setIndex(Ut)),B.isMesh)G.wireframe===!0?(be.setLineWidth(G.wireframeLinewidth*Te()),St.setMode(D.LINES)):St.setMode(D.TRIANGLES);else if(B.isLine){let ft=G.linewidth;ft===void 0&&(ft=1),be.setLineWidth(ft*Te()),B.isLineSegments?St.setMode(D.LINES):B.isLineLoop?St.setMode(D.LINE_LOOP):St.setMode(D.LINE_STRIP)}else B.isPoints?St.setMode(D.POINTS):B.isSprite&&St.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))St.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const ft=B._multiDrawStarts,Ot=B._multiDrawCounts,Ct=B._multiDrawCount,R=$e?C.get($e).bytesPerElement:1,N=Xe.get(G).currentProgram.getUniforms();for(let X=0;X<Ct;X++)N.setValue(D,"_gl_DrawID",X),St.render(ft[X]/R,Ot[X])}else if(B.isInstancedMesh)St.renderInstances(xt,Dt,B.count);else if(ye.isInstancedBufferGeometry){const ft=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,Ot=Math.min(ye.instanceCount,ft);St.renderInstances(xt,Dt,Ot)}else St.render(xt,Dt)};function lt(T,te,ye){T.transparent===!0&&T.side===Fn&&T.forceSinglePass===!1?(T.side=On,T.needsUpdate=!0,fn(T,te,ye),T.side=Ji,T.needsUpdate=!0,fn(T,te,ye),T.side=Fn):fn(T,te,ye)}this.compile=function(T,te,ye=null){ye===null&&(ye=T),m=We.get(ye),m.init(te),x.push(m),ye.traverseVisible(function(B){B.isLight&&B.layers.test(te.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),T!==ye&&T.traverseVisible(function(B){B.isLight&&B.layers.test(te.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();const G=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const de=B.material;if(de)if(Array.isArray(de))for(let Fe=0;Fe<de.length;Fe++){const Ge=de[Fe];lt(Ge,ye,B),G.add(Ge)}else lt(de,ye,B),G.add(de)}),m=x.pop(),G},this.compileAsync=function(T,te,ye=null){const G=this.compile(T,te,ye);return new Promise(B=>{function de(){if(G.forEach(function(Fe){Xe.get(Fe).currentProgram.isReady()&&G.delete(Fe)}),G.size===0){B(T);return}setTimeout(de,10)}Ce.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let ut=null;function wt(T){ut&&ut(T)}function Lt(){Rt.stop()}function Xt(){Rt.start()}const Rt=new Sd;Rt.setAnimationLoop(wt),typeof self<"u"&&Rt.setContext(self),this.setAnimationLoop=function(T){ut=T,Z.setAnimationLoop(T),T===null?Rt.stop():Rt.start()},Z.addEventListener("sessionstart",Lt),Z.addEventListener("sessionend",Xt),this.render=function(T,te){if(te!==void 0&&te.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),te.parent===null&&te.matrixWorldAutoUpdate===!0&&te.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(te),te=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,te,I),m=We.get(T,x.length),m.init(te),x.push(m),ee.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),he.setFromProjectionMatrix(ee,Ei,te.reversedDepth),ne=this.localClippingEnabled,ve=Ve.init(this.clippingPlanes,ne),g=ae.get(T,_.length),g.init(),_.push(g),Z.enabled===!0&&Z.isPresenting===!0){const de=b.xr.getDepthSensingMesh();de!==null&&Vt(de,te,-1/0,b.sortObjects)}Vt(T,te,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(Q,q),Be=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Be&&Ue.addToRenderList(g,T),this.info.render.frame++,ve===!0&&Ve.beginShadows();const ye=m.state.shadowsArray;me.render(ye,T,te),ve===!0&&Ve.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=g.opaque,B=g.transmissive;if(m.setupLights(),te.isArrayCamera){const de=te.cameras;if(B.length>0)for(let Fe=0,Ge=de.length;Fe<Ge;Fe++){const $e=de[Fe];en(G,B,T,$e)}Be&&Ue.render(T);for(let Fe=0,Ge=de.length;Fe<Ge;Fe++){const $e=de[Fe];zt(g,T,$e,$e.viewport)}}else B.length>0&&en(G,B,T,te),Be&&Ue.render(T),zt(g,T,te);I!==null&&A===0&&(ce.updateMultisampleRenderTarget(I),ce.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(b,T,te),le.resetDefaultState(),M=-1,y=null,x.pop(),x.length>0?(m=x[x.length-1],ve===!0&&Ve.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Vt(T,te,ye,G){if(T.visible===!1)return;if(T.layers.test(te.layers)){if(T.isGroup)ye=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(te);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||he.intersectsSprite(T)){G&&Ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ee);const Fe=Y.update(T),Ge=T.material;Ge.visible&&g.push(T,Fe,Ge,ye,Ke.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||he.intersectsObject(T))){const Fe=Y.update(T),Ge=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ke.copy(T.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ke.copy(Fe.boundingSphere.center)),Ke.applyMatrix4(T.matrixWorld).applyMatrix4(ee)),Array.isArray(Ge)){const $e=Fe.groups;for(let at=0,ct=$e.length;at<ct;at++){const st=$e[at],xt=Ge[st.materialIndex];xt&&xt.visible&&g.push(T,Fe,xt,ye,Ke.z,st)}}else Ge.visible&&g.push(T,Fe,Ge,ye,Ke.z,null)}}const de=T.children;for(let Fe=0,Ge=de.length;Fe<Ge;Fe++)Vt(de[Fe],te,ye,G)}function zt(T,te,ye,G){const B=T.opaque,de=T.transmissive,Fe=T.transparent;m.setupLightsView(ye),ve===!0&&Ve.setGlobalState(b.clippingPlanes,ye),G&&be.viewport(P.copy(G)),B.length>0&&Wt(B,te,ye),de.length>0&&Wt(de,te,ye),Fe.length>0&&Wt(Fe,te,ye),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function en(T,te,ye,G){if((ye.isScene===!0?ye.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[G.id]===void 0&&(m.state.transmissionRenderTarget[G.id]=new pi(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?Zi:di,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:kt.workingColorSpace}));const de=m.state.transmissionRenderTarget[G.id],Fe=G.viewport||P;de.setSize(Fe.z*b.transmissionResolutionScale,Fe.w*b.transmissionResolutionScale);const Ge=b.getRenderTarget(),$e=b.getActiveCubeFace(),at=b.getActiveMipmapLevel();b.setRenderTarget(de),b.getClearColor(j),F=b.getClearAlpha(),F<1&&b.setClearColor(16777215,.5),b.clear(),Be&&Ue.render(ye);const ct=b.toneMapping;b.toneMapping=Ki;const st=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),m.setupLightsView(G),ve===!0&&Ve.setGlobalState(b.clippingPlanes,G),Wt(T,ye,G),ce.updateMultisampleRenderTarget(de),ce.updateRenderTargetMipmap(de),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let yt=0,Dt=te.length;yt<Dt;yt++){const Ut=te[yt],St=Ut.object,ft=Ut.geometry,Ot=Ut.material,Ct=Ut.group;if(Ot.side===Fn&&St.layers.test(G.layers)){const R=Ot.side;Ot.side=On,Ot.needsUpdate=!0,Jt(St,ye,G,ft,Ot,Ct),Ot.side=R,Ot.needsUpdate=!0,xt=!0}}xt===!0&&(ce.updateMultisampleRenderTarget(de),ce.updateRenderTargetMipmap(de))}b.setRenderTarget(Ge,$e,at),b.setClearColor(j,F),st!==void 0&&(G.viewport=st),b.toneMapping=ct}function Wt(T,te,ye){const G=te.isScene===!0?te.overrideMaterial:null;for(let B=0,de=T.length;B<de;B++){const Fe=T[B],Ge=Fe.object,$e=Fe.geometry,at=Fe.group;let ct=Fe.material;ct.allowOverride===!0&&G!==null&&(ct=G),Ge.layers.test(ye.layers)&&Jt(Ge,te,ye,$e,ct,at)}}function Jt(T,te,ye,G,B,de){T.onBeforeRender(b,te,ye,G,B,de),T.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(b,te,ye,G,T,de),B.transparent===!0&&B.side===Fn&&B.forceSinglePass===!1?(B.side=On,B.needsUpdate=!0,b.renderBufferDirect(ye,te,G,B,T,de),B.side=Ji,B.needsUpdate=!0,b.renderBufferDirect(ye,te,G,B,T,de),B.side=Fn):b.renderBufferDirect(ye,te,G,B,T,de),T.onAfterRender(b,te,ye,G,B,de)}function fn(T,te,ye){te.isScene!==!0&&(te=Ye);const G=Xe.get(T),B=m.state.lights,de=m.state.shadowsArray,Fe=B.state.version,Ge=oe.getParameters(T,B.state,de,te,ye),$e=oe.getProgramCacheKey(Ge);let at=G.programs;G.environment=T.isMeshStandardMaterial?te.environment:null,G.fog=te.fog,G.envMap=(T.isMeshStandardMaterial?Oe:Le).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?te.environmentRotation:T.envMapRotation,at===void 0&&(T.addEventListener("dispose",fe),at=new Map,G.programs=at);let ct=at.get($e);if(ct!==void 0){if(G.currentProgram===ct&&G.lightsStateVersion===Fe)return an(T,Ge),ct}else Ge.uniforms=oe.getUniforms(T),T.onBeforeCompile(Ge,b),ct=oe.acquireProgram(Ge,$e),at.set($e,ct),G.uniforms=Ge.uniforms;const st=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(st.clippingPlanes=Ve.uniform),an(T,Ge),G.needsLights=En(T),G.lightsStateVersion=Fe,G.needsLights&&(st.ambientLightColor.value=B.state.ambient,st.lightProbe.value=B.state.probe,st.directionalLights.value=B.state.directional,st.directionalLightShadows.value=B.state.directionalShadow,st.spotLights.value=B.state.spot,st.spotLightShadows.value=B.state.spotShadow,st.rectAreaLights.value=B.state.rectArea,st.ltc_1.value=B.state.rectAreaLTC1,st.ltc_2.value=B.state.rectAreaLTC2,st.pointLights.value=B.state.point,st.pointLightShadows.value=B.state.pointShadow,st.hemisphereLights.value=B.state.hemi,st.directionalShadowMap.value=B.state.directionalShadowMap,st.directionalShadowMatrix.value=B.state.directionalShadowMatrix,st.spotShadowMap.value=B.state.spotShadowMap,st.spotLightMatrix.value=B.state.spotLightMatrix,st.spotLightMap.value=B.state.spotLightMap,st.pointShadowMap.value=B.state.pointShadowMap,st.pointShadowMatrix.value=B.state.pointShadowMatrix),G.currentProgram=ct,G.uniformsList=null,ct}function Pn(T){if(T.uniformsList===null){const te=T.currentProgram.getUniforms();T.uniformsList=fa.seqWithValue(te.seq,T.uniforms)}return T.uniformsList}function an(T,te){const ye=Xe.get(T);ye.outputColorSpace=te.outputColorSpace,ye.batching=te.batching,ye.batchingColor=te.batchingColor,ye.instancing=te.instancing,ye.instancingColor=te.instancingColor,ye.instancingMorph=te.instancingMorph,ye.skinning=te.skinning,ye.morphTargets=te.morphTargets,ye.morphNormals=te.morphNormals,ye.morphColors=te.morphColors,ye.morphTargetsCount=te.morphTargetsCount,ye.numClippingPlanes=te.numClippingPlanes,ye.numIntersection=te.numClipIntersection,ye.vertexAlphas=te.vertexAlphas,ye.vertexTangents=te.vertexTangents,ye.toneMapping=te.toneMapping}function bn(T,te,ye,G,B){te.isScene!==!0&&(te=Ye),ce.resetTextureUnits();const de=te.fog,Fe=G.isMeshStandardMaterial?te.environment:null,Ge=I===null?b.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:kn,$e=(G.isMeshStandardMaterial?Oe:Le).get(G.envMap||Fe),at=G.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,ct=!!ye.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),st=!!ye.morphAttributes.position,xt=!!ye.morphAttributes.normal,yt=!!ye.morphAttributes.color;let Dt=Ki;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Dt=b.toneMapping);const Ut=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,St=Ut!==void 0?Ut.length:0,ft=Xe.get(G),Ot=m.state.lights;if(ve===!0&&(ne===!0||T!==y)){const Ae=T===y&&G.id===M;Ve.setState(G,T,Ae)}let Ct=!1;G.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==Ot.state.version||ft.outputColorSpace!==Ge||B.isBatchedMesh&&ft.batching===!1||!B.isBatchedMesh&&ft.batching===!0||B.isBatchedMesh&&ft.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&ft.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&ft.instancing===!1||!B.isInstancedMesh&&ft.instancing===!0||B.isSkinnedMesh&&ft.skinning===!1||!B.isSkinnedMesh&&ft.skinning===!0||B.isInstancedMesh&&ft.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ft.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ft.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ft.instancingMorph===!1&&B.morphTexture!==null||ft.envMap!==$e||G.fog===!0&&ft.fog!==de||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==Ve.numPlanes||ft.numIntersection!==Ve.numIntersection)||ft.vertexAlphas!==at||ft.vertexTangents!==ct||ft.morphTargets!==st||ft.morphNormals!==xt||ft.morphColors!==yt||ft.toneMapping!==Dt||ft.morphTargetsCount!==St)&&(Ct=!0):(Ct=!0,ft.__version=G.version);let R=ft.currentProgram;Ct===!0&&(R=fn(G,te,B));let N=!1,X=!1,K=!1;const V=R.getUniforms(),re=ft.uniforms;if(be.useProgram(R.program)&&(N=!0,X=!0,K=!0),G.id!==M&&(M=G.id,X=!0),N||y!==T){be.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),V.setValue(D,"projectionMatrix",T.projectionMatrix),V.setValue(D,"viewMatrix",T.matrixWorldInverse);const $=V.map.cameraPosition;$!==void 0&&$.setValue(D,ze.setFromMatrixPosition(T.matrixWorld)),Se.logarithmicDepthBuffer&&V.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&V.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,X=!0,K=!0)}if(B.isSkinnedMesh){V.setOptional(D,B,"bindMatrix"),V.setOptional(D,B,"bindMatrixInverse");const Ae=B.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),V.setValue(D,"boneTexture",Ae.boneTexture,ce))}B.isBatchedMesh&&(V.setOptional(D,B,"batchingTexture"),V.setValue(D,"batchingTexture",B._matricesTexture,ce),V.setOptional(D,B,"batchingIdTexture"),V.setValue(D,"batchingIdTexture",B._indirectTexture,ce),V.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&V.setValue(D,"batchingColorTexture",B._colorsTexture,ce));const pe=ye.morphAttributes;if((pe.position!==void 0||pe.normal!==void 0||pe.color!==void 0)&&ge.update(B,ye,R),(X||ft.receiveShadow!==B.receiveShadow)&&(ft.receiveShadow=B.receiveShadow,V.setValue(D,"receiveShadow",B.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(re.envMap.value=$e,re.flipEnvMap.value=$e.isCubeTexture&&$e.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&te.environment!==null&&(re.envMapIntensity.value=te.environmentIntensity),X&&(V.setValue(D,"toneMappingExposure",b.toneMappingExposure),ft.needsLights&&xn(re,K),de&&G.fog===!0&&_e.refreshFogUniforms(re,de),_e.refreshMaterialUniforms(re,G,H,se,m.state.transmissionRenderTarget[T.id]),fa.upload(D,Pn(ft),re,ce)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(fa.upload(D,Pn(ft),re,ce),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&V.setValue(D,"center",B.center),V.setValue(D,"modelViewMatrix",B.modelViewMatrix),V.setValue(D,"normalMatrix",B.normalMatrix),V.setValue(D,"modelMatrix",B.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Ae=G.uniformsGroups;for(let $=0,Ie=Ae.length;$<Ie;$++){const Ze=Ae[$];W.update(Ze,R),W.bind(Ze,R)}}return R}function xn(T,te){T.ambientLightColor.needsUpdate=te,T.lightProbe.needsUpdate=te,T.directionalLights.needsUpdate=te,T.directionalLightShadows.needsUpdate=te,T.pointLights.needsUpdate=te,T.pointLightShadows.needsUpdate=te,T.spotLights.needsUpdate=te,T.spotLightShadows.needsUpdate=te,T.rectAreaLights.needsUpdate=te,T.hemisphereLights.needsUpdate=te}function En(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,te,ye){const G=Xe.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Xe.get(T.texture).__webglTexture=te,Xe.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:ye,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,te){const ye=Xe.get(T);ye.__webglFramebuffer=te,ye.__useDefaultFramebuffer=te===void 0};const zn=D.createFramebuffer();this.setRenderTarget=function(T,te=0,ye=0){I=T,E=te,A=ye;let G=!0,B=null,de=!1,Fe=!1;if(T){const $e=Xe.get(T);if($e.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(D.FRAMEBUFFER,null),G=!1;else if($e.__webglFramebuffer===void 0)ce.setupRenderTarget(T);else if($e.__hasExternalTextures)ce.rebindTextures(T,Xe.get(T.texture).__webglTexture,Xe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const st=T.depthTexture;if($e.__boundDepthTexture!==st){if(st!==null&&Xe.has(st)&&(T.width!==st.image.width||T.height!==st.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(T)}}const at=T.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Fe=!0);const ct=Xe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ct[te])?B=ct[te][ye]:B=ct[te],de=!0):T.samples>0&&ce.useMultisampledRTT(T)===!1?B=Xe.get(T).__webglMultisampledFramebuffer:Array.isArray(ct)?B=ct[ye]:B=ct,P.copy(T.viewport),k.copy(T.scissor),O=T.scissorTest}else P.copy(ie).multiplyScalar(H).floor(),k.copy(Ee).multiplyScalar(H).floor(),O=J;if(ye!==0&&(B=zn),be.bindFramebuffer(D.FRAMEBUFFER,B)&&G&&be.drawBuffers(T,B),be.viewport(P),be.scissor(k),be.setScissorTest(O),de){const $e=Xe.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+te,$e.__webglTexture,ye)}else if(Fe){const $e=te;for(let at=0;at<T.textures.length;at++){const ct=Xe.get(T.textures[at]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+at,ct.__webglTexture,ye,$e)}}else if(T!==null&&ye!==0){const $e=Xe.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$e.__webglTexture,ye)}M=-1},this.readRenderTargetPixels=function(T,te,ye,G,B,de,Fe,Ge=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $e=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&($e=$e[Fe]),$e){be.bindFramebuffer(D.FRAMEBUFFER,$e);try{const at=T.textures[Ge],ct=at.format,st=at.type;if(!Se.textureFormatReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}te>=0&&te<=T.width-G&&ye>=0&&ye<=T.height-B&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ge),D.readPixels(te,ye,G,B,De.convert(ct),De.convert(st),de))}finally{const at=I!==null?Xe.get(I).__webglFramebuffer:null;be.bindFramebuffer(D.FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(T,te,ye,G,B,de,Fe,Ge=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $e=Xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Fe!==void 0&&($e=$e[Fe]),$e)if(te>=0&&te<=T.width-G&&ye>=0&&ye<=T.height-B){be.bindFramebuffer(D.FRAMEBUFFER,$e);const at=T.textures[Ge],ct=at.format,st=at.type;if(!Se.textureFormatReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const xt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,xt),D.bufferData(D.PIXEL_PACK_BUFFER,de.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ge),D.readPixels(te,ye,G,B,De.convert(ct),De.convert(st),0);const yt=I!==null?Xe.get(I).__webglFramebuffer:null;be.bindFramebuffer(D.FRAMEBUFFER,yt);const Dt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await qm(D,Dt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,xt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,de),D.deleteBuffer(xt),D.deleteSync(Dt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,te=null,ye=0){const G=Math.pow(2,-ye),B=Math.floor(T.image.width*G),de=Math.floor(T.image.height*G),Fe=te!==null?te.x:0,Ge=te!==null?te.y:0;ce.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,ye,0,0,Fe,Ge,B,de),be.unbindTexture()};const Hn=D.createFramebuffer(),ri=D.createFramebuffer();this.copyTextureToTexture=function(T,te,ye=null,G=null,B=0,de=null){de===null&&(B!==0?(co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=B,B=0):de=0);let Fe,Ge,$e,at,ct,st,xt,yt,Dt;const Ut=T.isCompressedTexture?T.mipmaps[de]:T.image;if(ye!==null)Fe=ye.max.x-ye.min.x,Ge=ye.max.y-ye.min.y,$e=ye.isBox3?ye.max.z-ye.min.z:1,at=ye.min.x,ct=ye.min.y,st=ye.isBox3?ye.min.z:0;else{const pe=Math.pow(2,-B);Fe=Math.floor(Ut.width*pe),Ge=Math.floor(Ut.height*pe),T.isDataArrayTexture?$e=Ut.depth:T.isData3DTexture?$e=Math.floor(Ut.depth*pe):$e=1,at=0,ct=0,st=0}G!==null?(xt=G.x,yt=G.y,Dt=G.z):(xt=0,yt=0,Dt=0);const St=De.convert(te.format),ft=De.convert(te.type);let Ot;te.isData3DTexture?(ce.setTexture3D(te,0),Ot=D.TEXTURE_3D):te.isDataArrayTexture||te.isCompressedArrayTexture?(ce.setTexture2DArray(te,0),Ot=D.TEXTURE_2D_ARRAY):(ce.setTexture2D(te,0),Ot=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,te.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,te.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,te.unpackAlignment);const Ct=D.getParameter(D.UNPACK_ROW_LENGTH),R=D.getParameter(D.UNPACK_IMAGE_HEIGHT),N=D.getParameter(D.UNPACK_SKIP_PIXELS),X=D.getParameter(D.UNPACK_SKIP_ROWS),K=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ut.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ut.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,at),D.pixelStorei(D.UNPACK_SKIP_ROWS,ct),D.pixelStorei(D.UNPACK_SKIP_IMAGES,st);const V=T.isDataArrayTexture||T.isData3DTexture,re=te.isDataArrayTexture||te.isData3DTexture;if(T.isDepthTexture){const pe=Xe.get(T),Ae=Xe.get(te),$=Xe.get(pe.__renderTarget),Ie=Xe.get(Ae.__renderTarget);be.bindFramebuffer(D.READ_FRAMEBUFFER,$.__webglFramebuffer),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ze=0;Ze<$e;Ze++)V&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xe.get(T).__webglTexture,B,st+Ze),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xe.get(te).__webglTexture,de,Dt+Ze)),D.blitFramebuffer(at,ct,Fe,Ge,xt,yt,Fe,Ge,D.DEPTH_BUFFER_BIT,D.NEAREST);be.bindFramebuffer(D.READ_FRAMEBUFFER,null),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||T.isRenderTargetTexture||Xe.has(T)){const pe=Xe.get(T),Ae=Xe.get(te);be.bindFramebuffer(D.READ_FRAMEBUFFER,Hn),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,ri);for(let $=0;$<$e;$++)V?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pe.__webglTexture,B,st+$):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pe.__webglTexture,B),re?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ae.__webglTexture,de,Dt+$):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ae.__webglTexture,de),B!==0?D.blitFramebuffer(at,ct,Fe,Ge,xt,yt,Fe,Ge,D.COLOR_BUFFER_BIT,D.NEAREST):re?D.copyTexSubImage3D(Ot,de,xt,yt,Dt+$,at,ct,Fe,Ge):D.copyTexSubImage2D(Ot,de,xt,yt,at,ct,Fe,Ge);be.bindFramebuffer(D.READ_FRAMEBUFFER,null),be.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else re?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ot,de,xt,yt,Dt,Fe,Ge,$e,St,ft,Ut.data):te.isCompressedArrayTexture?D.compressedTexSubImage3D(Ot,de,xt,yt,Dt,Fe,Ge,$e,St,Ut.data):D.texSubImage3D(Ot,de,xt,yt,Dt,Fe,Ge,$e,St,ft,Ut):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,de,xt,yt,Fe,Ge,St,ft,Ut.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,de,xt,yt,Ut.width,Ut.height,St,Ut.data):D.texSubImage2D(D.TEXTURE_2D,de,xt,yt,Fe,Ge,St,ft,Ut);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ct),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,R),D.pixelStorei(D.UNPACK_SKIP_PIXELS,N),D.pixelStorei(D.UNPACK_SKIP_ROWS,X),D.pixelStorei(D.UNPACK_SKIP_IMAGES,K),de===0&&te.generateMipmaps&&D.generateMipmap(Ot),be.unbindTexture()},this.initRenderTarget=function(T){Xe.get(T).__webglFramebuffer===void 0&&ce.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?ce.setTextureCube(T,0):T.isData3DTexture?ce.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ce.setTexture2DArray(T,0):ce.setTexture2D(T,0),be.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,be.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}}function by(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new Yt;let l=0;for(let u=0;u<s.length;++u){const h=s[u];let d=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,u),l+=f}}if(t){let u=0;const h=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let p=0;p<f.count;++p)h.push(f.getX(p)+u);u+=s[d].attributes.position.count}c.setIndex(h)}for(const u in r){const h=Hh(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let v=0;v<o[u].length;++v)f.push(o[u][v][d]);const p=Hh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(p)}}return c}function Hh(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const u=s[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=u.gpuType),i!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}const o=new e(r),a=new sn(o,t,n);let c=0;for(let l=0;l<s.length;++l){const u=s[l];if(u.isInterleavedBufferAttribute){const h=c/t;for(let d=0,f=u.count;d<f;d++)for(let p=0;p<t;p++){const v=u.getComponent(d,p);a.setComponent(d+h,p,v)}}else o.set(u.array,c);c+=u.count*t}return i!==void 0&&(a.gpuType=i),a}function Gh(s,e){if(e===bm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===El||e===Df){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===El)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class xy extends Er{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sy(t)}),this.register(function(t){return new Ey(t)}),this.register(function(t){return new ky(t)}),this.register(function(t){return new Uy(t)}),this.register(function(t){return new Ny(t)}),this.register(function(t){return new Ay(t)}),this.register(function(t){return new Ry(t)}),this.register(function(t){return new Cy(t)}),this.register(function(t){return new Py(t)}),this.register(function(t){return new wy(t)}),this.register(function(t){return new Iy(t)}),this.register(function(t){return new Ty(t)}),this.register(function(t){return new Dy(t)}),this.register(function(t){return new Ly(t)}),this.register(function(t){return new yy(t)}),this.register(function(t){return new Fy(t)}),this.register(function(t){return new Oy(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Qr.extractUrlBase(e);o=Qr.resolveURL(l,this.path)}else o=Qr.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new yd(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Cd){try{o[Pt.KHR_BINARY_GLTF]=new zy(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new Qy(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Pt.KHR_MATERIALS_UNLIT:o[h]=new My;break;case Pt.KHR_DRACO_MESH_COMPRESSION:o[h]=new By(r,this.dracoLoader);break;case Pt.KHR_TEXTURE_TRANSFORM:o[h]=new Hy;break;case Pt.KHR_MESH_QUANTIZATION:o[h]=new Gy;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function _y(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class yy{constructor(e){this.parser=e,this.name=Pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const u=new it(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],kn);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new wd(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Md(u),l.distance=h;break;case"spot":l=new vg(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),yi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class My{constructor(){this.name=Pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Dn}extendParams(e,t,n){const i=[];e.color=new it(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],kn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,cn))}return Promise.all(i)}}class wy{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Sy{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Je(a,a)}return Promise.all(r)}}class Ey{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Li}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Ty{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Ay{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new it(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],kn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,cn)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Ry{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Cy{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new it().setRGB(a[0],a[1],a[2],kn),Promise.all(r)}}class Py{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Li}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Iy{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new it().setRGB(a[0],a[1],a[2],kn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,cn)),Promise.all(r)}}class Ly{constructor(e){this.parser=e,this.name=Pt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Dy{constructor(e){this.parser=e,this.name=Pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class ky{constructor(e){this.parser=e,this.name=Pt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Uy{constructor(e){this.parser=e,this.name=Pt.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class Ny{constructor(e){this.parser=e,this.name=Pt.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}}class Fy{constructor(e){this.name=Pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}}class Oy{constructor(e){this.name=Pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==ei.TRIANGLES&&l.mode!==ei.TRIANGLE_STRIP&&l.mode!==ei.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(const p of h){const v=new mt,g=new L,m=new vt,_=new L(1,1,1),x=new Jf(p.geometry,p.material,d);for(let b=0;b<d;b++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,b),c.SCALE&&_.fromBufferAttribute(c.SCALE,b),x.setMatrixAt(b,v.compose(g,m,_));for(const b in c)if(b==="_COLOR_0"){const S=c[b];x.instanceColor=new cs(S.array,S.itemSize,S.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&p.geometry.setAttribute(b,c[b]);rn.prototype.copy.call(x,p),this.parser.assignFinalMaterial(x),f.push(x)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const Cd="glTF",Br=12,Vh={JSON:1313821514,BIN:5130562};class zy{constructor(e){this.name=Pt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Br),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Cd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Br,r=new DataView(e,Br);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Vh.JSON){const l=new Uint8Array(e,Br+o,a);this.content=n.decode(l)}else if(c===Vh.BIN){const l=Br+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class By{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const u in o){const h=Ll[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=Ll[u]||u.toLowerCase();if(o[u]!==void 0){const d=n.accessors[e.attributes[u]],f=fr[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(const p in f.attributes){const v=f.attributes[p],g=c[p];g!==void 0&&(v.normalized=g)}h(f)},a,l,kn,d)})})}}class Hy{constructor(){this.name=Pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Gy{constructor(){this.name=Pt.KHR_MESH_QUANTIZATION}}class Pd extends go{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,p=e*l,v=p-l,g=-2*f+3*d,m=f-d,_=1-g,x=m-d+h;for(let b=0;b!==a;b++){const S=o[v+b+a],E=o[v+b+c]*u,A=o[p+b+a],I=o[p+b]*u;r[b]=_*S+x*E+g*A+m*I}return r}}const Vy=new vt;class Wy extends Pd{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Vy.fromArray(r).normalize().toArray(r),r}}const ei={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},fr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wh={9728:Sn,9729:ln,9984:Sf,9985:aa,9986:jr,9987:Si},jh={33071:Wi,33648:ga,10497:Ai},wc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ll={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},os={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},jy={CUBICSPLINE:void 0,LINEAR:oo,STEP:ro},Sc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Xy(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ft({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ji})),s.DefaultMaterial}function xs(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function yi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function qy(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,u=e.length;l<u;l++){const h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Ky(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yy(s){let e;const t=s.extensions&&s.extensions[Pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ec(t.attributes):e=s.indices+":"+Ec(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ec(s.targets[n]);return e}function Ec(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Dl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Jy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Zy=new mt;class Qy{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _y,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new vo(this.options.manager):this.textureLoader=new yg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return xs(r,a,i),yi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,u]of o.children.entries())r(u,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Pt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Qr.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=wc[i.type],a=fr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new sn(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=wc[i.type],l=fr[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0;let v,g;if(f&&f!==h){const m=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let x=t.cache.get(_);x||(v=new l(a,m*f,i.count*f/u),x=new qf(v,f/u),t.cache.add(_,x)),g=new lo(x,c,d%f/u,p)}else a===null?v=new l(i.count*c):v=new l(a,d,i.count*c),g=new sn(v,c,p);if(i.sparse!==void 0){const m=wc.SCALAR,_=fr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,b=i.sparse.values.byteOffset||0,S=new _(o[1],x,i.sparse.count*m),E=new l(o[2],b,i.sparse.count*c);a!==null&&(g=new sn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,I=S.length;A<I;A++){const M=S[A];if(g.setX(M,E[A*c]),c>=2&&g.setY(M,E[A*c+1]),c>=3&&g.setZ(M,E[A*c+2]),c>=4&&g.setW(M,E[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Wh[d.magFilter]||ln,u.minFilter=Wh[d.minFilter]||Si,u.wrapS=jh[d.wrapS]||Ai,u.wrapT=jh[d.wrapT]||Ai,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Sn&&u.minFilter!==ln,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;const d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let p=d;t.isImageBitmapLoader===!0&&(p=function(v){const g=new un(v);g.needsUpdate=!0,d(g)}),t.load(Qr.resolveURL(h,r.path),p,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),yi(h,o),h.userData.mimeType=o.mimeType||Jy(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Pt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[Pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Qf,fi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new tu,fi.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ft}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[Pt.KHR_MATERIALS_UNLIT]){const h=i[Pt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new it(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],kn),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,cn)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Fn);const u=r.alphaMode||Sc.OPAQUE;if(u===Sc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Sc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Dn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Je(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Dn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Dn){const h=r.emissiveFactor;a.emissive=new it().setRGB(h[0],h[1],h[2],kn)}return r.emissiveTexture!==void 0&&o!==Dn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,cn)),Promise.all(l).then(function(){const h=new o(a);return r.name&&(h.name=r.name),yi(h,r),t.associations.set(h,{materials:e}),r.extensions&&xs(i,h,r),h})}createUniqueName(e){const t=Ht.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Xh(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],u=Yy(l),h=i[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[Pt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Xh(new Yt,l,t),i[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const u=o[c].material===void 0?Xy(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,p=u.length;f<p;f++){const v=u[f],g=o[f];let m;const _=l[f];if(g.mode===ei.TRIANGLES||g.mode===ei.TRIANGLE_STRIP||g.mode===ei.TRIANGLE_FAN||g.mode===void 0)m=r.isSkinnedMesh===!0?new v0(v,_):new ht(v,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),g.mode===ei.TRIANGLE_STRIP?m.geometry=Gh(m.geometry,Df):g.mode===ei.TRIANGLE_FAN&&(m.geometry=Gh(m.geometry,El));else if(g.mode===ei.LINES)m=new Zf(v,_);else if(g.mode===ei.LINE_STRIP)m=new Ta(v,_);else if(g.mode===ei.LINE_LOOP)m=new w0(v,_);else if(g.mode===ei.POINTS)m=new S0(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&Ky(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),yi(m,r),g.extensions&&xs(i,m,g),t.assignFinalMaterial(m),h.push(m)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&xs(i,h[0],r),h[0];const d=new Gt;r.extensions&&xs(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Rn(gt.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Pa(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),yi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,u=o.length;l<u;l++){const h=o[l];if(h){a.push(h);const d=new mt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new $l(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){const f=i.channels[h],p=i.samplers[f.sampler],v=f.target,g=v.node,m=i.parameters!==void 0?i.parameters[p.input]:p.input,_=i.parameters!==void 0?i.parameters[p.output]:p.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",_)),l.push(p),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],p=h[2],v=h[3],g=h[4],m=[];for(let x=0,b=d.length;x<b;x++){const S=d[x],E=f[x],A=p[x],I=v[x],M=g[x];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();const y=n._createAnimationTracks(S,E,A,I,M);if(y)for(let P=0;P<y.length;P++)m.push(y[P])}const _=new po(r,void 0,m);return yi(_,i),_})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Zy)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new Yf:l.length>1?u=new Gt:l.length===1?u=l[0]:u=new rn,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),yi(u,r),r.extensions&&xs(n,u,r),r.matrix!==void 0){const h=new mt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){const h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Gt;n.name&&(r.name=i.createUniqueName(n.name)),yi(r,n),n.extensions&&xs(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[d,f]of i.associations)(d instanceof fi||d instanceof un)&&h.set(d,f);return u.traverse(d=>{const f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];os[r.path]===os.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(os[r.path]){case os.weights:l=yr;break;case os.rotation:l=Ps;break;case os.translation:case os.scale:l=Is;break;default:switch(n.itemSize){case 1:l=yr;break;case 2:case 3:default:l=Is;break}break}const u=i.interpolation!==void 0?jy[i.interpolation]:oo,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const p=new l(c[d]+"."+os[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Dl(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Ps?Wy:Pd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function $y(s,e,t){const n=e.attributes,i=new si;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),a.normalized){const u=Dl(fr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new L,c=new L;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const v=Dl(fr[d.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Pi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Xh(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Ll[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return kt.workingColorSpace!==kn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${kt.workingColorSpace}" not supported.`),yi(s,e),$y(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?qy(s,e.targets,t):s})}var e1=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?a(e):a(s),r,o=WebAssembly.instantiate(i,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function a(m){for(var _=new Uint8Array(m.length),x=0;x<m.length;++x){var b=m.charCodeAt(x);_[x]=b>96?b-97:b>64?b-39:b+4}for(var S=0,x=0;x<m.length;++x)_[S++]=_[x]<60?n[_[x]]:(_[x]-60)*64+_[++x];return _.buffer.slice(0,S)}function c(m,_,x,b,S,E,A){var I=m.exports.sbrk,M=b+3&-4,y=I(M*S),P=I(E.length),k=new Uint8Array(m.exports.memory.buffer);k.set(E,P);var O=_(y,b,S,P,E.length);if(O==0&&A&&A(y,M,S),x.set(k.subarray(y,y+b*S)),I(y-I(0)),O!=0)throw new Error("Malformed buffer data: "+O)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function f(m){var _={object:new Worker(m),pending:0,requests:{}};return _.object.onmessage=function(x){var b=x.data;_.pending-=b.count,_.requests[b.id][b.action](b.value),delete _.requests[b.id]},_}function p(m){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),x=new Blob([_],{type:"text/javascript"}),b=URL.createObjectURL(x),S=h.length;S<m;++S)h[S]=f(b);for(var S=m;S<h.length;++S)h[S].object.postMessage({});h.length=m,URL.revokeObjectURL(b)}function v(m,_,x,b,S){for(var E=h[0],A=1;A<h.length;++A)h[A].pending<E.pending&&(E=h[A]);return new Promise(function(I,M){var y=new Uint8Array(x),P=++d;E.pending+=m,E.requests[P]={resolve:I,reject:M},E.object.postMessage({id:P,count:m,size:_,source:y,mode:b,filter:S},[y.buffer])})}function g(m){var _=m.data;if(!_.id)return self.close();self.ready.then(function(x){try{var b=new Uint8Array(_.count*_.size);c(x,x.exports[_.mode],b,_.count,_.size,_.source,x.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:b},[b.buffer])}catch(S){self.postMessage({id:_.id,count:_.count,action:"reject",value:S})}})}return{ready:o,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,_,x,b,S){c(r,r.exports.meshopt_decodeVertexBuffer,m,_,x,b,r.exports[l[S]])},decodeIndexBuffer:function(m,_,x,b){c(r,r.exports.meshopt_decodeIndexBuffer,m,_,x,b)},decodeIndexSequence:function(m,_,x,b){c(r,r.exports.meshopt_decodeIndexSequence,m,_,x,b)},decodeGltfBuffer:function(m,_,x,b,S,E){c(r,r.exports[u[S]],m,_,x,b,r.exports[l[E]])},decodeGltfBufferAsync:function(m,_,x,b,S){return h.length>0?v(m,_,x,u[b],l[S]):o.then(function(){var E=new Uint8Array(m*_);return c(r,r.exports[u[b]],E,m,_,x,r.exports[l[S]]),E})}}})();function t1(s,e,t,n=!0,i){const r=new Dn({map:s,toneMapped:!1});return r.customProgramCacheKey=()=>i?"shop-tile":n?"shop-window":"shop-display",r.onBeforeCompile=o=>{o.uniforms.shopTint={value:new it(e)},o.uniforms.shopDepth={value:t},i&&(o.uniforms.shopCrop={value:i}),o.vertexShader=`varying vec3 shopRay;
`+o.vertexShader.replace("#include <project_vertex>",`
      #include <project_vertex>
      vec3 ray = (modelMatrix * vec4(transformed, 1.0)).xyz - cameraPosition;
      vec3 right = modelMatrix[0].xyz, up = modelMatrix[1].xyz;
      shopRay = vec3(dot(ray,right)/dot(right,right), dot(ray,up)/dot(up,up), -dot(ray,modelMatrix[2].xyz));
    `),o.fragmentShader=(i?`uniform vec4 shopCrop;
`:"")+`varying vec3 shopRay;
uniform vec3 shopTint;
uniform float shopDepth;
`+o.fragmentShader.replace("#include <map_fragment>",`
      vec2 uv = vMapUv;
      vec2 slope = shopRay.xy / max(shopRay.z,0.001);
      vec2 ends = mix(uv, 1.0 - uv, step(vec2(0.0), slope)) / max(abs(slope), vec2(0.0001));
      float d = min(shopDepth,min(ends.x,ends.y));
      vec2 at = uv + slope * d;
      vec2 wallUV = vec2(ends.x < min(ends.y,shopDepth) ? 0.5 * d / shopDepth : at.x, at.y);
      ${i?"wallUV = shopCrop.xy + shopCrop.zw * clamp(wallUV,0.004,0.996);":""}
      vec3 shop = texture2D(map, clamp(wallUV,0.003,0.997)).rgb;
      if (ends.y < min(ends.x,shopDepth)) {
        vec2 tile = fract(vec2(at.x * 5.0, d * 1.7));
        if (at.y > 0.5) {
          float tube = (1.0-smoothstep(0.3,0.34,abs(tile.x-0.5))) * (1.0-smoothstep(0.04,0.08,abs(tile.y-0.5)));
          shop = shopTint * (0.53 + 2.6 * tube);
        } else {
          shop = shopTint * (0.16 + 0.09 * step(0.03,min(tile.x,tile.y)));
        }
      } else if (ends.x < shopDepth) shop *= 0.68;
      vec2 counter = uv + slope * 0.46;
      if (${n?"true":"false"} && d > 0.46 && counter.y < 0.35 && counter.x < 0.72) {
        shop = mix(vec3(0.105,0.05,0.029) * (0.82 + 0.18 * cos(122.0*counter.x)), shopTint * 0.52, step(0.315,counter.y));
      }
      float glare = pow(1.0 - clamp(shopRay.z / length(shopRay),0.0,1.0), 3.0);
      // The deep frame shades the glass perimeter. A cool sky reflection moves with the eye.
      vec2 inset = min(uv, 1.0 - uv);
      float seal = smoothstep(0.0,0.049,min(inset.x*1.65,inset.y));
      float sky = smoothstep(0.12,0.95,uv.y - 0.24*slope.y + 0.05*slope.x);
      vec3 reflection = mix(vec3(.016,.023,.036),vec3(.09,.145,.22),sky);
      diffuseColor.rgb *= mix(shop * (.51+.49*seal),reflection,.095+.49*glare);
    `)},r}const n1=`
uniform vec4 roomSize;
#ifdef DISTRICT_ROOM
uniform sampler2D roomArt;
#endif
float roomRect(vec2 p, vec2 centre, vec2 halfSize) {
  vec2 d = abs(p - centre) - halfSize;
  return 1.0 - smoothstep(-0.009, 0.009, max(d.x, d.y));
}
vec3 roomLight(vec2 tile, vec3 ray) {
  vec2 uv = fract(tile);
  vec2 slope = vec2(dot(ray.xz, vec2(roomSize.w,-roomSize.z)), ray.y) /
    (max(abs(dot(ray.xz,roomSize.zw)), 0.001) * roomSize.xy);
  vec2 edge = mix(uv, 1.0 - uv, step(vec2(0.0), slope)) / max(abs(slope), vec2(0.0001));
  #ifdef DISTRICT_ROOM
  // Keep the side returns in the same room and away from the adjacent atlas cell.
  float travel = min(.86, min(edge.x,edge.y));
  vec2 back = uv + travel*slope;
  float cell = mod(floor(tile.x)+floor(tile.y),2.0);
  vec2 picture = vec2((cell+clamp(back.x,.018,.982))*.5,clamp(back.y,.018,.982));
  vec3 room = texture2D(roomArt,picture).rgb;
  return room * vec3(1.45,1.8,2.1)*mix(.32,1.,smoothstep(.0,.86,travel));
  #else
  float depth = min(3.2, min(edge.x, edge.y));
  vec2 hit = uv + slope * depth;
  bool side = edge.x < min(edge.y, 3.2);
  bool horizontal = edge.y < min(edge.x, 3.2);
  vec2 wall = vec2(side ? depth / 3.2 : hit.x, hit.y);
  float variant = fract(dot(floor(tile), vec2(0.63, 0.37)) + 0.23);
  if (variant < 0.5) wall.x = 1.0 - wall.x;
  vec3 colour = vec3(0.81,0.72,0.62) * (0.32 + 0.65 * wall.y);
  if (horizontal) {
    vec2 ceiling = vec2(hit.x, depth / 3.2);
    colour = vec3(0.18,0.11,0.075);
    if (hit.y > 0.5) {
      float glow = length(ceiling - vec2(0.5, 0.51));
      colour = vec3(0.51,0.46,0.41) + vec3(1.0,0.91,0.73) * (0.5 * exp(-5.0 * glow) + 1.5 * (1.0 - smoothstep(0.11,0.13,glow)));
    }
  } else {
    // Dark timber rails and a framed print stay fixed to the wall as the eye moves.
    colour *= 1.0 - 0.68 * step(0.95, wall.y);
    colour *= 1.0 - 0.73 * roomRect(wall, vec2(0.65,0.62), vec2(0.17,0.135));
    colour = mix(colour, vec3(0.64,0.61,0.49), roomRect(wall, vec2(0.65,0.62), vec2(0.15,0.119)));
    colour *= 1.0 - 0.68 * roomRect(wall, vec2(0.65,0.59), vec2(0.11,0.042));
    vec2 shelf = wall - vec2(0.21,0.0);
    if (abs(shelf.x) < 0.18 && wall.y < 0.76) {
      float books = fract(floor(wall.x * 32.0) * 0.74 + floor(wall.y * 8.0) * 0.2);
      colour = vec3(0.11,0.065,0.045) + vec3(0.26,0.21,0.17) * books * step(0.23,fract(wall.y * 8.0));
    }
    if (side) colour *= 0.76;
  }
  // The pendant is halfway into the room and moves independently of the back wall.
  if (depth > 1.35) {
    vec2 light = uv + slope * 1.35 - vec2(0.41 + 0.21 * variant,0.77);
    colour *= 1.0 - 0.9 * roomRect(light, vec2(0.0,0.14), vec2(0.006,0.12));
    colour = mix(colour, vec3(1.65,1.39,1.04), roomRect(light, vec2(0.0), vec2(0.105 - light.y * 0.65,0.047)));
  }
  float curtain = smoothstep(0.245,0.26,abs(uv.x - 0.5) + 0.14 * variant);
  return mix(colour, vec3(0.26,0.21,0.19) * (0.9 + 0.23 * cos(uv.x * 194.0)), curtain);
  #endif
}
`;function Id(s,e){const t=s.userData.detailNormal;t&&(e.uniforms.detailNormal={value:t},e.fragmentShader=`uniform sampler2D detailNormal;
`+e.fragmentShader.replace("#include <normal_fragment_maps>",`
#if defined(USE_NORMALMAP_TANGENTSPACE) && defined(USE_MAP)
  // Reoriented normal mapping rotates the fine grain onto the baked surface.
  vec3 baseN = texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0;
  baseN.xy *= normalScale;
  baseN = normalize(baseN) + vec3(0.,0.,1.);
  vec3 grainN = (texture2D(detailNormal, vMapUv).xyz * 2.0 - 1.0) * vec3(-1.,-1.,1.);
  vec3 combinedN = baseN * dot(baseN,grainN) - grainN * baseN.z;
  normal = normalize(tbn * combinedN);
#else
  #include <normal_fragment_maps>
#endif`))}const Ld=new WeakMap;function AM(s,e){Ld.set(s,e)}const Dd=`
uniform sampler2D keyMap;
uniform mat4 keyMatrix;
uniform vec4 keyAt;
uniform vec3 keyColor;
uniform float keyTexel;
// x, y: the depth map's near and far planes. z: the lamp's width over the map's width one metre away.
uniform vec3 keyLens;
/** Metres from the lamp, from a depth in the map. */
float keyDistance(float depth) {
  return keyLens.x * keyLens.y / (keyLens.y - depth * (keyLens.y - keyLens.x));
}
/** The n-th of a few points spread evenly over a disc, turned by a per-pixel angle. */
vec2 keyDisc(int index, float count, float turn) {
  float r = sqrt((float(index) + 0.5) / count), a = float(index) * 2.39996 + turn;
  return vec2(cos(a), sin(a)) * r;
}
float keySeen(vec3 p, vec3 n) {
  vec4 clip = keyMatrix * vec4(p + n * 0.045, 1.0);
  if (clip.w <= 0.0) return 1.0;
  vec3 at = clip.xyz / clip.w * 0.5 + 0.5;
  if (at.x < 0.0 || at.x > 1.0 || at.y < 0.0 || at.y > 1.0 || at.z > 1.0) return 1.0;
  float turn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2832;
  float receiver = keyDistance(at.z), bias = 0.0009;
  // A lamp is not a point, so a shadow is sharp where a foot meets the ground and spreads as the gap grows.
  // First: is anything between here and the lamp, and how far from it? Most of the street has nothing, and stops here.
  float search = keyLens.z * 0.6 / receiver, blockers = 0.0, found = 0.0;
  for (int index = 0; index < 6; index++) {
    float depth = texture2DLodEXT(keyMap, at.xy + keyDisc(index, 6.0, turn) * search, 0.0).r;
    if (depth < at.z - bias) {
      blockers += keyDistance(depth);
      found += 1.0;
    }
  }
  if (found == 0.0) return 1.0;
  float blocker = blockers / found;
  // The penumbra: the lamp's width, scaled by how much further the ground is than what stands in the way.
  float spread = clamp(keyLens.z * (receiver - blocker) / (blocker * receiver), keyTexel * 1.5, search * 1.6);
  float seen = 0.0;
  for (int index = 0; index < 12; index++) {
    seen += step(at.z - bias, texture2DLodEXT(keyMap, at.xy + keyDisc(index, 12.0, turn + 1.7) * spread, 0.0).r);
  }
  // The map's edge fades out, so that the square it covers never shows.
  vec2 rim = smoothstep(vec2(0.0), vec2(0.08), at.xy) * smoothstep(vec2(0.0), vec2(0.08), 1.0 - at.xy);
  return mix(1.0, seen / 12.0, rim.x * rim.y);
}
/** How strongly the key light falls on a point, before the surface's angle to it. */
vec3 keyReach(vec3 p) {
  float gap = distance(keyAt.xyz, p);
  return keyColor * pow(clamp(1.0 - gap / keyAt.w, 0.0, 1.0), 2.0) / (1.0 + gap * gap * 0.08);
}`,qh=.3;function i1(s,e=0){const t=new pi(s,s,{depthBuffer:!0,depthTexture:new Aa(s,s)});t.depthTexture.minFilter=t.depthTexture.magFilter=Sn;const n=new Rn(104,1,.55,30),i=new Dn({colorWrite:!1,side:Fn}),r=new WeakMap,o=new Map;function a(u){const h=u.material;if(!u.visible||!h.map||o.has(u))return;let d=r.get(h);d||(d=new Dn({colorWrite:!1,side:Fn}),d.allowOverride=!1,r.set(h,d)),d.map=h.map,d.alphaTest=h.alphaTest,o.set(u,h),u.material=d}const c={keyMap:{value:t.depthTexture},keyMatrix:{value:new mt},keyAt:{value:new _t},keyColor:{value:new it(0,0,0)},keyTexel:{value:1/s},keyLens:{value:new L(n.near,n.far,qh/(2*Math.tan(gt.degToRad(n.fov/2))))}},l=new L;return{uniforms:c,aim(u,h,d,f){if(n.position.copy(u),e>0){const p=e/Math.max(.5,u.y);n.fov=gt.radToDeg(2*Math.atan(p)),c.keyLens.value.z=qh/(2*p),n.up.set(0,0,-1),n.lookAt(u.x,u.y-1,u.z),n.far=Math.max(4,u.y+1)}else l.subVectors(h,u).normalize(),n.up.set(0,Math.abs(l.y)>.92?0:1,Math.abs(l.y)>.92?1:0),n.lookAt(h),n.far=Math.max(4,d);n.updateProjectionMatrix(),c.keyLens.value.y=n.far,n.updateMatrixWorld(),c.keyMatrix.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),c.keyAt.value.set(u.x,u.y,u.z,d),c.keyColor.value.copy(f)},render(u,h,d,f){if(c.keyAt.value.w<=0)return;for(const g of d)g.visible=!1;const p=h.fog,v=h.environment;h.fog=null,h.environment=null,h.overrideMaterial=i;try{f&&a(f),Ld.get(h)?.forEach(a),u.setRenderTarget(t),u.clear(),u.render(h,n)}finally{for(const[g,m]of o)g.material=m;o.clear(),h.overrideMaterial=null,h.fog=p,h.environment=v;for(const g of d)g.visible=!0}}}}const An=.6,kl=64,s1=`
float faceDirection = gl_FrontFacing ? 1.0 : -1.0;
vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;
float leafTransmission = 0.6;
#ifdef USE_ROUGHNESSMAP
  // The linear atlas packs occlusion, roughness and transmission. Three already sampled green for roughness.
  leafTransmission = texelRoughness.b;
#endif
#ifdef USE_NORMALMAP
  vec3 fold = texture2D(normalMap, vNormalMapUv).rgb * 2.0 - 1.0;
  vec2 slope = fold.xy * normalScale;
  normal = normalize(normal * max(0.35, fold.z) + vTangent * slope.x + vBitangent * slope.y);
#endif`,r1=`
#if defined( RE_Direct )
if (keyAt.w > 0.0) {
  vec3 keyTo = keyAt.xyz - vGiPos;
  #ifdef LEAF_SPRAY
    // Sample visibility once on the lit side. Scattering keeps grazing leaves
    // from going black and gives backlit tips a warmer, translucent edge.
    float incidence = dot(giNormal, normalize(keyTo));
    vec3 incoming = keyReach(vGiPos) * keySeen(vGiPos, incidence < 0.0 ? -giNormal : giNormal);
    float through = max(-incidence, 0.0);
    // Thin blades scatter more light toward the eye when the lamp is behind them.
    vec3 lampDir = normalize((viewMatrix * vec4(keyTo, 0.0)).xyz);
    float forwardScatter = pow(max(dot(-lampDir,geometryViewDir),0.0),4.0);
    irradiance += incoming * leafTransmission * (0.18 * (1.0-abs(incidence)) +
      (0.78 + 0.49 * forwardScatter) * through) * vec3(1.0,0.96,0.68);
  #endif
  if (dot(giNormal, keyTo) > 0.0) {
    #ifdef LEAF_SPRAY
    directLight.color = incoming;
    #else
    directLight.color = keyReach(vGiPos) * keySeen(vGiPos, giNormal);
    #endif
    directLight.direction = normalize((viewMatrix * vec4(keyTo, 0.0)).xyz);
    directLight.visible = true;
    RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
  }
}
#endif`,hu=`
precision highp sampler3D;
uniform sampler3D giMap;
uniform vec3 giMin;
uniform vec3 giInvSize;
uniform float giGain;
/** The light in the air at a point. */
vec3 giAir(vec3 p) {
  vec3 c = texture(giMap, (p - giMin) * giInvSize).rgb;
  return c * c * ${kl.toFixed(1)};
}
/** The light arriving at a surface: read a little way out along its normal, and a little further for depth. */
vec3 giLight(vec3 p, vec3 n) {
  return (giAir(p + n * ${(An*.75).toFixed(3)}) * 0.65 + giAir(p + n * ${(An*1.9).toFixed(3)}) * 0.35) * giGain;
}`;function o1(s){const[e,t,n]=s.cells,i=e*t*n,r=e,o=e*t,a=new Float32Array(i*3),c=new Uint8Array(i),l=new Float32Array(i*3),u=new Float32Array(i*3),h=new Uint8Array(i*4),d=new Of(h,e,t,n);d.format=Kn,d.type=di,d.minFilter=d.magFilter=ln,d.wrapS=d.wrapT=d.wrapR=Wi,d.unpackAlignment=1;const f=[];function p(F,z){const se=Math.max(0,Math.ceil((F.min.x-s.min.x)/An-.5)),H=Math.min(e-1,Math.floor((F.max.x-s.min.x)/An-.5)),Q=Math.max(0,Math.ceil((F.min.y-s.min.y)/An-.5)),q=Math.min(t-1,Math.floor((F.max.y-s.min.y)/An-.5)),ie=Math.max(0,Math.ceil((F.min.z-s.min.z)/An-.5)),Ee=Math.min(n-1,Math.floor((F.max.z-s.min.z)/An-.5));for(let J=ie;J<=Ee;J++)for(let he=Q;he<=q;he++)for(let ve=se;ve<=H;ve++){const ne=ve+r*he+o*J;if(z){if(c[ne])continue;f.push(ne)}c[ne]=1,l[ne*3]=F.albedo.r,l[ne*3+1]=F.albedo.g,l[ne*3+2]=F.albedo.b}}for(const F of s.solids)p(F,!1);for(const F of s.doors??[])p(F,!0);const v=new Float32Array(e*n),g=14;{const F=r*(t-1),z=new Float32Array(e*n).fill(g);for(let se=0;se<n;se++)for(let H=0;H<e;H++)c[H+F+o*se]&&(z[H+e*se]=0);for(let se=0;se<n;se++)for(let H=0;H<e;H++){const Q=H+e*se;H>0&&(z[Q]=Math.min(z[Q],z[Q-1]+1)),se>0&&(z[Q]=Math.min(z[Q],z[Q-e]+1))}for(let se=n-1;se>=0;se--)for(let H=e-1;H>=0;H--){const Q=H+e*se;H<e-1&&(z[Q]=Math.min(z[Q],z[Q+1]+1)),se<n-1&&(z[Q]=Math.min(z[Q],z[Q+e]+1))}for(let se=0;se<e*n;se++)v[se]=Math.min(1,z[se]/g)}const m=s.sky,_=s.groundAlbedo,x=.992,b=.8;let S=[];function E(F){for(const z of S)u[z*3]=u[z*3+1]=u[z*3+2]=0;S=[];for(const z of F){if(z.power<=0)continue;const se=Math.floor((z.at.x-s.min.x)/An),H=Math.floor((z.at.y-s.min.y)/An),Q=Math.floor((z.at.z-s.min.z)/An);if(se<0||H<0||Q<0||se>=e||H>=t||Q>=n)continue;const q=se+r*H+o*Q,ie=z.power*s.sourceGain;c[q]||(u[q*3]=u[q*3]+z.colour.r*ie,u[q*3+1]=u[q*3+1]+z.colour.g*ie,u[q*3+2]=u[q*3+2]+z.colour.b*ie,S.push(q))}}function A(F,z,se,H=0,Q=e-1){for(let q=F;q<=z;q++){const ie=se?z-(q-F):q;for(let Ee=0;Ee<t;Ee++){let J=H+r*Ee+o*ie;for(let he=H;he<=Q;he++,J++){if(c[J])continue;const ve=J*3,ne=a[ve],ee=a[ve+1],ze=a[ve+2];let Ke=0,Ye=0,Be=0;for(let Te=0;Te<6;Te++){let D=-1;if(Te===0?D=he>0?J-1:-2:Te===1?D=he<e-1?J+1:-2:Te===2?D=Ee>0?J-r:-3:Te===3?D=Ee<t-1?J+r:-4:Te===4?D=ie>0?J-o:-4:D=ie<n-1?J+o:-4,D>=0){const we=D*3;c[D]?(Ke+=ne*l[we]*b,Ye+=ee*l[we+1]*b,Be+=ze*l[we+2]*b):(Ke+=a[we],Ye+=a[we+1],Be+=a[we+2])}else if(D===-3)Ke+=ne*_.r*b,Ye+=ee*_.g*b,Be+=ze*_.b*b;else if(D===-4){const we=v[he+e*ie];Ke+=m.r*we,Ye+=m.g*we,Be+=m.b*we}}a[ve]=u[ve]+Ke/6*x,a[ve+1]=u[ve+1]+Ye/6*x,a[ve+2]=u[ve+2]+Be/6*x}}}}const I=F=>F>=kl?255:Math.sqrt(F/kl)*255;function M(F,z,se=0,H=e-1){for(let Q=F;Q<=z;Q++)for(let q=0;q<t;q++){let ie=se+r*q+o*Q;for(let Ee=se;Ee<=H;Ee++,ie++){const J=ie*4;if(!c[ie]){h[J]=I(a[ie*3]),h[J+1]=I(a[ie*3+1]),h[J+2]=I(a[ie*3+2]);continue}let he=0,ve=0,ne=0,ee=0;const ze=Ke=>{c[Ke]||(he+=a[Ke*3],ve+=a[Ke*3+1],ne+=a[Ke*3+2],ee++)};Ee>0&&ze(ie-1),Ee<e-1&&ze(ie+1),q>0&&ze(ie-r),q<t-1&&ze(ie+r),Q>0&&ze(ie-o),Q<n-1&&ze(ie+o),h[J]=ee?I(he/ee):0,h[J+1]=ee?I(ve/ee):0,h[J+2]=ee?I(ne/ee):0}}d.needsUpdate=!0}const y=new L(e*An,t*An,n*An),P={giMap:{value:d},giMin:{value:s.min.clone()},giInvSize:{value:new L(1/y.x,1/y.y,1/y.z)},giGain:{value:1}},k=new WeakSet;let O=null;const j=26;return{texture:d,uniforms:P,setDoorsClosed(F){for(const z of f)c[z]=F?1:0,F&&a.fill(0,z*3,z*3+3)},attach(F){O=F},patch(F){if(k.has(F)||!F.isMeshStandardMaterial)return;k.add(F);const z=F.onBeforeCompile,se=F.customProgramCacheKey();F.onBeforeCompile=(H,Q)=>{z.call(F,H,Q),Object.assign(H.uniforms,P,O?.uniforms),H.uniforms.detailNormal||Id(F,H),F.userData.foliage&&(H.fragmentShader=`#define LEAF_SPRAY
`+H.fragmentShader.replace("#include <normal_fragment_begin>",s1).replace("#include <normal_fragment_maps>","").replace("#include <aomap_fragment>",`#ifdef USE_ROUGHNESSMAP
reflectedLight.indirectDiffuse *= texelRoughness.r;
reflectedLight.indirectSpecular *= texelRoughness.r;
#endif`));const q=F.userData.worldUv;q&&(H.uniforms.worldUv={value:q});const ie=F.userData.lod;ie&&(H.uniforms.lodBand={value:ie});const Ee=F.userData.lit,J=F.userData.room;J&&(H.uniforms.roomSize={value:J}),F.userData.roomArt&&(H.uniforms.roomArt={value:F.userData.roomArt}),J&&(H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
`+(F.userData.roomArt?`#define DISTRICT_ROOM
`:"")+n1)),Ee&&Object.assign(H.uniforms,{litMap:{value:Ee.map},litCells:{value:Ee.cells}}),H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGiPos;`+(q?`
uniform float worldUv;`:"")).replace("#include <project_vertex>",`#include <project_vertex>
vec4 giAt = vec4(transformed, 1.0);
vec3 giFacing = objectNormal;
#ifdef USE_INSTANCING
  giAt = instanceMatrix * giAt;
  giFacing = mat3(instanceMatrix) * giFacing;
#endif
vGiPos = (modelMatrix * giAt).xyz;`+(q?`
vec3 laidOn = abs(normalize(mat3(modelMatrix) * giFacing));
vec2 laid = (laidOn.y > 0.7 ? vGiPos.xz : laidOn.x > laidOn.z ? vGiPos.zy : vGiPos.xy) * worldUv;
#ifdef USE_MAP
  vMapUv = laid;
#endif
#ifdef USE_NORMALMAP
  vNormalMapUv = laid;
#endif
#ifdef USE_ROUGHNESSMAP
  vRoughnessMapUv = laid;
#endif`:"")),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGiPos;
`+(ie?`uniform vec4 lodBand;
`:"")+(Ee?`uniform sampler2D litMap;
uniform vec2 litCells;
`:"")+hu+(O?Dd:"")).replace("#include <clipping_planes_fragment>","#include <clipping_planes_fragment>"+(ie?`
float lodAt = distance(vGiPos, cameraPosition);
float lodThrow = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
if (smoothstep(lodBand.x, lodBand.y, lodAt) + lodThrow < 1.0 || smoothstep(lodBand.z, lodBand.w, lodAt) + lodThrow >= 1.0) discard;`:"")).replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>"+(Ee?`
totalEmissiveRadiance *= texture2D(litMap, vEmissiveMapUv / litCells).rgb;`:"")+(J?`
if (totalEmissiveRadiance.r > 0.001) {
  vec3 ray = vGiPos - cameraPosition;
  float fade = smoothstep(16.0, 29.0, length(ray));
  vec3 interior = vec3(0.65);
  if (fade < 1.0) interior = mix(roomLight(vEmissiveMapUv * 2.0, ray), interior, fade);
  totalEmissiveRadiance *= interior;
}`:"")).replace("#include <lights_fragment_begin>",`#include <lights_fragment_begin>
vec3 giNormal = inverseTransformDirection(normal, viewMatrix);
#ifdef LEAF_SPRAY
  // Follow the curvature of each blade while keeping a stable crown direction
  // for the coarser light grid. The reverse side feeds the translucent tips.
  vec3 crownN = inverseTransformDirection(nonPerturbedNormal,viewMatrix);
  vec3 bladeN = normalize(mix(crownN,giNormal,0.43));
  vec3 throughSky = giAir(vGiPos - bladeN * 0.41) * giGain;
  irradiance += (giLight(vGiPos,bladeN) * 0.79 + throughSky * (0.13 + 0.27 * leafTransmission)) * 3.14159;
#else
  irradiance += giLight(vGiPos, giNormal) * 3.14159;
#endif`+(O?r1:""))},F.customProgramCacheKey=()=>se+"|gi"+(F.userData.worldUv?"w":"")+(F.userData.lod?"l":"")+(F.userData.lit?"t":"")+(F.userData.roomArt?"ra":F.userData.room?"r":"")+(F.userData.foliage?"f":"")+(F.userData.detailNormal?"d":""),F.needsUpdate=!0},update(F,z,se,H){E(F);const Q=Math.floor((se-s.min.z)/An),q=Math.max(0,Q-j),ie=Math.min(n-1,Q+j),Ee=Math.floor((z-s.min.x)/An),J=Math.max(0,Ee-j),he=Math.min(e-1,Ee+j);for(let ve=0;ve<H;ve++)A(q,ie,ve%2===1,J,he);M(q,ie,J,he)},settle(F,z,se=!0){E(F);for(let H=0;H<z;H++)A(0,n-1,H%2===1);se&&M(0,n-1)}}}const a1=`
attribute vec3 centre;
attribute vec4 tint;
attribute float picture;
attribute vec3 hood;
attribute float own;
uniform sampler2D depth;
uniform float near;
uniform float far;
uniform float fogDensity;
varying vec2 vUv;
varying vec3 vTint;
void main() {
  vec4 view = viewMatrix * vec4(centre, 1.0);
  float off = length(view.xyz);
  vec4 clip = projectionMatrix * view;
  // How much of the lamp can be seen: nine looks at the frame's depth on and round it. The lamp's own surface is
  // a little nearer the eye than its middle; anything nearer than that is in the way.
  float seen = 0.0;
  if (clip.w > 0.0) {
    vec2 at = clip.xy / clip.w * 0.5 + 0.5;
    vec2 ring = vec2(projectionMatrix[0][0], projectionMatrix[1][1]) * own * 0.6 / clip.w;
    for (int tap = 0; tap < 9; tap++) {
      float turn = float(tap) * 0.785;
      vec2 uv = at + (tap == 8 ? vec2(0.0) : vec2(cos(turn), sin(turn)) * ring);
      if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) continue;
      float d = textureLod(depth, uv, 0.0).r;
      seen += step(-view.z - own - 0.04, (near * far) / (far - d * (far - near)));
    }
  }
  seen /= 9.0;
  // A lamp under a cap shows less of itself the more the eye is over the cap, and nothing from well above it.
  seen *= 1.0 - smoothstep(0.35, 0.8, dot(normalize(cameraPosition - centre), hood));
  // A far lamp keeps a little of its size on screen, so the end of the street still glints.
  view.xy += position.xy * tint.w * (1.0 + off * 0.035);
  vUv = vec2((position.x + 0.5 + picture) * 0.5, position.y + 0.5);
  vTint = tint.rgb * seen * seen * exp(-fogDensity * fogDensity * off * off);
  gl_Position = seen > 0.0 ? projectionMatrix * view : vec4(2.0, 2.0, 2.0, 1.0);
}`,c1=`
uniform sampler2D cookie;
uniform float gain;
varying vec2 vUv;
varying vec3 vTint;
void main() {
  gl_FragColor = vec4(vTint * texture2D(cookie, vUv).r * gain, 1.0);
}`;function l1(){const e=document.createElement("canvas");e.width=256*2,e.height=256;const t=e.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,256*2,256);for(const[i,r]of[!1,!0].entries()){const o=256*(i+.5),a=256/2;t.save(),t.beginPath(),t.rect(256*i,0,256,256),t.clip(),t.globalCompositeOperation="lighter";const c=(u,h,d=1,f=1,p=0,v=.35)=>{t.save(),t.translate(o,a),t.rotate(p),t.scale(d,f);const g=t.createRadialGradient(0,0,0,0,0,u);g.addColorStop(0,`rgba(255,255,255,${h})`),g.addColorStop(v,`rgba(255,255,255,${h*.28})`),g.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=g,t.fillRect(-u,-u,u*2,u*2),t.restore()};r?(c(118,.22,1,1,0,.5),c(46,.5)):(c(110,.12,1,1,0,.5),c(30,.7),c(126,.4,1,.02)),t.globalCompositeOperation="multiply";const l=t.createRadialGradient(o,a,256*.36,o,a,256*.5);l.addColorStop(0,"#fff"),l.addColorStop(1,"#000"),t.fillStyle=l,t.fillRect(256*i,0,256,256),t.restore()}const n=new nu(e);return n.colorSpace=qn,n.generateMipmaps=!1,n.minFilter=n.magFilter=ln,n}function u1(s,e){const t=new _g,n=new ni(1,1);t.index=n.index,t.setAttribute("position",n.getAttribute("position"));const i=new Float32Array(s.length*3),r=new Float32Array(s.length*4),o=new Float32Array(s.length),a=new Float32Array(s.length*3),c=new Float32Array(s.length);s.forEach((f,p)=>{f.at.toArray(i,p*3),o[p]=f.kind==="lantern"?1:0,f.hood?.toArray(a,p*3),c[p]=f.radius??.22});const l=new cs(r,4);l.setUsage(Cm),t.setAttribute("centre",new cs(i,3)),t.setAttribute("picture",new cs(o,1)),t.setAttribute("hood",new cs(a,3)),t.setAttribute("own",new cs(c,1)),t.setAttribute("tint",l),t.instanceCount=s.length;const u={gain:{value:.4},fogDensity:{value:e},cookie:{value:l1()},depth:{value:null},near:{value:.1},far:{value:600}},h=new ht(t,new Yn({vertexShader:a1,fragmentShader:c1,uniforms:u,transparent:!0,depthWrite:!1,depthTest:!1,blending:pr}));h.frustumCulled=!1;const d=new Ql;return d.add(h),new vo().loadAsync(new URL("./assets/flares/flares.webp",document.baseURI).href).then(f=>{f.colorSpace=qn,f.generateMipmaps=!1,f.minFilter=f.magFilter=ln,u.cookie.value.dispose(),u.cookie.value=f}).catch(()=>{}),{gain:u.gain,compile(f,p){f.compile(d,p)},update(){s.forEach((f,p)=>{r[p*4]=f.colour.r*f.level,r[p*4+1]=f.colour.g*f.level,r[p*4+2]=f.colour.b*f.level,r[p*4+3]=f.size}),l.needsUpdate=!0},draw(f,p,v,g){u.gain.value<=0||!s.length||(u.depth.value=g,u.near.value=p.near,u.far.value=p.far,f.setRenderTarget(v),f.render(d,p))}}}const h1=new vo,Kh=new Map;function Tc(s,e){return h1.loadAsync(new URL(s,document.baseURI).href).then(t=>(t.wrapS=t.wrapT=Ai,t.colorSpace=e?cn:qn,t.anisotropy=8,t))}function La(s){let e=Kh.get(s);if(!e){const t="./assets/textures/"+s;Kh.set(s,e=Promise.all([Tc(t+".webp",!0),Tc(t+"-n.webp",!1),Tc(t+"-r.webp",!1)]).then(([n,i,r])=>({map:n,normal:i,rough:r}),()=>null))}return e}function li(s,e,t,n=16777215,i=1){return La(e).then(r=>{r&&(s.map=r.map,s.normalMap=r.normal,s.normalScale.setScalar(i),s.roughnessMap=r.rough,s.roughness=1,s.color.set(n),s.userData.worldUv=1/t,s.needsUpdate=!0)}),s}const us=12,Mr=16,f1=`
uniform mat4 mirror;
varying vec3 vWorld;
varying vec4 vMirror;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vMirror = mirror * world;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,d1=`
uniform sampler2D reflection;
uniform vec3 eye;
uniform float time;
uniform vec3 fogColor;
uniform float fogDensity;
uniform vec3 skyLight;
uniform vec4 lightAt[${us}];
uniform vec3 lightColor[${us}];
uniform vec4 occluders[${Mr}];
uniform float stripX;
uniform float halfStreet;
uniform float streetTo;
uniform sampler2D pavingMap;
uniform sampler2D pavingNormal;
uniform float paving;
varying vec3 vWorld;
varying vec4 vMirror;
${hu}
${Dd}

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  return noise(p) * 0.55 + noise(p * 2.1 + 7.3) * 0.3 + noise(p * 4.3 + 1.7) * 0.15;
}
/** One ring spreading from a drop that lands in a cell, then fades. */
float ripple(vec2 p, float seed) {
  vec2 cell = floor(p), local = fract(p) - 0.5;
  float born = hash(cell + seed), age = fract(time * 0.55 + born);
  vec2 centre = (vec2(hash(cell + seed + 3.1), hash(cell + seed + 5.7)) - 0.5) * 0.6;
  float far = length(local - centre), ring = far - age * 0.42;
  return sin(ring * 46.0) * smoothstep(0.045, 0.0, abs(ring)) * (1.0 - age) * step(0.3, born);
}

void main() {
  vec2 p = vWorld.xz;
  float far = length(eye - vWorld);
  vec3 view = normalize(eye - vWorld);
  // Detail is faded with distance, so far pavement does not shimmer.
  float detail = 1.0 / (1.0 + far * 0.055);

  // Paving stones: 60 by 30 centimetres, laid in a running bond.
  vec2 stone = vec2(p.x / 0.3, p.y / 0.6);
  stone.y += step(1.0, mod(floor(stone.x), 2.0)) * 0.5;
  vec2 id = floor(stone), cell = fract(stone);
  float tone = hash(id);
  vec2 edge = min(cell, 1.0 - cell) * vec2(0.3, 0.6);
  float grout = 1.0 - smoothstep(0.004, 0.016, min(edge.x, edge.y));
  vec3 albedo = mix(vec3(0.085, 0.088, 0.096), vec3(0.15, 0.148, 0.15), tone * tone);
  albedo *= 0.85 + 0.3 * fbm(p * 7.0);
  albedo = mix(albedo, vec3(0.03, 0.03, 0.034), grout * 0.85);
  // Generated pavers replace the drawn ones when they have loaded. Wet stone is darker than the dry stone in the picture.
  vec2 paved = vec2(0.0);
  if (paving > 0.5) {
    vec2 at = p / 1.6;
    vec3 stoneColour = texture2D(pavingMap, at).rgb;
    albedo = stoneColour * 0.4 * (0.9 + 0.2 * fbm(p * 0.6));
    tone = clamp(dot(stoneColour, vec3(0.6)) , 0.0, 1.0);
    grout = smoothstep(0.16, 0.06, dot(stoneColour, vec3(0.333)));
    vec3 relief = texture2D(pavingNormal, at).xyz * 2.0 - 1.0;
    paved = vec2(relief.x, -relief.y) * 0.8;
  }

  // The tactile strip: yellow tiles with raised bars, worn at the edges.
  float across = abs(p.x - stripX);
  float strip = 1.0 - smoothstep(0.19, 0.2, across);
  float bars = smoothstep(0.03, 0.022, abs(fract((p.x - stripX) / 0.095 + 0.5) - 0.5) * 0.095) * strip;
  vec3 yellow = mix(vec3(0.42, 0.27, 0.035), vec3(0.62, 0.42, 0.06), bars) * (0.75 + 0.35 * fbm(p * 5.0));
  yellow = mix(yellow, vec3(0.03), step(0.48, abs(fract(p.y / 0.4) - 0.5)) * 0.8);
  albedo = mix(albedo, yellow, strip);

  // The kerb line where the pavement meets the buildings is darker and holds more water.
  float gutter = smoothstep(halfStreet - 0.7, halfStreet, abs(p.x)) * step(p.y, streetTo);

  // Where water stands. Stones hold a film everywhere, and low patches hold a puddle.
  float low = fbm(p * 0.33 + 3.0) * 0.75 + fbm(p * 1.1) * 0.25 + gutter * 0.16;
  float puddle = smoothstep(0.5, 0.62, low) * (1.0 - strip * 0.7);
  float film = 0.38 + 0.3 * tone + grout * 0.2;
  float wet = clamp(max(puddle, film * 0.62), 0.0, 1.0);
  albedo *= mix(1.0, 0.5, puddle);

  // The surface normal: stone bevels and grain, then rain rings where the water is deep enough to carry them.
  vec2 bevel = paving > 0.5 ? paved : (smoothstep(0.03, 0.0, edge) * sign(cell - 0.5)) * 0.35;
  vec2 grain = vec2(noise(p * 31.0) - 0.5, noise(p * 31.0 + 19.0) - 0.5) * 0.11;
  vec2 rings = vec2(ripple(p * 2.6, 0.0) + ripple(p * 3.7 + 4.0, 9.0), ripple(p * 2.6 + 11.0, 4.0) + ripple(p * 3.7 + 2.0, 6.0)) * 0.05;
  vec2 slope = mix((bevel + grain) * (1.0 - puddle), rings, puddle) * detail + bars * vec2(0.25, 0.0) * detail;
  vec3 normal = normalize(vec3(slope.x, 1.0, slope.y));

  // Diffuse light is the bounced light in the air over the stones. The lamps add their glint on the wet, and a
  // little direct light so that a pool of colour has a centre.
  vec3 diffuse = giLight(vWorld, normal) * 3.14159 + skyLight * 0.25;
  vec3 glint = vec3(0.0);
  for (int index = 0; index < ${us}; index++) {
    vec3 to = lightAt[index].xyz - vWorld;
    float gap = length(to), reach = lightAt[index].w;
    if (reach <= 0.0) continue;
    vec3 dir = to / gap;
    float fall = pow(clamp(1.0 - gap / reach, 0.0, 1.0), 2.0) / (1.0 + gap * gap * 0.08);
    diffuse += lightColor[index] * fall * max(dot(normal, dir), 0.0) * 0.35;
    vec3 halfway = normalize(dir + view);
    glint += lightColor[index] * fall * pow(max(dot(normal, halfway), 0.0), mix(40.0, 260.0, wet)) * wet;
  }

  // Someone standing on the stones hides part of the sky and the bounced light above them. Each person is a pair of
  // spheres, and the light a sphere hides from a point under it has a closed form: dark at the feet, gone a stride away.
  float open = 1.0;
  for (int index = 0; index < ${Mr}; index++) {
    vec4 sphere = occluders[index];
    if (sphere.w <= 0.0) continue;
    vec3 to = sphere.xyz - vWorld;
    float gap = max(length(to), sphere.w);
    open *= 1.0 - clamp(to.y * sphere.w * sphere.w / (gap * gap * gap), 0.0, 1.0);
  }
  diffuse *= open;

  // The key light, which is the one that casts shadows.
  if (keyAt.w > 0.0) {
    vec3 dir = normalize(keyAt.xyz - vWorld);
    vec3 lit = keyReach(vWorld) * keySeen(vWorld, vec3(0.0, 1.0, 0.0));
    diffuse += lit * max(dot(normal, dir), 0.0);
    glint += lit * 0.3 * pow(max(dot(normal, normalize(dir + view)), 0.0), mix(40.0, 260.0, wet)) * wet;
  }

  // The mirror image. Rough stone takes several samples spread down the screen, which is what stretches a sign's
  // reflection toward the viewer. A puddle takes them close together and stays sharp.
  vec2 uv = vMirror.xy / vMirror.w;
  uv += normal.xz * (0.035 + 0.05 * puddle) / (1.0 + far * 0.06);
  float rough = mix(0.055, 0.004, puddle) * (0.6 + 0.4 * tone);
  vec3 mirrored = vec3(0.0);
  float jitter = hash(gl_FragCoord.xy + fract(time)) - 0.5;
  for (int tap = 0; tap < 6; tap++) {
    float offset = (float(tap) + jitter) / 5.0 - 0.5;
    mirrored += texture2D(reflection, uv + vec2(offset * rough * 0.18, offset * rough)).rgb;
  }
  mirrored /= 6.0;

  float facing = max(dot(normal, view), 0.0);
  float fresnel = 0.035 + 0.965 * pow(1.0 - facing, 5.0);
  float shine = fresnel * mix(0.32, 1.0, wet);
  // Seen from above, real water reflects a few per cent, and a person in a puddle vanishes. Standing water is let
  // mirror more than it should, so it reads as water from the street camera; damp stone keeps the true amount.
  shine = max(shine, puddle * 0.22);
  vec3 color = albedo * diffuse * (1.0 - shine) + mirrored * shine + glint * 0.6;

  float fog = 1.0 - exp(-fogDensity * fogDensity * far * far);
  gl_FragColor = vec4(mix(color, fogColor, fog), 1.0);
}`;function p1(s){const e=new pi(4,4,{type:Zi,depthBuffer:!0,minFilter:ln,magFilter:ln}),t={reflection:{value:e.texture},mirror:{value:new mt},eye:{value:new L},time:{value:0},fogColor:{value:s.fogColor},fogDensity:{value:s.fogDensity},skyLight:{value:s.skyLight},lightAt:{value:Array.from({length:us},()=>new _t)},lightColor:{value:Array.from({length:us},()=>new it(0,0,0))},occluders:{value:Array.from({length:Mr},()=>new _t)},stripX:{value:s.stripX},halfStreet:{value:s.halfStreet},streetTo:{value:s.streetTo??1e6},...s.gi.uniforms,...s.shadow.uniforms,pavingMap:{value:null},pavingNormal:{value:null},paving:{value:0}};La("paving-stone").then(l=>{l&&(t.pavingMap.value=l.map,t.pavingNormal.value=l.normal,t.paving.value=1)});const n=s.zTo-s.zFrom,i=new ni(s.width,n).rotateX(-Math.PI/2).translate(0,0,s.zFrom+n/2),r=new ht(i,new Yn({vertexShader:f1,fragmentShader:d1,uniforms:t}));r.frustumCulled=!1;const o=new Rn,a=new L,c=new mt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);return{mesh:r,resize(l,u){e.setSize(Math.max(2,Math.floor(l*s.scale)),Math.max(2,Math.floor(u*s.scale)))},setLights(l){for(let u=0;u<us;u++){const h=l[u];h?(t.lightAt.value[u].set(h.at.x,h.at.y,h.at.z,h.reach),t.lightColor.value[u].copy(h.color)):t.lightAt.value[u].set(0,0,0,0)}},setOccluders(l){for(let u=0;u<Mr;u++){const h=l[u],d=t.occluders.value[u];h?d.copy(h):d.set(0,0,0,0)}},reflect(l,u,h,d,f){h.getWorldDirection(a),o.copy(h,!1),o.position.set(h.position.x,-h.position.y,h.position.z),o.up.set(0,-1,0),o.lookAt(h.position.x+a.x,-h.position.y-a.y,h.position.z+a.z),o.updateMatrixWorld(),o.projectionMatrix.copy(h.projectionMatrix),t.mirror.value.copy(c).multiply(o.projectionMatrix).multiply(o.matrixWorldInverse),t.eye.value.copy(h.position),t.time.value=d,r.visible=!1;for(const p of f)p.visible=!1;l.setRenderTarget(e),l.clear(),l.render(u,o);for(const p of f)p.visible=!0;r.visible=!0}}}const m1=`
uniform sampler2D frameMap;
uniform sampler2D history;
uniform float elapsed;
void main() {
  float sum = 0.0, weights = 0.0;
  for (int y = 0; y < 16; ++y) {
    for (int x = 0; x < 12; ++x) {
      vec2 uv = (vec2(float(x),float(y)) + 0.5) / vec2(12.,16.);
      vec2 delta = uv - vec2(0.5, 0.44);
      float weight = exp(-8.0 * dot(delta, delta));
      float lum = dot(texture2D(frameMap, uv).rgb, vec3(0.2126,0.7152,0.0722));
      sum += weight * log2(clamp(lum, 0.012, 1.2));
      weights += weight;
    }
  }
  float stops = clamp(0.56 * (log2(0.11) - sum / weights), -0.65, 0.72);
  float previous = texture2D(history, vec2(0.5)).r;
  float rate = stops < previous ? 3.6 : 1.65;
  float ev = elapsed < 0.0 ? stops : mix(previous, stops, 1.0 - exp(-elapsed * rate));
  gl_FragColor = vec4(ev,0.,0.,1.);
}`,g1=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,v1=`
uniform sampler2D map;
uniform vec2 texel;
uniform float threshold;
varying vec2 vUv;
vec3 pick(vec2 uv) {
  vec3 c = min(texture2D(map, uv).rgb, vec3(40.0));
  float brightness = max(c.r, max(c.g, c.b));
  float soft = clamp(brightness - threshold + 0.5, 0.0, 1.0);
  soft = soft * soft * 0.5;
  float keep = max(soft, brightness - threshold) / max(brightness, 1e-4);
  return c * keep;
}
void main() {
  vec3 c = pick(vUv + texel * vec2(-1.0, -1.0)) + pick(vUv + texel * vec2(1.0, -1.0)) + pick(vUv + texel * vec2(-1.0, 1.0)) + pick(vUv + texel * vec2(1.0, 1.0));
  gl_FragColor = vec4(c * 0.25, 1.0);
}`,b1=`
uniform sampler2D map;
uniform vec2 texel;
varying vec2 vUv;
void main() {
  vec3 a = texture2D(map, vUv + texel * vec2(-2.0, 2.0)).rgb, b = texture2D(map, vUv + texel * vec2(0.0, 2.0)).rgb, c = texture2D(map, vUv + texel * vec2(2.0, 2.0)).rgb;
  vec3 d = texture2D(map, vUv + texel * vec2(-2.0, 0.0)).rgb, e = texture2D(map, vUv).rgb, f = texture2D(map, vUv + texel * vec2(2.0, 0.0)).rgb;
  vec3 g = texture2D(map, vUv + texel * vec2(-2.0, -2.0)).rgb, h = texture2D(map, vUv + texel * vec2(0.0, -2.0)).rgb, i = texture2D(map, vUv + texel * vec2(2.0, -2.0)).rgb;
  vec3 j = texture2D(map, vUv + texel * vec2(-1.0, 1.0)).rgb, k = texture2D(map, vUv + texel * vec2(1.0, 1.0)).rgb;
  vec3 l = texture2D(map, vUv + texel * vec2(-1.0, -1.0)).rgb, m = texture2D(map, vUv + texel * vec2(1.0, -1.0)).rgb;
  gl_FragColor = vec4(e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125, 1.0);
}`,x1=`
uniform sampler2D map;
uniform sampler2D above;
uniform vec2 texel;
uniform float spread;
varying vec2 vUv;
void main() {
  vec2 t = texel * spread;
  vec3 c = texture2D(map, vUv).rgb * 4.0;
  c += (texture2D(map, vUv + vec2(t.x, 0.0)).rgb + texture2D(map, vUv - vec2(t.x, 0.0)).rgb + texture2D(map, vUv + vec2(0.0, t.y)).rgb + texture2D(map, vUv - vec2(0.0, t.y)).rgb) * 2.0;
  c += texture2D(map, vUv + t).rgb + texture2D(map, vUv - t).rgb + texture2D(map, vUv + vec2(t.x, -t.y)).rgb + texture2D(map, vUv + vec2(-t.x, t.y)).rgb;
  gl_FragColor = vec4(c / 16.0 + texture2D(above, vUv).rgb, 1.0);
}`,Yh=`
uniform sampler2D depth;
uniform mat4 projection;
uniform mat4 projectionInverse;
uniform mat4 viewInverse;
uniform vec3 eye;
uniform vec2 size;
uniform float near;
uniform float far;
uniform float time;
uniform float haze;
uniform float aoReach;
varying vec2 vUv;
${hu}
float noise(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}
vec3 viewAt(vec2 uv) {
  vec4 v = projectionInverse * vec4(uv * 2.0 - 1.0, texture2D(depth, uv).r * 2.0 - 1.0, 1.0);
  return v.xyz / v.w;
}
float viewZ(float d) {
  return -(near * far) / (far - d * (far - near));
}
void main() {
  float d = texture2D(depth, vUv).r;
  vec3 at = viewAt(vUv);
  float grain = noise(gl_FragCoord.xy + fract(time) * 37.0);

  // Occlusion: ten points in the half-sphere over the surface. A point that lands behind what the camera sees there is shut in.
  float open = 1.0;
  if (d < 0.9999) {
    vec2 px = 1.0 / size;
    vec3 right = viewAt(vUv + vec2(px.x, 0.0)) - at, left = at - viewAt(vUv - vec2(px.x, 0.0));
    vec3 up = viewAt(vUv + vec2(0.0, px.y)) - at, down = at - viewAt(vUv - vec2(0.0, px.y));
    vec3 dx = abs(right.z) < abs(left.z) ? right : left, dy = abs(up.z) < abs(down.z) ? up : down;
    vec3 normal = normalize(cross(dx, dy));
    float angle = grain * 6.2832, reach = aoReach, shut = 0.0;
    vec3 tangent = normalize(cross(normal, vec3(cos(angle), sin(angle), 0.3)));
    vec3 other = cross(normal, tangent);
    for (int tap = 0; tap < 10; tap++) {
      float turn = float(tap) * 2.3999, lift = (float(tap) + 0.5) / 10.0;
      float spread = sqrt(1.0 - lift * lift);
      vec3 dir = tangent * cos(turn) * spread + other * sin(turn) * spread + normal * lift;
      float radius = reach * (0.35 + 0.65 * lift);
      float bias = 0.03, weight = 1.0;
      #ifdef STREET_CONTACT
        // Interleave shorter probes among the wider ones. A small gap
        // under a shoe or a metal foot needs less bias than a whole wall.
        if (tap == 1 || tap == 3 || tap == 6 || tap == 8) {
          radius = reach * (0.20 + 0.16 * lift);
          bias = 0.012;
          weight = 1.35;
        }
      #endif
      vec3 probe = at + dir * radius;
      vec4 clip = projection * vec4(probe, 1.0);
      vec2 uv = clip.xy / clip.w * 0.5 + 0.5;
      float seen = viewZ(texture2D(depth, uv).r);
      // A foreground silhouette must not cast a halo on pavement far behind it.
      shut += weight * step(probe.z + bias, seen) * (1.0 - smoothstep(0.55 * reach, 1.4 * reach, abs(at.z - seen)));
    }
    open = max(0.0, 1.0 - shut / 10.0);
  }

  // Haze: twelve steps from the eye to the surface, each adding the light in the air there.
  vec3 world = (viewInverse * vec4(at, 1.0)).xyz;
  vec3 ray = world - eye;
  float length_ = min(length(ray), 46.0);
  vec3 dir = normalize(ray);
  vec3 scattered = vec3(0.0);
  float through = 1.0, stride = length_ / 12.0;
  for (int stepIndex = 0; stepIndex < 12; stepIndex++) {
    vec3 p = eye + dir * stride * (float(stepIndex) + grain);
    // The air is thicker near the ground, where the rain is kicked back up.
    float thick = haze * (0.6 + 0.9 * exp(-max(p.y, 0.0) * 0.45));
    scattered += giAir(p) * thick * stride * through;
    through *= exp(-thick * stride * 0.35);
  }
  gl_FragColor = vec4(scattered, open);
}`,_1=`
uniform sampler2D map;
uniform vec2 texel;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(map, vUv) * 0.25;
  c += (texture2D(map, vUv + texel * vec2(1.5, 0.0)) + texture2D(map, vUv - texel * vec2(1.5, 0.0)) + texture2D(map, vUv + texel * vec2(0.0, 1.5)) + texture2D(map, vUv - texel * vec2(0.0, 1.5))) * 0.125;
  c += (texture2D(map, vUv + texel * 1.5) + texture2D(map, vUv - texel * 1.5) + texture2D(map, vUv + texel * vec2(1.5, -1.5)) + texture2D(map, vUv + texel * vec2(-1.5, 1.5))) * 0.0625;
  gl_FragColor = c;
}`,y1=`
uniform sampler2D map;
uniform sampler2D depth;
uniform float near;
uniform float far;
uniform float focus;
uniform float radius;
uniform float sharpTo;
uniform float softAt;
uniform float aspect;
varying vec2 vUv;
float blurAt(vec2 uv) {
  float d = textureLod(depth, uv, 0.0).r;
  float z = (near * far) / (far - d * (far - near));
  // Things nearer than the player blur half as fast as things beyond: a wall the camera brushes past stays readable.
  float off = 1.0 - focus / z;
  return smoothstep(sharpTo, softAt, off < 0.0 ? -off * 0.5 : off);
}
void main() {
  float here = blurAt(vUv);
  vec3 sum = min(texture2D(map, vUv).rgb, vec3(40.0));
  if (here < 0.01 || radius <= 0.0) {
    gl_FragColor = vec4(sum, 1.0);
    return;
  }
  float turn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2832, weight = 1.0;
  vec2 reach = vec2(radius / aspect, radius) * here;
  for (int tap = 0; tap < 16; tap++) {
    float angle = turn + float(tap) * 2.39996, out_ = sqrt((float(tap) + 0.5) / 16.0);
    vec2 uv = vUv + vec2(cos(angle), sin(angle)) * out_ * reach;
    float w = clamp(blurAt(uv) / here, 0.02, 1.0);
    sum += min(textureLod(map, uv, 0.0).rgb, vec3(40.0)) * w;
    weight += w;
  }
  gl_FragColor = vec4(sum / weight, 1.0);
}`,M1=`
uniform sampler2D map;
uniform sampler2D bloom;
uniform sampler2D air;
uniform float bloomGain;
uniform float exposure;
uniform float time;
uniform float hurt;
uniform vec2 texel;
uniform float ao;
uniform float film;
uniform bool cameraResponse;
uniform bool dramatic;
uniform sampler2D meterMap;
uniform float saturation;
uniform vec3 aoShade;
uniform float vignetteDepth;
uniform float grain;
uniform float grainSize;
uniform float grainLights;
uniform float grainShadows;
varying vec2 vUv;
vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}
/** A throw of the dice for a cell of the screen on one frame of film. Whole-number arithmetic, so it never falls into a pattern. */
float throwAt(ivec2 cell, int frame) {
  uvec3 v = uvec3(cell, frame) * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return float(v.x >> 8u) / 16777215.0;
}
/** Soft clumps of the given size in pixels, between -1 and 1. */
float clumps(vec2 at, float size, int frame) {
  vec2 p = at / size;
  ivec2 cell = ivec2(floor(p));
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float low = mix(throwAt(cell, frame), throwAt(cell + ivec2(1, 0), frame), f.x), high = mix(throwAt(cell + ivec2(0, 1), frame), throwAt(cell + ivec2(1, 1), frame), f.x);
  return mix(low, high, f.y) * 2.0 - 1.0;
}
void main() {
  vec2 centre = vUv - 0.5;
  vec2 resolution = vec2(textureSize(map,0));
  vec2 lens = centre * resolution;
  float radius2 = 4.0 * dot(lens,lens) / dot(resolution,resolution);
  // Fit the curved image inside the frame and keep all three passes registered.
  vec2 uv = vUv;
  vec2 split = centre * dot(centre,centre) * mix(0.0035,0.0006,film);
  if (cameraResponse) {
    uv += centre * (.024 * (radius2 - 1.0));
    split = centre * (1.25 * smoothstep(.16,1.0,radius2) / length(resolution));
  }
  vec3 scene = vec3(texture2D(map, uv + split).r, texture2D(map, uv).g, texture2D(map, uv - split).b);
  vec3 glow = texture2D(bloom, uv).rgb;
  vec4 around = texture2D(air, uv);
  // Occlusion darkens what is lit, and leaves alone what is itself a light. A crease does not go to black: it
  // goes to the violet of the dusk shadows, which is what makes it read as drawn and not as dirt.
  float bright = max(scene.r, max(scene.g, scene.b));
  float open = clamp(1.0 - (1.0 - around.a) * ao, 0.0, 1.0);
  vec3 shade = mix(aoShade, vec3(0.105, 0.115, 0.13), film);
  scene *= mix(mix(shade, vec3(1.0), open * open), vec3(1.0), smoothstep(0.9, 2.2, bright));
  // The blurred light already measures nearby highlights, so we can protect bright shop windows without another pass.
  float localLight = dot(glow, vec3(0.2126, 0.7152, 0.0722));
  glow += film * vec3(0.12, 0.025, 0.0) * localLight;
  vec3 c = (scene + around.rgb + glow * bloomGain) * exposure;
  if (cameraResponse) {
    // Warm light scatters farther in the lens. Keep the centre clear and attenuate the corners.
    c += vec3(0.038,0.009,0.003) * localLight / (1.0 + localLight * 0.35);
    c *= exp2(texture2D(meterMap, vec2(0.5)).r) / (1.0 + 0.55 * dot(centre, centre));
    // Let intense coloured bulbs approach white as the sensor saturates.
    float energy = max(c.r, max(c.g,c.b));
    c = mix(c, vec3(energy), 0.45 * smoothstep(0.8, 5.0, energy));
  }
  c *= mix(1.0, 1.06 - 0.36 * localLight / (1.0 + localLight), film);
  // Compress the brightest channel and carry the other two along to retain neon colour.
  float peak = max(c.r, max(c.g, c.b));
  float excess = max(peak - 0.65, 0.0);
  c *= mix(1.0, (0.65 + excess / (1.0 + 0.52 * excess)) / max(peak, 0.65), film);
  c = aces(c);
  if (cameraResponse) {
    float mid = dot(c, vec3(0.2126,0.7152,0.0722));
    c = mix(vec3(mid), c, 0.87) * (0.78 + 0.26 * smoothstep(0.0,0.45,mid));
  }
  // Give shaded pavement more density while leaving the reflected lights bright.
  float density = 1.0 - smoothstep(0.0, 0.62, dot(c, vec3(0.2126, 0.7152, 0.0722)));
  c *= mix(vec3(1.0), vec3(0.67, 0.76, 0.82), density * film);
  // Cool shadows, warm highlights: the split a dusk street has between sky and lantern.
  float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(c, c * vec3(0.90, 0.98, 1.12), (1.0 - smoothstep(0.0, 0.45, luma)) * mix(0.55, 0.18, film));
  c = mix(c, c * vec3(1.06, 1.0, 0.93), smoothstep(0.5, 1.0, luma) * mix(0.5, 0.2, film));
  c = mix(vec3(luma), c, saturation);
  if (dramatic) {
    // Keep detail in black coats and let the brightest signs return towards white.
    float cool = 1.0 - smoothstep(.055,.38,luma);
    float warm = smoothstep(.16,.65,luma) * (1.0 - smoothstep(.74,1.,luma));
    float contrast = .68 + .47 * smoothstep(.035,.48,luma);
    c = mix(vec3(luma), c, 1.13) * mix(contrast,1.,smoothstep(.58,.98,luma));
    c *= vec3(1.) + cool * vec3(-.22,.025,.19) + warm * vec3(.13,.01,-.15);
    c += vec3(.001,.002,.0035) * cool;
  }
  float vignette = 1.0 - smoothstep(0.25, 1.05, length(centre * vec2(1.0, 0.82)));
  c *= mix(1.0 - vignetteDepth, 1.0, vignette * vignette * (3.0 - 2.0 * vignette));
  c = mix(c, vec3(0.55, 0.04, 0.05), hurt * (1.0 - vignette) * 0.8);
  c = pow(max(c, 0.0), vec3(1.0 / 2.2));
  // Film grain: soft clumps a couple of pixels across, as the crystals of a stock are, in two sizes laid over
  // each other so no grid shows. It changes twenty-four times a second. Stock shows its grain most in the middle
  // tones: how much is left in the deep shadows and in the highlights is set apart.
  int frame = int(time * 24.0);
  float thrown = clumps(gl_FragCoord.xy, grainSize, frame) * 0.65 + clumps(gl_FragCoord.yx + 31.7, grainSize * 1.9, frame + 7919) * 0.35;
  float tone = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c += thrown * grain * mix(grainShadows, 1.0, smoothstep(0.0, 0.3, tone)) * mix(1.0, grainLights, smoothstep(0.35, 0.9, tone));
  gl_FragColor = vec4(c, 1.0);
}`,Hr=5;function w1(s,e,t=!1){const n=new pi(4,4,{type:Zi,samples:s,depthBuffer:!0,depthTexture:new Aa(4,4)}),i=[],r=[],o=()=>new pi(4,4,{type:Zi,depthBuffer:!1,minFilter:ln,magFilter:ln});for(let j=0;j<Hr;j++)i.push(o()),r.push(o());const a=(j,F)=>new Yn({vertexShader:g1,fragmentShader:j,uniforms:F,depthTest:!1,depthWrite:!1}),c={value:!1},l={value:!1},u={value:null},h=a(m1,{frameMap:{value:null},history:{value:null},elapsed:{value:0}});let d=o(),f=o(),p=-1;d.setSize(1,1),f.setSize(1,1);const v=a(v1,{map:{value:null},texel:{value:new Je},threshold:{value:1.05}}),g=a(b1,{map:{value:null},texel:{value:new Je}}),m=a(x1,{map:{value:null},above:{value:null},texel:{value:new Je},spread:{value:1.4}}),_=o(),x=o(),b=a(t?`#define STREET_CONTACT
`+Yh:Yh,{depth:{value:n.depthTexture},projection:{value:new mt},projectionInverse:{value:new mt},viewInverse:{value:new mt},eye:{value:new L},size:{value:new Je},near:{value:.1},far:{value:600},time:{value:0},haze:{value:.0065},aoReach:{value:.8},...e.uniforms}),S=a(_1,{map:{value:_.texture},texel:{value:new Je}}),E=a(M1,{map:{value:null},bloom:{value:null},air:{value:x.texture},bloomGain:{value:.085},exposure:{value:1.12},time:{value:0},film:{value:0},saturation:{value:1.12},cameraResponse:c,dramatic:l,meterMap:u,hurt:{value:0},texel:{value:new Je},ao:{value:1.15},aoShade:{value:new L(.085,.075,.17)},vignetteDepth:{value:.46},grain:{value:.012},grainSize:{value:2.4},grainLights:{value:.3},grainShadows:{value:.6}}),A=o(),I=a(y1,{map:{value:n.texture},depth:{value:n.depthTexture},near:{value:.1},far:{value:600},focus:{value:10},radius:{value:.0085},sharpTo:{value:.3},softAt:{value:.85},aspect:{value:1}}),M={dof:I.uniforms.radius,dofSharpTo:I.uniforms.sharpTo,dofSoftAt:I.uniforms.softAt,ao:E.uniforms.ao,aoReach:b.uniforms.aoReach,vignette:E.uniforms.vignetteDepth,grain:E.uniforms.grain,grainSize:E.uniforms.grainSize,grainLights:E.uniforms.grainLights,grainShadows:E.uniforms.grainShadows,exposure:E.uniforms.exposure,bloom:E.uniforms.bloomGain,film:E.uniforms.film,saturation:E.uniforms.saturation,haze:b.uniforms.haze},y=new ht(new ni(2,2),v);y.frustumCulled=!1;const P=new Ql,k=new Pa(-1,1,1,-1,0,1);P.add(y);function O(j,F,z){y.material=F,j.setRenderTarget(z),j.render(P,k)}return{scene:n,look:M,cameraResponse:c,dramatic:l,compile(j){const F=j.getRenderTarget();try{j.setRenderTarget(A);for(const z of[b,S,I,h,v,g,m])y.material=z,j.compile(P,k);j.setRenderTarget(null),y.material=E,j.compile(P,k)}finally{j.setRenderTarget(F)}},resize(j,F){n.setSize(j,F),A.setSize(j,F),_.setSize(Math.max(2,Math.floor(j/2)),Math.max(2,Math.floor(F/2))),x.setSize(_.width,_.height);let z=j,se=F;for(let H=0;H<Hr;H++)z=Math.max(2,Math.floor(z/2)),se=Math.max(2,Math.floor(se/2)),i[H].setSize(z,se),r[H].setSize(z,se)},finish(j,F,z,se,H,Q){const q=b.uniforms;q.projection.value.copy(F.projectionMatrix),q.projectionInverse.value.copy(F.projectionMatrixInverse),q.viewInverse.value.copy(F.matrixWorld),q.eye.value.copy(F.position),q.size.value.set(_.width,_.height),q.near.value=F.near,q.far.value=F.far,q.time.value=z,O(j,b,_),S.uniforms.texel.value.set(1/_.width,1/_.height),O(j,S,x),I.uniforms.near.value=F.near,I.uniforms.far.value=F.far,I.uniforms.focus.value=H,I.uniforms.aspect.value=n.width/n.height,O(j,I,A),c.value?(h.uniforms.frameMap.value=A.texture,h.uniforms.history.value=p<0?A.texture:d.texture,h.uniforms.elapsed.value=p<0?-1:Math.min(.25,Math.max(0,z-p)),O(j,h,f),[d,f]=[f,d],u.value=d.texture,p=z):p=-1,Q?.(A);const ie=A.texture;v.uniforms.map.value=ie,v.uniforms.texel.value.set(1/n.width,1/n.height),O(j,v,i[0]);for(let J=1;J<Hr;J++){const he=i[J-1];g.uniforms.map.value=he.texture,g.uniforms.texel.value.set(1/he.width,1/he.height),O(j,g,i[J])}let Ee=i[Hr-1];for(let J=Hr-2;J>=0;J--)m.uniforms.map.value=Ee.texture,m.uniforms.above.value=i[J].texture,m.uniforms.texel.value.set(1/Ee.width,1/Ee.height),O(j,m,r[J]),Ee=r[J];E.uniforms.map.value=ie,E.uniforms.bloom.value=Ee.texture,E.uniforms.time.value=z,E.uniforms.hurt.value=se,O(j,E,null)}}}const S1={film:.72,saturation:1.03,exposure:.9,bloom:.11,haze:.008,ao:.92,aoReach:.32,dof:.0038,vignette:.48,grain:.01,grainSize:1.7,flare:.5};function E1(s,e){Object.fromEntries(Object.entries(s).map(([t,n])=>[t,n.value]));for(const[t,n]of Object.entries(S1)){const i=s[t];i&&(i.value=n)}}function Kt(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const kd='"Yu Gothic", "Hiragino Kaku Gothic ProN", "Noto Sans JP", "Meiryo", sans-serif',mn='"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif JP", "MS Mincho", serif';let $r=1;function Ul(s,e){const t=$r;$r=s;try{return e()}finally{$r=t}}function Cn(s,e,t,n=!1){const i=document.createElement("canvas");i.width=Math.max(8,Math.round(s*$r)),i.height=Math.max(8,Math.round(e*$r));const r=i.getContext("2d");r.scale(i.width/s,i.height/e),t(r,s,e);const o=new nu(i);return o.colorSpace=cn,o.anisotropy=4,n&&(o.wrapS=o.wrapT=Ai),o}function T1(s,e,t,n,i,r,o){const a=[...e],c=Math.min(r*1.12,(i-n)/a.length);s.font="700 "+Math.min(r,c*.95)+"px "+o,s.textAlign="center",s.textBaseline="middle";const l=(n+i)/2-c*(a.length-1)/2;a.forEach((u,h)=>{u==="ー"?(s.save(),s.translate(t,l+c*h),s.rotate(Math.PI/2),s.fillText(u,0,0),s.restore()):s.fillText(u,t,l+c*h)})}function Ud(s,e,t){return Cn(Math.round(e*96),Math.round(t*96),(i,r,o)=>{i.fillStyle=s.ground,i.fillRect(0,0,r,o);const a=i.createRadialGradient(r/2,o/2,0,r/2,o/2,Math.max(r,o)*.7);a.addColorStop(0,"rgba(255,255,255,0.14)"),a.addColorStop(1,"rgba(0,0,0,0.22)"),i.fillStyle=a,i.fillRect(0,0,r,o),s.edge&&(i.strokeStyle=s.edge,i.lineWidth=Math.max(4,Math.min(r,o)*.05),i.strokeRect(i.lineWidth,i.lineWidth,r-i.lineWidth*2,o-i.lineWidth*2)),i.fillStyle=s.ink;const c=s.font??kd,l=Math.min(r,o)*.14;if(s.vertical){const u=s.small?o*.86:o-l;T1(i,s.text,r/2,l,u,r*.66,c),s.small&&(i.font="700 "+r*.2+"px "+c,i.fillText(s.small,r/2,o*.93,r*.86))}else{const u=Math.min(o*(s.small?.52:.66),(r-l*2)/[...s.text].length*1.02);i.font="700 "+u+"px "+c,i.textAlign="center",i.textBaseline="middle",i.fillText(s.text,r/2,s.small?o*.42:o*.53,r-l*2),s.small&&(i.font="600 "+o*.17+"px "+c,i.fillText(s.small,r/2,o*.82,r-l*2))}})}function Jh(s){return s.colorSpace=qn,s}function na(s,e,t,n,i,r,o){const a=Math.round(128*Math.min(.95,Math.abs(o))),c=o>0?1:-1;s.fillStyle="rgb("+(128+c*a)+",128,200)",s.fillRect(e,t,r,i),s.fillStyle="rgb("+(128-c*a)+",128,200)",s.fillRect(e+n-r,t,r,i),s.fillStyle="rgb(128,"+(128-c*a)+",200)",s.fillRect(e,t,n,r),s.fillStyle="rgb(128,"+(128+c*a)+",200)",s.fillRect(e,t+i-r,n,r)}const Zh=new Map,dr=3;function fu(s){return[{x:.16,y:30,w:.68,h:62,bar:!0},{x:.24,y:20,w:.52,h:80,bar:!1},{x:.05,y:34,w:.9,h:54,bar:!0}][s%dr]}function Nd(s,e=!1){const t=s+(e?dr:0),n=Zh.get(t);if(n)return n;const i=128,r=i*2,o=fu(s),a=[0,1,2,3].map(f=>({x:f%2*i+i*o.x,y:Math.floor(f/2)*i+o.y,w:i*o.w,h:o.h,unit:!e&&(f===1||f===2)})),c=Cn(r,r,f=>{f.clearRect(0,0,r,r);for(let p=0;p<2;p++)f.fillStyle="#24262a",f.fillRect(0,p*i+118,r,5),f.fillStyle="#3b3d42",f.fillRect(0,p*i+123,r,3);for(const p of a)f.fillStyle="#15181d",f.fillRect(p.x-4,p.y-4,p.w+8,p.h+8),f.fillStyle="#1d242e",f.fillRect(p.x,p.y,p.w,p.h),f.fillStyle="rgba(120,150,190,0.18)",f.fillRect(p.x,p.y,p.w*.5,p.h),f.fillStyle="#0e1013",o.bar?f.fillRect(p.x+p.w/2-1.5,p.y,3,p.h):f.fillRect(p.x-6,p.y+p.h+4,p.w+12,4),p.unit&&s%dr!==2&&(f.fillStyle="#b9bdbf",f.fillRect(p.x+p.w*.1,p.y+p.h+8,p.w*.45,18),f.fillStyle="#6c7275",f.fillRect(p.x+p.w*.14,p.y+p.h+11,p.w*.2,11))},!0),l=Cn(r,r,f=>{f.fillStyle="#000",f.fillRect(0,0,r,r);for(const p of a)f.fillStyle="#fff",f.fillRect(p.x,p.y,p.w,p.h),!e&&(f.fillStyle="#000",o.bar&&f.fillRect(p.x+p.w/2-1.5,p.y,3,p.h))},!0),u=Jh(Cn(r,r,f=>{f.fillStyle="rgb(128,128,255)",f.fillRect(0,0,r,r);for(let p=0;p<2;p++)na(f,-8,p*i+116,r+16,12,3,-.7);for(const p of a)f.fillStyle="rgb(128,128,255)",f.fillRect(p.x-4,p.y-4,p.w+8,p.h+8),na(f,p.x-5,p.y-5,p.w+10,p.h+10,4,.8),o.bar&&na(f,p.x+p.w/2-3,p.y,6,p.h,2,-.5),p.unit&&s%dr!==2&&na(f,p.x+p.w*.1,p.y+p.h+8,p.w*.45,18,3,-.8)},!0)),h=Jh(Cn(r,r,f=>{f.fillStyle="rgb(0,178,0)",f.fillRect(0,0,r,r);const p=Kt(s+7);for(let v=0;v<16;v++)f.fillStyle="rgba(0,"+Math.round(70+p()*60)+",0,0.5)",f.fillRect(p()*r,p()*r,2+p()*5,30+p()*110);for(const v of a)f.fillStyle="rgb(0,120,0)",f.fillRect(v.x-4,v.y-4,v.w+8,v.h+8),f.fillStyle="rgb(0,14,0)",f.fillRect(v.x,v.y,v.w,v.h)},!0)),d={map:c,glow:l,normal:u,rough:h};return Zh.set(t,d),d}const A1=[[255,217,160],[255,231,194],[255,201,128],[214,236,255],[233,246,255],[196,240,232]];function Fd(s,e,t,n){const i=new Uint8Array(t*e*4),r=Kt(s);for(let a=0;a<t*e;a++){const c=r()<n?A1[r()<.7?Math.floor(r()*3):3+Math.floor(r()*3)]:null;i.set([c?.[0]??0,c?.[1]??0,c?.[2]??0,255],a*4)}const o=new Ea(i,t,e);return o.colorSpace=cn,o.needsUpdate=!0,o}function Od(s){return Cn(256,256,(e,t,n)=>{const i=Kt(s);for(let r=0;r<n;r+=8){const o=96+Math.floor(i()*22),a=e.createLinearGradient(0,r,0,r+8);a.addColorStop(0,"rgb("+(o+30)+","+(o+32)+","+(o+36)+")"),a.addColorStop(.6,"rgb("+o+","+(o+2)+","+(o+6)+")"),a.addColorStop(1,"rgb(40,42,46)"),e.fillStyle=a,e.fillRect(0,r,t,8)}for(let r=0;r<26;r++)e.fillStyle="rgba(60,40,20,"+(.05+i()*.12)+")",e.fillRect(i()*t,i()*n,3+i()*10,20+i()*110)},!0)}function zd(s,e){return Cn(256,256,(t,n,i)=>{const r=Kt(s);for(let o=0;o<n;o+=32){const a=.8+r()*.4;t.fillStyle="rgb("+e.map(c=>Math.round(c*a)).join(",")+")",t.fillRect(o,0,32,i),t.strokeStyle="rgba(0,0,0,0.22)";for(let c=0;c<9;c++){t.lineWidth=.6+r(),t.beginPath();const l=o+2+r()*28;t.moveTo(l,0),t.bezierCurveTo(l+r()*6-3,i*.3,l+r()*6-3,i*.7,l+r()*4-2,i),t.stroke()}t.fillStyle="rgba(0,0,0,0.5)",t.fillRect(o,0,1.5,i)}},!0)}function Bd(){const s=Kt(732);return Cn(512,512,e=>{function t(i,r,o,a,c){e.beginPath(),e.moveTo(i,r),e.lineTo(o,a),e.lineWidth=c,e.strokeStyle="#675637",e.stroke()}function n(i,r,o,a){e.save(),e.translate(i,r),e.rotate(o),e.scale(a,a*(.32+s()*.39));const c=74+s()*31,l=25+s()*17+(490-r)*.027;for(const u of[-1,1])e.fillStyle=`hsl(${c}, ${32+s()*19}%, ${l+u*4}%)`,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(.28,.61*u,.7,.27*u,1,-.07),e.quadraticCurveTo(.6,.04,0,0),e.fill();e.restore()}t(256,511,240,96,7);for(let i=0;i<11;i++){const r=449-i*33,o=256-(511-r)*.039,a=(i%2?1:-1)*(125+s()*50)*(1-.004*i*i),c=-Math.min(r-72,60+s()*90);t(o,r,o+a,r+c,3.5);for(let l=0;l<=10;l++){const u=.13+l*.087,h=Math.atan2(c,a)+(l===10?0:(l%2?1:-1)*(.5+s()*.94));n(o+u*a,r+u*c,h,43+s()*26)}}n(240,96,-1.5,76)})}function Hd(){return Cn(256,256,s=>{s.translate(128,128),s.strokeStyle="#ece0b9";for(let e=0;e<36;e++)s.beginPath(),s.moveTo(20,0),s.lineTo(123,0),s.lineWidth=2.4,s.stroke(),s.rotate(Math.PI/18);for(const e of[23,78,123])s.beginPath(),s.arc(0,0,e,0,Math.PI*2),s.lineWidth=e===123?7:3,s.stroke(),e===23&&(s.fillStyle="#dfba6d",s.fill())})}function Gd(s,e,t){return Cn(512,256,n=>{const i=Kt(s);n.fillStyle=e,n.fillRect(0,0,512,256);const r=["#993b30","#356163","#ebe2cc","#a57b42","#37405a","#71938b"];for(let a=0;a<4;a++){const c=8+a*126;if(n.fillStyle=t?"#384756":"#593222",n.fillRect(c,43,119,201),n.fillStyle=t?"#85979d":"#2b211b",n.fillRect(c+5,48,109,182),t)for(let l=0;l<6;l++){const u=c+10+l%2*51,h=56+Math.floor(l/2)*57;n.fillStyle="#ece6d4",n.fillRect(u,h,46,51),n.fillStyle=r[Math.floor(i()*5)],n.fillRect(u+3,h+3,40,6),n.fillStyle="#adaca3",n.fillRect(u+5,h+13,23,24),n.fillRect(u+30,h+13,9,14),n.fillRect(u+5,h+41,27,3)}else for(let l=0;l<5;l++){const u=81+l*36;for(let h=0;h<9;h++){const d=c+7+h*12,f=16+Math.floor(i()*12);n.fillStyle=r[(Math.floor(h/3)+l+a*2)%r.length],n.fillRect(d,u-f,10,f),n.fillStyle="rgba(255,235,194,0.74)",n.fillRect(d,u-f+4,10,4),n.fillStyle="rgba(0,0,0,0.23)",n.fillRect(d+7,u-f,3,f)}n.fillStyle="#d4ac7d",n.fillRect(c+4,u,111,3)}n.fillStyle="#fffbe1",n.fillRect(c+8,29,103,5)}const o=n.createLinearGradient(0,0,0,256);o.addColorStop(0,"rgba(66,39,26,0.2)"),o.addColorStop(.22,"rgba(255,234,184,0.12)"),o.addColorStop(1,"rgba(26,16,10,0.65)"),n.fillStyle=o,n.fillRect(0,0,512,256)})}function Vd(s,e){return Cn(256,128,(t,n,i)=>{const r=Kt(s),o=t.createLinearGradient(0,0,0,i);o.addColorStop(0,e),o.addColorStop(1,"#1a1410"),t.fillStyle=o,t.fillRect(0,0,n,i);for(let a=0;a<3;a++){t.fillStyle="rgba(20,12,6,0.7)",t.fillRect(0,22+a*24,n,3);for(let c=0;c<22;c++){t.fillStyle="hsla("+Math.floor(r()*360)+",70%,"+(40+r()*35)+"%,0.9)";const l=8+r()*11;t.fillRect(4+c*11.5,22+a*24-l,8,l)}}t.fillStyle="rgba(10,8,6,0.85)",t.fillRect(0,i*.78,n,i*.22),t.fillStyle="#07080a";for(let a=0;a<=4;a++)t.fillRect(a*(n/4)-2,0,4,i);t.fillRect(0,0,n,5)})}function Wd(s,e){return Cn(128,32,(t,n,i)=>{for(let r=0;r<n;r+=16)t.fillStyle=r/16%2?s:e,t.fillRect(r,0,16,i);t.fillStyle="rgba(0,0,0,0.25)",t.fillRect(0,i-5,n,5)},!0)}function du(s){return Cn(128,128,(e,t,n)=>{e.fillStyle=s,e.fillRect(0,0,t,n),e.fillStyle="rgba(0,0,0,0.08)";for(let i=0;i<n;i+=4)e.fillRect(0,i,t,1);e.fillStyle="rgba(235,215,170,0.75)",e.fillRect(0,n*.44,t,n*.12),e.fillStyle="rgba(30,25,20,0.7)",e.fillRect(t*.12,n*.68,t*.4,n*.06),e.fillRect(t*.12,n*.78,t*.26,n*.05),e.strokeStyle="rgba(0,0,0,0.45)",e.lineWidth=3,e.strokeRect(1.5,1.5,t-3,n-3)})}function jd(s){return Cn(128,160,(e,t,n)=>{e.fillStyle="#8f1414",e.fillRect(0,0,t,n);const i=e.createLinearGradient(0,0,t,0);i.addColorStop(0,"rgba(0,0,0,0.28)"),i.addColorStop(.3,"rgba(255,255,255,0.05)"),i.addColorStop(.7,"rgba(0,0,0,0.12)"),i.addColorStop(1,"rgba(0,0,0,0.3)"),e.fillStyle=i,e.fillRect(0,0,t,n),e.fillStyle="#f4ead8",e.font="700 96px "+mn,e.textAlign="center",e.textBaseline="middle",s==="ー"?e.fillRect(t*.2,n*.5,t*.6,12):e.fillText(s,t/2,n*.54)})}function R1(){return Cn(1024,512,(s,e,t)=>{const n=s.createLinearGradient(0,0,0,t);n.addColorStop(0,"#0a1230"),n.addColorStop(.3,"#1c2a5c"),n.addColorStop(.44,"#4a3a72"),n.addColorStop(.5,"#9a5468"),n.addColorStop(.54,"#d98a5a"),n.addColorStop(.6,"#2a2440"),n.addColorStop(1,"#0b0c16"),s.fillStyle=n,s.fillRect(0,0,e,t);const i=Kt(77);for(let r=0;r<90;r++){const o=i()*e,a=t*(.16+i()*.33),c=60+i()*190,l=6+i()*20,u=s.createRadialGradient(o,a,0,o,a,c),h=a>t*.4;u.addColorStop(0,h?"rgba(255,170,130,0.22)":"rgba(18,24,56,0.5)"),u.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=u,s.save(),s.translate(o,a),s.scale(1,l/c*2.4),s.translate(-o,-a),s.fillRect(o-c,a-c,c*2,c*2),s.restore()}})}function C1(s){const n=Kt(s),i=[];for(let o=0;o<1024;){const a=40+n()*90,c=120+n()*340,l=[];for(let u=0;u<c/9;u++)for(let h=0;h<a/9;h++)n()<.3&&l.push([h*9+3,u*9+4,n()<.75?"#ffdca8":"#cfe8ff"]);i.push({x:o,w:a,h:c,lights:l}),o+=a+n()*14}const r=o=>Cn(1024,512,a=>{a.clearRect(0,0,1024,512);for(const c of i){a.fillStyle=o?"#000":"#141a2c",a.fillRect(c.x,512-c.h,c.w,c.h);for(const[l,u,h]of c.lights)a.fillStyle=h,a.fillRect(c.x+l,512-c.h+u,4,5);c.h>380&&(a.fillStyle="#ff3020",a.fillRect(c.x+c.w/2-2,512-c.h-4,4,4))}});return{map:r(!1),glow:r(!0)}}const P1=Object.freeze(Object.defineProperty({__proto__:null,atDetail:Ul,brush:mn,carton:du,curtain:jd,displayWall:Gd,fanGuard:Hd,interior:Vd,japanese:kd,leafSpray:Bd,litWindows:Fd,paint:Cn,seeded:Kt,shutter:Od,sign:Ud,sky:R1,skyline:C1,stripes:Wd,windowShape:fu,windowStyles:dr,windows:Nd,wood:zd},Symbol.toStringTag,{value:"Module"})),I1=new Ra(1,1,6,14).scale(.2,.2,.118),L1=new Xi(1,14,10).scale(.185,.15,.125),ia=new Ra(1,1,4,8),Qh=new Xi(.108,16,12),D1=new Xi(.116,16,10,0,Math.PI*2,0,Math.PI*.6),k1=new Ci(.1,.07,.26),U1=new Ci(.14,.2,.02),N1=new mo(.045,.05,.1,8),$h=new Map,tr=(s,e=.82)=>{let t=$h.get(s);return t||$h.set(s,t=new Ft({color:s,roughness:e})),t};function Gr(s){const e=new Gt,t=new Gt,n=s.tall??1,i=s.broad??1;e.add(t),t.scale.set(n*i,n,n*i);const r=tr(s.jacket),o=tr(s.trousers),a=tr(s.skin,.6),c=new Gt;c.position.y=.93,t.add(c);const l=new ht(I1,r);l.position.y=.34,c.add(l);const u=new ht(L1,r);if(u.position.y=.04,c.add(u),s.shirt!==void 0){const H=new ht(U1,tr(s.shirt,.7));H.position.set(0,.5,.108),c.add(H)}const h=new ht(N1,a);h.position.y=.69,c.add(h);const d=new Gt;d.position.y=.82,c.add(d);const f=new ht(Qh,a);f.scale.set(.92,1.12,1),d.add(f);const p=new ht(D1,tr(s.hair,.9));p.scale.set(.96,1.12,1.04),p.position.set(0,.012,-.012),p.rotation.x=-.25,d.add(p);function v(H){const Q=new Gt;Q.position.set(H*.232,.58,0);const q=new ht(ia,r);q.scale.set(.055,.2,.055),q.position.y=-.16,Q.add(q);const ie=new Gt;ie.position.y=-.31,Q.add(ie);const Ee=new ht(ia,r);Ee.scale.set(.048,.18,.048),Ee.position.y=-.14,ie.add(Ee);const J=new ht(Qh,a);return J.scale.setScalar(.42),J.position.y=-.3,ie.add(J),c.add(Q),{pivot:Q,elbow:ie}}function g(H){const Q=new Gt;Q.position.set(H*.1,.93,0);const q=new ht(ia,o);q.scale.set(.075,.26,.075),q.position.y=-.22,Q.add(q);const ie=new Gt;ie.position.y=-.45,Q.add(ie);const Ee=new ht(ia,o);Ee.scale.set(.058,.27,.058),Ee.position.y=-.21,ie.add(Ee);const J=new ht(k1,tr(1315862,.5));return J.position.set(0,-.445,.055),ie.add(J),t.add(Q),{pivot:Q,knee:ie}}const m=v(1),_=v(-1),x=g(1),b=g(-1),S=new Gt;S.position.set(0,.12,-.2),c.add(S);let E=0,A=0,I=0,M=null,y=!1,P=null,k=0,O=0,j=0,F=0,z=0;function se(H,Q){if(Q<=0)return{moveDir:z,...H,speed:k,turning:O,speeding:j};const q=e.position,ie=e.rotation.y;let Ee=H.speed,J=0;if(P){const ve=Math.hypot(q.x-P.x,q.z-P.z)/Q;if(ve<9&&(Ee=ve),ve>.05&&ve<9){const ne=q.x-P.x,ee=q.z-P.z;z=Math.atan2(ne*Math.cos(ie)-ee*Math.sin(ie),ne*Math.sin(ie)+ee*Math.cos(ie))}J=Math.atan2(Math.sin(ie-P.yaw),Math.cos(ie-P.yaw))/Q,Math.abs(J)>40&&(J=0)}P={x:q.x,z:q.z,yaw:ie};const he=k;return k+=(Ee-k)*Math.min(1,Q*8),j+=((k-he)/Q-j)*Math.min(1,Q*6),O+=(J-O)*Math.min(1,Q*8),{moveDir:z,...H,travelSpeed:Ee,speed:k,turning:O,speeding:j}}return{group:e,back:S,get lying(){return y},wear(H){M=H,t.visible=!1,e.add(H.root),H.hold.add(S),S.position.set(0,0,0)},pose(H,Q,q,ie=q){const Ee=se(H,q);if(y=!!Ee.down,M)return M.pose(Ee,Q,q,ie);if(ie<0)return;const J=Ee.down||Ee.sitting?0:gt.clamp(Math.atan(Ee.speed*(Ee.turning??0)/9.81)*.6,-.2,.2);F+=(-J-F)*Math.min(1,ie*6),t.rotation.z=F;const he=Ee.speed>.15;E+=ie*(he?2.2+Ee.speed*1.75:0),A+=((Ee.sitting?1:0)-A)*Math.min(1,ie*6),I+=((Ee.carrying?1:0)-I)*Math.min(1,ie*8);const ve=he?Math.sin(E)*Math.min(.75,.3+Ee.speed*.11):0,ne=he?Math.abs(Math.cos(E)):0,ee=Math.min(1,Ee.speed/4.4),ze=Math.sin(Q*1.6+e.id)*.012;c.position.y=.93+ne*.035*(.5+ee)+ze-A*.3,c.rotation.set((he?.05+ee*.14:0)+I*.08-A*.1,he?Math.sin(E)*-.08:0,0),d.rotation.set(Ee.eating?.32+Math.sin(Q*5+e.id)*.06:-c.rotation.x*.6,0,0);for(const[Ke,Ye]of[[x,1],[b,-1]]){const Be=ve*Ye;Ke.pivot.position.y=c.position.y,Ke.pivot.rotation.x=gt.lerp(-Be,-1.45,A),Ke.knee.rotation.x=gt.lerp(he?.12+Math.max(0,Math.cos(E)*Ye)*1.1*(.5+ee*.6):0,1.5,A)}for(const[Ke,Ye]of[[m,1],[_,-1]]){let Be=ve*-Ye*.9,Te=-(.25+ee*1),D=Ye*.06;if(I>.01&&(Be=gt.lerp(Be,.55,I),Te=gt.lerp(Te,-1.2,I),D=gt.lerp(D,Ye*.2,I)),Ee.eating?(Be=-.9+(Ye>0?Math.sin(Q*5+e.id)*.18:0),Te=-1.5):A>.5&&(Be=-.5,Te=-1.2),Ee.punch!==void 0){const we=Math.floor(Q/.45+e.id)%2===0?1:-1,Ce=Math.sin(Math.min(1,Ee.punch)*Math.PI);Be=Ye===we?-1-Ce*.55:-.9,Te=Ye===we?-1.9+Ce*1.7:-2,D=Ye*.1}Ee.wind!==void 0&&Ee.wind>0&&Ye<0&&(Be=gt.lerp(-.4,1.9,Math.min(1,Ee.wind*1.2)),Te=-1.3,D=-.5),Ke.pivot.rotation.set(Be,0,D),Ke.elbow.rotation.x=Te}Ee.wind!==void 0&&Ee.wind>0&&(c.rotation.y=-Ee.wind*.6),t.rotation.x=gt.lerp(t.rotation.x,Ee.down?-Math.PI/2:0,Math.min(1,ie*9)),t.position.y=Ee.down?.16:0,t.position.z=A*.05}}}const F1=[2303533,2896192,3817290,5982780,7304320,9080726,4667983,2046538,8007476,12169892,3099194,13223096],O1=[1711138,2303791,3093048,3882823,4866872,1844275],z1=[14726036,14264456,15253666,13606012],B1=[920847,1512207,2365972,3811868,5526618];function ef(s){const e=Kt(s*7919+13),t=n=>n[Math.floor(e()*n.length)];return{jacket:t(F1),trousers:t(O1),skin:t(z1),hair:t(B1),...e()<.55?{shirt:15328990}:{},tall:.93+e()*.12,broad:.94+e()*.12}}const Ac={player:{jacket:2767442,trousers:2237739,skin:14726036,hair:1380622,shirt:14275782,tall:1.02},thug:{jacket:6954795,trousers:1579293,skin:14264456,hair:920847,shirt:1118483,tall:1.05,broad:1.12},porter:{jacket:4214874,trousers:2830134,skin:14264456,hair:920847,tall:1.05,broad:1.1}},{smoothstep:$n,clamp:nr,lerp:sa}=gt,as={side:.26,height:.012,depth:-.05,weight:.62},H1={bag:{side:.261,height:.008,depth:.025,weight:.72},sack:{side:.223,height:.061,depth:-.04,weight:.92},carton:{...as,side:.284,depth:-.04},cans:{...as,side:.308,height:.022,depth:-.04,weight:.9},parcel:as,supper:as,broth:{...as,weight:1},mail:{...as,weight:.25},noodles:{side:.163,height:.065,depth:-.04,weight:.42},fish:{side:.194,height:.023,depth:-.05,weight:.42},trolley:{side:.19,height:1,depth:.42,weight:.85},broom:{side:.146,height:.05,depth:-.03,weight:.22},umbrella:{side:0,height:0,depth:-.105,weight:.08}};function G1(s,e,t,n=""){const i=n==="gen"?{lean:.065,width:.003,curl:.78,rate:1.48,follow:29}:n==="tetsu"||n==="tetsu-prologue"?{lean:.024,width:.024,curl:1,rate:1.72,follow:31}:n==="passerby-office"?{lean:-.021,width:-.008,curl:.69,rate:1.93,follow:42}:n==="bay-tough"?{lean:.036,width:.017,curl:1.06,rate:1.59,follow:33}:{lean:.008,width:0,curl:.88,rate:1.84,follow:38},r=me=>e.getObjectByName(me),o=r("L_Hand")?.userData.boxGripClearance,a=Number.isFinite(o)?nr(o,0,.04):0,c=r("Hip"),l=r("Pelvis"),u=["Waist","Spine01","Spine02","NeckTwist01","Head","FacialBone"].map(r),h=["L_","R_"].map((me,Ue)=>({sign:Ue?-1:1,upper:r(me+"Upperarm"),elbow:r(me+"Forearm"),hand:r(me+"Hand"),middle:r(me+"Mid1"),index:r(me+"Index1"),pinky:r(me+"Pinky1"),fingers:["Index","Mid","Ring","Pinky"].map(ge=>[1,2,3].map(Me=>r(me+ge+Me)))}));if(!c||!l||u.some(me=>!me)||h.some(me=>!me.upper||!me.elbow||!me.hand||!me.middle||!me.index||!me.pinky))return;const d=new mt,f=new vt,p=new vt,v=new vt,g=()=>new L,m=g().set(1,0,0),_=g(),x=g(),b=g(),S=(me,Ue)=>Ue.setFromMatrixPosition(me.matrixWorld).applyMatrix4(d),E={dip:0,back:0,width:0,sway:0,rest:0};let A="",I=0,M=0,y=0,P=0,k=0,O=0,j=0,F=as,z=0,se=1,H=0,Q=0,q=0,ie="",Ee=!0,J=1,he=1,ve=0,ne=0;const ee=h.flatMap(me=>[me.upper,me.elbow,me.hand]).map(me=>({joint:me,rotation:new vt,ready:!1}));function ze(me,Ue,ge,Me,qe,De){const le=me.carrying?me.load||"carton":"";P=ge,k=Me,J=1-Math.exp(-Ue*i.follow),Te=1-Math.exp(-Ue*19),q=1-$n(k+P,.03,.87),le!==ie&&(le?(A=le,F=H1[A]??as,I=A==="umbrella"||A==="carton"||Ee?1:0,se=q):(he=0,ve=M,ne=y),ie=le),Ee=!1,I+=Ue;const W=A==="trolley",U=A==="umbrella",Z=W?.21:.298;le?(y=$n(I,0,Z),M=$n(I,Z-.05,Z+.046)):(he+=Ue,y=ne*(1-$n(he,0,.26)),M=ve*(1-$n(he,0,.11)));const ue=$n(I,Z+.04,Z+.29+.14*F.weight),Pe=F.weight,xe=Math.min(y,1-ue),fe=Math.min($n(y,0,.81),1-$n(I,Z+.067,Z+.328+.14*Pe));return H=W||U?0:xe,Q=H*(.23+.77*Math.min(se,q)),z=le?Math.sin(Math.PI*$n(I,Z+.26,Z+.53+.13*Pe))*Pe:0,j=y*(U?.08:Pe),O=W?.235*y:U?0:fe*(.245+.455*Math.min(se,q)),E.rest=q*De,E.sway=De*q*(1-y)*.014*Math.sin(qe*i.rate*.48),E.width=q*(.048+i.width),E.dip=q*(-.007+(W?.029*y:0))+.4*Q+.011*j+.009*z,E.back=.183*Q+.011*j,E}function Ke(me,Ue){const ge=S(u[1],x).sub(S(u[0],_)),Me=nr(Math.atan2(ge.z,ge.y)-.41,-.09,.09),qe=Math.sin(me*i.rate)*q,De=Ue*(1-y)*(i.lean+.015*qe),le=De+(.226+Me*.4)*P+.051*k+O-.045*j,W=S(u[0],x).sub(S(c,_)),U=(.245*P+.5*Q-.056-Math.atan2(W.z,W.y))*(1-(1-y)*(1-P)*(1-q*.72));c.parent.getWorldQuaternion(p).invert().multiply(f),v.setFromAxisAngle(b.copy(m).applyQuaternion(p),U),C.copy(c.quaternion),c.quaternion.premultiply(v),v.copy(c.quaternion).invert().multiply(C),l.position.applyQuaternion(v),l.quaternion.premultiply(v),u[1].updateWorldMatrix(!0,!1);const Z=[le-.033,le-.044,le+.058,le+.155-.4*O,.91+.08*P+.6*O-.45*De],ue=1-(1-.34*k*Ue)*(1-P)*(1-y)*(1-q*.74);for(let Pe=0;Pe<Z.length;Pe++){const xe=u[Pe],fe=S(u[Pe+1],x).sub(S(xe,_)),He=Math.atan2(fe.z,fe.y),nt=1-(1-y)*(Pe===4?.46:Pe===0?.12:.29),lt=nr(Z[Pe]-He,-1.2,1.2)*nt*ue;xe.parent.getWorldQuaternion(p).invert().multiply(f),v.setFromAxisAngle(b.copy(m).applyQuaternion(p),lt),xe.quaternion.premultiply(v),u[Pe+2]?.updateWorldMatrix(!0,!1)}}let Ye=0,Be=0,Te=0;const D=g(),we=g(),Ce=g(),Se=g(),be=g(),Ne=g(),Xe=g(),ce=g(),Le=new mt,Oe=new vt,C=new vt;function w(me,Ue,ge,Me,qe){v.setFromUnitVectors(_.subVectors(ge,Ue).normalize(),x.subVectors(Me,Ue).normalize()),me.parent.getWorldQuaternion(p).invert().multiply(f),v.premultiply(p).multiply(p.invert()),C.identity().slerp(v,qe),me.quaternion.premultiply(C),me.updateWorldMatrix(!1,!0)}function Y(me){const{upper:Ue,hand:ge,sign:Me}=me,qe=A==="trolley",De=A==="broom",le=A==="umbrella",W=qe||De||le,U=A==="bag"||A==="sack"||A==="fish";if(le&&Me>0)return;S(Ue,D),S(me.elbow,we),S(ge,Ce);const Z=D.distanceTo(we),ue=we.distanceTo(Ce),xe=S(me.middle,_).distanceTo(Ce)-.093;if(Se.copy(t.position),qe)Se.set(Me*F.side,F.height+.061,F.depth-.047);else if(De)Se.add(_.set(Me*F.side-.023,F.height+Me*.085+.04,F.depth-.06));else if(le)Se.add(_.set(-.032,0,F.depth+.46*Math.tan(.24)-.062));else{const ut=A==="parcel"||A==="mail"||A==="supper"||A==="broth";Se.add(_.set(Me*(F.side+.006+(ut?a:0)),F.height+.014,F.depth-.084))}Se.addScaledVector(_.set(U?-Me*.09:0,W?-.06:-.12,1).normalize(),-xe),be.subVectors(Se,D);const fe=nr(be.length(),.08,Z+ue-.004);be.normalize(),Se.copy(D).addScaledVector(be,fe);const He=(Z*Z-ue*ue+fe*fe)/(2*fe);Ne.set(Me*.41,-1,-.66),Ne.addScaledVector(be,-Ne.dot(be)).normalize(),Xe.copy(D).addScaledVector(be,He).addScaledVector(Ne,Math.sqrt(Math.max(0,Z*Z-He*He)));const nt=$n(y,0,.94);w(Ue,D,we,Xe,nt),S(me.elbow,we),S(ge,Ce),w(me.elbow,we,Ce,Se,nt),_.subVectors(me.index.position,me.pinky.position).normalize(),x.copy(me.middle.position).normalize(),b.crossVectors(_,x).normalize(),_.crossVectors(x,b),C.setFromRotationMatrix(Le.makeBasis(_,x,b)).invert(),x.set(U?-Me*.09:0,W?-.06:-.12,1).normalize(),_.set(qe?-Me:De?-Me*.82:U?Me*.44:Me*.24,qe?0:De?-Me*.48:1,0),b.crossVectors(_,x).normalize(),_.crossVectors(x,b),Oe.setFromRotationMatrix(Le.makeBasis(_,x,b)).multiply(C),ge.parent.getWorldQuaternion(p).invert().multiply(f),ge.quaternion.slerp(Oe.premultiply(p),y),We(me,(W?.72:A==="bag"?-.068:U?.045:.04)*M-.12*(y-M),W)}const oe=g(),_e=g(),ae=new vt;function We(me,Ue,ge=!1){if(!(Math.abs(Ue)<.001)){_e.subVectors(me.index.position,me.pinky.position).normalize();for(const[Me,qe]of me.fingers.entries()){oe.copy(_e);const De=-me.sign*Ue*(ge?1.05-.066*Me:.81+.105*Me);for(const[le,W]of qe.entries()){if(!W)break;W.quaternion.premultiply(ae.setFromAxisAngle(oe,De*(le===1?1:le===0?.54:.45))),oe.applyQuaternion(v.copy(W.quaternion).invert())}}}}function Ve(me,Ue){t.visible=!ie||y>=.79,s.updateWorldMatrix(!0,!0),d.copy(s.matrixWorld).invert(),s.getWorldQuaternion(f),Ke(me,Ue);for(const le of h){le.upper.parent.getWorldQuaternion(p).invert().multiply(f),le.upper.quaternion.premultiply(v.setFromAxisAngle(b.copy(m).applyQuaternion(p),P*.266));const W=Ue*(1-y);if(!W||k+P<.001)continue;C.copy(p).invert().multiply(le.upper.quaternion),_.copy(le.elbow.position).normalize().applyQuaternion(C);const U=Math.max(0,le.sign*_.x-.21-3*i.width);x.copy(_),x.x-=le.sign*U*(.68*P+.46*k)*W,v.setFromUnitVectors(_,x.normalize()),C.premultiply(v),le.upper.quaternion.copy(p).multiply(C);const Z=.13*k*W*$n(_.z,-.33,.24);Z>.001&&le.elbow.quaternion.premultiply(v.setFromAxisAngle(b.copy(m).applyQuaternion(C.invert()),-Z))}for(const le of ee)le.ready?le.rotation.slerp(le.joint.quaternion,J):le.rotation.copy(le.joint.quaternion),le.ready=!0,le.joint.quaternion.copy(le.rotation);for(const le of h){const W=Ue*(A==="umbrella"&&le.sign>0?1:1-y);W&&(_.copy(le.middle.position).normalize().applyQuaternion(le.hand.quaternion),x.copy(le.hand.position).normalize(),v.setFromUnitVectors(_,x),le.hand.quaternion.premultiply(C.identity().slerp(v,W*(.42+.24*P))),We(le,W*i.curl*(.09+.47*P+.04*k)))}if(y<=0)return;for(const le of h)le.upper.updateWorldMatrix(!1,!0);ce.addVectors(S(h[0].upper,_),S(h[1].upper,x)).multiplyScalar(.5);const ge=A==="umbrella",Me=ge?.25:A==="noodles"||A==="broom"?.27:.315,qe=A==="trolley"||ge?0:1-$n(y,.83,1),De=.052*Q;t.position.set(ce.x+(ge?-.176:0),ce.y-.302-.023*j+.021*z-F.height-De,ce.z+Me-F.depth-.064*Q),qe>0&&ie&&(t.position.y=sa(t.position.y,.816-.28*se-F.height,qe),t.position.z=sa(t.position.z,.3-.035*se-F.depth,qe)),ge&&(t.position.y+=.078),y<.99||!Ye||ge||A==="trolley"?(Ye=t.position.y,Be=t.position.z):(Ye=sa(Ye,t.position.y,Te),Be=sa(Be,t.position.z,Te),t.position.y+=nr((Ye-t.position.y)*j,-.018,.021),t.position.z+=nr((Be-t.position.z)*j,-.014,.016)),t.quaternion.identity();for(const le of h)Y(le)}return{prepare:ze,pose:Ve}}const ir=gt.clamp,tf=new WeakMap;function V1(s,e){const t=s.geometry,n=tf.get(t);if(n)return n;const i=new L,r=e.map(c=>c.getWorldPosition(new L)),o=e.map(()=>[-3,-.74,-.22,0,.24,.8,4].flatMap(c=>[-.45,0,.45].map(l=>({index:-1,y:1/0,pitch:c,bank:l}))));for(let c=0;c<t.attributes.position.count;c++){if(s.getVertexPosition(c,i).applyMatrix4(s.matrixWorld),i.y>.085)continue;const l=i.distanceToSquared(r[0])<i.distanceToSquared(r[1])?0:1;for(const u of o[l]){const h=i.y+i.z*u.pitch+i.x*u.bank;h<u.y&&(u.index=c,u.y=h)}}const a=o.map(c=>[...new Set(c.map(l=>l.index).filter(l=>l>=0))]);return tf.set(t,a),a}function W1(s,e){const t=e.getObjectByProperty("isSkinnedMesh",!0);if(!t)return;const n=["L_","R_"].map(O=>{const j=F=>t.skeleton.getBoneByName(O+F);return{ankle:j("Foot"),knee:j("Calf"),hip:j("Thigh"),offset:new L,last:new L,height:0,clearance:0}});if(n.some(O=>!O.ankle||!O.hip||!O.knee))return;s.updateMatrixWorld(!0);const i=V1(t,n.map(O=>O.ankle));if(i.some(O=>!O.length))return;const r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L,d=new L,f=new L,p=new L,v=new L,g=new vt,m=new vt,_=new vt;function x(O,j,F,z){g.setFromUnitVectors(p.subVectors(j,F).normalize(),v.subVectors(z,F).normalize()),O.parent.getWorldQuaternion(m),O.quaternion.premultiply(m).premultiply(g).premultiply(m.invert()).normalize(),O.updateWorldMatrix(!1,!0)}let b=!1,S=0,E=0;const A=new L,I=new L,M=new L,y=new L,P=e.position.x,k=e.position.z;return(O,j,F,z)=>{if(e.position.x=P,e.position.z=k,O<=0)return;s.updateWorldMatrix(!0,!1),s.updateMatrixWorld(!0);for(const[D,we]of n.entries()){we.height=1/0;for(const Ce of i[D])t.getVertexPosition(Ce,c).applyMatrix4(t.matrixWorld),we.height=Math.min(we.height,c.y)}const se=Math.min(n[0].height,n[1].height),H=ir(.002-se,-.006,.083)-.007*(z?.rest??0);S+=(H-S)*(b?1-Math.exp(-O*17):1);let Q=1/0;const q=b;b=!0;const ie=c.setFromMatrixScale(s.matrixWorld).y;I.setFromMatrixColumn(s.matrixWorld,0),M.setFromMatrixColumn(s.matrixWorld,2);const Ee=q?gt.smoothstep(y.angleTo(M)/O,5,16):0;y.copy(M),A.setFromMatrixColumn(s.matrixWorld,1).multiplyScalar(z?.dip??0).addScaledVector(M,z?.back??0).addScaledVector(I,-(z?.sway??0));const J=ir((z?.width??0)*11,0,1),he=(r.setFromMatrixPosition(n[0].hip.matrixWorld).dot(I)+r.setFromMatrixPosition(n[1].hip.matrixWorld).dot(I))*.5,ve=z?.rest??0,ne=c.setFromMatrixPosition(s.matrixWorld),ee=ne.dot(I),ze=ne.dot(M),Ke=-.56*ve*(he-ee)/(ie*ie);A.addScaledVector(I,-Ke);const Ye=D=>(c.setFromMatrixPosition(D.ankle.matrixWorld).sub(D.last),c.y=0,D.height+Math.min(.035,.017*c.length()/O)),Be=Ye(n[0])-Ye(n[1]);for(const D of n){r.setFromMatrixPosition(D.hip.matrixWorld),o.setFromMatrixPosition(D.knee.matrixWorld),a.setFromMatrixPosition(D.ankle.matrixWorld);const we=D.height+S,Ce=c.subVectors(D.last,a);Ce.y=0,D.last.copy(a);const Se=!q||Ce.lengthSq()>.35*.35,be=Se?0:Ce.length()/O,Ne=gt.smoothstep(be,.46,1.83),Xe=gt.smoothstep(F+j,.12,.85),ce=Ee*gt.smoothstep(be,4.5,7.5),Le=Ne*Math.max(Xe,ce)*(.041+.015*j);D.clearance+=(Le-D.clearance)*(1-Math.exp(-O*(Le>D.clearance?45:33)));const Oe=(1-gt.smoothstep(we,.008,.047))*(1-Ne);Se?D.offset.set(0,0,0):(D.offset.addScaledVector(Ce,Oe).multiplyScalar(Math.exp(-O*(.8+26*(1-Oe)))),D.offset.clampLength(0,.082)),d.copy(a).add(D.offset);const C=gt.smoothstep(D===n[0]?Be:-Be,0,.032),w=D.clearance*gt.lerp(C,1,j);d.y+=Math.max(.002+w-we,ir((.002-we)*Oe,-.007,.027));const Y=D===n[0]?1:-1;if(ve>0){const De=(ee-d.dot(I))/(ie*ie),le=(ze-d.dot(M))/(ie*ie);d.addScaledVector(I,De*ve).addScaledVector(M,(le-.014)*ve),d.y=gt.lerp(d.y,a.y+.002-we,ve)}d.add(A);const oe=(he-a.dot(I))/(ie*ie);d.addScaledVector(I,Y*(z?.width??0)+gt.lerp((oe+Y*.05)*J*.65,Y*.06,ve));const _e=r.distanceTo(o),ae=o.distanceTo(a);l.subVectors(d,r);const We=l.length(),Ve=_e+ae-.001,me=.013-.007*ve,Ue=ir(We-me*Math.log1p(Math.exp((We-Ve)/me)),Math.abs(_e-ae)+.001,Ve);l.normalize(),d.copy(r).addScaledVector(l,Ue);const ge=(_e*_e-ae*ae+Ue*Ue)/(2*Ue);p.subVectors(a,r).normalize(),u.subVectors(o,r),u.addScaledVector(p,-u.dot(p));const Me=u.length();f.copy(M).addScaledVector(I,Y*(.055+.19*J)),f.addScaledVector(l,-f.dot(l)).normalize();const qe=gt.smoothstep(Me/_e,.09,.55)*gt.smoothstep(u.dot(f),0,.08)*(.44-.36*J);if(u.normalize().lerp(f,1-qe),u.addScaledVector(l,-u.dot(l)),u.lengthSq()<1e-7){Q=Math.min(Q,we);continue}Q=Math.min(Q,we+d.y-a.y-A.y),h.copy(r).addScaledVector(l,ge).addScaledVector(u.normalize(),Math.sqrt(Math.max(0,_e*_e-ge*ge))),D.ankle.getWorldQuaternion(_),x(D.hip,o,r,h),a.setFromMatrixPosition(D.ankle.matrixWorld),x(D.knee,a,h,d),D.ankle.parent.getWorldQuaternion(m),D.ankle.quaternion.copy(m.invert()).multiply(_)}const Te=ir(.002-Q,-.024*(1-j),0);E+=(Te-E)*(1-Math.exp(-O*18)),e.position.x+=(z?.sway??0)+Ke,e.position.z-=z?.back??0,e.position.y-=z?.dip??0,e.position.y+=(S+Math.max(E,ir(-Q,-.024,.035)))/ie}}function j1(s){const e=new Map,t=new Map,n=s.clone();return Xd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Xd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Xd(s.children[n],e.children[n],t)}const X1=[{eyes:[16.48,907.68,-17.88,907.68],size:[8.22,2.38,3.82,.085],depth:[29,42],levels:[888,928,870]},{eyes:[18.81,905.39,-16.52,905.11],size:[7.98,2.22,3.94,.052],depth:[42,53],levels:[887,930,867]},{eyes:[19.28,914.36,-17.68,914.52],size:[7.16,2.02,3.4,.104],depth:[41,52],levels:[893,937,874]}];function q1(s){const e=s.portraitFit;if(!e)return X1[s.districtPortrait-1];const t=(n,i)=>Array.isArray(n)&&n.length===i&&n.every(Number.isFinite);if(!(!t(e.eyes,4)||!t(e.size,4)||!t(e.depth,2)||!t(e.levels,3))&&!(e.size[0]<=0||e.size[1]<=0||e.size[2]<=0||e.depth[0]>=e.depth[1]))return e}let Gi;function K1(s){return Gi||(Gi=new Ea(Uint8Array.from(atob(s),e=>e.charCodeAt(0)),64,64),Gi.wrapS=Gi.wrapT=Ai,Gi.magFilter=ln,Gi.minFilter=Si,Gi.generateMipmaps=Gi.needsUpdate=!0),Gi}const nf=`
varying vec3 skinWide;
varying vec3 faceForward;
varying vec3 faceUp;
varying vec3 skinP;
varying vec2 skinOptics;
`,Y1=`
 vec2 sq=skinField.rg*2.-1.;
 vec3 sn=vec3(sq,1.-abs(sq.x)-abs(sq.y));
 if(sn.z<0.)sn.xy=(1.-abs(sn.yx))*sign(sn.xy);
 skinWide=normalize(normalMatrix*(skinMatrix*vec4(sn,0.)).xyz);
 skinP=eyeRest;
 faceForward=normalize(normalMatrix*(skinMatrix*vec4(1.,0.,0.,0.)).xyz);
 faceUp=normalize(normalMatrix*(skinMatrix*vec4(0.,1.,0.,0.)).xyz);
 skinOptics=skinField.ba;
`,J1=`
 uniform sampler2D skinTile;
 uniform vec4 eyeSize;
 uniform vec2 eyeDepth;
 uniform vec4 skinEyes;
 uniform vec3 skinLevels;
 float zone(vec2 d,vec2 size){vec2 s=d/size;return exp(-dot(s,s));}
`,Z1=`
 vec3 rimDirect=vec3(0.);
 vec2 pe=skinP.zy-(skinP.z>0.?skinEyes.xy:skinEyes.zw);
 float face=smoothstep(812.,844.,skinP.y)*smoothstep(.032,.15,diffuseColor.r)
            *smoothstep(.024,.116,diffuseColor.r-diffuseColor.b);
 float frontFace=smoothstep(10.,28.,skinP.x);
 face*=mix(1.,smoothstep(.86,1.3,length(pe/vec2(9.5,3.8))),frontFace);
 float skin=face;
 float occ=clamp(skinOptics.x,0.,1.);
 float thin=skinOptics.y;
 vec2 cp=vec2(abs(skinP.z),skinP.y);
 float nose=zone(cp-vec2(0.,skinLevels.x),vec2(9.,15.));
 float brow=zone(cp-vec2(0.,skinLevels.y),vec2(25.,14.));
 float lip=zone(cp-vec2(0.,skinLevels.z),vec2(13.,4.));
 float cheek=zone(cp-vec2(23.,skinLevels.x+5.),vec2(13.,10.));
 float oil=clamp(nose+.65*brow+.46*cheek+.7*lip,0.,1.)*frontFace;
 vec3 pores=vec3(0.);
 #ifndef STREET_FACE
 vec2 texSkin=vec2(-skinP.z+.39*skinP.x,skinP.y+.12*skinP.x)*.101;
 pores=texture2D(skinTile,texSkin).rgb-.5;
 #ifdef USE_NORMALMAP
  vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
  vec2 du=dFdx(texSkin),dv=dFdy(texSkin);
  vec3 ax=cross(py,normal),ay=cross(normal,px);
  vec3 tx=ax*du.x+ay*dv.x,ty=ax*du.y+ay*dv.y;
  float scaleSkin=inversesqrt(max(1.e-26,max(dot(tx,tx),dot(ty,ty))));
  normal=normalize(normal+skin*.29*(tx*pores.x+ty*pores.y)*scaleSkin);
 #endif
 #endif
 float dry=clamp(.54-.21*oil+.24*pores.b+.1*occ,.32,.67);
 material.roughness=mix(material.roughness,dry,skin);
 material.specularColor=mix(material.specularColor,vec3(.026+.01*oil)*(1.-.6*occ),skin);
 material.diffuseColor*=1.+skin*(pores.b*.093-.13*occ-.034);
`,Q1=`
 {
  float rawNL=dot(geometryNormal,directLight.direction);
  float facingLight=smoothstep(.0,.82,dot(nonPerturbedNormal,directLight.direction));
  float backLight=1.-.7*max(0.,dot(geometryViewDir,directLight.direction));
  rimDirect+=directLight.color*(facingLight*backLight);
  float wideNL=dot(normalize(skinWide),directLight.direction);
  vec3 slope=mix(vec3(rawNL),vec3(wideNL),vec3(.67,.4,.24));
  vec3 wrap=vec3(.174,.132,.102)*(1.-.68*occ);
  vec3 softened=max((slope+wrap)/(1.+wrap),vec3(0.));
  float back=max(0.,-wideNL)*max(0.,dot(geometryViewDir,-directLight.direction));
  vec3 glow=vec3(.31,.116,.061)*thin*back;
  reflectedLight.directDiffuse+=skin*(softened+glow-max(rawNL,0.))*directLight.color*material.diffuseColor*RECIPROCAL_PI;
 }
`,$1={value:1},eM=`
{
 vec3 nRim = normalize(nonPerturbedNormal);
 float edge = 1. - smoothstep(.02,.71,abs(dot(nRim,geometryViewDir)));
 float up = smoothstep(-.36,.74,inverseTransformDirection(nRim,viewMatrix).y);
 float heightFade = smoothstep(285.,690.,skinP.y);
 float frame = smoothstep(13.,31.,skinP.x)*(1.-smoothstep(27.,47.,abs(skinP.z)))
               *smoothstep(835.,860.,skinP.y)*(1.-smoothstep(916.,941.,skinP.y));
 vec3 sky = vec3(0.);
 #if NUM_HEMI_LIGHTS > 0
  sky = hemisphereLights[0].skyColor * RECIPROCAL_PI;
 #endif
 vec3 bounce = reflectedLight.indirectDiffuse / max(material.diffuseColor,vec3(.006));
 vec3 energy = .054*sky*up + .105*bounce*(.26+.74*up) + .038*rimDirect;
 vec3 tint = energy/(1.+8.*energy);
 outgoingLight += districtRim*heightFade*(1.-frame)*(1.-.86*face)*edge*edge*tint;
}
`,tM=`
// The generated portrait supplies all eye colour. Only the light reflection moves.
vec2 centerEye=skinP.z>0.0?skinEyes.xy:skinEyes.zw;
vec2 ec=vec2(centerEye.x-skinP.z,skinP.y-centerEye.y);
float footprint=max(0.001,length(fwidth(ec))*.7071);
float outer=-ec.x*sign(centerEye.x);
float lidHeight=eyeSize.y*(1.0-pow(min(abs(ec.x)/eyeSize.x,1.0),1.85));
float lidY=ec.y-outer*eyeSize.w+0.38;
float aaEye=max(.18,.58*footprint);
float eyeEdge=lidHeight-abs(lidY);
float aperture=smoothstep(-aaEye,aaEye,eyeEdge)*(1.0-smoothstep(eyeSize.x-.6,eyeSize.x,abs(ec.x)));
aperture*=smoothstep(eyeDepth.x-1.,eyeDepth.x,skinP.x)*(1.-smoothstep(eyeDepth.y,eyeDepth.y+1.,skinP.x));
if(aperture>0.001 && footprint<1.5){
 vec3 forward=normalize(faceForward);
 vec3 sideways=normalize(cross(forward,faceUp));
 mat3 eyeView=mat3(forward,cross(sideways,forward),sideways);
 vec3 Veye=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition);
 float frontEye=smoothstep(.04,.58,dot(forward,Veye));
 vec3 shine=vec3(0.);
 vec2 slopeEye=vec2(ec.x,ec.y+.24)/(eyeSize.z*1.35);
 vec3 normalEye=normalize(eyeView*vec3(sqrt(max(.05,1.-dot(slopeEye,slopeEye))),slopeEye.y,-slopeEye.x));
 #if NUM_DIR_LIGHTS > 0
 for(int e=0;e<NUM_DIR_LIGHTS;e++){
  vec3 L=directionalLights[e].direction;
  vec3 radiance=directionalLights[e].color;
  vec3 halfEye=normalize(L+Veye);
  float q=length(normalEye-halfEye);
  float widthEye=sqrt(.008+pow(.38*footprint/eyeSize.z,2.0));
  float sparkle=exp(-q*q/(widthEye*widthEye))*.008/(widthEye*widthEye);
  float reflection=exp(-q*q*23.);
  float fresnel=.022+.978*pow(1.-clamp(dot(normalEye,Veye),0.,1.),5.);
  float wet=.065*min(.065,fresnel);
  // A soft fill should not read as a second sharp point source.
  float sizeResponse=smoothstep(.35,.91,max(radiance.r,max(radiance.g,radiance.b)));
  shine+=radiance*(mix(.0006,.010,sizeResponse)*sparkle+wet*reflection)*smoothstep(-.05,.32,dot(forward,L));
 }
 #endif
 #if defined(DISTRICT_LAMP) && !defined(STREET_FACE)
  vec3 localL=normalize(mat3(viewMatrix)*(keyAt.xyz-vGiPos));
  float facing=max(0.,dot(localL,forward));
  float qLamp=length(normalEye-normalize(localL+Veye));
  shine+=keyReach(vGiPos)*(.004*exp(-qLamp*qLamp*58.)*facing)*keySeen(vGiPos,giNormal);
 #endif
 outgoingLight+=min(shine,vec3(.006))*frontEye*aperture*smoothstep(.04,.79,eyeEdge)*(1.-smoothstep(.65,1.5,footprint));
}
`,nM=`
 #ifdef USE_MAP
  vec3 hx=dFdx(-vViewPosition), hy=dFdy(-vViewPosition);
  vec3 along=hy*dFdx(vMapUv.x)-hx*dFdy(vMapUv.x);
  along*=inversesqrt(max(1.e-26,dot(along,along)));
 #endif
`,iM=`
 #ifdef USE_MAP
 {
  vec3 halfway=normalize(directLight.direction+geometryViewDir);
  float d=dot(along,halfway);
  float litStrand=max(0.,dot(geometryNormal,directLight.direction));
  reflectedLight.directSpecular+=directLight.color*litStrand*.028*exp(-d*d*34.);
 }
 #endif
`;function sf(s,e){return(n=>n.replace(/RE_Direct\(\s*directLight,[^;]*;/g,i=>i+e))(s.replace("#include <lights_fragment_begin>",Et.lights_fragment_begin))}function sM(s){const e=s.geometry,t=e.getAttribute("_skinfield");if(!t||e.hasAttribute("eyeRest"))return;const n=new sn(new Float32Array(t.count*3),3),i=new L;for(let r=0;r<t.count;r++)s.getVertexPosition(r,i).applyMatrix4(s.matrixWorld).multiplyScalar(1e3),n.setXYZ(r,i.x,i.y,i.z);e.setAttribute("eyeRest",n),e.setAttribute("skinField",t)}const rf=new WeakSet;function rM(s){if(!(s instanceof ht))return;const e=s.material;if(!(e instanceof Ft)||rf.has(e))return;const t=e.userData.districtHair===1,n=q1(e.userData);if(!t&&(!n||!s.geometry.hasAttribute("eyeRest")))return;const i=e.userData.street===!0;t&&(e.depthWrite=!1,e.forceSinglePass=!0),rf.add(e);const r=e.onBeforeRender;let o;e.onBeforeRender=function(...a){if(r.apply(this,a),o===e.onBeforeCompile)return;const c=e.onBeforeCompile,l=e.customProgramCacheKey();e.customProgramCacheKey=()=>l+(t?"-strands":i?"-street-face":"-portrait"),o=e.onBeforeCompile=function(u,h){if(c.call(this,u,h),t){u.fragmentShader=sf(u.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+nM),iM);return}if(!n)return;const d=(i?`#define STREET_FACE
`:"")+(u.uniforms.keyMap?`#define DISTRICT_LAMP
`:"");Object.assign(u.uniforms,{districtRim:$1,skinEyes:{value:new _t().fromArray(n.eyes)},eyeSize:{value:new _t().fromArray(n.size)},eyeDepth:{value:new Je().fromArray(n.depth)},skinLevels:{value:new L().fromArray(n.levels)}}),i||(u.uniforms.skinTile={value:K1(e.userData.skinGrain)}),u.vertexShader=d+`attribute vec3 eyeRest; attribute vec4 skinField;
`+nf+u.vertexShader.replace("#include <skinnormal_vertex>",`#include <skinnormal_vertex>
`+Y1),u.fragmentShader=d+`uniform float districtRim;
`+nf+J1+sf(u.fragmentShader,Q1).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
`+Z1).replace("#include <aomap_fragment>",`#include <aomap_fragment>
reflectedLight.indirectDiffuse*=1.-.78*skin*occ;`).replace("#include <opaque_fragment>",eM+tM+`
#include <opaque_fragment>`)},e.needsUpdate=!0}}async function oM(s,e,...t){const n=await s.loadAsync(e),i=[];n.scene.traverse(o=>{i.push({node:o,position:o.position.clone(),quaternion:o.quaternion.clone()})});const r=[...n.animations];for(const o of t){const[a,c]=await Promise.all([s.loadAsync(o),fetch(o.replace(/\.glb(\?.*)?$/,".json")).then(l=>l.ok?l.json():{}).catch(()=>({}))]);r.push(...a.animations),Object.assign(da,c)}return{scene:n.scene,clips:r,rest:i}}const da={},Nl=/twist|share|neutral/i,aM=/hand|wrist/i;function of(s,e,t,n){const i=(r,o)=>{const a=r.clone().normalize(),c=o.clone().addScaledVector(a,-o.dot(a)).normalize(),l=a.clone().cross(c);return new mt().makeBasis(a,c,l)};return new vt().setFromRotationMatrix(i(t,n).multiply(i(s,e).transpose()))}function af(s){let e=1/0,t=-1/0;const n=new L;return s.traverse(i=>{if(!i.name||Nl.test(i.name)||i.children.length===0&&!i.isBone)return;const r=i.getWorldPosition(n).y;e=Math.min(e,r),t=Math.max(t,r)}),Math.max(.01,t-e)}function cf(s){const e=new L,t=new L,n=new L;for(const o of["l","r"]){const a=nn(s,o,/foot|ankle/,!0),c=nn(s,o,/toe/,!0);a&&c&&e.add(c.getWorldPosition(n).sub(a.getWorldPosition(t)).setY(0).normalize())}const i=nn(s,"l",/thigh|upleg|upperleg/,!0),r=nn(s,"r",/thigh|upleg|upperleg/,!0);if(i&&r){const o=r.getWorldPosition(n).sub(i.getWorldPosition(t)).setY(0),a=new L(-o.z,0,o.x).normalize();if(a.lengthSq()>.5)return a.dot(e)<0?Math.atan2(-a.x,-a.z):Math.atan2(a.x,a.z)}return Math.atan2(e.x,e.z)}function cM(s,e){const t=s.scene;for(const S of s.rest)S.node.position.copy(S.position),S.node.quaternion.copy(S.quaternion);t.updateMatrixWorld(!0),e.updateMatrixWorld(!0);const n=new Map;t.traverse(S=>{S.name&&n.set(S.name,S)});const i=[],r=new Map;if(e.traverse(S=>{const E=S.isBone?n.get(S.name):void 0;if(!E)return;let A=S.parent;for(;A&&!r.has(A);)A=A.parent;r.set(S,i.length),i.push({from:E,to:S,parent:A?r.get(A):-1,fromRest:E.getWorldQuaternion(new vt),fromAt:E.getWorldPosition(new L),toAt:S.getWorldPosition(new L),stood:S.getWorldQuaternion(new vt),above:S.parent.getWorldQuaternion(new vt),now:new vt,values:[],places:null})}),!i.length)return[];const o=new vt().setFromAxisAngle(new L(0,1,0),cf(e)-cf(t)),a=o.clone().invert(),c=[],l=new L,u=new L,h=new vt,d=new Map;i.forEach((S,E)=>{const A=S.parent>=0?c[S.parent]:new vt,I=S.to.children.filter(P=>r.has(P)&&!Nl.test(P.name)),M=A.clone(),y=d.get(S.parent);if(y&&I.length===1){const P=i[r.get(I[0])];u.subVectors(P.toAt,S.toAt),l.subVectors(P.fromAt,S.fromAt).applyQuaternion(o),M.copy(of(u,y.have,l,y.want)),d.set(E,y)}else if(I.length===1&&!Nl.test(S.to.name)){const P=i[r.get(I[0])];u.subVectors(P.toAt,S.toAt),l.subVectors(P.fromAt,S.fromAt);const k=Math.min(u.length()/af(e),l.length()/af(t))>.03;u.normalize().applyQuaternion(A),l.normalize().applyQuaternion(o),k&&M.premultiply(h.setFromUnitVectors(u,l))}else if(I.length>=3&&aM.test(S.to.name)){const P=I.map(F=>i[r.get(F)]),k=P.find(F=>F.to.name.endsWith("_Mid1")),O=P.find(F=>F.to.name.endsWith("_Index1")),j=P.find(F=>F.to.name.endsWith("_Pinky1"));if(k&&O&&j){u.subVectors(k.toAt,S.toAt).normalize(),l.subVectors(k.fromAt,S.fromAt).normalize().applyQuaternion(o);const F=j.toAt.clone().sub(O.toAt),z=j.fromAt.clone().sub(O.fromAt).applyQuaternion(o);F.addScaledVector(u,-F.dot(u)).normalize(),z.addScaledVector(l,-z.dot(l)).normalize(),M.copy(of(u,F,l,z)),d.set(E,{have:F,want:z})}}c[E]=M,S.stood.premultiply(M)});const f=S=>{const E=nn(S,"",/^hip$|hips|pelvis/,!0),A=nn(S,"l",/foot|ankle/,!0);return E&&A?Math.max(.01,E.getWorldPosition(u).y-A.getWorldPosition(l).y):1},p=f(e)/f(t),v=new lu(t),g=new vt,m=new vt,_=new L,x=new L,b=s.clips.map(S=>{const E=S.tracks.reduce((y,P)=>P.times.length>y.length?P.times:y,S.tracks[0].times),A=new Set(S.tracks.filter(y=>y.name.endsWith(".position")).map(y=>y.name.slice(0,-9)));for(const y of i)y.values=[],y.places=A.has(y.from.name)?[]:null;const I=v.clipAction(S);I.play();for(const y of E){v.setTime(Math.min(y,S.duration-1e-4)),t.updateMatrixWorld(!0);for(const P of i){P.from.getWorldQuaternion(g).multiply(m.copy(P.fromRest).invert()),P.now.copy(o).multiply(g).multiply(a).multiply(P.stood);const k=P.parent>=0?i[P.parent].now:P.above;m.copy(k).invert().multiply(P.now);const O=P.values.length-4;if(O>=0&&P.values[O]*m.x+P.values[O+1]*m.y+P.values[O+2]*m.z+P.values[O+3]*m.w<0&&m.set(-m.x,-m.y,-m.z,-m.w),P.values.push(m.x,m.y,m.z,m.w),P.places){P.from.getWorldPosition(_).sub(P.fromAt).applyQuaternion(o).multiplyScalar(p).add(P.toAt);const j=P.to.parent;_.sub(j.getWorldPosition(u)).applyQuaternion(m.copy(k).invert()).divide(j.getWorldScale(x)),P.places.push(_.x,_.y,_.z)}}}I.stop(),v.uncacheClip(S);const M=[];for(const y of i)M.push(new Ps(y.to.name+".quaternion",E,y.values)),y.places&&M.push(new Is(y.to.name+".position",E,y.places));return new po(S.name,S.duration,M)});for(const S of s.rest)S.node.position.copy(S.position),S.node.quaternion.copy(S.quaternion);return b}async function lf(s,e,t,n){const i=await s.loadAsync(e);i.scene.updateMatrixWorld(!0),n&&(i.animations=cM(n,i.scene));const r=new si;i.scene.traverse(x=>{const b=x;if(!b.isMesh||(b.frustumCulled=!1,!Array.isArray(b.material)&&b.material.userData.districtHair))return;b.isSkinnedMesh?(sM(b),b.computeBoundingBox(),r.union(b.boundingBox.clone().applyMatrix4(b.matrixWorld))):(b.geometry.computeBoundingBox(),r.union(b.geometry.boundingBox.clone().applyMatrix4(b.matrixWorld)));const S=b.material;S.metalness=Math.min(S.metalness,.1),S.roughness=Math.max(S.roughness,.55)});const o=Math.max(.01,r.max.y-r.min.y),a=t/o,c=new L,l=new L;let u=0;const h=nn(i.scene,"l",/foot|ankle/),d=nn(i.scene,"l",/toe/);h&&d&&(h.getWorldPosition(c),d.getWorldPosition(l),u=-Math.atan2(l.x-c.x,l.z-c.z));const f={walk:1.35,run:3.6},p=new vt,v=new vt,g=new L;for(const x of i.animations){const b=/walk/i.test(x.name)?"walk":/run|sprint|jog/i.test(x.name)?"run":null,S=/fall|down|die|death|knock/i.test(x.name);for(const E of x.tracks){if(!E.name.endsWith(".position"))continue;const A=i.scene.getObjectByName(E.name.slice(0,-9));if(!A?.parent)continue;A.parent.getWorldQuaternion(p);const I=x.tracks.find(Q=>Q.name===A.parent.name+".quaternion");if(I){const Q=new vt(I.values[0],I.values[1],I.values[2],I.values[3]);(A.parent.parent??i.scene).getWorldQuaternion(p).multiply(Q)}v.copy(p).invert();const M=E.values,y=E.times,P=y.length,k=A.position.clone().applyQuaternion(p),O=[];for(let Q=0;Q<P;Q++)O.push(new L(M[Q*3],M[Q*3+1],M[Q*3+2]).applyQuaternion(p));const j=O[0].clone(),F=O[P-1].clone().sub(j),z=Math.hypot(F.x,F.z);if(b&&z>.2*o){f[b]=z*a/Math.max(.1,x.duration),b==="walk"&&(u=-Math.atan2(F.x,F.z));for(let Q=0;Q<P;Q++){const q=(y[Q]-y[0])/Math.max(1e-4,y[P-1]-y[0]);O[Q].x-=F.x*q,O[Q].z-=F.z*q}}let se=O[0].x-k.x,H=O[0].z-k.z;S||(se=O.reduce((Q,q)=>Q+q.x,0)/P-k.x,H=O.reduce((Q,q)=>Q+q.z,0)/P-k.z);for(let Q=0;Q<P;Q++)g.copy(O[Q]),g.x-=se,g.z-=H,g.applyQuaternion(v),M[Q*3]=g.x,M[Q*3+1]=g.y,M[Q*3+2]=g.z}}const m={walk:uf(i.scene,Ts(i.animations,/walk/i),u),run:uf(i.scene,Ts(i.animations,/run|sprint|jog/i),u)};return{role:e.startsWith("data:")?"":e.split(/[?#]/,1)[0].split(/[\\/]/).pop().replace(/(?:\.far)?\.glb$/,""),scene:i.scene,clips:i.animations,scale:a,lift:-r.min.y,turn:u,stride:f,gait:m}}function uf(s,e,t){const n=nn(s,"l",/foot|ankle/),i=nn(s,"r",/foot|ankle/),r=nn(s,"",/^hip$|hips|pelvis/);if(!e||!n||!i||!r)return null;const o=[];s.traverse(k=>{o.push([k,k.position.clone(),k.quaternion.clone()])});const a=new lu(s),c=a.clipAction(e);c.play();const l=new L(-Math.sin(t),0,Math.cos(t)),u=new L(l.z,0,-l.x),h=new L,d=new L,f=120,p=[],v=[],g=[];for(let k=0;k<f;k++)a.setTime(k/f*e.duration),s.updateMatrixWorld(!0),g.push(r.position.clone()),p.push(s.worldToLocal(n.getWorldPosition(h)).sub(s.worldToLocal(i.getWorldPosition(d))).dot(l)),v.push(s.worldToLocal(r.getWorldPosition(h)).dot(u));c.stop(),a.uncacheRoot(s);for(const[k,O,j]of o)k.position.copy(O),k.quaternion.copy(j);s.updateMatrixWorld(!0);const m=Math.max(...p),_=Math.min(...p),x=(m-_)*.25,b=(m+_)/2;let S=0,E=p[f-1]>b;for(const k of p)!E&&k>b+x?(E=!0,S++):E&&k<b-x&&(E=!1);S=Math.max(1,S);const A=Math.round(f/S),I=k=>k%f;let M=0,y=1/0;for(let k=0;k<f;k++){let O=-1/0,j=1/0;for(let z=0;z<=A;z++)O=Math.max(O,v[I(k+z)]),j=Math.min(j,v[I(k+z)]);const F=O-j+Math.abs(v[I(k+A)]-v[k])*2+Math.abs(p[I(k+A)]-p[k]);F<y&&(y=F,M=k)}let P=0;for(let k=1;k<A;k++)p[I(M+k)]>p[I(M+P)]&&(P=k);return{cycles:S,from:M/f,peak:P/A,seam:g[I(M+A)].clone().sub(g[M])}}const hf=new WeakMap,ff=new WeakMap,sr=(s,e,t)=>gt.smoothstep(t,s,e),Ts=(s,e)=>s.find(t=>e.test(t.name))??null;function nn(s,e,t,n=!1){let i=null;return s.traverse(r=>{if(i||!(n||r.isBone))return;const o=r.name.toLowerCase();if(t.test(o)){if(e){const a=/(^|[^a-z])l([^a-z]|$)|left/.test(o),c=/(^|[^a-z])r([^a-z]|$)|right/.test(o);if(e==="l"?!a:!c)return}i=r}}),i}function lM(s,e,t=!1){const n=new Gt,i=j1(s.scene);i.scale.multiplyScalar(s.scale),i.rotation.y=s.turn,i.position.y+=s.lift*s.scale,n.add(i),e&&i.traverse(W=>{const U=W;if(!U.isMesh)return;const Z=U.material;if(Z.userData.districtPortrait||Z.userData.districtHair)return;const ue=Z.clone();ue.color.multiply(e),U.material=ue}),i.traverse(rM);let r=!1;const o=t?W1(n,i):void 0,a=new lu(i),c={idle:Ts(s.clips,/idle|stand|breath/i),walk:Ts(s.clips,/walk/i),run:Ts(s.clips,/run|sprint|jog/i),punch:Ts(s.clips,/punch|box|attack|hit|slash/i),fall:Ts(s.clips,/fall|down|die|death|knock/i),still:null};if(c.idle){const W=c.idle;let U=ff.get(W);U||ff.set(W,U=new po("still",1,W.tracks.map(Z=>{const ue=Z.constructor;return new ue(Z.name,[0],Array.from(Z.values.slice(0,Z.getValueSize())))}))),c.still=U}const l=Object.fromEntries(Object.entries(c).map(([W,U])=>[W,U?a.clipAction(U):null]));for(const W of Object.values(l))W&&(W.play(),W.setEffectiveWeight(0));l.fall&&(l.fall.setLoop(Lf,1),l.fall.clampWhenFinished=!0);const u={idle:1,walk:0,run:0,punch:0,fall:0,still:0},h={...u,idle:0},d=s.stride,f=l.walk?s.gait.walk:null,p=l.run?s.gait.run:null;for(const[W,U]of[[l.walk,f],[l.run,p]])W&&U&&(W.timeScale=0);const v=Math.random()*15;l.idle&&(l.idle.time=v%l.idle.getClip().duration);const g=(W,U,Z)=>{const ue=W&&U?U.getClip().duration/W.cycles:1;return{seconds:ue,metres:Z*ue}},m=g(f,l.walk,d.walk),_=g(p,l.run,d.run);let x=Math.random(),b=0,S=0,E=0;const A=(W,U)=>{if(!W||!U)return null;const Z=W.getClip();let ue=hf.get(Z);ue||hf.set(Z,ue=Z.clone());const Pe=a.clipAction(ue);return Pe.play(),Pe.timeScale=0,Pe.setEffectiveWeight(0),Pe},I=A(l.walk,f),M=A(l.run,p),y=.2;function P(W,U,Z,ue){const Pe=(x+W.peak)%1,xe=U.getClip().duration,fe=nt=>((W.from+nt/W.cycles)%1+1)%1*xe,He=Z?1-sr(0,y,Pe):0;return U.time=fe(Pe),U.setEffectiveWeight(ue*(1-He)),Z&&(Z.time=fe(1+Pe),Z.setEffectiveWeight(ue*He)),ue*((1-He)*(.5-Pe)+He*(-.5-Pe))}const k={thighL:nn(i,"l",/thigh|upleg|upperleg/),thighR:nn(i,"r",/thigh|upleg|upperleg/),shinL:nn(i,"l",/calf|shin|lowerleg|(^|[^p])leg$|knee/),shinR:nn(i,"r",/calf|shin|lowerleg|(^|[^p])leg$|knee/),armL:nn(i,"l",/upperarm|(^|[^e])arm$|shoulder/),armR:nn(i,"r",/upperarm|(^|[^e])arm$|shoulder/),foreR:nn(i,"r",/forearm|lowerarm|elbow/),foreL:nn(i,"l",/forearm|lowerarm|elbow/),head:nn(i,"",/^head$|head$/),handL:nn(i,"l",/hand$|wrist/),handR:nn(i,"r",/hand$|wrist/),spine:nn(i,"",/spine|chest/),hips:nn(i,"",/hip|pelvis|root/)},O=k.spine,j=nn(i,"",/^hip$|hips|pelvis/),F=[];i.traverse(W=>{W.isBone&&F.push(W)});const z=F.map(W=>({quaternion:W.quaternion.clone(),position:W.position.clone()})),se=[];for(const W of["L","R"]){const U=fe=>F.find(He=>He.name===W+"_"+fe)??null,Z=U("Forearm"),ue=U("Hand"),Pe=U("ForearmTwist01"),xe=U("ForearmTwist02");!Z||!ue||!Pe||ue.parent!==Z||Pe.parent!==Z||ue.position.lengthSq()<1e-12||se.push({hand:ue,first:Pe,second:xe?.parent===Pe?xe:null,bindInverse:ue.quaternion.clone().invert(),axis:ue.position.clone().normalize()})}const H=new Gt;H.position.set(0,1,.4),n.add(H);const Q=t?G1(n,i,H,s.role):void 0,q=new L,ie=new L,Ee=new L,J=new L(1,0,0),he=new vt;function ve(){const{foreL:W,foreR:U,handL:Z,handR:ue}=k;if(!(!W||!U||!Z||!ue)){n.updateWorldMatrix(!0,!0),q.set(0,0,0);for(const Pe of[W,U,Z,ue])q.add(n.worldToLocal(Pe.getWorldPosition(ie)));q.multiplyScalar(.25),H.position.set(q.x,q.y+.05,q.z+.09),Ee.copy(n.worldToLocal(Z.getWorldPosition(ie))).add(n.worldToLocal(W.getWorldPosition(ie))),Ee.sub(n.worldToLocal(ue.getWorldPosition(ie))).sub(n.worldToLocal(U.getWorldPosition(ie))),Ee.multiplyScalar(Ye).normalize(),H.quaternion.setFromUnitVectors(J,Ee),H.quaternion.slerp(he.identity(),.4)}}let ne=0,ee=0,ze=0,Ke=!1;i.updateWorldMatrix(!0,!0);const Ye=k.armL&&Math.sign(n.worldToLocal(k.armL.getWorldPosition(new L)).x)||1,Be=new L,Te=new L,D=new L,we=new vt,Ce=new vt,Se=new vt;function be(W,U,Z,ue,Pe,xe){if(!W||!U||xe<.001)return;W.getWorldPosition(Be),U.getWorldPosition(Te);const fe=Math.sign(n.worldToLocal(D.copy(Be)).x)||1;Te.sub(Be).normalize(),n.getWorldQuaternion(Se),D.set(fe*Z,ue,Pe).normalize().applyQuaternion(Se),we.setFromUnitVectors(Te,D),Ce.identity().slerp(we,xe),W.parent.getWorldQuaternion(Se),W.quaternion.premultiply(Se).premultiply(Ce).premultiply(Se.invert()),W.updateWorldMatrix(!1,!0)}const Ne=new vt,Xe=new L,ce=new vt;function Le(W,U,Z,ue,Pe){!W||Math.abs(Pe)<1e-4||(Xe.set(U,Z,ue).normalize(),W.parent.getWorldQuaternion(Ne),n.getWorldQuaternion(Oe),Ne.invert().multiply(Oe),Xe.applyQuaternion(Ne),ce.setFromAxisAngle(Xe,Pe),W.quaternion.premultiply(ce))}const Oe=new vt,C=new Map(s.clips.map(W=>[W.name,W])),w=["stance_idle","stance_fwd","stance_back","stance_left","stance_right"],Y=w.map(W=>{const U=C.get(W);if(!U)return null;const Z=a.clipAction(U);return Z.play(),Z.setEffectiveWeight(0),W!=="stance_idle"&&(Z.timeScale=0),Z}),oe=w.map(()=>0);let _e=Math.random();Y[0]&&(Y[0].time=v%Y[0].getClip().duration);const ae=new Set;i.getObjectByName("Waist")?.traverse(W=>ae.add(W));const We=new Map,Ve=W=>{let U=We.get(W);if(U)return U;const Z=C.get(W);if(!Z)return null;const ue=!!da[W]?.upper,Pe=[];for(const xe of Z.tracks){const[fe,He]=xe.name.split("."),nt=i.getObjectByName(fe);!nt||ue&&!ae.has(nt)||He!=="quaternion"&&He!=="position"||Pe.push({target:nt,position:He==="position",read:xe.createInterpolant()})}return We.set(W,U={duration:Z.duration,upper:ue,tracks:Pe}),U};let me=null,Ue=null,ge=0;const Me=new vt,qe=new L;function De(W,U){const Z=Ve(W.name);if(!Z||U<.001)return;const ue=da[W.name]?.loop?(W.time%Z.duration+Z.duration)%Z.duration:gt.clamp(W.time,0,Z.duration);for(const Pe of Z.tracks){const xe=Pe.read.evaluate(ue);Pe.position?Pe.target.position.lerp(qe.fromArray(xe),U):Pe.target.quaternion.slerp(Me.fromArray(xe).normalize(),U)}}return{root:n,back:O,hold:H,pose(W,U,Z,ue=Z){const Pe=W.sitting||W.down,xe=W.turning??0,fe=t?W.travelSpeed??W.speed:W.speed,He=Pe?0:Math.max(fe,Math.min(.7,Math.abs(xe)*.15)),nt=sr(.05,.9,He)*(l.walk?1:0),lt=l.run?sr(d.walk*1.4,Math.max(d.walk*1.4+.4,d.run*.85),He):0,ut=W.sitting&&!W.down&&l.still?1:0,wt=l.still?(t?.45:1)*(1-sr(0,.25,nt)):1,Lt=(1-nt)*(1-ut),Xt=W.stance&&!Pe&&Y[0]?1:0,Rt=1-Xt,Vt={idle:Lt*wt*Rt,walk:nt*(1-lt)*Rt,run:nt*lt*Rt,punch:W.punch!==void 0&&l.punch?1:0,fall:W.down&&l.fall?1:0,still:(ut+Lt*(1-wt))*Rt};if(ue>=0){const T=sr(.05,.5,W.speed)*Xt,te=W.moveDir??0,ye=[Math.max(0,Math.cos(te)),Math.max(0,-Math.cos(te)),Math.max(0,Math.sin(te)),Math.max(0,-Math.sin(te))],G=ye.reduce((Ge,$e)=>Ge+$e,0)||1,B=[Xt*(1-T),...ye.map(Ge=>T*Ge/G)],de=Y[1]?.getClip().duration??1,Fe=w.slice(1).reduce((Ge,$e,at)=>Ge+(da[$e]?.stride??.7)*ye[at]/G,0);T>.001&&(_e=(_e+ue*gt.clamp(W.speed*de/Math.max(.05,Fe),.6,1.8)/de)%1),Y.forEach((Ge,$e)=>{oe[$e]+=(B[$e]-oe[$e])*Math.min(1,ue*9),Ge&&(Ge.setEffectiveWeight(oe[$e]),$e>0&&(Ge.time=_e*Ge.getClip().duration))})}const zt=22,en=Math.exp(-zt*Z);for(const T of Object.keys(u)){if(t){const te=u[T]-Vt[T],ye=h[T]+zt*te;u[T]=Vt[T]+(te+ye*Z)*en,h[T]=(h[T]-zt*ye*Z)*en}else u[T]+=(Vt[T]-u[T])*Math.min(1,Z*9);ue>=0&&l[T]?.setEffectiveWeight(u[T])}const Wt=u.run/Math.max(.001,u.walk+u.run),Jt=gt.lerp(m.seconds,_.seconds,Wt),fn=gt.lerp(m.metres,_.metres,Wt);t&&!r&&nt>.02&&u.walk+u.run<=1-(1+zt*Z)*en+.02&&(x=x<.5?.225+.05*lt:.8-.1*lt),r=nt>.02;const Pn=t?Math.max(He,W.speed):He;if((nt>.001||t&&u.walk+u.run>.005)&&(x=(x+Z*gt.clamp(Pn/Math.max(.05,fn),.6/Jt,1.6/Jt))%1),ue<0)return;let an=0,bn=0;l.walk&&(f?an=P(f,l.walk,I,u.walk):l.walk.timeScale=gt.clamp(W.speed/d.walk,.6,2.2)),l.run&&(p?bn=P(p,l.run,M,u.run):l.run.timeScale=gt.clamp(W.speed/d.run,.7,1.6)),l.punch&&W.punch!==void 0&&(l.punch.time=W.punch*l.punch.getClip().duration),W.down&&!Ke&&l.fall?.reset().setEffectiveWeight(u.fall),Ke=!!W.down;for(const[T,te]of F.entries())te.quaternion.copy(z[T].quaternion),te.position.copy(z[T].position);a.update(ue);for(const[T,te]of F.entries())z[T].quaternion.copy(te.quaternion),z[T].position.copy(te.position);if(j&&(f&&j.position.addScaledVector(f.seam,an),p&&j.position.addScaledVector(p.seam,bn)),W.act&&C.has(W.act.name)?((!me||me.name!==W.act.name)&&(Ue=me&&ge>.01?me:null,me={name:W.act.name,time:W.act.time,age:0,fade:Math.max(.01,W.act.fade??.08)}),me.time=W.act.time,me.age+=ue,ge=Math.min(1,ge+ue/me.fade)):me&&(ge=Math.max(0,ge-ue/me.fade),ge<=0&&(me=Ue=null)),me){const T=Ue?Math.min(1,me.age/me.fade):1;Ue&&T<1?De(Ue,ge*(1-T)):Ue=null,De(me,ge*(Ue?T:1))}ne+=((W.sitting?1:0)-ne)*Math.min(1,ue*8),ee+=((W.down&&!l.fall?1:0)-ee)*Math.min(1,ue*6),i.position.y=s.lift*s.scale-ne*.42+ee*.12;const xn=(1-ee)*(1-ne)*(W.stance?0:1)*(1-ge),En=.04+.22*sr(.8,4,W.speed),zn=gt.clamp(Math.atan(W.speed*xe/9.81)*.8,-En,En)*(t?.55:1);if(b+=(-zn*xn-b)*Math.min(1,ue*6),S+=(gt.clamp((W.speeding??0)*(t?.013:.035),-.09,.11)*xn-S)*Math.min(1,ue*5),E+=(gt.clamp(xe*.07,-.4,.4)*xn-E)*Math.min(1,ue*5),n.rotation.z=t?b*.48:b,n.rotation.x=-ee*Math.PI*.48+(W.wind??0)*-.22+(t?.15*S:S),t&&Le(k.spine,1,0,0,S*.85),(Math.abs(E)>.005||Math.abs(b)>.005)&&(n.updateWorldMatrix(!0,!0),Le(k.spine,0,1,0,E*.35),Le(k.spine,0,0,1,-b*.25),n.updateWorldMatrix(!1,!0),Le(k.head,0,1,0,E*.65),Le(k.head,0,0,1,-b*.3)),ne>.01||W.wind!==void 0||W.punch!==void 0&&!l.punch||W.eating){n.updateWorldMatrix(!0,!0),Le(k.thighL,1,0,0,-ne*1.45),Le(k.thighR,1,0,0,-ne*1.45),ne>.01&&n.updateWorldMatrix(!1,!0),Le(k.shinL,1,0,0,ne*1.5),Le(k.shinR,1,0,0,ne*1.5),ne>.01&&(Le(k.spine,1,0,0,ne*Math.sin(U*1.5+v)*.018),Le(k.head,0,1,0,ne*Math.sin(U*.23+v*3)*Math.sin(U*.11+v)*.25));const T=W.eating?.5+.5*Math.sin(U*3.2):0,te=W.punch!==void 0&&!l.punch?Math.sin(Math.min(1,W.punch)*Math.PI):0;Le(k.armR,1,0,0,-te*1.5+(W.wind??0)*.9-T*.9),Le(k.foreR,1,0,0,-(W.wind??0)*1.2-T*1.3)}if(W.bump!==void 0){const T=W.bumpSide??1,te=Math.sin(Math.min(1,W.bump*2.2)*Math.PI*.5)*(1-W.bump)**1.5;n.updateWorldMatrix(!0,!0),Le(k.spine,0,1,0,T*te*.55),Le(k.spine,0,0,1,T*te*.2),Le(k.hips,0,0,1,T*te*.08),Le(k.head,0,1,0,-T*te*.35),Le(T*Ye>0?k.armL:k.armR,1,0,0,te*.5)}const Hn=U+v,ri=Q?.prepare(W,ue,u.run,u.walk,Hn,xn);if(o?.(ue,u.run,u.walk,ri),Q){Q.pose(Hn,xn),le();return}ze+=((W.carrying&&!W.down?1:0)-ze)*Math.min(1,ue*8),ze>.01&&(n.updateWorldMatrix(!0,!0),be(k.spine,k.head,0,1,.06,ze*.85),be(k.armL,k.foreL,.22,-.9,.3,ze),be(k.armR,k.foreR,.22,-.9,.3,ze),be(k.foreL,k.handL,-.1,-.1,1,ze),be(k.foreR,k.handR,-.1,-.1,1,ze),ve()),le()}};function le(){for(const W of se){Vr.copy(W.hand.quaternion).multiply(W.bindInverse);const U=W.axis.x*Vr.x+W.axis.y*Vr.y+W.axis.z*Vr.z;xi.set(W.axis.x*U,W.axis.y*U,W.axis.z*U,Vr.w),!(xi.lengthSq()<1e-10)&&(xi.normalize(),xi.w<0&&xi.set(-xi.x,-xi.y,-xi.z,-xi.w),Rc.identity().slerp(xi,1/3),Cc.copy(W.first.quaternion),W.first.quaternion.premultiply(Rc),W.second&&W.second.quaternion.premultiply(Cc.clone().invert().multiply(Rc).multiply(Cc)))}}}const Vr=new vt,xi=new vt,Rc=new vt,Cc=new vt,_s=new L(0,1,0),uM=[{stem:177,cover:.39,lift:.15,arch:.79,droop:.12},{stem:171,cover:.21,lift:.09,arch:.53,droop:.05},{stem:177,cover:.28,lift:-.16,arch:.72,droop:.23},{stem:145,cover:.14,lift:.18,arch:.48,droop:.08}],df=new Map;function hM(s="zelkova"){const e=df.get(s);if(e)return e;const t=new vo,n=Promise.all(["albedo","normal","ort"].map(async(i,r)=>{const o=await t.loadAsync(new URL("./assets/textures/"+s+"-"+i+".webp",document.baseURI).href);return o.colorSpace=r===0?cn:qn,o.anisotropy=4,o})).catch(()=>null);return df.set(s,n),n}const Pc=[[21,.515,-24,1],[9.04,.082,-26,.895],[22.08,.082,-30.6,.82],[-21.12,.082,12.5,.87],[21.6,.082,-15.7,.91]],fM=[[[.52,1.96],[.76,1.22]],[[.46,1.03],[.67,-.47]],[[.42,1.78]],[[.65,-1.98]],[[.58,1.56]]];function dM(s,e,t,n){const i=n??[[7,.48,87,1],[-10.5,0,e+5,.88],[10.5,0,e+5,.84],[-10.5,0,t-4,.92],[10.5,0,t-4,.86]],r=[],o=[],a=[],c=[],l=[],u=Kt(911),h=[],d=[],f=[],p=[],v=[],g=[],m=new L,_=new L,x=Kt(533),b=Kt(924),S=[],E=[];let A=Kt(8354);const I=Kt(1819),M=[],y=[],P=[],k=Kt(9128),O=[];let j=0,F=0,z=0;const se=(ce,Le,Oe)=>new L(Math.cos(ce)*Le,Oe,Math.sin(ce)*Le);function H(ce,Le,Oe,C=1,w){const Y=ce[0];w&&(ce[0]=Y.clone().addScaledVector(w.axis,-w.radius*.96),ce[1]=ce[1].clone().addScaledVector(w.axis,-w.radius*.26));const oe=new td(ce),_e=oe.getTangent(0),ae=_e.clone().cross(Math.abs(_e.y)>.9?new L(1,0,0):_s).normalize(),We=Oe>=20,Ve=Array.from({length:Oe},()=>.6+.65*u()),me=We?36:Oe===10?16:Oe===8?12:Oe===6?5:Oe===4?3:Oe,Ue=(ce.length-1)*C,ge=r.length/3,Me=We?0:Oe===10?z++:Oe===8?F++:0,qe=We?{x:j+6,y:6,w:396,h:1152}:Oe===10?{x:j+6+136*(Me%3),y:1170+354*Math.floor(Me/3),w:124,h:342}:{x:j+6+68*Me,y:1878,w:56,h:156};Oe>=8&&j<2040&&y.push({first:ge,sides:me,rings:Ue,...qe});const De=u(),le=u()*Math.PI*2;let W=u(),U=ce[0];for(let Z=0;Z<=Ue;Z++){const ue=oe.getPoint(Z/Ue),Pe=oe.getTangent(Z/Ue);ae.applyQuaternion(new vt().setFromUnitVectors(_e,Pe)).normalize(),_e.copy(Pe);const xe=_e.clone().cross(ae),fe=Math.min(ce.length-2,Math.floor(Z/C)),He=gt.lerp(Le[fe],Le[fe+1],Z/C-fe);W+=ue.distanceTo(U)/(We?1.57:Math.max(.32,Le[0]*6)),U=ue;const nt=r.length/3;l.push([nt,nt+me]);for(let lt=0;lt<=me;lt++){const ut=lt%me/me,wt=ut*Math.PI*2,Lt=ut*Oe,Xt=Math.floor(Lt),Rt=gt.lerp(Ve[Xt],Ve[(Xt+1)%Oe],Lt-Xt),Vt=Math.cos(5*wt+le+.16*Z/C)*.66+Math.sin(3*wt+le)*.34,zt=We?.067+.25*Math.exp(-Z/C):.054,en=He*(.92+.1*Rt+zt*Vt),Wt=ae.clone().multiplyScalar(Math.cos(wt)).addScaledVector(xe,Math.sin(wt)),Jt=ue.clone().addScaledVector(Wt,en);if(w&&Z<=C*2){const xn=Jt.clone().sub(Y).projectOnPlane(w.axis),En=xn.length()-w.radius,zn=1-gt.smoothstep(En,0,1.15*en),Hn=Math.max(0,-Wt.dot(w.axis));Jt.addScaledVector(Wt,zn*en*(.1+.2*Hn)*Math.min(1,Z/C)),zn>0&&O.push({vertex:nt+lt,normal:xn.normalize(),weight:zn*.88})}r.push(...Jt.toArray());const fn=w?.91:.57,Pn=(.62+Rt*.38)*(We?.58+.42*Math.min(1,Z/(C*2)):fn+(1-fn)*Math.min(1,Z/(C*1.65)));o.push(Pn*.81,Pn*.88,Pn*.94),Oe>=8&&j<2040?M.push((qe.x+qe.w*lt/me)/2048,(qe.y+qe.h*Z/Ue)/2048):M.push(.5,.998),c.push(De+lt/me,W);const an=nt+lt,bn=an-me-1;Z&&lt<me&&a.push(bn,bn+1,an,an,bn+1,an+1)}}return Object.assign(oe,{support(Z){const ue=Z*(Le.length-1),Pe=Math.min(Le.length-2,Math.floor(ue));return{axis:oe.getTangent(Z),radius:gt.lerp(Le[Pe],Le[Pe+1],ue-Pe)}}})}const Q=Kt(2754),q=Kt(8471),ie=i.map(()=>new Float32Array(576*24)),Ee=[];let J=ie[0];const he=new L;function ve(ce,Le,Oe,C=0){const w=12+(ce-he.x)*2.5,Y=12+(Le-he.y)*2.5,oe=12+(Oe-he.z)*2.5,_e=Math.floor(w),ae=Math.floor(Y),We=Math.floor(oe);if(_e<0||ae<0||We<0||_e>22||ae>22||We>22)return 0;let Ve=0;for(let me=0;me<2;me++)for(let Ue=0;Ue<2;Ue++)for(let ge=0;ge<2;ge++){const Me=_e+ge+24*(ae+Ue+24*(We+me)),qe=(ge?w-_e:1-w+_e)*(Ue?Y-ae:1-Y+ae)*(me?oe-We:1-oe+We);C?J[Me]=J[Me]+C*qe:Ve+=J[Me]*qe}return Ve}function ne(ce,Le){for(let Oe=ce;Oe<Le;Oe+=3){const C=h[Oe],w=h[Oe+1],Y=h[Oe+2],_e=1/(1+2.7*(ve(C,w+.22,Y)+.55*ve(C,w+.62,Y)));v[Oe]=v[Oe]*(.44+.82*_e),v[Oe+1]=v[Oe+1]*(.48+.65*_e),v[Oe+2]=v[Oe+2]*(.89+.65*_e)}}function ee(ce,Le,Oe,C=Q()*.95-.28){const w=Q,Y=se(Le,1,C).normalize(),oe=se(Le+Math.PI/2,1,0),_e=Oe*(.72+.24*w()),ae=ce.x*.87+ce.z*.47+ce.y*.61,We=.19*(w()-.5),Ve=.77+.23*Math.cos(ae),me=[0,1/3,2/3,1].map(De=>ce.clone().addScaledVector(Y,_e*De).addScaledVector(_s,_e*De*(.43-.52*De)).addScaledVector(oe,_e*We*De*De));function Ue(De,le,W,U,Z,ue,Pe,xe=0){h.push(...De.toArray()),p.push(...le.toArray());const fe=W.clone().projectOnPlane(le).normalize().multiplyScalar(U>352?-1:1);g.push(fe.x,fe.y,fe.z,1),d.push(U/704,1-Z/704),v.push(.73*Pe,.97*Pe,1.14*Pe);const He=_e*ue*Ve*.054;S.push(He,.21*He*Math.sin(ae),.32*He),E.push(le.x*xe,le.y*xe,le.z*xe)}const ge=h.length/3;for(let De=0;De<me.length;De++){const le=De/3,W=me[De];for(const Z of[-1,1])Ue(W.clone().addScaledVector(oe,Z*(.004-.002*le)),_s,oe,177+Z,337-16*le,le,.68);const U=ge+2*De;De&&f.push(U-2,U-1,U,U,U-1,U+1)}const Me=me[1],qe=w()*.54-.27;for(let De=0;De<8;De++){const le=De===7?1:.17+De*.116+.046*w(),W=h.length/3,U=Math.min(2,Math.floor(le*3)),Z=me[U],ue=me[U+1],Pe=Z.clone().lerp(ue,le*3-U),xe=ue.clone().sub(Z).normalize(),fe=Math.atan2(xe.z,xe.x)+(De===7?0:(De%2?1:-1)*(1.43-.58*le+.26*w())),He=se(fe,1,xe.y*.46+w()*.77-.39+qe*(De%2?1:-1)).normalize(),nt=se(fe+Math.PI/2,1,0).applyAxisAngle(He,(w()-.5)*1.75),lt=nt.clone().cross(He).normalize(),ut=Pe.clone().sub(m).normalize().multiplyScalar(.62).addScaledVector(Pe.clone().sub(Me).addScaledVector(He,.19).normalize(),.54).addScaledVector(lt,.93).addScaledVector(_s,.44).normalize(),wt=Math.min(.138,Oe*(.122+.065*w()))*(1-.25*le*le),Lt=.75+.27*w(),Xt=(w()-.5)*wt*.2,Rt=.17+.08*q(),Vt=q()*.22-.11,zt=.1+.25*q(),en=.04+.09*q();Ue(Pe,ut,He,540,464,le,Lt*.82);const Wt=Pe.clone().addScaledVector(He,wt*.45).addScaledVector(lt,en*wt);ve(Wt.x,Wt.y,Wt.z,wt*wt*Rt*1.35);for(const Jt of[-1,0,1]){const fn=Wt.clone().addScaledVector(nt,Jt*wt*Rt).addScaledVector(lt,wt*(Vt*Jt-en*Jt*Jt));Ue(fn,ut.clone().addScaledVector(nt,Jt*.44).normalize(),He,511+Jt*2,463-Jt*15,le,Lt,Xt*.36)}Ue(Pe.clone().addScaledVector(He,wt).addScaledVector(_s,-wt*zt),ut.clone().addScaledVector(He,zt).normalize(),He,471,470,le,Lt*1.08,Xt),f.push(W,W+1,W+2,W,W+2,W+3,W+1,W+4,W+2,W+2,W+4,W+3)}}function ze(ce,Le,Oe,C,w,Y=!1){const oe=Y?b:A,_e=Y?b:x,ae=_e()*2,We=ae%1,me=ce.distanceToSquared(m)<1.55||Y?We<.4?0:We<.64?1:We<.91?2:3:We<.24?0:We<.55?1:We<.78?2:3,Ue=uM[me],ge=se(Le,1,Oe+Ue.lift).normalize(),Me=se(Le+Math.PI/2,1,0).applyAxisAngle(ge,(oe()-.5)*2.1),qe=h.length/3,De=(_e()-.5)*.53;C*=Y?.8:.97;const le=ce.x*.87+ce.z*.47+ce.y*.61,W=Y?.86+b()*.31:.88+.25*q(),U=ae<1?1:-1,Z=U*(Ue.stem/352-.5),ue=Me.clone().cross(ge),Pe=ue.dot(ce.clone().sub(m))<0?-1:1;ue.multiplyScalar(Pe);for(const xe of[0,.5,1])for(const fe of[-1,0,1]){const He=ce.clone().addScaledVector(ge,C*(xe-.04)).addScaledVector(Me,(fe*.5-Z)*C).addScaledVector(_s,C*(Ue.arch*xe*(1-xe)-.09*fe*fe-Ue.droop*xe*xe)).addScaledVector(ue,C*(De*fe*(xe-.34)-(Y?.19:.14)*fe*fe)),nt=He.clone().sub(m);J.length&&xe===.5&&fe===0&&ve(He.x,He.y,He.z,Ue.cover*C*C);const lt=gt.smoothstep(nt.length(),.45,2.1),ut=nt.multiply(new L(1,.95,1)).normalize().addScaledVector(He.clone().sub(_).normalize(),.75).addScaledVector(_s,.52).addScaledVector(ue,.44).addScaledVector(Me,fe*.77-De*xe).addScaledVector(ge,(xe-.4)*.83).normalize(),wt=Me.clone().applyQuaternion(new vt().setFromUnitVectors(ue,ut));g.push(...wt.multiplyScalar(U).toArray(),Pe*U),h.push(...He.toArray());const Lt=xe*xe*C*.035,Xt=Lt*(.77+.23*Math.cos(le));S.push(Xt,.21*Xt*Math.sin(le),.32*Xt);const Rt=fe*Lt*.23*Math.sin(Le+le);E.push(ut.x*Rt,ut.y*Rt,ut.z*Rt),p.push(...ut.toArray()),d.push((me%2+(U*fe+1)/2)/2,(1-(me>>1)+xe)*.5);const Vt=gt.smoothstep(He.y-m.y,-1.45,1.35),zt=(.8+.2*w)*(.79+xe*.19)*(.85+.17*Vt)*(.79+.21*lt);v.push(zt*W*.72,zt*.93,zt*1.19)}for(const xe of[qe,qe+1,qe+3,qe+4])f.push(xe,xe+1,xe+3,xe+3,xe+1,xe+4)}for(const[ce,[Le,Oe,C,w]]of i.entries()){const Y=h.length;j=ce*408,F=z=0,A=Kt(8354+ce*1709);const oe=new L(Le,Oe,C),_e=I()*Math.PI*2,ae=(Me,qe,De,le)=>Me.clone().addScaledVector(se(qe,De,le),w),We=(...Me)=>Me.map(qe=>qe*w),Ve=_e+.65,me=.93+.16*I(),Ue=H([ae(oe,_e,0,-.045),ae(oe,_e,.014,.135),ae(oe,_e,.032,.36),ae(oe,_e,.086,.92),ae(oe,_e+.32,.105,1.52),ae(oe,Ve,.19,2.01),ae(oe,Ve+.54,.31,2.58),ae(oe,Ve+.08,.45,3.21),ae(oe,Ve+.52,.57,3.93),ae(oe,Ve+.39,.62,4.74)],We(.415,.333,.267,.216,.188,.181,.14,.105,.052,.009),24,4);m.copy(ae(oe,Ve,.25,4.16)),he.copy(m),J=ie[ce];for(let Me=0;Me<6;Me++){const qe=_e+Me*1.047+I()*.32,De=(ce===0?.89:.59)+I()*.13;H([ae(oe,qe,.1,.46),ae(oe,qe,.217,.254),ae(oe,qe+.13,.34,.102),ae(oe,qe+.24,De*.83,.018),ae(oe,qe+.19,De,-.065)],We(.106,.117,.086,.045,.009),8,2)}for(let Me=0;Me<6;Me++){const qe=_e+Me*2.4+(I()-.5)*.49,De=Me/5,le=(4.3+Me*.62+I()*.28)/9,W=Ue.getPoint(le),U=(1.34+.32*I()-.58*De)*me,Z=1.38+I()*.56+.15*De,ue=(I()-.5)*.88,Pe=Math.sin(qe*3+_e)*.097,xe=H([W,ae(W,qe,.16,.115),ae(W,qe+ue*.24+Pe,U*.37,Z*.234),ae(W,qe+ue*.53+Pe*.28,U*.615,Z*.505),ae(W,qe+ue*.84,U*.835,Z*.775),ae(W,qe+ue*.91,U,Z)],We(.11,.126,.089,.061,.034,.003).map(fe=>fe*(1-.4*De)),10,3,Ue.support(le));if(n){const fe=.32+k()*.15;P.push({root:xe.getPoint(fe),angle:qe+ue*.3+(Me%2?1:-1)*(.68+k()*.53),scale:w,centre:m.clone(),parent:xe.support(fe),grid:J})}if(i===Pc&&ce===1)for(const[fe,He]of fM[Me]??[])P.push({root:xe.getPoint(fe),angle:He,scale:w,centre:m.clone(),parent:xe.support(fe),grid:J,exposed:!0});for(let fe=0;fe<4;fe++){const He=fe%2===0?1:-1,nt=qe+ue*.74+He*(.56+.83*I()),lt=.43+.17*fe+.04*I(),ut=xe.getPoint(lt),wt=.46+I()*.42,Lt=.34+I()*.53,Xt=H([ut,ae(ut,nt,wt*.31,Lt*.21),ae(ut,nt+He*.19,wt*.67,Lt*.64),ae(ut,nt,wt,Lt)],We(.041,.036,.021,.003).map(Rt=>Rt*(1-.17*fe)),6,2,xe.support(lt));if(n&&(ce<2||fe%2===0)){const Rt=.28+k()*.19;P.push({root:Xt.getPoint(Rt),angle:nt-He*(.83+k()*.56),scale:w*(.72+.21*k()),centre:m.clone(),parent:Xt.support(Rt),grid:J})}_.copy(Xt.getPoint(.82));for(const Rt of[-1,1]){const Vt=nt+Rt*(.54+I()*.95),zt=Xt.getPoint(Rt<0?.59:.96),en=ae(zt,Vt,.18+.21*I(),.09+.29*I());H([zt,ae(zt,Vt+.15,.123,.064),en],We(.016,.011,.003),4);const Wt=.65+I()*.24,Jt=i===Pc&&(ce<2||fe===3&&Rt>0),fn=Math.atan2(en.z-m.z,en.x-m.x),Pn=Math.cos(Vt-2.22-fn)>Math.cos(Vt+.74-fn)?0:2;for(let an=0;an<4;an++){const bn=Vt+(an-1.5)*1.48+I()*.41,xn=I()*1.76-.34,En=w*Wt*(.78+.38*I()),zn=.77+De*.27+I()*.22;Jt&&an===Pn?ee(en,bn,En,.72*xn):ze(en,bn,xn,En,zn,an%2===0)}ze(zt,Vt+.32,I()+.28,w*Wt*.87,.74,!0),ee(en,Vt,w*Wt)}}}const ge=Ue.getPoint(1);_.copy(ge);for(let Me=0;Me<9;Me++)ze(ge,Me*2.4,.28+I()*1.6,w*(.48+.38*I()),1.13,!0);for(let Me=0;Me<4;Me++)ee(ge,Me*2.4,.74*w);Ee.push({first:Y,last:h.length,centre:m.clone(),grid:J})}const[Ke,Ye,Be]=i[0];J=new Float32Array(0),m.set(Ke,Ye,Be);for(let ce=0;ce<19;ce++){const Le=ce*2.4+I()*.32,Oe=.98+I()*.68,C=se(Le,Oe,.071).add(m);_.copy(C);for(let w=0;w<5;w++)ze(C,Le+w*1.31,.45+I(),.23+I()*.32,.75)}const Te=Kt(623);for(const{root:ce,angle:Le,scale:Oe,centre:C,parent:w,grid:Y,exposed:oe}of P){const _e=h.length;he.copy(C),J=Y,m.copy(C);const ae=Oe*(.44+.25*Te()),We=ce.clone().add(se(Le-.19,ae*.48,.18*Oe)),Ve=ce.clone().add(se(Le,ae,(.29+.17*Te())*Oe)),Ue=H([ce,We,Ve],[.022*Oe,.014*Oe,.003*Oe],4,2,w).getPoint(.5);_.copy(Ve);const ge=oe?6:5;for(let Me=0;Me<ge;Me++){const qe=Le+(Me-(ge-1)*.5)*1.12+Te()*.35;ze(Me<2?Ue:Ve,qe,Te()*1.34-.29,Oe*(.49+.29*Te()),.83,Me%3===0)}oe&&ee(Ve,Le+.35,Oe*.69),Ee.push({first:_e,last:h.length,centre:C,grid:J})}for(const ce of Ee)he.copy(ce.centre),J=ce.grid,ne(ce.first,ce.last);if(!n){const ce=r.length/3;r.push(Ke,Ye+.087,Be),c.push(0,0),o.push(.21,.23,.22);for(let Le=0;Le<32;Le++){const Oe=Le*Math.PI/16;r.push(Ke+Math.cos(Oe)*1.88,Ye+.027,Be+Math.sin(Oe)*1.88),c.push(4*Math.cos(Oe),-4*Math.sin(Oe)),o.push(.44,.43,.35),a.push(ce,ce+1+(Le+1)%32,ce+1+Le)}}const D=new Yt;for(D.setAttribute("position",new bt(r,3)),D.setAttribute("color",new bt(o,3)),D.setAttribute("uv",new bt(c,2));M.length<c.length;)M.push(.5,.998);D.setAttribute("uv1",new bt(M,2)),D.userData.patches=y,D.setIndex(a),D.computeVertexNormals();const we=D.getAttribute("normal"),Ce=new L;for(const{vertex:ce,normal:Le,weight:Oe}of O)Ce.fromBufferAttribute(we,ce).lerp(Le,Oe).normalize(),we.setXYZ(ce,Ce.x,Ce.y,Ce.z);for(const ce of["normal","tangent"]){ce==="tangent"&&D.computeTangents();const Le=D.getAttribute(ce);for(const[Oe,C]of l){const w=new L().fromBufferAttribute(Le,Oe).add(new L().fromBufferAttribute(Le,C));ce==="tangent"&&w.projectOnPlane(new L().fromBufferAttribute(D.getAttribute("normal"),Oe)),w.normalize(),Le.setXYZ(Oe,w.x,w.y,w.z),Le.setXYZ(C,w.x,w.y,w.z)}}const Se=new Yt;Se.setAttribute("position",new bt(h,3)),Se.setAttribute("normal",new Bu(p.map(ce=>Math.round(ce*32767)),3,!0)),Se.setAttribute("tangent",new Bu(g.map(ce=>Math.round(ce*32767)),4,!0)),Se.setAttribute("uv",new Jl(d.map(ce=>Math.round(ce*65535)),2,!0)),Se.setAttribute("color",new bt(v,3)),Se.setIndex(f),Se.morphTargetsRelative=!0,Se.morphAttributes.position=[new bt(S,3),new bt(E,3)],s.wrapS=s.wrapT=Ai,s.repeat.set(2,2);const be=new ht(Se,new Ft({map:s,alphaTest:.32,side:Fn,vertexColors:!0,roughness:.82}));be.material.userData.foliage=!0,hM().then(ce=>{ce&&(be.material.map=ce[0],be.material.normalMap=ce[1],be.material.roughnessMap=ce[2],be.material.roughness=1,be.material.normalScale.setScalar(.9),be.material.needsUpdate=!0)});const Ne=new ht(D,new Ft({color:7361859,vertexColors:!0}));Ne.material.onBeforeCompile=ce=>Id(Ne.material,ce),Ne.material.customProgramCacheKey=()=>Ne.material.userData.detailNormal?"tree-grain":"tree",La("zelkova-bark").then(ce=>{if(!ce)return;const Le=Ne.material;if(Le.color.set(16774636),Le.map=ce.map,Le.normalMap=ce.normal,Le.normalScale.setScalar(1.05),Le.aoMap=Le.roughnessMap=ce.rough,Le.needsUpdate=!0,n===Pc){const Oe=new URL("./assets/textures/zelkova-sculpt-n.webp",document.baseURI);new vo().loadAsync(Oe.href).then(C=>{C.channel=1,C.anisotropy=4,Le.userData.detailNormal=ce.normal,Le.normalMap=C,Le.normalScale.setScalar(1),Le.needsUpdate=!0}).catch(()=>{})}});function Xe(ce){const Le=ce*1.65+.38*Math.sin(ce*.83),Oe=.69+.28*Math.sin(ce*.59);be.morphTargetInfluences[0]=Oe*Math.sin(Le),be.morphTargetInfluences[1]=Oe*(.69*Math.sin(ce*6.7)+.31*Math.sin(ce*10.4))}return{branches:Ne,canopy:be,breeze:Xe}}const wn=s=>-s,Wr={"vending-machine":1.83,"pallet-boxes":1.25,"hand-truck":1.25,bicycle:1.05,"air-conditioner":.6,"bottle-crate":.32,"traffic-cone":.7,bollard:.9,planter:1,bench:.8,"sign-stand":.95,stool:.65,"bin-bags":.7,"box-a":.3,"box-b":.4,"box-c":.28,"roof-unit":1.6,scooter:1.1,"street-lamp":5,"utility-pole":8.5,"drink-cooler":1.9,"noodle-cart":1.3,"wheelie-bin":1.05,"gas-cylinder":.6,stockpot:.4,"rice-cooker":.3,grill:.3,parcel:.35,broom:1.3,"hose-reel":.5,tyre:.17,"water-jug":.5,"clay-pot":.45,shrub:1,tree:5.5,"cafe-table":.72,"tool-trolley":.85,rack:1.3,fan:1.2,helmet:.25,umbrella:2.4,"utility-box":1.3,chair:.8},ke=1,Qe=-1,je=Xn.wallX,dt=3.5,_i=3.1;function pM(s={}){const e=new Gt;let t=null,n=e;const i=[],r=[],o=[],a=[],c=[];let l=c,u=null,h=null;const d=(R,N,X,K)=>{h=[Math.min(R,N),Math.max(R,N),Math.min(X,K),Math.max(X,K)]},f=(R,N,X,K,V,re)=>Math.hypot(Math.max(R-V,0,V-N),Math.max(X-re,0,re-K)),p=(R,N,X)=>f(R.bounds.min.x,R.bounds.max.x,R.bounds.min.z,R.bounds.max.z,N,X),v=(R,N=0)=>{const X=R<26?1:R<46?.5:.25;return X>=N?X:Math.min(N,R<36?1:R<58?.5:.25)},g=(R,N)=>u?N.over?f(...N.over,u.x,u.z):p(R,u.x,u.z):0;function m(R,N){if(!x)return R();const X={textures:[],paint:()=>N(R()),share:1,over:h};X.share=v(g(x,X));const K=Ul(X.share,R);return X.textures.push(...N(K).map(M)),x.pictures.push(X),K}const _=new Map;let x=null,b=!1,S=0,E=0;const A=()=>b||!x,I=new un,M=R=>(x&&!b&&x.textures.push(R),R),y=R=>(...N)=>b?I:M(R(...N)),P=y(du),k=y(jd),O=y(Vd),j=y(Od),F=y(Wd),z=y(zd),{sky:se,skyline:H}=P1,Q=(...R)=>b?I:m(()=>Ud(...R),N=>[N]);function q(R,N,X,K,V=!1){if(b)return{map:I,glow:I,normal:I,rough:I,lit:void 0};const re=Nd(R%dr,V),pe=new Je(X/2,N/2),Ae=$=>{const Ie=M($.clone());return Ie.repeat.copy(pe),Ie.needsUpdate=!0,Ie};return{map:Ae(re.map),glow:Ae(re.glow),normal:Ae(re.normal),rough:Ae(re.rough),lit:{map:M(Fd(R,N,X,K)),cells:pe}}}function ie(R,N){let X=_.get(R);X||_.set(R,X={name:R,builders:[],bounds:new si,lamps:[],flarePoints:[],root:null,textures:[],flicker:[],hidden:[],pictures:[],small:null,kit:[],kitRoot:null,stage:null}),X.builders.push(N);const K=new Gt;x=X,b=!0,n=K,l=[],N(),K.updateMatrixWorld(!0),X.bounds.expandByObject(K),x=null,b=!1,n=e,l=c}const Ee=R=>R<2?"south":R<33?"middle":"north",J=R=>{x&&!b?x.hidden.push(R):x||a.push(R)},he=R=>{A()&&i.push(R)},ve=new tu({color:526604}),ne=new Map,ee=(R,N=.85,X=0)=>{const K=R+":"+N+":"+X;let V=ne.get(K);return V||ne.set(K,V=new Ft({color:R,roughness:N,metalness:X})),V},ze=(R,N)=>new Dn({map:R,color:new it(N,N,N),toneMapped:!1}),Ke=(R,N)=>new Dn({color:new it(R).multiplyScalar(N),toneMapped:!1}),Ye=new Ci(1,1,1),Be=new ni(1,1);function Te(R,N,X,K,V,re,pe,Ae=n){const $=new ht(Ye,K);return $.scale.set(R,N,X),$.position.set(V,re,pe),Ae.add($),$}function D(R,N,X,K,V,re,pe=.02,Ae=n){const $=new ht(Be,re);return $.scale.set(K,V,1),$.position.set(R*(je-pe),X,N),$.rotation.y=R>0?-Math.PI/2:Math.PI/2,Ae.add($),$}function we(R,N,X,K,V,re,pe){return A()&&r.push({min:new L(V-R/2,re-N/2,pe-X/2),max:new L(V+R/2,re+N/2,pe+X/2),albedo:K.color.clone()}),Te(R,N,X,K,V,re,pe)}function Ce(R,N,X,K,V){he({at:new L(R,N,X),colour:new it(K),power:V,reach:0,pool:0,glowOnly:!0})}function Se(R,N,X,K,V,re=1,pe="lamp",Ae,$){if(x&&!b)return x.flarePoints[E++];const Ie={at:new L(R,N,X),colour:new it(K),size:V,level:re,kind:pe,hood:Ae,radius:$};return o.push(Ie),x?.flarePoints.push(Ie),Ie}const be=R=>R>0?Math.PI:0;function Ne(R,N,X,K=0,V,re=0,pe=Wr[R]){!b||!x||(x.kit.push({piece:R,x:N,y:re,z:X,turn:K,tall:pe,tint:V===void 0?null:new it(V)}),x.bounds.expandByPoint(new L(N,re,X)))}function Xe(R,N,X){const K=Kt(X*7919+13),V=K()*Math.PI,re=K()<.6?["box-b","box-a","box-c"]:["box-b","box-b","box-a"];let pe=0;const Ae=1+Math.floor(K()*3);for(let $=0;$<Ae;$++){const Ie=re[$];Ne(Ie,R+(K()-.5)*.08*$,N+(K()-.5)*.08*$,V+(K()-.5)*.5+(Ie==="box-a"?0:Math.PI/2),void 0,pe),pe+=Wr[Ie]}K()<.55&&Ne(K()<.5?"box-a":"box-c",R+Math.cos(V)*.62,N+Math.sin(V)*.62,V+K(),void 0,0)}const ce=new L(0,1,0);function Le(R,N,X,K,V,re,pe=1){if(x&&!b)return x.lamps[S++];const Ae={at:new L(R,N,X),colour:new it(K),power:V,reach:re,pool:pe};return i.push(Ae),x?.lamps.push(Ae),Ae}const Oe=[9277322,7301731,10130314,5988456,8681836,7173496],C=[{name:"wall-tile-grey",side:"wall-concrete",metres:1.6,gain:1},{name:"wall-tile-beige",side:"wall-stucco-dark",metres:1.6,gain:1},{name:"wall-concrete",side:"wall-concrete",metres:2.5,gain:1.05},{name:"wall-tile-grey",side:"wall-stucco-dark",metres:1.6,gain:.85}],w={aluminium:0,whiteSteel:1,timber:2,concrete:3,gutter:4,valance:5,steel:6,hazard:7},Y=new Ft({color:10132122,roughness:.8});La("trim-sheet").then(R=>{R&&(Y.map=R.map,Y.normalMap=R.normal,Y.roughnessMap=R.rough,Y.roughness=1,Y.color.set(16777215),Y.needsUpdate=!0)});function oe(R,N,X,K,V,re,pe){const Ae=new Ci(N,X,K),$=Ae.getAttribute("uv"),Ie=Ae.getAttribute("position"),Ze=1-w[R]/8-.004,tt=1-(w[R]+1)/8+.004,rt=Ae.getAttribute("normal");for(let Re=0;Re<$.count;Re++){const et=rt.getZ(Re)?Ie.getX(Re):Ie.getZ(Re),pt=rt.getY(Re)?Ie.getX(Re)/N:Ie.getY(Re)/X;$.setXY(Re,(et+pe)/2,tt+(pt+.5)*(Ze-tt))}const Tt=new ht(Ae,Y);return Tt.position.set(V,re,pe),n.add(Tt),Tt}function _e(R,N,X,K,V,re){const pe=fu(V),Ae=K*pe.w,$=X+_i*(1-pe.y/128),Ie=$-_i*pe.h/128,Ze=ee(3159864,.45,.45),tt=rt=>R*(je-rt);for(const rt of[-1,1])Te(.13,$-Ie,.075,Ze,tt(.075),($+Ie)/2,N+rt*Ae/2);if(Te(.075,$-Ie,.042,Ze,tt(.055),($+Ie)/2,N),Te(.08,.055,Ae,Ze,tt(.06),$-.42,N),oe("whiteSteel",.36,.085,Ae+.34,tt(.18),$+.045,N),oe("aluminium",.24,.09,Ae+.18,tt(.12),Ie-.045,N),!!re){for(const rt of[Ie+.06,Ie+.58])Te(.045,.045,Ae+.16,Ze,tt(.31),rt,N);for(const rt of[-1,1])Te(.28,.045,.045,Ze,tt(.17),Ie+.58,N+rt*(Ae/2+.05));for(let rt=0;rt<=8;rt++)Te(.028,.52,.028,Ze,tt(.31),Ie+.32,N+(rt/8-.5)*(Ae+.1))}}const ae={workshop:{surface:"wall-corrugated",repeat:2,tint:9746097,guard:!0},apartment:{surface:"wall-tile-beige",repeat:1.6,tint:15325123,guard:!1}};function We(R,N,X,K,V,re=.4,pe=0,Ae){d(R*je,R*je,N,X);const $=X-N,Ie=K*_i,Ze=Kt(V),tt=Oe[Math.floor(Ze()*Oe.length)],rt=Math.max(2,Math.round($/2.4)),Tt=$/rt,Re=Ae&&ae[Ae],et=q(V,K,rt,re,!!Re),pt=new Ft({map:et.map,emissiveMap:et.glow,emissive:16777215,emissiveIntensity:1.5,roughness:1,roughnessMap:et.rough,normalMap:et.normal,normalScale:new Je(1.1,1.1),alphaTest:.5});pt.userData.lit=et.lit,pt.userData.room=new _t(Tt,_i,-R,0),D(R,(N+X)/2,dt+Ie/2,$,Ie,pt,.012);const It=C[Math.floor(Ze()*C.length)],Nt=new it(tt),_n=li(new Ft({color:tt,roughness:.75}),Re?.surface??It.name,Re?.repeat??It.metres,Re?.tint??Nt.clone().lerp(new it(16777215),.45).multiplyScalar(It.gain));if(Re)for(let dn=0;dn<K;dn++){const pn=dt+_i*dn;dn&&oe("steel",.16,.14,$,R*(je-.08),pn+.13,(N+X)/2);for(let yn=0;yn<rt;yn++)_e(R,N+Tt*(yn+.5),pn,Tt,V,Re.guard&&dn===0)}D(R,(N+X)/2,dt+Ie/2,$,Ie,_n,0);const Qt=li(new Ft({color:Nt.clone().multiplyScalar(.55),roughness:.9}),It.side,2.2,Nt.clone().lerp(new it(16777215),.3).multiplyScalar(.8));pe>0?(we(8,Ie,$,Qt,R*(je+4.03),dt+Ie/2,(N+X)/2),we(8-pe,dt,$,Qt,R*(je+pe+(8-pe)/2+.03),dt/2,(N+X)/2)):we(8,dt+Ie,$,Qt,R*(je+4.03),(dt+Ie)/2,(N+X)/2);for(let dn=0;dn<K;dn+=2)Ce(R*(je-.4),dt+dn*_i+1.5,(N+X)/2,16769720,1.2*re*Math.min(3,$/4));return oe(["aluminium","timber","concrete","steel"][V%4],.3,.28,$,R*(je-.1),dt+.02,(N+X)/2),oe("concrete",.3,.5,$,R*(je+.08),dt+Ie+.25,(N+X)/2),oe("gutter",.14,.26,$,R*(je-.1),dt+Ie-.14,(N+X)/2),Ze()<.7&&Ne("roof-unit",R*(je+2+Ze()*3),N+1+Ze()*Math.max(.1,$-2),Ze()*6,void 0,dt+Ie),Te(.09,dt+Ie,.09,ee(2829616,.5,.4),R*(je-.06),(dt+Ie)/2,N+.12),{z0:N,z1:X,top:dt+Ie}}function Ve(R,N,X,K,V,re,pe=2.4){d(R*je,R*je,N,N);const Ae=Q({...re,vertical:re.vertical??V>K},K,V),$=R*(je-.25-K/2);Te(K+.08,V+.08,.2,ee(1447706,.5,.5),$,X,N);for(const Ie of[1,-1]){const Ze=new ht(Be,ze(Ae,pe));Ze.scale.set(K,V,1),Ze.position.set($,X,N+Ie*.105),Ze.rotation.y=Ie>0?0:Math.PI,n.add(Ze)}for(let Ie=0;Ie<Math.max(1,Math.round(V/1.6));Ie++)Ce($,X-V/2+(Ie+.5)*V/Math.max(1,Math.round(V/1.6)),N+.5,re.ground,pe*K*1.9);Te(.3,.06,.06,ee(1447706,.5,.5),R*(je-.12),X+V*.35,N),Te(.3,.06,.06,ee(1447706,.5,.5),R*(je-.12),X-V*.35,N)}function me(R,N,X,K,V=.8,re=dt-.45,pe=2){d(R*je,R*je,N,X);const Ae=X-N-.3;D(R,(N+X)/2,re,Ae,V,ze(Q(K,Ae,V),pe),.14),Ce(R*(je-.7),re,(N+X)/2,K.ground,pe*Math.min(Ae,6)*.5),Te(.12,V+.1,Ae+.1,ee(1447706,.5,.5),R*(je-.06),re,(N+X)/2)}const Ue=li(new Ft({map:j(11),roughness:.45,metalness:.65}),"shutter-steel",1.4,14212320,1.4),ge=ee(3356219,.8);function Me(R,N,X,K){d(R*je,R*je,N,X);const V=X-N,re=Ue.clone();re.map=M(Ue.map.clone()),re.map.repeat.set(V/2.5,1.6),D(R,(N+X)/2,(dt-.9)/2,V-.6,dt-.9,re,.03),Te(.25,dt,.3,ge,R*(je-.1),dt/2,N+.15),Te(.25,dt,.3,ge,R*(je-.1),dt/2,X-.15),Te(.2,.9,V,ge,R*(je-.05),dt-.45,(N+X)/2),K&&D(R,(N+X)/2,dt-.45,Math.min(V-1,3.2),.6,ze(Q(K,Math.min(V-1,3.2),.6),.5),.18)}function qe(R,N,X,K){const V=X-N,re=(X+N)/2,pe=tt=>R*(je-tt),Ae=ee(3159864,.45,.45),$=Math.max(2,Math.round(V/1.15));for(let tt=1;tt<$;tt++)Te(.1,2.45,.055,Ae,pe(.105),1.34,N+.25+tt*(V-.5)/$);oe("timber",.22,.18,V-.5,pe(.12),.21,re),oe("steel",.93,.08,V,pe(.465),2.56,re),oe(K,.065,.19,V,pe(.935),2.5,re);for(const tt of[N+.19,X-.19])Te(.78,.06,.07,Ae,pe(.48),2.49,tt),Te(.65,.055,.055,Ae,pe(.45),2.27,tt).rotation.z=-R*.7;const Ie=Math.ceil(V/.62),Ze=V/Ie;for(let tt=0;tt<Ie;tt++){const rt=N+(tt+.5)*Ze;Te(.92,.045,Ze-.012,ge,pe(.46),.021,rt),Te(.12,.032,Ze-.012,Ae,pe(1.05),.015,rt)}}function De(R,N,X,K,V,re,pe,Ae=9,$){d(R*je,R*je,N,X);const Ie=X-N;$&&qe(R,N,X,$==="office"?"timber":"valance");const Ze=$?t1(y(Gd)(K,V,$==="office"),V,2.4):ze(O(K,V),1.25);D(R,(N+X)/2,1.35,Ie-.5,2.5,Ze,.04),Te(.25,dt,.3,ge,R*(je-.1),dt/2,N+.15),Te(.25,dt,.3,ge,R*(je-.1),dt/2,X-.15),Te(.2,.12,Ie,ee(2237738,.6),R*(je-.08),.06,(N+X)/2),me(R,N,X,re),Le(R*(je-1.4),2.3,(N+X)/2,pe,Ae,9)}const le=new Map,W=new Map,U=new Map,Z=new Map,ue=li(new Ft({map:P("#a47a4c"),roughness:.9}),"cardboard",.6),Pe=new Ft({map:P("#b9905e"),roughness:.9}),xe=ee(2053560,.55),fe=ee(14263572,.55),He=ee(14146752,.7),nt=ee(9054762,.7);function lt(R,N,X,K,V,re=4,pe=0){const Ae=[],$=Kt(Math.round(N*31+X*17));for(let Ie=0;Ie<R;Ie++){const Ze=Math.floor(Ie/re),tt=Ie%re,rt=Te(K,K*.78,K,V(Ie),N+(tt%2-.5)*(K+.02)+($()-.5)*.04,pe+K*.39+Ze*K*.78,X+(Math.floor(tt/2)-.5)*(K+.02)+($()-.5)*.04);rt.rotation.y=($()-.5)*.12,rt.visible=!1,rt.userData.live=!0,Ae.push(rt)}return Ae}function ut(R,N,X,K){const V=[];for(let re=0;re<18;re++){const pe=re%3,Ae=Math.floor(re/3),$=Te(.2,.06,.36,He,N+(pe-1)*.23,K+.03+Ae*.062,X);Te(1.02,1.04,.18,nt,0,0,0,$),$.visible=!1,$.userData.live=!0,V.push($)}U.set(R,V)}function wt(){h=null;const R=Ti.ramen,[N,X]=R.front,K=(N+X)/2,V=X-N,re=li(new Ft({map:z(3,[58,36,22]),roughness:.7}),"wood-planks",1.2,11573900);new Ft({map:z(5,[176,132,82]),roughness:.75});const pe=new Ft({map:z(9,[120,78,44]),roughness:.35}),Ae=3.4,$=new Gt;n.add($);const Ie=ze(O(21,"#ffb765"),1.7);D(ke,K,1.6,V-.4,3,Ie,-Ae,$),Te(Ae,.2,V,re,ke*(je+Ae/2),3.1,K,$),Te(Ae,3.2,.2,re,ke*(je+Ae/2),1.6,N+.1,$),Te(Ae,3.2,.2,re,ke*(je+Ae/2),1.6,X-.1,$),Te(Ae,.05,V,ee(4865331,.5),ke*(je+Ae/2),.025,K,$);for(const Bt of[N+.15,R.door.z+.9,R.till.z-.9,X-.15])Te(.24,dt,.24,re,ke*(je-.12),dt/2,Bt);Te(.3,.3,V,re,ke*(je-.15),2.75,K);const Ze=5.2,tt=1.15,rt=Q({text:"灯屋",small:"らーめん",ink:"#17110c",ground:"#b98f5c",font:mn},Ze,tt),Tt=new ht(Be,new Ft({map:rt,roughness:.7,emissiveMap:rt,emissive:16777215,emissiveIntensity:.35}));Tt.scale.set(Ze,tt,1),Tt.position.set(ke*(je-.42),dt+.2,K),Tt.rotation.set(0,-Math.PI/2,0),Tt.rotateX(-.14),n.add(Tt),Te(.16,tt+.16,Ze+.16,re,ke*(je-.3),dt+.2,K).rotation.z=0,Te(1.1,.12,V+.4,ee(2303531,.45,.2),ke*(je-.5),dt+1.05,K).rotation.z=ke*.3;for(const Bt of[K-1.8,K,K+1.8])Te(.5,.04,.04,ee(1447706,.5,.6),ke*(je-.75),dt+.98,Bt),Te(.22,.14,.22,Ke(16767392,5),ke*(je-.98),dt+.9,Bt),Se(ke*(je-.98),dt+.9,Bt,16767392,1.2,.7,"lamp",ce,.13);Le(ke*(je-1.3),dt+.7,K,16761466,7,8,.8);const Re=R.seats[0].z-.7,et=R.seats[3].z+.7,pt=(Re+et)/2;Te(.5,1,et-Re,re,ke*(je-.1),.5,pt),Te(.7,.06,et-Re+.1,pe,ke*(je-.15),1.03,pt);for(const Bt of R.seats)Ne("stool",wn(Bt.x),Bt.z,Bt.z);const It=new Gt;It.userData.live=!0,n.add(It),[..."らーめん処"].forEach((Bt,ki)=>{const Zn=new ht(Be,new Ft({map:k(Bt),roughness:.9,side:Fn,emissive:4460560,emissiveIntensity:.6})),bi=(et-Re)/5;Zn.scale.set(bi-.04,.85,1),Zn.geometry=new ni(1,1).translate(0,-.5,0),Zn.position.set(ke*(je-.42),2.6,et-bi*(ki+.5)),Zn.rotation.y=-Math.PI/2,It.add(Zn),l.push(qd=>{Zn.rotation.z=Math.sin(qd*1.3+ki*1.7)*.035})});const Nt=new Gt,_n=Lt("灯"),Qt=new ht(new Xi(.3,20,14),new Dn({map:_n,toneMapped:!1,color:new it(2.6,2.2,1.9)}));Qt.scale.set(1,1.45,1),Nt.add(Qt),Te(.34,.06,.34,ee(1118481,.6),0,.44,0,Nt),Te(.34,.06,.34,ee(1118481,.6),0,-.44,0,Nt),Nt.position.set(ke*(je-.55),2.15,R.door.z+1.05),n.add(Nt);const dn=Le(ke*(je-.9),2,R.door.z+1.05,16738874,9,7),pn=Se(ke*(je-.55),2.15,R.door.z+1.05,16742984,2,1,"lantern",void 0,.36);l.push(Bt=>{Nt.rotation.z=Math.sin(Bt*.9)*.05});const yn=ze(O(33,"#ffd08a"),.9);D(ke,R.door.z,1.15,1.5,2.3,yn,-.05),D(ke,R.till.z,1.15,1.5,2.3,ze(O(35,"#ffc070"),.9),-.05),Te(.5,.95,.9,re,ke*(je-.3),.475,R.till.z),ut("ramen",ke*(je-.3),R.till.z,.95),W.set("ramen",lt(6,wn(R.door.x)+ke*.95,R.door.z-.6,.42,Bt=>Bt%2?ue:Pe,2));const Gn=new Gt,gi=ze(Q({text:"特製",small:"¥980",ink:"#f4ead8",ground:"#1d2420",edge:"#b98f5c",font:mn},.6,.9),.55),vi=new ht(Be,gi);vi.scale.set(.6,.9,1),vi.position.set(0,.55,.12),vi.rotation.x=-.22,Gn.add(vi);const Jn=vi.clone();Jn.position.z=-.12,Jn.rotation.set(.22,Math.PI,0),Gn.add(Jn),Gn.position.set(ke*(je-1.3),0,X+.3),Gn.rotation.y=.5,n.add(Gn);const Zt=Ue.clone();Zt.map=M(Ue.map.clone()),Zt.map.repeat.set(3,1.5);const Di=new ht(new ni(1,1).translate(0,-.5,0),Zt);Di.position.set(ke*(je-.34),2.62,K),Di.userData.live=!0,Di.rotation.y=-Math.PI/2,n.add(Di);const Ds=Le(ke*(je+1.2),2.3,K,16756832,0,11,1.5);le.set("ramen",{set(Bt){Di.scale.set(V-.5,Math.max(.02,2.62*(1-Bt)),1),Di.visible=Bt<.995,Ds.power=16*Bt,Ie.color.setScalar(.15+1.55*Bt),yn.color.setScalar(.2+.7*Bt),It.visible=Bt>.5,dn.power=3+6*Bt,pn.level=.25+.75*Bt,Qt.material.color.set(2.6,2.2,1.9).multiplyScalar(.25+.75*Bt)}})}function Lt(R){const N=document.createElement("canvas");N.width=256,N.height=128;const X=N.getContext("2d");X.fillStyle="#e8432a",X.fillRect(0,0,256,128),X.fillStyle="rgba(0,0,0,0.14)";for(let V=0;V<128;V+=9)X.fillRect(0,V,256,2);X.fillStyle="#1a0c08",X.font="700 74px "+mn,X.textAlign="center",X.textBaseline="middle",X.fillText(R,64,66),X.fillText(R,192,66);const K=new nu(N);return K.colorSpace=cn,M(K)}function Xt(){h=null;const R=Ti.drinks,[N,X]=R.front,K=(N+X)/2,V=X-N,re=ze(O(51,"#bfeaff"),1.5);D(ke,K,1.25,V-1.2,2.1,re,-.6),Te(.9,.9,V-1,ee(15330542,.35,.3),ke*(je-.15),.45,K),Te(1,.05,V-.9,ee(2781050,.4),ke*(je-.15),.925,K),Te(.25,dt,.3,ge,ke*(je-.1),dt/2,N+.15),Te(.25,dt,.3,ge,ke*(je-.1),dt/2,X-.15);const pe=new ht(Be,new Ft({map:F("#1c8f8a","#f1efe6"),roughness:.8,side:Fn,emissive:801338,emissiveIntensity:.5}));pe.material.map.repeat.set(V/1.6,1),pe.scale.set(V-.2,1.5,1),pe.position.set(ke*(je-.7),2.75,K),pe.rotation.order="YXZ",pe.rotation.set(-Math.PI/2+.38,-Math.PI/2,0),n.add(pe),me(ke,N,X,{text:"ドリンク しずく",ink:"#06343a",ground:"#bdf3ee"},.7,dt-.05,1.6),ut("drinks",ke*(je-.2),R.till.z-.5,.95),W.set("drinks",lt(6,wn(R.door.x)+ke*.95,R.door.z-.45,.4,Ze=>Ze%2?xe:fe,2));const Ae=Ue.clone();Ae.map=M(Ue.map.clone()),Ae.map.repeat.set(2.4,1.5);const $=new ht(new ni(1,1).translate(0,-.5,0),Ae);$.position.set(ke*(je-.66),2.62,K),$.userData.live=!0,$.rotation.y=-Math.PI/2,n.add($);const Ie=Le(ke*(je-1.2),2.2,K,9431551,0,9,1.4);le.set("drinks",{set(Ze){$.scale.set(V-.5,Math.max(.02,2.62*(1-Ze)),1),$.visible=Ze<.995,Ie.power=11*Ze,re.color.setScalar(.1+1.4*Ze)}})}function Rt(){h=null;const R=11,N=21,X=16,K=6.5,V=li(new Ft({color:7829626,roughness:.9}),"wall-concrete",2.5,13619410),re=li(new Ft({color:5000786,roughness:.9}),"wall-concrete",2.5,9079952);Te(K,.25,N-R,re,Qe*(je+K/2),3.9,X),Te(.25,3.9,N-R,V,Qe*(je+K),1.95,X);for(const pe of[13.2,16,18.8])Ce(Qe*(je+2.2),3.2,pe,15267071,1.5);Te(K,3.9,.3,V,Qe*(je+K/2),1.95,R+.15),Te(K,3.9,.3,V,Qe*(je+K/2),1.95,N-.15),Te(.5,.7,N-R,ee(5922146,.6,.4),Qe*(je-.05),3.75,X);for(const pe of[13.2,16,18.8])Te(.12,.06,1.6,Ke(15267071,6),Qe*(je+2.2),3.74,pe);Le(Qe*(je+1.4),3.3,14.2,14478591,12,11),Le(Qe*(je+1.4),3.3,18.4,14478591,10,11);for(const pe of[R+.45,N-.45])Ne("bollard",Qe*(je-.35),pe);for(const pe of[R+1.3,N-1.5])Ne("traffic-cone",Qe*(je-1.2),pe);for(const[pe,Ae]of Object.entries(lr)){const $=wn(Ae.x)+Qe*1.05;Te(1.15,.14,1.15,ee(1920936,.6),$,.07,Ae.z),Z.set(pe,pe==="noodle_truck"?lt(8,$,Ae.z,.5,Ie=>Ie%3?ue:Pe,4,.14):lt(8,$,Ae.z,.5,Ie=>Ie%2?xe:fe,4,.14))}for(const pe of[12.4,15.2,18,20])for(let Ae=0;Ae<3;Ae++){Te(.7,.05,2.2,ee(3816770,.5,.5),Qe*(je+K-.55),.6+Ae*1,pe);const $=Kt(pe*13+Ae);for(let Ie=0;Ie<3;Ie++)$()<.75&&Te(.5,.42+$()*.3,.55,$()<.5?ue:Pe,Qe*(je+K-.55),.86+Ae*1,pe-.7+Ie*.7)}}function Vt(R,N){h=null;const X=(R+N)/2,K=N-R;D(ke,X,1.45,K-.6,2.7,ze(O(71,"#ff63c8"),1.5),-.3),Te(.25,dt,.3,ge,ke*(je-.1),dt/2,R+.15),Te(.25,dt,.3,ge,ke*(je-.1),dt/2,N-.15);const V=Ke(16723892,4.5),re=Ke(3205375,4);Te(.07,.07,K-.5,V,ke*(je-.2),2.95,X),Te(.07,2.9,.07,V,ke*(je-.2),1.5,R+.4),Te(.07,2.9,.07,V,ke*(je-.2),1.5,N-.4),Te(.07,.07,K-1.1,re,ke*(je-.2),2.75,X);for(let pe=0;pe<4;pe++){const Ae=R+1.4+pe*(K-2.8)/3;Te(.9,1,.9,ee(15921910,.3,.2),ke*(je+.55),.5,Ae),Te(.86,.95,.86,Ke(pe%2?16759020:12121343,1.5),ke*(je+.55),1.5,Ae),Te(.94,.12,.94,ee(14692250,.4),ke*(je+.55),2.03,Ae)}me(ke,R,N,{text:"ゲーム ピコピコ",ink:"#fff5fd",ground:"#c2187f",edge:"#ffd6f2"},1,dt+.15,2.6),Le(ke*(je-1.5),2.4,X-2,16727992,13,11,1.3),Le(ke*(je-1.5),2.4,X+2.5,4186367,8,9,1.1)}const zt=ee(2895924,.5,.6);function en(R,N,X){const K=X-N,V=Math.ceil(K/1.18),re=K/V;for(let $=0;$<V;$++)Te(.18,.028,re-.023,ge,R*(je-.21),.012,N+($+.5)*re);const pe=R*(je-.43),Ae=Math.max(1,Math.round(K/6));for(let $=0;$<Ae;$++){const Ie=N+($+.5)*K/Ae;Te(.24,.01,.58,ee(1118997),pe,.004,Ie);for(const Ze of[-1,1])Te(.025,.018,.58,zt,pe+Ze*.108,.017,Ie);for(let Ze=0;Ze<6;Ze++)Te(.19,.018,.05,zt,pe,.017,Ie+(Ze-2.5)*.106)}}for(const[R,N,X]of[[ke,-14.8,1.5],[Qe,-13.6,1.4],[ke,2.3,6.35],[Qe,2.35,9.9],[ke,33.25,45.1],[ke,47.8,59.4],[Qe,33.2,44.1],[Qe,46.3,60.1]])ie(Ee(N),()=>en(R,N,X));const Wt=.1,Jt=.172,fn=.795,Pn=li(new Ft({color:4863012,roughness:.7}),"wood-planks",1.2,11573900);ie("south",()=>{We(ke,-22,-9,5,101),De(ke,-22,-15.5,201,"#ffe2b0",{text:"珈琲 ひだまり",ink:"#3a2210",ground:"#f3d9a6"},16767392,6),Me(ke,-15.5,-9),We(ke,-9,2,4,102,.3),De(ke,-9,-3,203,"#d8f0ff",{text:"くすり みどり",ink:"#ffffff",ground:"#1f8f5a"},13631462,7),Me(ke,-3,2,{text:"テナント募集",ink:"#c9cdd2",ground:"#2a2d33"})}),ie("middle",()=>{We(ke,2,11.2,3,103,.5,0,"workshop"),Me(ke,2,6.6),De(ke,6.6,11.2,205,"#ffd7a8",{text:"たばこ",ink:"#fff",ground:"#8a2020"},16763024,5,"shelves"),We(ke,11.4,21.6,3,104,.55,3.5),wt(),We(ke,25.6,32.8,4,105,.35,.9),Xt()}),ie("north",()=>{We(ke,33,44,5,106,.5,1.4),Vt(33,44),We(ke,44.2,51,3,107,.2),Me(ke,44.2,51,{text:"貸店舗",ink:"#d7d9dc",ground:"#30343a"}),We(ke,51.2,62,6,108),De(ke,51.2,56.5,207,"#ffe6c0",{text:"居酒屋 月うさぎ",ink:"#fff3d6",ground:"#5a1d12",font:mn},16758904,7),De(ke,56.5,62,209,"#e6f4ff",{text:"すし波",ink:"#0d2740",ground:"#e9f1f5",font:mn},15135999,6)}),ie("south",()=>{We(Qe,-22,-8,6,121),De(Qe,-22,-14,221,"#fff0d0",{text:"ホテル ミナト",ink:"#ffe9b0",ground:"#1c2438"},16771504,6),Me(Qe,-14,-8)}),ie("middle",()=>{We(Qe,-8,10.6,4,122,.45),De(Qe,-8,1,223,"#ffe9c4",{text:"焼鳥 こけこ屋",ink:"#fff1d0",ground:"#7a1a10",font:mn},16754784,8),Me(Qe,1,10.6,{text:"本日休業",ink:"#c9cdd2",ground:"#2a2d33"}),We(Qe,10.8,21.2,4,123,.3,6.6),Rt()}),ie("north",()=>{We(Qe,25,38,6,124,.55,0,"apartment"),De(Qe,25,31,225,"#eaf6ff",{text:"カラオケ うたぼし",ink:"#ffffff",ground:"#d0183c"},16740488,9),De(Qe,31,38,227,"#fff2d6",{text:"みなと不動産",ink:"#103a6a",ground:"#eef4fa"},15397631,6,"office"),We(Qe,38.2,50,5,125,.5),De(Qe,38.2,44,229,"#ffdcae",{text:"酒処 よいどれ",ink:"#f8e7c2",ground:"#2e2018",font:mn},16756848,7),Me(Qe,44,50),We(Qe,50.2,62,7,126),De(Qe,50.2,62,231,"#f2fbff",{text:"まちの湯",small:"銭湯",ink:"#0f4a6b",ground:"#dff2f8",font:mn},14217983,8)});const an=[[ke,4.5,6.4,.85,3.4,{text:"たばこ",ink:"#fff",ground:"#a02222"}],[ke,23.8,7.2,.9,4.2,{text:"カラオケ",ink:"#fff",ground:"#d0183c",edge:"#ffd0d8"}],[ke,30.5,6.2,.8,3,{text:"ドリンク",ink:"#06343a",ground:"#bdf3ee"}],[ke,36.5,8.2,1.2,5.6,{text:"ゲーム",small:"ピコピコ",ink:"#fff5fd",ground:"#c2187f",edge:"#ff9be0"},3],[ke,47,6.6,.85,3.6,{text:"麺",ink:"#f4ead8",ground:"#2a1a12",font:mn}],[ke,54,7.6,.9,4.6,{text:"居酒屋",ink:"#ffe9c2",ground:"#5a1d12",font:mn}],[ke,-6,6.8,.85,3.6,{text:"くすり",ink:"#fff",ground:"#1f8f5a"}],[ke,-18,7.4,.9,4.2,{text:"珈琲",ink:"#3a2210",ground:"#f3d9a6",font:mn}],[Qe,8,7,.9,4,{text:"焼鳥",ink:"#fff1d0",ground:"#7a1a10",font:mn}],[Qe,22.6,6.4,.85,3.4,{text:"酒",small:"よいどれ",ink:"#f8e7c2",ground:"#2e2018",font:mn}],[Qe,28,8.4,1.25,5.8,{text:"カラオケ",small:"うたぼし",ink:"#fff",ground:"#d0183c",edge:"#ffe6ea"},3],[Qe,34.5,6.8,.85,3.6,{text:"不動産",ink:"#103a6a",ground:"#eef4fa"}],[Qe,41,7.4,.9,4.4,{text:"酒処",ink:"#ffd9a0",ground:"#3a2416",font:mn}],[Qe,53,8.6,1.1,5.2,{text:"銭湯",small:"ゆ",ink:"#0f4a6b",ground:"#dff2f8",font:mn}],[Qe,-4,6.6,.85,3.4,{text:"ホテル",ink:"#ffe9b0",ground:"#1c2438",edge:"#ffe9b0"}],[Qe,-17,8,1,5,{text:"ミナト",ink:"#ffe9b0",ground:"#1c2438",edge:"#6f89c9"}]];for(const[R,N,X,K,V,re,pe]of an)ie(Ee(N),()=>Ve(R,N,X,K,V,re,pe));he({at:new L(Qe*(je-1.5),5,28),colour:new it(16726620),power:11,reach:13,pool:1,groundOnly:!0}),he({at:new L(ke*(je-1.5),5,36.5),colour:new it(16723892),power:9,reach:13,pool:1,groundOnly:!0});function bn(R,N,X){d(-je,je,R,R);const K=q(X,9,9,.6),V=new ht(Be,new Ft({map:K.map,emissiveMap:K.glow,emissive:16777215,emissiveIntensity:1.6,roughness:1,roughnessMap:K.rough,normalMap:K.normal,alphaTest:.5}));V.material.userData.lit=K.lit,V.material.userData.room=new _t(26/9,28/9,0,-N),V.scale.set(26,28,1),V.position.set(0,14+dt,R-N*.02),V.rotation.y=N>0?Math.PI:0,n.add(V);const re=new ht(Be,li(new Ft({color:6120560,roughness:.8}),"wall-concrete",2.5,11186364));re.scale.copy(V.scale),re.position.set(0,14+dt,R),re.rotation.y=V.rotation.y,n.add(re),we(26,28+dt,10,ee(3159100,.9),0,(28+dt)/2,R+N*5.05),Ce(0,1.8,R-N*1.5,16769712,14);const pe=ze(O(X+3,"#ffe2b0"),1.4),Ae=new ht(Be,pe);Ae.scale.set(26,dt,1),Ae.position.set(0,dt/2,R-N*.02),Ae.rotation.y=V.rotation.y,n.add(Ae);const $=[[-6.5,12,6,7.5,{text:"うたぼし",small:"カラオケ",ink:"#fff",ground:"#d0183c",edge:"#ffd0d8"}],[3,16,9,3,{text:"ミナト不動産",ink:"#103a6a",ground:"#e7f0fa"}],[7.5,9,4.2,7,{text:"焼肉",small:"もくもく",ink:"#ffe9c2",ground:"#6a1410",font:mn,vertical:!0}],[0,6.6,7,2.6,{text:"ゲーム ピコピコ",ink:"#fff5fd",ground:"#7a2ad0",edge:"#e0c8ff"}]];for(const[Ie,Ze,tt,rt,Tt]of $){const Re=new ht(Be,ze(Q(Tt,tt,rt),2.4));Re.scale.set(tt,rt,1),Re.position.set(Ie*N,Ze,R-N*.25),Re.rotation.y=V.rotation.y,n.add(Re),Ce(Ie*N,Math.min(Ze,9),R-N*1.5,Tt.ground,tt*rt*.5)}}ie("south",()=>bn(-36,-1,311));for(const R of s.district?[-27]:[66,-27])for(const N of[ke,Qe])ie(Ee(R),()=>we(30,22,9,ee(2303532,.9),N*24,11,R));s.district?xn():ie("north",()=>bn(76,1,301));function xn(){const{cross:R,square:N}=Mi,X=["#ffe2b0","#d8f0ff","#ffd7a8","#e6f4ff","#ffc890","#f2e6ff"];function K($,Ie,Ze,tt,rt,Tt,Re){d($,Ie,Ze,tt);const et=C[Tt%C.length],pt=new it(Oe[Tt%Oe.length]),It=dt+rt*_i,Nt=li(new Ft({color:pt.clone().multiplyScalar(.8),roughness:.85}),et.name,et.metres,pt.clone().lerp(new it(16777215),.45).multiplyScalar(et.gain));we(Ie-$,It,tt-Ze,Nt,($+Ie)/2,It/2,(Ze+tt)/2),[...Re].forEach((_n,Qt)=>{const dn=_n==="n"||_n==="s",pn=dn?Ie-$:tt-Ze,yn=_n==="n"||_n==="e"?1:-1,Gn=_n==="n"?0:_n==="s"?Math.PI:_n==="e"?Math.PI/2:-Math.PI/2,gi=(ki,Zn)=>dn?new L(($+Ie)/2,Zn,(yn>0?tt:Ze)+yn*ki):new L((yn>0?Ie:$)+yn*ki,Zn,(Ze+tt)/2),vi=Math.max(2,Math.round(pn/2.4)),Jn=q(Tt*3+Qt,rt,vi,.42),Zt=new ht(Be,new Ft({map:Jn.map,emissiveMap:Jn.glow,emissive:16777215,emissiveIntensity:1.5,roughness:1,roughnessMap:Jn.rough,normalMap:Jn.normal,alphaTest:.5}));Zt.material.userData.lit=Jn.lit,Zt.material.userData.room=new _t(pn/vi,_i,dn?0:yn,dn?yn:0),Zt.scale.set(pn,rt*_i,1),Zt.position.copy(gi(.015,dt+rt*_i/2)),Zt.rotation.y=Gn,n.add(Zt);const Di=X[(Tt+Qt)%X.length],Ds=new ht(Be,ze(O(Tt*5+Qt,Di),1.15));Ds.scale.set(pn*.8,2.5,1),Ds.position.copy(gi(.02,1.4)),Ds.rotation.y=Gn,n.add(Ds);const Bt=new ht(Be,ee(2763824,.7));Bt.scale.set(pn,.5,1),Bt.position.copy(gi(.03,dt-.1)),Bt.rotation.y=Gn,n.add(Bt);for(let ki=0;ki<Math.max(1,Math.round(pn/7));ki++){const Zn=(ki+.5)/Math.max(1,Math.round(pn/7))-.5,bi=gi(.6,1.5);dn?bi.x+=Zn*pn:bi.z+=Zn*pn,Ce(bi.x,bi.y,bi.z,Di,5),Ce(bi.x,dt+3,bi.z,16769720,.8)}})}function V($,Ie,Ze=16767392,tt=13){const rt=Ie>R.z1?Math.sign($)*Math.PI/2:Ie<(R.z0+R.z1)/2?Math.PI:0;Hn($,Ie,rt,Ze,tt,15)}function re($,Ie,Ze,tt,rt,Tt,Re){d($,$,Ze,Ze);const et=new ht(Be,ze(Q(Re,rt,Tt),2.4));et.scale.set(rt,Tt,1),et.position.set($,Ie,Ze),et.rotation.y=tt,n.add(et);const pt=new L(Math.sin(tt),0,Math.cos(tt));Ce($+pt.x*.8,Math.min(Ie,8),Ze+pt.z*.8,Re.ground,rt*Tt*.9),he({at:new L($+pt.x*2.5,5,Ze+pt.z*2.5),colour:new it(Re.ground),power:9,reach:14,pool:1,groundOnly:!0})}const pe=R.halfLength,Ae=N.halfWidth;for(const $ of[-1,1]){const Ie=(rt,Tt)=>$>0?[rt,Tt]:[-Tt,-rt],Ze=$>0?"w":"e",tt=$>0?"cross-b":"cross-a";ie(tt,()=>{K(...Ie(12,28),50,R.z0,5,31+$,"n"),V($*9,$*9>0?R.z1-.6:R.z0+.6),V($*24,$*24>0?R.z0+.6:R.z1-.6);for(const rt of[R.z0+.5,R.z1-.5])Ne("bollard",$*(je+.7),rt);Ne("noodle-cart",$*15,R.z1-1.3,Math.PI/2),Ne("scooter",$*19.5,R.z0+1,.1*$),Ne("bin-bags",$*22,R.z1-.9,2*$),Xe($*12.6,R.z0+.8,5+$),Ne("bicycle",$*17.2,R.z0+.7,1.5),Ne("air-conditioner",$*26,R.z0+.5,0)}),ie(tt+"-far",()=>{K(...Ie(28,pe),48,R.z0,7,34+$,"n"),K(...Ie(pe,pe+10),46,R.z1+14,7,46+$,Ze),V($*38,$*38>0?R.z1-.6:R.z0+.6)}),ie(tt,()=>K(...Ie(Ae,pe),R.z1,R.z1+12,6,37+$,"s"+Ze)),ie("square",()=>{K(...Ie(Ae,Ae+12),R.z1+12,N.z1,4,40+$,Ze),K(...Ie(13,Ae+12),N.z1,N.z1+10,8,43+$,"s");for(const rt of[N.z0+8,N.z1-7])V($*9.5,rt,16773336,12)})}ie("square",()=>{bn(N.z1,1,301),re(-Ae+.2,8.5,90,Math.PI/2,7,3,{text:"純喫茶 こもれび",ink:"#3a2210",ground:"#ffd27a",font:mn}),re(Ae-.2,9,84,-Math.PI/2,4,7,{text:"ボウリング",small:"ころりん",ink:"#ffffff",ground:"#18b8a8",edge:"#c8fff6",vertical:!0}),re(Ae+6,12,R.z1-.2,Math.PI,8,3.2,{text:"ビジネスホテル みなも",ink:"#eaf2ff",ground:"#2a48a8"});const $=li(new Ft({color:7303798,roughness:.85}),"wall-concrete",2.5,12106946),Ie=new L(7,0,87),Ze=new ht(new mo(2.2,2.3,.5,28),$);Ze.position.set(Ie.x,.25,Ie.z),n.add(Ze),A()&&r.push({min:new L(Ie.x-1.6,0,Ie.z-1.6),max:new L(Ie.x+1.6,.6,Ie.z+1.6),albedo:new it(7303798)});for(const[tt,rt,Tt]of[[2.8,87,0],[7,82.6,Math.PI/2],[7,91.4,Math.PI/2],[-8,96,.3],[-9,79,-.2]])Ne("bench",tt,rt,Tt);for(const tt of[1,-1]){for(const rt of[N.z0+4,N.z1-3])Ne("planter",tt*11.5,rt,rt);Ne("vending-machine",tt*13.6,N.z0+12+tt*4,be(tt)),Ne("drink-cooler",tt*13.6,N.z0+13.3+tt*4,be(tt)),Ne("scooter",tt*12.4,N.z1-9+tt*2,Math.PI/2+tt*.15),Ne("bin-bags",tt*13.4,N.z1-1.2,tt)}Ne("noodle-cart",-5.2,N.z0+10,.5);for(const[tt,rt]of[[-6.6,N.z0+9.2],[-6.3,N.z0+11]])Ne("stool",tt,rt);Ne("bicycle",9.6,N.z0+2.2,.3),Ne("sign-stand",-3.4,N.z0+8.6,.4),Ne("umbrella",-7.4,N.z0+10.1,.3);for(const[tt,rt,Tt]of[[-7.4,N.z0+10.1,0],[3.6,N.z0+5,1]])Ne("cafe-table",tt,rt,Tt),Ne("chair",tt+.75,rt,Math.PI+Tt),Ne("chair",tt-.75,rt,Tt);if(!b){const tt=dM(M(Bd()),N.z0,N.z1);t=tt.canopy,l.push(tt.breeze),n.add(tt.branches,tt.canopy)}})}const En=new ht(new Xi(400,32,16),new Dn({map:se(),side:On,fog:!1,toneMapped:!1,color:new it(1.15,1.15,1.25)}));En.position.y=-30,n.add(En);for(const[R,N,X]of[[190,41,Math.PI],[-150,43,0]]){const K=H(N),V=new ht(Be,new Dn({map:K.map,transparent:!0,fog:!1,toneMapped:!1}));V.scale.set(420,150,1),V.position.set(0,60,R),V.rotation.y=X,n.add(V);const re=new ht(Be,new Dn({map:K.glow,blending:pr,transparent:!0,fog:!1,toneMapped:!1,depthWrite:!1,color:new it(1.3,1.3,1.3)}));re.scale.copy(V.scale),re.position.copy(V.position).z-=Math.sign(R)*.5,re.rotation.y=X,n.add(re)}ie("north",()=>{const R=ke*(je-.39),N=40.1,X=Math.PI-.3,K=Wr.fan;if(Ne("fan",R,N,X),b)return;const V=new iu(.224,32);V.getAttribute("position").setZ(0,.073);const re=new Ft({map:M(Hd()),alphaTest:.43,roughness:.45,metalness:.15});re.userData.lod=new _t(-2,-1,7,11);const pe=new ht(V,re);pe.scale.setScalar(K),pe.rotation.y=Math.PI/2+X,pe.position.set(R+Math.cos(X)*K*.105,K*.784,N-Math.sin(X)*K*.105),pe.userData.live=!0,n.add(pe),J(pe)});function zn(R,N){Hn(R*(je-.45),N,R*Math.PI/2,16767392,11,12)}function Hn(R,N,X,K,V,re){const Ae=Math.sin(X)*5.2,$=Math.cos(X)*5.2,Ie=R-Ae*Jt,Ze=N-$*Jt,tt=fn*5.2;Ne("street-lamp",R-Ae*Wt,N-$*Wt,X,void 0,0,5.2);const rt=new ht(new Xi(.267,12,8),Ke(K,5));rt.scale.set(1,.8,1),rt.position.set(Ie,tt,Ze),n.add(rt),Se(Ie,tt-.04,Ze,K,3,1,"lamp",ce),Le(Ie,tt-.2,Ze,K,V,re)}for(const[R,N]of[[ke,6.32],[Qe,23.4],[ke,44.5],[Qe,51],[Qe,-3],[ke,-12]])ie(Ee(N),()=>zn(R,N));ie("overhead",()=>{const R=new Gt;n.add(R),J(R);const N=(V,re,pe)=>{const Ae=[];for(let $=0;$<=12;$++){const Ie=$/12;Ae.push(V.clone().lerp(re,Ie).setY(V.y+(re.y-V.y)*Ie-Math.sin(Ie*Math.PI)*pe))}R.add(new Ta(new Yt().setFromPoints(Ae),ve))},X=[];for(const[V,re]of[[Qe,-14],[Qe,10.6],[Qe,24.2],[Qe,47],[ke,24.4],[ke,60]]){const pe=V*(je-.49);Ne("utility-pole",pe-V*.18,re,(V>0?Math.PI:0)+.13,void 0,0,9.5),X.push(new L(pe,8.32,re))}const K=V=>X.filter(re=>Math.sign(re.x)===V).sort((re,pe)=>re.z-pe.z);for(const V of[ke,Qe]){const re=K(V);for(let pe=0;pe+1<re.length;pe++){for(const Ae of[-1.25,0,1.25]){const $=new L(Ae*.13,0,Ae);N(re[pe].clone().add($),re[pe+1].clone().add($),.55+Math.abs(Ae)*.3)}N(re[pe].clone().setY(8.2),re[pe+1].clone().setY(8.2),.8)}}N(new L(Qe*(je-.49),8.2,24.2),new L(ke*(je-.49),8.2,24.4),.6),N(new L(Qe*(je-.49),8.6,47),new L(ke*je,9.5,40),.7),N(new L(Qe*(je-.49),8.6,10.6),new L(ke*je,9.2,15),.6);for(let V=0;V<9;V++){const re=(V+.5)/9,pe=gt.lerp(Qe*je,ke*je,re),Ae=5.6-Math.sin(re*Math.PI)*.55,$=new ht(new Xi(.13,10,8),Ke(V%2?16734768:16767392,3.2));$.scale.set(1,1.3,1),$.position.set(pe,Ae-.18,22.2),n.add($),Se(pe,Ae-.18,22.2,V%2?16734768:16767392,1.4,.8,"lantern",void 0,.16)}N(new L(Qe*je,5.6,22.2),new L(ke*je,5.6,22.2),.55)}),he({at:new L(0,5,22.2),colour:new it(16747088),power:6,reach:10,pool:1,groundOnly:!0});const ri=[["planter",ke,-.45,21.9,0],["planter",ke,-.45,11,1],["planter",ke,-.45,32.6,2],["planter",Qe,-.45,24.8,3],["planter",Qe,-.45,38.4,4],["planter",ke,-.45,51.4,5],["planter",Qe,-.45,-7.6,6],["planter",ke,-.45,-2.6,7],["air-conditioner",ke,.6,22.6,be(ke)],["air-conditioner",Qe,.6,22,be(Qe)],["air-conditioner",ke,.6,25.2,be(ke)],["air-conditioner",Qe,.6,24.6,be(Qe)],["bin-bags",ke,1.6,24,.6],["bin-bags",Qe,1.5,23.2,2.2],["bin-bags",Qe,-.6,41.2,1.2],["bin-bags",ke,-.6,-6.4,-1],["vending-machine",ke,-.42,7.6,be(ke)],["vending-machine",Qe,-.42,23,be(Qe)],["vending-machine",ke,-.42,50.4,be(ke)],["pallet-boxes",Qe,3.6,12.6,.2],["pallet-boxes",Qe,4.2,19.6,-.3],["pallet-boxes",Qe,-.9,9.4,.1],["hand-truck",Qe,-.7,20.4,1.2],["hand-truck",ke,-.5,26.3,-1.9],["bicycle",ke,-.5,23.3,.15],["bicycle",Qe,-.55,32.5,3],["bicycle",ke,-.55,3.2,.1],["bicycle",Qe,-.5,45.5,3.2],["scooter",ke,-.75,14.6,Math.PI/2+.15],["scooter",Qe,-.75,36.2,-Math.PI/2-.1],["scooter",ke,-.75,47.2,Math.PI/2],["sign-stand",Qe,-.95,29.6,Math.PI/2-.2],["sign-stand",ke,-.95,39.6,Math.PI/2+.25],["sign-stand",Qe,-.95,47.8,Math.PI/2],["traffic-cone",ke,-1.1,55.5,0],["traffic-cone",ke,-1.1,57,0],["traffic-cone",Qe,-1,-4.6,0],["wheelie-bin",ke,1.2,23.4,.2],["wheelie-bin",Qe,1.9,22.6,2.9],["wheelie-bin",Qe,-.5,43,be(Qe)],["wheelie-bin",ke,-.5,-8.4,be(ke)],["gas-cylinder",ke,-.35,18.6,0],["gas-cylinder",ke,-.35,19.1,1],["gas-cylinder",Qe,1,24.9,2],["gas-cylinder",ke,-.35,36.9,3],["shrub",ke,-.45,13.2,0],["shrub",Qe,-.45,31,2],["shrub",ke,-.45,42.8,4],["clay-pot",ke,-.4,13.9,0],["clay-pot",Qe,-.4,30.3,1],["clay-pot",ke,-.4,43.5,2],["utility-box",Qe,-.3,27.6,be(Qe)],["utility-box",ke,-.3,45.6,be(ke)],["water-jug",ke,-.35,28.4,0],["water-jug",ke,-.35,28.9,1],["water-jug",Qe,-.35,49.6,2],["broom",ke,-.25,30.2,.4],["rack",ke,-.45,41,be(ke)],["tool-trolley",Qe,-.6,16.2,be(Qe)],["parcel",Qe,-.7,18.6,.3],["parcel",Qe,-1,18.2,1.1],["hose-reel",Qe,-.3,39.6,be(Qe)]];for(const[R,N,X,K,V,re]of ri)ie(Ee(K),()=>Ne(R,N*(je+X),K,V,re));for(const R of[14.9,56.2])ie(Ee(R),()=>{for(let N=0;N<3;N++)Ne("tyre",Qe*(je-.56),R,N*.87,void 0,N*Wr.tyre)});for(const[R,N]of[[Qe,21.9],[ke,34.6],[Qe,54.5],[Qe,17.4],[ke,8.9],[Qe,44.2]])ie(Ee(N),()=>Xe(R*(je-.6),N,Math.round(N*10)));for(const[R,N]of[[ke,22.6],[Qe,22],[ke,25.2],[Qe,24.6]])ie(Ee(N),()=>{Ne("bottle-crate",R*(je+1.5),N,.1,7314687),Ne("bottle-crate",R*(je+1.5),N,-.2,void 0,Wr["bottle-crate"])});for(const R of le.values())R.set(0);const T=()=>new Set([...ne.values(),Y,Ue,ue,Pe,Pn,ve,...ye?[ye.near,ye.far]:[]]),te=new _t(-2,-1,38,46);let ye=null;const G=[22,27],B=12;function de(R,N,X){const K=R.map(Qt=>ye.pieces.get(Qt.piece+N));let V=0,re=0;for(const Qt of K)V+=Qt?.geometry.getAttribute("position").count??0,re+=Qt?.geometry.index?.count??0;if(!re)return null;const pe=new Float32Array(V*3),Ae=new Float32Array(V*3),$=new Float32Array(V*2),Ie=new Float32Array(V*3),Ze=new Uint32Array(re),tt=new mt,rt=new Mt,Tt=new vt,Re=new L,et=new L,pt=new L(0,1,0);let It=0,Nt=0;R.forEach((Qt,dn)=>{const pn=K[dn],yn=pn?.geometry.index;if(!pn||!yn)return;tt.compose(Re.set(Qt.x,Qt.y,Qt.z),Tt.setFromAxisAngle(pt,Qt.turn),et.setScalar(Qt.tall)).multiply(pn.matrix),rt.getNormalMatrix(tt);const Gn=pn.geometry,gi=Gn.getAttribute("position"),vi=Gn.getAttribute("normal"),Jn=Gn.getAttribute("uv");for(let Zt=0;Zt<gi.count;Zt++)Re.fromBufferAttribute(gi,Zt).applyMatrix4(tt).toArray(pe,(It+Zt)*3),Re.fromBufferAttribute(vi,Zt).applyMatrix3(rt).normalize().toArray(Ae,(It+Zt)*3),$[(It+Zt)*2]=Jn.getX(Zt),$[(It+Zt)*2+1]=Jn.getY(Zt),Ie.set(Qt.tint?[Qt.tint.r,Qt.tint.g,Qt.tint.b]:[1,1,1],(It+Zt)*3);for(let Zt=0;Zt<yn.count;Zt++)Ze[Nt+Zt]=yn.getX(Zt)+It;It+=gi.count,Nt+=yn.count});const _n=new Yt;return _n.setAttribute("position",new sn(pe,3)),_n.setAttribute("normal",new sn(Ae,3)),_n.setAttribute("uv",new sn($,2)),_n.setAttribute("color",new sn(Ie,3)),_n.setIndex(new sn(Ze,1)),new ht(_n,X)}function Fe(R){if(!ye||!R.root||!R.kit.length)return;if(R.kitRoot){R.root.remove(R.kitRoot);for(const V of R.kitRoot.children)V.geometry.dispose()}const N=R.kitRoot=new Gt,X=de(R.kit,"_far",ye.far),K=new Map;for(const V of R.kit){const re=Math.floor(V.x/B)+":"+Math.floor(V.z/B),pe=K.get(re);pe?pe.push(V):K.set(re,[V])}for(const V of K.values()){const re=de(V,"",ye.near);re&&(re.geometry.computeBoundingBox(),re.userData.near=!0,N.add(re))}X&&N.add(X),R.root.add(N),st.onBuilt?.(N)}function Ge(R){const N=new Gt,X=new Map,K=new si,V=new L;R.updateMatrixWorld(!0);for(const re of[...R.children]){if(re.userData.live)continue;let pe=!0;re.traverse(Ae=>{const $=Ae.material;(Ae.userData.live||Ae.isLine||$&&(!$.isMeshStandardMaterial||$.userData.worldUv))&&(pe=!1)}),!(!pe||K.setFromObject(re).isEmpty())&&(K.getSize(V),!(Math.max(V.x,V.y,V.z)>1.5)&&(re.traverse(Ae=>{const $=Ae,Ie=$.material;if(!Ie)return;let Ze=X.get(Ie);Ze||(X.set(Ie,Ze=Ie.clone()),Ze.userData.lod=te),$.material=Ze}),N.add(re)))}return $e(N),R.add(N),N}function $e(R){const N=new Map;for(const X of R.children){const K=X;if(!K.isMesh||K.geometry!==Ye&&K.geometry!==Be||K.children.length||K.userData.live||Array.isArray(K.material))continue;const V=K.geometry.uuid+K.material.uuid,re=N.get(V);re?re.push(K):N.set(V,[K])}for(const X of N.values()){if(X.length<2)continue;const K=new Jf(X[0].geometry,X[0].material,X.length);X.forEach((V,re)=>{V.updateMatrix(),K.setMatrixAt(re,V.matrix),R.remove(V)}),K.instanceMatrix.needsUpdate=!0,K.computeBoundingSphere(),R.add(K)}}const at={shop:new Map,stock:new Map,cash:new Map,source:new Map},ct=(R,N)=>R?.forEach((X,K)=>{X.visible=K<N}),st={get canopy(){return t},group:e,lights:i,solids:r,flares:o,skipInMirror:a,onBuilt:null,setShop(R,N){at.shop.set(R,N),le.get(R)?.set(N)},setStock(R,N){at.stock.set(R,N),ct(W.get(R),Math.min(6,Math.ceil(N/2)))},setCash(R,N,X){at.cash.set(R,[N,X]),ct(U.get(R),Math.min(18,Math.ceil(N/X)))},setSource(R,N,X){at.source.set(R,[N,X]),ct(Z.get(R),X?N:0)},setKit(R){R.updateMatrixWorld(!0);const N=new Map;let X=null;if(R.traverse(V=>{const re=V;re.isMesh&&(N.set(re.name,{geometry:re.geometry,matrix:re.matrixWorld.clone()}),X??=re.material)}),!X)return;const K=V=>{const re=X.clone();return re.vertexColors=!0,re.emissiveMap&&(re.emissiveIntensity=2.2),re.userData.lod=V,re};ye={pieces:N,near:K(new _t(-2,-1,G[0],G[1])),far:K(new _t(G[0],G[1],1e9,2e9))};for(const V of _.values())Fe(V)},update(R,N,X,K){u=N===void 0||X===void 0?null:{x:N,z:X};let V=null,re=1/0;for(const $ of _.values()){const Ie=u?p($,u.x,u.z):0;$.root&&Ie>yt?Ct($):!$.root&&!$.stage&&Ie<xt&&(Ut?Ie<re&&(V=$,re=Ie):ft($,1/0))}St??=V,St?ft(St,Dt):Ot(),Ut=!0;const pe=K?.x??N,Ae=K?.z??X;for(const $ of _.values()){for(const Ie of $.flicker)Ie(R);if(!(!$.root||pe===void 0||Ae===void 0)&&($.small&&($.small.visible=p($,pe,Ae)<te.w),$.kitRoot))for(const Ie of $.kitRoot.children){const Ze=Ie.geometry.boundingBox;Ie.userData.near&&Ze&&(Ie.visible=f(Ze.min.x,Ze.max.x,Ze.min.z,Ze.max.z,pe,Ae)<G[1])}}for(const $ of c)$(R)},made:()=>[..._.values()].filter(R=>R.root).map(R=>R.name+" "+R.pictures.map(N=>N.share===1?"F":N.share===.5?"h":"q").join(""))},xt=62,yt=80,Dt=2.5;let Ut=!1,St=null;function ft(R,N){R.stage||(R.stage={made:new Gt,next:0,lampAt:0,flareAt:0},R.flicker=[],R.textures=[],R.hidden=[],R.pictures=[]);const X=R.stage;if(X.next<R.builders.length){const re=performance.now()+N;x=R,b=!1,n=X.made,l=R.flicker,S=X.lampAt,E=X.flareAt;do h=null,R.builders[X.next++]();while(X.next<R.builders.length&&performance.now()<re);if(X.lampAt=S,X.flareAt=E,x=null,n=e,l=c,N!==1/0)return}const K=X.made;R.stage=null,St===R&&(St=null);const V=K.children.filter(re=>re instanceof ht&&re.material===Y);if(V.length>1){const re=by(V.map(pe=>pe.geometry.translate(pe.position.x,pe.position.y,pe.position.z)));K.remove(...V);for(const pe of V)pe.geometry.dispose();K.add(new ht(re,Y))}R.small=Ge(K),$e(K),R.root=K,R.kitRoot=null,Fe(R),e.add(K),a.push(...R.hidden);for(const[re,pe]of at.shop)st.setShop(re,pe);for(const[re,pe]of at.stock)st.setStock(re,pe);for(const[re,[pe,Ae]]of at.cash)st.setCash(re,pe,Ae);for(const[re,[pe,Ae]]of at.source)st.setSource(re,pe,Ae);st.onBuilt?.(K)}function Ot(){let R=null,N=1/0,X=1;for(const V of _.values())if(V.root)for(const re of V.pictures){const pe=g(V,re),Ae=v(pe,re.share);Ae!==re.share&&pe<N&&(R=re,N=pe,X=Ae)}if(!R)return;const K=Ul(X,R.paint);R.textures.forEach((V,re)=>{V.dispose(),V.image=K[re].image,V.needsUpdate=!0}),R.share=X}function Ct(R){const N=R.root,X=T();e.remove(N);for(const K of R.hidden)a.splice(a.indexOf(K),1);N.traverse(K=>{const V=K;if(!(!V.geometry||V.userData.prop)){V.isInstancedMesh&&V.dispose(),V.geometry!==Ye&&V.geometry!==Be&&V.geometry.dispose();for(const re of Array.isArray(V.material)?V.material:[V.material])X.has(re)||re.dispose()}}),R.name==="square"&&(t=null);for(const K of R.textures)K.dispose();R.root=null,R.small=null,R.textures=[],R.flicker=[],R.hidden=[],R.pictures=[],R.kitRoot=null}return st}const Ic=new it(.075,.07,.14),Lc=.0105,Dc=3,mM=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,gM=`
uniform float fill;
uniform float time;
uniform vec3 tint;
uniform float strength;
varying vec2 vUv;
float box(vec2 p, vec2 half_, float r) {
  vec2 q = abs(p) - half_ + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float d = box(p, vec2(0.86), 0.22);
  float line = smoothstep(0.06, 0.0, abs(d));
  float dash = step(0.5, fract((atan(p.y, p.x) / 6.2832) * 14.0 + time * 0.25));
  float inside = smoothstep(0.02, -0.02, d);
  float paid = inside * step(vUv.y, fill) * 0.55;
  float pulse = 0.75 + 0.25 * sin(time * 3.0);
  float a = (line * mix(0.55, 1.0, dash) + inside * 0.08 + paid) * pulse * strength;
  gl_FragColor = vec4(tint * a * 2.2, a);
}`,pf=`
uniform float fill;
uniform vec3 tint;
uniform float strength;
varying vec2 vUv;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float r = length(p);
  float line = smoothstep(0.05, 0.0, abs(r - 0.92));
  float inner = smoothstep(0.03, 0.0, r - fill * 0.92) * 0.5 * step(0.001, fill);
  float a = (line + inner) * strength;
  gl_FragColor = vec4(tint * a * 2.0, a);
}`,vM=`
uniform float time;
uniform vec3 eye;
attribute float tail;
varying float vAlpha;
void main() {
  vec3 size = vec3(26.0, 16.0, 34.0);
  vec3 p = position;
  float fall = 15.0 + fract(position.x * 7.31) * 6.0;
  p.y -= time * fall;
  p.x += time * 1.1;
  p = mod(p - eye + size * 0.5, size) - size * 0.5 + eye;
  p.y += tail * 0.42;
  p.x -= tail * 0.03;
  vec4 view = viewMatrix * vec4(p, 1.0);
  vAlpha = (1.0 - tail * 0.7) * smoothstep(34.0, 6.0, -view.z) * step(0.0, p.y);
  gl_Position = projectionMatrix * view;
}`,bM=`
varying float vAlpha;
void main() {
  gl_FragColor = vec4(vec3(0.55, 0.62, 0.8) * vAlpha * 0.55, vAlpha * 0.5);
}`;async function xM(s,e,t={}){const n=gt.clamp(t.tilt??.6,0,1),i=gt.clamp(t.far??1.8,.6,3),r=!!t.district,o=(r?bu:zc).map((G,B)=>B?G:{...G,z0:G.z0-12,z1:r?G.z1:G.z1+10}),a=new vy({canvas:s,antialias:!1,alpha:!1,powerPreference:"high-performance"});a.outputColorSpace=kn,a.toneMapping=Ki,a.autoClear=!1,a.setClearColor(Ic,1);const c=Math.min(window.innerWidth,window.innerHeight)<600&&(navigator.maxTouchPoints??0)>0,l=new Ql;l.fog=new Zl(Ic,Lc);const u=new wd(9347304,.22);u.position.set(-6,14,-10),l.add(u);const h=pM({district:r});l.add(h.group);const d=u1(h.flares,Lc),f=new it(.09,.125,.28),p=r?72:10,v=13+p*2,m=o1({min:new L(-3.9-An*p,0,-42),cells:[v,18,r?262:210],sky:f,groundAlbedo:new it(.2,.2,.22),solids:h.solids,sourceGain:1.05}),_=()=>h.lights.filter(G=>!G.groundOnly);m.settle(_(),r?130:220);const x=i1(c?1024:2048);m.attach(x);let b=null,S=0;const E=new it,A=new L,I=w1(c?2:4,m);E1({...I.look,flare:d.gain});const M=G=>G.traverse(B=>{const de=B.material;for(const Fe of Array.isArray(de)?de:de?[de]:[])m.patch(Fe)}),y=p1({width:120,zFrom:-70,zTo:130,stripX:wn(-.75),halfStreet:Xn.wallX,streetTo:r?Mi.streetTo:void 0,fogColor:Ic,fogDensity:Lc,skyLight:new it(.085,.105,.19),scale:c?.4:.5,gi:m,shadow:x});l.add(y.mesh);const P=Array.from({length:Dc},()=>{const G=new Md(16777215,0,12,1.8);return l.add(G),G}),k=new xy().setMeshoptDecoder(e1);k.loadAsync(new URL("./assets/kit/kit.glb",document.baseURI).href).then(G=>h.setKit(G.scene),G=>console.warn("The kit of props did not load.",G));const O=new Gt;l.add(O);const j=new ni(1,1).rotateX(-Math.PI/2),F=(G,B,de)=>{const Fe=new Yn({vertexShader:mM,fragmentShader:G,transparent:!0,depthWrite:!1,blending:pr,uniforms:{fill:{value:0},time:{value:0},tint:{value:new it(B)},strength:{value:1}}}),Ge=new ht(j,Fe);return Ge.scale.setScalar(de),Ge.position.y=.02,Ge.visible=!1,O.add(Ge),{mesh:Ge,uniforms:Fe.uniforms}},z=new Map(e.pads.map(G=>{const B=F(gM,G.currency==="yen"?16765562:16777215,pa*1.9),de=As[G.id].at;return B.mesh.position.set(wn(de.x),.02,de.z),[G.id,B]})),se=new Map,H=(G,B,de)=>{const Fe=F(pf,de,pa*1.5);Fe.mesh.position.set(wn(B.x),.021,B.z),se.set(G,Fe)};for(const[G,B]of Object.entries(lr))H("source:"+G,B,10473727);for(const[G,B]of Object.entries(Ti))H("door:"+G,B.door,16777215),H("till:"+G,B.till,16769162);const Q=Array.from({length:4},()=>F(pf,16724e3,4)),q=1100,ie=new Float32Array(q*6),Ee=new Float32Array(q*2),J=Kt(5);for(let G=0;G<q;G++){const B=J()*26,de=J()*16,Fe=J()*34;ie.set([B,de,Fe,B,de,Fe],G*6),Ee.set([0,1],G*2)}const he=new Yt;he.setAttribute("position",new sn(ie,3)),he.setAttribute("tail",new sn(Ee,1));const ve={time:{value:0},eye:{value:new L}},ne=new Zf(he,new Yn({vertexShader:vM,fragmentShader:bM,uniforms:ve,transparent:!0,depthWrite:!1,blending:pr}));ne.frustumCulled=!1,l.add(ne);const ee=new Gt;l.add(ee);const ze={protagonist:1.76,"passerby-office":1.72,"bay-tough":1.74},Ke=new Map,Ye=[];function Be(G){const B=Ke.get(G.role);if(!B)return!1;const de=Kt(G.shade*7+1),Fe=G.shade?new it().setHSL(de(),.12+de()*.2,.62+de()*.3):void 0,Ge=lM(B,Fe);return G.shade&&Ge.root.scale.setScalar(.95+de()*.1),G.figure.wear(Ge),M(G.figure.group),!0}const Te=[],D=(G,B="passerby-office",de=0)=>{ee.add(G.group),Te.push(G),M(G.group);const Fe={figure:G,role:B,shade:de};return Be(Fe)||Ye.push(Fe),G},we=i>=1.3?".far":"",Ce=oM(k,new URL("./assets/people/motions.glb",document.baseURI).href);for(const G of Object.keys(ze))Ce.then(B=>lf(k,new URL("./assets/people/"+G+we+".glb",document.baseURI).href,ze[G],B).catch(()=>lf(k,new URL("./assets/people/"+G+".glb",document.baseURI).href,ze[G],B))).then(B=>{Ke.set(G,B);for(let de=Ye.length-1;de>=0;de--)Be(Ye[de])&&Ye.splice(de,1)}).catch(()=>{});const Se=D(Gr(Ac.player),"protagonist"),be=D(Gr(Ac.porter),"bay-tough");be.group.visible=!1;const Ne=Array.from({length:4},(G,B)=>D(Gr(Ac.thug),"bay-tough",B+1)),Xe=new Map,ce=[],Le=new Ci(.4,.27,.34),Oe={noodles:new Ft({map:du("#a47a4c"),roughness:.9}),drinks:new Ft({color:2053560,roughness:.55})},C=(G,B)=>Array.from({length:B},(de,Fe)=>{const Ge=new ht(Le,Oe.noodles);return Ge.position.set(0,.14+Fe*.275,-.06),Ge.rotation.y=(Fe%2?1:-1)*.05,Ge.visible=!1,G.back.add(Ge),Ge}),w=C(Se,5),Y=C(be,4),oe=r?Mi.square.z1-1.5:72,_e=Kt(91),ae=Array.from({length:18},(G,B)=>{const de=D(Gr(ef(B+3)),"passerby-office",B+1),Fe=_e()<.5?1:-1;return{figure:de,way:Fe,lane:(Fe>0?1:-1)*(.35+_e()*1.9),z:-30+_e()*100,speed:1.05+_e()*.55,x:0,drift:_e()*6}});for(const G of ae)G.x=G.lane;M(l),h.onBuilt=M;const We=new Xf(128,{type:Zi}),Ve=new Wf(.3,400,We);Ve.position.set(0,2.4,20);const me=new Pl(a);let Ue=null,ge=3,Me="";function qe(G){for(const de of G)de.visible=!1;a.autoClear=!0,Ve.update(a,l),a.autoClear=!1;for(const de of G)de.visible=!0;const B=me.fromCubemap(We.texture);Ue?.dispose(),Ue=B,l.environment=B.texture,l.environmentIntensity=.4}const De=(G,B,de)=>G+(B-G)*de,le=new Rn(58,1,.1,600);let W=0,U=0,Z=0,ue=1,Pe=1;const xe=r?bu:zc,fe=r?[{yaw:0,axis:"z",lead:1.6},{yaw:0,axis:"x",lead:1.4},{yaw:0,axis:null,lead:0}]:[{yaw:0,axis:"z",lead:1.6}];let He=0,nt=0,lt=0,ut=0,wt=0,Lt=0,Xt=1,Rt=0,Vt=0,zt=0;new L;const en=new L,Wt=new L,Jt={};let fn=!1;function Pn(){const G=Math.min(window.devicePixelRatio||1,c?1.6:2);ue=s.clientWidth,Pe=s.clientHeight;const B=Math.max(2,Math.round(ue*G)),de=Math.max(2,Math.round(Pe*G));a.setPixelRatio(1),a.setSize(B,de,!1),I.resize(B,de),y.resize(B,de),le.aspect=B/de,le.fov=(le.aspect<.7?78:le.aspect<1?64:46)*De(1,.72,n),le.updateProjectionMatrix()}Pn(),window.addEventListener("resize",Pn);const an=new Map,bn=G=>{const B=an.get(G);return B&&U-B.at<.6?{bump:(U-B.at)/.6,bumpSide:B.side}:{}};function xn(G){if(G===Se||!G.group.visible)return;const B=G.group.position,de=Se.group.position;if(!(Math.hypot(B.x-de.x,B.z-de.z)>.62))for(const[Fe,Ge]of[[G,de],[Se,B]]){if(U-(an.get(Fe)?.at??-9)<1.4)continue;const $e=Fe.group.position,at=Fe.group.rotation.y;an.set(Fe,{at:U,side:Math.sign((Ge.x-$e.x)*Math.cos(at)-(Ge.z-$e.z)*Math.sin(at))||1})}}function En(G,B,de,Fe,Ge,$e,at=0){const ct=Math.hypot(de.x-B.x,de.z-B.z)>3,st=ct?de.x:De(B.x,de.x,Fe),xt=ct?de.z:De(B.z,de.z,Fe),yt=G.group.position,Dt=ct||$e<=0?0:Math.hypot(wn(st)-yt.x,xt-yt.z)/$e;G.group.position.set(wn(st),0,xt);const Ut=gt.clamp(Dt/4.4,0,1),St=G.group.rotation.y,ft=Math.atan2(Math.sin(-de.heading-St),Math.cos(-de.heading-St)),Ot=De(16,7,Ut)*$e;G.group.rotation.y=St+gt.clamp(ft*Math.min(1,$e*De(12,7,Ut)),-Ot,Ot),xn(G),G.pose({...Ge,...bn(G),speed:de.moving?at:0},U,$e)}const zn=Array.from({length:us},()=>({at:new L,color:new it,reach:0})),Hn=Array.from({length:Mr},()=>new _t),ri=[],T=new L;function te(){ri.length=0;for(const B of Te){if(!B.group.visible)continue;const de=B.group.position.distanceToSquared(le.position);de<900&&ri.push({figure:B,far:de})}ri.sort((B,de)=>B.far-de.far);const G=Math.min(ri.length,Mr/2);for(let B=0;B<G;B++){const{figure:de}=ri[B],Fe=de.group.position,Ge=Hn[B*2],$e=Hn[B*2+1];de.lying?(T.set(0,0,1).applyQuaternion(de.group.quaternion).multiplyScalar(.45),Ge.set(Fe.x-T.x,.2,Fe.z-T.z,.2),$e.set(Fe.x+T.x,.2,Fe.z+T.z,.22)):(Ge.set(Fe.x,.5,Fe.z,.2),$e.set(Fe.x,1.15,Fe.z,.26))}y.setOccluders(Hn.slice(0,G*2))}const ye=new L;return{yaw:()=>W,hurt(){Z=1},resize:Pn,toScreen(G,B=0){return Wt.set(wn(G.x),B,G.z).project(le),{x:(Wt.x*.5+.5)*ue,y:(-Wt.y*.5+.5)*Pe,ahead:Wt.z<1&&Wt.z>-1}},draw(G,B,de,Fe){U+=Fe,Z=Math.max(0,Z-Fe*1.8);const Ge=B.player,$e=G.player,at=Math.hypot(Ge.x-$e.x,Ge.z-$e.z)>3,ct=at?Ge.x:De($e.x,Ge.x,de),st=at?Ge.z:De($e.z,Ge.z,de),xt=Re=>{const et=xe[Re];return ct>=et.x0-.05&&ct<=et.x1+.05&&st>=et.z0-.05&&st<=et.z1+.05};xt(He)||(He=Math.max(0,xe.findIndex((Re,et)=>xt(et))));const yt=fe[He],Dt=Re=>1-Math.exp(-Fe*Re);Lt+=((yt.axis?0:1)-Lt)*Dt(1.2),Xt+=((He===0?1:0)-Xt)*Dt(1.5);const Ut=Math.atan2(Math.sin(yt.yaw-W),Math.cos(yt.yaw-W));W+=gt.clamp(Ut,-.6*Fe,.6*Fe);let St=ut,ft=wt;if(yt.axis){const Re=yt.axis==="z"?Math.cos(Ge.heading):Math.sin(Ge.heading);if(Ge.moving&&Math.abs(Re)>.6){const et=Math.sign(Re);lt=et===nt?lt+Fe:0,nt=et;const pt=nt*yt.lead*gt.smoothstep(lt,.7,2.2);lt>.7&&(St=yt.axis==="x"?pt:0,ft=yt.axis==="z"?pt:0)}else Ge.moving&&(lt=0)}else St=ft=0;ut+=(St-ut)*Dt(.9),wt+=(ft-wt)*Dt(.9),Rt+=(Math.min(1,Ge.carry.length/8)-Rt)*Dt(1.5);const Ot=!fn||at;fn=!0,Vt=Ot?ct+ut:Vt+(ct+ut-Vt)*Dt(4.5),zt=Ot?st+wt:zt+(st+wt-zt)*Dt(4.5);const Ct=Math.sin(W),R=Math.cos(W),N=(De(4.5,4.2,n)+Rt*.5+Lt*2.4)*i,X=1.2+(De(2.55,9.5,n)+Rt*.2+Lt*3.2-1.2)*i,K=De(6.5,.4,Math.min(1,n/.6)),V=Xt*(1-Math.min(1,n/.6)),re=xf(o,Vt*De(1,.2,V)-Ct*N,zt-R*N,.1);le.position.set(wn(re.x),X,re.z),en.set(wn(Vt*De(1,1.2,V)+Ct*K),1.2,zt+R*K),le.lookAt(en),le.updateMatrixWorld();for(const[Re,et]of Object.entries(B.shops)){Jt[Re]=Math.min(1,Math.max(0,(Jt[Re]??(et.open?1:0))+(et.open?Fe/1.4:-Fe)));const pt=Jt[Re];h.setShop(Re,pt*pt*(3-2*pt)),h.setStock(Re,et.stock),h.setCash(Re,et.cash,e.shops[Re].priceYen);const It=se.get("door:"+Re),Nt=se.get("till:"+Re);It.mesh.visible=et.open&&Ge.carry.includes(e.shops[Re].good)&&et.stock<e.shops[Re].stockCap,It.uniforms.strength.value=.6,Nt.mesh.visible=et.cash>0,Nt.uniforms.strength.value=.5+.3*Math.sin(U*4)}for(const[Re,et]of Object.entries(B.sources)){h.setSource(Re,et.stock,et.active);const pt=se.get("source:"+Re);pt.mesh.visible=et.active&&!et.blocked&&Ge.carry.length<Ge.cap,pt.uniforms.strength.value=.55}for(const Re of B.pads){const et=z.get(Re.id);et.mesh.visible=Re.state==="open",et.uniforms.fill.value=Re.paid/Re.cost,et.uniforms.time.value=U}h.update(U,wn(ct),st,le.position),En(Se,$e,Ge,de,{carrying:Ge.carry.length>0,down:Ge.stun>0,...Ge.punching?{punch:U/e.player.hitS%1}:{}},Fe,e.player.speedMps),w.forEach((Re,et)=>{Re.visible=et<Ge.carry.length,Re.visible&&(Re.material=Oe[Ge.carry[et]]??Oe.noodles)}),be.group.visible=B.porter!==null,B.porter&&(En(be,G.porter??B.porter,B.porter,de,{carrying:B.porter.carry>0},Fe,e.street.porterMps),Y.forEach((Re,et)=>{Re.visible=et<B.porter.carry})),Ne.forEach((Re,et)=>{const pt=B.thugs[et],It=G.thugs[et]??pt,Nt=Q[et];Re.group.visible=!!pt&&pt.state!=="gone",Nt.mesh.visible=!!pt&&pt.state==="wind",!(!pt||!It)&&(En(Re,It,pt,de,{wind:pt.wind},Fe,pt.state==="flee"?3.4:1),Nt.mesh.position.set(Re.group.position.x,.022,Re.group.position.z),Nt.uniforms.fill.value=pt.wind)});const pe=new Set;for(const Re of B.customers){pe.add(Re.id);let et=Xe.get(Re.id);et||(et=ce.pop()??D(Gr(ef(Re.id+40)),"passerby-office",Re.id+40),et.group.visible=!0,et.group.rotation.y=-Re.heading,Xe.set(Re.id,et));const pt=G.customers.find(Nt=>Nt.id===Re.id)??Re,It=(Re.state==="wait"||Re.state==="eat")&&Re.shop==="ramen";En(et,pt,Re,de,{sitting:It,eating:Re.state==="eat"},Fe,e.street.walkMps)}for(const[Re,et]of Xe)pe.has(Re)||(et.group.visible=!1,ce.push(et),Xe.delete(Re));for(const Re of ae){Re.z+=Re.way*Re.speed*Fe,Re.z>oe&&(Re.z=-32),Re.z<-32&&(Re.z=oe);let et=Re.lane+Math.sin(U*.3+Re.drift)*.5;const pt=Re.x-ct,It=Re.z-st;Math.abs(It)<2.2&&Math.abs(pt)<1.1&&(et+=(pt>=0?1:-1)*1.1),Re.x+=(et-Re.x)*Math.min(1,Fe*2.5),Re.figure.group.position.set(wn(Re.x),0,Re.z),Re.figure.group.rotation.y=Re.way>0?0:Math.PI,xn(Re.figure),Re.figure.pose({speed:Re.speed,...bn(Re.figure)},U,Fe)}ye.set(wn(ct+Ct*5),2,st+R*5);let Ae=null,$=0,Ie=0;for(const Re of h.lights){if(Re.groundOnly||Re.glowOnly||Re.power<=.01||Re.at.y<1.6)continue;const et=Re.at.x-wn(ct),pt=Re.at.z-st,It=Math.hypot(et,pt);if(It>Re.reach*1.1)continue;const Nt=Re.power/(6+et*et+pt*pt+Re.at.y*Re.at.y)*(.45+Math.min(1,It/2.5)*.55);Re===b&&(Ie=Nt),Nt>$&&($=Nt,Ae=Re)}const Ze=Ae!==b&&$>Ie*1.35;S=gt.clamp(S+(Ze?-1:1)*Fe*3.5,0,1),Ze&&S===0&&(b=Ae),b&&(A.set(wn(ct),.7,st),E.copy(b.colour).multiplyScalar(b.power*.5*S),x.aim(b.at,A,b.reach*1.5,E));const tt=h.lights.filter(Re=>Re.power>.01&&!Re.glowOnly).map(Re=>({light:Re,far:Re.at.distanceTo(ye)})).sort((Re,et)=>Re.far-et.far);let rt=0;for(let Re=0;Re<us;Re++){const et=tt[Re],pt=zn[Re];if(!et){pt.reach=0;continue}const It=gt.clamp(1-(et.far-20)/10,0,1);if(pt.at.copy(et.light.at),pt.color.copy(et.light.colour).multiplyScalar(et.light.power*.12*et.light.pool*It),pt.reach=et.light.reach*1.2,et.light===b&&pt.color.multiplyScalar(1-S),!et.light.groundOnly&&et.light!==b&&rt<Dc&&Re<6){const Nt=P[rt++];Nt.position.copy(et.light.at),Nt.color.copy(et.light.colour),Nt.intensity=et.light.power*.9*gt.clamp(1-(et.far-9)/6,0,1),Nt.distance=et.light.reach*1.25}}for(;rt<Dc;rt++)P[rt].intensity=0;y.setLights(zn),te(),m.update(_(),wn(ct),st,2);const Tt=Object.keys(B.shops).filter(Re=>(Jt[Re]??0)>=1).join();Tt!==Me&&(Me=Tt,ge=Math.max(ge,45)),ge>0&&--ge===0&&qe([ne,O,ee]),ve.time.value=U,ve.eye.value.copy(le.position),d.update(),x.render(a,l,[ne,O,y.mesh],h.canopy),y.reflect(a,l,le,U,[ne,O,...h.skipInMirror]),a.setRenderTarget(I.scene),a.clear(),a.render(l,le),I.finish(a,le,U,Z,le.position.distanceTo(ye.set(Se.group.position.x,1,Se.group.position.z)),Re=>d.draw(a,le,Re,I.scene.depthTexture))}}}const ys="lantern-district",kc="packs/release.json",ra="lantern-district-1",mf={"first-steps":{seed:1101},"city-route":{seed:1102},"family-preview":{seed:1103}},_M=new Set(["pad_done","collected","crew_beaten","stocked"]),Uc=ma/1e3,Nc=document.documentElement;function yM(s){document.getElementById("notice").hidden=!1,document.getElementById("notice-text").textContent=s;const e=document.getElementById("notice-action");e.hidden=!1,e.textContent="Try again",e.addEventListener("click",()=>location.reload())}async function MM(){const s=Qd(document),e=new URLSearchParams(location.search),t=e.get("fixture"),n=t&&mf[t]&&(s.previewRelease||s.game===null)?t:null,i=ep($d(s,{game:ys,slot:Na.slot,fixture:n}));let r,o="repo",a;const c=sp({cacheName:ys+"-packs"}),l=ys+":"+s.environment+":release";try{const z=s.previewRelease?null:sessionStorage.getItem(l),se=await(z?Da(c,{game:ys,entry:kc,pin:z}).catch(()=>Da(c,{game:ys,entry:kc})):Da(c,{game:ys,entry:kc}));if(s.previewRelease&&se.release!==s.previewRelease)throw new Error("This preview was served a different release from the one it names.");if(se.build!==ra)throw new Error("This release was made for another build of the game ("+se.build+"). This one is "+ra+".");if(s.previewRelease||sessionStorage.setItem(l,se.release),typeof se.tables!="string")throw Error("Missing release tables.");a=await ip(c,se.tables),r=Ap(a),o=se.release}catch(z){throw z}if(n!=="first-steps"&&!e.has("classic")&&!e.has("pads")&&!e.has("district")&&a&&typeof a=="object"&&"Rounds"in a){const{playCity:z}=await Jd(async()=>{const{playCity:se}=await import("./cityGame-DAqAFH2t.js");return{playCity:se}},__vite__mapDeps([0,1]),import.meta.url);return z(Ep(a),r.player.speedMps,o,ra,n)}const u=op(await rp(ys+"-saves"),i,Na.parse);let h=null,d=!1;if(e.has("fresh"))await u.load().catch(()=>!0)&&await u.setAside(),await u.load();else try{h=(await u.load())?.body??null}catch(z){if(!(z instanceof eo)||s.savePolicy!=="move-or-reset")throw z;await u.setAside(),d=!0}const f=n?mf[n].seed:crypto.getRandomValues(new Uint32Array(1))[0],p=!1,v=Pp(r,{seed:f,saved:h}),g=Up(r),m=document.getElementById("phone"),_=await xM(document.getElementById("view"),r,{district:p,tilt:void 0,far:void 0}),x=Fp(m,document.getElementById("stick"),document.getElementById("knob"));let b=v.snapshot(),S=b,E=0;const A=lp({async save(){const z={...h,...Ip(v.snapshot())};await u.save(Na.encode(z,{build:ra,release:o,savedAt:Date.now()})),h=z,Nc.dataset.saved=String(++E)},onError(z){g.notice(u.conflicted?"This game is open in another tab, which saved first. Reload to carry on from there.":"The game could not be saved. "+(z instanceof Error?z.message:""),{label:"Reload",run:()=>location.reload()})}});let I=!1,M=0,y=0,P="",k=-1,O=0;function j(z){if(!I)return;const se=Math.min(.25,(z-M)/1e3);M=z,y+=se;const H=x.read();x.hold()!==k&&(k=x.hold(),O=_.yaw());const Q=H?{kind:"move",x:Math.round((H.x*Math.cos(O)+H.y*Math.sin(O))*100)/100,z:Math.round((H.y*Math.cos(O)-H.x*Math.sin(O))*100)/100}:{kind:"lift"},q=JSON.stringify(Q);for(q!==P&&(P=q,v.submit(Q));y>=Uc;){y-=Uc;const ie=v.step();b=S,S=v.snapshot(),ie.length&&(g.tell(ie),ie.some(Ee=>Ee.kind==="struck")&&_.hurt(),ie.some(Ee=>_M.has(Ee.kind))&&A.touch(),ie.some(Ee=>Ee.kind==="pad_done")&&A.flush())}_.draw(b,S,y/Uc,se),g.update(S,_),Nc.dataset.ready="true",requestAnimationFrame(j)}function F(){I||(I=!0,M=performance.now(),requestAnimationFrame(j))}cp({pause(){I=!1,v.submit({kind:"lift"}),P="",A.touch(),A.flush()},resume:F,close(){A.stop(),u.close()}}),Object.assign(Nc.dataset,{release:o,environment:s.environment,slot:i,fixture:n??""}),Object.assign(window,{lanternDistrict:{snapshot:()=>v.snapshot(),yaw:()=>_.yaw(),seed:f,rules:r}}),g.notice(d?"Your saved game came from a version this one cannot read, so a new game was started. The old save was kept.":null,d?{label:"Carry on",run:()=>g.notice(null)}:void 0),document.hidden||F()}MM().catch(s=>{console.error(s),yM(s instanceof eo?"Your saved game was written by a newer version of the game, so this one has left it untouched. Reload to get the current version.":s instanceof Error?s.message:"The game could not start.")});export{o1 as $,cs as A,Ci as B,nu as C,Fn as D,Ri as E,bt as F,Gt as G,Cm as H,mg as I,v0 as J,Zi as K,ln as L,gt as M,qn as N,Wf as O,Md as P,vt as Q,Ai as R,Xi as S,un as T,Pl as U,L as V,Xf as W,Ca as X,Ji as Y,An as Z,u1 as _,ht as a,lp as a$,i1 as a0,Sa as a1,SM as a2,Ta as a3,Pa as a4,Yt as a5,La as a6,mn as a7,ga as a8,gd as a9,pr as aA,Ud as aB,dM as aC,Bd as aD,AM as aE,Pc as aF,Pi as aG,ed as aH,oM as aI,lf as aJ,lM as aK,Yf as aL,Gr as aM,vy as aN,yf as aO,Ql as aP,Zl as aQ,wd as aR,TM as aS,w1 as aT,E1 as aU,Qd as aV,ep as aW,$d as aX,op as aY,rp as aZ,Fp as a_,iu as aa,dd as ab,vd as ac,td as ad,ji as ae,ti as af,hM as ag,Kt as ah,rn as ai,ad as aj,fd as ak,wu as al,t1 as am,Jl as an,Ea as ao,_t as ap,lh as aq,md as ar,xy as as,e1 as at,Rn as au,Ms as av,pi as aw,h0 as ax,tu as ay,m0 as az,Ft as b,cp as b0,yp as c,ap as d,cn as e,ni as f,Dn as g,Je as h,vo as i,kd as j,mt as k,mo as l,by as m,sn as n,it as o,Cn as p,pd as q,vu as r,_g as s,Yn as t,EM as u,dg as v,wM as w,Jf as x,si as y,eu as z};
