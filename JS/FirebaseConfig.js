import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDnFxzgcVTstM3W59AgwE6FJvlDOwm5Aps",
  authDomain: "cato-s-secret-base.firebaseapp.com",
  databaseURL: "https://cato-s-secret-base-default-rtdb.firebaseio.com",
  projectId: "cato-s-secret-base",
  storageBucket: "cato-s-secret-base.firebasestorage.app",
  messagingSenderId: "457864918748",
  appId: "1:457864918748:web:3c376d6627feb502a2a619",
  measurementId: "G-DZVVC80VDY"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);