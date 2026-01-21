import { ref } from 'vue'
import { useRouter } from 'vue-router'
import Axios from 'axios'

const api = Axios.create({
    baseURL: import.meta.env.VITE_API_URL
})

export function useLoginForm(){
    const router = useRouter()
    const formData = ref({
        username: '', //email o username
        password: '',
        rememberMe: false,
    })

    const handleSubmit = async ()=>{
        try{
            const response = await api.post('/auth/login',{
                username: formData.value.username,
                password: formData.value.password
            });

            const {token, user} = response.data;

            localStorage.setItem('user_token',token);
            localStorage.setItem('user_data', JSON.stringify(user));

            await router.push('/profile');
            window.location.reload();
        }
        catch (err){
            console.error(err);
            alert(err.response?.data?.message || 'Error al iniciar sesión');
        }
    }
    return {formData, handleSubmit}
}

