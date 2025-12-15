<script setup>
import { RouterView } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { onMounted } from 'vue'

const authStore = useAuthStore()
onMounted(() => {
  if (authStore.token) {
    authStore.fetchUser()
  } else {
    return
  }
})
</script>

<template>
  <main>
    <RouterView class="view"></RouterView>
  </main>
</template>

<style></style>
