// citaRoutes.js
const express = require('express')
const router = express.Router()
const citaController = require('../controllers/citaController')

/**
 * @swagger
 * tags:
 *   name: Citas
 *   description: Gestión de citas para trámites
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Cita:
 *       type: object
 *       required:
 *         - usuario_id
 *         - oficina_id
 *         - tramite_id
 *         - fecha_cita
 *         - hora_cita
 *       properties:
 *         cita_id:
 *           type: integer
 *           description: ID único de la cita
 *         usuario_id:
 *           type: integer
 *           description: ID del usuario
 *         oficina_id:
 *           type: integer
 *           description: ID de la oficina
 *         tramite_id:
 *           type: integer
 *           description: ID del trámite
 *         fecha_cita:
 *           type: string
 *           format: date
 *           description: Fecha de la cita
 *         hora_cita:
 *           type: string
 *           format: time
 *           description: Hora de la cita
 *         estado:
 *           type: string
 *           enum: [pendiente, confirmada, cancelada, completada]
 *           description: Estado de la cita
 *         fecha_creacion:
 *           type: string
 *           format: date-time
 *           description: Fecha de creación de la cita
 */

/**
 * @swagger
 * /api/citas:
 *   get:
 *     summary: Obtener todas las citas
 *     tags: [Citas]
 *     responses:
 *       200:
 *         description: Lista de todas las citas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Cita'
 *       500:
 *         description: Error del servidor
 */
router.get('/', citaController.getAllCitas);

/**
 * @swagger
 * /api/citas/{id}:
 *   get:
 *     summary: Obtener cita por ID
 *     tags: [Citas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la cita
 *     responses:
 *       200:
 *         description: Datos de la cita
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Cita'
 *       404:
 *         description: Cita no encontrada
 *       500:
 *         description: Error del servidor
 */
router.get('/:id', citaController.getCitaById);

/**
 * @swagger
 * /api/citas:
 *   post:
 *     summary: Agendar una nueva cita
 *     tags: [Citas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - usuario_id
 *               - oficina_id
 *               - tramite_id
 *               - fecha_cita
 *               - hora_cita
 *             properties:
 *               usuario_id:
 *                 type: integer
 *               oficina_id:
 *                 type: integer
 *               tramite_id:
 *                 type: integer
 *               fecha_cita:
 *                 type: string
 *                 format: date
 *               hora_cita:
 *                 type: string
 *                 format: time
 *               estado:
 *                 type: string
 *                 enum: [pendiente, confirmada, cancelada, completada]
 *                 default: pendiente
 *     responses:
 *       201:
 *         description: Cita agendada exitosamente
 *       400:
 *         description: Datos inválidos
 *       500:
 *         description: Error del servidor
 */
router.post('/', citaController.addCita);

/**
 * @swagger
 * /api/citas/{id}:
 *   put:
 *     summary: Actualizar una cita
 *     tags: [Citas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la cita
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - usuario_id
 *               - oficina_id
 *               - tramite_id
 *               - fecha_cita
 *               - hora_cita
 *             properties:
 *               usuario_id:
 *                 type: integer
 *               oficina_id:
 *                 type: integer
 *               tramite_id:
 *                 type: integer
 *               fecha_cita:
 *                 type: string
 *                 format: date
 *               hora_cita:
 *                 type: string
 *                 format: time
 *               estado:
 *                 type: string
 *                 enum: [pendiente, confirmada, cancelada, completada]
 *     responses:
 *       200:
 *         description: Cita actualizada exitosamente
 *       404:
 *         description: Cita no encontrada
 *       500:
 *         description: Error del servidor
 */
router.put('/:id', citaController.updateCita);

/**
 * @swagger
 * /api/citas/{id}:
 *   delete:
 *     summary: Cancelar una cita
 *     tags: [Citas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la cita
 *     responses:
 *       200:
 *         description: Cita cancelada exitosamente
 *       404:
 *         description: Cita no encontrada
 *       500:
 *         description: Error del servidor
 */
router.delete('/:id', citaController.deleteCita);

/**
 * @swagger
 * /api/citas/usuario/{usuario_id}:
 *   get:
 *     summary: Obtener citas de un usuario
 *     tags: [Citas]
 *     parameters:
 *       - in: path
 *         name: usuario_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario
 *     responses:
 *       200:
 *         description: Citas del usuario
 *       500:
 *         description: Error del servidor
 */
router.get('/usuario/:usuario_id', citaController.getCitasPorUsuario);

/**
 * @swagger
 * /api/citas/oficina/{oficina_id}:
 *   get:
 *     summary: Obtener citas de una oficina
 *     tags: [Citas]
 *     parameters:
 *       - in: path
 *         name: oficina_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la oficina
 *     responses:
 *       200:
 *         description: Citas de la oficina
 *       500:
 *         description: Error del servidor
 */
router.get('/oficina/:oficina_id', citaController.getCitasPorOficina);

/**
 * @swagger
 * /api/citas/{id}/estado:
 *   put:
 *     summary: Cambiar estado de una cita
 *     tags: [Citas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la cita
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - estado
 *             properties:
 *               estado:
 *                 type: string
 *                 enum: [pendiente, confirmada, cancelada, completada]
 *     responses:
 *       200:
 *         description: Estado de cita actualizado exitosamente
 *       404:
 *         description: Cita no encontrada
 *       500:
 *         description: Error del servidor
 */
router.put('/:id/estado', citaController.cambiarEstadoCita);

module.exports = router;