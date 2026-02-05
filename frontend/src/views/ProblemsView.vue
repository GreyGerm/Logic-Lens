<script setup>
  import { ref, computed } from 'vue';
  import { useProblemData } from '@/utils/problem-data';

  const { 
    problems,
    searchQuery,
    error,
    filteredProblems, 
    easyCount, 
    mediumCount, 
    hardCount,
  } = useProblemData();

  // Estado para filtrar por dificultad al hacer clic en los contadores
  const selectedDifficulty = ref('all');

  // Filtro final que combina la búsqueda de texto + el clic en dificultad
  const finalFilteredProblems = computed(() => {
    const list = filteredProblems.value || [];
    if (selectedDifficulty.value === 'all') return list;
    
    return list.filter(p => {
      const diff = p.difficulty?.toLowerCase();
      if (selectedDifficulty.value === 'facil') return ['fácil', 'easy', 'facil'].includes(diff);
      if (selectedDifficulty.value === 'medio') return ['medio', 'medium'].includes(diff);
      if (selectedDifficulty.value === 'dificil') return ['difícil', 'hard', 'dificil'].includes(diff);
      return true;
    });
  });
</script>

<template>
  <div class="min-h-screen bg-slate-50 py-8 px-4 md:px-6 lg:px-8">
    <div class="mx-auto max-w-7xl">
      
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 items-end">
        
        <div class="lg:col-span-2 flex flex-wrap gap-4">
          <button 
            @click="selectedDifficulty = 'all'"
            class="flex-1 min-w-30 bg-white p-4 rounded-xl border transition-all shadow-sm hover:shadow-md"
            :class="selectedDifficulty === 'all' ? 'border-blue-500 ring-2 ring-blue-50' : 'border-gray-100'"
          >
            <p class="text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">Total</p>
            <p class="text-2xl font-bold text-gray-900">{{ problems?.length || 0 }}</p>
          </button>

          <button 
            v-for="(count, label) in { facil: easyCount, medio: mediumCount, dificil: hardCount }" 
            :key="label"
            @click="selectedDifficulty = label"
            class="flex-1 min-w-30 bg-white p-4 rounded-xl border transition-all shadow-sm hover:shadow-md"
            :class="[
              selectedDifficulty === label ? 'ring-2 ring-offset-1' : 'border-gray-100',
              label === 'facil' ? (selectedDifficulty === 'facil' ? 'border-green-500 ring-green-100' : '') :
              label === 'medio' ? (selectedDifficulty === 'medio' ? 'border-yellow-500 ring-yellow-100' : '') :
              (selectedDifficulty === 'dificil' ? 'border-red-500 ring-red-100' : '')
            ]"
          >
            <p class="text-[10px] uppercase tracking-wider font-bold text-gray-400 mb-1">{{ label }}</p>
            <p class="text-2xl font-bold" :class="[
              label === 'facil' ? 'text-green-600' : 
              label === 'medio' ? 'text-yellow-600' : 'text-red-600'
            ]">{{ count }}</p>
          </button>
        </div>

        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Buscar por título o etiquetas..."
            class="w-full pl-10 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
          <svg class="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      <div class="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div class="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b text-[11px] uppercase font-bold text-gray-400 tracking-widest">
          <div class="col-span-6">Problema</div>
          <div class="col-span-2 text-center">Dificultad</div>
          <div class="col-span-3">Temas</div>
          <div class="col-span-1 text-right">Éxito</div>
        </div>

        <div v-if="finalFilteredProblems.length > 0" class="divide-y divide-gray-100">
          <div v-if="error" class="mb-4 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 font-medium text-sm text-center">
            {{ error }}
          </div>
          <div
            v-for="(problem, index) in finalFilteredProblems"
            :key="problem.id || index"
            @click="$router.push(`/problem/${problem.id}`)" 
            class="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-0 px-6 py-5 hover:bg-slate-50 transition-colors cursor-pointer group"
          >
            <div class="md:col-span-6 flex items-center gap-4">
              <span class="text-xs font-mono text-gray-300 group-hover:text-blue-400 transition-colors">
                {{ String(index + 1).padStart(3, '0') }}
              </span>
              <div>
                <h3 class="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
                  {{ problem.title }}
                </h3>
                <div class="flex md:hidden gap-1 mt-1">
                  <span v-for="tag in problem.tags?.slice(0, 2)" :key="tag" class="text-[9px] text-gray-500 px-1 border rounded">
                    {{ tag }}
                  </span>
                </div>
              </div>
            </div>

            <div class="md:col-span-2 flex items-center justify-start md:justify-center">
              <span :class="[
                'px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter',
                ['easy', 'facil'].includes(problem.difficulty?.toLowerCase()) ? 'bg-green-50 text-green-600 border border-green-100' :
                ['medium', 'medio'].includes(problem.difficulty?.toLowerCase()) ? 'bg-yellow-50 text-yellow-600 border border-yellow-100' :
                'bg-red-50 text-red-600 border border-red-100'
              ]">
                {{ problem.difficulty }}
              </span>
            </div>

            <div class="md:col-span-3 flex flex-wrap gap-1.5 items-center">
              <span v-for="tag in problem.tags?.slice(0, 3)" :key="tag" 
                class="px-2 py-0.5 text-[10px] bg-slate-100 text-slate-600 rounded font-semibold border border-slate-200">
                {{ tag }}
              </span>
              <span v-if="problem.tags?.length > 3" class="text-[10px] text-gray-400 font-bold ml-1">
                +{{ problem.tags.length - 3 }}
              </span>
            </div>

            <div class="md:col-span-1 flex items-center md:justify-end text-sm text-gray-500 font-bold">
              {{ problem.acceptance }}%
            </div>
          </div>
        </div>

        <div v-else class="px-6 py-24 text-center">
          <h3 class="text-xl font-bold text-gray-900 mb-2">Sin resultados</h3>
          <p class="text-gray-500 max-w-xs mx-auto text-sm">
            No encontramos problemas que coincidan con tu búsqueda o el filtro seleccionado.
          </p>
          <button @click="selectedDifficulty = 'all'; searchQuery = ''" class="mt-6 text-blue-600 text-sm font-bold hover:underline">
            Restablecer todos los filtros
          </button>
        </div>
      </div>
    </div>
  </div>
</template>