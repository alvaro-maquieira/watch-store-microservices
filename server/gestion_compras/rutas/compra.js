const express = require('express');
const router = express.Router();
const controladorCompra = require('../controladores/controladorCompra');

router.get('/relojes',controladorCompra.consultarRelojes);
router.get('/relojes/:id',controladorCompra.consultarReloj);
router.put('/relojes/:id',controladorCompra.modificarReloj);
router.post('/',controladorCompra.crearCompra);
router.get('/',controladorCompra.consultarCompras);
router.put('/:id',controladorCompra.modificarCompra);
router.get('/:id',controladorCompra.consultarCompra);
router.delete('/:id',controladorCompra.eliminarCompra);

module.exports = router;