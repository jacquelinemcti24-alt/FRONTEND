// ── Helpers ──
const $ = id => document.getElementById(id)

function abrirModal(id) {
  $(id).classList.add('active')
}

function cerrarModal(id) {
  $(id).classList.remove('active')
}

// ── Modal Crear ──
$('btnAbrirCrear').addEventListener('click', () => abrirModal('modalCrear'))
$('cerrarCrear').addEventListener('click', () => cerrarModal('modalCrear'))
$('cancelarCrear').addEventListener('click', () => cerrarModal('modalCrear'))
$('confirmarCrear').addEventListener('click', () => {
  // Aquí irá la llamada al API
  cerrarModal('modalCrear')
})

// ── Modal Editar ──
function abrirEditar(nombre, correo, expediente, telefono) {
  $('editNombre').value = nombre
  $('editCorreo').value = correo
  $('editExpediente').value = expediente
  $('editTelefono').value = telefono
  abrirModal('modalEditar')
}

$('cerrarEditar').addEventListener('click', () => cerrarModal('modalEditar'))
$('cancelarEditar').addEventListener('click', () => cerrarModal('modalEditar'))
$('confirmarEditar').addEventListener('click', () => {
  // Aquí irá la llamada al API
  cerrarModal('modalEditar')
})

// ── Modal Eliminar ──
function abrirEliminar(nombre) {
  $('eliminarNombre').textContent = nombre
  abrirModal('modalEliminar')
}

$('cerrarEliminar').addEventListener('click', () => cerrarModal('modalEliminar'))
$('cancelarEliminar').addEventListener('click', () => cerrarModal('modalEliminar'))
$('confirmarEliminar').addEventListener('click', () => {
  // Aquí irá la llamada al API
  cerrarModal('modalEliminar')
})

// ── Cerrar al click fuera del modal ──
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.remove('active')
  })
})

// ── Logout ──
document.getElementById('logoutBtn').addEventListener('click', e => {
  e.preventDefault()
  window.location.href = '/login'
})