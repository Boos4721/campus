import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'

// Pages
import Index from './pages/Index.vue'
import LeaveDetail from './pages/LeaveDetail.vue'

// Simple uni API polyfill
window.uni = {
  navigateTo(url) {
    if (typeof url === 'object') url = url.url
    window.__router.push(url)
  },
  reLaunch(url) {
    if (typeof url === 'object') url = url.url
    window.__router.replace(url)
  },
  getStorageSync(key) {
    try { return localStorage.getItem(key) || '' } catch { return '' }
  },
  setStorageSync(key, data) {
    try { localStorage.setItem(key, typeof data === 'string' ? data : JSON.stringify(data)) } catch {}
  },
  getSystemInfoSync() {
    return { windowWidth: window.innerWidth || 375, windowHeight: window.innerHeight || 667, pixelRatio: devicePixelRatio || 2, platform: 'web' }
  },
}

const routes = [
  { path: '/', component: Index },
  { path: '/leave/detail', name: 'leave-detail', component: LeaveDetail },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

window.__router = router

const app = createApp(App)
app.use(router)
app.mount('#app')
