<script setup>
import { ref, watch } from 'vue'
import { useAuthStore } from '@/stores/auth'
import productService from '@/service/productService'
import commentsService from '@/service/commentsService'
import favoritesService from '@/service/favoritesService'
import { useToast } from 'vue-toast-notification'
import ConfirmModal from '@/components/ConfirmModal.vue'

const authStore = useAuthStore()
const emit = defineEmits(['update'])
const error = ref('')
const isLoading = ref(false)
const prodId = ref('')
const comments = ref([])
const newComment = ref('')
const showCommentForm = ref(false)
const toast = useToast()
const isFavorite = ref(false)

const props = defineProps({
  product: {
    type: Object,
    required: true,
    default: () => ({
      id: '',
      name: '',
      price: '',
      description: '',
      url_image: '',
    }),
  },
})

watch(
  () => props.product,
  (newProduct) => {
    if (newProduct && newProduct.id) {
      prodId.value = newProduct.id
      getComments()
      checkFavoriteStatus()
    }
  },
  {
    immediate: true,
  },
)

const miModal = ref(null)
const confirmModal = ref(null)
const isEditing = ref(false)
const editData = ref({})
const newImage = ref(null)

function startEdit() {
  editData.value = { ...props.product }
  isEditing.value = true
}

function cancelEdit() {
  isEditing.value = false
  newImage.value = null
}

const handleFileUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    newImage.value = file
  }
}

function abrirModal() {
  miModal.value.showModal()
}

function cerrarModal() {
  miModal.value.close()
}

async function saveEdit() {
  try {
    isLoading.value = true
    error.value = ''

    const formData = new FormData()
    formData.append('_method', 'PUT')
    formData.append('name', editData.value.name)
    formData.append('price', editData.value.price)
    formData.append('description', editData.value.description)

    if (newImage.value) {
      formData.append('image', newImage.value)
    }

    await productService.editarProducto(formData, props.product.id)

    emit('update')
    isEditing.value = false
    cerrarModal()
    toast.success('Producto actualizado correctamente', {
      position: 'top-right',
    })
  } catch (err) {
    console.error(err)
    if (err.response && err.response.data && err.response.data.message) {
      error.value = err.response.data.message
    } else {
      error.value = 'Error al actualizar el producto'
    }
    toast.error(error.value, {
      position: 'top-right',
    })
  } finally {
    isLoading.value = false
  }
}

async function deleteProduct() {
  const confirmed = await confirmModal.value.show()
  if (!confirmed) return

  try {
    isLoading.value = true
    error.value = ''

    await productService.eliminarProducto(props.product.id)

    emit('update')
    cerrarModal()
    toast.success('Producto eliminado correctamente', {
      position: 'top-right',
    })
  } catch (err) {
    console.error(err)
    if (err.response && err.response.data && err.response.data.message) {
      error.value = err.response.data.message
    } else {
      error.value = 'Error al eliminar el producto'
    }
    toast.error(error.value, {
      position: 'top-right',
    })
  } finally {
    isLoading.value = false
  }
}

async function getComments() {
  try {
    //RESETEAR ERROR
    error.value = ''

    //INDICAR QUE SE ESTA CARGANDO
    isLoading.value = true

    //FETCH DE COMENTARIOS
    const response = await commentsService.getComments(prodId.value)
    const data = response.data.comments.data
    comments.value = data
    console.log(comments.value)
  } catch (err) {
    error.value = err
  } finally {
    isLoading.value = false
  }
}

async function submitComment() {
  if (!newComment.value.trim()) return

  try {
    isLoading.value = true
    error.value = ''

    await commentsService.postComment({
      product_id: prodId.value,
      content: newComment.value,
    })

    newComment.value = ''
    showCommentForm.value = false
    await getComments()
    toast.success('Comentario enviado', {
      position: 'top-right',
    })
  } catch (err) {
    console.error(err)
    error.value = 'Error al enviar el comentario'
    toast.error(error.value, {
      position: 'top-right',
    })
  } finally {
    isLoading.value = false
  }
}

async function checkFavoriteStatus() {
  try {
    const response = await favoritesService.getFavorites()
    const favorites = Array.isArray(response.data)
      ? response.data
      : response.data.favorites.data || []

    console.log('Mis Favoritos:', favorites)
    console.log('Producto ID actual:', prodId.value)
    isFavorite.value = favorites.some(
      (fav) => fav.product_id === prodId.value || fav.id === prodId.value,
    )
  } catch (err) {
    console.error('Error al verificar favoritos:', err)
  }
}

