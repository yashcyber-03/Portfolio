import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
const e = import.meta.env;
const app = initializeApp({ apiKey: e.VITE_FIREBASE_API_KEY, authDomain: e.VITE_FIREBASE_AUTH_DOMAIN, projectId: e.VITE_FIREBASE_PROJECT_ID, appId: e.VITE_FIREBASE_APP_ID });
export const auth = getAuth(app);
export const db = getFirestore(app);
const messages = {
  'auth/invalid-credential': 'Wrong email or password.',
  'auth/email-already-in-use': 'That email is already registered.',
  'auth/weak-password': 'Password needs at least 8 characters.',
  'auth/too-many-requests': 'Too many attempts. Try again later.',
  'auth/network-request-failed': 'No internet connection.',
  'auth/requires-recent-login': 'Log out, log in again, then change your email.',
  'permission-denied': 'Permission denied. Check your Firestore rules.'
};
export const explain = err => messages[err.code] || err.message;
