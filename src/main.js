import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createPinia } from 'pinia'
import App from './App.vue'
import './assets/main.css'

// Import views
import PlayerView from './views/PlayerView.vue'

// Define routes
const routes = [
  { path: '/', component: PlayerView }
]

// Create router
const router = createRouter({
  history: createWebHistory(),
  routes
})

// Create Pinia instance
const pinia = createPinia()

// Create and mount the Vue application
const app = createApp(App)
app.use(router)
app.use(pinia)
app.mount('#app')
