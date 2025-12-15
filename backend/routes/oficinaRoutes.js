// oficinaRoutes.js
const express = require('express')
const router = express.Router()
const oficinaController = require('../controllers/oficinaController')

/**
 * @swagger
 * tags:
 *   name: Oficinas
 *   description: Gestión de oficinas gubernamentales
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Oficina:
 *       type: object
 *       required:
 *         - nombre
 *         - direccion
 *         - ciudad
 *         - provincia
 *       properties:
 *         oficina_id:
 *           type: integer
 *           description: ID único de la oficina
 *         nombre:
 *           type: string
 *           description: Nombre de la oficina
 *         direccion:
 *           type: string
 *           description: Dirección de la oficina
 *         telefono:
 *           type: string
 *           description: Teléfono de contacto
 *         email:
 *           type: string
 *           description: Email de contacto
 *         ciudad:
 *           type: string
 *           description: Ciudad donde está ubicada
 *         provincia:
 *           type: string
 *           description: Provincia donde está ubicada
 *         horario_apertura:
 *           type: string
 *           description: Hora de apertura
 *         horario_cierre:
 *           type: string
 *           description: Hora de cierre
 */

/**
 * @swagger
 * /api/oficinas:
 *   get:
 *     summary: Obtener todas las oficinas
 *     tags: [Oficinas]
 *     responses:
 *       200:
 *         description: Lista de todas las oficinas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Oficina'
 *       500:
 *         description: Error del servidor
 */
router.get('/', oficinaController.getAllOficinas);

/**
 * @swagger
 * /api/oficinas/{id}:
 *   get:
 *     summary: Obtener oficina por ID
 *     tags: [Oficinas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la oficina
 *     responses:
 *       200:
 *         description: Datos de la oficina
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Oficina'
 *       404:
 *         description: Oficina no encontrada
 *       500:
 *         description: Error del servidor
 */
router.get('/:id', oficinaController.getOficinaById);

/**
 * @swagger
 * /api/oficinas:
 *   post:
 *     summary: Crear una nueva oficina
 *     tags: [Oficinas]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - direccion
 *               - ciudad
 *               - provincia
 *             properties:
 *               nombre:
 *                 type: string
 *               direccion:
 *                 type: string
 *               telefono:
 *                 type: string
 *               email:
 *                 type: string
 *               ciudad:
 *                 type: string
 *               provincia:
 *                 type: string
 *               horario_apertura:
 *                 type: string
 *               horario_cierre:
 *                 type: string
 *     responses:
 *       201:
 *         description: Oficina creada exitosamente
 *       400:
 *         description: Datos inválidos
 *       500:
 *         description: Error del servidor
 */
router.post('/', oficinaController.addOficina);

/**
 * @swagger
 * /api/oficinas/{id}:
 *   put:
 *     summary: Actualizar una oficina
 *     tags: [Oficinas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la oficina
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - direccion
 *               - ciudad
 *               - provincia
 *             properties:
 *               nombre:
 *                 type: string
 *               direccion:
 *                 type: string
 *               telefono:
 *                 type: string
 *               email:
 *                 type: string
 *               ciudad:
 *                 type: string
 *               provincia:
 *                 type: string
 *               horario_apertura:
 *                 type: string
 *               horario_cierre:
 *                 type: string
 *     responses:
 *       200:
 *         description: Oficina actualizada exitosamente
 *       404:
 *         description: Oficina no encontrada
 *       500:
 *         description: Error del servidor
 */
router.put('/:id', oficinaController.updateOficina);

/**
 * @swagger
 * /api/oficinas/{id}:
 *   delete:
 *     summary: Eliminar una oficina
 *     tags: [Oficinas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la oficina
 *     responses:
 *       200:
 *         description: Oficina eliminada exitosamente
 *       404:
 *         description: Oficina no encontrada
 *       500:
 *         description: Error del servidor
 */
router.delete('/:id', oficinaController.deleteOficina);

/**
 * @swagger
 * /api/oficinas/{id}/horarios:
 *   get:
 *     summary: Obtener horarios de una oficina
 *     tags: [Oficinas]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la oficina
 *     responses:
 *       200:
 *         description: Horarios de la oficina
 *       500:
 *         description: Error del servidor
 */
router.get('/:id/horarios', oficinaController.getHorariosOficina);

module.exports = router;