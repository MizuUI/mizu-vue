import { createApp } from 'vue'
import App from './App.vue'
import './styles/documentation.css'
import { Tooltip } from '../src/index.js'

import '../src/styles/tokens.css'

const app = createApp(App)

app.directive('tooltip', Tooltip)

app.mount('#app')