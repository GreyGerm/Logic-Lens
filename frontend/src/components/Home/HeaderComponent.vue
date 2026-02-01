<script setup>
  import { ref } from 'vue'
  import { useAuthStore } from '@/storage/auth';
  import AppLogo from '@/components/Home/Header/AppLogo.vue'
  import Desktop_head from '@/components/Home/Header/Desktop_head.vue';
  import MobileMenu from './Header/MobileMenu.vue';

  const Auth = useAuthStore();
  const ismobileMenuOpen = ref(false)
</script>

<template>
  <header class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
    <nav class="max-w-9xl mx-auto px-4 md:px-6 lg:px-8 py-2 flex justify-between items-center relative z-50">
      
      <AppLogo />
      
      <div class="hidden lg:flex items-center space-x-4">
        <Desktop_head :user="Auth.user" @logout="Auth.logout"/>
      </div>

      <button
        @click="ismobileMenuOpen = !ismobileMenuOpen"
        class="lg:hidden text-gray-700 hover:text-blue-600 transition-colors p-2"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path v-if="!ismobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </nav>

    <MobileMenu :isOpen="ismobileMenuOpen" :user="Auth.user" @close="ismobileMenuOpen = false" @logout="Auth.logout"/>
  </header>
</template>