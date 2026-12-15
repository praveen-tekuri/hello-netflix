// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyADq5UtDCbtEVQx8dwpkkXS3FVWQ8WAKEQ",
  authDomain: "hello-netflix-a46d2.firebaseapp.com",
  projectId: "hello-netflix-a46d2",
  storageBucket: "hello-netflix-a46d2.firebasestorage.app",
  messagingSenderId: "351780223009",
  appId: "1:351780223009:web:18aa85cec88e16e976cb60",
  measurementId: "G-GG9TTEWDWE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();
