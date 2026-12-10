// Conserva l'evento beforeinstallprompt, che può arrivare prima dell'avvio di Angular (vedi PwaInstallService).
window.addEventListener('beforeinstallprompt', function (event) { event.preventDefault(); window.__aceInstallPrompt = event; });
