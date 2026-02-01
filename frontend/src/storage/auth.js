import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(
    JSON.parse(localStorage.getItem('user_data')) ||
    JSON.parse(sessionStorage.getItem('user_data')) ||
    null
  );

  const token = ref(
    localStorage.getItem('user_token') || 
    sessionStorage.getItem('user_token') || 
    null
  );

  function login(userData, userToken, rememberMe = false) {
    user.value = userData;
    token.value = userToken;

    if(rememberMe){
      localStorage.setItem('user_data', JSON.stringify(userData));
      localStorage.setItem('user_token', userToken);
    } else{
      sessionStorage.setItem('user_data', JSON.stringify(userData));
      sessionStorage.setItem('user_token', userToken);
    }
  }

  function logout() {
    user.value = null;
    token.value = null;
    localStorage.removeItem('user_data');
    localStorage.removeItem('user_token');
    sessionStorage.removeItem('user_data');
    sessionStorage.removeItem('user_token');
  }

  return { user, token, login, logout }
})