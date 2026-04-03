// ─── Mostrar dashboard ─────────────────────────────────────────────────────────
function mostrarDashboard(req, res) {
  res.render('dashboard/index', {
    layout: 'main',
    titulo: 'Dashboard',
    usuario: req.session.usuario
  });
}

module.exports = {
  mostrarDashboard
};
