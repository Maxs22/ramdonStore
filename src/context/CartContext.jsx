/**
 * CartContext — Estado global del carrito de compras
 * ===================================================
 * Gestiona los productos agregados al carrito con:
 *   - Persistencia en localStorage (el carrito sobrevive al refrescar la página)
 *   - Cupones de descuento (aplicar, remover y calcular descuento)
 *   - Cálculos derivados: totalItems, subtotal, descuento y totalPrice
 *
 * Tema cubierto: Clases 09, 10, 11 (Context API) y Clase Práctica 13 (Cupones)
 *
 * Uso:
 *   const { cart, addItem, removeItem, clearCart, totalItems,
 *          totalPrice, subtotal, applyCoupon, removeCoupon, discount, coupon } = useCart()
 */

import {
	createContext,
	useContext,
	useState,
	useMemo,
	useCallback,
} from "react";
import { aplicarCupon, calcularDescuento } from "../utils/coupons";

// Clave para localStorage
const STORAGE_KEY = "randomstore_cart";

const CartContext = createContext();

/**
 * Lee el carrito guardado en localStorage al iniciar.
 * Si no hay datos o hay error, devuelve array vacío.
 */
function loadCartFromStorage() {
	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		return saved ? JSON.parse(saved) : [];
	} catch {
		return [];
	}
}

/**
 * Guarda el carrito en localStorage.
 */
function saveCartToStorage(cart) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
	} catch {
		// Si localStorage está lleno o deshabilitado, ignoramos silenciosamente
	}
}

export function CartProvider({ children }) {
	// Inicializamos el carrito desde localStorage
	const [cart, setCart] = useState(loadCartFromStorage);
	const [coupon, setCoupon] = useState(null); // Cupón aplicado { code, descuento, ... }

	/**
	 * Agrega un producto al carrito.
	 * Si ya existe, incrementa la cantidad.
	 */
	const addItem = useCallback((item, quantity) => {
		setCart((prev) => {
			const existing = prev.find((ci) => ci.item.id === item.id);
			let newCart;

			if (existing) {
				newCart = prev.map((ci) =>
					ci.item.id === item.id
						? { ...ci, quantity: ci.quantity + quantity }
						: ci,
				);
			} else {
				newCart = [...prev, { item, quantity }];
			}

			saveCartToStorage(newCart);
			return newCart;
		});
	}, []);

	/**
	 * Elimina un producto del carrito por su ID.
	 */
	const removeItem = useCallback((itemId) => {
		setCart((prev) => {
			const newCart = prev.filter((ci) => ci.item.id !== itemId);
			saveCartToStorage(newCart);
			return newCart;
		});
	}, []);

	/**
	 * Vacía el carrito completamente y resetea el cupón.
	 */
	const clearCart = useCallback(() => {
		setCart([]);
		setCoupon(null);
		saveCartToStorage([]);
	}, []);

	/**
	 * Busca y aplica un cupón de descuento por código.
	 * @param {string} code - Código del cupón
	 * @returns {object} - { success, message }
	 */
	const applyCoupon = useCallback((code) => {
		const found = aplicarCupon(code);
		if (found) {
			setCoupon(found);
			return {
				success: true,
				message: `¡Cupón "${found.code}" aplicado! ${found.description}`,
			};
		}
		return { success: false, message: "El código ingresado no es válido." };
	}, []);

	/**
	 * Remueve el cupón aplicado.
	 */
	const removeCoupon = useCallback(() => {
		setCoupon(null);
	}, []);

	// ─── Valores derivados (memorizados) ───────────────────────

	// Cantidad total de items en el carrito
	const totalItems = useMemo(
		() => cart.reduce((sum, ci) => sum + ci.quantity, 0),
		[cart],
	);

	// Subtotal (sin descuento)
	const subtotal = useMemo(
		() => cart.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0),
		[cart],
	);

	// Monto del descuento aplicado
	const discount = useMemo(
		() => calcularDescuento(subtotal, coupon),
		[subtotal, coupon],
	);

	// Precio final (subtotal - descuento)
	const totalPrice = useMemo(() => subtotal - discount, [subtotal, discount]);

	// Memorizamos el valor del contexto
	const value = useMemo(
		() => ({
			cart,
			addItem,
			removeItem,
			clearCart,
			applyCoupon,
			removeCoupon,
			coupon,
			totalItems,
			subtotal,
			discount,
			totalPrice,
		}),
		[
			cart,
			coupon,
			addItem,
			removeItem,
			clearCart,
			applyCoupon,
			removeCoupon,
			totalItems,
			subtotal,
			discount,
			totalPrice,
		],
	);

	return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

/**
 * Hook para acceder al contexto del carrito.
 */
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
	const context = useContext(CartContext);
	if (!context) {
		throw new Error("useCart debe usarse dentro de un CartProvider");
	}
	return context;
}
