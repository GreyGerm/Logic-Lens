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
              <div class="flex justify-center gap-4 mt-4">
                <a v-if="user.github_url" 
                  :href="user.github_url" target="_blank" class="text-slate-400 hover:text-indigo-600">
                  <i class="fab fa-github text-xl"></i>
                </a>

                <a v-if="user.twitter_url" 
                  :href="user.twitter_url" target="_blank" class="text-slate-400 hover:text-sky-400">
                  <i class="fab fa-twitter text-xl"></i>
                </a>

                <a v-if="user.sitio_web" 
                  :href="user.sitio_web" target="_blank" class="text-slate-400 hover:text-emerald-500">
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
              <div v-for="sub in submissions" :key="sub.id" 
                   class="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-indigo-300 transition-all cursor-default">
                <div class="flex items-center gap-4">
                  <div :class="[
                    'w-10 h-10 rounded-lg flex items-center justify-center font-black text-sm',
                    sub.points_awarded > 0 ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
                  ]">
                    {{ sub.points_awarded > 0 ? '✓' : '✕' }}
                  </div>
                  <div>
                    <h4 class="font-bold text-slate-700">{{ sub.challenge_title }}</h4>
                    <p class="text-[10px] text-slate-400 font-bold uppercase">{{ sub.language }} • {{ new Date(sub.created_at).toLocaleDateString() }}</p>
                  </div>
                </div>
                <div class="text-right font-black text-sm">
                  <span v-if="sub.points_awarded > 0" class="text-emerald-600">+{{ sub.points_awarded }} XP</span>
                  <span v-else class="text-slate-300 uppercase text-[10px] italic">0 XP</span>
                </div>
              </div>
            </div>
            <div v-else class="text-center py-10 text-slate-400 italic">No hay registros de código.</div>
          </div>
        </div>
      </div>
    </main>

    <div v-if="isSettingsOpen" class="fixed inset-0 z-100 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div class="bg-white rounded-2xl w-full max-w-lg p-6 border-2 border-slate-200 shadow-2xl overflow-y-auto max-h-[90vh]">
        
        <input type="file" ref="fileInput" class="hidden" accept="image/*" @change="handleFileChange">
        
        <div class="flex flex-col items-center mb-6">
          <div 
            class="relative group cursor-pointer active:scale-95 transition-transform" 
            @click="triggerFileInput"
          >
            <img :src="previewUrl || editData.avatar_url || '/default-avatar.png'" 
                class="w-24 h-24 rounded-2xl object-cover border-4 border-slate-100 group-hover:opacity-75 transition-all">
            <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <svg class="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke-width="2"/>
              </svg>
            </div>
          </div>
          <p class="text-[10px] font-bold text-indigo-500 mt-2 uppercase tracking-wider">Cambiar Foto</p>
        </div>

        <form @submit.prevent="handleUpdate" class="space-y-4">
          <div>
            <label class="text-[10px] font-bold text-slate-400 uppercase">Biografía</label>
            <textarea v-model="editData.bio" class="w-full p-2.5 bg-slate-50 border-2 border-slate-200 rounded-xl text-sm h-20 focus:border-indigo-500 focus:ring-0 transition-colors outline-none"></textarea>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <input v-model="editData.github_url" placeholder="GitHub URL" class="p-2.5 bg-slate-50 border-2 border-slate-200 rounded-xl text-xs focus:border-indigo-500 outline-none transition-colors">
            <input v-model="editData.twitter_url" placeholder="Twitter URL" class="p-2.5 bg-slate-50 border-2 border-slate-200 rounded-xl text-xs focus:border-indigo-500 outline-none transition-colors">
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <input v-model="editData.sitio_web" placeholder="Sitio Web" class="p-2.5 bg-slate-50 border-2 border-slate-200 rounded-xl text-xs focus:border-indigo-500 outline-none transition-colors">
            <input v-model="editData.pais" placeholder="País" class="p-2.5 bg-slate-50 border-2 border-slate-200 rounded-xl text-xs focus:border-indigo-500 outline-none transition-colors">
          </div>

          <div class="flex gap-3 pt-4">
            <button 
              type="button" 
              @click="isSettingsOpen = false" 
              class="flex-1 py-3 text-sm font-bold text-slate-500 bg-slate-100 rounded-xl hover:bg-slate-200 active:scale-95 transition-all cursor-pointer"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              class="flex-1 py-3 text-sm font-bold bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 active:scale-95 active:shadow-inner transition-all shadow-md shadow-indigo-200 cursor-pointer"
            >
              Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/storage/auth'
import { useProfile } from '@/utils/userProfile'

const route = useRoute()
const authStore = useAuthStore()
const { user, submissions, isLoading, isSettingsOpen, fetchProfileData } = useProfile()

const fileInput = ref(null)
const selectedFile = ref(null)
const previewUrl = ref(null)

const editData = ref({
  bio: '',
  github_url: '',
  twitter_url: '',
  sitio_web: '',
  pais: '',
  avatar_url: ''
})

// Corregimos isOwner comparando contra el store
const isOwner = computed(() => {
  const sessionUser = authStore.user?.username || authStore.user?.nombre_usuario || ''
  return String(sessionUser).toLowerCase() === String(route.params.username).toLowerCase()
})
const triggerFileInput = () => {
  if (fileInput.value) fileInput.value.click()
}

watch(isSettingsOpen, (open) => {
  if (open && user.value) {
    editData.value = {
      bio: user.value.bio || '',
      github_url: user.value.github_url || '',
      twitter_url: user.value.twitter_url || '',
      sitio_web: user.value.sitio_web || '',
      pais: user.value.pais || '',
      avatar_url: user.value.avatarUrl || ''
    }
    previewUrl.value = null
    selectedFile.value = null
  }
})

const handleFileChange = (event) => {
  const file = event.target.files[0]
  if (file) {
    selectedFile.value = file
    previewUrl.value = URL.createObjectURL(file)
  }
}

const handleUpdate = async () => {
  const token = localStorage.getItem('user_token') || sessionStorage.getItem('user_token')
  const formData = new FormData()
  
  formData.append('bio', editData.value.bio || '')
  formData.append('github_url', editData.value.github_url || '')
  formData.append('twitter_url', editData.value.twitter_url || '')
  formData.append('sitio_web', editData.value.sitio_web || '')
  formData.append('pais', editData.value.pais || '')
  
  if (selectedFile.value) {
    formData.append('avatar', selectedFile.value)
  }

  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/profile/update`, {
      method: 'PUT',
      headers: { 'Authorization': `Bearer ${token}` },
      body: formData
    })

    const data = await response.json()
    console.log("Respuesta del servidor:", data)
    
    if (response.ok) {
      isSettingsOpen.value = false
      await fetchProfileData(route.params.username)
    }
  } catch{
    // Error silencioso para ESLint
  }
}

onMounted(() => fetchProfileData(route.params.username))
</script>