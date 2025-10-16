import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCWZAFFm3Un3X94aT_HVaNhUui7IM04PVo",
  authDomain: "vaccine-98263.firebaseapp.com",
  projectId: "vaccine-98263",
  storageBucket: "vaccine-98263.firebasestorage.app",
  messagingSenderId: "273393134205",
  appId: "1:273393134205:web:d75ed2268cee4eed4b5f14",
  measurementId: "G-6W71HTF50X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
