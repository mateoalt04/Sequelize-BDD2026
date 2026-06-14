'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Reservas', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      fechaHoraReserva: {
        type: Sequelize.DATE
      },
      fechaHoraEntrada: {
        type: Sequelize.DATE
      },
      fechaHoraSalida: {
        type: Sequelize.DATE
      },
      total: {
        type: Sequelize.DECIMAL(10, 2)
      },
      estado: {
        type: Sequelize.STRING
      },
      idCliente: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Clientes',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Reservas');
  }
};
