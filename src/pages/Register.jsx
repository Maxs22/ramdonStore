/**
 * Register — Página de registro
 * ===============================
 * Renderiza el formulario de registro.
 * Redirige al home si el usuario ya está autenticado.
 */

import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import RegisterForm from "../components/Auth/RegisterForm";

function Register() {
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
			<RegisterForm onSuccess={() => navigate("/")} />
			<p className="auth-link">
				¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
			</p>
		</section>
	);
}

export default Register;
