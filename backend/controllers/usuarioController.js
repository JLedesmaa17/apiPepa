// usuarioController.js
const Usuarios = require('../models/usuarioModel')

exports.getAllUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuarios.getAll();
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

exports.getUsuarioById = async (req, res) => {
    try {
        const { id } = req.params;
        const usuario = await Usuarios.getUsuarioById(id);
        if (usuario) {
            res.json(usuario);
        } else {
            res.status(404).json({ error: 'Usuario no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.updateUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, apellido, email, telefono, dni, direccion } = req.body;
        if (!nombre || !apellido || !email || !dni) {
            return res.status(400).json({ error: 'Todos los campos principales son requeridos' });
        }
        const changedRows = await Usuarios.updateUsuario(id, nombre, apellido, email, telefono, dni, direccion);
        if (changedRows > 0) {
            res.json({ message: 'Usuario actualizado exitosamente' });
        } else {
            res.status(404).json({ error: 'Usuario no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.deleteUsuario = async (req, res) => {
    try {
        const { id } = req.params;
        const affectedRows = await Usuarios.deleteUsuario(id);
        if (affectedRows > 0) {
            res.json({ message: 'Usuario eliminado exitosamente' });
        } else {
            res.status(404).json({ error: 'Usuario no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}