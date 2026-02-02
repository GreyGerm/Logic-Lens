<script setup>
  import { useProblemData } from '@/utils/problem-data';

  // Extraemos los datos del composable
  const { 
    problems, 
    searchQuery, 
    filteredProblems, 
    easyCount, 
    mediumCount, 
    hardCount,
  } = useProblemData();
</script>

<template>
  <div class="min-h-full bg-linear-to-br from-slate-50 to-gray-100">
    
    <section class="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div class="mx-auto max-w-7xl px-4 md:px-6 lg:px-8 py-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">Lista de problemas</h1>
            <div class="mt-2 flex gap-2">
              <span class="px-2 py-0.5 text-[10px] bg-black text-green-500 rounded">Total: {{ problems?.length || 0 }}</span>
              <span class="px-2 py-0.5 text-[10px] bg-black text-blue-400 rounded">Filtrados: {{ filteredProblems?.length || 0 }}</span>
            </div>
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

    <section class="py-12 px-4 md:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        
        <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div class="space-y-2">
            <p class="text-sm text-gray-600">Problemas totales</p>
            <p class="text-3xl font-bold text-gray-900">{{ problems?.length || 0 }}</p>
          </div>
          <div class="flex gap-4">
            <div v-for="(count, label) in { facil: easyCount, medio: mediumCount, dificil: hardCount }" :key="label" class="text-center">
              <div :class="[
                'flex items-center justify-center w-12 h-12 rounded-full mb-2 font-bold',
                label === 'facil' ? 'bg-green-100 text-green-700' : 
                label === 'medio' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
              ]">
                {{ count }}
              </div>
              <p class="text-xs text-gray-600">{{ label }}</p>
            </div>
          </div>
        </div>

        <div class="mb-8">
          <div class="relative">
            <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Buscar por título o etiquetas..."
              class="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white outline-none"
            />
          </div>
        </div>

        <div class="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
          <div class="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b font-semibold text-gray-700 text-sm">
            <div class="col-span-6">Título</div>
            <div class="col-span-2">Dificultad</div>
            <div class="col-span-3">Temas</div>
            <div class="col-span-1 text-right">Aceptación</div>
          </div>

          <div v-if="filteredProblems && filteredProblems.length > 0" class="divide-y divide-gray-200">
            <div
              v-for="(problem, index) in filteredProblems"
              :key="problem.id || index"
              @click="$router.push(`/problem/${problem.id}`)" 
              class="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-0 px-4 md:px-6 py-6 hover:bg-blue-50 transition-colors cursor-pointer group"
            >
              <div class="md:col-span-6 flex gap-4">
                <span class="text-gray-400 font-mono hidden md:inline">
                  {{ String(index + 1).padStart(3, '0') }}
                </span>
                <div>
                  <h3 class="font-semibold text-gray-900 group-hover:text-blue-600">{{ problem.title }}</h3>
                  <p class="text-xs text-gray-500 md:hidden mt-1">{{ problem.tags?.join(', ') }}</p>
                </div>
              </div>

              <div class="md:col-span-2 flex items-center">
                <span :class="[
                  'px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider',
                  ['easy', 'facil'].includes(problem.difficulty?.toLowerCase()) ? 'bg-green-100 text-green-800' :
                  ['medium', 'medio'].includes(problem.difficulty?.toLowerCase()) ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                ]">
                  {{ problem.difficulty }}
                </span>
              </div>

              <div class="md:col-span-3 flex flex-wrap gap-2 items-center">
                <template v-if="problem.tags && problem.tags.length">
                  <span v-for="tag in problem.tags.slice(0, 2)" :key="tag" class="px-2 py-0.5 text-[11px] bg-blue-50 text-blue-700 rounded border border-blue-100">
                    {{ tag }}
                  </span>
                  <span v-if="problem.tags.length > 2" class="text-[10px] text-gray-400">
                    +{{ problem.tags.length - 2 }}
                  </span>
                </template>
              </div>

              <div class="md:col-span-1 flex items-center md:justify-end text-sm text-gray-600 font-medium">
                {{ problem.acceptance }}%
              </div>
            </div>
          </div>

          <div v-else class="px-6 py-20 text-center">
            <div class="text-gray-400 mb-4 text-5xl">🔍</div>
            <h3 class="text-lg font-semibold text-gray-900">No hay datos para mostrar</h3>
            <p class="text-gray-500">Si el backend está corriendo, revisa la consola del navegador.</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>