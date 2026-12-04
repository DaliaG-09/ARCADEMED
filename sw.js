const CACHE = 'arcademed-v107';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
// los EKG se guardan al instalar, para que se vean aunque falle el internet
const EKG = ["img/ekg/bav1.jpg", "img/ekg/bav3.jpg", "img/ekg/brd.jpg", "img/ekg/brd2.jpg", "img/ekg/bri.jpg", "img/ekg/bri2.jpg", "img/ekg/bri3.jpg", "img/ekg/fa.jpg", "img/ekg/flutter.jpg", "img/ekg/flutter2.jpg", "img/ekg/fv.jpg", "img/ekg/hba.jpg", "img/ekg/hbp.jpg", "img/ekg/hvi.jpg", "img/ekg/iamcsti.jpg", "img/ekg/mobitz1.jpg", "img/ekg/mobitz2.jpg", "img/ekg/pericarditis.jpg", "img/ekg/tsinusal.jpg"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL).then(() => Promise.all(EKG.map(u => c.add(u).catch(() => null))))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Red primero: si hay internet siempre llega la versión nueva; sin internet sirve lo guardado. */
self.addEventListener('fetch', e => {
  const r = e.request;
  if(r.method !== 'GET' || !r.url.startsWith('http')) return;
  e.respondWith(
    fetch(r).then(res => {
      if(res && (res.ok || res.type === 'opaque')){ const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
      return res;
    }).catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : Response.error())))
  );
});
