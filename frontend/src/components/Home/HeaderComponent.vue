<script setup>
  import { ref, onMounted } from 'vue'

  import AppLogo from '@/components/Home/Header/AppLogo.vue'
  import Desktop_head from '@/components/Home/Header/Desktop_head.vue';

  const mobileMenu = ref(false)
  
  const user = ref(null)

  onMounted(()=>{
    const savedUser=localStorage.getItem('user_data')
    if(savedUser){
      user.value = JSON.parse(savedUser)
    }
  })

  const logout = () => {
    localStorage.removeItem('user_data')
    localStorage.removeItem('user_token')
    window.location.reload()
  }
</script>

<template>

  <!--Creacion del header-->
  <header class="top-0 z-50 bg-gray-100 border-b border-gray-200 shadow-sm">
    <nav class="max-w-svw px-4 md:px-6 lg:px-8 py-4 flex justify-between items-center">

      <AppLogo/>
      <Desktop_head/>
      <button @click="logout" class=" text-gray-700 hover:text-blue-600 transition-colors">Logout</button>
      <button
      @click="mobileMenu = !mobileMenu"
      class="md:hidden text-gray-700 hover:text-blue-600 transition-colors"
      :aria-label="mobileMenuOpen ? 'Close menu' : 'Open menu'"
      >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path v-if="!mobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
      </button>
          
    </nav>

    <div v-if="mobileMenu" class="md:hidden bg-white border-t border-gray-200">
      <div class="mx-auto max-w-7xl px-4 py-4 space-y-3">
        <router-link
          to="/theory"
          class="block px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors duration-300 rounded-lg hover:bg-gray-50"
          @click="mobileMenu = false"
        >
          Teoría y documentación
        </router-link>
        <router-link
          to="/problem-set"
          class="block px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors duration-300 rounded-lg hover:bg-gray-50"
          @click="mobileMenuOpen = false"
        >
          Practicar ejercicios
        </router-link>
        <router-link
          to="/faq"
          class="block px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors duration-300 rounded-lg hover:bg-gray-50"
          @click="mobileMenuOpen = false"
        >
          Preguntas frecuentes
        </router-link>
        <router-link to="/auth">
          <button class="w-full px-4 py-2 bg-inear-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300">
            Iniciar Sesion
          </button>
        </router-link>
      </div>
    </div>
  </header>
</template>