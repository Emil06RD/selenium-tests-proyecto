// ─── Datos del usuario administrador ─────────────────────────────────────────
// Usuario fijo para pruebas (sin base de datos)
const ADMIN_USER = {
  email: 'admin@itla.com',
  password: '1234',
  nombre: 'Administrador'
};

// ─── Verificar credenciales ───────────────────────────────────────────────────
function verificarCredenciales(email, password) {
  return email === ADMIN_USER.email && password === ADMIN_USER.password;
}

// ─── Obtener datos del usuario ────────────────────────────────────────────────
function obtenerUsuario() {
  return ADMIN_USER;
}

module.exports = {
  verificarCredenciales,
  obtenerUsuario
};
