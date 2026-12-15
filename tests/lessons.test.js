import test from 'node:test'
import assert from 'node:assert/strict'
import { createApp, loadLessons } from '../server/app.js'
import { validate } from '../src/runtime.js'
test('all 30 Java lessons load in order and Spring is excluded', async () => {
  const lessons = await loadLessons()
  assert.equal(lessons.length, 30)
  assert.deepEqual(lessons.map(x => x.order), Array.from({length: 30}, (_, i) => i + 1))
  for (const lesson of lessons) { assert.ok(lesson.instructions); assert.match(lesson.starterCode, /class Main/); assert.ok(lesson.expectedOutput); assert.doesNotMatch(lesson.title, /spring/i) }
})
test('API serves lessons and rejects unknown IDs', async () => {
  const app = await createApp()
  assert.equal((await (await app.request('/api/lessons')).json()).length, 30)
  assert.equal((await app.request('/api/lessons/nope')).status, 404)
  assert.equal((await (await app.request('/api/lessons/01-ola-mundo')).json()).title, 'Olá, Mundo!')
})
test('validation checks output, required code and execution status', () => {
  const lesson = { expectedOutput: 'Olá\n', requiredCodePatterns: [{regex:'println', failureMessage:'Use println'}] }
  assert.equal(validate(lesson, 'println', { status:'ok', output:'Olá  \n' }).passed, true)
  assert.equal(validate(lesson, '', { status:'ok', output:'Olá' }).passed, false)
  assert.equal(validate(lesson, 'println', { status:'ok', output:'outro' }).passed, false)
  assert.equal(validate(lesson, 'println', { status:'compile_error', output:'Olá' }).passed, false)
})
