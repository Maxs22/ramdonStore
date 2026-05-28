const categoryMap = {
  electronics: "Electrónica",
  jewelery: "Joyería",
  "men's clothing": "Ropa Masculina",
  "women's clothing": "Ropa Femenina",
}

export function traducirCategoria(category) {
  return categoryMap[category] || category
}

export const categorias = Object.entries(categoryMap).map(([key, label]) => ({
  key,
  label,
}))
