/**
 * Checkout — Finalizar compra
 * =============================
 * Formulario de datos de contacto y facturación.
 * Envía el pedido a Firestore (createOrder).
 * Incluye validación y resumen de la compra.
 */

import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { createOrder } from "../services/firestoreService";
import CouponInput from "../components/CouponInput/CouponInput";
import {
	validateForm,
	validateRequired,
	validateEmail,
	validatePhone,
} from "../utils/validators";

function Checkout() {
	const {
		cart,
		removeItem,
		clearCart,
		totalItems,
		subtotal,
		totalPrice,
		discount,
		coupon,
		applyCoupon,
		removeCoupon,
	} = useCart();
	const { user } = useAuth();

	// Estado del formulario
	const [form, setForm] = useState({
		nombre: "",
		email: user?.email || "",
		telefono: "",
		direccion: "",
	});
	const [errors, setErrors] = useState(null);
	const [submitting, setSubmitting] = useState(false);
	const [orderResult, setOrderResult] = useState(null); // { id } | null
	const [submitError, setSubmitError] = useState("");

	// Si el carrito está vacío y no hay resultado de pedido, redirigimos
	if (!totalItems && !orderResult) {
		return (
			<section className="page-container checkout">
				<div className="checkout-empty">
					<h2>El carrito está vacío</h2>
					<p>Agregá productos desde el catálogo para continuar.</p>
					<Link to="/shop" className="btn-primary">
						Ver catálogo
					</Link>
				</div>
			</section>
		);
	}

	/**
	 * Actualiza el formulario al escribir.
	 */
	function handleChange(e) {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));
		if (errors?.[name]) {
			setErrors((prev) => {
				const copy = { ...prev };
				delete copy[name];
				return copy;
			});
		}
	}

	/**
	 * Valida el formulario y crea el pedido en Firestore.
	 */
	async function handleSubmit(e) {
		e.preventDefault();

		// Validación
		const validationErrors = validateForm(form, {
			nombre: [validateRequired],
			email: [validateRequired, validateEmail],
			telefono: [validateRequired, validatePhone],
			direccion: [validateRequired],
		});

		if (validationErrors) {
			setErrors(validationErrors);
			return;
		}

		setSubmitting(true);
		setSubmitError("");

		try {
			// Preparamos los datos del pedido
			const orderData = {
				items: cart.map(({ item, quantity }) => ({
					id: item.id,
					title: item.title,
					price: item.price,
					quantity,
				})),
				subtotal,
				descuento: discount,
				total: totalPrice,
				couponCode: coupon?.code || null,
				formData: {
					nombre: form.nombre.trim(),
					email: form.email.trim(),
					telefono: form.telefono.trim(),
					direccion: form.direccion.trim(),
				},
				userId: user?.uid || null,
			};

			// Creamos la orden en Firestore
			const orderId = await createOrder(orderData);

			// Guardamos el resultado y vaciamos el carrito
			setOrderResult({ id: orderId });
			clearCart();
		} catch (error) {
			console.error("Error al crear el pedido:", error);
			setSubmitError("Hubo un error al procesar tu pedido. Intentá de nuevo.");
		} finally {
			setSubmitting(false);
		}
	}

	// ─── Pantalla de éxito ───────────────────────────────

	if (orderResult) {
		return (
			<section className="page-container checkout">
				<div className="checkout-empty">
					<h2>¡Pedido confirmado! 🎉</h2>
					<p>
						Gracias <strong>{form.nombre}</strong>, tu pedido fue registrado
						exitosamente.
					</p>
					<p className="order-id">
						Código de pedido: <strong>#{orderResult.id}</strong>
					</p>
					<p>
						Recibirás la confirmación en <strong>{form.email}</strong>.
					</p>
					<div className="checkout-success-actions">
						<Link to="/" className="btn-primary">
							Volver a la tienda
						</Link>
						{user && (
							<Link to="/profile" className="btn-outline">
								Ver mis pedidos
							</Link>
						)}
					</div>
				</div>
			</section>
		);
	}

	// ─── Formulario ──────────────────────────────────────

	return (
		<section className="page-container checkout">
			<h2>Finalizar compra</h2>

			<div className="checkout-layout">
				{/* Formulario de datos */}
				<form className="checkout-form" onSubmit={handleSubmit} noValidate>
					<h3>Datos de contacto y envío</h3>

					{submitError && <p className="auth-error">{submitError}</p>}

					<label className="field">
						<span>Nombre completo *</span>
						<input
							type="text"
							name="nombre"
							value={form.nombre}
							onChange={handleChange}
							placeholder="Juan Pérez"
							className={errors?.nombre ? "field-error" : ""}
						/>
						{errors?.nombre && (
							<span className="field-msg error">{errors.nombre}</span>
						)}
					</label>

					<label className="field">
						<span>Correo electrónico *</span>
						<input
							type="email"
							name="email"
							value={form.email}
							onChange={handleChange}
							placeholder="juan@ejemplo.com"
							className={errors?.email ? "field-error" : ""}
						/>
						{errors?.email && (
							<span className="field-msg error">{errors.email}</span>
						)}
					</label>

					<label className="field">
						<span>Teléfono *</span>
						<input
							type="tel"
							name="telefono"
							value={form.telefono}
							onChange={handleChange}
							placeholder="+54 11 1234-5678"
							className={errors?.telefono ? "field-error" : ""}
						/>
						{errors?.telefono && (
							<span className="field-msg error">{errors.telefono}</span>
						)}
					</label>

					<label className="field">
						<span>Dirección de envío *</span>
						<input
							type="text"
							name="direccion"
							value={form.direccion}
							onChange={handleChange}
							placeholder="Calle 123, Ciudad, Provincia"
							className={errors?.direccion ? "field-error" : ""}
						/>
						{errors?.direccion && (
							<span className="field-msg error">{errors.direccion}</span>
						)}
					</label>

					<button
						type="submit"
						className="btn-primary btn-submit"
						disabled={submitting}
					>
						{submitting ? "Procesando pedido..." : "Confirmar pedido"}
					</button>
				</form>

				{/* Resumen de compra */}
				<aside className="checkout-summary">
					<h3>
						Resumen ({totalItems} {totalItems === 1 ? "producto" : "productos"})
					</h3>

					<ul className="checkout-items">
						{cart.map(({ item, quantity }) => (
							<li key={item.id} className="checkout-item">
								<img src={item.image} alt={item.title} />
								<div className="checkout-item-info">
									<p className="checkout-item-title">{item.title}</p>
									<p className="checkout-item-qty">
										{quantity} x ${Number(item.price).toFixed(2)}
									</p>
								</div>
								<button
									type="button"
									className="btn-remove"
									onClick={() => removeItem(item.id)}
								>
									✕
								</button>
							</li>
						))}
					</ul>

					<div className="checkout-summary-rows">
						<div className="cart-summary-row">
							<span>Subtotal</span>
							<span>${subtotal.toFixed(2)}</span>
						</div>
						{discount > 0 && (
							<div className="cart-summary-row discount">
								<span>Descuento</span>
								<span>-${discount.toFixed(2)}</span>
							</div>
						)}
						<div className="cart-summary-row total">
							<span>Total</span>
							<span>${totalPrice.toFixed(2)}</span>
						</div>
					</div>

					<CouponInput
						applyCoupon={applyCoupon}
						removeCoupon={removeCoupon}
						coupon={coupon}
						discount={discount}
					/>
				</aside>
			</div>
		</section>
	);
}

export default Checkout;
