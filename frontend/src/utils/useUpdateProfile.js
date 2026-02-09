import { ref } from "vue";

export function useUpdateProfile(user, fetchProfileData, username) {
    const isSettingsOpen = ref(false);
    const isSaving = ref(false);
    const fileInput = ref(null);
    const selectedFile = ref(null);
    const previewUrl = ref(null);

    const editData = ref({
        bio: '', github_url: '', twitter_url: '', sitio_web: '', pais: '', lenguaje_preferido: 'javascript', es_privado: false, avatar_url: ''
    });

    const syncData = () => {
        if(user.value){
            editData.value = {...user.value, es_privado: !!user.value.es_privado}
            previewUrl.value = null
            selectedFile.value = null
        }
    }

    const handleUpdate = async () =>{
        isSaving.value = true
        const token = localStorage.getItem('user_token') || sessionStorage.getItem('user_token');

        const formData = new FormData();

        Object.keys(editData.value).forEach(key => {
            const value = editData.value[key];
            formData.append(key, value === null || value === undefined ? '' : value);
        });
        if (selectedFile.value) formData.append('avatar', selectedFile.value)

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/profile/update`, {
                method: 'PUT',
                headers: { 'Authorization': `Bearer ${token}` },
                body: formData
            })
            if (response.ok) {
                isSettingsOpen.value = false
                await fetchProfileData(username)
            }
        } finally {
            isSaving.value = false
        }
    }

    return { isSettingsOpen, isSaving, editData, fileInput, previewUrl, selectedFile, syncData, handleUpdate }
}
