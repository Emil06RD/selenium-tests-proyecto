// ─── Middleware: Verificar que el usuario está logueado ───────────────────────
function requireLogin(req, res, next) {
  if (req.session && req.session.usuario) {
    return next(); // Usuario autenticado, continuar
  }
  // No autenticado, redirigir al login
  res.redirect('/login');
}

module.exports = {
  requireLogin
};
