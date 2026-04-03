const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// GET /login - Mostrar formulario de login
router.get('/login', authController.mostrarLogin);

// POST /login - Procesar login
router.post('/login', authController.procesarLogin);

// GET /logout - Cerrar sesión
router.get('/logout', authController.cerrarSesion);

module.exports = router;
