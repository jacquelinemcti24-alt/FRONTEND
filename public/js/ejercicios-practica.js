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

// ── Randomizar opciones ──
function randomizarOpciones(ej) {
  const opciones = [
    { letra: 'a', texto: ej.opciones.a },
    { letra: 'b', texto: ej.opciones.b },
    { letra: 'c', texto: ej.opciones.c },
  ]
  for (let i = opciones.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [opciones[i], opciones[j]] = [opciones[j], opciones[i]]
  }
  const nuevasOpciones = {}
  const letras = ['a', 'b', 'c']
  let nuevaCorrecta = ''
  opciones.forEach((op, i) => {
    nuevasOpciones[letras[i]] = op.texto
    if (op.letra === ej.correcta) nuevaCorrecta = letras[i]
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

  document.querySelectorAll('.opcion-btn').forEach(b => {
    b.classList.remove('correct', 'wrong', 'disabled')
  })
  feedbackBox.className        = 'feedback-box'
  feedbackBox.innerHTML        = ''
  explicacionBox.style.display = 'none'
  btnSiguiente.style.display   = 'none'

  textoPregunta.textContent = ej.pregunta

  const letras = ['a', 'b', 'c']
  document.querySelectorAll('.opcion-btn').forEach((btn, i) => {
    const letra = letras[i]
    btn.dataset.opcion = letra
    btn.querySelector('.opcion-letra').textContent = letra.toUpperCase()
    btn.querySelector('.opcion-texto').textContent = ej.opciones[letra]
  })

  actualizarProgreso()
}

// ── Cargar ejercicios ──
async function cargarEjercicios() {
  try {
    const res  = await fetch(`/api/ejercicios/${TEMA}`)
    const data = await res.json()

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
  btn.addEventListener('click', () => {
    if (btn.classList.contains('disabled')) return

    document.querySelectorAll('.opcion-btn').forEach(b => b.classList.add('disabled'))

    const opcionElegida = btn.dataset.opcion
    const ej            = ejercicios[ejercicioActual]
    const esCorrecta    = opcionElegida === ej.correcta

    if (esCorrecta) {
      feedbackBox.className = 'feedback-box correct'
      feedbackBox.innerHTML = '<i class="fas fa-circle-check"></i> ¡Correcto!'
      btn.classList.add('correct')
      correctas++
    } else {
      feedbackBox.className = 'feedback-box wrong'
      feedbackBox.innerHTML = '<i class="fas fa-circle-xmark"></i> Incorrecto.'
      btn.classList.add('wrong')
      document.querySelectorAll('.opcion-btn').forEach(b => {
        if (b.dataset.opcion === ej.correcta) b.classList.add('correct')
      })
    }

    explicacionBox.style.display = 'block'
    textoExplicacion.innerHTML   = ej.explicacion.replace(/\n/g, '<br/>')
    btnSiguiente.style.display   = 'inline-flex'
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
function mostrarResultado() {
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
}

// ── Logout ──
document.getElementById('logoutBtn').addEventListener('click', e => {
  e.preventDefault()
  window.location.href = '/login'
})

// ── Init ──
cargarEjercicios()