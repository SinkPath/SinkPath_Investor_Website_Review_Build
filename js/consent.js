/* SinkPath consent banner and visitor analytics.
   Nothing is collected or sent until the visitor clicks Accept.
   Declining stores only the choice itself (a strictly necessary cookie). */
(()=>{
 const CONFIG={
  // Paste the Google Apps Script web app URL here (ends in /exec). Leave empty to disable sending.
  endpoint:'',
  // Must match SHARED_KEY in the Apps Script. Filters casual junk, not a secret.
  key:'sinkpath-site',
  // IP lookups, tried in order. Each returns IP, approximate location and network owner.
  geo:['https://ipapi.co/json/','https://ipwho.is/'],
  consentDays:365
 };
 const CONSENT='sp_consent',VID='sp_vid';
 const getCookie=n=>{const m=document.cookie.match('(?:^|; )'+n+'=([^;]*)');return m?decodeURIComponent(m[1]):null};
 const setCookie=(n,v,days)=>{document.cookie=n+'='+encodeURIComponent(v)+'; Max-Age='+(days*86400)+'; Path=/; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'')};
 const delCookie=n=>{document.cookie=n+'=; Max-Age=0; Path=/; SameSite=Lax'};
 const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},
  sget:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},sset:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}}};
 const uid=()=>(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));

 /* ---------- device details ---------- */
 const device=()=>{
  const ua=navigator.userAgent,uad=navigator.userAgentData;
  let browser='Other';
  if(/Edg\//.test(ua))browser='Edge';else if(/OPR\//.test(ua))browser='Opera';else if(/SamsungBrowser/.test(ua))browser='Samsung Internet';
  else if(/Firefox\//.test(ua))browser='Firefox';else if(/Chrome\//.test(ua))browser='Chrome';else if(/Safari\//.test(ua))browser='Safari';
  const ver=(ua.match(/(?:Edg|OPR|Firefox|Chrome|Version)\/([\d.]+)/)||[])[1]||'';
  let os='Other';
  if(/Windows NT/.test(ua))os='Windows';else if(/iPhone|iPad|iPod/.test(ua))os='iOS';else if(/Mac OS X/.test(ua))os=(navigator.maxTouchPoints>1?'iPadOS':'macOS');
  else if(/Android/.test(ua))os='Android';else if(/CrOS/.test(ua))os='ChromeOS';else if(/Linux/.test(ua))os='Linux';
  let type='Desktop';
  if(uad&&uad.mobile)type='Mobile';else if(/iPad|Tablet/.test(ua)||os==='iPadOS'||(/Android/.test(ua)&&!/Mobile/.test(ua)))type='Tablet';else if(/Mobi|iPhone/.test(ua))type='Mobile';
  return {browser:browser+(ver?' '+ver.split('.')[0]:''),os,deviceType:type,
   screen:screen.width+'x'+screen.height,viewport:innerWidth+'x'+innerHeight,pixelRatio:String(devicePixelRatio||1),
   language:navigator.language||'',timezone:(Intl.DateTimeFormat().resolvedOptions().timeZone)||'',userAgent:ua};
 };

 /* ---------- IP and approximate location (cached for the session) ---------- */
 const geo=async()=>{
  const cached=store.sget('sp_geo');if(cached)try{return JSON.parse(cached)}catch(e){}
  for(const url of CONFIG.geo){
   try{
    const r=await fetch(url,{cache:'no-store'});if(!r.ok)continue;const d=await r.json();
    if(d.error||d.success===false)continue;
    const g={ip:d.ip||'',city:d.city||'',region:d.region||'',country:d.country_name||d.country||'',
     postal:d.postal||'',lat:String(d.latitude??''),lon:String(d.longitude??''),
     org:d.org||(d.connection&&(d.connection.org||d.connection.isp))||'',asn:d.asn||(d.connection&&d.connection.asn?'AS'+d.connection.asn:'')||''};
    store.sset('sp_geo',JSON.stringify(g));return g;
   }catch(e){}
  }
  return {};
 };

 const utm=()=>{const p=new URLSearchParams(location.search),o={};['utm_source','utm_medium','utm_campaign','utm_term','utm_content'].forEach(k=>{if(p.get(k))o[k]=p.get(k)});return o};

 const send=payload=>{
  if(!CONFIG.endpoint){console.info('[SinkPath analytics] endpoint not set; not sent:',payload);return}
  const body=JSON.stringify(Object.assign({key:CONFIG.key},payload));
  fetch(CONFIG.endpoint,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain;charset=utf-8'},body}).catch(()=>{});
 };

 const base=()=>{
  let vid=getCookie(VID);if(!vid){vid=uid();}setCookie(VID,vid,CONFIG.consentDays);
  let sid=store.sget('sp_sid');if(!sid){sid=uid();store.sset('sp_sid',sid)}
  return {visitorId:vid,sessionId:sid,time:new Date().toISOString(),page:location.pathname+location.hash,title:document.title,
   referrer:document.referrer&&new URL(document.referrer).host!==location.host?document.referrer:''};
 };

 const trackPage=async()=>{const g=await geo();send(Object.assign({type:'pageview'},base(),g,device(),utm()))};

 /* ---------- UI ---------- */
 const el=(html)=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstChild};
 let banner=null;
 const showBanner=()=>{
  if(banner){banner.hidden=false;banner.querySelector('[data-c="accept"]').focus();return}
  banner=el(`<section class="consent-banner" role="region" aria-label="Cookie consent">
   <div class="consent-inner">
    <div class="consent-copy"><p class="consent-title">Cookies on this site</p>
    <p>With your OK, we use a cookie and record basic visit details: your IP address, approximate location, device, browser and the pages you view. This tells us who is interested in SinkPath. If you decline, nothing is collected. <a href="privacy.html">Privacy notice</a></p></div>
    <div class="consent-actions"><button type="button" class="button button-secondary" data-c="decline">Decline</button><button type="button" class="button button-primary" data-c="accept">Accept</button></div>
   </div></section>`);
  document.body.appendChild(banner);
  banner.querySelector('[data-c="accept"]').addEventListener('click',()=>choose('accepted'));
  banner.querySelector('[data-c="decline"]').addEventListener('click',()=>choose('declined'));
 };

 const showIdentify=()=>{
  if(store.get('sp_identify_done'))return;
  const card=el(`<aside class="identify-card" role="dialog" aria-labelledby="identify-title">
   <button type="button" class="identify-close" aria-label="Close">&times;</button>
   <p id="identify-title" class="consent-title">Tell us who you are <span>(optional)</span></p>
   <p>Helps us follow up with the right material. Leave it blank if you'd rather not.</p>
   <form><label>Name<input name="name" autocomplete="name" maxlength="120"></label>
   <label>Company<input name="company" autocomplete="organization" maxlength="120"></label>
   <div class="consent-actions"><button type="button" class="button button-secondary" data-c="skip">No thanks</button><button type="submit" class="button button-primary">Send</button></div></form>
   <p class="identify-thanks" hidden>Thanks. We've got it.</p></aside>`);
  document.body.appendChild(card);
  const done=()=>{store.set('sp_identify_done','1');card.remove()};
  card.querySelector('.identify-close').addEventListener('click',done);
  card.querySelector('[data-c="skip"]').addEventListener('click',done);
  card.querySelector('form').addEventListener('submit',async e=>{
   e.preventDefault();const f=new FormData(e.target);
   const name=(f.get('name')||'').trim(),company=(f.get('company')||'').trim();
   if(name||company){const g=await geo();send(Object.assign({type:'identify'},base(),{ip:g.ip||'',org:g.org||'',name,company}))}
   e.target.hidden=true;card.querySelector('.identify-thanks').hidden=false;store.set('sp_identify_done','1');setTimeout(()=>card.remove(),2200);
  });
 };

 const choose=v=>{
  setCookie(CONSENT,v,CONFIG.consentDays);
  if(banner)banner.hidden=true;
  if(v==='accepted'){trackPage();setTimeout(showIdentify,1200)}
  else{delCookie(VID);try{sessionStorage.removeItem('sp_geo');sessionStorage.removeItem('sp_sid')}catch(e){}}
 };

 // "Cookie settings" link in the footer lets visitors change their mind.
 const addSettingsLink=()=>{
  document.querySelectorAll('.footer-legal ul').forEach(ul=>{
   const li=document.createElement('li');const b=document.createElement('button');
   b.type='button';b.className='cookie-settings';b.textContent='Cookie settings';b.addEventListener('click',showBanner);
   li.appendChild(b);ul.appendChild(li);
  });
 };

 const init=()=>{
  addSettingsLink();
  const c=getCookie(CONSENT);
  if(c==='accepted')trackPage();
  else if(c!=='declined')showBanner();
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
