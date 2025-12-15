<script setup>
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

function handleLogout() {
  //USO DE LOGOUT
  authStore.logout()

  //MANDAR A LOGIN
  router.push('/login')
}
</script>

<template>
  <div class="dashboard">
    <div class="dashboard__header">
      <nav class="dashboard__nav">
        <RouterLink class="dashboard_link" to="/dashboard/inicio">Inicio</RouterLink>
        <RouterLink class="dashboard_link" to="/dashboard/productos">Productos</RouterLink>
        <RouterLink class="dashboard_link" to="/dashboard/users" v-if="authStore.isAdmin"
          >Usuarios</RouterLink
        >
      </nav>
      <button class="logout__button" @click="handleLogout">Cerrar Sesion</button>
    </div>

    <main>
      <RouterView></RouterView>
    </main>
  </div>
</template>

<style>
.dashboard {
  display: flex;
  flex-flow: column nowrap;
  justify-content: flex-start;
  align-items: center;
  min-height: 100dvh;
}
.dashboard__header {
  display: flex;
  flex-flow: row nowrap;
  justify-content: space-around;
  align-items: center;
  gap: 20px;
  background-color: rgb(68, 127, 255);
  width: 100%;
  height: 100px;
  padding: 20px;
}
.dashboard_link {
  text-decoration: none;
  color: white;
  font-weight: bold;
  font-size: 25px;
  padding: 10px;
  border-right: 1px solid white;
}
.dashboard_link:last-child {
  border-right: none;
}
.dashboard_link:hover {
  color: orange;
  transition: all ease-in 0.3s;
}
main {
  width: 100%;
}
.logout__button {
  background-color: white;
  font-size: 20px;
  border: none;
  border-radius: 20px;
  padding: 15px;
  cursor: pointer;
  color: rgb(49, 87, 255);
  font-weight: bold;
}
.logout__button:hover {
  transform: scale(1.03);
  transition: all ease-in 0.3s;
}
</style>
