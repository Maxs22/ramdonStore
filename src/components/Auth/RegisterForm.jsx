/**
 * RegisterForm — Formulario de registro
 * ======================================
 * Formulario controlado con validación completa que usa Firebase Auth.
 * Crea el usuario y su documento en Firestore al registrarse.
 */

import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import {
	validateRequired,
	validateEmail,
	validatePassword,
	validateConfirmPassword,
} from "../../utils/validators";

function RegisterForm({ onSuccess }) {
	const { register } = useAuth();

	const [form, setForm] = useState({
		displayName: "",
		email: "",
		password: "",
		confirmPassword: "",
	});
	const [errors, setErrors] = useState({});
	const [loading, setLoading] = useState(false);
	const [submitError, setSubmitError] = useState("");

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
		if (submitError) setSubmitError("");
	}

	async function handleSubmit(e) {
		e.preventDefault();

		// Validación completa
		const newErrors = {};
		const nameError = validateRequired(form.displayName, "El nombre");
		const emailError = validateEmail(form.email);
		const passError = validatePassword(form.password);
		const confirmError = validateConfirmPassword(
			form.password,
			form.confirmPassword,
		);

		if (nameError) newErrors.displayName = nameError;
		if (emailError) newErrors.email = emailError;
		if (passError) newErrors.password = passError;
		if (confirmError) newErrors.confirmPassword = confirmError;

		if (Object.keys(newErrors).length > 0) {
			setErrors(newErrors);
			return;
		}

		setLoading(true);
		setSubmitError("");

		try {
			await register(form.email, form.password, form.displayName.trim());
			if (onSuccess) onSuccess();
		} catch (error) {
			setSubmitError(error.message);
		} finally {
			setLoading(false);
		}
	}

	return (
		<form className="auth-form" onSubmit={handleSubmit} noValidate>
			<h2>Crear cuenta</h2>

			{submitError && <p className="auth-error">{submitError}</p>}

			{/* Nombre */}
			<label className="field">
				<span>Nombre completo</span>
				<input
					type="text"
					name="displayName"
					placeholder="Juan Pérez"
					value={form.displayName}
					onChange={handleChange}
					className={errors.displayName ? "field-error" : ""}
					autoComplete="name"
				/>
				{errors.displayName && (
					<span className="field-msg error">{errors.displayName}</span>
				)}
			</label>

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
					placeholder="Mínimo 6 caracteres"
					value={form.password}
					onChange={handleChange}
					className={errors.password ? "field-error" : ""}
					autoComplete="new-password"
				/>
				{errors.password && (
					<span className="field-msg error">{errors.password}</span>
				)}
			</label>

			{/* Confirmar password */}
			<label className="field">
				<span>Confirmar contraseña</span>
				<input
					type="password"
					name="confirmPassword"
					placeholder="Repetí la contraseña"
					value={form.confirmPassword}
					onChange={handleChange}
					className={errors.confirmPassword ? "field-error" : ""}
					autoComplete="new-password"
				/>
				{errors.confirmPassword && (
					<span className="field-msg error">{errors.confirmPassword}</span>
				)}
			</label>

			<button
				type="submit"
				className="btn-primary btn-submit"
				disabled={loading}
			>
				{loading ? "Creando cuenta..." : "Crear cuenta"}
			</button>
		</form>
	);
}

export default RegisterForm;
