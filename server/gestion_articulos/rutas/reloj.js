const express = require('express');
const router = express.Router();
const controladorReloj = require('../controladores/controladorReloj');

router.post('/',controladorReloj.crearReloj);
router.get('/',controladorReloj.consultarRelojes);
router.put('/:id',controladorReloj.modificarReloj);
router.get('/:id',controladorReloj.consultarReloj);
router.delete('/:id',controladorReloj.eliminarReloj);

module.exports = router;