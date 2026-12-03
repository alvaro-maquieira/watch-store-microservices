const express = require('express');
const router = express.Router();
const controladorUsuario = require('../controladores/controladorUsuario');

router.post('/',controladorUsuario.crearUsuario);
router.get('/',controladorUsuario.consultarUsuarios);
router.put('/:id',controladorUsuario.modificarUsuario);
router.get('/:id',controladorUsuario.consultarRol);
router.delete('/:id',controladorUsuario.eliminarUsuario);

module.exports = router;