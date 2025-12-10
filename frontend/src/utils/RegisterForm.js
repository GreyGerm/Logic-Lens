import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

/**
 * Composable que gestiona el estado y la lógica para el formulario de Registro.
 */
export function useRegisterForm() {
    const router = useRouter()
    
    // Estado reactivo que contiene todos los campos necesarios para el registro
    const formData = ref({
        email: '',
        password: '',
        confirmPassword: '',
        firstName: '',
        lastName: '',
        birthday: '',
    })

    // Propiedad calculada: verifica si las contraseñas coinciden
    const passwordsMatch = computed(() => {
        return formData.value.password === formData.value.confirmPassword
    })

    // Manejador del envío del formulario de registro
    const handleSubmit = () => {
        // 1. Validación de contraseñas
        if (!passwordsMatch.value) {
            alert('Passwords do not match')
            return
        }

        // 2. Creación del objeto de usuario para simular la persistencia
        const userData = {
            email: formData.value.email,
            firstName: formData.value.firstName,
            lastName: formData.value.lastName,
            birthday: formData.value.birthday,
            isAuthenticated: true,
        }

        // 3. Simulación de almacenamiento y navegación
        localStorage.setItem('user', JSON.stringify(userData))
        alert('Registration successful!')
        router.push('/profile')
    }

    return {
        formData,
        passwordsMatch, 
        handleSubmit,
    }
}