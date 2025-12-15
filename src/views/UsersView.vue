<script setup>
import { ref, onMounted } from 'vue'
import usersService from '@/service/usersService'
import { useToast } from 'vue-toast-notification'
import Loading from '@/components/Loading.vue'
import { useAuthStore } from '@/stores/auth'
import authService from '@/service/authService'

const authStore = useAuthStore()
const toast = useToast()

const users = ref([])
const isLoading = ref(false)
const error = ref('')

async function getUsers() {
  try {
    //BORRAR ERROR
    error.value = ''
    //ACTIVAR CARGA
    isLoading.value = true
    //FETCH DE USUARIOS
    const response = await usersService.getUsers()
    users.value = response.data.users.data
  } catch (err) {
    error.value = err
    toast.error('Error al cargar usuarios', {
      position: 'top-right',
    })
  } finally {
    isLoading.value = false
  }
}

async function changeRole(user) {
  try {
    isLoading.value = true
    const newRole = !user.isAdmin

    const response = await usersService.changeRole(user.id, {
      isAdmin: newRole,
    })

    // Actualizar el usuario en la lista local
    const updatedUser = response.data.user
    const index = users.value.findIndex((u) => u.id === user.id)
    if (index !== -1) {
      users.value[index] = updatedUser
    }

    toast.success('Rol de usuario actualizado correctamente', {
      position: 'top-right',
    })
  } catch (err) {
    console.error(err)
    toast.error('Error al actualizar el rol', {
      position: 'top-right',
    })
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  getUsers()
})
</script>

<template>
  <article v-if="authStore.isAdmin" class="users">
    <h1 class="users__title">Usuarios</h1>
    <section class="users__section">
      <div class="users__card" v-for="user in users" :key="user.id">
        <p class="users_text">Username: {{ user.username }}</p>
        <p class="users_text">Nombre: {{ user.name }} {{ user.apellido }}</p>
        <p class="users_text">Rol: {{ user.isAdmin ? 'Admin' : 'User' }}</p>
        <button
          class="users_button"
          @click="changeRole(user)"
          :disabled="isLoading || user.id === 1"
        >
          {{ user.isAdmin ? 'Hacer User' : 'Hacer Admin' }}
        </button>
      </div>
    </section>
    <Loading v-if="isLoading" />
  </article>
</template>

<style scoped>
.users {
  display: flex;
  flex-flow: column nowrap;
  justify-content: flex-start;
  align-items: flex-start;
  padding: 20px;
  gap: 15px;
}
.users__title {
  font-size: 50px;
  color: rgb(68, 127, 255);
  font-weight: bold;
}
.users__section {
  display: flex;
  flex-flow: column nowrap;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 15px;
  width: 100%;
}
.users__card {
  display: flex;
  flex-flow: row wrap;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 15px;
  background-color: rgb(68, 127, 255);
  padding: 20px;
  border-radius: 20px;
  width: 100%;
  max-width: 1200px;
}
.users_text {
  font-size: 25px;
  color: white;
  font-weight: bold;
  border-right: 2px solid white;
  padding-right: 20px;
}
.users_button {
  padding: 10px;
  font-size: 20px;
  border: none;
  border-radius: 20px;
  color: rgb(49, 87, 255);
  cursor: pointer;
  font-weight: bold;
  background-color: orange;
}
.users_button:hover:not(:disabled) {
  transform: scale(1.05);
  transition: all ease 0.5s;
}
.users_button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
</style>
