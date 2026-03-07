/* ===========================================================
   app.js — Service Worker 登録スクリプト
   ※ このスクリプトは </body> 直前で読み込まれます
   =========================================================== */

/* serviceWorker が未サポートのブラウザでは何もしない */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js')
            .then(function (reg) {
                console.log('[SW] Registered. Scope:', reg.scope);
            })
            .catch(function (err) {
                console.warn('[SW] Registration failed:', err);
            });
    });
}
