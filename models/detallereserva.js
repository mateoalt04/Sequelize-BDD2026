'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class DetalleReserva extends Model {
    static associate(models) {
      DetalleReserva.belongsTo(models.Reserva, { foreignKey: 'idReserva' });
      DetalleReserva.belongsTo(models.Habitacion, { foreignKey: 'idHabitacion' });
    }
  }
  DetalleReserva.init({
    precioHistorico: DataTypes.DECIMAL(10, 2),
    idReserva: DataTypes.INTEGER,
    idHabitacion: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'DetalleReserva',
  });
  return DetalleReserva;
};
