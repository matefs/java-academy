// server/app.js
import { Hono } from 'hono'
import { readFile, readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'
import { addInterviewLessons } from './interview-lessons.js'
const root = fileURLToPath(new URL('../lessons/', import.meta.url))
export async function loadLessons() {
  const dirs = (await readdir(root, { withFileTypes: true })).filter(x => x.isDirectory())
  const lessons = await Promise.all(dirs.map(async ({ name }) => {
    const dir = join(root, name)
    const [metadata, instructions, starterCode, expectedOutput] = await Promise.all(['lesson.json', 'instructions.md', 'Starter.java', 'expected_output.txt'].map(file => readFile(join(dir, file), 'utf8')))
    const lesson = JSON.parse(metadata)
    if (lesson.id !== name || !Number.isInteger(lesson.order)) throw new Error(`Invalid lesson: ${name}`)
    for (const pattern of lesson.requiredCodePatterns ?? []) new RegExp(pattern.regex)
    return { ...lesson, instructions, starterCode, expectedOutput }
  }))
  return addInterviewLessons(lessons)
}
export async function createApp() {
  const lessons = await loadLessons()
  const app = new Hono()
  app.get('/api/lessons', c => c.json(lessons.map(({ id, title, order, section, category, difficulty, leetcodeNumber, interviewOrder }) => ({ id, title, order, section, category, difficulty, leetcodeNumber, interviewOrder }))))
  app.get('/api/lessons/:id', c => {
    const lesson = lessons.find(l => l.id === c.req.param('id'))
    return lesson ? c.json(lesson) : c.json({ error: 'Lição não encontrada' }, 404)
  })
  return app
}
