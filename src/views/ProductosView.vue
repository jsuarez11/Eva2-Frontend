<script setup>
import { shallowRef } from 'vue'

//IMPORTAR SUBVISTAS
import ProductGeneralView from './ProductGeneralView.vue'
import FavouritesView from './FavouritesView.vue'

//USO DE SHALLOWREF PARA COMPONENTES
const vistaActual = shallowRef(ProductGeneralView)

//FUNCIONES PARA BOTONES
const irAProductGenralView = () => {
  vistaActual.value = ProductGeneralView
}
const irAFavoritosView = () => {
  vistaActual.value = FavouritesView
}
</script>

<template>
  <div class="menu">
    <button class="menu__button" @click="irAProductGenralView">Productos</button>
    <button class="menu__button" @click="irAFavoritosView">Favoritos</button>
  </div>

  <div>
    <component :is="vistaActual" />
  </div>
</template>

<style scoped>
.menu {
  display: flex;
  flex-flow: row wrap;
  padding: 30px;
  gap: 30px;
}
.menu__button {
  padding: 10px;
  font-size: 25px;
  border: none;
  border-right: 2px solid orange;
  color: rgb(49, 87, 255);
  cursor: pointer;
}
.menu__button:last-child {
  border-right: none;
}
.menu__button:hover {
  text-decoration: underline;
  transition: all ease 0.5s;
}
</style>
