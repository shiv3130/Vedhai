// firebase-config.js - VedhAI Firebase Configuration

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyDO7nyNyc_j-EPVMxc_W20JD10CMjxr8oU",
  authDomain: "vedhai-student-portal.firebaseapp.com",
  projectId: "vedhai-student-portal",
  storageBucket: "vedhai-student-portal.firebasestorage.app",
  messagingSenderId: "170454057981",
  appId: "1:170454057981:web:1e6c11295cb3b492354f94",
  measurementId: "G-SDEM7CWW6Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);

console.log("🔥 VedhAI Firebase initialized with NEW credentials!");
console.log("📦 Project:", firebaseConfig.projectId);
console.log("🌐 Auth Domain:", firebaseConfig.authDomain);
console.log("✅ Firebase v10.7.1 ready for PRODUCTION!");