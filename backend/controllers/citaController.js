// citaController.js
const Citas = require('../models/citaModel')

exports.getAllCitas = async (req, res) => {
    try {
        const citas = await Citas.getAll();
        res.json(citas);
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

exports.getCitaById = async (req, res) => {
    try {
        const { id } = req.params;
        const cita = await Citas.getCitaById(id);
        if (cita) {
            res.json(cita);
        } else {
            res.status(404).json({ error: 'Cita no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.addCita = async (req, res) => {
    try {
        const { usuario_id, oficina_id, tramite_id, fecha_cita, hora_cita, estado } = req.body;
        if (!usuario_id || !oficina_id || !tramite_id || !fecha_cita || !hora_cita) {
            return res.status(400).json({ error: 'Usuario, oficina, trámite, fecha y hora son requeridos' });
        }
        const newCitaId = await Citas.addCita(usuario_id, oficina_id, tramite_id, fecha_cita, hora_cita, estado);
        res.status(201).json({ message: 'Cita agendada exitosamente', id: newCitaId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.updateCita = async (req, res) => {
    try {
        const { id } = req.params;
        const { usuario_id, oficina_id, tramite_id, fecha_cita, hora_cita, estado } = req.body;
        if (!usuario_id || !oficina_id || !tramite_id || !fecha_cita || !hora_cita) {
            return res.status(400).json({ error: 'Todos los campos son requeridos' });
        }
        const changedRows = await Citas.updateCita(id, usuario_id, oficina_id, tramite_id, fecha_cita, hora_cita, estado);
        if (changedRows > 0) {
            res.json({ message: 'Cita actualizada exitosamente' });
        } else {
            res.status(404).json({ error: 'Cita no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.deleteCita = async (req, res) => {
    try {
        const { id } = req.params;
        const affectedRows = await Citas.deleteCita(id);
        if (affectedRows > 0) {
            res.json({ message: 'Cita cancelada exitosamente' });
        } else {
            res.status(404).json({ error: 'Cita no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.getCitasPorUsuario = async (req, res) => {
    try {
        const { usuario_id } = req.params;
        const citas = await Citas.getCitasPorUsuario(usuario_id);
        res.json(citas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.getCitasPorOficina = async (req, res) => {
    try {
        const { oficina_id } = req.params;
        const citas = await Citas.getCitasPorOficina(oficina_id);
        res.json(citas);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.cambiarEstadoCita = async (req, res) => {
    try {
        const { id } = req.params;
        const { estado } = req.body;
        if (!estado) {
            return res.status(400).json({ error: 'El estado es requerido' });
        }
        const changedRows = await Citas.cambiarEstadoCita(id, estado);
        if (changedRows > 0) {
            res.json({ message: 'Estado de cita actualizado exitosamente' });
        } else {
            res.status(404).json({ error: 'Cita no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}