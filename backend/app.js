const express = require("express");
const cors = require('cors'); // Ya lo tienes instalado
require('dotenv').config();

const api = express();

// AGREGAR ESTO - Configurar CORS
api.use(cors({
  origin: 'http://localhost:3000', // URL del frontend React
  credentials: true
}));

api.use(express.json());

// ...
 
const express = require("express");
require('dotenv').config();
const apiKeyAuth = require('./middlewares/api_key')
const oficinaRoutes = require('./routes/oficinaRoutes')
const tramiteRoutes = require('./routes/tramiteRoutes')
const citaRoutes = require('./routes/citaRoutes')
const usuarioRoutes = require('./routes/usuarioRoutes')
const authRoutes = require('./routes/authRoutes')

//swagger
const swaggerUI = require('swagger-ui-express');
const swaggerSpec = require('./config/swaggerConfig');

const api = express();
api.use(express.json());
api.use('/docs', swaggerUI.serve, swaggerUI.setup(swaggerSpec));
api.use(apiKeyAuth)
api.use('/api/oficinas', oficinaRoutes)
api.use('/api/tramites', tramiteRoutes)
api.use('/api/citas', citaRoutes)
api.use('/api/usuarios', usuarioRoutes)
api.use('/api/auth', authRoutes)

module.exports = api;