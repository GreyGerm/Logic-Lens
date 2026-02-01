<script setup>
  import { useProblemData } from '@/utils/problem-data';

  const {problems, searchQuery, filteredProblems, easyCount, mediumCount, hardCount, totalSubmissions} = useProblemData()
</script>

<template>
  <div class="min-h-full bg-lienar-to-br from-slate-50 to-gray-100">
    <!-- Header del content -->
    <section class="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div class="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Lista de problemas</h1>
            
          </div>
          <router-link
            to="/theory"
            class="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            Aprender teoría
          </router-link>
        </div>
      </div>
    </section>

    <!-- Content -->
    <section class="py-12 px-4 md:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <!-- Filters and Stats -->
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div class="space-y-2">
            <p class="text-sm text-gray-600">Problemas totales</p>
            <p class="text-3xl font-bold text-gray-900">{{ problems.length }}</p>
          </div>
          <div class="flex gap-4">
            <div class="text-center">
              <div class="flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mb-2">
                <span class="text-lg font-bold text-green-700">{{ easyCount }}</span>
              </div>
              <p class="text-xs text-gray-600">Fácil</p>
            </div>
            <div class="text-center">
              <div class="flex items-center justify-center w-12 h-12 rounded-full bg-yellow-100 mb-2">
                <span class="text-lg font-bold text-yellow-700">{{ mediumCount }}</span>
              </div>
              <p class="text-xs text-gray-600">Medio</p>
            </div>
            <div class="text-center">
              <div class="flex items-center justify-center w-12 h-12 rounded-full bg-red-100 mb-2">
                <span class="text-lg font-bold text-red-700">{{ hardCount }}</span>
              </div>
              <p class="text-xs text-gray-600">Dificil</p>
            </div>
          </div>
        </div>
        <!-- Search Bar -->
        <div class="mb-8">
          <div class="relative">
            <svg class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Buscar problemas por nombres o por temas..."
              class="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
        </div>

        <!-- Problems Table/Cards -->
        <div class="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
          <!-- Table Header (Desktop) -->
          <div class="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-200 font-semibold text-gray-700 text-sm">
            <div class="col-span-6">Título</div>
            <div class="col-span-2">Dificultad</div>
            <div class="col-span-3">Temas</div>
            <div class="col-span-1">Aceptación</div>
          </div>

          <!-- Problems List -->
          <div v-if="filteredProblems.length > 0" class="divide-y divide-gray-200">
            <div
              v-for="(problem, index) in filteredProblems"
              :key="problem.id || index"
              @click="$router.push(`/problem/${problem.id}`)" 
              class="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-0 px-4 md:px-6 py-6 hover:bg-blue-50 transition-colors duration-200 cursor-pointer group"
            >
              <div class="md:col-span-6 flex gap-4">
                <span class="text-gray-400 font-semibold hidden md:inline">
                  {{ String(index + 1).padStart(3, '0') }}
                </span>
                <div>
                  <h3 class="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {{ problem.title }}
                  </h3>
                  <p class="text-sm text-gray-600 mt-1 md:hidden">{{ problem.category }}</p>
                </div>
              </div>

              <!-- Difficulty -->
              <div class="md:col-span-2 flex items-center">
                <span
                  :class="[
                    'px-3 py-1 rounded-full text-xs font-bold inline-block',
                    {
                      'bg-green-100 text-green-800': problem.difficulty === 'Easy',
                      'bg-yellow-100 text-yellow-800': problem.difficulty === 'Medium',
                      'bg-red-100 text-red-800': problem.difficulty === 'Hard',
                    },
                  ]"
                >
                  {{ problem.difficulty }}
                </span>
              </div>

              <!-- Tags -->
              <div class="md:col-span-3 flex flex-wrap gap-2">
                <span v-for="tag in problem.tags.slice(0, 2)" :key="tag" class="px-2 py-1 text-xs bg-blue-50 text-blue-700 rounded border border-blue-200">
                  {{ tag }}
                </span>
                <span v-if="problem.tags.length > 2" class="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                  +{{ problem.tags.length - 2 }}
                </span>
              </div>

              <!-- Acceptance Rate -->
              <div class="md:col-span-1 flex items-center text-sm text-gray-600">
                <span class="hidden md:inline">{{ problem.acceptance }}%</span>
                <span class="md:hidden text-xs">Aceptación: {{ problem.acceptance }}%</span>
              </div>
            </div>
          </div>

          <!-- No Results -->
          <div v-else class="px-6 py-16 text-center">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">No se encontraron ejercicios</h3>
            <p class="text-gray-600">Intenta cambiar tu búsqueda o buscar otro tema</p>
          </div>
        </div>

        <!-- Problem Stats -->
        <div class="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-600 text-sm">Total submisiones</p>
                <p class="text-2xl font-bold text-gray-900 mt-1">{{ totalSubmissions }}</p>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-600 text-sm">Promedio de dificultad</p>
                <p class="text-2xl font-bold text-gray-900 mt-1">Medio</p>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-600 text-sm">Tema más frecuente</p>
                <p class="text-2xl font-bold text-gray-900 mt-1">Arrays</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
  </div>
</template>

