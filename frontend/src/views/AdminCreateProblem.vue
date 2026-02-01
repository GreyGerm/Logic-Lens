<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const showTemaModal = ref(false);
const activeView = ref('problema'); // 'problema' o 'teoria'
const temas = ref([]);

// Formulario de Tema Nuevo
const newTema = ref({ nombre: '', descripcion: '' });

// Formulario de Teoría (Link)
const theoryForm = ref({ id_tema: '', titulo: '', url_externa: '', orden: 1 });

const saveTema = async () => {
  try {
    const res = await axios.post('/api/admin/temas', newTema.value);
    temas.value.push(res.data);
    showTemaModal.value = false;
    newTema.value = { nombre: '', descripcion: '' };
    alert("Tema creado!");
  } catch (err) { alert("Error al crear tema" + err.message); }
};

const saveTheory = async () => {
  try {
    await axios.post('/api/admin/theory', theoryForm.value);
    alert("Enlace de teoría guardado!");
    theoryForm.value = { id_tema: '', titulo: '', url_externa: '', orden: 1 };
  } catch (err) { alert("Error al guardar teoría" + err.message); }
};

onMounted(async () => {
  const res = await axios.get('/api/admin/temas');
  temas.value = res.data;
});
</script>

<template>
  <div class="p-8 bg-slate-50 min-h-screen">
    <div class="max-w-6xl mx-auto">
      
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 class="text-3xl font-black text-slate-900 tracking-tight">Gestión de Contenido</h1>
          <div class="flex gap-4 mt-2">
            <button @click="activeView = 'problema'" :class="activeView === 'problema' ? 'text-blue-600 font-bold border-b-2 border-blue-600' : 'text-slate-400'" class="pb-1 text-sm transition-all">Problemas</button>
            <button @click="activeView = 'teoria'" :class="activeView === 'teoria' ? 'text-blue-600 font-bold border-b-2 border-blue-600' : 'text-slate-400'" class="pb-1 text-sm transition-all">Teoría (Links)</button>
          </div>
        </div>
        
        <button @click="showTemaModal = true" class="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-800 transition-all flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" /></svg>
          Nuevo Tema
        </button>
      </div>

      <div v-if="activeView === 'teoria'" class="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm max-w-2xl">
        <h2 class="text-xl font-bold text-slate-800 mb-6">Enlazar Documentación Externa</h2>
        <div class="space-y-5">
          <div>
            <label class="block text-xs font-bold text-slate-400 uppercase mb-2">Tema</label>
            <select v-model="theoryForm.id_tema" class="w-full bg-slate-50 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/10">
              <option v-for="t in temas" :key="t.id_tema" :value="t.id_tema">{{ t.nombre }}</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 uppercase mb-2">Título de la Lección</label>
            <input v-model="theoryForm.titulo" type="text" placeholder="Ej: Introducción a Grafos" class="w-full bg-slate-50 p-3 rounded-xl outline-none">
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-400 uppercase mb-2">URL del Recurso (Docs, YouTube, etc)</label>
            <input v-model="theoryForm.url_externa" type="url" placeholder="https://..." class="w-full bg-slate-50 p-3 rounded-xl outline-none border border-transparent focus:border-blue-500">
          </div>
          <button @click="saveTheory" class="w-full bg-blue-600 text-white py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-blue-700 transition-all">Guardar Recurso</button>
        </div>
      </div>

      <div v-if="activeView === 'problema'">
          </div>
    </div>

    <div v-if="showTemaModal" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
      <div class="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl">
        <h3 class="text-2xl font-black text-slate-800 mb-2">Nuevo Tema</h3>
        <p class="text-slate-500 text-sm mb-6">Categoriza tus problemas como en LeetCode.</p>
        
        <div class="space-y-4">
          <input v-model="newTema.nombre" type="text" placeholder="Nombre del tema (Ej: Arrays)" class="w-full bg-slate-50 p-4 rounded-2xl outline-none border-2 border-transparent focus:border-blue-500 transition-all font-bold">
          <textarea v-model="newTema.descripcion" placeholder="Breve descripción..." class="w-full bg-slate-50 p-4 rounded-2xl outline-none h-32 resize-none"></textarea>
          
          <div class="flex gap-3 pt-2">
            <button @click="showTemaModal = false" class="flex-1 py-3 font-bold text-slate-400 hover:bg-slate-100 rounded-2xl transition-all">Cancelar</button>
            <button @click="saveTema" class="flex-1 py-3 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">Crear Tema</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>