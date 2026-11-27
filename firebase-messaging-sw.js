
/* SegnalAPP - Firebase Cloud Messaging service worker */

importScripts('https://www.gstatic.com/firebasejs/11.10.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/11.10.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyAC-N6amXc7jQTiMHpbjacX79QO4ozOZ2E',
  authDomain: 'segnalapp-casa-vacanza.firebaseapp.com',
  projectId: 'segnalapp-casa-vacanza',
  storageBucket: 'segnalapp-casa-vacanza.firebasestorage.app',
  messagingSenderId: '1046159542869',
  appId: '1:1046159542869:web:406da8f5152bdcc8cf22dc'
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const data = payload.data || {};
  const notification = payload.notification || {};

  const title = notification.title || data.title || 'Nuova segnalazione - SegnalAPP';

  const options = {
    body: notification.body || data.body || 'È stata inserita una nuova segnalazione.',
    data: {
      url: data.url || 'https://cvpietraligure.github.io/segnalapp/index.html'
    },
    tag: data.ticketId || 'segnalapp-nuova-segnalazione',
    renotify: true
  };

  return self.registration.showNotification(title, options);
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();

  const targetUrl = event.notification.data?.url ||
    'https://cvpietraligure.github.io/segnalapp/index.html';

  event.waitUntil((async () => {
    const windows = await clients.matchAll({
      type: 'window',
      includeUncontrolled: true
    });

    for (const client of windows) {
      if ('focus' in client) {
        await client.focus();
        if ('navigate' in client) await client.navigate(targetUrl);
        return;
      }
    }

    if (clients.openWindow) await clients.openWindow(targetUrl);
  })());
});
