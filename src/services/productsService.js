/**
 * Servicio de Productos
 * ======================
 * Intenta obtener productos desde Firestore primero.
 * Si no hay documentos en la colección "productos" o hay un error,
 * hace fallback a la FakeStore API de prueba.
 */

import {
	getProductsFromFirestore,
	getProductFromFirestore,
} from "./firestoreService";

const FAKESTORE_URL = "https://fakestoreapi.com/products";

/**
 * Normaliza un producto desde cualquier fuente (Firestore o FakeStore)
 * para que tenga la misma estructura.
 */
function normalizeProduct(item) {
	return {
		id: item.id,
		title: item.title || item.nombre || "Sin título",
		price: Number(item.price) || 0,
		description: item.description || item.descripcion || "",
		category: item.category || item.categoria || "general",
		image: item.image || item.imagen || "https://via.placeholder.com/300",
		rating: item.rating || { rate: 0, count: 0 },
		stock: item.stock ?? 10,
	};
}

/**
 * Obtiene todos los productos, con fallback a FakeStore API.
 * @param {string|null} categoryId - Filtro opcional por categoría
 * @returns {Promise<array>}
 */
export async function getProducts(categoryId = null) {
	try {
		// Intentamos desde Firestore primero
		const firestoreProducts = await getProductsFromFirestore();

		if (firestoreProducts.length > 0) {
			let result = firestoreProducts.map(normalizeProduct);
			if (categoryId) {
				result = result.filter((p) => p.category === categoryId);
			}
			return result;
		}

		// Fallback: si no hay productos en Firestore, usamos FakeStore
		return await fetchFromFakeStore(categoryId);
	} catch {
		// Si Firestore falla, usamos FakeStore
		return await fetchFromFakeStore(categoryId);
	}
}

/**
 * Obtiene un producto por ID, con fallback a FakeStore.
 * @param {string|number} id
 * @returns {Promise<object|null>}
 */
export async function getProductById(id) {
	try {
		// Intentamos Firestore primero
		const product = await getProductFromFirestore(id);
		if (product) return normalizeProduct(product);

		// Fallback a FakeStore
		const res = await fetch(`${FAKESTORE_URL}/${id}`);
		if (!res.ok) return null;
		const data = await res.json();
		return normalizeProduct(data);
	} catch {
		// Fallback directo a FakeStore
		try {
			const res = await fetch(`${FAKESTORE_URL}/${id}`);
			if (!res.ok) return null;
			const data = await res.json();
			return normalizeProduct(data);
		} catch {
			return null;
		}
	}
}

/**
 * Obtiene categorías desde FakeStore (fallback).
 * Cuando se usan productos de Firestore, las categorías se extraen de los datos.
 * @returns {Promise<string[]>}
 */
export async function getCategories() {
	try {
		const firestoreProducts = await getProductsFromFirestore();
		if (firestoreProducts.length > 0) {
			const cats = [
				...new Set(firestoreProducts.map((p) => p.category || p.categoria)),
			];
			return cats.filter(Boolean);
		}
	} catch {
		// Fallback
	}

	try {
		const res = await fetch(FAKESTORE_URL);
		const data = await res.json();
		const cats = [...new Set(data.map((p) => p.category))];
		return cats;
	} catch {
		return [];
	}
}

/**
 * Fetch interno desde FakeStore API con filtro opcional.
 */
async function fetchFromFakeStore(categoryId) {
	const url = categoryId
		? `${FAKESTORE_URL}/category/${categoryId}`
		: FAKESTORE_URL;

	const res = await fetch(url);
	if (!res.ok) throw new Error("Error al obtener productos");
	const data = await res.json();
	return data.map(normalizeProduct);
}
