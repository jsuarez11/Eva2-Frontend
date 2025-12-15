<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import authService from '@/service/authService'

const store = useAuthStore()
const router = useRouter()
const username = ref('')
const password = ref('')
const error = ref('')
const isLoading = ref(false)

async function handleLogin() {
  try {
    //ACTIVACION CARGA
    isLoading.value = true
    error.value = ''

    //CREAR PAYLOAD DE LOGIN
    const datosUsuario = {
      username: username.value,
      password: password.value,
    }

    //USO DE SERVICE
    const response = await authService.login(datosUsuario)

    //GUARDAR TOKEN
    store.setToken(response.data.token)

    //OBTENER DATOS DE USUARIO
    const userResponse = await authService.me()
    store.setUser(userResponse.data)

    //MANDAR A HOME
    router.push({ name: 'inicio' })
  } catch (err) {
    error.value = err
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <article class="container">
    <div class="login">
      <h1>Iniciar Sesion</h1>
      <form @submit.prevent="handleLogin">
        <div>
          <label for="username"> Nombre de usuario: </label>
          <input
            v-model="username"
            type="text"
            placeholder="Ingrese aquí el nombre de usuario"
            required
          />
        </div>
        <div>
          <label for="password">Contraseña: </label>
          <input
            v-model="password"
            type="password"
            placeholder="Ingrese su contraseña aquí"
            required
          />
        </div>
        <div class="register__link">
          <p>¿No tienes cuenta?</p>
          <RouterLink to="/registro" class="link">Registrate</RouterLink>
        </div>
        <button type="submit" :disabled="isLoading">Ingresar</button>
      </form>
      <p v-if="error" class="error">
        {{ error }}
      </p>
    </div>
  </article>
</template>

<style scoped>
.container {
  width: 100%;
  min-height: 100dvh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.login {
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
.register__link {
  color: rgb(255, 255, 255);
  display: flex;
  flex-flow: row wrap;
  gap: 10px;
  width: 100%;
  justify-content: flex-start;
  font-size: 20px;
}
.link {
  color: rgb(255, 255, 255);
  text-decoration: none;
}
.link:hover {
  text-decoration: underline;
  font-weight: bold;
  transition: all ease-in 0.3s;
}
.error {
  color: red;
  font-size: 25px;
}
</style>
