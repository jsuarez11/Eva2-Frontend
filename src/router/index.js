import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '@/views/LoginView.vue'
import { useAuthStore } from '@/stores/auth'
import RegistroVIew from '@/views/RegistroVIew.vue'
import DashboardLayout from '@/layout/DashboardLayout.vue'
import CatApiView from '@/views/CatApiView.vue'
import ProductosView from '@/views/ProductosView.vue'
import UsersView from '@/views/UsersView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/registro',
      name: 'registro',
      component: RegistroVIew,
    },
    {
      path: '/dashboard',
      component: DashboardLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: 'inicio',
          name: 'inicio',
          component: CatApiView,
        },
        {
          path: 'productos',
          name: 'productos',
          component: ProductosView,
        },
        {
          path: 'users',
          name: 'users',
          component: UsersView,
        },
      ],
    },
    { path: '/', redirect: '/login' },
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
    next({ name: 'inicio' })
  }

  //CUALQUIER OTRO CASO
  else {
    next()
  }
})

export default router
