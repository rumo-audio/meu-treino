// Meu Treino: cache para funcionar sem internet na academia.
const CACHE = 'meu-treino-v1';
const ASSETS = [
 "./",
 "index.html",
 "manifest.webmanifest",
 "img/apple-touch-icon.png",
 "img/banco.jpg",
 "img/demo-along-costas-0.jpg",
 "img/demo-along-costas-1.jpg",
 "img/demo-along-panturrilha-0.jpg",
 "img/demo-along-panturrilha-1.jpg",
 "img/demo-desenv-0.jpg",
 "img/demo-desenv-1.jpg",
 "img/demo-eliptico-0.jpg",
 "img/demo-eliptico-1.jpg",
 "img/demo-esteira-0.jpg",
 "img/demo-esteira-1.jpg",
 "img/demo-panturrilha-0.jpg",
 "img/demo-panturrilha-1.jpg",
 "img/demo-puxada-0.jpg",
 "img/demo-puxada-1.jpg",
 "img/demo-remada-0.jpg",
 "img/demo-remada-1.jpg",
 "img/demo-sentar-0.jpg",
 "img/demo-sentar-1.jpg",
 "img/demo-supino-0.jpg",
 "img/demo-supino-1.jpg",
 "img/espaldar.jpg",
 "img/halteres.jpg",
 "img/icone-192.png",
 "img/icone-512.png",
 "img/placa-puxada.jpg",
 "img/placa-remada.jpg",
 "img/placa-supino.jpg",
 "img/w8-puxada.jpg",
 "img/w8-remada.jpg",
 "img/w8-supino.jpg"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('meu-treino-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // Página: tenta a versão nova; sem internet, usa a guardada.
    e.respondWith(fetch(req).then(r => {
      const copia = r.clone();
      caches.open(CACHE).then(c => c.put('index.html', copia));
      return r;
    }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => {
    if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
    return res;
  })));
});
