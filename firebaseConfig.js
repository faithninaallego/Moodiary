// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAB_bDA0Ebnyc96HE3fhvp2lmSBPz0vac4",
  authDomain: "moodiary-b79a0.firebaseapp.com",
  projectId: "moodiary-b79a0",
  storageBucket: "moodiary-b79a0.firebasestorage.app",
  messagingSenderId: "40778679717",
  appId: "1:40778679717:web:608c49fb85b7cd3108544c"
};

const app = initializeApp(firebaseConfig);

// ✅ Firestore & Auth
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
