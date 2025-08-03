const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('CursoProfesor', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
  }, {
    tableName: 'curso_profesor',
    timestamps: false,
  });
};
