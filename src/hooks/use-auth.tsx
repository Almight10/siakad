'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode, useMemo } from 'react';
import { signInWithPopup, GoogleAuthProvider, signOut as firebaseSignOut, User, onAuthStateChanged } from 'firebase/auth';
import type { Auth } from 'firebase/auth';
import { FirebaseApp } from 'firebase/app';
import { Firestore } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';

interface FirebaseServices {
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  auth: Auth | null;
  firestore: Firestore | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  const firebaseServices = useMemo<FirebaseServices | null>(() => {
    if (typeof window !== 'undefined') {
      return initializeFirebase();
    }
    return null;
  }, []);

  useEffect(() => {
    if (!firebaseServices) return;
    
    const unsubscribe = onAuthStateChanged(firebaseServices.auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    }, (error) => {
      console.error("Auth state change error:", error);
      setUser(null);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [firebaseServices]);

  const signInWithGoogle = async () => {
    if (!firebaseServices) {
      throw new Error("Firebase not initialized");
    }
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(firebaseServices.auth, provider);
    } catch (error) {
      console.error("Error signing in with Google", error);
      throw error;
    }
  };

  const signOut = async () => {
    if (!firebaseServices) {
      throw new Error("Firebase not initialized");
    }
    try {
      await firebaseSignOut(firebaseServices.auth);
    } catch (error) {
      console.error("Error signing out", error);
      throw error;
    }
  };

  const value = {
    user,
    loading,
    signInWithGoogle,
    signOut,
    auth: firebaseServices?.auth ?? null,
    firestore: firebaseServices?.firestore ?? null,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
