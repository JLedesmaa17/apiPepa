// tramiteRoutes.js
const express = require('express')
const router = express.Router()
const tramiteController = require('../controllers/tramiteController')

/**
 * @swagger
 * tags:
 *   name: Trámites
 *   description: Gestión de trámites disponibles
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Tramite:
 *       type: object
 *       required:
 *         - nombre
 *         - descripcion
 *       properties:
 *         tramite_id:
 *           type: integer
 *           description: ID único del trámite
 *         nombre:
 *           type: string
 *           description: Nombre del trámite
 *         descripcion:
 *           type: string
 *           description: Descripción detallada del trámite
 *         precio:
 *           type: number
 *           format: float
 *           description: Costo del trámite
 *         duracion_estimada:
 *           type: string
 *           description: Tiempo estimado para completar el trámite
 *         requisitos:
 *           type: string
 *           description: Documentos y requisitos necesarios
 */

/**
 * @swagger
 * /api/tramites:
 *   get:
 *     summary: Obtener todos los trámites
 *     tags: [Trámites]
 *     responses:
 *       200:
 *         description: Lista de todos los trámites
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Tramite'
 *       500:
 *         description: Error del servidor
 */
router.get('/', tramiteController.getAllTramites);

/**
 * @swagger
 * /api/tramites/{id}:
 *   get:
 *     summary: Obtener trámite por ID
 *     tags: [Trámites]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del trámite
 *     responses:
 *       200:
 *         description: Datos del trámite
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Tramite'
 *       404:
 *         description: Trámite no encontrado
 *       500:
 *         description: Error del servidor
 */
router.get('/:id', tramiteController.getTramiteById);

/**
 * @swagger
 * /api/tramites:
 *   post:
 *     summary: Crear un nuevo trámite
 *     tags: [Trámites]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - descripcion
 *             properties:
 *               nombre:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               precio:
 *                 type: number
 *                 format: float
 *               duracion_estimada:
 *                 type: string
 *               requisitos:
 *                 type: string
 *     responses:
 *       201:
 *         description: Trámite creado exitosamente
 *       400:
 *         description: Datos inválidos
 *       500:
 *         description: Error del servidor
 */
router.post('/', tramiteController.addTramite);

/**
 * @swagger
 * /api/tramites/{id}:
 *   put:
 *     summary: Actualizar un trámite
 *     tags: [Trámites]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del trámite
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - descripcion
 *             properties:
 *               nombre:
 *                 type: string
 *               descripcion:
 *                 type: string
 *               precio:
 *                 type: number
 *                 format: float
 *               duracion_estimada:
 *                 type: string
 *               requisitos:
 *                 type: string
 *     responses:
 *       200:
 *         description: Trámite actualizado exitosamente
 *       404:
 *         description: Trámite no encontrado
 *       500:
 *         description: Error del servidor
 */
router.put('/:id', tramiteController.updateTramite);

/**
 * @swagger
 * /api/tramites/{id}:
 *   delete:
 *     summary: Eliminar un trámite
 *     tags: [Trámites]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del trámite
 *     responses:
 *       200:
 *         description: Trámite eliminado exitosamente
 *       404:
 *         description: Trámite no encontrado
 *       500:
 *         description: Error del servidor
 */
router.delete('/:id', tramiteController.deleteTramite);

/**
 * @swagger
 * /api/tramites/oficina/{oficina_id}:
 *   get:
 *     summary: Obtener trámites disponibles en una oficina
 *     tags: [Trámites]
 *     parameters:
 *       - in: path
 *         name: oficina_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la oficina
 *     responses:
 *       200:
 *         description: Trámites disponibles en la oficina
 *       500:
 *         description: Error del servidor
 */
router.get('/oficina/:oficina_id', tramiteController.getTramitesPorOficina);

module.exports = router;