const { chromium } = require('playwright')
const { spawn } = require('node:child_process')
const { readFileSync, readdirSync } = require('node:fs')
const solutions = JSON.parse(readFileSync('tests/solutions.json', 'utf8'))
const workerPath = '/assets/' + readdirSync('dist/assets').find(name => name.startsWith('runtime.worker-'))
const port = 31783
const server = spawn(process.execPath, ['server/index.js'], { env: { ...process.env, PORT: String(port) }, stdio: ['ignore', 'pipe', 'inherit'] })
async function main() {
  await new Promise((resolve, reject) => { server.stdout.once('data', resolve); server.once('exit', code => reject(new Error(`Servidor encerrou: ${code}`))) })
  const options = { headless: true }
  if (process.env.CHROME_PATH) options.executablePath = process.env.CHROME_PATH
  const browser = await chromium.launch(options)
  try {
    const page = await browser.newPage()
    await Promise.all([
      page.waitForRequest(request => request.url().startsWith('https://cjrtnc.leaningtech.com/') && request.url().endsWith('/loader.js')),
      page.goto(`http://127.0.0.1:${port}/`),
    ])
    console.log('PASS carregamento do CheerpJ ao abrir a página')
    const results = await page.evaluate(async ({ solutions, workerPath }) => {
      const summaries = await (await fetch('/api/lessons')).json()
      const worker = new Worker(workerPath)
      const run = source => new Promise((resolve, reject) => { worker.onmessage = event => resolve(event.data); worker.onerror = event => reject(event.message); worker.postMessage({ source }) })
      const normalize = value => value.replace(/\r\n/g, '\n').split('\n').map(line => line.replace(/\s+$/u, '')).join('\n').trim()
      const results = []
      for (let i = 0; i < solutions.length; i++) {
        const lesson = await (await fetch('/api/lessons/' + summaries[i].id)).json()
        const response = await run(solutions[i])
        const text = response.result || response.error || '', separator = text.indexOf('\n')
        const status = text.slice(0, separator), output = text.slice(separator + 1)
        const failures = (lesson.requiredCodePatterns || []).filter(pattern => !new RegExp(pattern.regex).test(solutions[i])).map(pattern => pattern.failureMessage)
        results.push({ id: lesson.id, passed: status === 'ok' && normalize(output) === normalize(lesson.expectedOutput) && failures.length === 0, status, output, failures })
      }
      const compileError = await run('public class Main { syntax error }')
      const runtimeError = await run('public class Main { public static void main(String[] a) { throw new RuntimeException("teste"); } }')
      worker.terminate()
      return { results, compileError, runtimeError }
    }, { solutions, workerPath })
    for (const result of results.results) console.log(`${result.passed ? 'PASS' : 'FAIL'} ${result.id}${result.passed ? '' : ' ' + JSON.stringify(result)}`)
    if (results.results.length !== solutions.length || results.results.some(result => !result.passed) || !results.compileError.result?.startsWith('compile_error\n') || !results.runtimeError.result?.startsWith('runtime_error\n')) throw new Error('Falha na verificação dos exercícios ou dos erros Java.')
    console.log('PASS erros de compilação e de execução')
    await page.getByRole('button', { name: 'Executar código' }).click()
    await page.getByText('Confira seu código e tente novamente.').waitFor({ timeout: 120000 })
    console.log('PASS fluxo da interface com código inicial')
    const editor = page.locator('.main-editor [role="textbox"]')
    await editor.focus()
    await page.keyboard.press('ControlOrMeta+A')
    await page.keyboard.insertText(solutions[0])
    await page.getByRole('button', { name: 'Executar código' }).click()
    await page.getByText('Exercício concluído!', { exact: false }).waitFor({ timeout: 120000 })
    await page.getByRole('button', { name: '02 Variáveis' }).click()
    await page.getByRole('button', { name: /Olá, Mundo!/ }).click()
    await page.waitForFunction(() => document.querySelector('.main-editor')?.textContent.replace(/\u00a0/g, ' ').includes('Olá, mundo!'), { timeout: 10000 })
    console.log('PASS edição Monaco, conclusão e persistência do rascunho')
    await page.getByRole('button', { name: /LeetCode Entrevistas/ }).click()
    await page.getByRole('searchbox', { name: 'Buscar exercícios' }).fill('Maximal Square')
    await page.getByRole('button', { name: /221 Maximal Square/ }).click()
    await page.getByRole('heading', { name: 'Maximal Square' }).waitFor()
    await page.waitForFunction(() => document.querySelector('.main-editor')?.textContent.includes('maximalSquare'))
    console.log('PASS busca e abertura de exercício Top Interview 150')
  } finally { await browser.close() }
}
main().catch(error => { console.error(error); process.exitCode = 1 }).finally(() => server.kill())
