import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './assets/main.css'

// Import views
import PlayerView from './views/PlayerView.vue'
import LibraryView from './views/LibraryView.vue'

// Define routes
const routes = [
  { path: '/', component: PlayerView },
  { path: '/library', component: LibraryView }
]

// Create router
const router = createRouter({
  history: createWebHistory(),
  routes
})

// Create and mount the Vue application
const app = createApp(App)
app.use(router)
app.mount('#app')
