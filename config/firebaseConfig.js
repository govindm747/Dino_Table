// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyDj3flC5Wo1nVq5Vwzsm2Z7Cc2DLkGLZiQ",
//   authDomain: "dine-time-yt-3054b.firebaseapp.com",
//   projectId: "dine-time-yt-3054b",
//   storageBucket: "dine-time-yt-3054b.firebasestorage.app",
//   messagingSenderId: "930096418553",
//   appId: "1:930096418553:web:3e6ab9d7c3fdaaeab05c28"
// };

// // Initialize Firebase
// export const app = initializeApp(firebaseConfig);
// export const db = getFirestore(app);






// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

import {
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";

import AsyncStorage from "@react-native-async-storage/async-storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDj3flC5Wo1nVq5Vwzsm2Z7Cc2DLkGLZiQ",
  authDomain: "dine-time-yt-3054b.firebaseapp.com",
  projectId: "dine-time-yt-3054b",
  storageBucket: "dine-time-yt-3054b.firebasestorage.app",
  messagingSenderId: "930096418553",
  appId: "1:930096418553:web:3e6ab9d7c3fdaaeab05c28"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Firestore
export const db = getFirestore(app);

// Firebase Auth
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});