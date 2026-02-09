<script setup>
import { onMounted, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '@/storage/auth';
import { useProfile } from '@/utils/userProfile';
import { useUpdateProfile } from '@/utils/useUpdateProfile';

const route = useRoute()
const authStore = useAuthStore()
const { user, submissions, isLoading, fetchProfileData } = useProfile();

// Extraemos selectedFile del composable para poder usarlo en handleFileChange
const {
  isSettingsOpen, isSaving, editData, fileInput, previewUrl,
  selectedFile, syncData, handleUpdate
} = useUpdateProfile(user, fetchProfileData, route.params.username)

const isOwner = computed(() => {
  const sessionUser = authStore.user?.username || authStore.user?.nombre_usuario
  return String(sessionUser).toLowerCase() === String(route.params.username).toLowerCase();
})

watch(isSettingsOpen, (open) => { if (open) syncData() })

const triggerFileInput = () => fileInput.value?.click();

const handleFileChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    // Ahora 'selectedFile' ya existe aquí porque lo trajimos de useUpdateProfile
    selectedFile.value = file;
    previewUrl.value = URL.createObjectURL(file);
  }
};

onMounted(() => fetchProfileData(route.params.username));
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-600 font-sans">

    <div class="h-24 w-full bg-[#1e293b] border-b-4 border-indigo-500 -mb-12">
    </div>

    <div v-if="isLoading" class="flex justify-center items-center h-[60vh]">
      <div class="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
    </div>

    <main v-else-if="user" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">

        <aside class="lg:col-span-4 space-y-6">
          <div class="bg-white border-2 border-slate-200 rounded-2xl p-8 shadow-sm">
            <div class="flex flex-col items-center">

              <div class="relative">
                <img
                  :src="user.avatarUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + user.username"
                  class="w-32 h-32 rounded-2xl object-cover bg-slate-100 border-2 border-slate-200"
                >
                <button
                  v-if="isOwner"
                  @click="isSettingsOpen = true"
                  class="absolute -bottom-2 -right-2 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 active:scale-90 active:bg-indigo-800 transition-all shadow-lg border-2 border-white z-30 cursor-pointer"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </button>
              </div>

              <h1 class="mt-4 text-2xl font-black text-slate-800">{{ user.username }}</h1>
              <p class="mt-4 text-slate-500 text-center text-sm italic">
                "{{ user.bio || 'Sin biografía disponible.' }}"
              </p>

              <span class="mt-1 px-2 py-0.5 bg-indigo-100 text-indigo-700 text-[10px] font-bold rounded uppercase">
                {{ user.lenguaje_preferido || 'Sin lenguaje' }}
              </span>
              <div class="flex justify-center gap-4 mt-4">
                <a v-if="user.github_url"
                  :href="user.github_url" target="_blank" class="text-slate-400 hover:text-indigo-600">
                  <i class="fab fa-github text-xl"></i>
                </a>

                <a v-if="user.twitter_url"
                  :href="user.twitter_url" target="_blank" class="text-slate-400 hover:text-sky-400">
                  <i class="fab fa-twitter text-xl"></i>
                </a>

                <a v-if="user.sitio_web" :href="user.sitio_web" target="_blank" class="text-slate-400 hover:text-emerald-500">
                  <i class="fas fa-link text-xl"></i>
                </a>
              </div>

              <div class="grid grid-cols-2 gap-3 w-full mt-8 pt-6 border-t-2 border-slate-50">
                <div class="text-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <p class="text-[9px] font-bold text-slate-400 uppercase">XP</p>
                  <p class="text-xl font-black text-indigo-600">{{ user.totalXP || 0 }}</p>
                </div>
                <div class="text-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <p class="text-[9px] font-bold text-slate-400 uppercase">Retos</p>
                  <p class="text-xl font-black text-slate-700">{{ submissions.length }}</p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <div class="lg:col-span-8 space-y-6">
          <div class="bg-white border-2 border-slate-200 rounded-2xl p-8 shadow-sm">
            <h2 class="text-lg font-black text-slate-800 flex items-center gap-2 mb-6 uppercase">
              <span class="w-1.5 h-5 bg-indigo-600 rounded-full"></span>
              Historial de Actividad
            </h2>

            <div v-if="submissions.length" class="space-y-3">
              <div v-for="sub in submissions" :key="sub.id" class="group flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-indigo-400 hover:shadow-md transition-all">
                <div class="flex items-center gap-4">
                  <div :class="[
                    'w-12 h-12 rounded-xl flex items-center justify-center text-lg',
                    sub.estado === 'accepted' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
                  ]">
                    <i :class="sub.estado === 'accepted' ? 'fas fa-check-circle' : 'fas fa-times-circle'"></i>
                  </div>
                  <div>
                    <h4 class="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{{ sub.challenge_title }}</h4>
                    <div class="flex items-center gap-2 mt-1">
                      <span class="text-[10px] font-black px-2 py-0.5 rounded bg-slate-100 text-slate-500 uppercase">
                        {{ sub.language }}
                      </span>
                      <span class="text-[10px] text-slate-400 font-medium">
                        {{ new Date(sub.created_at).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' }) }}
                      </span>
                    </div>
                  </div>
                </div>
                <div class="text-right">
                  <p v-if="sub.points_awarded > 0" class="text-emerald-600 font-black">+{{ sub.points_awarded }} XP</p>
                  <p v-else class="text-slate-300 text-xs italic font-bold">REINTENTO</p>
                </div>
              </div>
            </div>
            <div v-else class="text-center py-10 text-slate-400 italic">No hay registros de código.</div>
          </div>
        </div>
      </div>
    </main>

    <div v-if="isSettingsOpen" class="fixed inset-0 z-100 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md">
      <div class="bg-white rounded-3xl w-full max-w-4xl shadow-2xl flex flex-col md:flex-row overflow-hidden p-6 border-2 border-slate-200 max-h-[90vh]">

        <div class="w-full md:w-64 bg-slate-50 p-6 border-r border-slate-200">
          <h3 class="text-xl font-black text-slate-800 mb-6">Ajustes</h3>
          <nav class="space-y-2">
            <button class="w-full text-left px-4 py-2 rounded-xl bg-indigo-600 text-white font-bold shadow-md shadow-indigo-200">
              General
            </button>
            <p class="text-[10px] uppercase font-black text-slate-400 mt-8 px-4">Cuenta</p>
            <button class="w-full text-left px-4 py-2 rounded-xl text-slate-500 hover:bg-slate-200 font-bold transition-all" @click="isSettingsOpen = false">
              Salir
            </button>
          </nav>
        </div>

        <div class="flex-1 overflow-y-auto p-8">
          <div class="flex justify-between items-start mb-8">
            <div>
              <h2 class="text-2xl font-black text-slate-800">Perfil Público</h2>
              <p class="text-slate-500 text-sm">Configura cómo te ven otros programadores.</p>
            </div>
            <button @click="isSettingsOpen = false" class="p-2 hover:bg-slate-100 rounded-full text-slate-400 transition-all cursor-pointer">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" stroke-width="2" stroke-linecap="round"/></svg>
            </button>
          </div>


        <form @submit.prevent="handleUpdate" class="space-y-8">
          <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="flex flex-col items-center">
              <div class="relative group cursor-pointer" @click="triggerFileInput">
                <img :src="previewUrl || editData.avatar_url || '/default-avatar.png'"
                      class="w-24 h-24 rounded-3xl object-cover ring-4 ring-slate-100 group-hover:brightness-75 transition-all">
                <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <i class="fas fa-camera text-white text-xl"></i>
                </div>
              </div>
              <input type="file" ref="fileInput" class="hidden" @change="handleFileChange">
            </div>
            <div class="md:col-span-2 space-y-4">
              <div>
                <label class="block text-xs font-black text-slate-400 uppercase mb-1">Sobre ti</label>
                <textarea v-model="editData.bio" rows="3" class="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-indigo-500 outline-none transition-all text-sm"></textarea>
              </div>
            </div>
          </section>

          <hr class="border-slate-100">

          <section>
            <h4 class="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <i class="fas fa-code text-indigo-500"></i> Entorno de desarrollo
            </h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="p-4 bg-indigo-50/50 rounded-2xl border-2 border-indigo-100/50">
                <label class="block text-[10px] font-black text-indigo-400 uppercase mb-2">Lenguaje Principal</label>
                <select v-model="editData.lenguaje_preferido" class="w-full bg-white border border-indigo-200 rounded-xl p-2 text-sm font-bold text-indigo-700 outline-none">
                  <option value="javascript">JavaScript</option>
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                  <option value="cpp">C++</option>
                </select>
              </div>
              <div class="p-4 bg-slate-50 rounded-2xl border-2 border-slate-100 flex items-center justify-between">
                <div>
                  <label class="block text-[10px] font-black text-slate-400 uppercase">Perfil Privado</label>
                  <p class="text-[10px] text-slate-500">Ocultar actividad pública</p>
                </div>
                <input type="checkbox" v-model="editData.es_privado" class="w-6 h-6 accent-indigo-600">
              </div>
            </div>
          </section>

          <section class="space-y-4">
              <h4 class="font-bold text-slate-800 mb-4 flex items-center gap-2">
              <i class="fas fa-share-nodes text-indigo-500"></i> Conexiones
            </h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="relative">
                <i class="fab fa-github absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                <input v-model="editData.github_url" placeholder="GitHub Username" class="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm outline-none focus:border-indigo-500">
              </div>
              <div class="relative">
                <i class="fas fa-link absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                <input v-model="editData.sitio_web" placeholder="Portafolio URL" class="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-slate-100 rounded-2xl text-sm outline-none focus:border-indigo-500">
              </div>
            </div>
          </section>

          <div class="pt-6 flex gap-4">
            <button type="submit" :disabled="isSaving" class="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50">
              {{ isSaving ? 'Guardando...' : 'Actualizar Todo' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
  </div>
</template>
