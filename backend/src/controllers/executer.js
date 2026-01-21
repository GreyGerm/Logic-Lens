const {exec} = require('child_process');
const fs = require('fs').promises;
const fsSync = require('fs');
const path = require('path');
const {ExecutionQueue} = require('../models/ColaExecuter');

const Queue = new ExecutionQueue();
let activeprocessing = 0; //indica cuantas peticiones se estan procesando 
const MAX_QUEUE_SIZE = 75; //Evitamos una saturación de la memoria

const MAX_CONCURRENT_EXECUTIONS = 3; //Limite de ejecuciones concurrentes


//Mapa de los lenguajes a sus extensiones y comandos de ejecución
/**
 * como funciona: python tiene de llave el nombre del lenguaje, y de valor un objeto con:
 * - ext: la extensión del archivo (.py)
 * - cmd: una función que toma el nombre del archivo y devuelve el comando para ejecutarlo
 * en el caso de cmd para python, toma el nombre del archivo f y devuelve "python3 f", python3 para ejecutar el archivo
 * si fuera c++, devolvería "g++ f -o out && ./out && rm out" para compilar y ejecutar el archivo
 */
const langMap = {
    python: {ext: 'py', cmd: (f) => `python3 ${f}`},
    javascript: {ext: 'js', cmd: (f) => `node ${f}`},
    cpp: {ext: 'cpp', cmd: (f) => `g++ ${f} -o out && ./out && rm out`},
    java: {ext: 'java', cmd: (f) => `javac ${f} && java ${f.replace('.java', '')} && rm *.class`},
};


//Motor de ejecución dentro de Docker
/** 
 * encargado de ejecutar el código dentro de un contenedor Docker
 * @param {string} filepath la ruta del archivo que contiene el código a ejecutar
 * @param {string} filename el nombre del archivo que contiene el código a ejecutar
 * @param {function} cmd la función que recibe el nombre del archivo y devuelve el comando para ejecutarlo
 * @returns {Promise<Object>} promesa que se resuelve con el resultado de la ejecución
 */
const DockerRunner = (filepath, filename, cmd) => {

    //Retorna una promesa que se resuelve cuando la ejecución termina
    return new Promise((resolve, reject) => {

        // Usamos comillas para las rutas por si hay espacios y comillas simples para el comando bash
        const dockerCmd = `docker run --memory="128m" --cpus=".05" --rm --network none -v
                            "${filepath}:/home/runner/${filename}" 
                            logiclens-runner bash -c '${cmd(filename)}'`;

        //Ejecutar el código dentro del contenedor Docker
        exec(dockerCmd, {timeout: 5000}, async (error, stdout, stderr) => {

            //limpieza asincrona del archivo temporal
            try {if(fsSync.existsSync(filepath)) await fs.unlink(filepath);} catch (e) {}

            if(error && error.killed) return reject({status: 408, message: 'Tiempo de ejecución excedido'});

            resolve({output: stdout, error: stderr});
        });
    });
};

//Procesamiento de la cola de ejecuciones

const processQueue = async() => {
    //si hay mas procesos activos, o si la lista de peticiones esta vacia, no hacer nada
    if(activeprocessing>=MAX_CONCURRENT_EXECUTIONS || Queue.isEmpty()) return; 

    activeprocessing++;
    const {res, task} = Queue.dequeue(); //obtiene la peticion

    try{
        const result = await DockerRunner(task.filepath, task.filename, task.cmd);
        res.json(result);

    } catch (err){
        res.status(500).json({message: err.message || 'Error interno del servidor al procesar la petición'});

    } finally{
        activeprocessing--;
        processQueue(); //siguiente proceso en la cola
    }
}



const executer = async (req, res) => {
    const {code, language} = req.body;

    const config = langMap[language];

    if(Queue.Queuesize() >= MAX_QUEUE_SIZE){
        return res.status(503).json({ message: 'Servidor saturado' });
    }

    if(!config) return res.status(400).json({message: 'Lenguaje no soportado'});

    const filename = `temp_${Date.now()}_${Math.random().toString(36).slice(2)}.${config.ext}`;
    const filepath = path.join(__dirname, '../../temp', filename);
    
    try{
        //Guardar el código en un archivo temporal
        await fs.writeFile(filepath, code);

        Queue.enqueue({res, task: {filename, filepath, cmd: config.cmd}});

        processQueue();

    } catch (err) { res.status(500).json({ message: 'Error al preparar el entorno' }); }
};

module.exports = {executer};
