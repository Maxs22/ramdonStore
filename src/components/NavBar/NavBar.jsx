/**
 * NavBar — Barra de navegación principal
 * ========================================
 * Incluye: marca, links de categorías, carrito y
 * menú de usuario (login/registro o perfil/logout).
 */

import { Link } from "react-router-dom";
import { categorias } from "../../utils/categorias";
import { useAuth } from "../../context/AuthContext";
import CartWidget from "../CartWidget/CartWidget";

function NavBar() {
	const { user, logout } = useAuth();

	return (
		<header className="navbar">
			{/* Marca */}
			<Link to="/" className="navbar-brand">
				RandomStore
			</Link>

			{/* Links de navegación */}
			<nav className="navbar-links">
				<Link to="/">Inicio</Link>
				<Link to="/shop">Tienda</Link>
				{categorias.map((cat) => (
					<Link key={cat.key} to={`/shop/${cat.key}`}>
						{cat.label}
					</Link>
				))}
				{/* Admin - solo visible para usuarios logueados */}
				{user && <Link to="/admin/products">Admin</Link>}
			</nav>

			{/* Sección derecha: carrito + usuario */}
			<div className="navbar-end">
				<CartWidget />

				<div className="navbar-user">
					{user ? (
						<>
							<Link to="/profile" className="navbar-user-name">
								{user.displayName || user.email}
							</Link>
							<button className="navbar-logout" onClick={logout}>
								Salir
							</button>
						</>
					) : (
						<>
							<Link to="/login" className="navbar-auth-link">
								Ingresar
							</Link>
							<Link
								to="/register"
								className="navbar-auth-link navbar-auth-register"
							>
								Registrarse
							</Link>
						</>
					)}
				</div>
			</div>
		</header>
	);
}

export default NavBar;
