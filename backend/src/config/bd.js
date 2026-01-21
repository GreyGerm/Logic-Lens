/**
 * @file bd.js
 * @module DataBase
 */
const {Pool} = require('pg'); //'pg' = PostgreSQL

require('dotenv').config(); //obtiene los datos del .env

/**
 * Pool de conexión
 * se usa un pool en vez de un cliente para hacer multiples consultas
 * @type {Pool}
 */
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : undefined,
});

//Verifica la conexion con la base de datos
pool.query('SELECT NOW()')
.then(() => console.log('Conexión con la base de datos establecida exitosamente'))
.catch(err=>console.error('Error al conectar a PostgreSQL: ',err.message));

module.exports= pool;

//Cerrar el pool al apagar el servidor
process.on('SIGINT', async () => {
    await pool.end().then(() => process.exit(0));
});