'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class TipoDocumento extends Model {
    static associate(models) {
      TipoDocumento.hasMany(models.Cliente, { foreignKey: 'idTipoDoc' });
    }
  }
  TipoDocumento.init({
    descripcion: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'TipoDocumento',
  });
  return TipoDocumento;
};
