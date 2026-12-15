<!-- src/CollectionsQuickref.vue -->
<script setup>
import { computed, ref } from 'vue'
import Editor from './Editor.vue'
import reference from './collections-quickref.json'

const classNames = Object.keys(reference)
const streamClasses = new Set(['Stream', 'Collectors', 'IntStream', 'LongStream', 'DoubleStream'])
const selectedClass = ref('List')
const search = ref('')
const editedExamples = ref({})
const editingExample = ref(null)
const copyFeedback = ref(null)

function normalizeSearch(text) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

const sections = computed(() => {
  const query = normalizeSearch(search.value.trim())
  const visibleClasses = query ? classNames : [selectedClass.value]

  return visibleClasses.flatMap(className => {
    const methods = new Map()

    reference[className].forEach((example, index) => {
      const searchableText = [className, example.name, example.signature, example.description, example.code].join(' ')
      if (query && !normalizeSearch(searchableText).includes(query)) return

      if (!methods.has(example.name)) methods.set(example.name, [])
      methods.get(example.name).push({ ...example, id: `${className}-${index}` })
    })

    return methods.size ? [{ className, methods }] : []
  })
})

function selectClass(className) {
  selectedClass.value = className
  search.value = ''
  editingExample.value = null
}

function documentationUrl(className) {
  const packagePath = streamClasses.has(className) ? 'stream/' : className === 'Predicate' ? 'function/' : ''
  return `https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/${packagePath}${className}.html`
}

function codeFor(example) {
  return editedExamples.value[example.id] ?? example.code
}

function toggleEditor(example) {
  editingExample.value = editingExample.value === example.id ? null : example.id
}

async function copyExample(example) {
  try {
    await navigator.clipboard.writeText(codeFor(example))
    copyFeedback.value = { id: example.id, message: 'Copiado' }
  } catch {
    copyFeedback.value = { id: example.id, message: 'Falha ao copiar' }
  }
}
</script>

<template>
  <main class="quickref">
    <div class="quickref-content">
      <h1>Java Collections Quickref</h1>
      <p class="intro">Coleções, mapas, streams e predicados no Java 21.</p>

      <label for="quickref-search">Buscar na referência</label>
      <input
        id="quickref-search"
        v-model="search"
        type="search"
        placeholder="Método, classe ou exemplo"
        @input="editingExample = null"
      >

      <nav class="class-picker" aria-label="Classes Java">
        <button
          v-for="className in classNames"
          :key="className"
          type="button"
          :aria-pressed="!search.trim() && selectedClass === className"
          @click="selectClass(className)"
        >{{ className }}</button>
      </nav>

      <section v-for="{ className, methods } in sections" :key="className">
        <div class="section-heading">
          <h2>{{ className }}</h2>
          <a :href="documentationUrl(className)" target="_blank" rel="noopener">API oficial ↗</a>
        </div>

        <div class="method-grid">
          <article v-for="[methodName, examples] in methods" :key="methodName">
            <h3>{{ methodName }}()</h3>
            <div v-for="example in examples" :key="example.id" class="example">
              <code class="signature">{{ example.signature }}</code>
              <p>{{ example.description }}</p>
              <div class="example-actions">
                <button type="button" :aria-expanded="editingExample === example.id" @click="toggleEditor(example)">
                  {{ editingExample === example.id ? 'Fechar editor' : 'Editar' }}
                </button>
                <button type="button" @click="copyExample(example)">Copiar</button>
                <span v-if="copyFeedback?.id === example.id" role="status">{{ copyFeedback.message }}</span>
              </div>

              <Editor
                v-if="editingExample === example.id"
                class="example-editor"
                :model-value="codeFor(example)"
                @update:model-value="editedExamples[example.id] = $event"
              />
              <pre v-else><code>{{ codeFor(example) }}</code></pre>
            </div>
          </article>
        </div>
      </section>

      <p v-if="!sections.length" role="status">Nenhum método encontrado.</p>
    </div>
  </main>
</template>

<style scoped>
.quickref {
  grid-column: 2;
  overflow: auto;
}
.quickref-content {
  max-width: 1440px;
  margin: auto;
  padding: clamp(16px, 4vw, 48px);
}
h1 {
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  margin: 0;
}
.intro {
  color: var(--text);
  margin: 8px 0 24px;
}
label {
  display: block;
  margin-bottom: 6px;
}
input, button {
  color: inherit;
  background: var(--canvas);
  border: 1px solid var(--outline);
  border-radius: 6px;
  padding: 6px 10px;
}
input {
  font: inherit;
  width: min(100%, 28rem);
  padding: 9px 12px;
}
.class-picker, .example-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.class-picker {
  margin: 16px 0 28px;
}
button:hover, button[aria-pressed="true"] {
  color: var(--purple);
  background: var(--tint);
  border-color: var(--accent);
}
.section-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  border-bottom: 1px solid var(--border);
  margin: 24px 0 14px;
  padding-bottom: 8px;
}
h2, h3 {
  margin: 0;
}
a, h3 {
  color: var(--purple);
}
.method-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  align-items: start;
  gap: 14px;
}
article {
  min-width: 0;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  overflow: hidden;
}
h3, .example {
  padding: 12px 14px;
}
.example {
  border-top: 1px solid var(--border);
}
.signature {
  color: var(--purple);
  overflow-wrap: anywhere;
}
.example p {
  color: var(--text);
}
.example-actions {
  font-size: 0.85rem;
}
pre {
  background: var(--canvas);
  border-radius: 6px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  padding: 12px;
  margin: 8px 0 0;
}
.example-editor {
  height: 240px;
  margin-top: 8px;
}
</style>
