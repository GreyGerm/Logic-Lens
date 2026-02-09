import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import Axios from 'axios';

const apiurl = (import.meta.env.VITE_API_URL) || 'http://localhost:3000';
const api = Axios.create({ baseURL: apiurl });

export function useRegisterForm() {
    const router = useRouter();

    // Estado reactivo que contiene todos los campos necesarios para el registro
    const formData = ref({
        email: '',
        username: '',
        password: '',
        confirmPassword: '',
    })
    // estado para el mapa
    const notification = ref({
        show: false,
        message: '',
        type: 'error' // 'exitoso' | 'error'
    });

    
    //muestra el mensaje de la notificacion
    const showMsg = (msg, type = 'error') => {
        notification.value = { show: true, message: msg, type };
        // Auto-cerrar después de 4 segundos
        setTimeout(() => { notification.value.show = false; }, 10000);
    };

    // verifica si las contraseñas coinciden
    const passwordsMatch = computed(() => {
        return formData.value.password.length > 0 && formData.value.password === formData.value.confirmPassword;
    })

    // Manejador del envío del formulario de registro
    const handleSubmit = async () => {
        //Validación de contraseñas
        if (!passwordsMatch.value) return showMsg('Las contraseñas no coinciden','error');
            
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

                showMsg('¡Registro exitoso!','exitoso');
                
                router.push(`/profile/${user.username}`);
            }
        } catch (error) {
           showMsg(error.response?.data?.message || 'Error en el servidor');
        }
    }

    return {
        formData,
        passwordsMatch, 
        handleSubmit,
        notification
    }
}