'use strict';
const { Factura, Reserva, Cliente } = require('../../models');
const { createCrudController } = require('./baseController');

const includeOptions = [{ model: Reserva, include: [Cliente] }];

const baseController = createCrudController(Factura, { include: includeOptions });

const IVA = 0.21;

// Genera la factura de una reserva existente, calculando subtotal, impuestos y total.
async function create(req, res) {
  try {
    const { idReserva, estadoPago } = req.body;

    const reserva = await Reserva.findByPk(idReserva);
    if (!reserva) {
      return res.status(404).json({ error: 'Reserva no encontrada' });
    }

    const facturaExistente = await Factura.findOne({ where: { idReserva } });
    if (facturaExistente) {
      return res.status(400).json({ error: 'La reserva ya tiene una factura asociada' });
    }

    const subtotal = parseFloat(reserva.total);
    const impuestos = subtotal * IVA;
    const total = subtotal + impuestos;

    const factura = await Factura.create({
      fechaEmision: new Date(),
      subtotal,
      impuestos,
      total,
      estadoPago: estadoPago || 'pendiente',
      idReserva
    });

    res.status(201).json(factura);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

module.exports = {
  ...baseController,
  create
};
