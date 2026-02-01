const { exec } = require('child_process');
const fs = require('fs').promises;
const fsSync = require('fs');
const path = require('path');
const { ExecutionQueue } = require('../models/ColaExecuter');
const templates = require('../config/dockerConfig');

const Queue = new ExecutionQueue();
let activeprocessing = 0;
const MAX_QUEUE_SIZE = 75; 
const MAX_CONCURRENT_EXECUTIONS = 3;

const langMap = {
    python: { ext: 'py', cmd: (f) => `python3 ${f}` },
    javascript: { ext: 'js', cmd: (f) => `node ${f}` },
    cpp: { ext: 'cpp', cmd: (f) => `g++ -O3 ${f} -o out && ./out` },
    java: { ext: 'java', cmd: (f) => `javac ${f} && java Solution` },
};

/**
 * Parsea el stderr para extraer métricas y limpia el output.
 */
const resultParser = (stdout, stderr, error) => {
    // Extraer métricas usando Regex del reporte de /usr/bin/time -v
    const memory = stderr.match(/Maximum resident set size \(kbytes\): (\d+)/)?.[1];
    const cpuTime = stderr.match(/User time \(seconds\): (\d+\.\d+)/)?.[1];

    // Limpiar el stderr: eliminamos el reporte de 'time' para dejar solo errores de código
    const cleanStderr = stderr
        .replace(/Command being timed:[\s\S]*$/, '')
        .trim();

    return {
        status: error ? 'Runtime Error' : 'Success',
        output: stdout.trim(),
        error: cleanStderr,
        metrics: {
            memory: memory ? `${memory} KB` : '0 KB',
            cpuTime: cpuTime ? `${cpuTime}s` : '0s'
        }
    };
};

const DockerRunner = (folder, filename, cmd) => {
    return new Promise((resolve, reject) => {
        const containerConfigs = `--memory="128m" --cpus=".5" --rm --network none`;
        // Ejecutamos con /usr/bin/time -v para obtener métricas reales del kernel
        const commandTime = `/usr/bin/time -v ${cmd(filename)}`;
        const dockerCmd = `docker run ${containerConfigs} -v "${folder}:/home/runner" -w /home/runner logiclens-runner bash -c "${commandTime}"`;

        exec(dockerCmd, { timeout: 7000 }, async (error, stdout, stderr) => {
            // Limpieza inmediata de archivos
            try {
                if (fsSync.existsSync(folder)) {
                    await fs.rm(folder, { recursive: true, force: true });
                }
            } catch (e) { console.error("Error limpiando:", e); }

            if (error && error.killed) {
                return resolve({ 
                    status: 'Time Limit Exceeded', 
                    output: '', 
                    error: 'La ejecución superó el tiempo límite (7s)' 
                });
            }

            // Procesamos el resultado con el Parser
            const processedResult = resultParser(stdout, stderr, error);
            resolve(processedResult);
        });
    });
};

const processQueue = async () => {
    if (activeprocessing >= MAX_CONCURRENT_EXECUTIONS || Queue.isEmpty()) return;

    activeprocessing++;
    const { res, task } = Queue.dequeue();

    try {
        const result = await DockerRunner(task.folder, task.filename, task.cmd);
        res.json(result);
    } catch (err) {
        res.status(500).json({ status: 'Error', message: err.message });
    } finally {
        activeprocessing--;
        processQueue();
    }
};

const executer = async (req, res) => {
    // Validar saturación
    if (Queue.Queuesize() >= MAX_QUEUE_SIZE) {
        return res.status(503).json({ message: 'Servidor saturado' });
    }

    let { code, language } = req.body;

    if (!langMap[language]) {
        return res.status(400).json({ message: 'Lenguaje no soportado' });
    }

    // Aplicar template (aquí es donde inyectarás la Class Solution después)
    if (templates[language]) {
        code = templates[language](code);
    }

    const config = langMap[language];
    const execId = `exec_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const execFolder = path.resolve(__dirname, '../../temp', execId); // path.resolve es más seguro
    const filename = language === 'java' ? 'Solution.java' : `main.${config.ext}`;
    const filepath = path.join(execFolder, filename);

    try {
        await fs.mkdir(execFolder, { recursive: true });
        await fs.writeFile(filepath, code);

        Queue.enqueue({
            res,
            task: { folder: execFolder, filename, cmd: config.cmd }
        });

        processQueue();
    } catch (err) {
        res.status(500).json({ message: 'Error al preparar el entorno' });
    }
};

module.exports = { executer };