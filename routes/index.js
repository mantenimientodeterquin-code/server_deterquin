const express = require('express');
const router = express.Router();

// Middleware de protección
function authMiddleware(req, res, next) {
  if (req.session.user) {
    return next();
  }
  res.redirect('/login');
}

// Redirigir raíz al login
router.get('/', (req, res) => res.redirect('/login'));

// Home protegido
router.get('/home', authMiddleware, (req, res) => {
  res.render('partials/home', { title: 'Inicio | Panel IoT' });
});

// Dashboard protegido
router.get('/dashboard', authMiddleware, (req, res) => {
  res.render('partials/dashboard', { title: 'Dashboard | Panel IoT' });
});

// 404
router.use((req, res) => res.status(404).send('<h2>Página no encontrada</h2>'));

module.exports = router;
