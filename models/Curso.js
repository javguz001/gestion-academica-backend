const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Curso', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    descripcion: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    creditos: {
      type: DataTypes.INTEGER,
      allowNull: true,
    }
  }, {
    tableName: 'cursos',
    timestamps: true,
  });
};
