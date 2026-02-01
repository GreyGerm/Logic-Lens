import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import Axios from 'axios';

const apiurl = (import.meta.env.VITE_API_URL) || 'http://localhost:3000';

const api = Axios.create({
    baseURL: apiurl
});

export function useRegisterForm() {
    const router = useRouter();

    // Estado reactivo que contiene todos los campos necesarios para el registro
    const formData = ref({
        email: '',
        username: '',
        password: '',
        confirmPassword: '',
    })

    // Propiedad calculada: verifica si las contraseñas coinciden
    const passwordsMatch = computed(() => {
        return formData.value.password.length > 0 && formData.value.password === formData.value.confirmPassword;
    })

    // Manejador del envío del formulario de registro
    const handleSubmit = async () => {
        //Validación de contraseñas
        if (!passwordsMatch.value) return alert('Las contraseñas no coinciden');
            
        try {
            const response = await api.post('/auth/register', {
                username: formData.value.username,
                email: formData.value.email,
                password: formData.value.password
            });

            // Validamos que la respuesta traiga los datos
            if (response.data && response.data.token) {
                const { token, user } = response.data;

                localStorage.setItem('user_token', token);
                localStorage.setItem('user_data', JSON.stringify(user));

                alert('¡Registro exitoso!');
                
                router.push(`/profile/${user.username}`);
            }
        } catch (error) {
            // Esto te dirá exactamente qué dijo el servidor
            console.error("Detalle del error:", error.response?.data);
            alert(error.response?.data?.message || 'Error en el servidor');
        }
    }

    return {
        formData,
        passwordsMatch, 
        handleSubmit,
    }
}