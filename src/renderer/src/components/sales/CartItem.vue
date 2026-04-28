<script setup>
import { Minus, Plus, X } from 'lucide-vue-next'

const props = defineProps({
  item: { type: Object, required: true }
})

const emit = defineEmits(['update-quantity', 'remove'])

function formatPrice(price) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
  }).format(price)
}

function handleQuantityInput(event) {
  let val = parseInt(event.target.value, 10)
  if (isNaN(val) || val < 1) {
    val = 1
  } else if (val > props.item.stock) {
    val = props.item.stock
  }
  emit('update-quantity', props.item.id, val)
  event.target.value = val
}
</script>

<template>
  <div class="cart-item">
    <div class="item-info">
      <span class="item-name">{{ item.nombre }}</span>
      <span class="item-unit-price">{{ formatPrice(item.precio) }} c/u</span>
    </div>

    <div class="item-controls">
      <button
        class="qty-btn"
        @click="emit('update-quantity', item.id, item.cantidad - 1)"
        :disabled="item.cantidad <= 1"
      >
        <Minus :size="14" />
      </button>
      <input 
        type="number" 
        class="qty-input" 
        :value="item.cantidad" 
        @change="handleQuantityInput"
        @blur="handleQuantityInput"
        min="1"
        :max="item.stock"
      />
      <button
        class="qty-btn"
        @click="emit('update-quantity', item.id, item.cantidad + 1)"
        :disabled="item.cantidad >= item.stock"
      >
        <Plus :size="14" />
      </button>
    </div>

    <div class="item-total">
      <span class="total-price">{{ formatPrice(item.precio * item.cantidad) }}</span>
    </div>

    <button class="remove-btn" @click="emit('remove', item.id)" title="Eliminar">
      <X :size="14" />
    </button>
  </div>
</template>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md);
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  transition: all var(--transition-fast);
}

.cart-item:hover {
  border-color: var(--border-color);
}

.item-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.item-name {
  font-size: var(--font-sm);
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-unit-price {
  font-size: var(--font-xs);
  color: var(--text-tertiary);
}

.item-controls {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.qty-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  background: var(--bg-input);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.qty-btn:hover:not(:disabled) {
  border-color: var(--primary);
  color: var(--primary);
  background: var(--primary-subtle);
}

.qty-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.qty-input {
  width: 46px;
  height: 26px;
  text-align: center;
  font-size: var(--font-sm);
  font-weight: 700;
  color: var(--text-primary);
  background: var(--bg-input);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  font-family: var(--font-family);
  font-variant-numeric: tabular-nums;
  -moz-appearance: textfield;
}

.qty-input::-webkit-outer-spin-button,
.qty-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.qty-input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 2px var(--primary-subtle);
}

.item-total {
  min-width: 75px;
  text-align: right;
}

.total-price {
  font-size: var(--font-sm);
  font-weight: 700;
  color: var(--primary);
  font-variant-numeric: tabular-nums;
}

.remove-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--text-tertiary);
  cursor: pointer;
  transition: all var(--transition-fast);
  flex-shrink: 0;
}

.remove-btn:hover {
  background: var(--danger-light);
  color: var(--danger);
}
</style>
