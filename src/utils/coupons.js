/**
 * Cupones de Descuento
 * =====================
 * Define los cupones disponibles y las funciones para
 * aplicar y calcular descuentos en el carrito.
 *
 * Tema visto en: Clase Práctica 13
 */

/**
 * Catálogo de cupones disponibles.
 * Cada cupón tiene:
 *   - code: Código único (case-insensitive)
 *   - descuento: Porcentaje como decimal (0.1 = 10%)
 *   - description: Descripción para mostrar al usuario
 *   - freeShipping: Si aplica envío gratis (boolean, opcional)
 */
export const cupones = [
	{
		code: "BIENVENIDO10",
		descuento: 0.1,
		description: "10% de descuento en tu primera compra",
	},
	{
		code: "REACT15",
		descuento: 0.15,
		description: "15% de descuento especial React",
	},
	{
		code: "ENVIOGRATIS",
		descuento: 0,
		description: "Envío gratis (sin cargo adicional)",
		freeShipping: true,
	},
	{
		code: "MAXDESCUENTO",
		descuento: 0.25,
		description: "25% de descuento — oferta limitada",
	},
];

/**
 * Busca y aplica un cupón por código (case-insensitive).
 * @param {string} code - Código ingresado por el usuario
 * @returns {object|null} - El cupón encontrado o null
 */
export function aplicarCupon(code) {
	if (!code || typeof code !== "string") return null;
	const codigo = code.trim().toUpperCase();
	return cupones.find((c) => c.code === codigo) || null;
}

/**
 * Calcula el descuento a partir del subtotal y el cupón.
 * @param {number} subtotal - Suma total de productos sin descuento
 * @param {object|null} coupon - Cupón aplicado (o null)
 * @returns {number} - Monto del descuento en la misma moneda
 */
export function calcularDescuento(subtotal, coupon) {
	if (!coupon || !coupon.descuento) return 0;
	return subtotal * coupon.descuento;
}
