document.getElementById('loginForm').addEventListener('submit', async e => {
  e.preventDefault()

  const correo   = document.getElementById('correo').value.trim()
  const password = document.getElementById('password').value.trim()
  const errorMsg  = document.getElementById('errorMsg')
  const errorText = document.getElementById('errorText')

  if (!correo || !password) {
    errorText.textContent = 'Por favor completa todos los campos.'
    errorMsg.style.display = 'block'
    return
  }

  errorMsg.style.display = 'none'

  //
  // Ejemplo:
  // const res = await fetch('http://localhost:8000/login', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ correo, password })
  // })
  // const data = await res.json()
  // if (data.rol === 'admin')      window.location.href = '/admin/dashboard'
  // if (data.rol === 'maestro')    window.location.href = '/maestro/dashboard'
  // if (data.rol === 'estudiante') window.location.href = '/estudiante/dashboard'
})