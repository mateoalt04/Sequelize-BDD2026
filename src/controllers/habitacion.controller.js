'use strict';
const { Habitacion, TipoHabitacion } = require('../../models');
const { createCrudController } = require('./baseController');

module.exports = createCrudController(Habitacion, { include: [TipoHabitacion] });
