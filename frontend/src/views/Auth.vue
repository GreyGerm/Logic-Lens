<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center py-12 px-4 md:px-6 lg:px-8">
    <div class="w-full max-w-2xl">
      <!-- Main Container with unified buttons and form -->
      <div class="space-y-0">
        <!-- Login Button/Panel -->
        <div
          class="rounded-t-2xl border-2 border-b-0 border-gray-100 shadow-xl overflow-hidden transition-all duration-500 ease-out"
          :class="isLogin ? 'bg-white' : 'bg-gradient-to-r from-blue-600 to-purple-600 h-14'"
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
          <div v-if="isLogin" class="p-8 md:p-10 space-y-6">
            <!-- Header -->
            <div class="text-center mb-6">
              <router-link to="/" class="inline-block mb-4">
                <div class="font-bold text-3xl text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 font-mono tracking-wider">
                  [ L ]
                </div>
              </router-link>
              <h1 class="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
              <p class="text-gray-600">Sign in to your account to continue learning</p>
            </div>

            <!-- Form -->
            <form @submit.prevent="handleSubmit" class="space-y-5">
              <!-- Email Field -->
              <div>
                <label for="email" class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  id="email"
                  v-model="formData.email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder:text-gray-400"
                />
              </div>

              <!-- Password Field -->
              <div>
                <label for="password" class="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  id="password"
                  v-model="formData.password"
                  type="password"
                  required
                  placeholder="••••••••"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder:text-gray-400"
                />
              </div>

              <!-- Remember Me / Forgot Password -->
              <div class="flex items-center justify-between">
                <label class="flex items-center gap-2 cursor-pointer">
                  <input
                    v-model="formData.rememberMe"
                    type="checkbox"
                    class="w-4 h-4 border border-gray-300 rounded cursor-pointer focus:ring-2 focus:ring-blue-500 accent-blue-600"
                  />
                  <span class="text-sm text-gray-600">Remember me</span>
                </label>
                <a href="#" class="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors">Forgot password?</a>
              </div>

              <!-- Divider -->
              <div class="my-4 flex items-center gap-4">
                <div class="flex-grow border-t border-gray-200"></div>
                <span class="text-sm text-gray-500">or</span>
                <div class="flex-grow border-t border-gray-200"></div>
              </div>

              <!-- Social Sign-In Buttons -->
              <div class="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  class="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center gap-2 text-gray-700 font-medium"
                >
                  <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Google
                </button>
                <button
                  type="button"
                  class="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center gap-2 text-gray-700 font-medium"
                >
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- Register Button/Panel -->
        <div
          class="rounded-b-2xl border-2 border-t-0 border-gray-100 shadow-xl overflow-hidden transition-all duration-500 ease-out"
          :class="!isLogin ? 'bg-white' : 'bg-gradient-to-r from-purple-600 to-pink-600 h-14'"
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
          <div v-if="!isLogin" class="p-8 md:p-10 space-y-6">
            <!-- Header -->
            <div class="text-center mb-6">
              <router-link to="/" class="inline-block mb-4">
                <div class="font-bold text-3xl text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 font-mono tracking-wider">
                  [ L ]
                </div>
              </router-link>
              <h1 class="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
              <p class="text-gray-600">Join us to start mastering data structures</p>
            </div>

            <!-- Form -->
            <form @submit.prevent="handleSubmit" class="space-y-5">
              <!-- Name and Last Name Row -->
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label for="firstName" class="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input
                    id="firstName"
                    v-model="formData.firstName"
                    type="text"
                    required
                    placeholder="John"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <label for="lastName" class="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input
                    id="lastName"
                    v-model="formData.lastName"
                    type="text"
                    required
                    placeholder="Doe"
                    class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder:text-gray-400"
                  />
                </div>
              </div>

              <!-- Birthday Field -->
              <div>
                <label for="birthday" class="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                <input
                  id="birthday"
                  v-model="formData.birthday"
                  type="date"
                  required
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-gray-900"
                />
              </div>

              <!-- Email Field -->
              <div>
                <label for="reg-email" class="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  id="reg-email"
                  v-model="formData.email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder:text-gray-400"
                />
              </div>

              <!-- Password Field -->
              <div>
                <label for="reg-password" class="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input
                  id="reg-password"
                  v-model="formData.password"
                  type="password"
                  required
                  placeholder="••••••••"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder:text-gray-400"
                />
              </div>

              <!-- Confirm Password Field -->
              <div class="space-y-2">
                <label for="confirmPassword" class="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                <input
                  id="confirmPassword"
                  v-model="formData.confirmPassword"
                  type="password"
                  required
                  placeholder="••••••••"
                  class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-gray-900 placeholder:text-gray-400"
                />
                <p v-if="formData.password && formData.confirmPassword && formData.password !== formData.confirmPassword" class="text-sm text-red-500">
                  Passwords do not match
                </p>
              </div>

              <!-- Divider -->
              <div class="my-4 flex items-center gap-4">
                <div class="flex-grow border-t border-gray-200"></div>
                <span class="text-sm text-gray-500">or</span>
                <div class="flex-grow border-t border-gray-200"></div>
              </div>

              <!-- Social Sign-Up Buttons -->
              <div class="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  class="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center gap-2 text-gray-700 font-medium"
                >
                  <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Google
                </button>
                <button
                  type="button"
                  class="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 flex items-center justify-center gap-2 text-gray-700 font-medium"
                >
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </button>
              </div>
            </form>
          </div>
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
import { useRouter } from 'vue-router'

interface FormData {
  email: string
  password: string
  confirmPassword: string
  rememberMe: boolean
  firstName: string
  lastName: string
  birthday: string
}

const router = useRouter()
const isLogin = ref(true)
const formData = ref<FormData>({
  email: '',
  password: '',
  confirmPassword: '',
  rememberMe: false,
  firstName: '',
  lastName: '',
  birthday: '',
})

const toggleForm = () => {
  isLogin.value = !isLogin.value
  formData.value = {
    email: '',
    password: '',
    confirmPassword: '',
    rememberMe: false,
    firstName: '',
    lastName: '',
    birthday: '',
  }
}

const handleSubmit = () => {
  if (!isLogin.value && formData.value.password !== formData.value.confirmPassword) {
    alert('Passwords do not match')
    return
  }

  const userData = {
    email: formData.value.email,
    firstName: formData.value.firstName,
    lastName: formData.value.lastName,
    birthday: formData.value.birthday,
    isAuthenticated: true,
  }

  localStorage.setItem('user', JSON.stringify(userData))

  const action = isLogin.value ? 'login' : 'registration'
  alert(`${action.charAt(0).toUpperCase() + action.slice(1)} successful!`)

  router.push('/profile')
}
</script>

<style scoped></style>
