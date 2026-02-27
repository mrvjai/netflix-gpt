// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAOr3pLu6alYicsuoTnrGJXC4tnbOkAd9c",
  authDomain: "netflixgpt-d2fc1.firebaseapp.com",
  projectId: "netflixgpt-d2fc1",
  storageBucket: "netflixgpt-d2fc1.firebasestorage.app",
  messagingSenderId: "899468485343",
  appId: "1:899468485343:web:0c0ec9e0d6df8c2443bf6a",
  measurementId: "G-9LX20Y7L80"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
console.log(analytics)