/**
 * Profile — Perfil del usuario
 * ==============================
 * Ruta protegida. Muestra los datos del usuario y su
 * historial de pedidos obtenido desde Firestore.
 */

import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getUserOrders } from "../services/firestoreService";

function Profile() {
	const { user, logout } = useAuth();
	const [orders, setOrders] = useState([]);
	const [loadingOrders, setLoadingOrders] = useState(true);

	useEffect(() => {
		if (!user) return;

		// Cargamos el historial de pedidos del usuario
		getUserOrders(user.uid)
			.then((data) => setOrders(data))
			.catch((err) => {
				console.error("Error al cargar pedidos:", err);
				setOrders([]);
			})
			.finally(() => setLoadingOrders(false));
	}, [user]);

	// Obtenemos la inicial del nombre para el avatar
	const initial =
		user?.displayName?.charAt(0)?.toUpperCase() ||
		user?.email?.charAt(0)?.toUpperCase() ||
		"?";

	return (
		<section className="page-container profile-page">
			{/* ─── Header del perfil ────────────── */}
			<div className="profile-header">
				<div className="profile-avatar">{initial}</div>
				<div className="profile-info">
					<h2>{user?.displayName || "Usuario"}</h2>
					<p className="profile-email">{user?.email}</p>
					<p className="profile-since">
						Miembro desde:{" "}
						{user?.metadata?.creationTime
							? new Date(user.metadata.creationTime).toLocaleDateString(
									"es-AR",
									{
										year: "numeric",
										month: "long",
										day: "numeric",
									},
								)
							: "—"}
					</p>
				</div>
				<button className="btn-secondary" onClick={logout}>
					Cerrar sesión
				</button>
			</div>

			{/* ─── Historial de pedidos ─────────── */}
			<div className="profile-orders">
				<h3>Mis pedidos</h3>

				{loadingOrders ? (
					<div className="spinner" />
				) : orders.length === 0 ? (
					<div className="orders-empty">
						<p>Todavía no realizaste ninguna compra.</p>
						<a href="/shop" className="btn-primary">
							Ver productos
						</a>
					</div>
				) : (
					<div className="orders-list">
						{orders.map((order) => (
							<div key={order.id} className="order-card">
								<div className="order-card-header">
									<div className="order-meta">
										<span className="order-id">#{order.id.slice(0, 8)}...</span>
										<span className="order-date">
											{order.fecha?.toDate
												? order.fecha.toDate().toLocaleDateString("es-AR", {
														year: "numeric",
														month: "short",
														day: "numeric",
														hour: "2-digit",
														minute: "2-digit",
													})
												: "Fecha no disponible"}
										</span>
									</div>
									<span className="order-status">
										{order.estado || "confirmado"}
									</span>
								</div>

								<div className="order-items">
									{order.items?.map((item) => (
										<div key={item.id} className="order-item">
											<span className="order-item-title">{item.title}</span>
											<span className="order-item-qty">
												{item.quantity} x ${Number(item.price).toFixed(2)}
											</span>
										</div>
									))}
								</div>

								<div className="order-total">
									<span>Total:</span>
									<strong>${Number(order.total)?.toFixed(2) || "—"}</strong>
								</div>

								{order.couponCode && (
									<div className="order-coupon">
										Cupón aplicado: <strong>{order.couponCode}</strong>
									</div>
								)}
							</div>
						))}
					</div>
				)}
			</div>
		</section>
	);
}

export default Profile;
