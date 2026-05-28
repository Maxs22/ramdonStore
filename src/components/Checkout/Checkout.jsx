import { useState } from "react"
import { Link } from "react-router-dom"
import { useCart } from "../../context/CartContext"

function Checkout() {
  const { cart, removeItem, clearCart, totalItems, totalPrice } = useCart()

  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    direccion: "",
  })

  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    clearCart()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="checkout">
        <div className="checkout-empty">
          <h2>Pedido confirmado</h2>
          <p>
            Gracias <strong>{form.nombre}</strong>, tu pedido fue registrado.
            Recibirás la confirmación en <strong>{form.email}</strong>.
          </p>
          <Link to="/" className="btn-primary">
            Volver a la tienda
          </Link>
        </div>
      </section>
    )
  }

  if (!totalItems) {
    return (
      <section className="checkout">
        <div className="checkout-empty">
          <h2>El carrito está vacío</h2>
          <p>Agregá productos desde el catálogo.</p>
          <Link to="/" className="btn-primary">
            Ver catálogo
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="checkout">
      <h2>Finalizar compra</h2>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handleSubmit}>
          <h3>Datos de contacto</h3>

          <label className="field">
            <span>Nombre completo</span>
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              required
              placeholder="Juan Pérez"
            />
          </label>

          <label className="field">
            <span>Correo electrónico</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="juan@ejemplo.com"
            />
          </label>

          <label className="field">
            <span>Teléfono</span>
            <input
              type="tel"
              name="telefono"
              value={form.telefono}
              onChange={handleChange}
              required
              placeholder="+54 11 1234-5678"
            />
          </label>

          <label className="field">
            <span>Dirección de envío</span>
            <input
              type="text"
              name="direccion"
              value={form.direccion}
              onChange={handleChange}
              required
              placeholder="Calle 123, Ciudad"
            />
          </label>

          <button type="submit" className="btn-primary btn-submit">
            Confirmar pedido
          </button>
        </form>

        <aside className="checkout-summary">
          <h3>Resumen ({totalItems} {totalItems === 1 ? "producto" : "productos"})</h3>
          <ul className="checkout-items">
            {cart.map(({ item, quantity }) => (
              <li key={item.id} className="checkout-item">
                <img src={item.image} alt={item.title} />
                <div className="checkout-item-info">
                  <p className="checkout-item-title">{item.title}</p>
                  <p className="checkout-item-qty">
                    {quantity} x ${item.price.toFixed(2)}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-remove"
                  onClick={() => removeItem(item.id)}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
          <p className="checkout-total">
            Total: <strong>${totalPrice.toFixed(2)}</strong>
          </p>
        </aside>
      </div>
    </section>
  )
}

export default Checkout
