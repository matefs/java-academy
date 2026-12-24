<!-- src/App.vue -->
<script setup>
import { computed, defineAsyncComponent, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { marked } from 'marked'
import Editor from './Editor.vue'
import { runJava, validate } from './runtime.js'
const lessons = ref([]), lesson = ref(null), selected = ref(''), code = ref(''), result = ref(null), busy = ref(false), error = ref(''), hintCount = ref(0)
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } }
const drafts = ref(read('java-vue-drafts', {})), completed = ref(read('java-vue-completed', []))
watch(drafts, value => localStorage.setItem('java-vue-drafts', JSON.stringify(value)), { deep: true })
watch(completed, value => localStorage.setItem('java-vue-completed', JSON.stringify(value)), { deep: true })
watch(code, value => { if (lesson.value) drafts.value[lesson.value.id] = value })
const javaLessons = computed(() => lessons.value.filter(item => item.section === 'java'))
const interviewLessons = computed(() => lessons.value.filter(item => item.section === 'interviews').sort((first, second) => first.interviewOrder - second.interviewOrder))
const interviewSearch = ref('')
const expandedCategories = ref(['Array / String'])
const interviewSectionOpen = ref(false)
const topInterviewLessons = computed(() => interviewLessons.value.filter(item => item.leetcodeNumber))
const completedCount = items => items.filter(item => completed.value.includes(item.id)).length
const interviewGroups = computed(() => {
  const query = interviewSearch.value.trim().toLowerCase()
  const groups = new Map()
  for (const item of interviewLessons.value) {
    if (query && ![item.title, item.category, item.difficulty, String(item.leetcodeNumber ?? '')].some(value => value.toLowerCase().includes(query))) continue
    if (!groups.has(item.category)) groups.set(item.category, [])
    groups.get(item.category).push(item)
  }
  return Array.from(groups, ([category, items]) => ({ category, items }))
})
function toggleCategory(category) {
  if (expandedCategories.value.includes(category)) expandedCategories.value = expandedCategories.value.filter(item => item !== category)
  else expandedCategories.value.push(category)
}
const lessonDrawerOpen = ref(window.matchMedia('(min-width: 851px)').matches)
const lessonDrawerToggle = ref(null)
const CollectionsQuickref = defineAsyncComponent(() => import('./CollectionsQuickref.vue'))
const quickrefHash = '#/quickref'
const showQuickref = ref(window.location.hash === quickrefHash)

function syncScreen() {
  showQuickref.value = window.location.hash === quickrefHash
}

onMounted(() => window.addEventListener('hashchange', syncScreen))
onBeforeUnmount(() => window.removeEventListener('hashchange', syncScreen))

function closeDrawerOnMobile() {
  if (window.matchMedia('(max-width: 850px)').matches) closeLessonDrawer()
}

function closeLessonDrawer() {
  if (!lessonDrawerOpen.value) return
  lessonDrawerOpen.value = false
  lessonDrawerToggle.value?.focus()
}

function selectFromDrawer(lessonId) {
  if (showQuickref.value) window.location.hash = ''
  select(lessonId)
  closeDrawerOnMobile()
}

