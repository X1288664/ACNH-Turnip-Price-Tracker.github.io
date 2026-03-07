if (navigator.serviceWorker.controller) {
console.log('[PWA Builder] active service worker found, no need to register')
} else {
navigator.serviceWorker.register('/sw.js', {
scope: 'https://x1288664.github.io/ACNH-Turnip-Price-Tracker.github.io'
}).then(function(reg) {
console.log('Service worker has been registered for scope:'+ reg.scope);
});
}
