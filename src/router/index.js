import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import LoginView from '@/views/LoginView.vue'
import { useAuthStore } from '@/stores/auth'
import RegistroVIew from '@/views/RegistroVIew.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { requiresAuth: true },
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/registro',
      navigator: 'registro',
      component: RegistroVIew,
    },
  ],
})

router.beforeEach((to, from, next) => {
  const store = useAuthStore()

  //SI LA RUTA REQUIERE AUTH Y NO SE ESTA LOGUEADO -> LOGIN
  if (to.meta.requiresAuth && !store.isAuthenticated) {
    next('/login')
  }

  //SI ESTA LOGUEADO Y SE INTENTA IR AL LOGIN
  else if (to.path === '/login' && store.isAuthenticated) {
    next('/')
  }

  //CUALQUIER OTRO CASO
  else {
    next()
  }
})

export default router
