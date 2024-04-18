import { initializeApp } from "firebase/app";
import { getFirestore } from "@firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBoB-YoBzLEheKfHVkRNLMjctiBzW-OC8o",
  authDomain: "bkappi-pomodoro.firebaseapp.com",
  projectId: "bkappi-pomodoro",
  storageBucket: "bkappi-pomodoro.appspot.com",
  messagingSenderId: "319518878745",
  appId: "1:319518878745:web:6679c76c54d400a7bd4e88",
  measurementId: "G-6TEX8P5PND",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
