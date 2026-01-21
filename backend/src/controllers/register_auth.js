const pool = require('../config/bd');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const registerUser = async (req, res) => {
    const { username, email, password } = req.body; 

    // Revisa si los campos estan rellenados
    if (!username || !email || !password) {
        return res.status(400).json({ message: 'Todos los campos son obligatorios' });
    }
    
    try{
        // Primero revisamos si existe ese usuario
        const userCheck = await pool.query('SELECT * FROM "Usuarios" WHERE email = $1', [email]);

        if (userCheck.rows.length > 0) {
            return res.status(400).json({ message: 'El usuario ya está registrado' });
        }

        //Se encripta la contraseña
        const sal = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, sal);

        const query = `
            INSERT INTO "Usuarios" (nombre_usuario, email, password_hash) 
            VALUES ($1, $2, $3) 
            RETURNING id_usuario, nombre_usuario, email
        `;
        const values= [username, email, hashedPassword];
        const newUser = await pool.query(query, values);

        //Se procede a generar un token que contiene el id del usuario
        const token = jwt.sign(
            {id:newUser.rows[0].id_usuario},
            process.env.JWT_SECRET,
            {expiresIn: '24h'}
        )

        return res.status(201).json({ 
            message: 'Usuario registrado con éxito', 
            user: newUser.rows[0],
            token: token
        });
    }
    catch (err){
        
        return res.status(500).json({
            message: `Error en el servidor ${err.detail}`,
            error: err.message,
            detail: err.detail,
            stack: err.stack 
        });
    }
}

module.exports = registerUser;