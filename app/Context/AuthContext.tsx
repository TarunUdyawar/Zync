import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { auth, firestore } from "../Config/FirebaseConfig";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { router } from "expo-router";
import { Alert } from "react-native";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (users) => {
      if (users) {
        console.log(users?.email);
        await updateUser(users?.uid);
        router.replace('/Home')
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  const [user, setUser] = useState(null);

  const SignUp = async (
    name: string,
    email: string,
    password: string,
    image: string
  ) => {
    let response = await createUserWithEmailAndPassword(auth, email, password);
    setDoc(doc(firestore, "users", response?.user?.uid), {
      name,
      email,
      imageUrl: image,
    });
    try {
      if (response) {
        console.log(response?.user?.email);
        router.replace('/Home')
      }
    } catch (error: any) {
      let msg = error.message;
      console.log(msg);
    }
  };
  const SignIn = async (email: string, password: string) => {
    let response = await signInWithEmailAndPassword(auth, email, password);
    if (response) {
      console.log(response?.user?.email);
      router.replace('/Home')
    }
  };

  const updateUser = async (uid: string) => {
    let docRef = doc(firestore, "users", uid);
    let docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      let data = docSnap.data();
      const userData = {
        uid: uid,
        name: data?.name || null,
        email: data?.email || null,
        image: data?.imageUrl || null,
      };
      setUser(userData);
    }
  };



  const values = {
    SignUp,
    SignIn,
    user,
    
  };

  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth Must be Wrapped inside AuthProvider");
  }
  return context;
};
