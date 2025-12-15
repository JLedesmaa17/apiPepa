// usuarioModel.js
const db = require('../config/db')

exports.getAll = async () => {
    const [rows] = await db.query('SELECT usuario_id, nombre, apellido, email, telefono, dni, direccion, fecha_registro FROM usuarios')
    return rows;
}

exports.getUsuarioById = async (id) => {
    const [rows] = await db.query('SELECT usuario_id, nombre, apellido, email, telefono, dni, direccion, fecha_registro FROM usuarios WHERE usuario_id = ?', [id]);
    return rows[0];
}

exports.getUsuarioByEmail = async (email) => {
    const [rows] = await db.query('SELECT * FROM usuarios WHERE email = ?', [email]);
    return rows[0];
}

exports.getUsuarioByDNI = async (dni) => {
    const [rows] = await db.query('SELECT * FROM usuarios WHERE dni = ?', [dni]);
    return rows[0];
}

exports.addUsuarioWithPassword = async (nombre, apellido, email, telefono, dni, direccion, password) => {
    const [result] = await db.query(
        'INSERT INTO usuarios (nombre, apellido, email, telefono, dni, direccion, password) VALUES (?, ?, ?, ?, ?, ?, ?)', 
        [nombre, apellido, email, telefono, dni, direccion, password]
    );
    return result.insertId;
}

exports.updateUsuario = async (id, nombre, apellido, email, telefono, dni, direccion) => {
    const [result] = await db.query(
        'UPDATE usuarios SET nombre = ?, apellido = ?, email = ?, telefono = ?, dni = ?, direccion = ? WHERE usuario_id = ?', 
        [nombre, apellido, email, telefono, dni, direccion, id]
    );
    return result.changedRows;
}

exports.deleteUsuario = async (id) => {
    const [result] = await db.query('DELETE FROM usuarios WHERE usuario_id = ?', [id]);
    return result.affectedRows;
}