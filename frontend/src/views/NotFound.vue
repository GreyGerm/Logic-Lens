<template>
  <div class="min-h-screen bg-linear-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center py-12 px-4 md:px-6 lg:px-8">
    <!-- Animated background elements -->
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-200 to-transparent rounded-full blur-3xl opacity-20 -mr-20 -mt-20"></div>
      <div class="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-purple-200 to-transparent rounded-full blur-3xl opacity-20 -ml-20 -mb-20"></div>
    </div>

    <div class="relative z-10 w-full max-w-2xl">
      <div class="text-center space-y-8">
        <!-- 404 Error Code -->
        <div class="relative">
          <div class="text-9xl md:text-10xl font-bold text-transparent bg-clip-text bg-gray-800 animate-bounce" style="animation-duration: 3s">
            404
          </div>
          <div class="absolute inset-0 text-9xl md:text-10xl font-bold text-blue-600 blur-xl opacity-50 -z-10 animate-bounce" style="animation-duration: 3s; animation-delay: -0.5s">
            404
          </div>
        </div>

        <!-- Titulo y Descripción -->
        <div class="space-y-3">
          <h1 class="text-4xl md:text-5xl font-bold text-gray-900">Página no encontrada</h1>
          
          <p class="text-xl text-gray-600 leading-relaxed">
            ¡Vaya! Parece que la URL que has solicitado no existe en este sitio.
          </p>
          <br>
          <h2 class="text-2xl font-semibold text-gray-700">Puedes intentar:</h2> 

          <ul class="text-xl text-gray-600 leading-relaxed text-start list-disc ml-6">
            <li>Revisar si escribiste bien la dirección URL.</li>
            <li>Es posible que la página que busques haya sido movida o eliminada.</li>
          </ul>
        </div>

        <!-- Decorative Elements -->
        <div class="flex justify-center items-center gap-4 my-8">
          
          
          <div class="w-12 h-12 rounded-lg flex items-center justify-center text-2xl animate-bounce" style="animation-delay: 0.2s">
            ?
          </div>
          
        </div>

        <!-- Action Buttons -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <router-link
            to="/"
            class="inline-flex items-center justify-center px-8 py-4 bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
          >
            <svg class="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Home</span>
          </router-link>
          <router-link
            to="/theory"
            class="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 text-gray-800 font-semibold rounded-lg hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300"
          >
            <span>Start Learning</span>
            <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </router-link>
        </div>

        
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(10px);
  }
}


.animate-bounce {
  animation: bounce 2s infinite;
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
</style>
