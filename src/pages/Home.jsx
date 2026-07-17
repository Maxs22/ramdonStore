/**
 * Home — Página principal
 * ========================
 * Hero section con llamado a la acción y productos destacados.
 * Muestra las categorías disponibles y enlaces rápidos.
 */

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getProducts } from "../services/productsService";

function Home() {
	const [featured, setFeatured] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		// Cargamos productos y tomamos los primeros 4 como destacados
		getProducts()
			.then((data) => setFeatured(data.slice(0, 4)))
			.catch(() => setFeatured([]))
			.finally(() => setLoading(false));
	}, []);

	return (
		<section className="page-container">
			{/* ─── Hero ─────────────────────────── */}
			<div className="hero">
				<div className="hero-content">
					<h1 className="hero-title">RandomStore</h1>
					<p className="hero-subtitle">
						Todo lo que necesitás, al mejor precio. Descubrí nuestra colección
						con los mejores productos seleccionados para vos.
					</p>
					<div className="hero-buttons">
						<Link to="/shop" className="btn-primary btn-lg">
							Ver productos
						</Link>
						<Link to="/register" className="btn-outline btn-lg">
							Crear cuenta
						</Link>
					</div>
				</div>
			</div>

			{/* ─── Categorías ───────────────────── */}
			<section className="home-section">
				<h2>Categorías</h2>
				<div className="category-grid">
					{[
						{ key: "electronics", label: "Electrónica", emoji: "⚡" },
						{ key: "jewelery", label: "Joyería", emoji: "💎" },
						{ key: "men's clothing", label: "Ropa Masculina", emoji: "👔" },
						{ key: "women's clothing", label: "Ropa Femenina", emoji: "👗" },
					].map((cat) => (
						<Link
							to={`/shop/${cat.key}`}
							key={cat.key}
							className="category-card"
						>
							<span className="category-emoji">{cat.emoji}</span>
							<span className="category-label">{cat.label}</span>
						</Link>
					))}
				</div>
			</section>

			{/* ─── Destacados ───────────────────── */}
			<section className="home-section">
				<div className="section-header">
					<h2>Productos destacados</h2>
					<Link to="/shop" className="btn-outline btn-sm">
						Ver todos
					</Link>
				</div>

				{loading ? (
					<div className="spinner" />
				) : (
					<div className="product-grid">
						{featured.map((product) => (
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
				)}
			</section>
		</section>
	);
}

export default Home;
