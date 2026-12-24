// tests/lessons.test.js
import test from 'node:test'
import assert from 'node:assert/strict'
import { createApp, loadLessons } from '../server/app.js'
import { interviewProblems } from '../server/interview-problems.js'
import { officialInterviewProblems } from '../server/interview-official.js'
import { interviewPrerequisites, interviewConcepts } from '../server/interview-prerequisites.js'
import { validate } from '../src/runtime.js'

test('loads 20 Java lessons, 150 Top Interview exercises and two extras', async () => {
  const lessons = await loadLessons()
  assert.equal(lessons.length, 172)
  assert.deepEqual(lessons.map(item => item.order), Array.from({ length: 172 }, (_, index) => index + 1))
  assert.equal(new Set(lessons.map(item => item.id)).size, 172)
  assert.equal(lessons.filter(item => item.section === 'java').length, 20)
  assert.equal(lessons.filter(item => item.category === 'Extras').length, 2)
  const interviews = lessons.filter(item => item.leetcodeNumber).sort((first, second) => first.interviewOrder - second.interviewOrder)
  assert.equal(interviews.length, 150)
  assert.equal(new Set(interviews.map(item => item.category)).size, 23)
  assert.deepEqual(interviews.map(item => item.leetcodeNumber), interviewProblems.map(item => item.number))
  assert.equal(new Set(interviews.map(item => item.leetcodeNumber)).size, 150)
  assert.equal(interviews.find(item => item.leetcodeNumber === 1).id, '21-two-sum')
  assert.equal(interviews.find(item => item.leetcodeNumber === 221).difficulty, 'Medium')
  for (const lesson of lessons) {
    assert.ok(lesson.instructions)
    assert.match(lesson.starterCode, /class Main/)
    assert.ok(lesson.expectedOutput)
    assert.ok(lesson.hints.length)
    assert.doesNotMatch(lesson.title, /spring/i)
  }
  for (const lesson of lessons.filter(item => item.section === 'interviews')) {
    assert.match(lesson.instructions, /## Enunciado/)
    assert.match(lesson.instructions, /## Restrições/)
    assert.match(lesson.instructions, /## Exemplos oficiais/)
    assert.match(lesson.instructions, /## O que você precisa saber antes/)
    assert.match(lesson.instructions, /## (Casos de teste do editor|Entradas e resultados esperados)/)
    assert.match(lesson.instructions, /https:\/\/leetcode.com\/problems\//)
    assert.doesNotMatch(lesson.instructions, /cenário no main/)
  }
  for (const lesson of interviews.filter(item => item.id.startsWith('lc-'))) {
    assert.match(lesson.instructions, /https:\/\/leetcode.com\/problems\//)
    assert.match(lesson.starterCode, /public static void main/)
    assert.equal(lesson.expectedOutput.trimEnd().split('\n').length, 2)
  }
})

test('API serves lessons and rejects unknown IDs', async () => {
  const app = await createApp()
  const summaries = await (await app.request('/api/lessons')).json()
  assert.equal(summaries.length, 172)
  assert.equal(summaries.filter(item => item.leetcodeNumber).length, 150)
  assert.equal((await app.request('/api/lessons/nope')).status, 404)
  assert.equal((await (await app.request('/api/lessons/01-ola-mundo')).json()).title, 'Olá, Mundo!')
  const lesson = await (await app.request('/api/lessons/lc-88-merge-sorted-array')).json()
  assert.equal(lesson.title, 'Merge Sorted Array')
  assert.equal(lesson.difficulty, 'Easy')
  assert.equal(lesson.category, 'Array / String')
})
test('validation checks output, required code and execution status', () => {
  const lesson = { expectedOutput: 'Olá\n', requiredCodePatterns: [{regex:'println', failureMessage:'Use println'}] }
  assert.equal(validate(lesson, 'println', { status:'ok', output:'Olá  \n' }).passed, true)
  assert.equal(validate(lesson, '', { status:'ok', output:'Olá' }).passed, false)
  assert.equal(validate(lesson, 'println', { status:'ok', output:'outro' }).passed, false)
  assert.equal(validate(lesson, 'println', { status:'compile_error', output:'Olá' }).passed, false)
})

test('every interview contains all verified official examples, limits and tailored prerequisites', async () => {
  const lessons = await loadLessons()
  const extras = { '22-contains-duplicate': 217, '25-binary-search': 704 }
  const interviews = lessons.filter(lesson => lesson.section === 'interviews')
  assert.equal(Object.keys(officialInterviewProblems).length, 152)
  assert.equal(Object.keys(interviewPrerequisites).length, 152)
  assert.equal(Object.values(officialInterviewProblems).reduce((total, problem) => total + problem.examples.length, 0), 373)
  assert.equal(Object.values(officialInterviewProblems).reduce((total, problem) => total + problem.constraints.length, 0), 494)
  for (const lesson of interviews) {
    const number = lesson.leetcodeNumber ?? extras[lesson.id]
    const official = officialInterviewProblems[number]
    assert.ok(official, lesson.id)
    assert.ok(lesson.instructions.includes(`https://leetcode.com/problems/${official.slug}/`))
    assert.ok(lesson.instructions.includes(`## Exemplos oficiais (${official.examples.length})`))
    assert.equal((lesson.instructions.match(/^### Exemplo \d+$/gm) ?? []).length, official.examples.length)
    for (const constraint of official.constraints) assert.ok(lesson.instructions.includes(constraint), lesson.id)
    for (const example of official.examples) {
      assert.ok(lesson.instructions.includes(example.input), lesson.id)
      assert.ok(lesson.instructions.includes(example.output), lesson.id)
      if (example.explanation) assert.ok(lesson.instructions.includes(example.explanation), lesson.id)
    }
    if (official.followUp) assert.ok(lesson.instructions.includes(official.followUp), lesson.id)
    const prerequisites = interviewPrerequisites[number]
    assert.ok(prerequisites.concepts.length >= 2, lesson.id)
    assert.ok(lesson.instructions.includes(prerequisites.context), lesson.id)
    for (const conceptId of prerequisites.concepts) {
      assert.ok(lesson.instructions.includes(interviewConcepts[conceptId].explanation), lesson.id)
    }
  }
})
