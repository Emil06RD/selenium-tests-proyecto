// ─── Almacenamiento en memoria (array) ───────────────────────────────────────
let productos = [
  { id: 1, nombre: 'Laptop HP', precio: 850.00, descripcion: 'Laptop de 15 pulgadas con 8GB RAM' },
  { id: 2, nombre: 'Mouse Inalámbrico', precio: 25.00, descripcion: 'Mouse ergonómico con receptor USB' },
  { id: 3, nombre: 'Teclado Mecánico', precio: 65.00, descripcion: 'Teclado mecánico retroiluminado' }
];

let nextId = 4; // Contador de IDs

// ─── Obtener todos los productos ──────────────────────────────────────────────
function obtenerTodos() {
  return productos;
}

// ─── Obtener producto por ID ──────────────────────────────────────────────────
function obtenerPorId(id) {
  const idNum = parseInt(id);
  return productos.find(p => p.id === idNum);
}

// ─── Crear nuevo producto ─────────────────────────────────────────────────────
function crear(nombre, precio, descripcion) {
  const nuevoProducto = {
    id: nextId++,
    nombre: nombre.trim(),
    precio: parseFloat(precio),
    descripcion: descripcion.trim()
  };
  productos.push(nuevoProducto);
  return nuevoProducto;
}

// ─── Actualizar producto ──────────────────────────────────────────────────────
function actualizar(id, nombre, precio, descripcion) {
  const idNum = parseInt(id);
  const index = productos.findIndex(p => p.id === idNum);
  if (index === -1) return null;

  productos[index] = {
    id: idNum,
    nombre: nombre.trim(),
    precio: parseFloat(precio),
    descripcion: descripcion.trim()
  };
  return productos[index];
}

// ─── Eliminar producto ────────────────────────────────────────────────────────
function eliminar(id) {
  const idNum = parseInt(id);
  const index = productos.findIndex(p => p.id === idNum);
  if (index === -1) return false;

  productos.splice(index, 1);
  return true;
}

module.exports = {
  obtenerTodos,
  obtenerPorId,
  crear,
  actualizar,
  eliminar
};
