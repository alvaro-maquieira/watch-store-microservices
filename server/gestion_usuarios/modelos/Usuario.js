const mongoose = require('mongoose');

const esquemaUsuario = new mongoose.Schema({
    Rol:{
        type: String,
        enum:['Administrador','Cliente']
    }
},{collection: 'usuarios'})

module.exports = mongoose.model('Usuario',esquemaUsuario);