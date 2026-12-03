const express = require('express');
const conectarBaseDatos = require('./../conectarBD/conectarBD');
const cors = require('cors');

const servidor = express();

conectarBaseDatos();

servidor.use(cors());

servidor.use(express.json());

servidor.use('/compras',require('./rutas/compra'));

servidor.listen(8002,()=>{
    console.log('Servidor operativo en el puerto 8002')
})