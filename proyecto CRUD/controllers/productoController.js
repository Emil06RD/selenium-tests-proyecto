const productoModel = require('../models/productoModel');

// ─── Listar todos los productos ────────────────────────────────────────────────
function listar(req, res) {
  const productos = productoModel.obtenerTodos();
  const mensaje = req.session.mensaje || null;
  const error = req.session.errorMsg || null;

  // Limpiar mensajes de sesión
  req.session.mensaje = null;
  req.session.errorMsg = null;

  res.render('productos/lista', {
    layout: 'main',
    titulo: 'Lista de Productos',
    productos,
    mensaje,
    error,
    usuario: req.session.usuario
  });
}

// ─── Mostrar formulario de creación ───────────────────────────────────────────
function mostrarFormCrear(req, res) {
  res.render('productos/crear', {
    layout: 'main',
    titulo: 'Crear Producto',
    usuario: req.session.usuario
  });
}

// ─── Procesar creación de producto ────────────────────────────────────────────
function crear(req, res) {
  const { nombre, precio, descripcion } = req.body;

  // Validaciones
  if (!nombre || !precio || !descripcion) {
    return res.render('productos/crear', {
      layout: 'main',
      titulo: 'Crear Producto',
      error: 'Todos los campos son obligatorios.',
      usuario: req.session.usuario,
      valores: { nombre, precio, descripcion }
    });
  }

  if (isNaN(precio) || parseFloat(precio) <= 0) {
    return res.render('productos/crear', {
      layout: 'main',
      titulo: 'Crear Producto',
      error: 'El precio debe ser un número válido mayor a 0.',
      usuario: req.session.usuario,
      valores: { nombre, precio, descripcion }
    });
  }

  productoModel.crear(nombre, precio, descripcion);
  req.session.mensaje = 'Producto creado correctamente.';
  res.redirect('/productos');
}

// ─── Mostrar formulario de edición ────────────────────────────────────────────
function mostrarFormEditar(req, res) {
  const producto = productoModel.obtenerPorId(req.params.id);

  if (!producto) {
    req.session.errorMsg = 'Producto no encontrado.';
    return res.redirect('/productos');
  }

  res.render('productos/editar', {
    layout: 'main',
    titulo: 'Editar Producto',
    producto,
    usuario: req.session.usuario
  });
}

// ─── Procesar edición de producto ─────────────────────────────────────────────
function editar(req, res) {
  const { nombre, precio, descripcion } = req.body;
  const { id } = req.params;

  // Validaciones
  if (!nombre || !precio || !descripcion) {
    const producto = productoModel.obtenerPorId(id);
    return res.render('productos/editar', {
      layout: 'main',
      titulo: 'Editar Producto',
      error: 'Todos los campos son obligatorios.',
      producto: { id, nombre, precio, descripcion },
      usuario: req.session.usuario
    });
  }

  if (isNaN(precio) || parseFloat(precio) <= 0) {
    const producto = productoModel.obtenerPorId(id);
    return res.render('productos/editar', {
      layout: 'main',
      titulo: 'Editar Producto',
      error: 'El precio debe ser un número válido mayor a 0.',
      producto: { id, nombre, precio, descripcion },
      usuario: req.session.usuario
    });
  }

  const resultado = productoModel.actualizar(id, nombre, precio, descripcion);
  if (!resultado) {
    req.session.errorMsg = 'No se pudo actualizar. Producto no encontrado.';
    return res.redirect('/productos');
  }

  req.session.mensaje = 'Producto actualizado correctamente.';
  res.redirect('/productos');
}

// ─── Eliminar producto ─────────────────────────────────────────────────────────
function eliminar(req, res) {
  const eliminado = productoModel.eliminar(req.params.id);

  if (eliminado) {
    req.session.mensaje = 'Producto eliminado correctamente.';
  } else {
    req.session.errorMsg = 'No se pudo eliminar. Producto no encontrado.';
  }

  res.redirect('/productos');
}

module.exports = {
  listar,
  mostrarFormCrear,
  crear,
  mostrarFormEditar,
  editar,
  eliminar
};
