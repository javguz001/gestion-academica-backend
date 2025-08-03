const Curso = require('../models/Curso');

exports.obtenerCursos = async (req, res) => {
  try {
    const cursos = await Curso.findAll();
    res.json(cursos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener cursos' });
  }
};

exports.obtenerCursoPorId = async (req, res) => {
  try {
    const curso = await Curso.findByPk(req.params.id);
    if (!curso) return res.status(404).json({ mensaje: 'Curso no encontrado' });
    res.json(curso);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener el curso' });
  }
};

exports.crearCurso = async (req, res) => {
  try {
    const nuevoCurso = await Curso.create(req.body);
    res.status(201).json(nuevoCurso);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear el curso' });
  }
};

exports.actualizarCurso = async (req, res) => {
  try {
    const curso = await Curso.findByPk(req.params.id);
    if (!curso) return res.status(404).json({ mensaje: 'Curso no encontrado' });

    await curso.update(req.body);
    res.json(curso);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar el curso' });
  }
};

exports.eliminarCurso = async (req, res) => {
  try {
    const curso = await Curso.findByPk(req.params.id);
    if (!curso) return res.status(404).json({ mensaje: 'Curso no encontrado' });

    await curso.destroy();
    res.json({ mensaje: 'Curso eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar el curso' });
  }
};
