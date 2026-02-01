//Se obtiene el pool, la encriptacion y el jsonwebtoken
const {pool} = require('../config/bd');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

//Funcion asincrona para registrar el usuario
const loginUser = async (req, res) => {
    /*Obtiene los datos del body del component de vue
    username puede ser tanto usuario como correo*/
    const { username, password } = req.body;

    //Si no hay usuarios o contraseña colocados
    if (!username || !password) {
        return res.status(400).json({ message: 'Todos los campos son obligatorios' });
    }

    try {
        
        const query = `
            SELECT id, nombre_usuario, correo, password_hash, rol 
            FROM "usuarios" 
            WHERE LOWER(nombre_usuario) = LOWER($1) OR LOWER(correo) = LOWER($1)`;

        const userRes = await pool.query(query, [username]);

        //Si no hay ningun usuario registrado con ese nombre
        if (userRes.rows.length === 0) {
            return res.status(400).json({ message: 'Usuario o contraseña incorrectos' });
        }


        const user = userRes.rows[0];
       

        //Verifica si tienen la misma contraseña
        const samePassword = await bcrypt.compare(password, user.password_hash);
        
        if (!samePassword) {
            return res.status(400).json({ message: 'Usuario o contraseña incorrectos' });
        }

        // Genera el token con el rol, permite que el middleware 'adminVerification' lea el rol sin ir a la DB
        const token = jwt.sign(
            { 
                id: user.id, 
                rol: user.rol 
            }, 
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        // Envia el token para que el AuthStore de Vue sepa si mostrar el botón de Admin
        return res.status(200).json({
            message: 'Inicio de sesión exitoso',
            token,
            user: {
                id: user.id,
                username: user.nombre_usuario,
                email: user.correo,
                rol: user.rol 
            }
        });
    } catch (err) {
        //si hay algun error
        return res.status(500).json({
            message: 'Error interno en el servidor: ' + err.message
        });
    }
}

//exportamos la funcion
module.exports = loginUser;