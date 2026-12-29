import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCBTWrrhtz__PUiSJHUu2Bf-64UY6UMLeg",
  authDomain: "mall-30f3a.firebaseapp.com",
  projectId: "mall-30f3a",
  storageBucket: "mall-30f3a.firebasestorage.app",
  messagingSenderId: "865890464565",
  appId: "1:865890464565:web:07fa4ea2c599b81edd927c",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
