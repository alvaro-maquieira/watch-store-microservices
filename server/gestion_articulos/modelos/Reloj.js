const mongoose = require('mongoose');

const esquemaReloj = new mongoose.Schema({
    Marca: String,
    Modelo: String,
    Mecanismo: {
        type: String,
        enum: ['Cuarzo','Automatico','Mecanico','Solar']
    },
    Resistencia_al_agua: Boolean,
    Descripcion: String,
    Cantidad: Number,
    Precio: Number
},{collection:'relojes'})

module.exports = mongoose.model('Reloj',esquemaReloj);