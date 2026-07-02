const mongoose = require('../config/connectiondb');

const usuarioSchema = new mongoose.Schema({
    correo: {
        type: String,
        required: [true, 'El correo es obligatorio'],
        unique: [true, 'El correo debe ser unico']
    },
    contraseña: {
        type: String,
        required: [7, 'ingresaste una conytrasña muy corta'],
        unique: [10, 'ingresaste una conytrasña muy larga']
    },
    rol: {
        type: String,
        default: 'inventario',
        enum: ['cliente', 'empleado', 'admin']
    }
}, { versionKey: false });

module.exports = mongoose.model('Usuario', usuarioSchema);