//#region importaciones importantes para el enrutamiento
import { createRouter, createWebHistory } from 'vue-router'

// importaciones directas de componentes de vista (carga síncrona/inmediata)
import Home from '@/views/HomeView.vue'
import Auth from '@/views/AuthView.vue'
import NotFound from '@/views/NotFound.vue'
//#endregion


/**
 * @type {Array<import('vue-router').RouteRecordRaw>} 
 * el arreglo principal que conecta toda la pagina 
*/
const routes = [ 
  //Ruta raiz (home)
  {path: '/', name: 'Home', component: Home}, 

  //Teoría (Lazy Loading)
  //solo se cargará cuando el usuario entre a la pagina
  {
    path: '/theory',
    name: 'Theory',
    component: () => import('../views/TheoryView.vue')
  },

  //ruta de Problemas (lazy loading)
  {
    path: '/problems-set',
    name: 'Problems',
    component: ()=> import('../views/ProblemsView.vue')
  },
  {
    path: '/problem/:id',
    name: 'ProblemDetail',
    component: () => import('../views/ProblemDetailView.vue'),
    props: true,
    meta: {hideNavigation:true}
  },

  //ruta de preguntas frecuentes
  {
    path: '/faq',
    name: 'FAQ',
    component: ()=> import('../views/FAQ.vue')
  },
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: ()=>import('../views/AdminDashboard.vue')
  },
  {
    path: '/admin/Management',
    name: 'AdminManagement',
    component: ()=>import('../views/AdminCreateProblem.vue')
  },

  //ruta de terminos y condiciones
  {
    path: '/termsAndConditions',
    name: 'termsAndConditions',
    component: ()=>import('../views/legalPage.vue')
  },

  //ruta de autenticacion
  {
    path: '/auth',
    name: 'Authorization',
    component: Auth //carga síncrona
  },
  {
    path: '/profile/:username',
    name: 'Profile',
    component: ()=> import('../views/ProfileView.vue')
  },

  //ruta error 404 catch-all captura cualquier url que no coincida con las anteriores
  {
    path: '/:pathMatch(.*)*',
    name: 'NoEncontrado',
    component: NotFound
  }
]

//creacion del router de la pagina
const router = createRouter({
  //define un modo historial, createWebHistory utiliza una API history para guardar las urls mas limpias
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,           //arreglo
  //define un scroll en las paginas, el cual siempre inicia en la parte superior
  scrollBehavior(){
    return {top:0}
  }
})


//Exporta la instancia del router para ser utilizada en el archivo principal (main.js)
// y montarla en la aplicación Vue.
export default router
