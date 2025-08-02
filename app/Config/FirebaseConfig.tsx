// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
//@ts-ignore
import {initializeAuth,getReactNativePersistence} from 'firebase/auth'
import AsyncStorage from '@react-native-async-storage/async-storage'
import {getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCiiWgU2dpVSZIg-vjb8Eb8pxqB6MAu3tg",
  authDomain: "zync-5866f.firebaseapp.com",
  projectId: "zync-5866f",
  storageBucket: "zync-5866f.firebasestorage.app",
  messagingSenderId: "674222916334",
  appId: "1:674222916334:web:84ef8a430be4940166a9ff"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app,{
    persistence: getReactNativePersistence(AsyncStorage)
})

export const firestore = getFirestore(app)