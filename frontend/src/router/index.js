import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/views/HomeView.vue'
import Auth from '@/views/Auth.vue'
import NotFound from '@/views/NotFound.vue'

const routes = [ 
  {path: '/', name: 'Home', component: Home},
  {
    path: '/theory',
    name: 'Theory',
    component: () => import('../views/Theory.vue')
  },
  {
    path: '/problems-set',
    name: 'Problems',
    component: ()=> import('../views/Problems.vue')
  },
  {
    path: '/faq',
    name: 'FAQ',
    component: ()=> import('../views/FAQ.vue')
  },
  {
    path: '/auth',
    name: 'Authorization',
    component: Auth
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NoEncontrado',
    component: NotFound
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(){
    return {top:0}
  }
})
export default router
