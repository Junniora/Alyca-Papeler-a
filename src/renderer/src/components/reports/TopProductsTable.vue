<script setup>
import { Trophy } from 'lucide-vue-next'

defineProps({
  products: { type: Array, default: () => [] }
})

function formatPrice(price) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
  }).format(price)
}
</script>

<template>
  <div class="top-products">
    <div v-if="products.length > 0" class="table-container">
      <table class="top-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Producto</th>
            <th>Categoría</th>
            <th>Unidades</th>
            <th>Ingresos</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(product, index) in products" :key="product.id" class="top-row">
            <td>
              <span class="rank-badge" :class="{ 'rank-gold': index === 0, 'rank-silver': index === 1, 'rank-bronze': index === 2 }">
                <Trophy v-if="index < 3" :size="12" />
                <span v-else>{{ index + 1 }}</span>
              </span>
            </td>
            <td>
              <span class="product-name">{{ product.nombre }}</span>
            </td>
            <td>
              <span class="category-tag">{{ product.categoria || 'General' }}</span>
            </td>
            <td>
              <span class="units-sold">{{ product.totalVendido }}</span>
            </td>
            <td>
              <span class="revenue">{{ formatPrice(product.totalIngresos) }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-else class="empty-state">
      <p>Sin datos de productos para este período</p>
    </div>
  </div>
</template>

<style scoped>
.top-products {
  width: 100%;
}

.table-container {
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  background: var(--bg-surface);
  overflow: hidden;
}

.top-table {
  width: 100%;
  border-collapse: collapse;
}

.top-table th {
  text-align: left;
  padding: var(--space-md) var(--space-lg);
  font-size: var(--font-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-tertiary);
  border-bottom: 1px solid var(--border-color);
  background: var(--bg-elevated);
}

.top-row td {
  padding: var(--space-md) var(--space-lg);
  border-bottom: 1px solid var(--border-subtle);
  vertical-align: middle;
}

.top-row:last-child td {
  border-bottom: none;
}

.top-row:hover {
  background: var(--bg-hover);
}

.rank-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: var(--radius-sm);
  font-size: var(--font-xs);
  font-weight: 700;
  color: var(--text-tertiary);
  background: var(--bg-hover);
}

.rank-gold {
  background: linear-gradient(135deg, hsl(45, 90%, 50%), hsl(35, 95%, 55%));
  color: white;
}

.rank-silver {
  background: linear-gradient(135deg, hsl(210, 10%, 65%), hsl(210, 10%, 50%));
  color: white;
}

.rank-bronze {
  background: linear-gradient(135deg, hsl(25, 60%, 50%), hsl(20, 50%, 40%));
  color: white;
}

.product-name {
  font-weight: 600;
  color: var(--text-primary);
}

.category-tag {
  padding: 2px 8px;
  border-radius: var(--radius-full);
  font-size: var(--font-xs);
  background: var(--primary-subtle);
  color: var(--primary);
  font-weight: 500;
}

.units-sold {
  font-weight: 700;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
}

.revenue {
  font-weight: 700;
  color: var(--success);
  font-variant-numeric: tabular-nums;
}

.empty-state {
  padding: var(--space-3xl);
  text-align: center;
  color: var(--text-tertiary);
  font-size: var(--font-sm);
}
</style>
