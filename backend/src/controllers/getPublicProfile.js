const pool = require('../config/bd');

const getPublicProfile = async (req, res) => {
    const { username } = req.params;

    try {
        // Hacemos un LEFT JOIN para traer los datos de ambas tablas
        const query = `
            SELECT 
                u.nombre_usuario, 
                u.correo, 
                p.bio, 
                p.pais, 
                p.github_url, 
                p.twitter_url, 
                p.sitio_web, 
                p.avatar_url AS "avatarUrl"
            FROM usuarios u
            LEFT JOIN perfil_usuario p ON u.id = p.usuario_id
            WHERE u.nombre_usuario = $1
        `;

        const { rows } = await pool.query(query, [username]);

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