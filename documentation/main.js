import { createApp } from 'vue'

import App from './App.vue'
import router from './router/index.js'

import './styles/documentation.css'
import '../src/styles/tokens.css'

import { Tooltip } from '../src/index.js'

/* ==========================================
   MizuUI Documentation - Application
   ========================================== */

const app = createApp(App)

/* ==========================================
   Documentation Router
   ========================================== */

app.use(router)

/* ==========================================
   MizuUI Directives
   ========================================== */

app.directive('tooltip', Tooltip)

/* ==========================================
   Mount Documentation
   ========================================== */

app.mount('#app')