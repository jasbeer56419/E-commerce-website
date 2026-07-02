// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA-D22dZEI39wdurujvV1dzxLk0n-kHl3A",
  authDomain: "fashionindia-c8c4d.firebaseapp.com",
  projectId: "fashionindia-c8c4d",
  storageBucket: "fashionindia-c8c4d.firebasestorage.app",
  messagingSenderId: "705999949215",
  appId: "1:705999949215:web:d46b7285931670039241aa",
  measurementId: "G-CCKXC9ZZLN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);


export const db = getFirestore(app);