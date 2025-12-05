<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

function handleLogout() {
  //USO DE LOGOUT
  authStore.logout()

  //MANDAR A LOGIN
  router.push('/login')
}
</script>

<template>
  <main>
    <h1>Bienvenido {{ authStore.user?.name }} {{ authStore.user?.apellido }}</h1>
    <p>Inicio de sesion exitoso</p>
    <button @click="handleLogout">Cerrar Sesión</button>
  </main>
</template>
