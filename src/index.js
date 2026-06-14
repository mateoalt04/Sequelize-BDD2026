'use strict';
const express = require("express");
const { sequelize } = require("../models");
const routes = require("./routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ mensaje: "API Sistema de Gestion Hotelera funcionando correctamente" });
});

app.use("/api", routes);

async function start() {
  try {
    await sequelize.authenticate();
    console.log("Conexion a la base de datos establecida correctamente.");
  } catch (error) {
    console.error("No se pudo conectar a la base de datos:", error.message);
  }

  app.listen(PORT, () => console.log("Servidor corriendo en puerto " + PORT));
}

start();
