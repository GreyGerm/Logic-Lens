<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

// Estado de la UI
const activeTab = ref('users'); // 'users', 'content', 'create-problem'
const isLoading = ref(false);

// seccion usuarios
const users = ref([]);
const fetchUsers = async () => {
    try {
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/admin/users`);
        users.value = data;
    } catch (e) { console.error("Error fetching users " + e.message); }
};

// --- SECCIÓN CONTENIDO (TEMAS/TEORÍA) ---
const temas = ref([]);
const showTemaModal = ref(false);
const newTema = ref({ nombre: '', descripcion: '' });
const theoryForm = ref({ id_tema: '', titulo: '', url_externa: '', orden: 1 });

const saveTema = async () => {
    try {
        const res = await axios.post('/api/admin/temas', newTema.value);
        temas.value.push(res.data);
        showTemaModal.value = false;
        newTema.value = { nombre: '', descripcion: '' };
    } catch (err) { alert("Error al crear tema" + err.message); }
};

// --- SECCIÓN CREAR PROBLEMA (LEETCODE STYLE) ---
const problemForm = ref({
    titulo: '',
    descripcion: '',
    dificultad: 'fácil',
    id_tema: '',
    nombre_funcion: '',
    puntos: 10,
    testCases: [
        { entrada: '', salida_esperada: '', es_visible: true }
    ]
});

const addTestCase = () => {
    problemForm.value.testCases.push({ entrada: '', salida_esperada: '', es_visible: false });
};

const removeTestCase = (index) => {
    problemForm.value.testCases.splice(index, 1);
};

const submitProblem = async () => {
    try {
        isLoading.value = true;
        await axios.post('/api/admin/problemas-completo', problemForm.value);
        alert("¡Desafío y Test Cases creados exitosamente!");
        // Limpiar formulario
    } catch (err) {
        alert("Error: " + err.response?.data?.message || err.message);
    } finally { isLoading.value = false; }
};

onMounted(async () => {
    const res = await axios.get('/api/admin/temas');
    temas.value = res.data;
    fetchUsers();
});
</script>

<template>
    <div class="min-h-screen bg-[#f8fafc] font-sans antialiased text-slate-900">
        <nav class="fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-200 p-6 z-50 hidden lg:block">
            <div class="mb-10 px-2">
                <span class="text-xl font-black tracking-tighter text-indigo-600">LOGIC<span class="text-slate-900">LENS</span></span>
                <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Admin Panel</p>
            </div>

            <div class="space-y-2">
                <button @click="activeTab = 'users'" :class="activeTab === 'users' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-50'" class="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                    Usuarios
                </button>
                <button @click="activeTab = 'create-problem'" :class="activeTab === 'create-problem' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-50'" class="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Nuevo Desafío
                </button>
                <button @click="activeTab = 'content'" :class="activeTab === 'content' ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-50'" class="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                    Contenido & Temas
                </button>
            </div>
        </nav>

        <main class="lg:ml-64 p-4 md:p-10">
            
            <div v-if="activeTab === 'users'" class="animate-in fade-in duration-500">
                <header class="mb-8">
                    <h2 class="text-3xl font-black text-slate-900 tracking-tight">Comunidad</h2>
                    <p class="text-slate-500 text-sm">Control de acceso y moderación de cuentas.</p>
                </header>

                <div class="bg-white border border-slate-200 rounded-4xl overflow-hidden shadow-sm">
                    <table class="w-full text-left border-collapse">
                        <thead>
                            <tr class="bg-slate-50/50 border-b border-slate-100">
                                <th class="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Usuario</th>
                                <th class="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Rol</th>
                                <th class="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-slate-50">
                            <tr v-for="u in users" :key="u.uuid" class="hover:bg-slate-50/30 transition-colors">
                                <td class="px-8 py-5">
                                    <div class="flex items-center gap-4">
                                        <div class="w-10 h-10 bg-indigo-100 rounded-2xl flex items-center justify-center font-black text-indigo-600">
                                            {{ u.nombre_usuario.charAt(0) }}
                                        </div>
                                        <div>
                                            <p class="text-sm font-black text-slate-800">{{ u.nombre_usuario }}</p>
                                            <p class="text-[11px] font-medium text-slate-400">{{ u.correo }}</p>
                                        </div>
                                    </div>
                                </td>
                                <td class="px-8 py-5">
                                    <span class="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[9px] font-black uppercase">{{ u.rol }}</span>
                                </td>
                                <td class="px-8 py-5 text-right">
                                    <button class="p-2 text-slate-300 hover:text-red-500 transition-colors"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg></button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div v-if="activeTab === 'create-problem'" class="max-w-4xl animate-in slide-in-from-bottom-4 duration-500">
                <header class="mb-8 flex justify-between items-end">
                    <div>
                        <h2 class="text-3xl font-black text-slate-900 tracking-tight">Nuevo Desafío</h2>
                        <p class="text-slate-500 text-sm">Diseña retos de programación con validación automática.</p>
                    </div>
                    <button @click="submitProblem" :disabled="isLoading" class="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all">
                        {{ isLoading ? 'Publicando...' : 'Publicar Desafío' }}
                    </button>
                </header>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div class="md:col-span-2 space-y-6">
                        <div class="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-4">
                            <div>
                                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Título del Desafío</label>
                                <input v-model="problemForm.titulo" type="text" placeholder="Ej: Suma de dos números" class="w-full mt-2 bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm font-bold focus:ring-2 focus:ring-indigo-500/20 outline-none">
                            </div>
                            <div>
                                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Descripción (Markdown)</label>
                                <textarea v-model="problemForm.descripcion" rows="6" class="w-full mt-2 bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm font-medium outline-none resize-none"></textarea>
                            </div>
                        </div>

                        <div class="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                            <div class="flex justify-between items-center mb-6">
                                <h3 class="text-sm font-black text-slate-800 uppercase tracking-tight">Casos de Prueba</h3>
                                <button @click="addTestCase" class="text-indigo-600 font-bold text-xs hover:underline">+ Añadir Caso</button>
                            </div>
                            
                            <div class="space-y-4">
                                <div v-for="(tc, index) in problemForm.testCases" :key="index" class="p-6 bg-slate-50 rounded-3xl relative group">
                                    <button @click="removeTestCase(index)" class="absolute top-4 right-4 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all">
                                        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" /></svg>
                                    </button>
                                    <div class="grid grid-cols-2 gap-4">
                                        <div>
                                            <label class="text-[9px] font-black text-slate-400 uppercase">Entrada</label>
                                            <input v-model="tc.entrada" placeholder='[2,7,11], 9' class="w-full mt-1 bg-white rounded-xl px-4 py-2 text-xs font-mono border border-slate-100 outline-none">
                                        </div>
                                        <div>
                                            <label class="text-[9px] font-black text-slate-400 uppercase">Salida Esperada</label>
                                            <input v-model="tc.salida_esperada" placeholder='[0,1]' class="w-full mt-1 bg-white rounded-xl px-4 py-2 text-xs font-mono border border-slate-100 outline-none">
                                        </div>
                                    </div>
                                    <div class="mt-3 flex items-center gap-2">
                                        <input type="checkbox" v-model="tc.es_visible" class="rounded text-indigo-600">
                                        <label class="text-[10px] font-bold text-slate-400 uppercase">Visible para el usuario</label>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="space-y-6">
                        <div class="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-6">
                            <div>
                                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tema / Categoría</label>
                                <select v-model="problemForm.id_tema" class="w-full mt-2 bg-slate-50 border-none rounded-xl px-4 py-3 text-sm font-bold outline-none">
                                    <option v-for="t in temas" :key="t.id_tema" :value="t.id_tema">{{ t.nombre }}</option>
                                </select>
                            </div>
                            <div>
                                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Dificultad</label>
                                <div class="flex gap-2 mt-2">
                                    <button v-for="d in ['fácil', 'medio', 'difícil']" :key="d" @click="problemForm.dificultad = d" :class="problemForm.dificultad === d ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-400'" class="flex-1 py-2 rounded-xl text-[10px] font-black uppercase transition-all">{{ d }}</button>
                                </div>
                            </div>
                            <div>
                                <label class="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nombre de Función</label>
                                <input v-model="problemForm.nombre_funcion" type="text" placeholder="twoSum" class="w-full mt-2 bg-slate-50 border-none rounded-xl px-4 py-3 text-sm font-mono outline-none">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div v-if="activeTab === 'content'" class="animate-in fade-in duration-500">
                <div class="flex justify-between items-center mb-8">
                    <h2 class="text-3xl font-black text-slate-900 tracking-tight">Contenido Educativo</h2>
                    <button @click="showTemaModal = true" class="bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-slate-800 transition-all">Nuevo Tema</button>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div class="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Categorías Existentes</h3>
                        <div class="space-y-3">
                            <div v-for="t in temas" :key="t.id_tema" class="p-4 bg-slate-50 rounded-2xl flex justify-between items-center">
                                <div>
                                    <p class="font-black text-slate-800">{{ t.nombre }}</p>
                                    <p class="text-[10px] text-slate-400 uppercase font-bold">{{ t.descripcion || 'Sin descripción' }}</p>
                                </div>
                                <button class="text-slate-300 hover:text-red-500"><svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                            </div>
                        </div>
                    </div>

                    <div class="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm">
                        <h3 class="text-xs font-black text-slate-400 uppercase tracking-widest mb-6">Vincular Documentación</h3>
                        <div class="space-y-4">
                            <select v-model="theoryForm.id_tema" class="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm font-bold outline-none">
                                <option value="">Selecciona un tema</option>
                                <option v-for="t in temas" :key="t.id_tema" :value="t.id_tema">{{ t.nombre }}</option>
                            </select>
                            <input v-model="theoryForm.titulo" placeholder="Título de la lección" class="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm font-bold outline-none">
                            <input v-model="theoryForm.url_externa" placeholder="URL (YouTube, MDN, Docs...)" class="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-sm font-bold outline-none">
                            <button @click="saveTheory" class="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-indigo-100">Guardar Enlace</button>
                        </div>
                    </div>
                </div>
            </div>

        </main>

        <div v-if="showTemaModal" class="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4">
            <div class="bg-white w-full max-w-md rounded-[40px] p-10 shadow-2xl animate-in zoom-in-95 duration-200">
                <h3 class="text-2xl font-black text-slate-900 tracking-tight mb-2">Crear Categoría</h3>
                <p class="text-slate-400 text-sm mb-8 font-medium">Define un nuevo eje temático para los problemas.</p>
                <div class="space-y-4">
                    <input v-model="newTema.nombre" placeholder="Nombre (Ej: Dynamic Programming)" class="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-500/20">
                    <textarea v-model="newTema.descripcion" placeholder="¿De qué trata este tema?" class="w-full bg-slate-50 border-none rounded-2xl px-6 py-4 text-sm font-medium outline-none h-32 resize-none"></textarea>
                    <div class="flex gap-3 pt-4">
                        <button @click="showTemaModal = false" class="flex-1 py-4 text-slate-400 font-bold text-xs uppercase tracking-widest hover:bg-slate-50 rounded-2xl transition-all">Cancelar</button>
                        <button @click="saveTema" class="flex-1 bg-slate-900 text-white py-4 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">Crear Tema</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.animate-in {
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
</style>