async function toggleFavorite() {
  try {
    isLoading.value = true
    error.value = ''

    if (isFavorite.value) {
      // ELIMINAR
      await favoritesService.deleteFavorite(prodId.value)
      isFavorite.value = false
      toast.success('Producto eliminado de favoritos', { position: 'top-right' })
    } else {
      // AGREGAR
      await favoritesService.createFavorite({ product_id: prodId.value })
      isFavorite.value = true
      toast.success('Producto agregado a favoritos', { position: 'top-right' })
    }
  } catch (err) {
    if (err.response && err.response.status === 409) {
      // Si dice conflicto al agregar, asumimos que ya estaba
      isFavorite.value = true
      toast.info('Este producto ya está en tus favoritos', { position: 'top-right' })
    } else {
      console.error(err)
      const msg = isFavorite.value
        ? 'Error al eliminar de favoritos'
        : 'Error al agregar a favoritos'
      toast.error(msg, { position: 'top-right' })
    }
  } finally {
    isLoading.value = false
  }
}

defineExpose({ abrirModal, cerrarModal })
</script>

<template>
  <dialog ref="miModal" class="detail">
    <div class="detail__header">
      <button class="modal__close" @click="cerrarModal">x</button>
      <div class="detail__buttons">
        <button
          class="modal__button"
          @click="toggleFavorite"
          :disabled="isLoading"
          :style="isFavorite ? 'background-color: #ff4757;' : ''"
        >
          {{ isFavorite ? 'Quitar de favoritos' : 'Marcar como favorito' }}
        </button>
        <div v-if="authStore.isAdmin" style="display: flex; gap: 10px">
          <!-- DELETE BUTTON (SIMPLE) -->
          <button v-if="!isEditing" class="modal__button" @click="deleteProduct">Eliminar</button>

          <!-- EDITING MODE -->
          <template v-if="isEditing">
            <button class="modal__button" @click="saveEdit">Guardar</button>
            <button
              class="modal__button"
              style="background-color: #ccc; color: #333"
              @click="cancelEdit"
            >
              Cancelar
            </button>
          </template>

          <!-- VIEW MODE -->
          <template v-else>
            <button class="modal__button" @click="startEdit">Editar</button>
          </template>
        </div>
      </div>
    </div>

    <h2 class="modal__title">Detalle del Producto</h2>

    <article class="detail__body">
      <section class="detail__text">
        <div class="modal__group">
          <label class="modal__label">ID</label>
          <input type="text" :value="product.id" readonly class="modal__input" />
        </div>

        <!-- Name -->
        <div class="modal__group">
          <label class="modal__label">Nombre</label>
          <input
            v-if="!isEditing"
            type="text"
            :value="product.name"
            readonly
            class="modal__input"
          />
          <input v-else type="text" v-model="editData.name" class="modal__input" />
        </div>

        <!-- Price -->
        <div class="modal__group">
          <label class="modal__label">Precio</label>
          <input
            v-if="!isEditing"
            type="number"
            :value="product.price"
            readonly
            class="modal__input"
          />
          <input v-else type="number" v-model="editData.price" class="modal__input" />
        </div>

        <!-- Description -->
        <div class="modal__group">
          <label class="modal__label">Descripcion</label>
          <textarea
            v-if="!isEditing"
            class="modal__text"
            readonly
            :value="product.description"
          ></textarea>
          <textarea v-else class="modal__text" v-model="editData.description"></textarea>
        </div>
      </section>
      <div class="detail__image__container">
        <img class="detail__image" :src="product.url_image" :alt="product.name" />

        <div v-if="isEditing" class="detail__file-upload">
          <label class="modal__label">Cambiar Imagen</label>
          <input type="file" @change="handleFileUpload" />
        </div>
      </div>
    </article>

    <article class="comments">
      <h2 class="comments__title">Comentarios</h2>
      <section class="comments__body" v-if="comments.length !== 0">
        <div class="comments__group" v-for="comment in comments" :key="comment.id">
          <p class="comments__user">
            {{ comment.user.name }}
          </p>
          <p>{{ comment.content }}</p>
        </div>
      </section>
      <p v-else>No hay comentarios</p>
      <button v-if="!showCommentForm" class="comments__button" @click="showCommentForm = true">
        Comentar
      </button>
      <div v-else class="modal__group" style="width: 100%; gap: 10px">
        <textarea
          v-model="newComment"
          class="modal__text"
          placeholder="Escribe tu comentario..."
        ></textarea>
        <div style="display: flex; gap: 10px">
          <button class="comments__button" @click="submitComment" :disabled="isLoading">
            Enviar
          </button>
          <button
            class="comments__button"
            @click="showCommentForm = false"
            style="background-color: #ccc; color: #333"
          >
            Cancelar
          </button>
        </div>
      </div>
    </article>
  </dialog>
  <ConfirmModal
    ref="confirmModal"
    title="Eliminar Producto"
    message="¿Estás seguro de que deseas eliminar este producto? Esta acción no se puede deshacer."
  />
</template>

<style scoped>
@import '@/assets/modal.css';
</style>
