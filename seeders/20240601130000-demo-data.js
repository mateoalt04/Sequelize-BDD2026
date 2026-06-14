'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    await queryInterface.bulkInsert('TipoDocumentos', [
      { id: 1, descripcion: 'DNI', createdAt: now, updatedAt: now },
      { id: 2, descripcion: 'Pasaporte', createdAt: now, updatedAt: now },
      { id: 3, descripcion: 'Cedula', createdAt: now, updatedAt: now }
    ]);

    await queryInterface.bulkInsert('TipoHabitacions', [
      { id: 1, descripcion: 'Individual', precio: 15000.00, createdAt: now, updatedAt: now },
      { id: 2, descripcion: 'Doble', precio: 22000.00, createdAt: now, updatedAt: now },
      { id: 3, descripcion: 'Suite', precio: 38000.00, createdAt: now, updatedAt: now }
    ]);

    await queryInterface.bulkInsert('Habitacions', [
      { id: 1, numero: 101, capacidad: 1, estado: 'disponible', idTipoHabitacion: 1, createdAt: now, updatedAt: now },
      { id: 2, numero: 102, capacidad: 1, estado: 'disponible', idTipoHabitacion: 1, createdAt: now, updatedAt: now },
      { id: 3, numero: 201, capacidad: 2, estado: 'disponible', idTipoHabitacion: 2, createdAt: now, updatedAt: now },
      { id: 4, numero: 202, capacidad: 2, estado: 'disponible', idTipoHabitacion: 2, createdAt: now, updatedAt: now },
      { id: 5, numero: 301, capacidad: 4, estado: 'disponible', idTipoHabitacion: 3, createdAt: now, updatedAt: now }
    ]);

    await queryInterface.bulkInsert('Clientes', [
      {
        id: 1,
        nombre: 'Mateo',
        apellido: 'Altamirano',
        telefono: '3531111111',
        numeroDocumento: '40111222',
        email: 'mateoaltamiranop04@gmail.com',
        direccion: 'San Martin 123, Villa Maria',
        idTipoDoc: 1,
        createdAt: now,
        updatedAt: now
      },
      {
        id: 2,
        nombre: 'Trinidad',
        apellido: 'Albarracin',
        telefono: '3532222222',
        numeroDocumento: '40222333',
        email: 'trinialbarracin13@gmail.com',
        direccion: 'Belgrano 456, Villa Maria',
        idTipoDoc: 1,
        createdAt: now,
        updatedAt: now
      },
      {
        id: 3,
        nombre: 'Lara',
        apellido: 'Anselmi',
        telefono: '3533333333',
        numeroDocumento: 'AAB123456',
        email: 'anselmilara28@gmail.com',
        direccion: 'Rivadavia 789, Villa Maria',
        idTipoDoc: 2,
        createdAt: now,
        updatedAt: now
      }
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Clientes', null, {});
    await queryInterface.bulkDelete('Habitacions', null, {});
    await queryInterface.bulkDelete('TipoHabitacions', null, {});
    await queryInterface.bulkDelete('TipoDocumentos', null, {});
  }
};
