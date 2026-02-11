import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getAuth, connectAuthEmulator } from "firebase/auth";
import { getApp, initializeApp } from "firebase/app";
import { getFunctions, connectFunctionsEmulator } from "firebase/functions";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_APP_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_APP_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_APP_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_APP_FIREBASE_APP_ID,
};

initializeApp(firebaseConfig);

export function getFirebaseConfig() {
  return firebaseConfig;
}

export function firebaseEmulate() {
  if (shouldUseLocalEmulator()) {
    connectFirebaseEmulators();
  }
}

function shouldUseLocalEmulator() {
  const isLocalEmulator =
    "TRUE" == import.meta.env.VITE_FIREBASE_LOCAL_EMULATORS;
  const hasCredentials =
    import.meta.env.VITE_APP_FIREBASE_APP_ID &&
    import.meta.env.VITE_APP_FIREBASE_API_KEY;
  return isLocalEmulator || !hasCredentials;
}

function connectFirebaseEmulators() {
  const app = getApp();
  const auth = getAuth();
  const db = getFirestore();
  const functions = getFunctions(app);

  connectAuthEmulator(auth, "http://127.0.0.1:9099");
  connectFunctionsEmulator(functions, "127.0.0.1", 5001);
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
}
