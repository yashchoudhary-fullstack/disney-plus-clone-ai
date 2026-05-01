import firebase from "firebase";

const firebaseConfig = {
  apiKey: "AIzaSyA16cKRoWsJtDlISTjqG9WcoWYKYRkMN1g",
  authDomain: "disney-clone-ee103.firebaseapp.com",
  projectId: "disney-clone-ee103",
  storageBucket: "disney-clone-ee103.firebasestorage.app",
  messagingSenderId: "352127516925",
  appId: "1:352127516925:web:6948dd1daadf255976fe94",
  measurementId: "G-ND2HT9DZQX",
};

const firebaseApp = firebase.initializeApp(firebaseConfig);
const db = firebaseApp.firestore();
const auth = firebase.auth();
const provider = new firebase.auth.GoogleAuthProvider();
const storage = firebase.storage();

export { auth, provider, storage };
export default db;
