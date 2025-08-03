const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Importar la instancia de sequelize desde models/index.js
const { sequelize } = require('./models');

// Importar rutas
const alumnoRoutes = require('./routes/alumnoRoutes');
const profesorRoutes = require('./routes/profesorRoutes');
const cursoRoutes = require('./routes/cursoRoutes');
const testRoutes = require('./routes/testRoutes');


// Usar rutas
app.use('/api/alumnos', alumnoRoutes);
app.use('/api/profesores', profesorRoutes);
app.use('/api/cursos', cursoRoutes);
app.use('/api/test', testRoutes);

// Probar conexión y sincronizar tablas
async function main() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexión con PostgreSQL exitosa');

    // Sincronizar modelos con la base de datos
    await sequelize.sync({ alter: true }); // o { force: true } para borrar y crear tablas

    // Arrancar servidor
    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error('❌ Error al conectar con la base de datos:', error);
  }
}

main();
