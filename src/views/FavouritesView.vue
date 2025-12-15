<script setup>
import { ref, onMounted } from 'vue'
import favoritesService from '@/service/favoritesService'
import detailProductModal from '../modals/detailProductModal.vue'

import Loading from '@/components/Loading.vue'
import { useToast } from 'vue-toast-notification'

const favorites = ref([])
const isLoading = ref(false)
const error = ref('')
const miModalDetail = ref(null)
const selectedProduct = ref({})
const links = ref([])
const toast = useToast()

async function getFavorites(page = 1) {
  try {
    //VACIAR ERROR
    error.value = ''
    //COMENZAR CARGA
    isLoading.value = true
    //FETCH DE FAVORITOS
    const response = await favoritesService.getFavorites({ page })
    const data = response.data.favorites
    favorites.value = data.data
    links.value = data.links
  } catch (err) {
    error.value = err
    toast.error('Error al cargar favoritos', {
      position: 'top-right',
    })
  } finally {
    isLoading.value = false
  }
}

function changePage(link) {
  if (!link.url || link.active) return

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
    getFavorites(page)
  }
}

function openDetailModal(favorite) {
  selectedProduct.value = favorite
  miModalDetail.value.abrirModal()
}

onMounted(() => {
  getFavorites()
})
</script>

<template>
  <article class="products">
    <div class="products__header">
      <h1 class="products__title">Favoritos</h1>
    </div>

    <article class="products__body">
      <p v-if="favorites.length === 0 && !isLoading">No hay favoritos</p>
      <p v-if="error">Error: {{ error }}</p>

      <section class="products__section" v-if="favorites.length !== 0">
        <div class="products__card" v-for="favorite in favorites" :key="favorite.id">
          <img class="products__img" :src="favorite.url_image" :alt="favorite.name" />
          <h3 class="products__subtitle">
            {{ favorite.name }}
          </h3>
          <button class="products__button--small--orange" @click="openDetailModal(favorite)">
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

    <detailProductModal ref="miModalDetail" :product="selectedProduct" @update="getFavorites" />
    <Loading v-if="isLoading" />
  </article>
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
