document.getElementById('registerForm').addEventListener('submit', async e => {
  e.preventDefault()

  const nombre    = document.getElementById('nombre').value.trim()
  const correo    = document.getElementById('correo').value.trim()
  const matricula = document.getElementById('matricula').value.trim()
  const telefono  = document.getElementById('telefono').value.trim()
  const password  = document.getElementById('password').value.trim()

  const errorMsg   = document.getElementById('errorMsg')
  const errorText  = document.getElementById('errorText')
  const successMsg = document.getElementById('successMsg')

  // Validación básica
  if (!nombre || !correo || !matricula || !telefono || !password) {
    errorText.textContent  = 'Por favor completa todos los campos.'
    errorMsg.style.display = 'block'
    successMsg.style.display = 'none'
    return
  }

  if (password.length < 6) {
    errorText.textContent  = 'La contraseña debe tener mínimo 6 caracteres.'
    errorMsg.style.display = 'block'
    successMsg.style.display = 'none'
    return
  }

  errorMsg.style.display = 'none'

  // Aquí irá la llamada al API
  // Ejemplo:
  // const res = await fetch('http://localhost:8000/register', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ nombre, correo, matricula, telefono, password })
  // })
  // const data = await res.json()
  // if (res.ok) {
  //   successMsg.style.display = 'block'
  //   setTimeout(() => window.location.href = '/login', 2000)
  // }

  // Simulación visual por ahora
  successMsg.style.display = 'block'
  setTimeout(() => window.location.href = '/login', 2000)
})