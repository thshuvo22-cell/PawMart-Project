import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
} from 'firebase/auth';
import React, { useEffect, useState } from 'react';
import auth from '../firebase/firebase.config';
import { AuthContext } from './AuthContext';

// Re-export the same shared context for older components that still import
// AuthContext from '../Provider/AuthProvider'.
export { AuthContext } from './AuthContext';

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [role, setRole] = useState('customer');

  const signupWithEmailAndPassword = (email, pass) =>
    createUserWithEmailAndPassword(auth, email, pass);

  const handleGoogleSignin = () => signInWithPopup(auth, googleProvider);

  const authData = {
    signupWithEmailAndPassword,
    setUser,
    user,
    role,
    setRole,
    handleGoogleSignin,
    loading,
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (currentUser?.email) {
        try {
          const response = await fetch(
            `https://pawmart-backend-tav8.onrender.com/users/${encodeURIComponent(currentUser.email)}`
          );
          if (!response.ok) {
            throw new Error(`Unable to load user role (${response.status})`);
          }
          const data = await response.json();
          setRole(data?.role || 'customer');
        } catch (error) {
          console.error('Unable to load user role:', error);
          setRole('customer');
        }
      } else {
        setRole('customer');
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={authData}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
