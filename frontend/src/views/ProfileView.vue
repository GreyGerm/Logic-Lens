<template>
  <div class="min-h-screen bg-[#f8fafc] text-slate-900 font-sans antialiased">
    
    <div v-if="isLoading" class="flex flex-col items-center justify-center min-h-screen">
        <div class="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p class="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Cargando perfil...</p>
    </div>

    <div v-else-if="user" class="max-w-6xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      <aside class="lg:col-span-4 space-y-6">
        <div class="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
          <img :src="user.avatarUrl || '/default-avatar.png'" 
               class="w-full aspect-square rounded-2xl object-cover bg-slate-50 border border-slate-100 mb-6">
          
          <div class="px-2">
            <h1 class="text-3xl font-black text-slate-800 tracking-tighter">{{ user.username }}</h1>
            <p class="text-slate-600 text-sm my-4 italic">{{ user.bio || 'Sin biografía.' }}</p>
            
            <button v-if="isOwner" @click="openSettings" 
                    class="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all mb-6">
              Configuración de cuenta
            </button>

            <div class="flex gap-3 mb-6">
              <a v-if="user.github_url" :href="user.github_url" target="_blank" class="p-2 bg-slate-50 rounded-lg hover:bg-slate-100 text-slate-600">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              </a>
              <a v-if="user.twitter_url" :href="user.twitter_url" target="_blank" class="p-2 bg-slate-50 rounded-lg hover:bg-slate-100 text-slate-600">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
              </a>
            </div>

            <div class="space-y-3 pt-6 border-t border-slate-50">
              <div class="flex justify-between text-[10px] font-black uppercase text-slate-400">
                <span>Nacionalidad</span>
                <span class="text-slate-700 font-bold">{{ user.pais || 'No especificado' }}</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main class="lg:col-span-8 space-y-6">
        <section class="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
          <h3 class="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-8">Información General</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="p-4 bg-slate-50 rounded-2xl">
              <p class="text-[9px] font-black text-slate-400 uppercase mb-1">Puntos Acumulados</p>
              <p class="text-2xl font-black text-indigo-600">{{ user.puntos || 0 }}</p>
            </div>
          </div>
        </section>
      </main>
    </div>

    <div v-if="isSettingsOpen" class="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
      <div class="bg-white w-full max-w-xl rounded-[40px] p-10 shadow-2xl overflow-y-auto max-h-[90vh]">
        <h2 class="text-2xl font-black text-slate-800 uppercase tracking-tighter mb-8 text-center">Configurar Perfil</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="md:col-span-2 flex flex-col items-center gap-4 bg-slate-50 p-6 rounded-3xl border border-dashed border-slate-200">
            <img :src="tempAvatar || editUser.avatarUrl || '/default-avatar.png'" class="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg">
            <label class="cursor-pointer bg-white px-4 py-2 rounded-xl text-[10px] font-black uppercase shadow-sm border border-slate-100">
              Subir nueva foto
              <input type="file" @change="handleFileUpload" class="hidden">
            </label>
          </div>

          <div class="space-y-4">
            <div>
              <label class="text-[9px] font-black text-slate-400 uppercase ml-1">Nombre de Usuario</label>
              <input v-model="editUser.username" type="text" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-500 font-bold">
            </div>
            
            <div>
              <label class="text-[9px] font-black text-slate-400 uppercase ml-1">Nacionalidad</label>
              <select v-model="editUser.pais" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-500 font-bold">
                <option value="">Selecciona tu país</option>
                <option value="Argentina">🇦🇷 Argentina</option>
                <option value="Chile">🇨🇱 Chile</option>
                <option value="Colombia">🇨🇴 Colombia</option>
                <option value="España">🇪🇸 España</option>
                <option value="México">🇲🇽 México</option>
                <option value="Venezuela">🇻🇪 Venezuela</option>
                <option value="Otros">🌍 Otros</option>
              </select>
            </div>
          </div>

          <div class="space-y-4">
            <div>
              <label class="text-[9px] font-black text-slate-400 uppercase ml-1">Biografía</label>
              <textarea v-model="editUser.bio" rows="4" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm outline-none focus:border-indigo-500 resize-none font-medium"></textarea>
            </div>
          </div>

          <div class="md:col-span-2 flex gap-3 pt-4">
            <button @click="saveSettings" :disabled="isSaving" class="flex-1 bg-indigo-600 text-white font-black py-4 rounded-2xl text-xs uppercase tracking-widest hover:bg-indigo-700 disabled:opacity-50">
              {{ isSaving ? 'Guardando...' : 'Guardar Cambios' }}
            </button>
            <button @click="isSettingsOpen = false" class="flex-1 bg-slate-100 text-slate-500 font-black py-4 rounded-2xl text-xs uppercase tracking-widest">Cerrar</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const router = useRouter()

const isLoading = ref(true)
const isSaving = ref(false)
const isSettingsOpen = ref(false)

// 1. Definimos la estructura inicial para evitar errores de TypeScript
const defaultUserData = {
    username: '',
    avatarUrl: '',
    bio: '',
    pais: '',
    github_url: '',
    twitter_url: '',
    website_url: '',
    puntos: 0
}

const user = ref({ ...defaultUserData })

// 2. Inicializamos editUser con la misma estructura en lugar de {}
const editUser = ref({ ...defaultUserData })
const tempAvatar = ref(null)

const isOwner = computed(() => {
  try {
    const session = JSON.parse(localStorage.getItem('user_data') || '{}')
    return route.params.username === session.username
  } catch {
    return false
  }
})

const fetchProfile = async () => {
  if (!route.params.username) return
  
  try {
    isLoading.value = true
    const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/profile/${route.params.username}`)
    user.value = data
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("Error al cargar perfil:", error)
  } finally {
    isLoading.value = false
  }
}

const openSettings = () => {
  // Clonamos los datos actuales de forma segura
  editUser.value = { ...user.value }
  isSettingsOpen.value = true
}

const handleFileUpload = (event) => {
  const file = event.target.files?.[0]
  if (file) {
    if (file.size > 2 * 1024 * 1024) {
      alert("La imagen es demasiado grande (máx 2MB)")
      return
    }
    const reader = new FileReader()
    reader.onload = (e) => { 
        if (e.target?.result) tempAvatar.value = e.target.result 
    }
    reader.readAsDataURL(file)
  }
}

const saveSettings = async () => {
  try {
    const token = localStorage.getItem('user_token')
    if (!token) return alert("Sesión expirada")

    isSaving.value = true
    
    // Creamos el payload asegurando que no falten propiedades
    const payload = {
      ...editUser.value,
      avatarUrl: tempAvatar.value || editUser.value.avatarUrl
    }

    await axios.put(`${import.meta.env.VITE_API_URL}/profile/update`, payload, {
      headers: { 'Authorization': `Bearer ${token}` }
    })

    user.value = { ...payload }
    
    const session = JSON.parse(localStorage.getItem('user_data') || '{}')
    localStorage.setItem('user_data', JSON.stringify({ ...session, username: payload.username }))

    isSettingsOpen.value = false
    tempAvatar.value = null

    if (route.params.username !== payload.username) {
      router.push(`/profile/${payload.username}`)
    }
    
    alert("¡Perfil actualizado!")
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("Error al guardar:", err)
    alert(err.response?.data?.message || "Error al guardar")
  } finally {
    isSaving.value = false
  }
}

onMounted(fetchProfile)
watch(() => route.params.username, fetchProfile)
</script> 