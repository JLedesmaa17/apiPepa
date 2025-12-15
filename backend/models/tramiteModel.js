// tramiteModel.js
const db = require('../config/db')

exports.getAll = async () => {
    const [rows] = await db.query('SELECT * FROM tramites')
    return rows;
}

exports.getTramiteById = async (id) => {
    const [rows] = await db.query('SELECT * FROM tramites WHERE tramite_id = ?', [id]);
    return rows[0];
}

exports.addTramite = async (nombre, descripcion, precio, duracion_estimada, requisitos) => {
    const [result] = await db.query(
        'INSERT INTO tramites (nombre, descripcion, precio, duracion_estimada, requisitos) VALUES (?, ?, ?, ?, ?)', 
        [nombre, descripcion, precio, duracion_estimada, requisitos]
    );
    return result.insertId;
}

exports.updateTramite = async (id, nombre, descripcion, precio, duracion_estimada, requisitos) => {
    const [result] = await db.query(
        'UPDATE tramites SET nombre = ?, descripcion = ?, precio = ?, duracion_estimada = ?, requisitos = ? WHERE tramite_id = ?', 
        [nombre, descripcion, precio, duracion_estimada, requisitos, id]
    );
    return result.changedRows;
}

exports.deleteTramite = async (id) => {
    const [result] = await db.query('DELETE FROM tramites WHERE tramite_id = ?', [id]);
    return result.affectedRows;
}

exports.getTramitesPorOficina = async (oficina_id) => {
    const [rows] = await db.query(`
        SELECT t.*, ot.disponible 
        FROM tramites t 
        JOIN oficina_tramites ot ON t.tramite_id = ot.tramite_id 
        WHERE ot.oficina_id = ?
    `, [oficina_id]);
    return rows;
}