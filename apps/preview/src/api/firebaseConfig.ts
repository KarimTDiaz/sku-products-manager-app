/// <reference types="vite/client" />

export const firebaseConfig = {
  projectId: import.meta.env.VITE_APP_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_APP_FIREBASE_APP_ID,
  storageBucket: import.meta.env.VITE_APP_FIREBASE_STORAGE_BUCKET,
  locationId: import.meta.env.VITE_APP_FIREBASE_LOCATION_ID,
  apiKey: import.meta.env.VITE_APP_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_APP_FIREBASE_AUTH_DOMAIN,
  messagingSenderId: import.meta.env.VITE_APP_FIREBASE_MESSAGING_SENDER_ID,
};

export const getFirebaseConfig = () => {
  return firebaseConfig;
};

export const shouldUseEmulators = () => {
  const environmentEmulators =
    'TRUE' == import.meta.env.VITE_FIREBASE_LOCAL_EMULATORS;
  const hasAppId = firebaseConfig.appId;
  return environmentEmulators || !hasAppId;
};
