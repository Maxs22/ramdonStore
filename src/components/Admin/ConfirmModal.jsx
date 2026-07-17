/**
 * ConfirmModal — Modal de confirmación para acciones destructivas
 * =================================================================
 * Mejora la UX al eliminar productos, mostrando un modal
 * antes de ejecutar la acción.
 *
 * Props:
 *   - isOpen: booleano que controla visibilidad
 *   - title: título del modal
 *   - message: mensaje de confirmación
 *   - onConfirm(): callback al confirmar
 *   - onCancel(): callback al cancelar
 *   - confirmText: texto del botón de confirmación (default: "Eliminar")
 *   - loading: muestra loading en el botón de confirmación
 */

function ConfirmModal({
	isOpen,
	title = "Confirmar acción",
	message = "¿Estás seguro de que querés continuar?",
	onConfirm,
	onCancel,
	confirmText = "Eliminar",
	loading = false,
}) {
	if (!isOpen) return null;

	return (
		<div className="modal-overlay" onClick={onCancel}>
			<div className="modal-content" onClick={(e) => e.stopPropagation()}>
				<h3 className="modal-title">{title}</h3>
				<p className="modal-message">{message}</p>
				<div className="modal-actions">
					<button className="btn-danger" onClick={onConfirm} disabled={loading}>
						{loading ? "Eliminando..." : confirmText}
					</button>
					<button
						className="btn-secondary"
						onClick={onCancel}
						disabled={loading}
					>
						Cancelar
					</button>
				</div>
			</div>
		</div>
	);
}

export default ConfirmModal;
