/**
 * @file queries.js
 * @description Diccionario centralizado de consultas SQL para PostgreSQL.
 */

module.exports = {
    ADMIN: {
        GET_ALL_USERS: 'SELECT id, nombre_usuario, correo, rol, fecha_creado FROM "usuarios"',
        GET_TEMAS: 'SELECT id_tema, nombre FROM "Temas" ORDER BY nombre ASC',
        CREATE_THEORY: `INSERT INTO "Contenido_Teorico" (id_tema, titulo, contenido_markdown, orden) VALUES ($1, $2, $3, $4) RETURNING *`,
        CREATE_PROBLEM: `INSERT INTO "Problemas" (id_tema, titulo, enunciado_md, dificultad, pistas) VALUES ($1, $2, $3, $4, $5) RETURNING *`
    },
    AUTH: {
        REGISTER: `INSERT INTO "usuarios" (nombre_usuario, correo, password_hash) VALUES ($1, $2, $3) RETURNING id, nombre_usuario, correo`,
        CREATE_PROFILE: `INSERT INTO "perfil_usuario" (usuario_id, bio, avatar_url) VALUES ($1, $2, $3)`
    },
    USER: {
        GET_PUBLIC_PROFILE: `
            SELECT u.nombre_usuario AS "username", u.correo, p.bio, p.pais, p.github_url, p.twitter_url, p.sitio_web, p.avatar_url AS "avatarUrl"
            FROM usuarios u
            LEFT JOIN perfil_usuario p ON u.id = p.usuario_id
            WHERE u.nombre_usuario = $1
        `,
        LOGIN_SELECT: `SELECT id, nombre_usuario, correo, password_hash, rol FROM "usuarios" WHERE LOWER(nombre_usuario) = LOWER($1) OR LOWER(correo) = LOWER($1)`,
        UPDATE_PROFILE: `
            UPDATE perfil_usuario SET
                bio = $1, pais = $2, github_url = $3, twitter_url = $4, sitio_web = $5,
                avatar_url = COALESCE($6, avatar_url), lenguaje_preferido = $7, es_privado = $8
            WHERE usuario_id = $9
        `,
        GET_SUBMISSIONS_HISTORY: `
            SELECT s.id_sub AS "id", s.lenguaje AS "language", s.estado, s.created_at, c.titulo AS "challenge_title",
            CASE WHEN s.estado != 'accepted'
            THEN 0
            WHEN ROW_NUMBER()
            OVER (PARTITION BY s.id_usuario, s.id_desafio, s.estado ORDER BY s.created_at ASC) = 1
            AND s.estado = 'accepted' THEN s.puntos_ganados ELSE 0
            END AS "points_awarded"
            FROM submisiones s
            INNER JOIN desafios c ON s.id_desafio = c.id
            WHERE s.id_usuario = (SELECT id FROM usuarios WHERE nombre_usuario = $1)
            ORDER BY s.created_at DESC
        `
    },
    CHALLENGES: {
        GET_DASHBOARD: `
            SELECT d.id, d.titulo as title, d.dificultad as difficulty, d.etiquetas as tags,
            COALESCE(
                (SELECT COUNT(*) FROM submisiones s WHERE s.id_desafio = d.id AND s.estado = 'accepted') * 100 /
                NULLIF((SELECT COUNT(*) FROM submisiones s WHERE s.id_desafio = d.id), 0), 0
            ) as acceptance
            FROM desafios d WHERE d.activo = TRUE ORDER BY d.id ASC
        `,
        GET_BY_ID: `SELECT id, titulo as title, enunciado_md as description, dificultad as difficulty, codigo_inicial as templates FROM desafios WHERE id = $1`,
        INSERT_SUBMISSION: `
            INSERT INTO submisiones (id_usuario, id_desafio, codigo_enviado, lenguaje, puntos_ganados, estado, tiempo_ejec, memoria, output_detalle)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        `
    },
    EXECUTION: {
        GET_FUNC_NAME: 'SELECT nombre_funcion FROM desafios WHERE id = $1',
        GET_TEST_CASES: `SELECT entrada, salida_esperada FROM casos_prueba WHERE problema_id = $1`,
        INSERT_SUBMISSION: `
            INSERT INTO submisiones (
                id_usuario, id_desafio, codigo_enviado, lenguaje, puntos_ganados, estado, tiempo_ejec, memoria, output_detalle
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        `
    }
};
