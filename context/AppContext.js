import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { collection, doc, setDoc, addDoc, updateDoc, increment, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../test2';

const AppContext = createContext();
export const useApp = () => useContext(AppContext);

const docId = (code) => encodeURIComponent(code);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [items, setItems] = useState([]);   // all items (including quantity 0)
  const [issued, setIssued] = useState([]); // issue log

  // Auth state
  useEffect(() => onAuthStateChanged(auth, setUser), []);

  // Live data from Firestore once logged in
  useEffect(() => {
    if (!user) return;
    const u1 = onSnapshot(collection(db, 'items'), (snap) => setItems(snap.docs.map((d) => d.data())));
    const u2 = onSnapshot(collection(db, 'issued'), (snap) =>
      setIssued(
        snap.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => b.issuedDate.localeCompare(a.issuedDate))
      )
    );
    return () => { u1(); u2(); };
  }, [user]);

  const register = async (email, password) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, 'users', cred.user.uid), { email });
  };

  const login = (email, password) => signInWithEmailAndPassword(auth, email, password);
  const logout = () => signOut(auth);

  const findItem = (code) => items.find((i) => i.code === code);

  // Receive: +1 if code exists (even if quantity was 0), otherwise create new item
  const receiveItem = async (code, name, description) => {
    if (findItem(code)) {
      await updateDoc(doc(db, 'items', docId(code)), { quantity: increment(1) });
    } else {
      await setDoc(doc(db, 'items', docId(code)), {
        code,
        name,
        description,
        quantity: 1,
        receivedDate: new Date().toISOString(),
        receivedBy: user.email,
      });
    }
  };

  // Issue: -1 and write a separate record to the "issued" collection
  const issueItem = async (code) => {
    const item = findItem(code);
    await updateDoc(doc(db, 'items', docId(code)), { quantity: increment(-1) });
    await addDoc(collection(db, 'issued'), {
      code,
      name: item.name,
      issuedDate: new Date().toISOString(),
      issuedBy: user.email,
    });
  };

  return (
    <AppContext.Provider value={{ user, items, issued, register, login, logout, findItem, receiveItem, issueItem }}>
      {children}
    </AppContext.Provider>
  );
}
