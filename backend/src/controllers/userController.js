const pool = require('../config/bd');

const updateProfile = async (req, res) => {
    const { username, bio, pais, github_url, twitter_url, website_url, avatarUrl } = req.body;
    
    // IMPORTANTE: Verifica si tu middleware guarda el id en 'id' o 'usuario_id'
    const userId = req.user.id || req.user.usuario_id; 

    if (!userId) {
        return res.status(401).json({ success: false, message: "Usuario no identificado" });
    }

    try {
        await pool.query('BEGIN');
        
        // 1. Actualizar username
        await pool.query('UPDATE usuarios SET nombre_usuario = $1 WHERE id = $2', [username, userId]);

        // 2. Actualizar perfil (fíjate bien en el nombre de las columnas)
        await pool.query(
            `UPDATE perfil_usuario
             SET bio = $1, pais = $2, github_url = $3, twitter_url = $4, sitio_web = $5, avatar_url = $6 
             WHERE usuario_id = $7`,
            [bio, pais, github_url, twitter_url, website_url, avatarUrl, userId]
        );

        await pool.query('COMMIT');
        res.json({ success: true, message: "¡Perfil guardado!" });
    } catch (error) {
        await pool.query('ROLLBACK');
        // ESTO APARECERÁ EN TU TERMINAL (donde corres el servidor)
        console.error("--- ERROR EN DB ---", error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = updateProfile;