/**
 * ProtectedRoute — Ruta protegida
 * =================================
 * Solo permite el acceso a usuarios autenticados.
 * Si el usuario no está logueado, redirige a /login.
 * Mientras se verifica el estado de auth, muestra un spinner.
 *
 * Uso:
 *   <Route element={<ProtectedRoute />}>
 *     <Route path="/profile" element={<Profile />} />
 *   </Route>
 */

import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function ProtectedRoute() {
	const { user, loading } = useAuth();

	// Mientras Firebase verifica la sesión, mostramos un spinner
	if (loading) {
		return (
			<div className="page-container">
				<div className="spinner" />
			</div>
		);
	}

	// Si no hay usuario, redirigimos al login
	if (!user) {
		return <Navigate to="/login" replace />;
	}

	// Hay usuario, renderizamos la ruta hija
	return <Outlet />;
}

export default ProtectedRoute;
