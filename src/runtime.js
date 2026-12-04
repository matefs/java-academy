// src/runtime.js
const defaultTimeout = 120000
const warmupSource = 'public class Main { public static void main(String[] args) {} }'

let worker
let warmupPromise
let executionQueue = Promise.resolve()

function executeInWorker(source, timeout, timeoutMessage) {
  return new Promise((resolve, reject) => {
    worker ??= new Worker(new URL('./runtime.worker.js', import.meta.url))
    const currentWorker = worker
    const timer = setTimeout(() => fail(timeoutMessage), timeout)

    function finish() {
      clearTimeout(timer)
      currentWorker.onmessage = null
      currentWorker.onerror = null
    }

    function fail(message) {
      finish()
      currentWorker.terminate()
      worker = undefined
      warmupPromise = undefined
      reject(new Error(message))
    }

    currentWorker.onerror = event => fail(event.message || 'Falha ao carregar o CheerpJ.')
    currentWorker.onmessage = ({ data }) => {
      if (data.error) {
        fail(data.error)
        return
      }
      finish()
      const separator = data.result.indexOf('\n')
      resolve({ status: data.result.slice(0, separator), output: data.result.slice(separator + 1) })
    }
    currentWorker.postMessage({ source })
  })
}

export function warmUpJava() {
  warmupPromise ??= executeInWorker(warmupSource, defaultTimeout, 'Tempo de inicialização do Java esgotado.')
    .then(result => {
      if (result.status === 'ok') return
      worker.terminate()
      worker = undefined
      throw new Error('Falha ao preparar o compilador Java.')
    })
    .catch(error => {
      warmupPromise = undefined
      throw error
    })
  return warmupPromise
}

export function runJava(source, timeout = defaultTimeout) {
  const execution = executionQueue.then(async () => {
    await warmUpJava()
    return executeInWorker(source, timeout, 'Tempo de execução esgotado. Verifique se há um laço infinito ou tente novamente.')
  })
  executionQueue = execution.catch(() => {})
  return execution
}

export function validate(lesson, code, result) {
  const normalize = value => value.replace(/\r\n/g, '\n').split('\n').map(line => line.replace(/\s+$/u, '')).join('\n').trim()
  const failures = (lesson.requiredCodePatterns || []).filter(pattern => !new RegExp(pattern.regex).test(code)).map(pattern => pattern.failureMessage)
  if (result.status !== 'ok') failures.unshift('O programa não terminou corretamente.')
  else if (normalize(result.output) !== normalize(lesson.expectedOutput)) failures.push('A saída não corresponde à esperada.')
  return { passed: failures.length === 0, failures }
}
