<script setup lang="ts">
import { ref, computed } from 'vue';
import TheorySearch from '@/components/Theory/TheorySearch.vue';
import TheoryCard from '@/components/Theory/TheoryCard.vue';

interface Theory {
  id: number;
  title: string;
  difficulty: 'Básico' | 'Intermedio' | 'Avanzado';
  category: string;
  description: string;
  mainUrl: string;
}

const searchQuery = ref('');
const selectedDifficulty = ref('Todos');

const theories = ref<Theory[]>([
  {
    id: 1,
    title: 'Listas Enlazadas (Linked Lists)',
    difficulty: 'Básico',
    category: 'Estructuras Lineales',
    description: 'Una estructura de datos lineal donde cada elemento es un objeto separado. Los elementos están conectados mediante punteros.',
    mainUrl: 'https://www.geeksforgeeks.org/dsa/linked-list-data-structure/'
  },
  {
    id: 2,
    title: 'Árbol Binario (Binary Tree)',
    difficulty: 'Intermedio',
    category: 'Estructuras Jerárquicas',
    description: 'Estructura donde cada nodo tiene como máximo dos hijos (izquierdo y derecho). Fundamental para búsquedas eficientes.',
    mainUrl: 'https://es.wikipedia.org/wiki/%C3%81rbol_binario'
  },
  {
    id: 3,
    title: 'Búsqueda Binaria (Binary Search)',
    difficulty: 'Avanzado',
    category: 'Algoritmos',
    description: 'Algoritmo eficiente para encontrar un elemento en una lista ordenada, dividiendo repetidamente el intervalo de búsqueda a la mitad.',
    mainUrl: 'https://es.khanacademy.org/computing/computer-science/algorithms/binary-search/a/binary-search'
  }
]);

const filteredData = computed(() => {
  return theories.value.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesDiff = selectedDifficulty.value === 'Todos' || t.difficulty === selectedDifficulty.value;
    return matchesSearch && matchesDiff;
  });
});
</script>

<template>
  <div class="min-h-screen bg-slate-50/50">
    <TheorySearch v-model="searchQuery" />

    <main class="max-w-7xl mx-auto py-12 px-6 lg:px-8">
      <div class="flex items-center gap-2 mb-10 overflow-x-auto pb-2">
        <button v-for="opt in ['Todos', 'Básico', 'Intermedio', 'Avanzado']" :key="opt"
          @click="selectedDifficulty = opt"
          :class="['px-5 py-2 rounded-xl text-sm font-bold transition-all border shrink-0', 
          selectedDifficulty === opt ? 'bg-slate-900 text-white border-slate-900 shadow-lg' : 'bg-white text-slate-500 border-slate-200 hover:border-blue-400']">
          {{ opt }}
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <TheoryCard 
          v-for="item in filteredData" 
          :key="item.id" 
          :theory="item" 
        />
      </div>
    </main>
  </div>
</template>