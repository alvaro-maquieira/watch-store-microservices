const express = require('express');
const conectarBaseDatos = require('./../conectarBD/conectarBD');
const cors = require('cors');

const servidor = express();

conectarBaseDatos();

servidor.use(cors());

servidor.use(express.json());

servidor.use('/usuarios',require('./rutas/usuario'));

servidor.listen(8004,()=>{
    console.log('Servidor operativo en el puerto 8004');
})