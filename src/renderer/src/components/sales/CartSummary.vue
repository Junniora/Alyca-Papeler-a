<script setup>
import { ShoppingBag } from 'lucide-vue-next'
import CartItem from './CartItem.vue'

defineProps({
  cart: { type: Array, default: () => [] },
  total: { type: Number, default: 0 },
  count: { type: Number, default: 0 }
})

defineEmits(['update-quantity', 'remove'])

function formatPrice(price) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
  }).format(price)
}
</script>

<template>
  <div class="cart-summary">
    <div class="cart-header">
      <div class="cart-title-group">
        <ShoppingBag :size="18" class="cart-icon" />
        <h3 class="cart-title">Carrito</h3>
      </div>
      <span class="cart-count" v-if="count > 0">{{ count }} artículo{{ count !== 1 ? 's' : '' }}</span>
    </div>

    <div class="cart-items" v-if="cart.length > 0">
      <TransitionGroup name="list">
        <CartItem
          v-for="item in cart"
          :key="item.id"
          :item="item"
          @update-quantity="(id, qty) => $emit('update-quantity', id, qty)"
          @remove="(id) => $emit('remove', id)"
        />
      </TransitionGroup>
    </div>

    <div v-else class="cart-empty">
      <ShoppingBag :size="32" class="empty-icon" />
      <p>Carrito vacío</p>
      <p class="empty-hint">Selecciona productos para agregarlos</p>
    </div>

    <div class="cart-footer" v-if="cart.length > 0">
      <div class="total-row">
        <span class="total-label">Total</span>
        <span class="total-value">{{ formatPrice(total) }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.cart-summary {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.cart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: var(--space-md);
  border-bottom: 1px solid var(--border-subtle);
  margin-bottom: var(--space-md);
}

.cart-title-group {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.cart-icon {
  color: var(--primary);
}

.cart-title {
  font-size: var(--font-md);
  font-weight: 700;
}

.cart-count {
  font-size: var(--font-xs);
  color: var(--text-tertiary);
  background: var(--bg-hover);
  padding: 2px 10px;
  border-radius: var(--radius-full);
  font-weight: 500;
}

.cart-items {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  padding-right: var(--space-xs);
}

.cart-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  color: var(--text-tertiary);
  font-size: var(--font-sm);
}

.empty-icon {
  opacity: 0.3;
  margin-bottom: var(--space-sm);
}

.empty-hint {
  font-size: var(--font-xs);
  opacity: 0.7;
}

.cart-footer {
  padding-top: var(--space-md);
  border-top: 1px solid var(--border-subtle);
  margin-top: var(--space-md);
}

.total-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.total-label {
  font-size: var(--font-md);
  font-weight: 600;
  color: var(--text-secondary);
}

.total-value {
  font-size: var(--font-2xl);
  font-weight: 800;
  background: linear-gradient(135deg, var(--primary), var(--accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-variant-numeric: tabular-nums;
}
</style>
