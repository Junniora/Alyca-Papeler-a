<script setup>
import { Search } from 'lucide-vue-next'

defineProps({
  modelValue: { type: String, default: '' },
  placeholder: { type: String, default: 'Buscar...' }
})

defineEmits(['update:modelValue'])
</script>

<template>
  <div class="search-bar">
    <Search class="search-icon" :size="18" />
    <input
      type="text"
      class="search-input glass-input"
      :value="modelValue"
      :placeholder="placeholder"
      @input="$emit('update:modelValue', $event.target.value)"
    />
  </div>
</template>

<style scoped>
.search-bar {
  position: relative;
  width: 100%;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-tertiary);
  pointer-events: none;
  transition: color var(--transition-fast);
}

.search-input {
  width: 100%;
  padding: 11px 14px 11px 42px;
  font-family: var(--font-family);
  font-size: var(--font-base);
  color: var(--text-primary);
  outline: none;
}

.search-input::placeholder {
  color: var(--text-tertiary);
}

.search-input:focus + .search-icon,
.search-bar:focus-within .search-icon {
  color: var(--primary);
}
</style>
