/**
 * @file bd.js
 * @module DataBase
 */
const {Pool} = require('pg'); //'pg' = PostgreSQL

require('dotenv').config({ path: '../.env' }); //obtiene los datos del .env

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
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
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