const pool = require('../config/bd');
const {USER} = require('../config/bdQueries')

const getPublicProfile = async (req, res) => {
    const { username } = req.params;

    try {

        const { rows } = await pool.query(USER.GET_PUBLIC_PROFILE, [username]);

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

module.exports = getPublicProfile;
