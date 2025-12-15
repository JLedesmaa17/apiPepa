const app = require('./app')
const port = process.env.PORT || 4000;
app.listen(port, () => {
    console.log(`Servidor TramitesFacil corriendo en el puerto ${port}`);
    console.log(`Documentación Swagger disponible en: http://localhost:${port}/docs`);
});