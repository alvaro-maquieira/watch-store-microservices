const mongoose = require('mongoose');
const conectarBaseDatos=async()=>{
    await mongoose.connect('mongodb://localhost:27017/proyecto')
}
module.exports = conectarBaseDatos;