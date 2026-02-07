/**
 * @file bd.js
 * @description Gestión de la conexión a PostgreSQL mediante Pool de conexiones.
 * @module DataBase
 */

//#region Configuracioens e importaciones
const {Pool} = require('pg'); //PostgreSQL
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../../.env')}); //obtiene los datos del .env
//#endregion
/**
 * Pool de conexión
 * se usa un pool en vez de un cliente para hacer multiples consultas
 * @type {Pool}
 */
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: String(process.env.DB_PASSWORD), 
    port: parseInt(process.env.DB_PORT) || 5432,
    // Configuraciones de rendimiento
    max: 20,                       // Máximo de clientes simultáneos
    idleTimeoutMillis: 30000,      // Tiempo para cerrar clientes inactivos
    connectionTimeoutMillis: 2000, // Tiempo límite para establecer conexión
});

pool.on('error', (err)=>{
    console.error('Error inesperado en el pool de Postgre');
});

//Verifica la conexion con la base de datos
pool.query('SELECT NOW()')
.then(() => console.log('Conexión con la base de datos establecida exitosamente'))
.catch(err=>console.error('Error al conectar a PostgreSQL: ',err.message));

module.exports={
    query: (text, params) => pool.query(text,params),
    pool, 
};

//Cerrar el pool al apagar el servidor
process.on('SIGINT', async () => {
    await pool.end().then(() => process.exit(0));
});