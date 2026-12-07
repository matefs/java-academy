<!-- src/Editor.vue -->
<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import * as monaco from 'monaco-editor/esm/vs/editor/editor.api'
import 'monaco-editor/esm/vs/editor/contrib/snippet/browser/snippetController2'
import 'monaco-editor/esm/vs/editor/contrib/suggest/browser/suggestController'
import { conf as javaConfiguration, language as javaLanguage } from 'monaco-editor/esm/vs/basic-languages/java/java'
import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker'

monaco.languages.register({ id: 'java', extensions: ['.java'], aliases: ['Java'] })
monaco.languages.setLanguageConfiguration('java', javaConfiguration)
monaco.languages.setMonarchTokensProvider('java', {
  ...javaLanguage,
  tokenizer: {
    ...javaLanguage.tokenizer,
    root: [
      [/[a-zA-Z_$][\w$]*(?=[ \t]*\()/, {
        cases: { '@keywords': 'keyword.$0', '@default': 'method' },
      }],
      ...javaLanguage.tokenizer.root,
    ],
  },
})
monaco.editor.defineTheme('java-academy-dark', {
  base: 'vs-dark',
  inherit: true,
  rules: [{ token: 'method.java', foreground: 'DCDCAA' }],
  colors: {
    'scrollbarSlider.background': '#8270b3',
    'scrollbarSlider.hoverBackground': '#a88bfa',
    'scrollbarSlider.activeBackground': '#b39bfc',
    'scrollbar.shadow': '#10121a80',
  },
})
self.MonacoEnvironment = { getWorker: () => new EditorWorker() }
const props = defineProps({ modelValue: { type: String, default: '' }, readonly: Boolean })
const emit = defineEmits(['update:modelValue'])
const host = ref(null)
let editor
let printSnippetProvider

function registerPrintSnippets(editableModel) {
  return monaco.languages.registerCompletionItemProvider('java', {
    provideCompletionItems(model, position) {
      if (model !== editableModel) return { suggestions: [] }

      const { startColumn, endColumn } = model.getWordAtPosition(position) ?? {
        startColumn: position.column,
        endColumn: position.column,
      }
      const range = new monaco.Range(position.lineNumber, startColumn, position.lineNumber, endColumn)
      return {
        suggestions: ['println', 'sysout'].map(label => ({
          label,
          detail: 'System.out.println()',
          kind: monaco.languages.CompletionItemKind.Snippet,
          insertText: 'System.out.println($0);',
          insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
          range,
        })),
      }
    },
  })
}
onMounted(() => {
  editor = monaco.editor.create(host.value, { value: props.modelValue, language: 'java', theme: 'java-academy-dark', readOnly: props.readonly, automaticLayout: true, minimap: { enabled: false }, scrollBeyondLastLine: false, fontSize: 14, lineNumbers: props.readonly ? 'off' : 'on', renderLineHighlight: props.readonly ? 'none' : 'line', wordWrap: 'on', padding: { top: 14, bottom: 14 }, overviewRulerLanes: 0 })
  if (!props.readonly) printSnippetProvider = registerPrintSnippets(editor.getModel())
  editor.onDidChangeModelContent(() => emit('update:modelValue', editor.getValue()))
})
watch(() => props.modelValue, value => { if (editor && value !== editor.getValue()) editor.setValue(value) })
onBeforeUnmount(() => {
  printSnippetProvider?.dispose()
  editor?.dispose()
})
</script>
<template><div ref="host" class="monaco-host" :class="{ sample: readonly }" :style="readonly ? {height: Math.max(80, (modelValue.split('\n').length + 1) * 20 + 28) + 'px'} : {}"></div></template>
