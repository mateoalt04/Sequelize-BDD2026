'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class TipoHabitacion extends Model {
    static associate(models) {
      TipoHabitacion.hasMany(models.Habitacion, { foreignKey: 'idTipoHabitacion' });
    }
  }
  TipoHabitacion.init({
    descripcion: DataTypes.STRING,
    precio: DataTypes.DECIMAL(10, 2)
  }, {
    sequelize,
    modelName: 'TipoHabitacion',
  });
  return TipoHabitacion;
};
