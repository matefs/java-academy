// src/runtime.worker.js
let runnerPromise
self.onmessage = async ({ data }) => {
  try {
    runnerPromise ??= (async () => {
      importScripts('https://cjrtnc.leaningtech.com/5.0/loader.js')
      await cheerpjInit({ version: 21, status: 'none' })
      const library = await cheerpjRunLibrary('/app/runner.jar')
      return await library.academy.Runner
    })()
    const Runner = await runnerPromise
    if (data.warmup) {
      const warmupResult = String(await Runner.run('public class Main { public static void main(String[] args) {} }'))
      if (warmupResult !== 'ok\n') throw new Error(warmupResult)
      self.postMessage({ ready: true })
      return
    }
    const result = await Runner.run(data.source)
    self.postMessage({ result: String(result) })
  } catch (error) {
    self.postMessage({ error: String(error?.stack || error) })
  }
}
