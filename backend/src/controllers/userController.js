const {pool} = require('../config/bd');

const getPublicProfile = async (req, res) => {
    const { username } = req.params;

    try {
        // Hacemos un LEFT JOIN para traer los datos de ambas tablas
        const query = `
            SELECT 
                u.nombre_usuario AS "username", 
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

const updateProfile = async (req, res) => {

    //verifica si existe un user
    if (!req.user) {
        return res.status(401).json({ success: false, message: "No autorizado" });
    }

    const { bio, pais, github_url, twitter_url, sitio_web, lenguaje_preferido, es_privado } = req.body;
    const userId = req.user.id || req.user.usuario_id;

    if (!userId) {
        return res.status(401).json({ success: false, message: "Usuario no identificado" });
    }

    let finalAvatarUrl = null;
    if (req.file) {
        finalAvatarUrl = `/uploads/${req.file.filename}`;
    }

    try {
        await pool.query('BEGIN');
        
        // Actualizar tabla principal si el usuario cambió su nombre
        const updateQuery = `UPDATE perfil_usuario SET 
        bio = $1, 
        pais = $2, 
        github_url = $3,
        twitter_url = $4, 
        sitio_web = $5, 
        avatar_url = COALESCE($6, avatar_url), 
        lenguaje_preferido = $7, 
        es_privado = $8 
        WHERE usuario_id = $9`;

        await pool.query(updateQuery, [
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
        
        await pool.query('COMMIT');
        
        res.json({ 
            success: true, 
            message: "¡Perfil actualizado correctamente!"
        });
    } catch (error) {
        await pool.query('ROLLBACK');
        console.error("Error en la base de datos", error.message);
        res.status(500).json({ success: false, message: "Error interno del servidor" });
    }
};

const getUserSubmissions = async (req, res) => {
    const { username } = req.params;
    try {
        const userResult = await pool.query('SELECT id FROM usuarios WHERE nombre_usuario = $1', [username]);
        if (userResult.rows.length === 0) return res.status(404).json({ message: "Usuario no encontrado" });

        const userId = userResult.rows[0].id;

        //Seleccionamos las submisiones y los lenguajes que lo hicieron para mostrarlo en el historial del usuario
        const query = `
            SELECT 
                s.id_sub AS "id", 
                s.lenguaje AS "language", 
                s.estado,
                s.created_at AS "created_at", 
                c.titulo AS "challenge_title",
                CASE 
                    -- Si no está aceptada, siempre es 0
                    WHEN s.estado != 'accepted' THEN 0
                    -- Si está aceptada, verificamos si es la primera vez (fila 1 de las aceptadas)
                    WHEN ROW_NUMBER() OVER (
                        PARTITION BY s.id_usuario, s.id_desafio, s.estado 
                        ORDER BY s.created_at ASC
                    ) = 1 AND s.estado = 'accepted' THEN s.puntos_ganados
                    -- De lo contrario, ya ganó puntos antes
                    ELSE 0 
                END AS "points_awarded"
            FROM submisiones s 
            INNER JOIN desafios c ON s.id_desafio = c.id 
            WHERE s.id_usuario = $1 
            ORDER BY s.created_at DESC
        `; 
        
        const subsResult = await pool.query(query, [userId]);
        res.json(subsResult.rows);

    } catch (error) {
        console.error("Error en getUserSubmissions:", error);
        res.status(500).json({ error: "Error al obtener actividad" });
    }
};

module.exports = { getPublicProfile, updateProfile, getUserSubmissions}