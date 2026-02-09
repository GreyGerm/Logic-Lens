const { cleanupFolder } = require('../utils/fileManager');
const { resultParser } = require('../utils/resultParser');
const {exec} = require('child_process');

const MAX_CONCURRENT_EXECUTIONS = 5;
let activeprocessing = 0;

const DockerRunner = (folder,filename,cmdFunc) =>{
  return new Promise((resolve, reject)=>{
    const containerConfigs = `--memory="128m" --cpus=".5" --rm --network none`;
    const commandTime = `/usr/bin/time -v ${cmdFunc(filename)}`;
    const normalizedPath = folder.replace(/\\/g, '/').replace(/^([A-Z]):/, (match, p1) => `/${p1.toLowerCase()}`);

    const dockerCmd = `docker run ${containerConfigs} -v "${normalizedPath}:/home/runner" -w /home/runner logiclens-runner bash -c "${commandTime}"`;

    exec(dockerCmd, {timeout:7000}, async(error, stdout, stderr)=>{
      if (error && error.message.includes('docker:')) {
        return reject(new Error("Docker falló: " + error.message));
      }

      const processedResult = resultParser(stdout, stderr, error)

      await cleanupFolder(folder);
      resolve(processedResult);
    });
  });
};

const processQueue = async (Queue) => {
  //Si no hay mas procesos o se llegó al limite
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
    processQueue(Queue);
  }
};

module.exports = {DockerRunner, processQueue};
