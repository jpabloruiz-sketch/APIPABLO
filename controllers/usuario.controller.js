const modeloCliente = require('../models/usuario.model');

exports.home = (req, res) => {
    res.render('pages/index', {
        palabra: "¡Bienvenido a Top Mascotas!",
        mascotas: [
            { tagline: "El perro más fiel", born: "2021" },
            { tagline: "Un gato muy independiente", born: "2023" }
        ]
    });
};


exports.registrar = async (req, res) => {
    try {

        await ListarUsuario.create({
            nombre: req.body.nombre,
            email: req.body.email,
            telefono: req.body.telefono
        });

        res.redirect('/');

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

exports.actualizar = async (req, res) => {

    try {

        await modeloUsuario.findOneAndUpdate(
            { email: req.params.correo },
            {
                nombre: req.body.nombre,
                telefono: req.body.telefono
            }
        );

        res.redirect('/');

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

exports.eliminar = async (req, res) => {

    try {

        await modeloUsuario.findOneAndDelete({
            email: req.params.correo
        });

        res.redirect('/');

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};