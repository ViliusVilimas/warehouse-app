import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// PASTE YOUR FIREBASE WEB APP CONFIG HERE (Firebase console > Project settings > Your apps)
const firebaseConfig = {
  apiKey: 'AIzaSyAfacPRWdE5HwBTkN9EhLddiKUh326aKWY',
  authDomain: 'sandelis2.firebaseapp.com',
  projectId: 'sandelis2',
  storageBucket: 'sandelis2.firebasestorage.app',
  messagingSenderId: '988906499550',
  appId: '1:988906499550:web:41f6298aaf94cb8d32814f',
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
