<script setup>
import { ref, nextTick} from 'vue'
import Login from '@/components/Auth/LoginForm.vue'
import Register from '@/components/Auth/RegisterForm.vue'
import ForgotPassword from '@/components/Auth/ForgotPassword.vue'
import { RouterLink } from 'vue-router'

const currentView = ref('login')

const setView = async (view) => {
  currentView.value = view
  await nextTick()

  const offset = view === 'register' ? window.innerHeight * 0.035 : 0;

  window.scrollTo({
    top: offset,
    behavior: 'smooth'
  })
}
</script>

<template>
  <div class="min-h-screen flex justify-center items-start md:items-center py-12 px-4 auth-background transition-all duration-700">

    <div class="w-full transition-all duration-500 ease-in-out"
        :class="currentView === 'register' ? 'max-w-4xl' : 'max-w-sm'">

      <div class="bg-white/95 backdrop-blur-sm shadow-2xl rounded-3xl border border-gray-100 overflow-hidden">
        <Transition name="fade-slide" mode="out-in">
          <div :key="currentView" class="p-4 md:p-2">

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
        <RouterLink to="/termsAndConditions" class="text-blue-400 hover:underline">Términos</RouterLink> y
        <RouterLink to="/termsAndConditions" class="text-blue-400 hover:underline">Privacidad</RouterLink>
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
