const express = require('express')
const app = express()
const path = require('path')

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.json())

// ── Catálogo de cursos ──
const CATALOGO_CURSOS = [
  { id: 'jerarquia',      nombre: 'Jerarquía de Operaciones', icon: '🔢', accent: '#4f8ef7' },
  { id: 'leyes',          nombre: 'Leyes de los Signos',       icon: '➕', accent: '#9b59b6' },
  { id: 'simplificacion', nombre: 'Simplificación',            icon: '✏️', accent: '#e67e22' },
  { id: 'despejes',       nombre: 'Despejes de 1er Grado',     icon: '🔣', accent: '#27ae60' },
  { id: 'exponentes',     nombre: 'Leyes de los Exponentes',   icon: '⬆️', accent: '#e74c3c' },
  { id: 'productos',      nombre: 'Productos Notables',        icon: '📐', accent: '#1abc9c' },
  { id: 'factorizacion',  nombre: 'Factorización',             icon: '🔍', accent: '#f39c12' },
  { id: 'trigonometria',  nombre: 'Trigonometría',             icon: '📏', accent: '#db34ba' },
]

const cursosInscritos = new Set(['jerarquia', 'leyes'])

// ── Públicas ──
app.get('/',         (req, res) => res.render('index'))
app.get('/login',    (req, res) => res.render('login'))
app.get('/register', (req, res) => res.render('register'))

// ── Admin ──
app.get('/admin/dashboard', (req, res) => res.render('dashboard-admin', { active: 'inicio' }))
app.get('/admin/perfil',    (req, res) => res.render('perfil-admin',     { active: 'perfil' }))

// ── Maestro ──
app.get('/maestro/dashboard', (req, res) => res.render('dashboard-maestro',    { active: 'inicio' }))
app.get('/maestro/clase',     (req, res) => res.render('clase-maestro',         { active: 'clases' }))
app.get('/maestro/alumno',    (req, res) => res.render('perfil-alumno-maestro', { active: 'clases' }))
app.get('/maestro/progreso',  (req, res) => res.render('progreso-alumnos',      { active: 'progreso' }))
app.get('/maestro/perfil',    (req, res) => res.render('perfil-maestro',        { active: 'perfil' }))

// ── Estudiante ──
app.get('/estudiante/dashboard', (req, res) => res.render('dashboard-estudiante', { active: 'inicio' }))
app.get('/estudiante/clase',     (req, res) => res.render('clase-estudiante',      { active: 'clases' }))
app.get('/estudiante/resolver',  (req, res) => res.render('resolver-actividad',    { active: 'clases' }))
app.get('/estudiante/progreso',  (req, res) => res.render('mi-progreso',           { active: 'progreso' }))
app.get('/estudiante/perfil',    (req, res) => res.render('perfil-estudiante',     { active: 'perfil' }))

// ── Trayectoria (cursos) ──
app.get('/estudiante/trayectoria', (req, res) => {
  const misCursos = CATALOGO_CURSOS
    .filter(c => cursosInscritos.has(c.id))
    .map(c => ({ ...c, progreso: 0 }))

  const cursosDisponibles = CATALOGO_CURSOS
    .filter(c => !cursosInscritos.has(c.id))

  res.render('trayectoria', { active: 'trayectoria', misCursos, cursosDisponibles })
})

// ── Tema ──
app.get('/estudiante/tema', (req, res) => res.render('tema', {
  active: 'trayectoria',
  tema: req.query.tema || 'jerarquia'
}))

// ── Ejercicios ──
app.get('/estudiante/ejercicios', (req, res) => res.render('ejercicios-practica', {
  active: 'trayectoria',
  tema: req.query.tema || 'jerarquia'
}))

// ── API Ejercicios ──
const { ejercicios } = require('./public/js/data/ejercicios')

app.get('/api/ejercicios/:tema', (req, res) => {
  const lista = ejercicios[req.params.tema]
  if (!lista) return res.status(404).json({ error: 'Tema no encontrado' })
  res.json(lista.map(e => ({ 
    id: e.id, 
    pregunta: e.pregunta, 
    opciones: e.opciones,
    correcta: e.correcta,
    explicacion: e.explicacion
  })))
})


// ── API Inscripción ──
app.post('/api/inscribirse', (req, res) => {
  const { temaId } = req.body
  const existe = CATALOGO_CURSOS.some(c => c.id === temaId)
  if (!existe) return res.status(404).json({ ok: false, error: 'Curso no encontrado' })
  if (cursosInscritos.has(temaId)) return res.status(400).json({ ok: false, error: 'Ya estás inscrito' })
  cursosInscritos.add(temaId)
  res.json({ ok: true })
})

// ── 404 ──
app.use((req, res) => res.status(404).render('404'))

app.listen(3000, () => console.log('MathBoost corriendo en http://localhost:3000'))