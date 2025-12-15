<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import authService from '@/service/authService'
import { useToast } from 'vue-toast-notification'

const toast = useToast()

const authStore = useAuthStore()
const router = useRouter()
const nombre = ref('')
const apellido = ref('')
const username = ref('')
const password = ref('')
const confirmPassword = ref('')
const error = ref('')
const isLoading = ref(false)

async function handleRegister() {
  try {
    //VALIDAR PASSWORDS IGUALES
    if (password.value !== confirmPassword.value) {
      error.value = 'Las contraseñas no coinciden'
      toast.error(error.value, { position: 'top-right' })
      return
    }

    //CAMBIAR LOADING A TRUE
    isLoading.value = true

    //CREAR PAYLOAD DE CREACION USUARIO
    const datosUsuario = {
      name: nombre.value,
      apellido: apellido.value,
      username: username.value,
      password: password.value,
    }

    //LLAMADA A API
    const response = await authService.register(datosUsuario)

    //GUARDAR USUARIO
    authStore.user = response.data

    //MANDAR A HOME
    router.push('/login')
    toast.success('Usuario registrado correctamente', { position: 'top-right' })
  } catch (err) {
    //MOSTRAR ERROR
    error.value = err
    toast.error('Error en el registro: ' + err, { position: 'top-right' })
  } finally {
    isLoading.value = false
  }
}

//FUNCION PARA ENVIAR A LOGIN
const handlePrev = () => {
  router.push('/login')
}
</script>

<template>
  <article class="container">
    <div class="register">
      <button @click="handlePrev" class="button_prev"><-</button>
      <h1>Registrate</h1>
      <form @submit.prevent="handleRegister">
        <div>
          <label for="nombre"> Nombre: </label>
          <input
            v-model="nombre"
            type="text"
            name="nombre"
            id="nombre"
            placeholder="Ingrese el nombre aquí"
            required
          />
        </div>

        <div>
          <label for="apellido">Apellido:</label>
          <input
            v-model="apellido"
            type="text"
            name="apellido"
            id="apellido"
            placeholder="Ingrese su apellido aquí"
            required
          />
        </div>

        <div>
          <label for="username">Username:</label>
          <input
            type="text"
            name="username"
            id="username"
            v-model="username"
            placeholder="Ingrese el username aquí"
            required
          />
        </div>

        <div>
          <label for="password">Contraseña</label>
          <input
            type="password"
            name="password"
            id="password"
            v-model="password"
            placeholder="Escribe tu contraseña aquí"
            required
          />
        </div>

        <div>
          <label for="confirmPassword">Repetir Contraseña</label>
          <input
            type="password"
            id="confirmPassword"
            v-model="confirmPassword"
            placeholder="Repite tu contraseña"
            required
          />
        </div>

        <button type="submit" :disabled="isLoading">Registrarse</button>
      </form>
    </div>
  </article>
</template>

<style scoped>
.container {
  width: 100%;
  height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.register {
  display: flex;
  flex-flow: column nowrap;
  justify-content: center;
  align-items: center;
  gap: 20px;
  background-color: rgb(53, 123, 255);
  width: 100%;
  max-width: 660px;
  padding: 20px;
  height: max-content;
  border-radius: 10px;
}
h1 {
  font-size: 40px;
  color: rgb(255, 255, 255);
}
form {
  display: flex;
  flex-flow: column nowrap;
  justify-content: center;
  align-items: center;
  gap: 20px;
  width: 100%;
  max-width: 500px;
}

form div {
  display: flex;
  flex-flow: column nowrap;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  gap: 5px;
}
input {
  width: 100%;
  border: 1px solid white;
  border-radius: 10px;
  padding: 10px;
}
label {
  font-size: 20px;
  color: white;
  font-weight: bold;
}
button {
  border: none;
  padding: 15px;
  font-size: 20px;
  color: rgb(53, 123, 255);
  border-radius: 20px;
  cursor: pointer;
  font-weight: bold;
}
button:hover {
  transform: scale(1.03);
  transition: all ease 0.3s;
}
.button_prev {
  align-self: flex-start;
}
</style>
