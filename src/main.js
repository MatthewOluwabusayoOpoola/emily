import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router/index.js'
import { themePlugin } from './plugins/theme.js'
import { revealDirective } from './directives/reveal.js'
import './style.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(themePlugin)
app.directive('reveal', revealDirective)

app.mount('#app')
