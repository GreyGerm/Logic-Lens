<script setup lang="ts">
interface Theory {
  id: number;
  title: string;
  difficulty: 'Básico' | 'Intermedio' | 'Avanzado';
  category: string;
  description: string;
  mainUrl: string; // URL principal a la que irá al hacer click
}

defineProps<{
  theory: Theory
}>();

const getDifficultyStyles = (diff: Theory['difficulty']) => {
  const styles = {
    'Básico': 'text-blue-600 bg-blue-50 border-blue-100',
    'Intermedio': 'text-purple-600 bg-purple-50 border-purple-100',
    'Avanzado': 'text-emerald-600 bg-emerald-50 border-emerald-100'
  };
  return styles[diff] || 'text-slate-600 bg-slate-50 border-slate-200';
};
</script>

<template>
  <a :href="theory.mainUrl" target="_blank" 
    class="group bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-xl hover:border-blue-400 transition-all duration-300 flex flex-col h-full relative overflow-hidden decoration-none"
  >
    <div class="relative z-10 flex flex-col h-full">
      <div class="flex items-center justify-between mb-5">
        <span class="text-[10px] font-black uppercase tracking-widest text-slate-400">
          {{ theory.category }}
        </span>
        <span :class="['px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border', getDifficultyStyles(theory.difficulty)]">
          {{ theory.difficulty }}
        </span>
      </div>

      <div class="mb-4">
        <div class="flex items-start gap-3">
          <div class="mt-1 p-2 bg-slate-900 rounded-lg text-white group-hover:bg-blue-600 transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </div>
          <h3 class="text-xl font-extrabold text-slate-900 leading-tight group-hover:text-blue-600 transition-colors">
            {{ theory.title }}
          </h3>
        </div>
      </div>

      <p class="text-slate-600 text-sm leading-relaxed mb-6 grow">
        {{ theory.description }}
      </p>

      <div class="pt-4 border-t border-slate-50 mt-auto">
        <span class="text-[10px] font-medium text-blue-500 truncate block">
          {{ theory.mainUrl }}
        </span>
      </div>
    </div>
  </a>
</template>

<style scoped>
.group:hover {
  transform: translateY(-4px);
}
</style>