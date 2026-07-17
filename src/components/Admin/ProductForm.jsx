/**
 * ProductForm — Formulario para crear/editar productos
 * ======================================================
 * Formulario controlado con validaciones:
 *   - Nombre obligatorio
 *   - Precio mayor a 0
 *   - Descripción obligatoria
 *   - Categoría requerida
 *   - Stock mínimo 0
 *
 * Props:
 *   - product: producto a editar (null si es nuevo)
 *   - onSubmit(productData): callback con los datos del formulario
 *   - onCancel(): callback para cancelar
 */

import { useState } from "react";
import { validateRequired, validatePrice } from "../../utils/validators";

// Categorías disponibles para productos
const CATEGORIES = [
	"electronics",
	"jewelery",
	"men's clothing",
	"women's clothing",
];

/**
 * Inicializa el estado del formulario desde un producto (o valores vacíos).
 * NOTA: El padre debe usar key={product?.id || 'new'} para forzar remontaje
 * cuando cambie el producto a editar.
 */
function getInitialForm(product) {
	return {
		title: product?.title || "",
		price: product?.price ? String(product.price) : "",
		description: product?.description || "",
		category: product?.category || "electronics",
		image: product?.image || "",
		stock: product?.stock ?? 10,
	};
}

function ProductForm({ product = null, onSubmit, onCancel }) {
	const isEditing = Boolean(product);

	// Estado del formulario — inicializado directamente desde el producto
	const [form, setForm] = useState(() => getInitialForm(product));
	const [errors, setErrors] = useState({});
	const [submitting, setSubmitting] = useState(false);

	/**
	 * Actualiza el formulario al escribir y limpia errores.
	 */
	function handleChange(e) {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));

		if (errors[name]) {
			setErrors((prev) => {
				const copy = { ...prev };
				delete copy[name];
				return copy;
			});
		}
	}

	/**
	 * Valida y envía el formulario.
	 */
	function handleSubmit(e) {
		e.preventDefault();

		// Validación
		const newErrors = {};
		const titleError = validateRequired(form.title, "El nombre");
		const priceError = validatePrice(form.price);
		const descError = validateRequired(form.description, "La descripción");

		if (titleError) newErrors.title = titleError;
		if (priceError) newErrors.price = priceError;
		if (descError) newErrors.description = descError;

		if (!form.category) newErrors.category = "Seleccioná una categoría.";

		if (Object.keys(newErrors).length > 0) {
			setErrors(newErrors);
			return;
		}

		setSubmitting(true);
		onSubmit({
			title: form.title.trim(),
			price: Number(form.price),
			description: form.description.trim(),
			category: form.category,
			image: form.image.trim() || "https://via.placeholder.com/300",
			stock: Number(form.stock) || 0,
		});
		setSubmitting(false);
	}

	return (
		<form className="product-form" onSubmit={handleSubmit} noValidate>
			<h3>{isEditing ? "Editar producto" : "Nuevo producto"}</h3>

			{/* Nombre */}
			<label className="field">
				<span>Nombre del producto *</span>
				<input
					type="text"
					name="title"
					placeholder="Ej: Smartphone X200"
					value={form.title}
					onChange={handleChange}
					className={errors.title ? "field-error" : ""}
				/>
				{errors.title && (
					<span className="field-msg error">{errors.title}</span>
				)}
			</label>

			{/* Precio */}
			<label className="field">
				<span>Precio *</span>
				<input
					type="number"
					name="price"
					placeholder="99.99"
					step="0.01"
					min="0.01"
					value={form.price}
					onChange={handleChange}
					className={errors.price ? "field-error" : ""}
				/>
				{errors.price && (
					<span className="field-msg error">{errors.price}</span>
				)}
			</label>

			{/* Categoría */}
			<label className="field">
				<span>Categoría *</span>
				<select
					name="category"
					value={form.category}
					onChange={handleChange}
					className={errors.category ? "field-error" : ""}
				>
					{CATEGORIES.map((cat) => (
						<option key={cat} value={cat}>
							{cat.charAt(0).toUpperCase() + cat.slice(1)}
						</option>
					))}
				</select>
				{errors.category && (
					<span className="field-msg error">{errors.category}</span>
				)}
			</label>

			{/* Descripción */}
			<label className="field">
				<span>Descripción *</span>
				<textarea
					name="description"
					placeholder="Descripción del producto..."
					rows={4}
					value={form.description}
					onChange={handleChange}
					className={errors.description ? "field-error" : ""}
				/>
				{errors.description && (
					<span className="field-msg error">{errors.description}</span>
				)}
			</label>

			{/* Imagen (URL) */}
			<label className="field">
				<span>URL de la imagen</span>
				<input
					type="url"
					name="image"
					placeholder="https://ejemplo.com/imagen.jpg"
					value={form.image}
					onChange={handleChange}
				/>
				<span className="field-hint">
					Si no se ingresa, se usará una imagen por defecto.
				</span>
			</label>

			{/* Stock */}
			<label className="field">
				<span>Stock</span>
				<input
					type="number"
					name="stock"
					min="0"
					value={form.stock}
					onChange={handleChange}
				/>
			</label>

			{/* Botones */}
			<div className="product-form-actions">
				<button type="submit" className="btn-primary" disabled={submitting}>
					{submitting
						? "Guardando..."
						: isEditing
							? "Actualizar producto"
							: "Crear producto"}
				</button>
				{onCancel && (
					<button type="button" className="btn-secondary" onClick={onCancel}>
						Cancelar
					</button>
				)}
			</div>
		</form>
	);
}

export default ProductForm;
