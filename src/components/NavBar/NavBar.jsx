import { Link } from "react-router-dom"
import { categorias } from "../../utils/categorias"
import CartWidget from "../CartWidget/CartWidget"

function NavBar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand">RamdonStore</Link>
      <nav className="navbar-links">
        <Link to="/">Inicio</Link>
        {categorias.map((cat) => (
          <Link key={cat.key} to={`/category/${cat.key}`}>
            {cat.label}
          </Link>
        ))}
      </nav>
      <CartWidget />
    </header>
  )
}

export default NavBar
