// authRoutes.js
const express = require('express')
const router = express.Router()
const authController = require('../controllers/authController')

/**
 * @swagger
 * tags:
 *   name: Autenticación
 *   description: Gestión de autenticación de usuarios
 */

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Iniciar sesión
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: usuario@ejemplo.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: miContraseña123
 *     responses:
 *       200:
 *         description: Login exitoso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Login exitoso
 *                 usuario:
 *                   type: object
 *                   properties:
 *                     usuario_id:
 *                       type: integer
 *                     nombre:
 *                       type: string
 *                     apellido:
 *                       type: string
 *                     email:
 *                       type: string
 *                     telefono:
 *                       type: string
 *                     dni:
 *                       type: string
 *                     direccion:
 *                       type: string
 *       400:
 *         description: Datos inválidos
 *       401:
 *         description: Credenciales inválidas
 *       500:
 *         description: Error del servidor
 */
router.post('/login', authController.login);

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Registrar un nuevo usuario
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - apellido
 *               - email
 *               - dni
 *               - password
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: Juan
 *               apellido:
 *                 type: string
 *                 example: Pérez
 *               email:
 *                 type: string
 *                 format: email
 *                 example: juan.perez@ejemplo.com
 *               telefono:
 *                 type: string
 *                 example: "+54911234567"
 *               dni:
 *                 type: string
 *                 example: "12345678"
 *               direccion:
 *                 type: string
 *                 example: "Av. Siempre Viva 123"
 *               password:
 *                 type: string
 *                 format: password
 *                 example: miContraseña123
 *     responses:
 *       201:
 *         description: Usuario registrado exitosamente
 *       400:
 *         description: Datos inválidos
 *       409:
 *         description: Email o DNI ya registrado
 *       500:
 *         description: Error del servidor
 */
router.post('/register', authController.register);

/**
 * @swagger
 * /api/auth/mis-citas/{usuario_id}:
 *   get:
 *     summary: Obtener todas las citas de un usuario
 *     tags: [Autenticación]
 *     parameters:
 *       - in: path
 *         name: usuario_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario
 *     responses:
 *       200:
 *         description: Lista de citas del usuario
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   cita_id:
 *                     type: integer
 *                   fecha_cita:
 *                     type: string
 *                     format: date
 *                   hora_cita:
 *                     type: string
 *                   estado:
 *                     type: string
 *                   oficina_nombre:
 *                     type: string
 *                   oficina_direccion:
 *                     type: string
 *                   tramite_nombre:
 *                     type: string
 *                   tramite_descripcion:
 *                     type: string
 *       500:
 *         description: Error del servidor
 */
const citaController = require('../controllers/citaController')
router.get('/mis-citas/:usuario_id', citaController.getCitasPorUsuario);

module.exports = router;