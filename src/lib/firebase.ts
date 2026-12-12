const e = import.meta.env;
const config = {
  apiKey: e.VITE_FIREBASE_API_KEY, authDomain: e.VITE_FIREBASE_AUTH_DOMAIN, projectId: e.VITE_FIREBASE_PROJECT_ID,
  storageBucket: e.VITE_FIREBASE_STORAGE_BUCKET, messagingSenderId: e.VITE_FIREBASE_MESSAGING_SENDER_ID, appId: e.VITE_FIREBASE_APP_ID,
};
export const firebaseReady = Boolean(config.apiKey && config.projectId && config.appId);

export async function saveEnquiry(data: { name: string; email: string; projectType: string; budget: string; message: string }) {
  if (!firebaseReady) throw new Error("not-configured");
  // Firebase is only downloaded when someone actually submits the form.
  const [{ initializeApp, getApps }, { getFirestore, addDoc, collection, serverTimestamp }] = await Promise.all([
    import("firebase/app"), import("firebase/firestore"),
  ]);
  const app = getApps()[0] ?? initializeApp(config);
  await addDoc(collection(getFirestore(app), "enquiries"), { ...data, createdAt: serverTimestamp() });
}
