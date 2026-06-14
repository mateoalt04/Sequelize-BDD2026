'use strict';
const { Cliente, TipoDocumento } = require('../../models');
const { createCrudController } = require('./baseController');

module.exports = createCrudController(Cliente, { include: [TipoDocumento] });
