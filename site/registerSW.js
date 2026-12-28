navigator.serviceWorker && navigator.serviceWorker.getRegistrations().then(l => l.forEach(r => r.unregister()));
