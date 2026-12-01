// Replace every placeholder with your Firebase Web App configuration.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import {
  getFirestore, collection, getDocs, doc, setDoc, getDoc, serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAVJ2Au4QH-6BKs5f-CqdE35KA8I1iyq8w",
  authDomain: "tvapp-be834.firebaseapp.com",
  projectId: "tvapp-be834",
  storageBucket: "tvapp-be834.firebasestorage.app",
  messagingSenderId: "302812120861",
  appId: "1:302812120861:web:0d1f34ad8c92e141b0c3f4"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export {
  app, auth, db, createUserWithEmailAndPassword,
  signInWithEmailAndPassword, signOut, onAuthStateChanged,
  collection, getDocs, doc, setDoc, getDoc, serverTimestamp
};
