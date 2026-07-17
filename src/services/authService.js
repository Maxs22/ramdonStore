/**
 * Servicio de Autenticación — Firebase Auth
 * ===========================================
 * Encapsula las llamadas a Firebase Authentication:
 * registro, inicio de sesión y cierre de sesión.
 *
 * Cada función maneja errores y devuelve mensajes en español
 * para mostrarle al usuario.
 */

import {
	createUserWithEmailAndPassword,
	signInWithEmailAndPassword,
	signOut,
	updateProfile,
} from "firebase/auth";
import { auth } from "./firebase";

/**
 * Registra un nuevo usuario con email, password y nombre visible.
 * @param {string} email
 * @param {string} password
 * @param {string} displayName - Nombre que se muestra en el perfil
 * @returns {Promise<object>} El usuario de Firebase
 */
export async function registerUser(email, password, displayName) {
	try {
		// Crear usuario en Firebase Auth
		const userCredential = await createUserWithEmailAndPassword(
			auth,
			email,
			password,
		);
		const user = userCredential.user;

		// Actualizar el perfil con el nombre
		await updateProfile(user, { displayName });

		// Recargamos el usuario para tener los últimos datos
		await user.reload();

		return auth.currentUser;
	} catch (error) {
		// Traducimos los errores comunes de Firebase
		const message = getErrorMessage(error);
		throw new Error(message, { cause: error });
	}
}

/**
 * Inicia sesión con email y password.
 * @param {string} email
 * @param {string} password
 * @returns {Promise<object>} El usuario de Firebase
 */
export async function loginUser(email, password) {
	try {
		const userCredential = await signInWithEmailAndPassword(
			auth,
			email,
			password,
		);
		return userCredential.user;
	} catch (error) {
		const message = getErrorMessage(error);
		throw new Error(message, { cause: error });
	}
}

/**
 * Cierra la sesión del usuario actual.
 * @returns {Promise<void>}
 */
export async function logoutUser() {
	try {
		await signOut(auth);
	} catch (error) {
		const message = getErrorMessage(error);
		throw new Error(message, { cause: error });
	}
}

/**
 * Traduce los códigos de error de Firebase a mensajes en español.
 * @param {object} error - Error de Firebase
 * @returns {string} Mensaje legible
 */
function getErrorMessage(error) {
	const code = error?.code || "";

	const errorMap = {
		"auth/email-already-in-use": "Este correo electrónico ya está registrado.",
		"auth/invalid-email": "El correo electrónico no es válido.",
		"auth/user-disabled": "Esta cuenta fue deshabilitada.",
		"auth/user-not-found": "No hay una cuenta con este correo electrónico.",
		"auth/wrong-password": "La contraseña es incorrecta.",
		"auth/invalid-credential":
			"Credenciales inválidas. Revisá email y contraseña.",
		"auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
		"auth/too-many-requests":
			"Demasiados intentos. Esperá un momento y volvé a intentar.",
		"auth/network-request-failed": "Error de conexión. Verificá tu internet.",
	};

	return errorMap[code] || error.message || "Ocurrió un error inesperado.";
}
