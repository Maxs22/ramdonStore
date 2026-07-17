/**
 * AuthContext — Estado global de autenticación
 * =============================================
 * Provee el estado de autenticación a toda la app.
 * Escucha los cambios con onAuthStateChanged y expone
 * funciones para login, registro y logout.
 *
 * Uso:
 *   const { user, loading, login, register, logout } = useAuth()
 */

import { createContext, useContext, useState, useEffect, useMemo } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../services/firebase";
import { registerUser, loginUser, logoutUser } from "../services/authService";
import {
	createUserDocument,
	updateUserProfile,
	getUserById,
} from "../services/firestoreService";

// Email del administrador — al iniciar sesión se le asigna rol admin automáticamente
const ADMIN_EMAIL = "admin@randomstore.com";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true); // ← true hasta que Firebase confirme el estado

	/**
	 * Si el email es el admin, crea o actualiza su documento en Firestore con role: admin.
	 * Definida antes del useEffect para evitar problemas de hoisting con el linter.
	 */
	async function ensureAdminDocument(userData) {
		if (userData?.email !== ADMIN_EMAIL) return;

		try {
			const existing = await getUserById(userData.uid);
			if (!existing) {
				await createUserDocument(userData.uid, {
					email: userData.email,
					displayName: userData.displayName || "Admin RandomStore",
					role: "admin",
				});
				console.log("✅ Documento admin creado en Firestore");
			} else if (existing.role !== "admin") {
				await updateUserProfile(userData.uid, { role: "admin" });
				console.log("✅ Rol admin asignado en Firestore");
			}
		} catch (err) {
			console.warn(
				"⚠️  No se pudo verificar/crear documento admin:",
				err.message,
			);
		}
	}

	// Escuchamos el estado de autenticación al montar el provider
	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
			if (firebaseUser) {
				// Si es el admin, aseguramos que tenga el documento en Firestore
				await ensureAdminDocument(firebaseUser);
			}
			setUser(firebaseUser);
			setLoading(false); // Ya sabemos si hay sesión o no
		});

		// Cleanup: nos desuscribimos cuando se desmonta el provider
		return () => unsubscribe();
	}, []);

	/**
	 * Inicia sesión con email y contraseña.
	 * Para el admin (admin@randomstore.com) asegura el rol en Firestore.
	 * @param {string} email
	 * @param {string} password
	 * @returns {Promise<object>} Usuario autenticado
	 */
	async function login(email, password) {
		const userData = await loginUser(email, password);
		await ensureAdminDocument(userData);
		setUser(userData);
		return userData;
	}

	/**
	 * Registra un nuevo usuario y crea su documento en Firestore.
	 * @param {string} email
	 * @param {string} password
	 * @param {string} name - Nombre visible
	 * @returns {Promise<object>} Usuario registrado
	 */
	async function register(email, password, name) {
		const userData = await registerUser(email, password, name);

		// Creamos el documento del usuario en Firestore
		await createUserDocument(userData.uid, {
			email: userData.email,
			displayName: name,
			role: "user",
		});

		setUser(userData);
		return userData;
	}

	/**
	 * Cierra la sesión del usuario actual.
	 */
	async function logout() {
		await logoutUser();
		setUser(null);
	}

	// Memorizamos el objeto de contexto para evitar renders innecesarios
	const value = useMemo(
		() => ({ user, loading, login, register, logout }),
		[user, loading],
	);

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Hook personalizado para acceder al AuthContext.
 * Lanza error si se usa fuera del provider.
 */
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
	const context = useContext(AuthContext);
	if (!context) {
		throw new Error("useAuth debe usarse dentro de un AuthProvider");
	}
	return context;
}
