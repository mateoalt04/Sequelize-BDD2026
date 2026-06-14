'use strict';
const { TipoHabitacion } = require('../../models');
const { createCrudController } = require('./baseController');

module.exports = createCrudController(TipoHabitacion);
