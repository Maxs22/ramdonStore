/**
 * Shop — Catálogo de productos
 * =============================
 * Lista todos los productos con filtro opcional por categoría.
 * Recibe categoryId desde la URL para filtrar.
 * Soporta carga desde Firestore con fallback a FakeStore API.
 */

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProducts } from "../services/productsService";

function Shop() {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const { categoryId } = useParams();

	useEffect(() => {
		// Mostramos loading al cambiar de categoría (patrón estándar React)
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setLoading(true);
		setError(null);

		getProducts(categoryId)
			.then((data) => setProducts(data))
			.catch((err) => {
				console.error("Error al cargar productos:", err);
				setError(
					"No se pudieron cargar los productos. Intentá de nuevo más tarde.",
				);
				setProducts([]);
			})
			.finally(() => setLoading(false));
	}, [categoryId]);

	// Título según la categoría
	const pageTitle = categoryId
		? `Categoría: ${categoryId.charAt(0).toUpperCase() + categoryId.slice(1)}`
		: "Todos los productos";

	if (loading) {
		return (
			<section className="page-container catalog">
				<h2>{pageTitle}</h2>
				<div className="spinner" />
			</section>
		);
	}

	if (error) {
		return (
			<section className="page-container catalog">
				<h2>{pageTitle}</h2>
				<p className="error-message">{error}</p>
				<button
					className="btn-primary"
					onClick={() => window.location.reload()}
				>
					Reintentar
				</button>
			</section>
		);
	}

	if (!products.length) {
		return (
			<section className="page-container catalog">
				<h2>{pageTitle}</h2>
				<p className="empty">No se encontraron productos en esta categoría.</p>
				<Link to="/shop" className="btn-primary">
					Ver todos los productos
				</Link>
			</section>
		);
	}

	return (
		<section className="page-container catalog">
			<h2>{pageTitle}</h2>
			<div className="product-grid">
				{products.map((product) => (
					<Link
						to={`/product/${product.id}`}
						key={product.id}
						className="product-card"
					>
						<div className="product-card-img">
							<img src={product.image} alt={product.title} />
						</div>
						<div className="product-card-body">
							<span className="product-category">{product.category}</span>
							<h3>{product.title}</h3>
							<p className="product-price">
								${Number(product.price).toFixed(2)}
							</p>
						</div>
					</Link>
				))}
			</div>
		</section>
	);
}

export default Shop;
