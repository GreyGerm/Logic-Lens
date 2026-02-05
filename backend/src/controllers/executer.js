const { exec } = require('child_process');
const fs = require('fs').promises;
const fsSync = require('fs');
const path = require('path');
const { ExecutionQueue } = require('../models/ColaExecuter');
const { wrapCode } = require('../config/dockerConfig');
const {pool} = require('../config/bd');

const Queue = new ExecutionQueue();
let activeprocessing = 0;
const MAX_QUEUE_SIZE = 75; 
const MAX_CONCURRENT_EXECUTIONS = 3;

const langMap = {
    python: { ext: 'py', cmd: (f) => `python3 ${f}` },
    javascript: { ext: 'js', cmd: (f) => `node ${f}` },
    cpp: { ext: 'cpp', cmd: (f) => `g++ ${f} -o /tmp/out && /tmp/out` },
    java: { ext: 'java', cmd: (f) => `javac ${f} && java SolutionRunner` }, 
};

const resultParser = (stdout, stderr, error) => {
    // Mapeo de estados a español
    const statusMap = {
        'Accepted': 'ACEPTADO',
        'Runtime Error': 'ERROR DE EJECUCIÓN',
        'Time Limit Exceeded': 'TIEMPO LÍMITE EXCEDIDO',
        'Wrong Answer': 'RESPUESTA INCORRECTA'
    };

    if (error && !stdout) {
        return {
            status: statusMap['Runtime Error'],
            output: '[]',
            error: stderr || error.message,
            totalTime: 0,
            metrics: { memory: '0 KB', cpuTime: '0s' }
        };
    }

    const memory = stderr.match(/Maximum resident set size \(kbytes\): (\d+)/)?.[1];
    const cpuTime = stderr.match(/User time \(seconds\): (\d+\.\d+)/)?.[1];
    const cleanStderr = stderr.replace(/Command being timed:[\s\S]*$/, '').trim();

    // Determinamos si es Success o Error basándonos en el proceso
    const baseStatus = error ? 'Runtime Error' : 'Success';

    return {
        status: statusMap[baseStatus],
        output: stdout.trim() || '[]',
        error: cleanStderr,
        totalTime: cpuTime ? Math.round(parseFloat(cpuTime) * 1000) : 0,
        metrics: {
            memory: memory ? `${memory} KB` : '0 KB',
            cpuTime: cpuTime ? `${cpuTime}s` : '0s'
        } 
    };
};

const DockerRunner = (folder, filename, cmd) => {
    return new Promise((resolve, reject) => {
        const containerConfigs = `--memory="128m" --cpus=".5" --rm --network none`;
        const commandTime = `/usr/bin/time -v ${cmd(filename)}`;
        const normalizedPath = folder.replace(/\\/g, '/').replace(/^([A-Z]):/, (match, p1) => `/${p1.toLowerCase()}`);

        const baseCmd = cmd(filename);
        
        const dockerCmd = `docker run ${containerConfigs} -v "${normalizedPath}:/home/runner" -w /home/runner logiclens-runner bash -c "${commandTime}"`;

        exec(dockerCmd, { timeout: 7000 }, (error, stdout, stderr) => {
            if (error && error.message.includes('docker:')) {
                return reject(new Error("Docker falló: " + error.message));
            }
            const processedResult = resultParser(stdout, stderr, error);

            //se intenta borrar el archivo despues de su ejecución
            setTimeout(async () => {
                try {
                    if (fsSync.existsSync(folder)) {
                        await fs.rm(folder, { recursive: true, force: true });
                    }
                } catch (e) {
                    console.error("Error al borrar temp:", e.message);
                }
            }, 200);

            resolve(processedResult);
        });
    });
};

const processQueue = async () => {
    if (activeprocessing >= MAX_CONCURRENT_EXECUTIONS || Queue.isEmpty()) return;

    activeprocessing++;
    const { resolve, reject, task } = Queue.dequeue(); 

    try {
        const result = await DockerRunner(task.folder, task.filename, task.cmd);
        resolve(result); 
    } catch (err) {
        reject(err);
    } finally {
        activeprocessing--;
        processQueue();
    }
};

const internalRun = async (code, language, problemId) => {
    try {
        const cleanId = parseInt(problemId);
        
        // Buscamos el nombre de la función
        const { rows: problemaRows } = await pool.query(
            'SELECT nombre_funcion FROM desafios WHERE id = $1', 
            [cleanId]
        );

        // si no hay ningun problema
        if (problemaRows.length === 0) {
             throw new Error(`Problema con ID ${cleanId} no existe`);
        }
        const functionName = problemaRows[0].nombre_funcion;

        // Buscamos los tests disponibles de ese problema 
        const { rows: testCases } = await pool.query(
            'SELECT entrada, salida_esperada FROM casos_prueba WHERE problema_id = $1',
            [cleanId]
        );
        if (testCases.length === 0) throw new Error('Sin tests.');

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
            processQueue();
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
    if (!code || !language || !problemId) {
        return res.status(400).json({ message: "Faltan datos requeridos" });
    }

    try {
        const result = await internalRun(code, language, problemId);
        
        // Si por alguna razón result es null o undefined
        if (!result) {
            return res.status(500).json({ status: "Error", error: "El ejecutor no devolvió respuesta" });
        }
        
        return res.json(result);
    } catch (err) {
        console.error("CRITICAL ERROR EN EXECUTER:", err);
        return res.status(500).json({ 
            status: "Runtime Error", 
            error: err.message,
            output: "[]" 
        });
    }
};

module.exports = { executer, internalRun };