<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import * as monaco from 'monaco-editor/esm/vs/editor/editor.api'
import 'monaco-editor/esm/vs/basic-languages/java/java.contribution'
import EditorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker'
self.MonacoEnvironment = { getWorker: () => new EditorWorker() }
const props = defineProps({ modelValue: { type: String, default: '' }, readonly: Boolean })
const emit = defineEmits(['update:modelValue'])
const host = ref(null)
let editor
onMounted(() => {
  editor = monaco.editor.create(host.value, { value: props.modelValue, language: 'java', theme: 'vs-dark', readOnly: props.readonly, automaticLayout: true, minimap: { enabled: false }, scrollBeyondLastLine: false, fontSize: 14, lineNumbers: props.readonly ? 'off' : 'on', renderLineHighlight: props.readonly ? 'none' : 'line', wordWrap: 'on', padding: { top: 14, bottom: 14 }, overviewRulerLanes: 0 })
  editor.onDidChangeModelContent(() => emit('update:modelValue', editor.getValue()))
})
watch(() => props.modelValue, value => { if (editor && value !== editor.getValue()) editor.setValue(value) })
onBeforeUnmount(() => editor?.dispose())
</script>
<template><div ref="host" class="monaco-host" :class="{ sample: readonly }" :style="readonly ? {height: Math.max(80, (modelValue.split('\n').length + 1) * 20 + 28) + 'px'} : {}"></div></template>
