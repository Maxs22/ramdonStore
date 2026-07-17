/**
 * LoginForm — Formulario de inicio de sesión
 * ============================================
 * Formulario controlado con validación que usa Firebase Auth.
 * Muestra errores debajo del formulario.
 */

import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { validateEmail, validatePassword } from "../../utils/validators";

function LoginForm({ onSuccess }) {
	const { login } = useAuth();

	const [form, setForm] = useState({ email: "", password: "" });
	const [errors, setErrors] = useState({});
	const [loading, setLoading] = useState(false);
	const [submitError, setSubmitError] = useState("");

	/**
	 * Actualiza el estado del formulario al escribir.
	 */
	function handleChange(e) {
		const { name, value } = e.target;
		setForm((prev) => ({ ...prev, [name]: value }));

		// Limpiamos el error del campo cuando el usuario empieza a escribir
		if (errors[name]) {
			setErrors((prev) => {
				const copy = { ...prev };
				delete copy[name];
				return copy;
			});
		}
		if (submitError) setSubmitError("");
	}

	/**
	 * Valida y envía el formulario.
	 */
	async function handleSubmit(e) {
		e.preventDefault();

		// Validación
		const newErrors = {};
		const emailError = validateEmail(form.email);
		const passError = validatePassword(form.password);

		if (emailError) newErrors.email = emailError;
		if (passError) newErrors.password = passError;

		if (Object.keys(newErrors).length > 0) {
			setErrors(newErrors);
			return;
		}

		// Intentar login
		setLoading(true);
		setSubmitError("");

		try {
			await login(form.email, form.password);
			if (onSuccess) onSuccess();
		} catch (error) {
			setSubmitError(error.message);
		} finally {
			setLoading(false);
		}
	}

	return (
		<form className="auth-form" onSubmit={handleSubmit} noValidate>
			<h2>Iniciar sesión</h2>

			{/* Error general del servidor */}
			{submitError && <p className="auth-error">{submitError}</p>}

			{/* Email */}
			<label className="field">
				<span>Correo electrónico</span>
				<input
					type="email"
					name="email"
					placeholder="tu@email.com"
					value={form.email}
					onChange={handleChange}
					className={errors.email ? "field-error" : ""}
					autoComplete="email"
				/>
				{errors.email && (
					<span className="field-msg error">{errors.email}</span>
				)}
			</label>

			{/* Password */}
			<label className="field">
				<span>Contraseña</span>
				<input
					type="password"
					name="password"
					placeholder="••••••••"
					value={form.password}
					onChange={handleChange}
					className={errors.password ? "field-error" : ""}
					autoComplete="current-password"
				/>
				{errors.password && (
					<span className="field-msg error">{errors.password}</span>
				)}
			</label>

			{/* Submit */}
			<button
				type="submit"
				className="btn-primary btn-submit"
				disabled={loading}
			>
				{loading ? "Ingresando..." : "Ingresar"}
			</button>
		</form>
	);
}

export default LoginForm;
