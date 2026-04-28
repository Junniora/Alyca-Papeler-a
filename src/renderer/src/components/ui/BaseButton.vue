<script setup>
defineProps({
  variant: { type: String, default: 'primary' },
  size: { type: String, default: 'md' },
  disabled: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
  block: { type: Boolean, default: false }
})

defineEmits(['click'])
</script>

<template>
  <button
    class="base-btn"
    :class="[`btn-${variant}`, `btn-${size}`, { 'btn-block': block, 'btn-loading': loading }]"
    :disabled="disabled || loading"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="btn-spinner" />
    <slot />
  </button>
</template>

<style scoped>
.base-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  font-family: var(--font-family);
  font-weight: 600;
  border: none;
  cursor: pointer;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
  white-space: nowrap;
  position: relative;
  overflow: hidden;
  letter-spacing: -0.01em;
}

.base-btn:active:not(:disabled) {
  transform: scale(0.97);
}

.base-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Sizes */
.btn-sm {
  padding: 6px 12px;
  font-size: var(--font-sm);
  border-radius: var(--radius-sm);
}

.btn-md {
  padding: 10px 20px;
  font-size: var(--font-base);
}

.btn-lg {
  padding: 14px 28px;
  font-size: var(--font-md);
  border-radius: var(--radius-lg);
}

/* Variants */
.btn-primary {
  background: linear-gradient(135deg, var(--primary), var(--accent));
  color: white;
  box-shadow: 0 2px 12px hsla(var(--primary-h), var(--primary-s), 60%, 0.3);
}

.btn-primary:hover:not(:disabled) {
  box-shadow: 0 4px 20px hsla(var(--primary-h), var(--primary-s), 60%, 0.45);
  transform: translateY(-1px);
}

.btn-secondary {
  background: var(--bg-input);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}

.btn-secondary:hover:not(:disabled) {
  background: var(--bg-hover);
  border-color: var(--text-tertiary);
}

.btn-danger {
  background: var(--danger);
  color: white;
  box-shadow: 0 2px 12px hsla(0, 75%, 55%, 0.3);
}

.btn-danger:hover:not(:disabled) {
  box-shadow: 0 4px 20px hsla(0, 75%, 55%, 0.45);
  transform: translateY(-1px);
}

.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
}

.btn-ghost:hover:not(:disabled) {
  background: var(--bg-hover);
  color: var(--text-primary);
}

.btn-success {
  background: linear-gradient(135deg, var(--success), hsl(150, 70%, 35%));
  color: white;
  box-shadow: 0 2px 12px hsla(150, 70%, 42%, 0.3);
}

.btn-success:hover:not(:disabled) {
  box-shadow: 0 4px 20px hsla(150, 70%, 42%, 0.45);
  transform: translateY(-1px);
}

/* Block */
.btn-block {
  width: 100%;
}

/* Loading */
.btn-loading {
  pointer-events: none;
}

.btn-spinner {
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
