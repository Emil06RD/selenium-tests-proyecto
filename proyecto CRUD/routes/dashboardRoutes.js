const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { requireLogin } = require('../middlewares/authMiddleware');

// GET /dashboard - Mostrar dashboard (requiere login)
router.get('/', requireLogin, dashboardController.mostrarDashboard);

module.exports = router;
