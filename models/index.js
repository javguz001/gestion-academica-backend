const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const Alumno = require('./Alumno')(sequelize);
const Profesor = require('./Profesor')(sequelize);
const Curso = require('./Curso')(sequelize);
const CursoProfesor = require('./CursoProfesor')(sequelize);

// Relaciones entre modelos
Profesor.belongsToMany(Curso, { through: CursoProfesor });
Curso.belongsToMany(Profesor, { through: CursoProfesor });

// Exporta la instancia de sequelize y los modelos
module.exports = {
  sequelize,
  Alumno,
  Profesor,
  Curso,
  CursoProfesor,
};
