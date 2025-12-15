<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import catApiService from '@/service/catApiService'
import { ref, onMounted, computed } from 'vue'
import Loading from '@/components/Loading.vue'
import { useToast } from 'vue-toast-notification'

const router = useRouter()
const authStore = useAuthStore()
const toast = useToast()
const error = ref('')
const limitInput = ref('20')
const isLoading = ref(false)
const paginaActual = ref(0)
const todosLosGatos = ref([])
const gatosPorPagina = 5

async function getGato() {
  try {
    //REINICIAR ERROR
    error.value = ''

    //ACTIVAR CARGA
    isLoading.value = true

    //VOLVER A PAGINA 1
    paginaActual.value = 1

    //NUEVO LIMITE
    const nuevoLimite = limitInput.value

    //VALIDACION
    if (nuevoLimite > 100) {
      error.value = 'Sobrecarga de gatos!'
      return
    }

    //LLamo a service
    const gato = await catApiService.getCats(nuevoLimite)

    const gatoDato = gato.data

    //Reescribir variable todosLosGatos
    todosLosGatos.value = gatoDato.map((gato) => gato.url)

    // Notificar exito (opcional, pero buena UX)
    toast.success('Gatos cargados correctamente', {
      position: 'top-right',
    })
  } catch (err) {
    limitInput.value = 0
    error.value = err
    toast.error('Error al cargar gatos: ' + err, {
      position: 'top-right',
    })
  } finally {
    isLoading.value = false
  }
}

//USO DE SLICE PARA HACER PAGINACION
const gatosVisibles = computed(() => {
  const inicio = (paginaActual.value - 1) * gatosPorPagina
  const fin = inicio + gatosPorPagina

  //USO DE SLICE
  return todosLosGatos.value.slice(inicio, fin)
})

//CALCULO DE PAGINAS TOTALES
const totalPaginas = computed(() => {
  return Math.ceil(todosLosGatos.value.length / gatosPorPagina)
})

//FUNCIONES DE BOTONES
const siguientePagina = () => {
  if (paginaActual.value < totalPaginas.value) paginaActual.value++
}

const anteriorPagina = () => {
  if (paginaActual.value > 1) paginaActual.value--
}

onMounted(getGato)
</script>

<template>
  <article class="home">
    <article class="home__user">
      <h1 class="home__user__title">Bienvenido {{ authStore.user?.name }}</h1>
      <h2 class="home__user__subtitle">Cat<span>API</span></h2>
    </article>

    <article class="home__content">
      <form @submit.prevent="getGato" class="home__form">
        <label for="limitInput">Filtrar gatos por números</label>
        <input
          class="home__input"
          type="number"
          name="limitInput"
          id="limitInput"
          v-model="limitInput"
        />
        <button type="submit" :disabled="isLoading" class="home__send">
          {{ isLoading ? 'Cargando...' : 'Aplicar filtro' }}
        </button>
      </form>
      <section v-if="!error" class="home__gatos">
        <img v-for="(url, index) in gatosVisibles" :key="index" :src="url" alt="gato" width="200" />
      </section>
      <section class="home__pagination">
        <button
          class="home__button--pagination"
          @click="anteriorPagina"
          :disabled="paginaActual === 1 || isLoading"
        >
          Anterior
        </button>
        <p>Página {{ paginaActual }} de {{ totalPaginas }}</p>
        <button
          class="home__button--pagination"
          @click="siguientePagina"
          :disabled="paginaActual >= totalPaginas || isLoading"
        >
          Siguiente
        </button>
      </section>

      <p v-if="error">Error en obtener Gato: {{ error }}</p>
    </article>
    <Loading v-if="isLoading" />
  </article>
</template>

<style scoped>
.home {
  display: flex;
  flex-flow: column nowrap;
  justify-content: center;
  align-items: flex-start;
  gap: 30px;
  padding: 30px;
}
.home__user {
  display: flex;
  flex-flow: column nowrap;
  width: 100%;
  height: max-content;
}
.home__user__title {
  font-size: 40px;
  color: rgb(49, 87, 255);
}
.home__user__subtitle {
  font-size: 30px;
  color: rgb(49, 87, 255);
}
.home__user__subtitle span {
  color: orange;
}
.home__content {
  width: 100%;
  display: flex;
  flex-flow: column nowrap;
  justify-content: center;
  gap: 20px;
}
.home__form {
  width: 100%;
  display: flex;
  flex-flow: row wrap;
  justify-content: center;
  align-items: center;
  background-color: rgb(49, 87, 255);
  height: 80px;
  color: white;
  gap: 20px;
}
.home__input {
  padding: 10px;
  border-radius: 5px;
  border: none;
}
.home__send {
  padding: 10px;
  border-radius: 5px;
  border: none;
  color: rgb(49, 87, 255);
  font-weight: bold;
  cursor: pointer;
}
.home__send:hover {
  color: orange;
}
.home__gatos {
  display: flex;
  flex-flow: row wrap;
  justify-content: center;
  align-items: center;
  gap: 20px;
}
.home__gatos img {
  width: 20%;
  min-width: 300px;
  max-width: 320px;
  height: 370px;
  object-fit: cover;
}
.home__pagination {
  display: flex;
  flex-flow: row nowrap;
  justify-content: center;
  align-items: center;
  gap: 20px;
  padding: 20px;
}
.home__button--pagination {
  padding: 10px;
  border-radius: 5px;
  border: none;
  background-color: rgb(49, 87, 255);
  color: white;
  font-weight: bold;
  cursor: pointer;
  font-size: 20px;
}
.home__button--pagination:hover {
  color: orange;
}
</style>
