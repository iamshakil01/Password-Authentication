// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA8JQUyOG9RJSV0UVsuG0Pqlz52aySTOZo",
  authDomain: "email-password-auth-1597a.firebaseapp.com",
  projectId: "email-password-auth-1597a",
  storageBucket: "email-password-auth-1597a.firebasestorage.app",
  messagingSenderId: "926161583861",
  appId: "1:926161583861:web:54ea2adbf38f6ff49fcfbc"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);