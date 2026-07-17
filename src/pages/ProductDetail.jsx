/**
 * ProductDetail — Detalle de producto
 * =====================================
 * Muestra la información completa de un producto y permite
 * agregarlo al carrito con una cantidad seleccionada.
 */

import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/productsService";
import { useCart } from "../context/CartContext";
import ItemCount from "../components/ItemCount/ItemCount";

function ProductDetail() {
	const [product, setProduct] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [added, setAdded] = useState(false);
	const { itemId } = useParams();
	const { addItem } = useCart();

	useEffect(() => {
		// Patrón estándar para data fetching con loading state
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setLoading(true);
		setAdded(false);
		setError(null);

		getProductById(itemId)
			.then((data) => {
				if (!data) {
					setError("Producto no encontrado.");
				} else {
					setProduct(data);
				}
			})
			.catch(() => {
				setError("Error al cargar el producto.");
			})
			.finally(() => setLoading(false));
	}, [itemId]);

	/**
	 * Agrega el producto al carrito con la cantidad seleccionada.
	 */
	function handleAdd(quantity) {
		if (product) {
			addItem(
				{
					id: product.id,
					title: product.title,
					price: product.price,
					image: product.image,
					category: product.category,
				},
				quantity,
			);
			setAdded(true);
		}
	}

	if (loading) {
		return (
			<section className="page-container detail">
				<div className="spinner" />
			</section>
		);
	}

	if (error || !product) {
		return (
			<section className="page-container detail">
				<p className="empty">{error || "Producto no encontrado."}</p>
				<Link to="/shop" className="btn-primary">
					Volver al catálogo
				</Link>
			</section>
		);
	}

	return (
		<section className="page-container detail">
			<div className="detail-layout">
				{/* Imagen del producto */}
				<div className="detail-img">
					<img src={product.image} alt={product.title} />
				</div>

				{/* Información */}
				<div className="detail-info">
					<span className="product-category">{product.category}</span>
					<h2>{product.title}</h2>
					<p className="detail-description">{product.description}</p>

					{/* Rating */}
					{product.rating && (
						<div className="detail-rating">
							<span className="stars">
								{"★".repeat(Math.round(product.rating?.rate || 0))}
								{"☆".repeat(5 - Math.round(product.rating?.rate || 0))}
							</span>
							<span className="rating-count">
								{product.rating?.rate?.toFixed(1) || "0.0"} (
								{product.rating?.count || 0} opiniones)
							</span>
						</div>
					)}

					{/* Precio */}
					<p className="product-price detail-price">
						${Number(product.price).toFixed(2)}
					</p>

					{/* Stock */}
					{product.stock !== undefined && (
						<p className="stock-info">
							{product.stock > 0
								? `${product.stock} unidades disponibles`
								: "Sin stock"}
						</p>
					)}

					{/* Agregar al carrito */}
					{added ? (
						<div className="added-actions">
							<p className="added-msg">✓ Producto agregado al carrito</p>
							<Link to="/cart" className="btn-primary">
								Ir al carrito
							</Link>
							<button className="btn-outline" onClick={() => setAdded(false)}>
								Seguir comprando
							</button>
						</div>
					) : (
						<ItemCount stock={product.stock ?? 10} onAdd={handleAdd} />
					)}
				</div>
			</div>
		</section>
	);
}

export default ProductDetail;
