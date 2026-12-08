// src/runtime.js
let worker
let warmupPromise

function sendRuntimeRequest(request, timeout) {
  return new Promise((resolve, reject) => {
    worker ??= new Worker(new URL('./runtime.worker.js', import.meta.url))
    const current = worker
    const dispose = () => { current.terminate(); if (worker === current) worker = undefined }
    const finish = () => { clearTimeout(timer); current.onmessage = null; current.onerror = null }
    const timer = setTimeout(() => { finish(); dispose(); reject(new Error('Tempo de execução esgotado. Verifique se há um laço infinito ou tente novamente.')) }, timeout)
    current.onerror = event => { finish(); dispose(); reject(new Error(event.message || 'Falha ao carregar o CheerpJ.')) }
    current.onmessage = ({ data }) => {
      finish()
      if (data.error) { dispose(); reject(new Error(data.error)) }
      else resolve(data)
    }
    current.postMessage(request)
  })
}

export function warmUpJava() {
  warmupPromise ??= sendRuntimeRequest({ warmup: true }, 120000)
    .finally(() => { warmupPromise = undefined })
  return warmupPromise
}

export async function runJava(source, timeout = 120000) {
  await warmupPromise?.catch(() => {})
  const { result } = await sendRuntimeRequest({ source }, timeout)
  const separator = result.indexOf('\n')
  return { status: result.slice(0, separator), output: result.slice(separator + 1) }
}

export function validate(lesson, code, result) {
  const normalize = value => value.replace(/\r\n/g, '\n').split('\n').map(line => line.replace(/\s+$/u, '')).join('\n').trim()
  const failures = (lesson.requiredCodePatterns || []).filter(pattern => !new RegExp(pattern.regex).test(code)).map(pattern => pattern.failureMessage)
  if (result.status !== 'ok') failures.unshift('O programa não terminou corretamente.')
  else if (normalize(result.output) !== normalize(lesson.expectedOutput)) failures.push('A saída não corresponde à esperada.')
  return { passed: failures.length === 0, failures }
}
