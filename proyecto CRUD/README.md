# CRUD App con Autenticación - Para pruebas Selenium

Aplicación web tipo CRUD con login, construida con **Node.js + Express + Handlebars + Bootstrap 5**.  
Almacenamiento en memoria (sin base de datos).

---

## 📁 Estructura del Proyecto

```
proyecto CRUD/
├── app.js                         ← Entrada principal del servidor
├── package.json
├── controllers/
│   ├── authController.js          ← Lógica de login/logout
│   ├── dashboardController.js     ← Lógica del dashboard
│   └── productoController.js      ← Lógica CRUD de productos
├── models/
│   ├── userModel.js               ← Usuario fijo en memoria
│   └── productoModel.js           ← Datos de productos en memoria
├── routes/
│   ├── authRoutes.js              ← Rutas /login, /logout
│   ├── dashboardRoutes.js         ← Ruta /dashboard
│   └── productRoutes.js           ← Rutas /productos/*
├── middlewares/
│   └── authMiddleware.js          ← Protección de rutas con sesión
├── views/
│   ├── layouts/
│   │   └── main.hbs               ← Layout principal con navbar
│   ├── auth/
│   │   └── login.hbs              ← Página de login
│   ├── dashboard/
│   │   └── index.hbs              ← Dashboard principal
│   └── productos/
│       ├── lista.hbs              ← Lista de productos (tabla)
│       ├── crear.hbs              ← Formulario crear producto
│       └── editar.hbs             ← Formulario editar producto
└── public/
    └── css/
        └── style.css              ← Estilos personalizados
```

---

## 🚀 Instalación y Ejecución

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor
npm start
```

El servidor quedará disponible en: **http://localhost:3000**

---

## 🔐 Credenciales de Login

| Campo    | Valor           |
|----------|-----------------|
| Email    | admin@test.com  |
| Password | 1234            |

---

## 🗺️ Rutas Disponibles

| Ruta                    | Descripción                        |
|-------------------------|------------------------------------|
| `GET /login`            | Formulario de login                |
| `POST /login`           | Procesar login                     |
| `GET /logout`           | Cerrar sesión                      |
| `GET /dashboard`        | Dashboard principal (requiere login)|
| `GET /productos`        | Lista de productos                 |
| `GET /productos/create` | Formulario crear producto          |
| `POST /productos/create`| Guardar nuevo producto             |
| `GET /productos/edit/:id`   | Formulario editar producto     |
| `POST /productos/edit/:id`  | Guardar cambios del producto   |
| `GET /productos/delete/:id` | Eliminar producto              |

---

## 🤖 IDs importantes para Selenium

### Página de Login (`/login`)
| Selector      | Tipo    | Descripción         |
|---------------|---------|---------------------|
| `#form-login` | form    | Formulario de login |
| `#email`      | input   | Campo email         |
| `#password`   | input   | Campo contraseña    |
| `#btn-login`  | button  | Botón de login      |
| `#mensaje-error` | div  | Mensaje de error    |

### Dashboard (`/dashboard`)
| Selector              | Tipo  | Descripción           |
|-----------------------|-------|-----------------------|
| `#titulo-dashboard`   | h1    | Título del dashboard  |
| `#btn-ir-productos`   | a     | Botón ir a productos  |
| `#btn-crear-producto` | a     | Botón crear producto  |
| `#btn-salir`          | a     | Cerrar sesión         |

### Lista de Productos (`/productos`)
| Selector                | Tipo  | Descripción              |
|-------------------------|-------|--------------------------|
| `#tabla-productos`      | table | Tabla de productos       |
| `#btn-nuevo-producto`   | a     | Botón nuevo producto     |
| `#mensaje-exito`        | div   | Mensaje de éxito         |
| `#mensaje-error`        | div   | Mensaje de error         |
| `#fila-producto-{id}`   | tr    | Fila de producto por ID  |
| `#btn-editar-{id}`      | a     | Botón editar por ID      |
| `#btn-eliminar-{id}`    | a     | Botón eliminar por ID    |

### Crear/Editar Producto
| Selector                 | Tipo    | Descripción            |
|--------------------------|---------|------------------------|
| `#form-crear-producto`   | form    | Formulario crear       |
| `#form-editar-producto`  | form    | Formulario editar      |
| `#nombre`                | input   | Campo nombre           |
| `#precio`                | input   | Campo precio           |
| `#descripcion`           | textarea| Campo descripción      |
| `#btn-guardar-producto`  | button  | Guardar nuevo          |
| `#btn-actualizar-producto`| button | Actualizar existente   |
| `#btn-cancelar`          | a       | Cancelar y volver      |
| `#mensaje-error`         | div     | Error de validación    |
