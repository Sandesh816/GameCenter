import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

// Firebase configuration for Playzo
const firebaseConfig = {
  apiKey: "AIzaSyDqjhn1skq-Y-ifQMIEd5sB1C2MhBFAwqw",
  authDomain: "playzo2026.firebaseapp.com",
  projectId: "playzo2026",
  storageBucket: "playzo2026.firebasestorage.app",
  messagingSenderId: "1007649846105",
  appId: "1:1007649846105:web:1d4ac8d1928031efde9248",
  measurementId: "G-S2BL5SL1N4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Analytics (only in browser environments that support it)
let analytics = null;
isSupported().then(supported => {
  if (supported) {
    analytics = getAnalytics(app);
  }
});

export { app, analytics };
