import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { defineStore } from 'pinia'
import authService from '@/service/authService'

export const useAuthStore = defineStore('auth', () => {
  const router = useRouter()

  //ESTADO
  //LEER TOKEN DEL LOCAL STORAGE
  const token = ref(localStorage.getItem('token') || null)
  // EL USUARIO INICIA VACÍO
  const user = ref(null)

  //GETTERS
  const isAuthenticated = computed(() => !!token.value)
  const isAdmin = computed(() => user.value?.isAdmin === 1)

  //ACCIONES
  function setToken(newToken) {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  function setUser(userData) {
    user.value = userData
  }

  async function fetchUser() {
    try {
      const response = await authService.me()
      setUser(response.data)
    } catch (error) {
      authService.logout()
      logout()
    }
  }

  function logout() {
    token.value = null
    user.value = null
    localStorage.removeItem('token')

    router.push('/login')
  }

  return {
    fetchUser,
    token,
    user,
    isAuthenticated,
    setToken,
    setUser,
    logout,
    isAdmin,
  }
})
