<script setup>
import { Edit3, Trash2, AlertTriangle } from 'lucide-vue-next'

defineProps({
  products: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false }
})

defineEmits(['edit', 'delete'])

function formatPrice(price) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
  }).format(price)
}
</script>

<template>
  <div class="product-list-wrapper">
    <!-- Loading State -->
    <div v-if="loading" class="loading-state">
      <div class="loading-row" v-for="n in 5" :key="n">
        <div class="skeleton skeleton-text" />
        <div class="skeleton skeleton-sm" />
        <div class="skeleton skeleton-sm" />
        <div class="skeleton skeleton-sm" />
        <div class="skeleton skeleton-actions" />
      </div>
    </div>

    <!-- Empty State -->
    <div v-else-if="products.length === 0" class="empty-state">
      <div class="empty-icon">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      </div>
      <p class="empty-title">Sin productos aún</p>
      <p class="empty-desc">Agrega tu primer producto para empezar</p>
    </div>

    <!-- Product Table -->
    <div v-else class="table-container">
      <table class="product-table">
        <thead>
          <tr>
            <th>Producto</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product.id" class="product-row">
            <td>
              <span class="product-name">{{ product.nombre }}</span>
            </td>
            <td>
              <span class="category-badge">{{ product.categoria || 'General' }}</span>
            </td>
            <td>
              <span class="product-price">{{ formatPrice(product.precio) }}</span>
            </td>
            <td>
              <span class="stock-badge" :class="{ 'stock-low': product.stock < 5, 'stock-out': product.stock === 0 }">
                <AlertTriangle v-if="product.stock < 5" :size="12" class="stock-warn-icon" />
                {{ product.stock }}
              </span>
            </td>
            <td>
              <div class="action-buttons">
                <button class="action-btn edit-btn" @click="$emit('edit', product)" title="Editar">
                  <Edit3 :size="15" />
                </button>
                <button class="action-btn delete-btn" @click="$emit('delete', product)" title="Eliminar">
                  <Trash2 :size="15" />
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.product-list-wrapper {
  width: 100%;
}

/* Table */
.table-container {
  overflow-x: auto;
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  background: var(--bg-surface);
}

.product-table {
  width: 100%;
  border-collapse: collapse;
}

.product-table th {
  text-align: left;
  padding: var(--space-md) var(--space-lg);
  font-size: var(--font-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-tertiary);
  border-bottom: 1px solid var(--border-color);
  background: var(--bg-elevated);
  position: sticky;
  top: 0;
  z-index: 1;
}

.product-row {
  transition: background var(--transition-fast);
}

.product-row:hover {
  background: var(--bg-hover);
}

.product-row td {
  padding: var(--space-md) var(--space-lg);
  border-bottom: 1px solid var(--border-subtle);
  vertical-align: middle;
}

.product-row:last-child td {
  border-bottom: none;
}

.product-name {
  font-weight: 600;
  color: var(--text-primary);
  font-size: var(--font-base);
}

.product-price {
  font-weight: 600;
  color: var(--primary);
  font-variant-numeric: tabular-nums;
}

.category-badge {
  display: inline-block;
  padding: 3px 10px;
  border-radius: var(--radius-full);
  font-size: var(--font-xs);
  font-weight: 500;
  background: var(--primary-subtle);
  color: var(--primary);
}

.stock-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 10px;
  border-radius: var(--radius-full);
  font-size: var(--font-sm);
  font-weight: 600;
  background: var(--success-light);
  color: var(--success);
  font-variant-numeric: tabular-nums;
}

.stock-low {
  background: var(--warning-light);
  color: var(--warning);
}

.stock-out {
  background: var(--danger-light);
  color: var(--danger);
}

.stock-warn-icon {
  flex-shrink: 0;
}

/* Actions */
.action-buttons {
  display: flex;
  gap: var(--space-xs);
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all var(--transition-fast);
  background: transparent;
  color: var(--text-tertiary);
}

.edit-btn:hover {
  background: var(--primary-subtle);
  color: var(--primary);
}

.delete-btn:hover {
  background: var(--danger-light);
  color: var(--danger);
}

/* Loading */
.loading-state {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  padding: var(--space-lg);
}

.loading-row {
  display: flex;
  gap: var(--space-lg);
  padding: var(--space-md) 0;
}

.skeleton {
  border-radius: var(--radius-sm);
  background: var(--bg-hover);
  animation: pulse-soft 1.5s ease-in-out infinite;
}

.skeleton-text {
  flex: 2;
  height: 18px;
}

.skeleton-sm {
  flex: 1;
  height: 18px;
}

.skeleton-actions {
  width: 72px;
  height: 18px;
}

/* Empty */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-3xl) var(--space-xl);
  text-align: center;
}

.empty-icon {
  color: var(--text-tertiary);
  margin-bottom: var(--space-lg);
  opacity: 0.5;
}

.empty-title {
  font-size: var(--font-md);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-xs);
}

.empty-desc {
  font-size: var(--font-sm);
  color: var(--text-tertiary);
}
</style>
