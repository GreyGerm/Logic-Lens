<template>
  <div class="min-h-screen flex items-center justify-center py-12 px-4 md:px-6 lg:px-8 auth-background">
    <div class="w-full max-w-md">
      <!-- Main Container with unified buttons and form -->
      <div class="bg-white/95 backdrop-blur-sm shadow-2xl rounded-2xl border border-gray-100 overflow-hidden">
        <transition name="fade" mode="out-in">
          <!-- Login Button/Panel -->
            <!-- Login Form Content -->
            <Login v-if="isLogin" key="login" @switchToRegister="toggleForm" />
          
          <!-- Register Button/Panel -->
          
            <!-- Register Form Content -->
            <Register v-else key="register" @switchToLogin="toggleForm" />
          
          </transition>
      </div>

      <!-- Additional Info -->
      <p class="text-center text-sm text-gray-600 mt-8">
        By continuing, you agree to our
        <a href="#" class="text-blue-600 hover:text-blue-700 font-medium transition-colors">Terms of Service</a>
        and
        <a href="#" class="text-blue-600 hover:text-blue-700 font-medium transition-colors">Privacy Policy</a>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Login from '@/components/Auth/LoginForm.vue'
import Register from '@/components/Auth/RegisterForm.vue'

const isLogin = ref(true)

const toggleForm = () => {
  isLogin.value = !isLogin.value
}
</script>

<style scoped>
  .fade-enter-active, .fade-leave-active{
    transition:opacity 0.3s ease;
  }
  .fade-enter-from, .fade-leave-to {
    opacity: 0;
  }
  .auth-background{
    background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.7)), url('@/assets/images/background-code.jpg');
  
    /* Asegura que la imagen cubra todo el fondo sin repetirse */
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-attachment: fixed;
  }
</style>