const tokens = computed(() => lesson.value ? marked.lexer(lesson.value.instructions) : [])
function render(token) { return marked.parser([token], { renderer: Object.assign(new marked.Renderer(), { html: ({ text }) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;') }) }) }
async function select(id) {
  selected.value = id; result.value = null; error.value = ''; hintCount.value = 0
  try { const response = await fetch(`/api/lessons/${encodeURIComponent(id)}`); if (!response.ok) throw new Error('Não foi possível carregar a lição.'); const data = await response.json(); if (selected.value !== id) return; lesson.value = data; code.value = drafts.value[id] ?? data.starterCode }
  catch (e) { error.value = e.message }
}
async function run() {
  if (!lesson.value || busy.value) return
  const current = lesson.value, source = code.value
  busy.value = true; error.value = ''; result.value = null
  try { const execution = await runJava(source); const validation = validate(current, source, execution); if (validation.passed && !completed.value.includes(current.id)) completed.value.push(current.id); if (selected.value === current.id) result.value = { ...execution, ...validation } }
  catch (e) { if (selected.value === current.id) error.value = e.message }
  finally { busy.value = false }
}
function reset() { if (lesson.value) { code.value = lesson.value.starterCode; result.value = null } }
onMounted(async () => { try { const response = await fetch('/api/lessons'); if (!response.ok) throw new Error('Erro ao carregar lições'); lessons.value = await response.json(); if (lessons.value.length) select(lessons.value[0].id) } catch (e) { error.value = e.message } })
</script>
<template>
<div class="app">
  <header class="workspace-toolbar" @keydown.esc="closeLessonDrawer">
    <button
      ref="lessonDrawerToggle"
      class="drawer-toggle"
      type="button"
      aria-controls="lesson-drawer"
      :aria-expanded="lessonDrawerOpen"
      @click="lessonDrawerOpen = !lessonDrawerOpen"
    >{{ lessonDrawerOpen ? '‹ Fechar menu' : '☰ Abrir menu' }}</button>
  </header>
  <div v-if="lessonDrawerOpen" class="drawer-backdrop" aria-hidden="true" @click="closeLessonDrawer"></div>
  <aside v-show="lessonDrawerOpen" id="lesson-drawer" class="sidebar" @keydown.esc="closeLessonDrawer"><div class="brand"><span class="brand-icon">J</span><div><strong>Java Academy</strong><small>APRENDA PRATICANDO</small></div></div>
    <nav aria-label="Referências" class="reference-nav">
      <a
        :href="quickrefHash"
        class="lesson-link"
        :class="{ active: showQuickref }"
        :aria-current="showQuickref ? 'page' : undefined"
        @click="closeDrawerOnMobile"
      >Quickref de Java</a>
    </nav>
    <nav aria-label="Lições">
      <div class="interview-section">
        <button class="course-title interview-toggle" type="button" :aria-expanded="interviewSectionOpen" aria-controls="interview-content" @click="interviewSectionOpen = !interviewSectionOpen">
          <span>{{ interviewSectionOpen ? '▾' : '▸' }} LeetCode Entrevistas</span><span>{{ completedCount(topInterviewLessons) }}/{{ topInterviewLessons.length }}</span>
        </button>
        <div class="progress"><i :style="{width: (completedCount(topInterviewLessons) / Math.max(topInterviewLessons.length, 1) * 100) + '%'}"></i></div>
        <div v-show="interviewSectionOpen" id="interview-content">
          <input v-model="interviewSearch" class="interview-search" type="search" aria-label="Buscar exercícios" placeholder="Buscar exercício..." />
          <p v-if="!interviewGroups.length" class="muted">Nenhum exercício encontrado.</p>
          <section v-for="group in interviewGroups" :key="group.category" class="interview-group">
            <button class="category-toggle" type="button" :aria-expanded="Boolean(interviewSearch.trim() || expandedCategories.includes(group.category))" :disabled="Boolean(interviewSearch.trim())" @click="toggleCategory(group.category)">
              <span>{{ interviewSearch.trim() || expandedCategories.includes(group.category) ? '▾' : '▸' }} {{ group.category }}</span><span>{{ completedCount(group.items) }}/{{ group.items.length }}</span>
            </button>
            <div v-if="interviewSearch.trim() || expandedCategories.includes(group.category)">
              <button v-for="item in group.items" :key="item.id" class="lesson-link interview-link" :class="{active: !showQuickref && selected === item.id}" @click="selectFromDrawer(item.id)">
                <span class="number">{{ completed.includes(item.id) ? '✓' : item.leetcodeNumber ?? '·' }}</span>
                <span class="interview-link-content">{{ item.title }}<small :class="['difficulty', item.difficulty.toLowerCase()]">{{ item.difficulty }}</small></span>
              </button>
            </div>
          </section>
        </div>
      </div>
      <div class="course-title">TRILHA DE JAVA <span>{{ completedCount(javaLessons) }}/{{ javaLessons.length }}</span></div>
      <div class="progress"><i :style="{width: (completedCount(javaLessons) / Math.max(javaLessons.length, 1) * 100) + '%'}"></i></div>
      <button v-for="item in javaLessons" :key="item.id" class="lesson-link" :class="{active: !showQuickref && selected === item.id}" @click="selectFromDrawer(item.id)">
        <span class="number">{{ completed.includes(item.id) ? '✓' : String(item.order).padStart(2, '0') }}</span><span>{{ item.title }}</span>
      </button>
    </nav>
  </aside>
  <CollectionsQuickref v-if="showQuickref" />
  <main v-if="lesson" v-show="!showQuickref" class="workspace"><section class="instructions"><div class="section-top"><span>{{ lesson.section === 'interviews' ? (lesson.leetcodeNumber ? 'LEETCODE ' + lesson.leetcodeNumber : 'LEETCODE · EXTRA') : 'LIÇÃO ' + String(lesson.order).padStart(2,'0') }}</span><span>{{ lesson.difficulty || 'JAVA' }}</span></div><div class="instruction-content"><template v-for="(token, index) in tokens" :key="index"><Editor v-if="token.type === 'code' && token.lang !== 'text'" :model-value="token.text" readonly /><div v-else class="markdown" v-html="render(token)"></div></template><div class="hints"><button v-if="hintCount < lesson.hints.length" class="hint-button" @click="hintCount++">💡 Mostrar dica</button><p v-for="hint in lesson.hints.slice(0, hintCount)" :key="hint">{{ hint }}</p></div></div></section><section class="playground"><div class="editor-head"><div><span class="java-dot">●</span> Main.java</div><button @click="reset">↺ Restaurar</button></div><Editor v-model="code" class="main-editor" /><div class="console"><div class="console-head"><strong>SAÍDA</strong><button class="run" :disabled="busy" @click="run">{{ busy ? 'Executando…' : '▶  Executar código' }}</button></div><p v-if="busy" class="muted">Inicializando o Java no navegador. A primeira execução pode demorar.</p><p v-else-if="error" class="failure">{{ error }}</p><template v-else-if="result"><p :class="result.passed ? 'success' : 'failure'">{{ result.passed ? '✓ Exercício concluído!' : 'Confira seu código e tente novamente.' }}</p><p v-for="failure in result.failures" :key="failure" class="failure">{{ failure }}</p><pre>{{ result.output || '(sem saída)' }}</pre></template><p v-else class="muted">Execute seu código para ver o resultado aqui.</p></div></section></main><main v-else-if="!showQuickref" class="loading">{{ error || 'Carregando lições…' }}</main>
</div>
</template>
