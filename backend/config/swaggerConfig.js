const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de TramitesFacil',
      version: '1.0.0',
      description: 'Sistema de gestión de trámites gubernamentales y citas',
    },
    servers: [
      {
        url: `http://localhost:4000`, //Aca enlazamos con el puerto
      },
    ],
  },
  apis: ['./routes/*.js'], // Donde están las anotaciones de la docu de swagger, el * esta indicando todos los archivos de la carpeta routes
};

const swaggerSpec = swaggerJSDoc(options);
module.exports = swaggerSpec;