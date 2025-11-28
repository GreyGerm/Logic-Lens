import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/views/Home.vue'
import LoginPage from '../views/LoginPage.vue'

const routes = [ 
  {path: '/', name: 'Home', component: Home},
  {path: '/login', name: 'Login', component: LoginPage},
  {
    path: '/theory',
    name: 'Theory',
    component: ()=> import('../views/Theory.vue')
  }
  {
    path: '/problem-set',
    name: 'Problems',
    component: ()=> import('../views/Problems.vue')
  },
  {
    path: '/faq',
    name: 'FAQ',
    component: ()=> import('../views/FAQ.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})
export default router
