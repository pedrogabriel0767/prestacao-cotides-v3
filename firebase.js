import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { 
    getFirestore, 
    collection, 
    addDoc, 
    getDocs 
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// 🔥 SUA CONFIG (coloque a que você pegou)
const firebaseConfig = {
  apiKey: "AIzaSyAi2gf7juucNYGErP3_Vy4wAdS3BOOgm-g",
  authDomain: "prestacao-cotides.firebaseapp.com",
  projectId: "prestacao-cotides",
  storageBucket: "prestacao-cotides.appspot.com",
  messagingSenderId: "544100637020",
  appId: "1:544100637020:web:60f227a591767fa1f94999"
};

// iniciar firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, addDoc, getDocs };