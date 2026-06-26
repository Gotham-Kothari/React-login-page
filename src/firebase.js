import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBPZRYaED7c5LiUw6JDSWZWcgcSHwldRRk",
  authDomain: "shopsenseai-5e8f2.firebaseapp.com",
  projectId: "shopsenseai-5e8f2",
  storageBucket: "shopsenseai-5e8f2.firebasestorage.app",
  messagingSenderId: "806793447183",
  appId: "1:806793447183:web:c7bbc22bcdd3a67653e07a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);