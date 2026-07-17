/**
 * Configuración e inicialización de Firebase
 * ============================================
 * NOTA: En producción estas claves deberían ir en un archivo .env
 * (ver env.example.txt). Se incluyen acá para facilitar la corrección.
 *
 * Uso:
 *   import { auth, db } from "../services/firebase"
 */

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// ⚠️ En producción mover a .env: copiar env.example.txt a .env y completar
const firebaseConfig = {
	apiKey: "AIzaSyDOeJfFPTcl6dkTGXEGvymtQu0rvJV7CIw",
	authDomain: "randomstore-c251e.firebaseapp.com",
	projectId: "randomstore-c251e",
	storageBucket: "randomstore-c251e.firebasestorage.app",
	messagingSenderId: "1002266832359",
	appId: "1:1002266832359:web:d9b187d911b082b593e142",
};

// Inicializamos la app de Firebase
const app = initializeApp(firebaseConfig);

// Servicios que usaremos en toda la app
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
