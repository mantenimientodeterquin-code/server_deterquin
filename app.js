// Importamos el framework Express para crear el servidor. manejar rutas y usar layouts (plantillas base) en EJS
const express = require('express');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');
const session = require('express-session');// Importamos express-session para manejar sesiones de usuario (login/logout)
const indexRouter = require('./routes/index');// Importamos las rutas principales de la aplicación (home y dashboard)


const authRouter = require('./routes/auth');// Importamos las rutas de autenticación (login y logout)
const app = express();// Creamos la aplicación Express
const PORT = 3000;// Definimos el puerto donde correrá el servidor


// ---------------- Configuración de EJS y layouts ------------------
app.set('view engine', 'ejs');// Decimos a Express que use EJS como motor de vistas
app.set('views', path.join(__dirname, 'views')); // Definimos la carpeta donde se encuentran nuestras vistas
app.use(expressLayouts);
app.set('layout', 'layout'); // Indicamos cuál es el layout por defecto que usarán las vistas (layout.ejs)e

// ---------------- Archivos estáticos y body parser ------------------

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// ---------------- Configuración de sesiones ------------------

// Configuramos express-session para manejar sesiones de usuarios
app.use(session({
  secret: 'mi_secreto_seguro', // Clave secreta para firmar la sesión
  resave: false,               // No guardar sesión si no se ha modificado
  saveUninitialized: true,     // Guardar sesión aunque no tenga datos
  cookie: { maxAge: 60 * 60 * 1000 } // Tiempo de vida de la sesión (1 hora)
}));

// ---------------- Rutas de la aplicación ------------------

app.use('/', authRouter);// Rutas de autenticación: login y logout
app.use('/', indexRouter);// Rutas principales: home y dashboard

// ---------------- Iniciar el servidor ------------------

// Ponemos la app a escuchar en el puerto definido
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor corriendo en http://127.0.0.1:${PORT}`);
});
