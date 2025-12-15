// oficinaController.js
const Oficinas = require('../models/oficinaModel')

exports.getAllOficinas = async (req, res) => {
    try {
        const oficinas = await Oficinas.getAll();
        res.json(oficinas);
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

exports.getOficinaById = async (req, res) => {
    try {
        const { id } = req.params;
        const oficina = await Oficinas.getOficinaById(id);
        if (oficina) {
            res.json(oficina);
        } else {
            res.status(404).json({ error: 'Oficina no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.addOficina = async (req, res) => {
    try {
        const { nombre, direccion, telefono, email, ciudad, provincia, horario_apertura, horario_cierre } = req.body;
        if (!nombre || !direccion || !ciudad || !provincia) {
            return res.status(400).json({ error: 'Nombre, dirección, ciudad y provincia son requeridos' });
        }
        const newOficinaId = await Oficinas.addOficina(nombre, direccion, telefono, email, ciudad, provincia, horario_apertura, horario_cierre);
        res.status(201).json({ message: 'Oficina agregada exitosamente', id: newOficinaId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.updateOficina = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, direccion, telefono, email, ciudad, provincia, horario_apertura, horario_cierre } = req.body;
        if (!nombre || !direccion || !ciudad || !provincia) {
            return res.status(400).json({ error: 'Todos los campos principales son requeridos' });
        }
        const changedRows = await Oficinas.updateOficina(id, nombre, direccion, telefono, email, ciudad, provincia, horario_apertura, horario_cierre);
        if (changedRows > 0) {
            res.json({ message: 'Oficina actualizada exitosamente' });
        } else {
            res.status(404).json({ error: 'Oficina no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.deleteOficina = async (req, res) => {
    try {
        const { id } = req.params;
        const affectedRows = await Oficinas.deleteOficina(id);
        if (affectedRows > 0) {
            res.json({ message: 'Oficina eliminada exitosamente' });
        } else {
            res.status(404).json({ error: 'Oficina no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.getHorariosOficina = async (req, res) => {
    try {
        const { id } = req.params;
        const horarios = await Oficinas.getHorariosOficina(id);
        res.json(horarios);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}