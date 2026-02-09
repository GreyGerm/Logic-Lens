const path = require('path');
const fs = require('fs').promises;
const { processQueue } = require('../services/executionService')
const { ExecutionQueue } = require('../models/ColaExecuter');
const { wrapCode } = require('../config/dockerConfig');
const {pool} = require('../config/bd');
const {EXECUTION} = require('../config/bdQueries');

const Queue = new ExecutionQueue();
const langMap = {
    python: { ext: 'py', cmd: (f) => `python3 ${f}` },
    javascript: { ext: 'js', cmd: (f) => `node ${f}` },
    cpp: { ext: 'cpp', cmd: (f) => `g++ ${f} -o /tmp/out && /tmp/out` },
    java: { ext: 'java', cmd: (f) => `javac ${f} && java SolutionRunner` },
};

const internalRun = async (code, language, problemId) => {
  try {
    const cleanId = parseInt(problemId);

    // Buscamos el nombre de la función
    const { rows: problemaRows } = await pool.query(EXECUTION.GET_FUNC_NAME, [cleanId] );
    // si no hay ningun desafio relacionado
    if (problemaRows.length === 0) throw new Error(`Desafio con ID ${cleanId} no existe`);

    // Buscamos los tests disponibles de ese problema
    const { rows: testCases } = await pool.query(EXECUTION.GET_TEST_CASES,
      [cleanId]);
    if (testCases.length === 0) throw new Error('Sin tests.');

    const functionName = problemaRows[0].nombre_funcion;
    const finalCode = wrapCode(language, code, testCases, functionName);
    const config = langMap[language];
    const execId = `exec_${Date.now()}`;
    const execFolder = path.resolve(__dirname, '../../temp', execId);
    const filename = language === 'java' ? 'Solution.java' : `main.${config.ext}`;

    await fs.mkdir(execFolder, { recursive: true });
    await fs.writeFile(path.join(execFolder, filename), finalCode);

    return new Promise((resolve, reject) => {
      Queue.enqueue({
        resolve,
        reject,
        task: { folder: execFolder, filename, cmd: config.cmd }
      });
      processQueue(Queue);
    });
    } catch (error) {
      console.error("ERROR CRÍTICO EN INTERNAL RUN:", error);
      throw error; // Re-lanzar para que 'executer' lo capture y responda al front
    }
};

// Handler para el "Run Code" (POST /api/executer)
const executer = async (req, res) => {
  const { code, language, problemId } = req.body;

  // Validación básica de entrada
  if (!code || !language || !problemId) return res.status(400).json({ message: "Faltan datos requeridos" });


  try {
    const result = await internalRun(code, language, problemId);
    // Si por alguna razón result es null o undefined
    if (!result) return res.status(500).json({ status: "Error", error: "El ejecutor no devolvió respuesta" });

    return res.json(result);

  } catch (err) {
    return res.status(500).json({
      status: "Runtime Error",
      error: err.message,
      output: "[]"
    });
  }
};

module.exports = { executer, internalRun };
