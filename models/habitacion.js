'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Habitacion extends Model {
    static associate(models) {
      Habitacion.belongsTo(models.TipoHabitacion, { foreignKey: 'idTipoHabitacion' });
      Habitacion.hasMany(models.DetalleReserva, { foreignKey: 'idHabitacion' });
    }
  }
  Habitacion.init({
    numero: DataTypes.INTEGER,
    capacidad: DataTypes.INTEGER,
    estado: DataTypes.STRING,
    idTipoHabitacion: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Habitacion',
  });
  return Habitacion;
};
