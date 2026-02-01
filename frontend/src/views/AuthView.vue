<script setup>
import { ref } from 'vue'
import Login from '@/components/Auth/LoginForm.vue'
import Register from '@/components/Auth/RegisterForm.vue'
import ForgotPassword from '@/components/Auth/ForgotPassword.vue'

const currentView = ref('login')

const setView = (view) => {
  currentView.value = view
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center py-6 px-4 auth-background">
    <div class="w-full max-w-sm">
      
      <div class="bg-white/95 backdrop-blur-sm shadow-2xl rounded-2xl border border-gray-100 overflow-hidden flex flex-col justify-center">
        <Transition name="fade-slide" mode="out-in">
          <div :key="currentView" class="flex-1 flex flex-col justify-center p-2">
            
            <Login 
              v-if="currentView === 'login'" 
              @switchToRegister="setView('register')" 
              @forgotPassword="setView('forgot')" 
            />

            <Register 
              v-else-if="currentView === 'register'" 
              @switchToLogin="setView('login')" 
            />

            <ForgotPassword 
              v-else 
              @switchToLogin="setView('login')" 
            />

          </div>
        </Transition>
      </div>

      <p class="text-center text-sm text-gray-300 mt-8">
        Al continuar, aceptas nuestros
        <a href="#" class="text-blue-400 hover:underline">Términos</a> y 
        <a href="#" class="text-blue-400 hover:underline">Privacidad</a>
      </p>
    </div>
  </div>
</template>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.3s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: skewX(20px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: skewX(-20px);
}
.auth-background {
  background: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.8)), url('@/assets/images/background-code.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
}
</style>