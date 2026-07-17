/**
 * CouponInput — Input para aplicar cupones de descuento
 * =======================================================
 * Componente que permite al usuario ingresar un código
 * de cupón y ver el resultado de la aplicación.
 *
 * Props:
 *   - applyCoupon(code): función que aplica el cupón
 *   - removeCoupon(): función que remueve el cupón
 *   - coupon: cupón actualmente aplicado (o null)
 *   - discount: monto del descuento calculado
 */

import { useState } from "react";

function CouponInput({ applyCoupon, removeCoupon, coupon, discount }) {
	const [code, setCode] = useState("");
	const [message, setMessage] = useState(null); // { type: "success" | "error", text }

	/**
	 * Intenta aplicar el cupón ingresado.
	 */
	function handleApply(e) {
		e.preventDefault();
		if (!code.trim()) return;

		const result = applyCoupon(code.trim());
		setMessage({
			type: result.success ? "success" : "error",
			text: result.message,
		});

		if (result.success) {
			setCode(""); // Limpiamos el input al aplicar correctamente
		}
	}

	/**
	 * Remueve el cupón y limpia los mensajes.
	 */
	function handleRemove() {
		removeCoupon();
		setMessage(null);
		setCode("");
	}

	return (
		<div className="coupon-input">
			<h4>Cupón de descuento</h4>

			{coupon ? (
				// Si hay un cupón aplicado, mostramos el detalle
				<div className="coupon-applied">
					<div className="coupon-applied-info">
						<span className="coupon-code">{coupon.code}</span>
						<span className="coupon-desc">{coupon.description}</span>
						{discount > 0 && (
							<span className="discount-amount">-${discount.toFixed(2)}</span>
						)}
					</div>
					<button
						type="button"
						className="btn-remove-coupon"
						onClick={handleRemove}
						title="Quitar cupón"
					>
						✕
					</button>
				</div>
			) : (
				// Si no hay cupón, mostramos el input
				<>
					<form className="coupon-input-form" onSubmit={handleApply}>
						<input
							type="text"
							placeholder="Ingresá tu código"
							value={code}
							onChange={(e) => {
								setCode(e.target.value);
								if (message) setMessage(null);
							}}
						/>
						<button
							type="submit"
							className="btn-outline"
							disabled={!code.trim()}
						>
							Aplicar
						</button>
					</form>

					{message && (
						<p className={`coupon-msg ${message.type}`}>{message.text}</p>
					)}

					<div className="coupon-hint">
						<small>Probá: BIENVENIDO10 · REACT15 · MAXDESCUENTO</small>
					</div>
				</>
			)}
		</div>
	);
}

export default CouponInput;
