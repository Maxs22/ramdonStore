import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { traducirCategoria } from "../../utils/categorias"
import { useCart } from "../../context/CartContext"
import ItemCount from "../ItemCount/ItemCount"

const API_URL = "https://fakestoreapi.com/products"

function ItemDetailContainer() {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [added, setAdded] = useState(false)
  const { itemId } = useParams()
  const { addItem } = useCart()

  useEffect(() => {
    setLoading(true)
    setAdded(false)
    fetch(`${API_URL}/${itemId}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false))
  }, [itemId])

  function handleAdd(quantity) {
    if (product) {
      addItem(product, quantity)
      setAdded(true)
    }
  }

  if (loading) {
    return (
      <section className="detail">
        <div className="spinner" />
      </section>
    )
  }

  if (!product) {
    return (
      <section className="detail">
        <p className="empty">Producto no encontrado.</p>
      </section>
    )
  }

  return (
    <section className="detail">
      <div className="detail-layout">
        <div className="detail-img">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="detail-info">
          <span className="product-category">
            {traducirCategoria(product.category)}
          </span>
          <h2>{product.title}</h2>
          <p className="detail-description">{product.description}</p>
          <div className="detail-rating">
            <span className="stars">
              {"★".repeat(Math.round(product.rating?.rate || 0))}
              {"☆".repeat(5 - Math.round(product.rating?.rate || 0))}
            </span>
            <span className="rating-count">
              {product.rating?.rate} ({product.rating?.count} opiniones)
            </span>
          </div>
          <p className="product-price detail-price">${product.price.toFixed(2)}</p>

          {added ? (
            <p className="added-msg">¡Agregado al carrito!</p>
          ) : (
            <ItemCount stock={10} onAdd={handleAdd} />
          )}
        </div>
      </div>
    </section>
  )
}

export default ItemDetailContainer
