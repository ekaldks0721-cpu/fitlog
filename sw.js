// 앱 화면은 항상 최신 것을 먼저 받고, 음식·운동 데이터는 한 번 받은 뒤 이 기기에 보관해요.
// 데이터 파일을 바꾸면 DATA 이름의 숫자를 올려 주세요.
// 앱 화면은 브라우저 캐시를 건너뛰고 서버에 새 버전이 있는지 매번 확인해요.
const APP='fitlog-app-v2',DATA='fitlog-data-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==APP&&k!==DATA).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(/\/(p\/\d+\.json|s\/\d+\.webp|foods\.json|meds\.json|exercises\.json|guide(_ko)?\.json)$/.test(u.pathname)){
  e.respondWith(caches.open(DATA).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone());return n}))));
 }else{
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(n=>{if(n.ok){const cl=n.clone();caches.open(APP).then(c=>c.put(e.request,cl))}return n})
   .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))));
 }
});
