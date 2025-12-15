<script setup>
defineProps({
  text: {
    type: String,
    default: 'Cargando...',
  },
})
</script>

<template>
  <div class="loading-overlay">
    <div class="loading-container">
      <div class="spinner"></div>
      <p class="loading-text">{{ text }}</p>
    </div>
  </div>
</template>

<style scoped>
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(255, 255, 255, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}

.spinner {
  width: 50px;
  height: 50px;
  border: 5px solid #f3f3f3;
  border-top: 5px solid rgb(49, 87, 255); /* Azul de la app */
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.loading-text {
  color: rgb(49, 87, 255);
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
