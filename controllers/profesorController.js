const Profesor = require('../models/Profesor');

// Listar todos los profesores
exports.getAllProfesores = async (req, res) => {
  try {
    const profesores = await Profesor.findAll();
    res.json(profesores);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener profesores', error });
  }
};

// Obtener profesor por ID
exports.getProfesorById = async (req, res) => {
  try {
    const { id } = req.params;
    const profesor = await Profesor.findByPk(id);
    if (!profesor) return res.status(404).json({ message: 'Profesor no encontrado' });
    res.json(profesor);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener profesor', error });
  }
};

// Crear profesor
exports.createProfesor = async (req, res) => {
  try {
    const profesor = await Profesor.create(req.body);
    res.status(201).json(profesor);
  } catch (error) {
    res.status(400).json({ message: 'Error al crear profesor', error });
  }
};

// Actualizar profesor
exports.updateProfesor = async (req, res) => {
  try {
    const { id } = req.params;
    const profesor = await Profesor.findByPk(id);
    if (!profesor) return res.status(404).json({ message: 'Profesor no encontrado' });

    await profesor.update(req.body);
    res.json(profesor);
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar profesor', error });
  }
};

// Eliminar profesor
exports.deleteProfesor = async (req, res) => {
  try {
    const { id } = req.params;
    const profesor = await Profesor.findByPk(id);
    if (!profesor) return res.status(404).json({ message: 'Profesor no encontrado' });

    await profesor.destroy();
    res.json({ message: 'Profesor eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar profesor', error });
  }
};
