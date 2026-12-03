const mongoose = require('mongoose');

const esquemaCompra = new mongoose.Schema({
    ID_Articulo: String,
    ID_Cliente: String,
    Cantidad: Number,
    Existencias: Boolean,
    Nombre_comprador: String,
    Direccion_envio: String
},{collection: 'compras'})

module.exports = mongoose.model('Compra',esquemaCompra);