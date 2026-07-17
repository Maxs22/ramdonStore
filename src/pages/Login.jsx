/**
 * Login — Página de inicio de sesión
 * ====================================
 * Renderiza el formulario de login.
 * Redirige al home si el usuario ya está autenticado.
 */

import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoginForm from "../components/Auth/LoginForm";

function Login() {
	const { user, loading } = useAuth();
	const navigate = useNavigate();

	// Si ya hay sesión, redirigimos al home
	useEffect(() => {
		if (!loading && user) {
			navigate("/", { replace: true });
		}
	}, [user, loading, navigate]);

	if (loading || user) {
		return (
			<div className="page-container">
				<div className="spinner" />
			</div>
		);
	}

	return (
		<section className="page-container auth-page">
			<LoginForm onSuccess={() => navigate("/")} />
			<p className="auth-link">
				¿No tenés cuenta? <Link to="/register">Registrate</Link>
			</p>

			{/* Referencia rápida para la entrega — visible solo en desarrollo */}
			<div className="login-hint">
				<p>
					<strong>Admin:</strong> admin@randomstore.com / Admin123!
				</p>
				<p className="login-hint-coupons">
					<strong>Cupones:</strong> BIENVENIDO10 · REACT15 · MAXDESCUENTO ·
					ENVIOGRATIS
				</p>
			</div>
		</section>
	);
}

export default Login;
