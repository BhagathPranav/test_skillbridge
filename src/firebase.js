// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDPF3XmrfsOie8gnG_oxPPHfXP2ccFtyr0",
  authDomain: "skill-bridge-4a693.firebaseapp.com",
  projectId: "skill-bridge-4a693",
  storageBucket: "skill-bridge-4a693.firebasestorage.app",
  messagingSenderId: "445545018040",
  appId: "1:445545018040:web:6d837650d6a19971047a4d",
  measurementId: "G-NC2PD1NNY0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);