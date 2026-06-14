'use strict';
const { DetalleReserva, Reserva, Habitacion, TipoHabitacion } = require('../../models');
const { createCrudController } = require('./baseController');

module.exports = createCrudController(DetalleReserva, {
  include: [Reserva, { model: Habitacion, include: [TipoHabitacion] }]
});
