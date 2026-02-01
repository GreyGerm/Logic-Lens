import { ref } from 'vue'
import Axios from 'axios'
import { useAuthStore } from '@/storage/auth'

const api = Axios.create({
    baseURL: import.meta.env.VITE_API_URL
})

export function useLoginForm(){
    const authStore = useAuthStore(); 
    const formData = ref({
        username: '', //email o username
        password: '',
        rememberMe: false,
    })

    const isLoading = ref(false)
    const authError = ref(null)

    const handleSubmit = async () => {
        authError.value = null // Limpiar errores previos
        isLoading.value = true
        try {
            const response = await api.post('/auth/login', {
                username: formData.value.username,
                password: formData.value.password
            });

            const { token, user } = response.data;
            authStore.login(user,token, formData.value.rememberMe);

            // En lugar de '/profile', vamos a '/profile/nombre_del_usuario'
            window.location.href= `/profile/${user.username}`;
            
        }
        catch (err) {
            authError.value = err.response?.data?.message || 'Credenciales incorrectas. Intenta de nuevo.';
        } finally {
            isLoading.value = false
        }
    }
    return {formData, handleSubmit, authError, isLoading}
}

