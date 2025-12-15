// oficinaModel.js
const db = require('../config/db')

exports.getAll = async () => {
    const [rows] = await db.query('SELECT * FROM oficinas')
    return rows;
}

exports.getOficinaById = async (id) => {
    const [rows] = await db.query('SELECT * FROM oficinas WHERE oficina_id = ?', [id]);
    return rows[0];
}

exports.addOficina = async (nombre, direccion, telefono, email, ciudad, provincia, horario_apertura, horario_cierre) => {
    const [result] = await db.query(
        'INSERT INTO oficinas (nombre, direccion, telefono, email, ciudad, provincia, horario_apertura, horario_cierre) VALUES (?, ?, ?, ?, ?, ?, ?, ?)', 
        [nombre, direccion, telefono, email, ciudad, provincia, horario_apertura, horario_cierre]
    );
    return result.insertId;
}

exports.updateOficina = async (id, nombre, direccion, telefono, email, ciudad, provincia, horario_apertura, horario_cierre) => {
    const [result] = await db.query(
        'UPDATE oficinas SET nombre = ?, direccion = ?, telefono = ?, email = ?, ciudad = ?, provincia = ?, horario_apertura = ?, horario_cierre = ? WHERE oficina_id = ?', 
        [nombre, direccion, telefono, email, ciudad, provincia, horario_apertura, horario_cierre, id]
    );
    return result.changedRows;
}

exports.deleteOficina = async (id) => {
    const [result] = await db.query('DELETE FROM oficinas WHERE oficina_id = ?', [id]);
    return result.affectedRows;
}

exports.getHorariosOficina = async (oficina_id) => {
    const [rows] = await db.query(`
        SELECT h.*, o.nombre as oficina_nombre 
        FROM horarios h 
        JOIN oficinas o ON h.oficina_id = o.oficina_id 
        WHERE h.oficina_id = ?
    `, [oficina_id]);
    return rows;
}