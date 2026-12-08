// src/main.js
import { warmUpJava } from './runtime.js'
import './style.css'

warmUpJava().catch(() => {})

const [{ createApp }, { default: App }] = await Promise.all([
  import('vue'),
  import('./App.vue'),
])
createApp(App).mount('#app')
