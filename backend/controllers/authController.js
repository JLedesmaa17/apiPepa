// authController.js
const Usuarios = require('../models/usuarioModel')

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ error: 'Email y contraseña son requeridos' });
        }

        // Buscar usuario por email
        const usuario = await Usuarios.getUsuarioByEmail(email);
        
        if (!usuario) {
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        // Verificar contraseña (comparación directa)
        if (usuario.password !== password) {
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }

        // No enviar la contraseña en la respuesta
        const { password: _, ...usuarioSinPassword } = usuario;
        
        res.json({ 
            message: 'Login exitoso',
            usuario: usuarioSinPassword
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.register = async (req, res) => {
    try {
        const { nombre, apellido, email, telefono, dni, direccion, password } = req.body;
        
        if (!nombre || !apellido || !email || !dni || !password) {
            return res.status(400).json({ error: 'Nombre, apellido, email, DNI y contraseña son requeridos' });
        }

        // Verificar si el email ya existe
        const usuarioExistente = await Usuarios.getUsuarioByEmail(email);
        if (usuarioExistente) {
            return res.status(409).json({ error: 'El email ya está registrado' });
        }

        // Verificar si el DNI ya existe
        const dniExistente = await Usuarios.getUsuarioByDNI(dni);
        if (dniExistente) {
            return res.status(409).json({ error: 'El DNI ya está registrado' });
        }

        const newUsuarioId = await Usuarios.addUsuarioWithPassword(
            nombre, 
            apellido, 
            email, 
            telefono, 
            dni, 
            direccion, 
            password
        );
        
        res.status(201).json({ 
            message: 'Usuario registrado exitosamente', 
            id: newUsuarioId 
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}