<script setup>
import { TrendingUp, ShoppingCart, Receipt } from 'lucide-vue-next'
import GlassCard from '@/components/ui/GlassCard.vue'

const props = defineProps({
  summary: {
    type: Object,
    default: () => ({ totalVendido: 0, numVentas: 0, ticketPromedio: 0 })
  }
})

function formatPrice(price) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
  }).format(price)
}

const cards = [
  { key: 'totalVendido', label: 'Total Vendido', icon: TrendingUp, variant: 'primary', format: true },
  { key: 'numVentas', label: 'Número de Ventas', icon: ShoppingCart, variant: 'success', format: false },
  { key: 'ticketPromedio', label: 'Ticket Promedio', icon: Receipt, variant: 'accent', format: true }
]
</script>

<template>
  <div class="summary-cards">
    <GlassCard
      v-for="card in cards"
      :key="card.key"
      :variant="card.variant"
      class="summary-card"
      hoverable
    >
      <div class="card-content">
        <div class="card-icon-wrapper" :class="[`icon-${card.variant}`]">
          <component :is="card.icon" :size="22" />
        </div>
        <div class="card-data">
          <span class="card-value">
            {{ card.format ? formatPrice(summary[card.key]) : summary[card.key] }}
          </span>
          <span class="card-label">{{ card.label }}</span>
        </div>
      </div>
    </GlassCard>
  </div>
</template>

<style scoped>
.summary-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
}

.summary-card {
  cursor: default;
}

.card-content {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
}

.card-icon-wrapper {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon-primary {
  background: var(--primary-subtle);
  color: var(--primary);
}

.icon-success {
  background: var(--success-light);
  color: var(--success);
}

.icon-accent {
  background: hsla(var(--accent-h), 70%, 60%, 0.12);
  color: var(--accent);
}

.card-data {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.card-value {
  font-size: var(--font-xl);
  font-weight: 800;
  color: var(--text-primary);
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
}

.card-label {
  font-size: var(--font-xs);
  font-weight: 500;
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
</style>
