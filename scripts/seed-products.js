/**
 * Script para importar productos de FakeStore API a Firestore
 * =============================================================
 * Uso: node scripts/seed-products.js
 *
 * Toma los 20 productos de la FakeStore API y los crea
 * en la colección "productos" de Firestore.
 */

const API_KEY = "AIzaSyDOeJfFPTcl6dkTGXEGvymtQu0rvJV7CIw";

async function main() {
	console.log("🚀 Importando productos de FakeStore a Firestore...\n");

	// 1. Obtener productos de FakeStore
	const res = await fetch("https://fakestoreapi.com/products");
	if (!res.ok) {
		console.error("❌ Error al obtener productos de FakeStore");
		process.exit(1);
	}
	const products = await res.json();
	console.log(`📦 ${products.length} productos obtenidos de FakeStore\n`);

	// 2. Login como admin para obtener token de Firestore
	const loginRes = await fetch(
		`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${API_KEY}`,
		{
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				email: "admin@randomstore.com",
				password: "Admin123!",
				returnSecureToken: true,
			}),
		},
	);
	const loginData = await loginRes.json();
	if (!loginRes.ok) {
		console.error("❌ Error al autenticar admin:", loginData.error?.message);
		console.log(
			"   Asegurate de que el usuario admin@randomstore.com exista en Firebase Auth",
		);
		process.exit(1);
	}
	console.log(`🔑 Token obtenido (uid: ${loginData.localId})\n`);

	// 3. Crear cada producto en Firestore
	let creados = 0;
	let fallidos = 0;

	for (const product of products) {
		const productData = {
			fields: {
				title: { stringValue: product.title },
				price: { doubleValue: product.price },
				description: { stringValue: product.description },
				category: { stringValue: product.category },
				image: { stringValue: product.image },
				stock: { integerValue: Math.floor(Math.random() * 20) + 5 },
				rating: {
					mapValue: {
						fields: {
							rate: { doubleValue: product.rating?.rate || 0 },
							count: { integerValue: product.rating?.count || 0 },
						},
					},
				},
				createdAt: { timestampValue: new Date().toISOString() },
			},
		};

		const fbRes = await fetch(
			`https://firestore.googleapis.com/v1/projects/randomstore-c251e/databases/(default)/documents/productos`,
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${loginData.idToken}`,
				},
				body: JSON.stringify(productData),
			},
		);

		if (fbRes.ok) {
			creados++;
			process.stdout.write(".");
		} else {
			fallidos++;
			process.stdout.write("x");
		}
	}

	console.log("\n");
	console.log("─".repeat(40));
	console.log(`✅ ${creados} productos importados a Firestore`);
	if (fallidos > 0) console.log(`❌ ${fallidos} productos fallaron`);
	console.log("─".repeat(40));
	console.log(
		"\n👉 Ahora el catálogo y el admin van a usar productos de Firestore",
	);
}

main().catch(console.error);
