import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
//import { getStorage } from "firebase/storage";

/**  Running tests without this storage bucket */
//EXAM_PREP_STORAGE_BUCKET = exam-prep-91fd7.firebasestorage.app

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASEP_PROJECT_ID,
  //storageBucket:process.env.EXAM_PREP_STORAG  E_BUCKET,
  messagingSenderId:process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId:process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
//export const storage = getStorage(app);

console.log("Firebase API key loaded:", !! firebaseConfig.apiKey);
console.log("Firebase project ID:", !! firebaseConfig.projectId);


export default app;