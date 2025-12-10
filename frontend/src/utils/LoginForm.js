import { ref } from 'vue'
import { useRouter } from 'vue-router'

/**
 * Composable que gestiona el estado y la lógica para el formulario de Login.
 */
export function useLoginForm() {
    const router = useRouter()
    
    // Estado reactivo con solo los campos necesarios para el login
    const formData = ref({
        email: '',
        password: '',
        rememberMe: false,
    })

    // Manejador del envío del formulario de login
    const handleSubmit = () => {
        // 1. Simulación de verificación de credenciales (Aquí iría la llamada a la API)
        // Por simplicidad, asumimos éxito.

        // 2. Creación del objeto de usuario
        const userData = {
            email: formData.value.email,
            // Los campos de registro no se usan aquí
            isAuthenticated: true, 
        }

        // 3. Simulación de almacenamiento y navegación
        localStorage.setItem('user', JSON.stringify(userData))
        alert('Login successful!')
        router.push('/profile')
    }

    return {
        formData,
        handleSubmit,
    }
}