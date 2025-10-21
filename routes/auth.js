const express = require('express');
const router = express.Router();

// Mostrar login (sin layout)
router.get('/login', (req, res) => {
  res.render('login', { title: 'Iniciar sesión', layout: false, error: null });
});

// Procesar login
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (username === 'admin' && password === '1234') {
    req.session.user = username;
    res.redirect('/home');
  } else {
    res.render('login', { title: 'Iniciar sesión', layout: false, error: 'Usuario o contraseña incorrectos' });
  }
});

// Logout
router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/login');
});

module.exports = router;
