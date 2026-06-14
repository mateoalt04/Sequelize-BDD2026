'use strict';
const { TipoDocumento } = require('../../models');
const { createCrudController } = require('./baseController');

module.exports = createCrudController(TipoDocumento);
