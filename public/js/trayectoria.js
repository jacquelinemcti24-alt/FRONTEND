
// ── Inscribirse a un curso disponible ─────────────────────────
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

    // Animar salida de la card de "Disponibles"
    card.style.transition = 'opacity 0.35s, transform 0.35s'
    card.style.opacity    = '0'
    card.style.transform  = 'scale(0.9)'

    setTimeout(() => {
      card.remove()
      actualizarBadge('disponibles')
      verificarVacioDisponibles()
    }, 350)

    //Crear nueva card en "Mis Cursos"
    const gridMis = document.getElementById('grid-mis-cursos')

    // Si había mensaje de "sin cursos", quitarlo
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

    //Toast de éxito
    mostrarToast(`✅ "${nombre}" agregado a Mis Cursos`)

  } catch (err) {
    console.error(err)
    btn.disabled    = false
    btn.textContent = 'Inscribirme'
    mostrarToast('❌ Ocurrió un error. Inténtalo de nuevo.', true)
  }
}

// ── Actualizar número en el badge ─────────────────────────────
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

// ── Mostrar mensaje cuando ya no quedan disponibles ───────────
function verificarVacioDisponibles() {
  const cards = document.getElementById('grid-disponibles')
                        .querySelectorAll('.tema-card-disponible')
  document.getElementById('empty-disponibles-js').style.display =
    cards.length === 0 ? 'block' : 'none'
}

// ── Toast ─────────────────────────────────────────────────────
function mostrarToast(msg, esError = false) {
  const toast = document.getElementById('toast')
  toast.textContent       = msg
  toast.style.background  = esError ? '#2e1b1b'  : '#1b2e1b'
  toast.style.borderColor = esError ? '#7a2d2d'  : '#2d7a2d'
  toast.style.color       = esError ? '#fca5a5'  : '#6ee7b7'  /* colores del proyecto */
  toast.classList.add('show')
  setTimeout(() => toast.classList.remove('show'), 3200)
}

// ── Logout ───────────
document.getElementById('logoutBtn').addEventListener('click', e => {
  e.preventDefault()
  window.location.href = '/login'
})


// ── Estado ──
let ejercicios       = []
let ejercicioActual  = 0
let correctas        = 0
const totalEjercicios = 10
const TEMA = (typeof TEMA_EJERCICIOS !== 'undefined' && TEMA_EJERCICIOS) 
  ? TEMA_EJERCICIOS 
  : 'jerarquia'

// ── Elementos ──
const barraProgreso     = document.getElementById('barraProgreso')
const contadorEjercicio = document.getElementById('contadorEjercicio')
const textoPregunta     = document.getElementById('textoPregunta')
const feedbackBox       = document.getElementById('feedbackBox')
const explicacionBox    = document.getElementById('explicacionBox')
const textoExplicacion  = document.getElementById('textoExplicacion')
const btnSiguiente      = document.getElementById('btnSiguiente')
const vistaEjercicios   = document.getElementById('vistaEjercicios')
const vistaResultado    = document.getElementById('vistaResultado')

// ── Randomizar opciones de un ejercicio ──
function randomizarOpciones(ej) {
  // Construir array de opciones
  const opciones = [
    { letra: 'a', texto: ej.opciones.a },
    { letra: 'b', texto: ej.opciones.b },
    { letra: 'c', texto: ej.opciones.c },
  ]

  // Mezclar aleatoriamente
  for (let i = opciones.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [opciones[i], opciones[j]] = [opciones[j], opciones[i]]
  }

  // Reasignar letras a, b, c a las opciones mezcladas
  const nuevasOpciones = {}
  const letras = ['a', 'b', 'c']
  let nuevaCorrecta = ''

  opciones.forEach((op, i) => {
    nuevasOpciones[letras[i]] = op.texto
    if (op.letra === ej.correcta) {
      nuevaCorrecta = letras[i]
    }
  })

  return { ...ej, opciones: nuevasOpciones, correcta: nuevaCorrecta }
}

// ── Actualizar barra de progreso ──
function actualizarProgreso() {
  const pct = (ejercicioActual / totalEjercicios) * 100
  barraProgreso.style.width     = pct + '%'
  contadorEjercicio.textContent = `${ejercicioActual + 1} / ${totalEjercicios}`
}

