'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Reserva extends Model {
    static associate(models) {
      Reserva.belongsTo(models.Cliente, { foreignKey: 'idCliente' });
      Reserva.hasMany(models.DetalleReserva, { foreignKey: 'idReserva' });
      Reserva.hasOne(models.Factura, { foreignKey: 'idReserva' });
    }
  }
  Reserva.init({
    fechaHoraReserva: DataTypes.DATE,
    fechaHoraEntrada: DataTypes.DATE,
    fechaHoraSalida: DataTypes.DATE,
    total: DataTypes.DECIMAL(10, 2),
    estado: DataTypes.STRING,
    idCliente: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Reserva',
  });
  return Reserva;
};
