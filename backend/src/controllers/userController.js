const {pool} = require('../config/bd');
const {USER} = require('../config/bdQueries');

const getPublicProfile = async (req, res) => {
    //obtenemos el username
    const { username } = req.params;

    try {
        //se guardan los rows de la bd
        const { rows } = await pool.query(USER.GET_PUBLIC_PROFILE, [username]);

        //si no hay, se coloca "usuario no encontrado"
        if (rows.length === 0) {
            return res.status(404).json({ message: "Usuario no encontrado" });
        }

        // Enviamos el objeto completo al frontend
        res.json(rows[0]);

    } catch (error) {
        console.error("Error al obtener perfil público:", error);
        res.status(500).json({ message: "Error en el servidor" });
    }
};

const updateProfile = async (req, res) => {

    //verifica si existe un user
    if (!req.user) {
        return res.status(401).json({ success: false, message: "No autorizado" });
    }

    //obtenemos los datos puestos en el body del front end
    const { bio, pais, github_url, twitter_url, sitio_web, lenguaje_preferido, es_privado } = req.body;
    const userId = req.user.id || req.user.usuario_id; //el id es del token

    if (!userId) {
        return res.status(401).json({ success: false, message: "Usuario no identificado" });
    }

    //buscamos cual es la ruta de la foto
    let finalAvatarUrl = null;
    if (req.file) {
        finalAvatarUrl = `/uploads/${req.file.filename}`;
    }

    try {
        //empezamos el pool
        await pool.query('BEGIN');

        //esperamos la respuesta del pool
        await pool.query(USER.UPDATE_PROFILE, [
            bio,
            pais,
            github_url,
            twitter_url,
            sitio_web,
            finalAvatarUrl,
            lenguaje_preferido||'javascript',
            es_privado==='true' || es_privado===true,
            userId
        ]);

        //y le hacemos commit al pool
        await pool.query('COMMIT');

        //si no hay errores, se actualiza exitosamente
        res.json({
            success: true,
            message: "¡Perfil actualizado correctamente!"
        });
    } catch (error) {
        //devuelve lo que se hizo antes del update
        await pool.query('ROLLBACK');
        //retorna el mensaje de error de la base de datos
        res.status(500).json({ success: false, message: "Error interno del servidor " + error.message });
    }
};

const getUserSubmissions = async (req, res) => {
    const { username } = req.params;
    try {
        //buscamos en la base de datos el usuario
        const subsResult = await pool.query(USER.GET_SUBMISSIONS_HISTORY, [username]);
        res.json(subsResult.rows);

    } catch (error) {
        console.error("Error en getUserSubmissions:", error);
        res.status(500).json({ error: "Error al obtener actividad" });
    }
};

module.exports = { getPublicProfile, updateProfile, getUserSubmissions}
