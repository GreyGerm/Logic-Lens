import { ref, watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/storage/auth'

export function useProfileSettings(user, fetchProfileData, isSettingsOpen) {
  const route = useRoute()
  const authStore = useAuthStore()
  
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

  const isOwner = computed(() => {
    const sessionUser = authStore.user?.username || authStore.user?.nombre_usuario || ''
    return String(sessionUser).toLowerCase() === String(route.params.username).toLowerCase()
  })

  const triggerFileInput = () => {
    if (fileInput.value) fileInput.value.click()
  }

  const handleFileChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      selectedFile.value = file
      previewUrl.value = URL.createObjectURL(file)
    }
  }

  watch(isSettingsOpen, (open) => {
    if (open && user.value) {
      editData.value = {
        bio: user.value.bio || '',
        github_url: user.value.github_url || '',
        twitter_url: user.value.twitter_url || '',
        sitio_web: user.value.sitio_web || '',
        pais: user.value.pais || '',
        avatar_url: user.value.avatar_url || ''
      }
      previewUrl.value = null
      selectedFile.value = null
    }
  })

  const handleUpdate = async () => {
    const token = localStorage.getItem('user_token') || sessionStorage.getItem('user_token')
    const formData = new FormData()
    
    formData.append('bio', editData.value.bio || '')
    formData.append('github_url', editData.value.github_url || '')
    formData.append('twitter_url', editData.value.twitter_url || '')
    formData.append('sitio_web', editData.value.sitio_web || '')
    formData.append('pais', editData.value.pais || '')
    
    if (selectedFile.value) {
        formData.append('avatar', selectedFile.value);
    }

    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/profile/update`, {
        method: 'PUT',
        headers: { 
            // SOLO enviamos Authorization. 
            // NO agregues Content-Type, deja que el navegador lo ponga solo.
            'Authorization': `Bearer ${token}` 
        },
        body: formData
        });

        console.log("📡 Status recibido:", response.status);

        if (response.ok) {
        const result = await response.json();
        console.log("✅ Servidor dice:", result.message);
        isSettingsOpen.value = false;
        // Refrescar los datos usando el username actual de la URL
        await fetchProfileData(route.params.username);
        } else {
        const errorData = await response.json();
        console.error("               Servidor rechazó el PUT:", errorData);
        }
    } catch (err) {
        console.error("❌ Error de red o crash en handleUpdate:", err);
    }
    }

  return {
    editData,
    isOwner,
    fileInput,
    previewUrl,
    triggerFileInput,
    handleFileChange,
    handleUpdate
  }
}