const express = require('express');
const conectarBaseDatos = require('./../conectarBD/conectarBD');
const cors = require('cors');

const servidor = express();

conectarBaseDatos();

servidor.use(cors());

servidor.use(express.json());

servidor.use('/relojes',require('./rutas/reloj'));

servidor.listen(8000,()=>{
    console.log('Servidor operativo en el puerto 8000');
})