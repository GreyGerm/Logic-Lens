const resultParser = (stdout, stderr, error) => {
  // Mapeo de estados a español
  const statusMap = {
    'Accepted': 'ACEPTADO',
    'Runtime Error': 'ERROR DE EJECUCIÓN',
    'Time Limit Exceeded': 'TIEMPO LÍMITE EXCEDIDO',
    'Wrong Answer': 'RESPUESTA INCORRECTA'
  };

  //si hay algun error o no hay stdout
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

module.exports = { resultParser };
