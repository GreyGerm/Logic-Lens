import { ref } from 'vue'
import axios from 'axios'

// Función auxiliar para limpiar y formatear la URL del avatar
const resolveAvatarUrl = (userData) => {
  const serverUrl = import.meta.env.VITE_API_URL.replace('/api', '');
  const rawPath = userData.avatarUrl || userData.avatar_url || (userData.perfil && userData.perfil.avatar_url);

  if (!rawPath) {
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.username || 'anon'}`;
  }

  if (rawPath.startsWith('data:image')) {
    return rawPath;
  }

  // Normalizamos la ruta eliminando prefijos de carpeta local del servidor
  const cleanPath = rawPath.replace(/^\.\/public/, '').replace(/^public/, '');
  const formattedPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;

  return `${serverUrl}${formattedPath}`;
};

//exportamos la funcion de useProfile para mostrar el perfil
export function useProfile() {
  //constantes para revisar los estados en el perfil
  const user = ref(null);
  const submissions = ref([]);
  const isLoading = ref(false);

  const fetchProfileData = async (username) => {
    if (!username) return;
    isLoading.value = true;

    try {
      const [profileRes, subsRes] = await Promise.allSettled([
        axios.get(`${import.meta.env.VITE_API_URL}/profile/${username}`),
        axios.get(`${import.meta.env.VITE_API_URL}/profile/${username}/submissions`)
      ]);

      if (profileRes.status === 'fulfilled') {
        const data = profileRes.value.data;
        user.value = {
          ...data,
          avatarUrl: resolveAvatarUrl(data), // Usamos la función limpia
          totalXP: 0
        };
      }

      if (subsRes.status === 'fulfilled') {
        submissions.value = subsRes.value.data;
        // El cálculo de XP queda encapsulado aquí
        user.value.totalXP = submissions.value.reduce(
          (acc, sub) => acc + parseInt(sub.points_awarded || 0), 0
        );
      }
    } catch (error) {
      console.error("Error crítico en el perfil:", error);
    } finally {
      isLoading.value = false;
    }
  };

  return { user, submissions, isLoading, fetchProfileData };
};
