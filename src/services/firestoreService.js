/**
 * Servicio de Firestore — Operaciones CRUD
 * ==========================================
 * Centraliza todas las operaciones de lectura y escritura
 * contra Cloud Firestore: órdenes, usuarios y productos.
 */

import {
	collection,
	addDoc,
	getDocs,
	getDoc,
	doc,
	updateDoc,
	deleteDoc,
	setDoc,
	query,
	where,
	orderBy,
	serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

// ─── ÓRDENES (PEDIDOS) ─────────────────────────────────────

/**
 * Crea un pedido en la colección "pedidos".
 * @param {object} orderData - { userId, items, subtotal, descuento, total, couponCode, formData }
 * @returns {Promise<string>} ID del documento creado
 */
export async function createOrder(orderData) {
	const docRef = await addDoc(collection(db, "pedidos"), {
		...orderData,
		fecha: serverTimestamp(), // Timestamp de Firebase
		estado: "confirmado",
	});
	return docRef.id;
}

/**
 * Obtiene todos los pedidos de un usuario, ordenados por fecha descendente.
 * @param {string} userId
 * @returns {Promise<array>} Array de pedidos con su id
 */
export async function getUserOrders(userId) {
	const q = query(
		collection(db, "pedidos"),
		where("userId", "==", userId),
		orderBy("fecha", "desc"),
	);
	const snapshot = await getDocs(q);
	return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

// ─── USUARIOS ──────────────────────────────────────────────

/**
 * Crea un documento de usuario en la colección "usuarios".
 * @param {string} userId
 * @param {object} data - { email, displayName, ... }
 */
export async function createUserDocument(userId, data) {
	await setDoc(doc(db, "usuarios", userId), {
		...data,
		createdAt: serverTimestamp(),
		role: "user", // Por defecto todos son "user"; se puede cambiar a "admin" manualmente
	});
}

/**
 * Actualiza los datos de un usuario.
 * @param {string} userId
 * @param {object} data - Datos a actualizar (merge automático)
 */
export async function updateUserProfile(userId, data) {
	await updateDoc(doc(db, "usuarios", userId), data);
}

/**
 * Obtiene un usuario por su ID.
 * @param {string} userId
 * @returns {Promise<object|null>} Datos del usuario o null
 */
export async function getUserById(userId) {
	const snap = await getDoc(doc(db, "usuarios", userId));
	return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

// ─── PRODUCTOS ─────────────────────────────────────────────

/**
 * Obtiene todos los productos desde Firestore.
 * @returns {Promise<array>} Array de productos con su id
 */
export async function getProductsFromFirestore() {
	const snapshot = await getDocs(collection(db, "productos"));
	return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

/**
 * Obtiene un producto por su ID desde Firestore.
 * @param {string} productId
 * @returns {Promise<object|null>}
 */
export async function getProductFromFirestore(productId) {
	const snap = await getDoc(doc(db, "productos", productId));
	return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

/**
 * Crea un nuevo producto en Firestore.
 * @param {object} productData - { title, price, description, category, image, stock }
 * @returns {Promise<string>} ID del producto creado
 */
export async function createProduct(productData) {
	const docRef = await addDoc(collection(db, "productos"), {
		...productData,
		createdAt: serverTimestamp(),
	});
	return docRef.id;
}

/**
 * Actualiza un producto existente.
 * @param {string} productId
 * @param {object} data - Campos a actualizar
 */
export async function updateProduct(productId, data) {
	await updateDoc(doc(db, "productos", productId), data);
}

/**
 * Elimina un producto de Firestore.
 * @param {string} productId
 */
export async function deleteProduct(productId) {
	await deleteDoc(doc(db, "productos", productId));
}
