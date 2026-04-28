<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: { type: [String, Number], default: '' },
  label: { type: String, default: '' },
  type: { type: String, default: 'text' },
  placeholder: { type: String, default: '' },
  error: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  step: { type: String, default: null },
  min: { type: String, default: null },
  id: { type: String, default: () => `input-${Math.random().toString(36).substr(2, 9)}` }
})

const emit = defineEmits(['update:modelValue'])

const inputValue = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})
</script>

<template>
  <div class="base-input" :class="{ 'has-error': error, 'is-disabled': disabled }">
    <label v-if="label" :for="id" class="input-label">{{ label }}</label>
    <div class="input-wrapper">
      <slot name="prefix" />
      <input
        :id="id"
        v-model="inputValue"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        :step="step"
        :min="min"
        class="input-field glass-input"
        @focus="$el.classList.add('focused')"
        @blur="$el.classList.remove('focused')"
      />
      <slot name="suffix" />
    </div>
    <span v-if="error" class="input-error">{{ error }}</span>
  </div>
</template>

<style scoped>
.base-input {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.input-label {
  font-size: var(--font-sm);
  font-weight: 500;
  color: var(--text-secondary);
  padding-left: 2px;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-field {
  width: 100%;
  padding: 10px 14px;
  font-family: var(--font-family);
  font-size: var(--font-base);
  color: var(--text-primary);
  outline: none;
}

.input-field::placeholder {
  color: var(--text-tertiary);
}

.input-field:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.has-error .input-field {
  border-color: var(--danger);
}

.has-error .input-field:focus {
  box-shadow: 0 0 0 3px hsla(0, 75%, 55%, 0.15);
}

.input-error {
  font-size: var(--font-xs);
  color: var(--danger);
  padding-left: 2px;
}
</style>
