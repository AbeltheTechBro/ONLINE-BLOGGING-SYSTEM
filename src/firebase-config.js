// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider} from "firebase/auth";
import { getFirestore} from "firebase/firestore";
import { getStorage } from "firebase/storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBknfAky10EhoIvcVM-u1id_7ltQ2qzz-M",
  authDomain: "blogproject-44828.firebaseapp.com",
  projectId: "blogproject-44828",
  storageBucket: "blogproject-44828.firebasestorage.app",
  messagingSenderId: "846029133214",
  appId: "1:846029133214:web:6d97e0fc26850edfb3b28f",
  measurementId: "G-QL38BP8YWC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig)

export const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const storage = getStorage(app);
export { app };
