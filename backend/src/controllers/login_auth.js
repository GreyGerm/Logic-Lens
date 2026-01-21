const pool = require('../config/bd');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const loginUser = async (req,res) => {
    //puede obtenerse el usuario mediante el email o el nombre
    const {username, password} = req.body;

    if(!username || !password){
        return res.status(400).json({message: 'Todos los campos son obligatorios'});
    }

    try{
        //query para obtener el usuario mediante el nombre de usuario o email
        const query = `
        SELECT id_usuario, nombre_usuario, email, password_hash
        FROM "Usuarios"
        WHERE LOWER(nombre_usuario) = LOWER($1) OR LOWER(email) = LOWER($1)` ;
        
        const userRes = await pool.query(query, [username]);
        
        // si no existe ningun usuario con esos datos
        if(userRes.rows.length === 0){
            return res.status(400).json({message: 'Usuario o contraseña incorrectos'});
        }

        //obtenemos el usuario del resultado
        const user = userRes.rows[0];
console.log('Password plano que llega:', password);
console.log('Largo del hash en la DB:', user.password_hash.length);
console.log('Hash completo de la DB:', user.password_hash);
        //comparar la contraseña enviada con la de la base de datos
        const samePassword = await bcrypt.compare(password, user.password_hash);

        if(!samePassword){
            return res.status(400).json({ message: 'Usuario o contraseña incorrectos' });
        }

        //se va a generar el token de la sesion del usuario
        const token = jwt.sign(
            {id: user.id_usuario},
            process.env.JWT_SECRET,
            {expiresIn: '24h'}
        )

        return res.status(200).json({
            message: 'Inicio de sesion exitoso',
            token,
            user: {
                id: user.id_usuario,
                username: user.nombre_usuario,
                email: user.email
            }
        })
    }catch (err){
        return res.status(500).json({
            message: `Error interno en el servidor`
        })
    }
}

module.exports = loginUser;