// tramiteController.js
const Tramites = require('../models/tramiteModel')

exports.getAllTramites = async (req, res) => {
    try {
        const tramites = await Tramites.getAll();
        res.json(tramites);
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

exports.getTramiteById = async (req, res) => {
    try {
        const { id } = req.params;
        const tramite = await Tramites.getTramiteById(id);
        if (tramite) {
            res.json(tramite);
        } else {
            res.status(404).json({ error: 'Trámite no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.addTramite = async (req, res) => {
    try {
        const { nombre, descripcion, precio, duracion_estimada, requisitos } = req.body;
        if (!nombre || !descripcion) {
            return res.status(400).json({ error: 'Nombre y descripción son requeridos' });
        }
        const newTramiteId = await Tramites.addTramite(nombre, descripcion, precio, duracion_estimada, requisitos);
        res.status(201).json({ message: 'Trámite agregado exitosamente', id: newTramiteId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.updateTramite = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion, precio, duracion_estimada, requisitos } = req.body;
        if (!nombre || !descripcion) {
            return res.status(400).json({ error: 'Nombre y descripción son requeridos' });
        }
        const changedRows = await Tramites.updateTramite(id, nombre, descripcion, precio, duracion_estimada, requisitos);
        if (changedRows > 0) {
            res.json({ message: 'Trámite actualizado exitosamente' });
        } else {
            res.status(404).json({ error: 'Trámite no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.deleteTramite = async (req, res) => {
    try {
        const { id } = req.params;
        const affectedRows = await Tramites.deleteTramite(id);
        if (affectedRows > 0) {
            res.json({ message: 'Trámite eliminado exitosamente' });
        } else {
            res.status(404).json({ error: 'Trámite no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.getTramitesPorOficina = async (req, res) => {
    try {
        const { oficina_id } = req.params;
        const tramites = await Tramites.getTramitesPorOficina(oficina_id);
        res.json(tramites);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}