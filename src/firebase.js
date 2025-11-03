// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyCh9E9G6VQ3ZCxhgxyLrHtwjvejXrgTIDs",
    authDomain: "materialuitest-e388e.firebaseapp.com",
    projectId: "materialuitest-e388e",
    storageBucket: "materialuitest-e388e.firebasestorage.app",
    messagingSenderId: "363557498623",
    appId: "1:363557498623:web:d586901e23d4d843c1a6ca",
    measurementId: "G-JDB5DJ2L39"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);
