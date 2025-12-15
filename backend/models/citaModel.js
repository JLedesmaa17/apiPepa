// citaModel.js
const db = require('../config/db')

exports.getAll = async () => {
    const [rows] = await db.query(`
        SELECT c.*, 
               u.nombre as usuario_nombre, u.apellido as usuario_apellido, u.email as usuario_email,
               o.nombre as oficina_nombre, o.direccion as oficina_direccion,
               t.nombre as tramite_nombre, t.descripcion as tramite_descripcion
        FROM citas c
        JOIN usuarios u ON c.usuario_id = u.usuario_id
        JOIN oficinas o ON c.oficina_id = o.oficina_id
        JOIN tramites t ON c.tramite_id = t.tramite_id
    `)
    return rows;
}

exports.getCitaById = async (id) => {
    const [rows] = await db.query(`
        SELECT c.*, 
               u.nombre as usuario_nombre, u.apellido as usuario_apellido, u.email as usuario_email, u.telefono as usuario_telefono,
               o.nombre as oficina_nombre, o.direccion as oficina_direccion, o.telefono as oficina_telefono,
               t.nombre as tramite_nombre, t.descripcion as tramite_descripcion, t.precio as tramite_precio
        FROM citas c
        JOIN usuarios u ON c.usuario_id = u.usuario_id
        JOIN oficinas o ON c.oficina_id = o.oficina_id
        JOIN tramites t ON c.tramite_id = t.tramite_id
        WHERE c.cita_id = ?
    `, [id]);
    return rows[0];
}

exports.addCita = async (usuario_id, oficina_id, tramite_id, fecha_cita, hora_cita, estado = 'pendiente') => {
    const [result] = await db.query(
        'INSERT INTO citas (usuario_id, oficina_id, tramite_id, fecha_cita, hora_cita, estado) VALUES (?, ?, ?, ?, ?, ?)', 
        [usuario_id, oficina_id, tramite_id, fecha_cita, hora_cita, estado]
    );
    return result.insertId;
}

exports.updateCita = async (id, usuario_id, oficina_id, tramite_id, fecha_cita, hora_cita, estado) => {
    const [result] = await db.query(
        'UPDATE citas SET usuario_id = ?, oficina_id = ?, tramite_id = ?, fecha_cita = ?, hora_cita = ?, estado = ? WHERE cita_id = ?', 
        [usuario_id, oficina_id, tramite_id, fecha_cita, hora_cita, estado, id]
    );
    return result.changedRows;
}

exports.deleteCita = async (id) => {
    const [result] = await db.query('DELETE FROM citas WHERE cita_id = ?', [id]);
    return result.affectedRows;
}

exports.getCitasPorUsuario = async (usuario_id) => {
    const [rows] = await db.query(`
        SELECT c.*, 
               o.nombre as oficina_nombre, o.direccion as oficina_direccion,
               t.nombre as tramite_nombre, t.descripcion as tramite_descripcion
        FROM citas c
        JOIN oficinas o ON c.oficina_id = o.oficina_id
        JOIN tramites t ON c.tramite_id = t.tramite_id
        WHERE c.usuario_id = ?
        ORDER BY c.fecha_cita DESC, c.hora_cita DESC
    `, [usuario_id]);
    return rows;
}

exports.getCitasPorOficina = async (oficina_id) => {
    const [rows] = await db.query(`
        SELECT c.*, 
               u.nombre as usuario_nombre, u.apellido as usuario_apellido, u.telefono as usuario_telefono,
               t.nombre as tramite_nombre, t.descripcion as tramite_descripcion
        FROM citas c
        JOIN usuarios u ON c.usuario_id = u.usuario_id
        JOIN tramites t ON c.tramite_id = t.tramite_id
        WHERE c.oficina_id = ?
        ORDER BY c.fecha_cita DESC, c.hora_cita DESC
    `, [oficina_id]);
    return rows;
}

exports.cambiarEstadoCita = async (id, estado) => {
    const [result] = await db.query('UPDATE citas SET estado = ? WHERE cita_id = ?', [estado, id]);
    return result.changedRows;
}