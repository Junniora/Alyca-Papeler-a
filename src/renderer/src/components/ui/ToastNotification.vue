<script setup>
import { ref, onMounted } from 'vue'
import { CheckCircle, AlertCircle, Info, X } from 'lucide-vue-next'

const props = defineProps({
  message: { type: String, required: true },
  type: { type: String, default: 'success' },
  duration: { type: Number, default: 3500 }
})

const emit = defineEmits(['close'])
const visible = ref(true)

const icons = { success: CheckCircle, error: AlertCircle, info: Info }
const icon = icons[props.type] || CheckCircle

onMounted(() => {
  if (props.duration > 0) {
    setTimeout(() => {
      visible.value = false
      setTimeout(() => emit('close'), 300)
    }, props.duration)
  }
})

function close() {
  visible.value = false
  setTimeout(() => emit('close'), 300)
}
</script>

<template>
  <Transition name="toast">
    <div v-if="visible" class="toast" :class="[`toast-${type}`]">
      <component :is="icon" :size="18" class="toast-icon" />
      <span class="toast-message">{{ message }}</span>
      <button class="toast-close" @click="close" aria-label="Cerrar">
        <X :size="14" />
      </button>
    </div>
  </Transition>
</template>

<style scoped>
.toast {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-lg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  min-width: 280px;
  max-width: 420px;
}

.toast-success {
  border-left: 3px solid var(--success);
}

.toast-success .toast-icon {
  color: var(--success);
}

.toast-error {
  border-left: 3px solid var(--danger);
}

.toast-error .toast-icon {
  color: var(--danger);
}

.toast-info {
  border-left: 3px solid var(--primary);
}

.toast-info .toast-icon {
  color: var(--primary);
}

.toast-message {
  flex: 1;
  font-size: var(--font-sm);
  font-weight: 500;
  color: var(--text-primary);
}

.toast-close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  background: none;
  color: var(--text-tertiary);
  cursor: pointer;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
}

.toast-close:hover {
  background: var(--bg-hover);
  color: var(--text-primary);
}
</style>
