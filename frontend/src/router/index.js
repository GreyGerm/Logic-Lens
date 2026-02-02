//#region importaciones importantes para el enrutamiento
import { createRouter, createWebHistory } from 'vue-router'

// importaciones directas de componentes de vista (carga síncrona/inmediata)
import Home from '@/views/HomeView.vue'
import Auth from '@/views/AuthView.vue'
import NotFound from '@/views/NotFound.vue'
import { loadingState } from '@/utils/loadingState'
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

  //ruta de foro
  {
  path: '/forum',
  name: 'Forum',
  component: () => import('../views/ForumView.vue')
  },

  //rutas de admin protegidas
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: ()=>import('../views/AdminDashboard.vue'),
    meta: { requiresAdmin: true }
  },
  {
    path: '/admin/Management',
    name: 'AdminManagement',
    component: ()=>import('../views/AdminCreateProblem.vue'),
    meta: { requiresAdmin: true }
  },

  //ruta de terminos y condiciones
  {
    path: '/termsAndConditions',
    name: 'termsAndConditions',
    component: ()=>import('../views/legalPage.vue')
  },
  {
    path: '/about',
    name: 'AboutUs',
    component: ()=>import('../views/AboutView.vue')
  },

  //ruta de autenticacion
  {
    path: '/auth',
    name: 'Authorization',
    component: Auth //carga síncrona
  },

  //ruta de perfil de usuario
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
  routes,
  //define un scroll en las paginas, el cual siempre inicia en la parte superior
  scrollBehavior(){
    return {top:0}
  }
})

/**
 * Guardián de navegación:
 * Gestiona el estado de carga global y protege rutas administrativas según el rol del usuario.
 */
router.beforeEach((to, from, next) => {
  loadingState.isLoading = true
  // Lógica de protección de Admin
  if (to.matched.some(record => record.meta.requiresAdmin)) {
    // Obtenemos el usuario de localStorage o de tu store (Pinia/Vuex)
    const user = JSON.parse(localStorage.getItem('user')) 

    if (user && (user.rol === 'admin' || user.rol === 'moderator')) {
      next()
    } else {
      // Si no es admin, redirigir al Home o a una página de acceso denegado
      next({ name: 'Home' })
    }
  } else {
    next()
  }
})

router.afterEach(() => {
    loadingState.isLoading = false
})


//Exporta la instancia del router para ser utilizada en el archivo principal (main.js)
// y montarla en la aplicación Vue.
export default router
