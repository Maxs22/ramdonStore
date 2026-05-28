import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { traducirCategoria } from "../../utils/categorias"

const API_URL = "https://fakestoreapi.com/products"

function ItemListContainer({ greeting }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { categoryId } = useParams()

  useEffect(() => {
    setLoading(true)
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        if (categoryId) {
          setProducts(data.filter((p) => p.category === categoryId))
        } else {
          setProducts(data)
        }
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false))
  }, [categoryId])

  if (loading) {
    return (
      <section className="catalog">
        <div className="spinner" />
      </section>
    )
  }

  if (!products.length) {
    return (
      <section className="catalog">
        <p className="empty">No se encontraron productos.</p>
      </section>
    )
  }

  return (
    <section className="catalog">
      <h2>{greeting || "Catálogo"}</h2>
      <div className="product-grid">
        {products.map((product) => (
          <Link to={`/item/${product.id}`} key={product.id} className="product-card">
            <div className="product-card-img">
              <img src={product.image} alt={product.title} />
            </div>
            <div className="product-card-body">
              <span className="product-category">
                {traducirCategoria(product.category)}
              </span>
              <h3>{product.title}</h3>
              <p className="product-price">${product.price.toFixed(2)}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default ItemListContainer
