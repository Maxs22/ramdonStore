/**
 * AdminProducts — Administración de productos (CRUD)
 * ====================================================
 * Panel de administración que permite:
 *   - Listar productos existentes (desde Firestore con fallback)
 *   - Crear nuevos productos (formulario controlado)
 *   - Editar productos existentes
 *   - Eliminar productos con confirmación modal
 *
 * Ruta protegida — requiere autenticación.
 */

import { useEffect, useState } from "react";
import { getProducts } from "../services/productsService";
import {
	createProduct,
	updateProduct,
	deleteProduct,
} from "../services/firestoreService";
import ProductForm from "../components/Admin/ProductForm";
import ConfirmModal from "../components/Admin/ConfirmModal";

function AdminProducts() {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	// Estado del formulario (modo creación/edición)
	const [showForm, setShowForm] = useState(false);
	const [editingProduct, setEditingProduct] = useState(null); // null = nuevo producto

	// Estado del modal de confirmación
	const [deleteTarget, setDeleteTarget] = useState(null); // producto a eliminar
	const [deleting, setDeleting] = useState(false);

	// Feedback
	const [feedback, setFeedback] = useState(null); // { type, text }

	/**
	 * Carga la lista de productos desde el servicio.
	 */
	function loadProducts() {
		setLoading(true);
		setError(null);
		getProducts()
			.then((data) => setProducts(data))
			.catch((err) => {
				console.error("Error al cargar productos:", err);
				setError("No se pudieron cargar los productos.");
			})
			.finally(() => setLoading(false));
	}

	useEffect(() => {
		// Data fetching on mount — patrón estándar
		// eslint-disable-next-line react-hooks/set-state-in-effect
		loadProducts();
	}, []);

	/**
	 * Muestra feedback temporal.
	 */
	function showFeedback(type, text) {
		setFeedback({ type, text });
		setTimeout(() => setFeedback(null), 4000);
	}

	/**
	 * Crea o actualiza un producto.
	 */
	async function handleSave(productData) {
		try {
			if (editingProduct) {
				// Modo edición
				await updateProduct(editingProduct.id, productData);
				showFeedback("success", "Producto actualizado correctamente.");
			} else {
				// Modo creación
				await createProduct(productData);
				showFeedback("success", "Producto creado correctamente.");
			}

			// Cerramos el formulario y recargamos
			setShowForm(false);
			setEditingProduct(null);
			loadProducts();
		} catch (err) {
			console.error("Error al guardar producto:", err);
			showFeedback("error", "Error al guardar el producto.");
		}
	}

	/**
	 * Edita un producto (abre el formulario con los datos cargados).
	 */
	function handleEdit(product) {
		setEditingProduct(product);
		setShowForm(true);
	}

	/**
	 * Cancela la edición/creación.
	 */
	function handleCancelForm() {
		setShowForm(false);
		setEditingProduct(null);
	}

	/**
	 * Confirma la eliminación de un producto.
	 */
	async function handleConfirmDelete() {
		if (!deleteTarget) return;

		setDeleting(true);
		try {
			await deleteProduct(deleteTarget.id);
			showFeedback("success", "Producto eliminado correctamente.");
			setDeleteTarget(null);
			loadProducts();
		} catch (err) {
			console.error("Error al eliminar producto:", err);
			showFeedback("error", "Error al eliminar el producto.");
		} finally {
			setDeleting(false);
		}
	}

	return (
		<section className="page-container admin-page">
			<div className="admin-header">
				<h2>Administración de productos</h2>
				{!showForm && (
					<button
						className="btn-primary"
						onClick={() => {
							setEditingProduct(null);
							setShowForm(true);
						}}
					>
						+ Nuevo producto
					</button>
				)}
			</div>

			{/* Feedback */}
			{feedback && (
				<div className={`admin-feedback admin-feedback-${feedback.type}`}>
					{feedback.text}
				</div>
			)}

			{/* ─── Formulario (crear/editar) ─────── */}
			{showForm && (
				<div className="admin-form-container">
					<ProductForm
						key={editingProduct?.id || "new"}
						product={editingProduct}
						onSubmit={handleSave}
						onCancel={handleCancelForm}
					/>
				</div>
			)}

			{/* ─── Estado de carga ───────────────── */}
			{loading && <div className="spinner" />}

			{/* ─── Error ─────────────────────────── */}
			{error && !loading && (
				<div className="admin-error">
					<p>{error}</p>
					<button className="btn-primary" onClick={loadProducts}>
						Reintentar
					</button>
				</div>
			)}

			{/* ─── Tabla de productos ────────────── */}
			{!loading && !error && (
				<div className="admin-table-wrapper">
					{products.length === 0 ? (
						<div className="admin-empty">
							<p>No hay productos todavía.</p>
							<p>Cargá productos desde FakeStore API o crealos manualmente.</p>
							<button
								className="btn-outline"
								onClick={() => {
									setEditingProduct(null);
									setShowForm(true);
								}}
							>
								Crear primer producto
							</button>
						</div>
					) : (
						<table className="admin-table">
							<thead>
								<tr>
									<th>Imagen</th>
									<th>Nombre</th>
									<th>Precio</th>
									<th>Categoría</th>
									<th>Stock</th>
									<th>Acciones</th>
								</tr>
							</thead>
							<tbody>
								{products.map((product) => (
									<tr key={product.id}>
										<td className="admin-table-img">
											<img src={product.image} alt={product.title} />
										</td>
										<td className="admin-table-title">{product.title}</td>
										<td>${Number(product.price).toFixed(2)}</td>
										<td>
											<span className="product-category">
												{product.category}
											</span>
										</td>
										<td>{product.stock ?? "—"}</td>
										<td className="admin-table-actions">
											<button
												className="btn-outline btn-sm"
												onClick={() => handleEdit(product)}
											>
												Editar
											</button>
											<button
												className="btn-danger btn-sm"
												onClick={() => setDeleteTarget(product)}
											>
												Eliminar
											</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					)}
				</div>
			)}

			{/* ─── Modal de confirmación ─────────── */}
			<ConfirmModal
				isOpen={Boolean(deleteTarget)}
				title="Eliminar producto"
				message={
					deleteTarget
						? `¿Estás seguro de que querés eliminar "${deleteTarget.title}"? Esta acción no se puede deshacer.`
						: ""
				}
				onConfirm={handleConfirmDelete}
				onCancel={() => setDeleteTarget(null)}
				loading={deleting}
			/>
		</section>
	);
}

export default AdminProducts;
