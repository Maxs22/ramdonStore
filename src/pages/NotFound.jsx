/**
 * NotFound — Página 404
 * ======================
 * Se muestra cuando la ruta no existe.
 */

import { Link } from "react-router-dom";

function NotFound() {
	return (
		<section className="page-container not-found">
			<h1>404</h1>
			<p>La página que buscás no existe.</p>
			<Link to="/" className="btn-primary">
				Volver al inicio
			</Link>
		</section>
	);
}

export default NotFound;
