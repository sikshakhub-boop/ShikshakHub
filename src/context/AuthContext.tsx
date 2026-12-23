import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth } from '../firebase';

interface AuthContextValue {
  firebaseUser: FirebaseUser | null;
  authReady: boolean;
}

const AuthContext = createContext<AuthContextValue>({
  firebaseUser: null,
  authReady: false,
});

export const FirebaseAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{ firebaseUser, authReady }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useFirebaseAuth(): AuthContextValue {
  return useContext(AuthContext);
}
