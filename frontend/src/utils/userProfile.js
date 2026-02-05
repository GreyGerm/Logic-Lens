import { ref } from 'vue'
import axios from 'axios'

//exportamos la funcion de useProfile para mostrar el perfil
export function useProfile() {
    //constantes para revisar los estados en el perfil
    const user = ref(null)
    const submissions = ref([])
    const isLoading = ref(true)
    const isSettingsOpen = ref(false) 
    const isSaving = ref(false)

    
    const fetchProfileData = async (username) => {
        if (!username) return
        isLoading.value = true
        try {
            const [profileRes, subsRes] = await Promise.allSettled([
                axios.get(`${import.meta.env.VITE_API_URL}/profile/${username}`),
                axios.get(`${import.meta.env.VITE_API_URL}/profile/${username}/submissions`)
            ])

            if (profileRes.status === 'fulfilled') {
                const data = profileRes.value.data
                user.value = {
                    ...data, 
                    username: data.username, 
                    avatarUrl: data.avatarUrl, 
                    totalXP: data.puntos || 0 
                }
            }

            if (subsRes.status === 'fulfilled') {
                submissions.value = subsRes.value.data
                user.value.totalXP = submissions.value.reduce((acc, sub) => acc + (sub.points_awarded || 0), 0)
            }
        } catch (error) {
            console.error("Error al cargar perfil:", error)
        } finally {
            isLoading.value = false
        }
    }

    return { user, submissions, isLoading, isSettingsOpen, isSaving, fetchProfileData }
}