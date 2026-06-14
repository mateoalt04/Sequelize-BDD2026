'use strict';

function createCrudController(model, options = {}) {
  const { include } = options;

  return {
    async findAll(req, res) {
      try {
        const records = await model.findAll({ include });
        res.json(records);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    },

    async findOne(req, res) {
      try {
        const record = await model.findByPk(req.params.id, { include });
        if (!record) {
          return res.status(404).json({ error: `${model.name} no encontrado` });
        }
        res.json(record);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    },

    async create(req, res) {
      try {
        const record = await model.create(req.body);
        res.status(201).json(record);
      } catch (error) {
        res.status(400).json({ error: error.message });
      }
    },

    async update(req, res) {
      try {
        const record = await model.findByPk(req.params.id);
        if (!record) {
          return res.status(404).json({ error: `${model.name} no encontrado` });
        }
        await record.update(req.body);
        res.json(record);
      } catch (error) {
        res.status(400).json({ error: error.message });
      }
    },

    async remove(req, res) {
      try {
        const record = await model.findByPk(req.params.id);
        if (!record) {
          return res.status(404).json({ error: `${model.name} no encontrado` });
        }
        await record.destroy();
        res.status(204).send();
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    }
  };
}

module.exports = { createCrudController };
