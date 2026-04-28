<script setup>
import { computed } from 'vue'
import { DollarSign, ArrowDownUp } from 'lucide-vue-next'
import BaseButton from '@/components/ui/BaseButton.vue'

const props = defineProps({
  total: { type: Number, default: 0 },
  moneyReceived: { type: Number, default: 0 },
  change: { type: Number, default: 0 },
  canFinalize: { type: Boolean, default: false },
  processing: { type: Boolean, default: false }
})

const emit = defineEmits(['update:moneyReceived', 'finalize'])

const insufficientMoney = computed(() => {
  return props.moneyReceived > 0 && props.moneyReceived < props.total
})

function formatPrice(price) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
  }).format(price)
}

function setExact() {
  emit('update:moneyReceived', props.total)
}
</script>

<template>
  <div class="change-calculator">
    <div class="calc-section">
      <div class="calc-row">
        <span class="calc-label">
          <DollarSign :size="16" class="calc-icon" />
          Dinero recibido
        </span>
      </div>
      <div class="money-input-wrapper">
        <span class="currency-prefix">$</span>
        <input
          type="number"
          class="money-input glass-input"
          :value="moneyReceived || ''"
          @input="emit('update:moneyReceived', parseFloat($event.target.value) || 0)"
          placeholder="0.00"
          min="0"
          step="0.50"
        />
        <button class="exact-btn" @click="setExact" title="Pago exacto">
          Exacto
        </button>
      </div>
    </div>

    <div class="change-display" :class="{ insufficient: insufficientMoney, 'has-change': change > 0 }">
      <div class="change-row">
        <span class="change-label">
          <ArrowDownUp :size="16" />
          Cambio
        </span>
        <span class="change-amount" :class="{ 'amount-highlight': change > 0 }">
          {{ formatPrice(change) }}
        </span>
      </div>
      <p v-if="insufficientMoney" class="insufficient-msg">
        Faltan {{ formatPrice(total - moneyReceived) }}
      </p>
    </div>

    <BaseButton
      variant="success"
      size="lg"
      block
      :disabled="!canFinalize"
      :loading="processing"
      @click="emit('finalize')"
    >
      Finalizar Venta
    </BaseButton>
  </div>
</template>

<style scoped>
.change-calculator {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.calc-section {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.calc-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.calc-label {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  font-size: var(--font-sm);
  font-weight: 600;
  color: var(--text-secondary);
}

.calc-icon {
  color: var(--success);
}

.money-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.currency-prefix {
  position: absolute;
  left: 14px;
  font-size: var(--font-md);
  font-weight: 600;
  color: var(--text-tertiary);
  pointer-events: none;
  z-index: 1;
}

.money-input {
  width: 100%;
  padding: 12px 14px 12px 30px;
  font-family: var(--font-family);
  font-size: var(--font-lg);
  font-weight: 700;
  color: var(--text-primary);
  outline: none;
  font-variant-numeric: tabular-nums;
}

.money-input::placeholder {
  color: var(--text-tertiary);
  font-weight: 400;
}

.exact-btn {
  position: absolute;
  right: 8px;
  padding: 4px 10px;
  border: none;
  border-radius: var(--radius-sm);
  background: var(--bg-hover);
  color: var(--text-secondary);
  font-family: var(--font-family);
  font-size: var(--font-xs);
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition-fast);
}

.exact-btn:hover {
  background: var(--primary-subtle);
  color: var(--primary);
}

/* Change Display */
.change-display {
  padding: var(--space-lg);
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  transition: all var(--transition-base);
}

.change-display.has-change {
  border-color: var(--success);
  background: var(--success-light);
}

.change-display.insufficient {
  border-color: var(--warning);
  background: var(--warning-light);
}

.change-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.change-label {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  font-size: var(--font-sm);
  font-weight: 600;
  color: var(--text-secondary);
}

.change-amount {
  font-size: var(--font-xl);
  font-weight: 800;
  color: var(--text-tertiary);
  font-variant-numeric: tabular-nums;
}

.amount-highlight {
  color: var(--success);
}

.insufficient-msg {
  font-size: var(--font-xs);
  color: var(--warning);
  margin-top: var(--space-xs);
  font-weight: 500;
}
</style>