// ── Renderizar ejercicio actual ──
function renderizarEjercicio() {
  const ej = ejercicios[ejercicioActual]
  if (!ej) return

  // Limpiar estado visual
  document.querySelectorAll('.opcion-btn').forEach(b => {
    b.classList.remove('correct', 'wrong', 'disabled')
  })
  feedbackBox.className        = 'feedback-box'
  feedbackBox.innerHTML        = ''
  explicacionBox.style.display = 'none'
  btnSiguiente.style.display   = 'none'

  // Mostrar pregunta
  textoPregunta.textContent = ej.pregunta

  // Mostrar opciones ya randomizadas
  const letras = ['a', 'b', 'c']
  document.querySelectorAll('.opcion-btn').forEach((btn, i) => {
    const letra = letras[i]
    btn.dataset.opcion = letra
    btn.querySelector('.opcion-letra').textContent = letra.toUpperCase()
    btn.querySelector('.opcion-texto').textContent = ej.opciones[letra]
  })

  actualizarProgreso()
}

// ── Cargar ejercicios desde la API ──
async function cargarEjercicios() {
  try {
    const res  = await fetch(`/api/ejercicios/${TEMA}`)
    const data = await res.json()

    // Mezclar ejercicios y tomar 10, luego randomizar opciones de cada uno
    ejercicios = data
      .sort(() => Math.random() - 0.5)
      .slice(0, totalEjercicios)
      .map(ej => randomizarOpciones(ej))

    renderizarEjercicio()
  } catch (err) {
    textoPregunta.textContent = 'Error al cargar los ejercicios. Intenta de nuevo.'
    console.error(err)
  }
}

// ── Seleccionar opción ──
document.querySelectorAll('.opcion-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
    if (btn.classList.contains('disabled')) return

    document.querySelectorAll('.opcion-btn').forEach(b => b.classList.add('disabled'))

    const opcionElegida = btn.dataset.opcion
    const ej            = ejercicios[ejercicioActual]

    // Validar localmente con la correcta ya randomizada
    const esCorrecta = opcionElegida === ej.correcta

    if (esCorrecta) {
      feedbackBox.className = 'feedback-box correct'
      feedbackBox.innerHTML = '<i class="fas fa-circle-check"></i> ¡Correcto!'
      btn.classList.add('correct')
      correctas++
    } else {
      feedbackBox.className = 'feedback-box wrong'
      feedbackBox.innerHTML = '<i class="fas fa-circle-xmark"></i> Incorrecto.'
      btn.classList.add('wrong')

      // Resaltar la correcta
      document.querySelectorAll('.opcion-btn').forEach(b => {
        if (b.dataset.opcion === ej.correcta) b.classList.add('correct')
      })
    }

    // Mostrar explicación
    explicacionBox.style.display = 'block'
    textoExplicacion.innerHTML   = ej.explicacion.replace(/\n/g, '<br/>')

    btnSiguiente.style.display = 'inline-flex'
  })
})

// ── Siguiente ejercicio ──
btnSiguiente.addEventListener('click', () => {
  ejercicioActual++

  if (ejercicioActual >= totalEjercicios) {
    mostrarResultado()
    return
  }

  renderizarEjercicio()
})

// ── Mostrar resultado final ──
async function mostrarResultado() {
  vistaEjercicios.style.display = 'none'
  vistaResultado.style.display  = 'block'

  document.getElementById('resultadoScore').textContent = correctas

  const pct = (correctas / totalEjercicios) * 100
  let mensaje = ''
  if (pct >= 90)      mensaje = '¡Excelente! Dominas este tema.'
  else if (pct >= 70) mensaje = '¡Buen trabajo! Sigue practicando.'
  else if (pct >= 50) mensaje = 'Vas bien, pero puedes mejorar.'
  else                mensaje = 'No te rindas, intenta de nuevo.'

  document.getElementById('resultadoMensaje').textContent = mensaje

  // Guardar progreso cuando backend esté listo
  // await fetch('/api/progreso', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ alumno_id: '...', tema: TEMA, correctas, total: totalEjercicios })
  // })
}

// ── Logout ──
document.getElementById('logoutBtn').addEventListener('click', e => {
  e.preventDefault()
  window.location.href = '/login'
})

// ── Init ──
cargarEjercicios()