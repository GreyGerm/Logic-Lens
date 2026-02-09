const bd = require('../config/bd');
const {ADMIN} = require('../config/bdQueries');

const adminController = {
    //obtener todos los usuarios
    getAllUsers: async(req, res)=>{
        try{
            const users = await bd.query(ADMIN.GET_ALL_USERS);
            res.json(users.rows);
        } catch (error){
            res.status(500).json({error: 'Error al obtener usuarios: ' + error.message});
        }
    },
    //obtener los temas registrados
    getTemas: async (req, res) => {
        try {
            const result = await bd.query(ADMIN.GET_TEMAS);
            res.json(result.rows);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
    // Crear nueva teoria
    createTheory: async (req, res) => {
        const { id_tema, titulo, url_externa, orden } = req.body;
        try {
            const result = await bd.query(ADMIN.CREATE_THEORY,
                [id_tema, titulo, url_externa, orden || 1]
            );
            res.status(201).json(result.rows[0]);
        } catch (err) { res.status(500).json({ error: err.message }); }
    },

    // Crear un nuevo problema
    createProblem: async (req, res) => {
        const { id_tema, titulo, enunciado_md, dificultad, pistas } = req.body;
        try {
            const values = [id_tema, titulo, enunciado_md, dificultad, JSON.stringify(pistas)];
            const result = await bd.query(ADMIN.CREATE_PROBLEM, values);
            res.status(201).json({ message: 'Problema creado', problema: result.rows[0] });
        } catch (err) {
            res.status(500).json({ error: 'Error al crear problema: ' + err.message });
        }
    }

}
