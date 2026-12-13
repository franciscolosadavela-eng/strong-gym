// Servicio mínimo para que el navegador permita instalar la app.
// No guarda nada en caché: siempre carga la última versión de la web.
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){ e.respondWith(fetch(e.request)); });
