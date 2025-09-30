// context/MoodContext.js
import React, { createContext, useContext, useEffect, useState } from 'react';
import { db, auth } from '../firebaseConfig';
import {
  doc,
  setDoc,
  onSnapshot,
  collection,
  addDoc,
} from 'firebase/firestore';

const MoodContext = createContext();

export const MoodProvider = ({ children }) => {
  const [mood, setMood] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged((user) => {
      setCurrentUser(user);
      if (!user) {
        setMood(null);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  // Real-time listener to the user's mood
  useEffect(() => {
    if (!currentUser?.uid) return;

    const moodDocRef = doc(db, 'moods', currentUser.uid);
    const unsub = onSnapshot(moodDocRef, (snap) => {
      if (snap.exists()) {
        setMood(snap.data().mood);
      } else {
        setMood(null);
      }
    });

    return () => unsub();
  }, [currentUser]);

  // Save/update mood to Firestore
  const logMood = async (newMood) => {
    if (!currentUser?.uid) {
      console.error('No user logged in');
      return;
    }

    try {
      // Save current mood
      const moodDocRef = doc(db, 'moods', currentUser.uid);
      await setDoc(moodDocRef, {
        mood: newMood,
        updatedAt: new Date().toISOString(),
      });

      // Also save to history
      const historyRef = collection(db, 'users', currentUser.uid, 'moodHistory');
      await addDoc(historyRef, {
        mood: newMood,
        createdAt: new Date().toISOString(),
      });

      setMood(newMood);
      console.log('Mood saved successfully to Firestore');
    } catch (err) {
      console.error('Error saving mood:', err);
      throw err;
    }
  };

  return (
    <MoodContext.Provider value={{ mood, setMood: logMood }}>
      {children}
    </MoodContext.Provider>
  );
};

export const useMood = () => {
  const context = useContext(MoodContext);
  if (!context) {
    throw new Error('useMood must be used within a MoodProvider');
  }
  return context;
};