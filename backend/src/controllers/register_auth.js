const {pool} = require('../config/bd');
const {AUTH} = require('../config/bdQueries');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const registerUser = async (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ message: "Faltan datos en el formulario" });
    }

    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        // Encriptamos la contraseña
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // se inserta el usuario en la base de datos
        const userRes = await client.query(AUTH.REGISTER, [username, email, hashedPassword]);
        //guardamos el resultado en una nueva variable
        const newUser = userRes.rows[0];

        // Se crea el perfil de usuario
        await client.query(AUTH.CREATE_PROFILE, [
            newUser.id,
            '¡Hola! Soy nuevo en LogicLens.',
            '/default-avatar.png'
        ]);

        await client.query('COMMIT');

        //procesamos el token del registro del usuario
        const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET, { expiresIn: '24h' });

        res.status(201).json({
            token,
            user: {
                id: newUser.id,
                username: newUser.nombre_usuario,
                email: newUser.correo
            }
        });

    } catch (err) {
        await client.query('ROLLBACK');
        console.log("Hubo un error al registrar el usuario: " + err.message);

        res.status(500).json({
            message: 'Error en el servidor: ' + err.message
        });
    } finally {
        client.release();
    }
};

module.exports = registerUser;
