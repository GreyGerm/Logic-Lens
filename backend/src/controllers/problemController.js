const { CHALLENGES } = require('../config/bdQueries');
const {pool} = require('../config/bd');
const { internalRun } = require('./executer');

const getProblems = async (req, res) => {
  try {
    //seleccionamos de la tabla de desafios sus atributos descriptivos para mostrarlos en el dashboard
    /**
     * El COALESCE evalua una linea de expresiones y devuelve el primer valor null
     * usamos este codigo para manejar valores omitidos (es decir, que no haya ninguna submision hecha en el tema)
     * en ese caso, el estado de aceptacion seria 0% o 100% dependiendo de cuantos accepted hay
     */
    //obtenemos los rows de la bd
    const { rows } = await pool.query(CHALLENGES.GET_DASHBOARD);

    //formateamos los rows para verlos de mejor manera en el frontend
    const formattedRows = rows.map(r => ({
      //los tres puntos son el operador spread o rest, permite copiar o descomponer arrays u objetos de forma mas sencilla
      ...r,
      tags: Array.isArray(r.tags) ? r.tags : (r.tags ? r.tags.split(',') : []),
      acceptance: parseFloat(r.acceptance || 0).toFixed(1)
    }));

    res.json(formattedRows);
  } catch (err) {
    res.status(500).json({ message: "Error en la consulta SQL", detail: err.message });
  }
};

const getProblemById = async (req, res) => {
  const { id } = req.params;
  try {
    //seleccionamos los atributos del desafio para mostrarlos en la descripción del problema y colocar el codigo en el editor de codigo
    const { rows } = await pool.query(CHALLENGES.GET_BY_ID, [id]);

    if (rows.length === 0) return res.status(404).json({ message: "Problema no encontrado" });

    const problem = rows[0];

    let parsedTemplates = problem.templates;
    if (typeof problem.templates === 'string') {
      try {
        parsedTemplates = JSON.parse(problem.templates);
      } catch (e) {
        parsedTemplates = {};
      }
    }

    const response = {
      ...problem,
      templates: parsedTemplates
    };

    res.json(response);
  } catch (err) {
    console.error("Error en getProblemById:", err);
    res.status(500).json({ message: "Error en el servidor" });
  }
};

const submitCode = async (req, res) => {
  const { id: problemId } = req.params;
  const { code, language } = req.body;

  const userId = req.user?.id;

  if (!userId) {
    return res.status(401).json({ message: "Usuario no autenticado o ID inválido" });
  }

  try {
  const result = await internalRun(code, language, problemId);

  let testResults = [];
  try {
    testResults = JSON.parse(result.output);
  } catch (e) {
    testResults = [];
  }

  const allPassed = testResults.length > 0 && testResults.every(t => t.passed);
  const puntos = allPassed ? 10 : 0;

  // Mapear estado al ENUM de tu BD
  let estado = allPassed ? 'accepted' : 'wrong answer';
  if (result.status === 'TIEMPO LÍMITE EXCEDIDO') estado = 'time limit exceeded';
  if (result.status === 'ERROR DE EJECUCIÓN') estado = 'runtime error';

  // Guardar en la base de datos
  await pool.query(CHALLENGES.INSERT_SUBMISSION,
    [
      userId,
      problemId,
      code,
      language,
      puntos,
      estado,
      result.totalTime,
      result.metrics.memory,
      JSON.stringify(testResults)
    ]
  );

  // 4. RESPUESTA AL FRONTEND (Crucial para que se vea el 3/3)
  return res.json({
    status: estado,
    output: testResults,
    totalTime: result.totalTime,
    metrics: result.metrics
  });

  } catch (err) {
    console.error("Error en submit:", err);
    // Si el error es de Postgres por el UUID
    if (err.code === '22P02') {
      return res.status(400).json({
        message: "Error de tipo de dato: El ID de usuario no es un UUID válido",
        detail: err.detail
      });
    }
    res.status(500).json({
      message: "Error al procesar la sumisión",
      error: err.message
    });
  }
};

module.exports = { getProblems, getProblemById, submitCode };
