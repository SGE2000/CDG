const CACHE_NAME = 'gastoapp-cache-v1';
const ASSETS = [
"/",
"/index.html",
"/css/style.css",
"/js/app.js",
"/manifest.json",
"/icons/icon-192.png",
"/icons/icon-512.png",
"https://cdn.jsdelivr.net/npm/chart.js"
];


self.addEventListener('install', (e)=>{
self.skipWaiting();
e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS).catch(()=>{})));
});


self.addEventListener('activate', (e)=>{
e.waitUntil(self.clients.claim());
});


self.addEventListener('fetch', (e)=>{
const url = new URL(e.request.url);
// Network first for Chart.js CDN, cache-first for app shell
if(ASSETS.includes(url.pathname) || ASSETS.includes(e.request.url)){
e.respondWith(caches.match(e.request).then(r=> r || fetch(e.request)));
} else {
e.respondWith(fetch(e.request).catch(()=> caches.match(e.request)));
}
});