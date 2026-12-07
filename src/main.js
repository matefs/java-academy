import { createApp } from 'vue'
import App from './App.vue'
import { warmUpJava } from './runtime.js'
import './style.css'
createApp(App).mount('#app')
warmUpJava().catch(() => {})
