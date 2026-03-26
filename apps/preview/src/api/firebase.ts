import { initializeApp } from 'firebase/app';
import {
  connectFirestoreEmulator,
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
} from 'firebase/firestore';
import { connectStorageEmulator, getStorage } from 'firebase/storage';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirebaseConfig, shouldUseEmulators } from './firebaseConfig';

export const firebaseApp = initializeApp(getFirebaseConfig());

initializeFirestore(firebaseApp, {
  localCache: persistentLocalCache(/* settings */ {}),
});

export const db = getFirestore(firebaseApp);
export const auth = getAuth(firebaseApp);
const storage = getStorage(firebaseApp);
if (shouldUseEmulators()) {
  const firebaseEmulatorsHost = '127.0.0.1';
  console.log('USING EMULATORS');
  connectFirestoreEmulator(db, firebaseEmulatorsHost, 8080);
  connectAuthEmulator(auth, `http://${firebaseEmulatorsHost}:9099`, {
    disableWarnings: true,
  });
  connectStorageEmulator(storage, firebaseEmulatorsHost, 9199);
}
