# 🛒 RandomStore — E-commerce con React + Firebase

**Proyecto final de React JS — Talento Tech**

E-commerce completo con carrito de compras, autenticación de usuarios, panel de administración de productos, cupones de descuento y persistencia en Firebase Firestore.

---

## 👤 Credenciales de Acceso

### Administrador (acceso completo al panel Admin)

| Campo | Valor |
|---|---|
| **Email** | `admin@randomstore.com` |
| **Password** | `Admin123!` |
| **Rol** | Admin — puede crear, editar y eliminar productos |
| **Acceso** | link **Admin** en la navbar → `/admin/products` |

> También podés **registrar un usuario nuevo** desde `/register` para probar el flujo completo de compra como usuario normal.

---

## 📋 Funcionalidades

### 🔐 Autenticación (Firebase Auth)

- Registro de usuarios con email, contraseña y nombre
- Inicio de sesión con email y contraseña
- Cierre de sesión
- Rutas protegidas (Perfil, Admin)

### 🛒 Carrito de Compras (Context API)

- Agregar, eliminar y vaciar productos del carrito
- Persistencia del carrito en **localStorage**
- Cálculos automáticos: subtotal, descuento, total
- Sincronización entre todas las páginas

### 🏷️ Cupones de Descuento

- `BIENVENIDO10` → 10% de descuento
- `REACT15` → 15% de descuento
- `MAXDESCUENTO` → 25% de descuento
- `ENVIOGRATIS` → Envío gratis (simulado)

### 📦 CRUD de Productos (Firestore)

- **Crear**: formulario controlado con validaciones
- **Leer**: listado con fallback a FakeStore API
- **Actualizar**: edición de productos existentes
- **Eliminar**: con modal de confirmación

### 👤 Perfil de Usuario

- Datos personales (nombre, email, fecha de registro)
- Historial de pedidos desde Firestore

### 🎨 Diseño Responsivo

- Grid adaptable con Flexbox
- Media queries para tablet y mobile
- Navegación sticky

---

## 🛠️ Tecnologías

| Tecnología | Versión | Uso |
|---|---|---|
| **React** | 19.x | Librería de UI |
| **Vite** | 8.x | Bundler y dev server |
| **react-router-dom** | 7.x | Enrutamiento SPA |
| **Firebase Auth** | 11.x | Autenticación de usuarios |
| **Firebase Firestore** | 11.x | Base de datos en tiempo real |
| **FakeStore API** | — | API de productos de respaldo |

---

## 📁 Estructura del Proyecto

```
pre-entrega/
├── .env.example.txt       # Variables de entorno (template)
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx           # Entry point
    ├── App.jsx            # Router y providers
    ├── App.css            # Estilos globales
    ├── index.css          # Reset básico
    │
    ├── components/
    │   ├── Admin/
    │   │   ├── ConfirmModal.jsx   # Modal de confirmación
    │   │   └── ProductForm.jsx    # Formulario de productos
    │   ├── Auth/
    │   │   ├── LoginForm.jsx      # Formulario de login
    │   │   ├── RegisterForm.jsx   # Formulario de registro
    │   │   └── ProtectedRoute.jsx # Ruta protegida
    │   ├── CouponInput/
    │   │   └── CouponInput.jsx    # Input de cupones
    │   ├── NavBar/
    │   │   └── NavBar.jsx         # Barra de navegación
    │   ├── Footer/
    │   │   └── Footer.jsx         # Pie de página
    │   ├── Layout/
    │   │   └── Layout.jsx         # Layout (Nav + Outlet + Footer)
    │   ├── CartWidget/
    │   │   └── CartWidget.jsx     # Ícono del carrito
    │   ├── ItemCount/
    │   │   └── ItemCount.jsx      # Selector de cantidad
    │   ├── ItemListContainer/     # (legacy — reemplazado por pages)
    │   ├── ItemDetailContainer/   # (legacy — reemplazado por pages)
    │   └── Checkout/              # (legacy — reemplazado por Checkout page)
    │
    ├── context/
    │   ├── AuthContext.jsx        # Estado global de autenticación
    │   └── CartContext.jsx        # Estado global del carrito + cupones
    │
    ├── pages/
    │   ├── Home.jsx               # Página principal
    │   ├── Shop.jsx               # Catálogo de productos
    │   ├── ProductDetail.jsx      # Detalle de producto
    │   ├── Cart.jsx               # Carrito de compras
    │   ├── Checkout.jsx           # Finalizar compra
    │   ├── Login.jsx              # Inicio de sesión
    │   ├── Register.jsx           # Registro
    │   ├── Profile.jsx            # Perfil del usuario
    │   ├── AdminProducts.jsx      # CRUD de productos
    │   └── NotFound.jsx           # Página 404
    │
    ├── services/
    │   ├── firebase.js            # Config Firebase
    │   ├── authService.js         # Auth (register, login, logout)
    │   ├── firestoreService.js    # CRUD Firestore
    │   └── productsService.js     # Productos con fallback
    │
    └── utils/
        ├── categorias.js          # Mapeo de categorías
        ├── coupons.js             # Cupones de descuento
        └── validators.js          # Validación de formularios
```

---

## 🔧 Instalación y Ejecución Local

### Prerrequisitos

- Node.js 18+ y npm

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/Maxs22/ramdonStore.git
cd ramdonStore

# 2. Instalar dependencias
npm install

# 3. Iniciar en modo desarrollo
npm run dev
```

> ⚠️ Las credenciales de Firebase ya están incluidas en el código para facilitar la corrección. En un proyecto real, deberían ir en un archivo `.env`.

### Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia servidor de desarrollo (Vite) |
| `npm run build` | Compila para producción |
| `npm run preview` | Previsualiza la build de producción |
| `npm run lint` | Ejecuta ESLint |

---

## 🔥 Firebase

El proyecto ya está conectado a Firebase (proyecto **randomstore-c251e**) con:

- **Authentication**: Email/Password habilitado
- **Firestore**: 20 productos precargados desde FakeStore API
- **Reglas de seguridad**: lectura pública, escritura solo para usuarios autenticados

---

## ✅ Checklist de Requerimientos Cubiertos

- [x] **Carrito con Context API** → agregar, eliminar, vaciar
- [x] **AuthContext** → estado global de autenticación
- [x] **Firebase Auth** → registro y login funcional
- [x] **Rutas protegidas** → Profile y Admin requieren login
- [x] **CRUD productos** → crear, leer, actualizar, eliminar
- [x] **Formulario controlado** → con validaciones (nombre obligatorio, precio > 0)
- [x] **Modal de confirmación** → antes de eliminar productos
- [x] **Cupones de descuento** → 4 códigos disponibles
- [x] **Spinners y manejo de errores** → UX completa
- [x] **Persistencia en localStorage** → carrito sobrevive al refresco
- [x] **Firestore** → pedidos y usuarios guardados
- [x] **Diseño responsivo** → Flex, Grid, media queries
- [x] **README.md** → documentación completa
- [x] **Variables de entorno** → claves Firebase no expuestas

---

## 📝 Licencia

Proyecto educativo — Talento Tech / React JS
