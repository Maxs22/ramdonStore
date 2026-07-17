/**
 * Cart — Página del carrito de compras
 * ======================================
 * Muestra todos los productos en el carrito con opciones
 * para eliminar, aplicar cupones y proceder al checkout.
 */

import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CouponInput from "../components/CouponInput/CouponInput";

function Cart() {
	const {
		cart,
		removeItem,
		clearCart,
		totalItems,
		subtotal,
		discount,
		totalPrice,
		applyCoupon,
		removeCoupon,
		coupon,
	} = useCart();

	// Carrito vacío
	if (!totalItems) {
		return (
			<section className="page-container cart-page">
				<h2>Tu carrito</h2>
				<div className="cart-empty">
					<p>No hay productos en tu carrito.</p>
					<Link to="/shop" className="btn-primary">
						Ir al catálogo
					</Link>
				</div>
			</section>
		);
	}

	return (
		<section className="page-container cart-page">
			<div className="cart-header">
				<h2>
					Tu carrito ({totalItems} {totalItems === 1 ? "producto" : "productos"}
					)
				</h2>
				<button className="btn-secondary btn-sm" onClick={clearCart}>
					Vaciar carrito
				</button>
			</div>

			<div className="cart-layout">
				{/* ─── Lista de productos ──────────── */}
				<div className="cart-items">
					{cart.map(({ item, quantity }) => (
						<div key={item.id} className="cart-item">
							<Link to={`/product/${item.id}`} className="cart-item-img">
								<img src={item.image} alt={item.title} />
							</Link>

							<div className="cart-item-info">
								<Link to={`/product/${item.id}`} className="cart-item-title">
									{item.title}
								</Link>
								<p className="cart-item-price">
									${Number(item.price).toFixed(2)} c/u
								</p>
							</div>

							<div className="cart-item-qty">
								<span>Cant: {quantity}</span>
								<p className="cart-item-subtotal">
									${(item.price * quantity).toFixed(2)}
								</p>
							</div>

							<button
								className="btn-remove"
								onClick={() => removeItem(item.id)}
								title="Eliminar producto"
							>
								✕
							</button>
						</div>
					))}
				</div>

				{/* ─── Resumen ─────────────────────── */}
				<aside className="cart-summary">
					<h3>Resumen</h3>

					<div className="cart-summary-rows">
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

					{/* Cupón de descuento */}
					<CouponInput
						applyCoupon={applyCoupon}
						removeCoupon={removeCoupon}
						coupon={coupon}
						discount={discount}
					/>

					<Link to="/checkout" className="btn-primary btn-submit">
						Ir a pagar
					</Link>
				</aside>
			</div>
		</section>
	);
}

export default Cart;
