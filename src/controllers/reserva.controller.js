'use strict';
const {
  sequelize,
  Reserva,
  Cliente,
  DetalleReserva,
  Habitacion,
  TipoHabitacion,
  Factura
} = require('../../models');
const { createCrudController } = require('./baseController');

const includeOptions = [
  { model: Cliente },
  { model: DetalleReserva, include: [{ model: Habitacion, include: [TipoHabitacion] }] },
  { model: Factura }
];

const baseController = createCrudController(Reserva, { include: includeOptions });

const MS_POR_DIA = 1000 * 60 * 60 * 24;

// Crea una reserva junto con su detalle (una o varias habitaciones) y
// calcula el total en base al precio del tipo de habitacion y las noches de estadia.
async function create(req, res) {
  const { fechaHoraEntrada, fechaHoraSalida, idCliente, habitaciones, estado } = req.body;

  if (!Array.isArray(habitaciones) || habitaciones.length === 0) {
    return res.status(400).json({ error: 'Debe especificar al menos una habitacion (habitaciones: [ids])' });
  }

  const entrada = new Date(fechaHoraEntrada);
  const salida = new Date(fechaHoraSalida);

  if (Number.isNaN(entrada.getTime()) || Number.isNaN(salida.getTime()) || salida <= entrada) {
    return res.status(400).json({ error: 'Las fechas de entrada/salida son invalidas' });
  }

  const noches = Math.max(1, Math.ceil((salida - entrada) / MS_POR_DIA));

  const transaction = await sequelize.transaction();
  try {
    const habitacionesDb = await Habitacion.findAll({
      where: { id: habitaciones },
      include: [TipoHabitacion],
      transaction
    });

    if (habitacionesDb.length !== habitaciones.length) {
      throw new Error('Una o mas habitaciones no existen');
    }

    const total = habitacionesDb.reduce((acumulado, habitacion) => {
      const precio = parseFloat(habitacion.TipoHabitacion.precio);
      return acumulado + precio * noches;
    }, 0);

    const reserva = await Reserva.create({
      fechaHoraReserva: new Date(),
      fechaHoraEntrada: entrada,
      fechaHoraSalida: salida,
      total,
      estado: estado || 'pendiente',
      idCliente
    }, { transaction });

    for (const habitacion of habitacionesDb) {
      await DetalleReserva.create({
        idReserva: reserva.id,
        idHabitacion: habitacion.id,
        precioHistorico: habitacion.TipoHabitacion.precio
      }, { transaction });
    }

    await transaction.commit();

    const reservaCompleta = await Reserva.findByPk(reserva.id, { include: includeOptions });
    res.status(201).json(reservaCompleta);
  } catch (error) {
    await transaction.rollback();
    res.status(400).json({ error: error.message });
  }
}

module.exports = {
  ...baseController,
  create
};
