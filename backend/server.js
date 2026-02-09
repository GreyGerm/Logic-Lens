/**
 * @file server.js
 * @description Archivo principal para el servidor de logic lens.
 * Orquesta todo el sistema y módulos, rutas de API, middlewares, y las conexiones a otros servidores (DB, docker)
 * @author Hermes <hermesugueto@gmail.com>
 */


//#region Configuracion y cargasde módulos
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const ApiRouter = require('./src/routes/api.js');
const path = require('path');
const app = express();
//#endregion

/** @type {number|string} Puerto de escucha del servidor */
const PORT = process.env.PORT || 8000;


/**
 * Configuración de CORS (Cross-Origin Resources Sharing)
 * @todo En producción, restringir 'origin' a dominios específicos.
 */
app.use(cors({
    origin: '*',
    methods: ['GET','POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type','Authorization'],
    credentials: true,
}));
app.use((req, res, next) => {
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  next();
});

app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

/**
 * Rutas
 * @description Prefijo global para la API REST
*/
app.use('/api', ApiRouter);

/**
 * Endpoint de salud del sistema (Health Check)
 * @name HealthCheck
 * @path {GET} /
 */
app.get('/',(_req,res)=>{
    res.send('La API está funcionando está funcionando correctamente.');
});

/**
 * Inicia el servidor en el puerto especificado.
 * @fires app#listen
 */
app.listen(PORT, ()=>{
    console.log(`El servidor está corriendo en http://localhost:${PORT}`);
});
