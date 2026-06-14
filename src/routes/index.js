'use strict';
const express = require('express');
const router = express.Router();

router.use('/tipos-documento', require('./tipoDocumento.routes'));
router.use('/tipos-habitacion', require('./tipoHabitacion.routes'));
router.use('/clientes', require('./cliente.routes'));
router.use('/habitaciones', require('./habitacion.routes'));
router.use('/reservas', require('./reserva.routes'));
router.use('/detalle-reservas', require('./detalleReserva.routes'));
router.use('/facturas', require('./factura.routes'));

module.exports = router;
