async function inscribirse(btn) {
  const card   = btn.closest('.tema-card-disponible')
  const id     = card.dataset.id
  const nombre = card.dataset.nombre
  const icon   = card.dataset.icon
  const accent = card.dataset.accent

  btn.disabled    = true
  btn.textContent = 'Inscribiendo...'

  try {
    const res = await fetch('/api/inscribirse', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ temaId: id })
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error || 'Error al inscribirse')

    card.style.transition = 'opacity 0.35s, transform 0.35s'
    card.style.opacity    = '0'
    card.style.transform  = 'scale(0.9)'

    setTimeout(() => {
      card.remove()
      actualizarBadge('disponibles')
      verificarVacioDisponibles()
    }, 350)

    const gridMis = document.getElementById('grid-mis-cursos')
    const emptyMis = gridMis.querySelector('.cursos-empty')
    if (emptyMis) emptyMis.remove()

    const nuevaCard = document.createElement('a')
    nuevaCard.href      = `/estudiante/tema?tema=${id}`
    nuevaCard.className = 'tema-card card-entrance'
    nuevaCard.style.setProperty('--accent', accent)
    nuevaCard.innerHTML = `
      <div class="tema-icon">${icon}</div>
      <div class="tema-name">${nombre}</div>
      <div class="progress-bar">
        <div class="progress-fill" style="width: 0%"></div>
      </div>
      <div class="tema-progress-label">0% completado</div>
      <button class="btn-primary" style="width:100%; margin-top:0.5rem;">
        Iniciar
      </button>
    `
    gridMis.appendChild(nuevaCard)
    actualizarBadge('mis-cursos')
    mostrarToast(`✅ "${nombre}" agregado a Mis Cursos`)

  } catch (err) {
    console.error(err)
    btn.disabled    = false
    btn.textContent = 'Inscribirme'
    mostrarToast('❌ Ocurrió un error. Inténtalo de nuevo.', true)
  }
}

function actualizarBadge(seccion) {
  if (seccion === 'mis-cursos') {
    const n = document.getElementById('grid-mis-cursos')
                      .querySelectorAll('.tema-card').length
    document.getElementById('badge-mis-cursos').textContent = n
  } else {
    const n = document.getElementById('grid-disponibles')
                      .querySelectorAll('.tema-card-disponible').length
    document.getElementById('badge-disponibles').textContent = n
  }
}

function verificarVacioDisponibles() {
  const cards = document.getElementById('grid-disponibles')
                        .querySelectorAll('.tema-card-disponible')
  document.getElementById('empty-disponibles-js').style.display =
    cards.length === 0 ? 'block' : 'none'
}

function mostrarToast(msg, esError = false) {
  const toast = document.getElementById('toast')
  toast.textContent       = msg
  toast.style.background  = esError ? '#2e1b1b' : '#1b2e1b'
  toast.style.borderColor = esError ? '#7a2d2d' : '#2d7a2d'
  toast.style.color       = esError ? '#fca5a5' : '#6ee7b7'
  toast.classList.add('show')
  setTimeout(() => toast.classList.remove('show'), 3200)
}

document.getElementById('logoutBtn').addEventListener('click', e => {
  e.preventDefault()
  window.location.href = '/login'
})