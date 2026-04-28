<script setup>
import { onMounted, inject } from 'vue'
import GlassCard from '@/components/ui/GlassCard.vue'
import ProductSearch from '@/components/sales/ProductSearch.vue'
import CartSummary from '@/components/sales/CartSummary.vue'
import ChangeCalculator from '@/components/sales/ChangeCalculator.vue'
import { useProducts } from '@/composables/useProducts'
import { useSales } from '@/composables/useSales'

const showToast = inject('showToast')

const { products, fetchProducts } = useProducts()
const {
  cart,
  moneyReceived,
  processing,
  cartTotal,
  cartCount,
  change,
  canFinalize,
  addToCart,
  removeFromCart,
  updateQuantity,
  finalizeSale
} = useSales()

onMounted(() => {
  fetchProducts()
})

async function handleFinalize() {
  try {
    const result = await finalizeSale()
    if (result) {
      const changeMsg = result.cambio > 0
        ? ` — Cambio: $${result.cambio.toFixed(2)}`
        : ''
      showToast(`Venta registrada exitosamente${changeMsg}`, 'success', 5000)
      // Refresh products to get updated stock
      fetchProducts()
    }
  } catch (e) {
    showToast(e.message || 'Error al registrar la venta', 'error')
  }
}
</script>

<template>
  <div class="sales-view">
    <div class="sales-layout">
      <!-- Left: Product search -->
      <GlassCard class="products-panel" padding="var(--space-lg)">
        <ProductSearch :products="products" @add-to-cart="addToCart" />
      </GlassCard>

      <!-- Right: Cart + Payment -->
      <div class="cart-panel">
        <GlassCard class="cart-section" padding="var(--space-lg)">
          <CartSummary
            :cart="cart"
            :total="cartTotal"
            :count="cartCount"
            @update-quantity="updateQuantity"
            @remove="removeFromCart"
          />
        </GlassCard>

        <GlassCard class="payment-section" padding="var(--space-lg)">
          <ChangeCalculator
            :total="cartTotal"
            :money-received="moneyReceived"
            :change="change"
            :can-finalize="canFinalize"
            :processing="processing"
            @update:money-received="(v) => (moneyReceived = v)"
            @finalize="handleFinalize"
          />
        </GlassCard>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sales-view {
  height: calc(100vh - 116px);
}

.sales-layout {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: var(--space-lg);
  height: 100%;
}

.products-panel {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 0;
}

.cart-panel {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  min-height: 0;
}

.cart-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 0;
}

.payment-section {
  flex-shrink: 0;
}
</style>
