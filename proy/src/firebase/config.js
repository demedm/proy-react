import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Configuración del proyecto
const firebaseConfig = {
    apiKey: "AIzaSyA5EWIXUmAv8z1F2HE3j39gqcJ_7biXexY",
    authDomain: "minnies-plushies.firebaseapp.com",
    projectId: "minnies-plushies",
    storageBucket: "minnies-plushies.firebasestorage.app",
    messagingSenderId: "90064334185",
    appId: "1:90064334185:web:fc715e34b59ea09e5121f8"
};

// Inicializamos Firebase
const app = initializeApp(firebaseConfig);

// Inicializamos los servicios
export const db = getFirestore(app);
export const auth = getAuth(app);