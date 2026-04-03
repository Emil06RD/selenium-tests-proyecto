const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');
const { requireLogin } = require('../middlewares/authMiddleware');

// Todas las rutas de productos requieren login
router.use(requireLogin);

// GET /productos - Listar todos los productos
router.get('/', productoController.listar);

// GET /productos/create - Mostrar formulario de creación
router.get('/create', productoController.mostrarFormCrear);

// POST /productos/create - Guardar nuevo producto
router.post('/create', productoController.crear);

// GET /productos/edit/:id - Mostrar formulario de edición
router.get('/edit/:id', productoController.mostrarFormEditar);

// POST /productos/edit/:id - Guardar cambios del producto
router.post('/edit/:id', productoController.editar);

// GET /productos/delete/:id - Eliminar producto
router.get('/delete/:id', productoController.eliminar);

module.exports = router;
