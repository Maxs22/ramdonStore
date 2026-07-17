/**
 * Validadores de formularios
 * ============================
 * Funciones reutilizables para validar campos de formularios.
 * Cada validador devuelve null si pasa o un string con el error.
 */

/**
 * Valida que un campo requerido tenga valor.
 * @param {*} value - Valor del campo
 * @param {string} fieldName - Nombre visible del campo
 * @returns {string|null}
 */
export function validateRequired(value, fieldName) {
	if (!value || (typeof value === "string" && !value.trim())) {
		return `${fieldName} es obligatorio.`;
	}
	return null;
}

/**
 * Valida formato de email.
 * @param {string} email
 * @returns {string|null}
 */
export function validateEmail(email) {
	if (!email || !email.trim()) return "El correo electrónico es obligatorio.";
	const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if (!re.test(email.trim())) {
		return "Ingresá un correo electrónico válido.";
	}
	return null;
}

/**
 * Valida que la contraseña tenga al menos 6 caracteres.
 * @param {string} password
 * @returns {string|null}
 */
export function validatePassword(password) {
	if (!password) return "La contraseña es obligatoria.";
	if (password.length < 6) {
		return "La contraseña debe tener al menos 6 caracteres.";
	}
	return null;
}

/**
 * Valida que dos contraseñas coincidan.
 * @param {string} password
 * @param {string} confirm
 * @returns {string|null}
 */
export function validateConfirmPassword(password, confirm) {
	if (!confirm) return "Confirmá tu contraseña.";
	if (password !== confirm) return "Las contraseñas no coinciden.";
	return null;
}

/**
 * Valida un número de teléfono (formato argentino básico).
 * @param {string} phone
 * @returns {string|null}
 */
export function validatePhone(phone) {
	if (!phone || !phone.trim()) return "El teléfono es obligatorio.";
	const digits = phone.replace(/\D/g, "");
	if (digits.length < 8 || digits.length > 15) {
		return "Ingresá un número de teléfono válido.";
	}
	return null;
}

/**
 * Valida que un precio sea mayor que cero.
 * @param {number|string} price
 * @returns {string|null}
 */
export function validatePrice(price) {
	const num = Number(price);
	if (isNaN(num) || num <= 0) return "El precio debe ser mayor que 0.";
	return null;
}

/**
 * Valida un formulario completo con reglas.
 * @param {object} formData - Objeto con los valores del formulario
 * @param {object} rules - Objeto con { campo: [validador1, validador2, ...] }
 * @returns {object|null} - Objeto de errores o null si todo ok
 *
 * Ejemplo:
 *   validateForm({ email: "test" }, { email: [validateRequired, validateEmail] })
 *   // → { email: "El correo electrónico es obligatorio." }
 */
export function validateForm(formData, rules) {
	const errors = {};

	for (const [field, validators] of Object.entries(rules)) {
		for (const validator of validators) {
			const error = validator(formData[field]);
			if (error) {
				errors[field] = error;
				break; // Mostramos solo el primer error por campo
			}
		}
	}

	return Object.keys(errors).length > 0 ? errors : null;
}
