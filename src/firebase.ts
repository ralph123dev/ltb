import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Configuration Firebase (ID de firebase.json)
const firebaseConfig = {
    apiKey: "AIzaSyD5WqL26Czpfgfni7E0dS2zhncnCRfYHvA", // À récupérer dans la console Firebase (Paramètres du projet > Applications Web)
    authDomain: "social-e947a.firebaseapp.com",
    projectId: "social-e947a",
    storageBucket: "social-e947a.firebasestorage.app",
    messagingSenderId: "474196322096", // Basé sur le client_id
    appId: "1:474196322096:web:86c9d9d5b6dd4524244af5" // Exemple, à remplacer par votre vrai App ID
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
