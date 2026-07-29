// GANTI SEMUA VALUE DI BAWAH INI DENGAN CONFIG DARI FIREBASE CONSOLE KAMU
// Cara ambil: Firebase Console > Project Settings > General > scroll ke "Your apps" > Web app > SDK setup and configuration
const firebaseConfig = {
  apiKey: "GANTI_INI",
  authDomain: "GANTI_INI.firebaseapp.com",
  projectId: "GANTI_INI",
  storageBucket: "GANTI_INI.appspot.com",
  messagingSenderId: "GANTI_INI",
  appId: "GANTI_INI"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const auth = firebase.auth();
