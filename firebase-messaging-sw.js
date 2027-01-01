importScripts("https://www.gstatic.com/firebasejs/11.6.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/11.6.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAD5eatOtpDYrTCkUn8hMwBm902Vei3YoQ",
  authDomain: "goodgirlstampcard.firebaseapp.com",
  projectId: "goodgirlstampcard",
  storageBucket: "goodgirlstampcard.firebasestorage.app",
  messagingSenderId: "86706757934",
  appId: "1:86706757934:web:d2d6c1758d1e012e33dabf"
});

const messaging = firebase.messaging();

// 當手機把網頁滑掉或鎖屏時，背景自動觸發這個函式
messaging.onBackgroundMessage((payload) => {
  const title = (payload.notification && payload.notification.title) || "🎀 小朋友集章卡";
  const body = (payload.notification && payload.notification.body) || "有新的集章動態囉！";

  self.registration.showNotification(title, {
    body: body,
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    data: { url: "./" }
  });
});

// 點按通知欄後打開集章卡
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if ("focus" in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow("./");
    })
  );
});
