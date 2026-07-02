require('./config/connectiondb');
const express = require('express');
const path = require('path'); 
const clienteController = require('./controllers/cliente.controller');
const usuarioController = require('./controllers/usuario.controller');
const servicioController = require('./controllers/servicio.controller');
const enrutamiento = require('./routes/enrutamiento.router');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.set('view engine', 'ejs');

// Configuración de rutas
app.use('/api/v1', enrutamiento);
app.get('/', clienteController.listar);

// Tus otras rutas de servicios...
app.get('/servicios', servicioController.listar);
// ... resto de rutas ...

app.listen(8080, () => {
    console.log("Servidor corriendo en http://localhost:8080");
});