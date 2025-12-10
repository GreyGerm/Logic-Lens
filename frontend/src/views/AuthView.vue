<template>
  <div class="min-h-screen bg-linear-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center py-12 px-4 md:px-6 lg:px-8">
    <div class="w-full max-w-2xl">
      <!-- Main Container with unified buttons and form -->
      <div class="space-y-0">
        <!-- Login Button/Panel -->
        <div
          class="rounded-t-2xl border-2 border-b-0 border-gray-100 shadow-xl overflow-hidden transition-all duration-500 ease-out"
          :class="isLogin ? 'bg-white' : 'bg-linear-to-r from-blue-600 to-purple-600 h-14'"
        >
          <button
            v-if="!isLogin"
            @click="toggleForm"
            class="w-full h-14 px-8 flex items-center justify-between text-white font-semibold hover:opacity-90 transition-opacity"
          >
            <span>Sign In</span>
            <svg class="w-5 h-5 transform transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>

          <!-- Login Form Content -->
          <Login v-if="isLogin" @switchToRegister="toggleForm" />
        </div>

        <!-- Register Button/Panel -->
        <div
          class="rounded-b-2xl border-2 border-t-0 border-gray-100 shadow-xl overflow-hidden transition-all duration-500 ease-out"
          :class="!isLogin ? 'bg-white' : 'bg-linear-to-r from-purple-600 to-pink-600 h-14'"
        >
          <button
            v-if="isLogin"
            @click="toggleForm"
            class="w-full h-14 px-8 flex items-center justify-between text-white font-semibold hover:opacity-90 transition-opacity"
          >
            <span>Create Account</span>
            <svg class="w-5 h-5 transform transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>

          <!-- Register Form Content -->
          <Register v-if="!isLogin" @switchToLogin="toggleForm" />
        </div>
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

<style scoped></style>