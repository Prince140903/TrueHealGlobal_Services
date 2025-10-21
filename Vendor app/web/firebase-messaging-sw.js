importScripts("https://www.gstatic.com/firebasejs/7.20.0/firebase-app.js");
importScripts(
  "https://www.gstatic.com/firebasejs/7.20.0/firebase-messaging.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyCqD_mlNfFtHbUpE5CYe2MQD0MY1zVTlrY",
  authDomain: "truehealglobal.firebaseapp.com",
  projectId: "truehealglobal",
  storageBucket: "truehealglobal.firebasestorage.app",
  messagingSenderId: "1010700750871",
  appId: "1:1010700750871:web:d4fad5357fca66e94c8c52",
  measurementId: "G-G5WEXV6T7N",
});

const messaging = firebase.messaging();

// Optional:
messaging.onBackgroundMessage((message) => {
  console.log("onBackgroundMessage", message);
});
