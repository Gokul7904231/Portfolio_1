import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, collection, addDoc, serverTimestamp, Firestore } from "firebase/firestore";

// Note: In a real production build, these should be environment variables.
// For the purpose of this generated code, we assume process.env is available.
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};

// Initialize Firebase only if config is present
let db: Firestore | undefined;

if (firebaseConfig.apiKey) {
    try {
        // Check if apps are already initialized to avoid "already exists" error
        // This is important in development environments with hot reloading
        const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
        db = getFirestore(app);
    } catch (error) {
        console.error("Firebase initialization error:", error);
    }
}

export const sendMessage = async (name: string, email: string, message: string) => {
  if (!db) {
    console.error("Firebase is not initialized. Check environment variables.");
    return { success: false, error: "Configuration Error" };
  }

  try {
    await addDoc(collection(db, "contactMessages"), {
      name,
      email,
      message,
      timestamp: serverTimestamp()
    });
    return { success: true };
  } catch (error: any) {
    console.error("Error writing document: ", error);
    return { success: false, error: error.message };
  }
};