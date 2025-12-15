<script setup>
import { ref } from 'vue'

const dialog = ref(null)
const emit = defineEmits(['confirm', 'cancel'])

// Estado para almacenar la promesa de confirmación
let resolvePromise = null

const props = defineProps({
  title: {
    type: String,
    default: 'Confirmar acción',
  },
  message: {
    type: String,
    default: '¿Estás seguro de continuar?',
  },
})

function show() {
  dialog.value.showModal()
  // Retornamos una promesa que se resolverá cuando el usuario decida
  return new Promise((resolve) => {
    resolvePromise = resolve
  })
}

function close() {
  dialog.value.close()
  if (resolvePromise) {
    resolvePromise(false)
    resolvePromise = null // Limpiar
  }
}

function onConfirm() {
  dialog.value.close()
  if (resolvePromise) {
    resolvePromise(true)
    resolvePromise = null
  }
  emit('confirm')
}

function onCancel() {
  close()
  emit('cancel')
}

defineExpose({ show, close })
</script>

<template>
  <dialog ref="dialog" class="confirm-modal">
    <div class="confirm-modal__content">
      <h3 class="confirm-modal__title">{{ title }}</h3>
      <p class="confirm-modal__message">{{ message }}</p>

      <div class="confirm-modal__actions">
        <button class="confirm-modal__btn confirm-modal__btn--cancel" @click="onCancel">
          Cancelar
        </button>
        <button class="confirm-modal__btn confirm-modal__btn--confirm" @click="onConfirm">
          Confirmar
        </button>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.confirm-modal {
  border: none;
  border-radius: 15px;
  padding: 0;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  background: white;
  min-width: 300px;
  max-width: 90vw;
  margin: auto;
}

.confirm-modal::backdrop {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(2px);
}

.confirm-modal__content {
  padding: 24px;
  text-align: center;
}

.confirm-modal__title {
  margin: 0 0 12px 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
}

.confirm-modal__message {
  margin: 0 0 24px 0;
  color: #666;
  font-size: 1rem;
}

.confirm-modal__actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.confirm-modal__btn {
  padding: 10px 20px;
  border-radius: 8px;
  border: none;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.1s ease;
}

.confirm-modal__btn:active {
  transform: scale(0.95);
}

.confirm-modal__btn--cancel {
  background-color: #f1f1f1;
  color: #333;
}

.confirm-modal__btn--cancel:hover {
  background-color: #e4e4e4;
}

.confirm-modal__btn--confirm {
  background-color: #ff4757;
  color: white;
}

.confirm-modal__btn--confirm:hover {
  background-color: #ff2e43;
}
</style>
