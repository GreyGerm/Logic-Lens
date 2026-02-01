const bd = require('../config/bd');

const adminController = {
    //obtener todos los usuarios
    getAllUsers: async(req, res)=>{
        try{
            const query = `SELECT id, nombre_usuario, correo, rol, fecha_creado FROM "usuarios"`
            const users = await bd.query(query);
            res.json(users.rows);
        } catch (error){
            res.status(500).json({error: 'Error al obtener usuarios: ' + error.message});
        }
    },
    //obtener los temas registrados
    getTemas: async (req, res) => {
        try {
            const query = `SELECT id_tema, nombre FROM "Temas" ORDER BY nombre ASC`
            const result = await bd.query(query);
            res.json(result.rows);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    // Crear nueva teoria
    createTheory: async (req, res) => {
        const { id_tema, titulo, url_externa, orden } = req.body;
        try {
            const query = `INSERT INTO "Contenido_Teorico" (id_tema, titulo, contenido_markdown, orden) VALUES ($1, $2, $3, $4) RETURNING *` 
            const result = await bd.query(query,
                [id_tema, titulo, url_externa, orden || 1]
            );
            res.status(201).json(result.rows[0]);
        } catch (err) { res.status(500).json({ error: err.message }); }
    },

    // Crear un nuevo problema
    createProblem: async (req, res) => {
        const { id_tema, titulo, enunciado_md, dificultad, pistas } = req.body;
        try {
            const query = `
                INSERT INTO "Problemas" (id_tema, titulo, enunciado_md, dificultad, pistas)
                VALUES ($1, $2, $3, $4, $5) RETURNING *`;
            const values = [id_tema, titulo, enunciado_md, dificultad, JSON.stringify(pistas)];
            const result = await bd.query(query, values);
            res.status(201).json({ message: 'Problema creado', problema: result.rows[0] });
        } catch (err) {
            res.status(500).json({ error: 'Error al crear problema: ' + err.message });
        }
    }
    
}