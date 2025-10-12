/**
 * main.ts
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Composables
import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'

// Plugins
import { registerPlugins } from '@/plugins'

// Components
import App from './App.vue'

import en from './locales/en.json'
import fr from './locales/fr.json'

// Styles
import 'unfonts.css'

const app = createApp(App)

registerPlugins(app)

const i18n = createI18n({
  availableLocales: ['fr', 'en'],
  locale: 'fr',
  fallbackLocale: 'en',
  messages: {
    en,
    fr,
  },
})

app.use(i18n)
app.mount('#app')
