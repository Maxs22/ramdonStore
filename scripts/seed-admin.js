/**
 * Script para crear usuario administrador en Firebase
 * =====================================================
 * Uso: node scripts/seed-admin.js
 *
 * Requisitos: las credenciales de Firebase deben estar configuradas
 * en src/services/firebase.js (ya están).
 *
 * Este script:
 * 1. Crea un usuario via Firebase Auth REST API
 * 2. Crea el documento en Firestore con role: "admin"
 */

const API_KEY = "AIzaSyDOeJfFPTcl6dkTGXEGvymtQu0rvJV7CIw";
const PROJECT_ID = "randomstore-c251e";

// Credenciales del admin
const ADMIN_EMAIL = "admin@randomstore.com";
const ADMIN_PASSWORD = "Admin123!";
const ADMIN_NAME = "Admin RandomStore";

async function main() {
	console.log("🚀 Creando usuario administrador...\n");

	// ─── 1. Crear usuario en Firebase Auth ─────────────────
	console.log(`📧 Email: ${ADMIN_EMAIL}`);
	console.log(`🔑 Password: ${ADMIN_PASSWORD}\n`);

	const signUpRes = await fetch(
		`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${API_KEY}`,
		{
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				email: ADMIN_EMAIL,
				password: ADMIN_PASSWORD,
				returnSecureToken: true,
			}),
		},
	);

	const signUpData = await signUpRes.json();

	if (!signUpRes.ok) {
		if (signUpData.error?.message === "EMAIL_EXISTS") {
			console.log("⚠️  El usuario ya existe. Obteniendo token...");

			// Si ya existe, hacemos login para obtener el token
			const loginRes = await fetch(
				`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`,
				{
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						email: ADMIN_EMAIL,
						password: ADMIN_PASSWORD,
						returnSecureToken: true,
					}),
				},
			);

			const loginData = await loginRes.json();
			if (!loginRes.ok) {
				console.error("❌ Error al hacer login:", loginData.error?.message);
				process.exit(1);
			}

			// Actualizar el displayName
			await fetch(
				`https://identitytoolkit.googleapis.com/v1/accounts:update?key=${API_KEY}`,
				{
					method: "POST",
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify({
						idToken: loginData.idToken,
						displayName: ADMIN_NAME,
					}),
				},
			);

			await createFirestoreUser(loginData.localId, loginData.idToken);
			console.log("\n✅ Admin ya existía. Documento en Firestore actualizado.");
			return;
		}

		console.error("❌ Error al crear usuario:", signUpData.error?.message);
		process.exit(1);
	}

	console.log("✅ Usuario creado en Firebase Auth");

	// Actualizar el displayName
	await fetch(
		`https://identitytoolkit.googleapis.com/v1/accounts:update?key=${API_KEY}`,
		{
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				idToken: signUpData.idToken,
				displayName: ADMIN_NAME,
			}),
		},
	);

	// ─── 2. Crear documento en Firestore ────────────────────
	await createFirestoreUser(signUpData.localId, signUpData.idToken);

	console.log("\n✅  Usuario admin creado exitosamente!");
	console.log("─".repeat(40));
	console.log(`   Email:    ${ADMIN_EMAIL}`);
	console.log(`   Password: ${ADMIN_PASSWORD}`);
	console.log(`   Nombre:   ${ADMIN_NAME}`);
	console.log(`   Rol:      admin`);
	console.log("─".repeat(40));
	console.log("\n👉 Usá estas credenciales para ingresar al panel Admin");
}

async function createFirestoreUser(uid, idToken) {
	// Crear el documento en Firestore usando REST API
	const firestoreRes = await fetch(
		`https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/usuarios?documentId=${uid}`,
		{
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${idToken}`,
			},
			body: JSON.stringify({
				fields: {
					displayName: { stringValue: ADMIN_NAME },
					email: { stringValue: ADMIN_EMAIL },
					role: { stringValue: "admin" },
					createdAt: { timestampValue: new Date().toISOString() },
				},
			}),
		},
	);

	if (!firestoreRes.ok) {
		const err = await firestoreRes.json();
		console.error(
			"⚠️  Error al crear documento en Firestore:",
			err.error?.message,
		);
		console.log(
			"   El usuario de Auth se creó igual. Podés asignarle rol manualmente.",
		);
		return;
	}

	console.log("✅ Documento en Firestore creado con role: admin");
}

main().catch(console.error);
