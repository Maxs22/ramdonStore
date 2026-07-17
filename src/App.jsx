/**
 * App — Componente raíz
 * ======================
 * Configura los providers globales (Auth, Cart) y el
 * sistema de rutas con react-router-dom.
 *
 * Incluye:
 *   - Rutas públicas: Home, Shop, ProductDetail, Cart, Checkout, Login, Register
 *   - Rutas protegidas: Profile, AdminProducts
 *   - Layout consistente con NavBar + Outlet + Footer
 *   - Ruta 404 para páginas no encontradas
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import Layout from "./components/Layout/Layout";
import ProtectedRoute from "./components/Auth/ProtectedRoute";

// Páginas
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import AdminProducts from "./pages/AdminProducts";
import NotFound from "./pages/NotFound";

import "./App.css";

function App() {
	return (
		<AuthProvider>
			<CartProvider>
				<BrowserRouter>
					<Routes>
						{/* Layout wrapper con NavBar + Footer */}
						<Route element={<Layout />}>
							{/* ─── Rutas públicas ─────────── */}
							<Route path="/" element={<Home />} />
							<Route path="/shop" element={<Shop />} />
							<Route path="/shop/:categoryId" element={<Shop />} />
							<Route path="/product/:itemId" element={<ProductDetail />} />
							<Route path="/cart" element={<Cart />} />
							<Route path="/checkout" element={<Checkout />} />
							<Route path="/login" element={<Login />} />
							<Route path="/register" element={<Register />} />

							{/* ─── Rutas protegidas ───────── */}
							<Route element={<ProtectedRoute />}>
								<Route path="/profile" element={<Profile />} />
								<Route path="/admin/products" element={<AdminProducts />} />
							</Route>

							{/* ─── 404 ────────────────────── */}
							<Route path="*" element={<NotFound />} />
						</Route>
					</Routes>
				</BrowserRouter>
			</CartProvider>
		</AuthProvider>
	);
}

export default App;
