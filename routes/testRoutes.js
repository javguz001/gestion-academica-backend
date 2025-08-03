const express = require('express');
const router = express.Router();
const { sequelize } = require('../models');

router.get('/', async (req, res) => {
  try {
    await sequelize.authenticate(); // probar conexión
    res.json({ message: '✅ Servidor activo y conexión a DB OK' });
  } catch (error) {
    res.status(500).json({ message: '❌ Error en conexión a la base de datos', error: error.message });
  }
});

module.exports = router;
