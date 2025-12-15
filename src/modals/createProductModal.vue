<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'
import productService from '@/service/productService'

const authStore = useAuthStore()
const name = ref('')
const price = ref(0)
const description = ref('')
const miModal = ref(null)
const image = ref(null)
const error = ref('')
const emit = defineEmits(['productoCreado'])
const isLoading = ref(false)
const fileInput = ref(null)

function abrirModal() {
  miModal.value.showModal()
}

function cerrarModal() {
  miModal.value.close()
}

const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    image.value = file
  }
}

function resetForm() {
  name.value = ''
  price.value = 0
  description.value = ''
  image.value = null
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

async function handleSubmit() {
  try {
    //RESETEAR ERROR
    error.value = ''

    //ACTIVAR CARGA
    isLoading.value = true

    //CREAR FORMDATA
    const formData = new FormData()
    formData.append('name', name.value)
    formData.append('price', price.value)
    formData.append('description', description.value)
    formData.append('image', image.value)

    //LLAMAR A SERVICE
    await productService.crearProducto(formData)
    cerrarModal()
    resetForm()
    emit('productoCreado')
  } catch (err) {
    error.value = err
  } finally {
    isLoading.value = false
  }
}

defineExpose({ abrirModal, cerrarModal })
</script>

<template>
  <dialog ref="miModal" class="modal">
    <button class="modal__close" @click="cerrarModal">x</button>
    <h2 class="modal__title">Crear Nuevo Producto</h2>
    <form class="modal__form" method="dialog">
      <div class="modal__group">
        <label for="name" class="modal__label">Nombre</label>
        <input type="text" name="name" id="name" v-model="name" required class="modal__input" />
      </div>
      <div class="modal__group">
        <label for="price" class="modal__label">Precio</label>
        <input
          type="number"
          name="price"
          id="price"
          v-model="price"
          required
          class="modal__input"
        />
      </div>
      <div class="modal__group">
        <label for="description" class="modal__label">Descripcion</label>
        <textarea
          name="description"
          id="description"
          v-model="description"
          class="modal__text"
          required
        ></textarea>
      </div>
      <div class="modal__group">
        <label for="image" class="modal__label">Imagen</label>
        <input
          type="file"
          ref="fileInput"
          name="image"
          id="image"
          @change="handleFileUpload"
          required
          class="modal__input"
        />
      </div>

      <button
        class="modal__button"
        value="default"
        @click.prevent="handleSubmit"
        :disabled="isLoading"
      >
        {{ isLoading ? 'Cargando...' : 'Guardar' }}
      </button>
    </form>
    <p v-if="error">Error: {{ error }}</p>
  </dialog>
</template>

<style scoped>
@import '@/assets/modal.css';
</style>
