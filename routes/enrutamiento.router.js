const express = require('express');
const router = express.Router();

const clienteController = require('../controllers/cliente.controller');
console.log(clienteController);

router.get('/formulario', clienteController.formulario);

router.post('/enviar-email', (req, res) => {
    const { email, mensaje } = req.body;
    console.log("Recibido correo de:", email);
    console.log("Mensaje:", mensaje);

    // Aquí llamarás a tu lógica de Nodemailer
    res.send("¡Gracias! Tu mensaje ha sido enviado.");
});


router.get('/clientes/:email', clienteController.consultarId);

router.post('/clientes', clienteController.registrar);

router.post(
    '/clientes/editar/:email',
    clienteController.actualizar
);

router.post(
    '/clientes/eliminar/:email',
    clienteController.eliminar
);

router.post('/enviar-email', async (req, res) => {
    const { email, mensaje } = req.body;
    
   
    await emailService.sendEmail(email, "Nuevo contacto desde la Landing", mensaje);
    
    res.send("¡Gracias! Tu mensaje ha sido enviado.");
});

module.exports = router;