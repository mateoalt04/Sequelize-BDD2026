'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Cliente extends Model {
    static associate(models) {
      Cliente.belongsTo(models.TipoDocumento, { foreignKey: 'idTipoDoc' });
      Cliente.hasMany(models.Reserva, { foreignKey: 'idCliente' });
    }
  }
  Cliente.init({
    nombre: DataTypes.STRING,
    apellido: DataTypes.STRING,
    telefono: DataTypes.STRING,
    numeroDocumento: DataTypes.STRING,
    email: DataTypes.STRING,
    direccion: DataTypes.STRING,
    idTipoDoc: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Cliente',
  });
  return Cliente;
};
