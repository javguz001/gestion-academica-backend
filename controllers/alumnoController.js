const { Alumno } = require('../models');

// Listar todos los alumnos
exports.getAllAlumnos = async (req, res) => {
  try {
    const alumnos = await Alumno.findAll();
    res.json(alumnos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener alumnos', error });
  }
};

// Obtener alumno por id
exports.getAlumnoById = async (req, res) => {
  try {
    const { id } = req.params;
    const alumno = await Alumno.findByPk(id);
    if (!alumno) return res.status(404).json({ message: 'Alumno no encontrado' });
    res.json(alumno);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener alumno', error });
  }
};

// Crear alumno
exports.createAlumno = async (req, res) => {
  try {
    const alumno = await Alumno.create(req.body);
    res.status(201).json(alumno);
  } catch (error) {
    console.error('Error al crear alumno:', error);  // <-- Aquí imprime el error en consola
    res.status(400).json({ message: 'Error al crear alumno', error: error.message });
  }
};


// Actualizar alumno
exports.updateAlumno = async (req, res) => {
  try {
    const { id } = req.params;
    const alumno = await Alumno.findByPk(id);
    if (!alumno) return res.status(404).json({ message: 'Alumno no encontrado' });

    await alumno.update(req.body);
    res.json(alumno);
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar alumno', error });
  }
};

// Eliminar alumno
exports.deleteAlumno = async (req, res) => {
  try {
    const { id } = req.params;
    const alumno = await Alumno.findByPk(id);
    if (!alumno) return res.status(404).json({ message: 'Alumno no encontrado' });

    await alumno.destroy();
    res.json({ message: 'Alumno eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar alumno', error });
  }
};
