import { useState } from "react"

function ItemCount({ stock, initial = 1, onAdd }) {
  const [count, setCount] = useState(initial)

  return (
    <div className="item-count">
      <div className="item-count-controls">
        <button
          type="button"
          className="btn-qty"
          disabled={count <= 1}
          onClick={() => setCount((c) => Math.max(1, c - 1))}
        >
          −
        </button>
        <span className="count-value">{count}</span>
        <button
          type="button"
          className="btn-qty"
          disabled={count >= stock}
          onClick={() => setCount((c) => Math.min(stock, c + 1))}
        >
          +
        </button>
      </div>
      <button
        type="button"
        className="btn-primary"
        onClick={() => onAdd(count)}
      >
        Agregar al carrito
      </button>
    </div>
  )
}

export default ItemCount
