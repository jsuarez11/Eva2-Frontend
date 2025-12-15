<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import productService from '@/service/productService'
import createProductModal from '../modals/createProductModal.vue'
import detailProductModal from '../modals/detailProductModal.vue'
import Loading from '@/components/Loading.vue'
import { useToast } from 'vue-toast-notification'

const authStore = useAuthStore()
const toast = useToast()
const productos = ref([])
const error = ref('')
const isLoading = ref(false)
const miModal = ref(null)
const miModalDetail = ref(null)
const selectedProduct = ref({})
const links = ref([])

async function getProducts(page = 1) {
  try {
    error.value = ''
    isLoading.value = true
    const response = await productService.getProducts({ page })
    const datos = response.data.products
    productos.value = datos.data
    links.value = datos.links
  } catch (err) {
    error.value = err
    toast.error('Error al cargar productos', {
      position: 'top-right',
    })
  } finally {
    isLoading.value = false
  }
}

function changePage(link) {
  if (!link.url || link.active) return

  // Try to use the page property if available, otherwise parse the URL
  let page = link.page
  if (!page && link.url) {
    try {
      const url = new URL(link.url)
      page = url.searchParams.get('page')
    } catch (e) {
      console.error('Invalid URL', link.url)
    }
  }

  if (page) {
    getProducts(page)
  }
  if (page) {
    getProducts(page)
  }
}

function openDetailModal(product) {
  selectedProduct.value = product
  miModalDetail.value.abrirModal()
}

onMounted(getProducts)
</script>

<template>
  <article class="products">
    <div class="products__header">
      <h1 class="products__title">Productos</h1>
      <button class="products__button" v-if="authStore.isAdmin" @click="miModal.abrirModal">
        Crear Producto
      </button>
    </div>
    <article class="products__body">
      <div></div>
      <div></div>
      <p v-if="productos.length === 0 && !isLoading">No hay productos</p>
      <section class="products__section">
        <div class="products__card" v-for="producto in productos" :key="producto.id">
          <img class="products__img" :src="producto.url_image" :alt="producto.name" />
          <h3 class="products__subtitle">{{ producto.name }}</h3>
          <button class="products__button--small--orange" @click="openDetailModal(producto)">
            Ver detalles
          </button>
        </div>
      </section>
    </article>
    <div class="pagination" v-if="links.length > 3">
      <button
        v-for="(link, index) in links"
        :key="index"
        class="pagination__button"
        :class="{ 'pagination__button--active': link.active }"
        :disabled="!link.url"
        v-html="link.label"
        @click="changePage(link)"
      ></button>
    </div>
  </article>

  <createProductModal ref="miModal" @productoCreado="getProducts" />
  <detailProductModal ref="miModalDetail" :product="selectedProduct" @update="getProducts" />
  <Loading v-if="isLoading" />
</template>

<style scoped>
.products {
  display: flex;
  flex-flow: column nowrap;
  gap: 30px;
}
.products__header {
  display: flex;
  justify-content: space-between;
  background-color: rgb(49, 87, 255);
  width: 100%;
  padding: 30px;
}
.products__title {
  color: white;
  font-size: 50px;
  font-weight: bold;
}
.products__button {
  padding: 10px;
  font-size: 25px;
  border: none;
  border-radius: 20px;
  color: rgb(49, 87, 255);
  cursor: pointer;
  font-weight: bold;
}
.products__button:hover {
  transform: scale(1.05);
  transition: all ease 0.5s;
}
.products__body {
}
.products__section {
  display: flex;
  flex-flow: row wrap;
  gap: 30px;
  padding: 20px;
}
.products__card {
  display: flex;
  flex-flow: column nowrap;
  gap: 10px;
  padding-bottom: 20px;
  align-items: center;
  justify-content: flex-start;
  background-color: rgb(49, 87, 255);
  border-bottom-left-radius: 20px;
  border-bottom-right-radius: 20px;
  color: white;
}
.products__img {
  width: 300px;
}
.products__subtitle {
  font-size: 22px;
}
.products__button--small--orange {
  padding: 8px;
  font-size: 20px;
  border: none;
  border-radius: 20px;
  color: rgb(49, 87, 255);
  cursor: pointer;
  font-weight: bold;
  background-color: orange;
}
.products__button--small--orange:hover {
  transform: scale(1.05);
  transition: all ease 0.5s;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  padding: 20px 0;
  flex-wrap: wrap;
}

.pagination__button {
  padding: 10px 15px;
  font-size: 18px;
  border: 2px solid rgb(49, 87, 255);
  border-radius: 10px;
  color: rgb(49, 87, 255);
  background-color: white;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s;
}

.pagination__button:hover:not(:disabled) {
  background-color: rgb(49, 87, 255);
  color: white;
}

.pagination__button--active {
  background-color: rgb(49, 87, 255);
  color: white;
}

.pagination__button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  border-color: #ccc;
  color: #ccc;
}
</style>
