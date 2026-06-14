'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Factura extends Model {
    static associate(models) {
      Factura.belongsTo(models.Reserva, { foreignKey: 'idReserva' });
    }
  }
  Factura.init({
    fechaEmision: DataTypes.DATE,
    subtotal: DataTypes.DECIMAL(10, 2),
    impuestos: DataTypes.DECIMAL(10, 2),
    total: DataTypes.DECIMAL(10, 2),
    estadoPago: DataTypes.STRING,
    idReserva: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Factura',
  });
  return Factura;
};
