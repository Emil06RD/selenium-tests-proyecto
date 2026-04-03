const { verificarCredenciales } = require('../models/userModel');

// ─── Mostrar formulario de login ───────────────────────────────────────────────
function mostrarLogin(req, res) {
  // Si ya está logueado, redirigir al dashboard
  if (req.session.usuario) {
    return res.redirect('/dashboard');
  }
  res.render('auth/login', {
    layout: 'main',
    titulo: 'Iniciar Sesión'
  });
}

// ─── Procesar formulario de login ─────────────────────────────────────────────
function procesarLogin(req, res) {
  const { email, password } = req.body;

  // Validar que los campos no estén vacíos
  if (!email || !password) {
    return res.render('auth/login', {
      layout: 'main',
      titulo: 'Iniciar Sesión',
      error: 'Por favor complete todos los campos.'
    });
  }

  // Verificar credenciales
  if (verificarCredenciales(email, password)) {
    req.session.usuario = { email, nombre: 'Administrador' };
    return res.redirect('/dashboard');
  } else {
    return res.render('auth/login', {
      layout: 'main',
      titulo: 'Iniciar Sesión',
      error: 'Credenciales incorrectas. Intente nuevamente.'
    });
  }
}

// ─── Cerrar sesión ─────────────────────────────────────────────────────────────
function cerrarSesion(req, res) {
  req.session.destroy(() => {
    res.redirect('/login');
  });
}

module.exports = {
  mostrarLogin,
  procesarLogin,
  cerrarSesion
};
