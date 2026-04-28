<script setup>
import { ref, onMounted, inject, watch, computed } from 'vue'
import { Download, Calendar, Filter, Package } from 'lucide-vue-next'
import GlassCard from '@/components/ui/GlassCard.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import SummaryCards from '@/components/reports/SummaryCards.vue'
import SalesChart from '@/components/reports/SalesChart.vue'
import TopProductsTable from '@/components/reports/TopProductsTable.vue'
import TopProductsPie from '@/components/reports/TopProductsPie.vue'
import { useReports } from '@/composables/useReports'
import { useProducts } from '@/composables/useProducts'

const showToast = inject('showToast')
const { summary, topProducts, chartData, loading, fetchReport, exportCSV } = useReports()
const { products, fetchProducts } = useProducts()

const selectedPeriod = ref('day')
const selectedCategory = ref('Todas')
const selectedProduct = ref('Todos')

const periods = [
  { value: 'day', label: 'Hoy' },
  { value: 'week', label: 'Semana' },
  { value: 'month', label: 'Mes' },
  { value: 'year', label: 'Año' },
  { value: 'all', label: 'Desde siempre' }
]

const categories = computed(() => {
  const productCats = products.value.map((p) => p.categoria || 'General')
  const allCats = new Set([...productCats])
  return ['Todas', ...Array.from(allCats).sort()]
})

const filteredProductsList = computed(() => {
  if (selectedCategory.value === 'Todas') return products.value
  return products.value.filter(p => (p.categoria || 'General') === selectedCategory.value)
})

onMounted(async () => {
  await fetchProducts()
  loadData()
})

function loadData() {
  fetchReport(selectedPeriod.value, selectedCategory.value, selectedProduct.value)
}

watch([selectedPeriod, selectedCategory, selectedProduct], () => {
  loadData()
})

// Reset product filter if category changes and the product is no longer in the list
watch(selectedCategory, () => {
  if (selectedProduct.value !== 'Todos') {
    const productExists = filteredProductsList.value.some(p => p.id === selectedProduct.value)
    if (!productExists) {
      selectedProduct.value = 'Todos'
    }
  }
})

async function handleExport() {
  try {
    const result = await exportCSV(selectedPeriod.value, selectedCategory.value, selectedProduct.value)
    if (result.success) {
      showToast('Reporte exportado exitosamente', 'success')
    } else {
      showToast(result.message || 'No se pudo exportar', 'info')
    }
  } catch (e) {
    showToast('Error al exportar', 'error')
  }
}
</script>

<template>
  <div class="reports-view">
    <!-- Filters Toolbar -->
    <div class="reports-toolbar">
      <div class="period-selector glass-panel">
        <Calendar :size="16" class="toolbar-icon" />
        <button
          v-for="p in periods"
          :key="p.value"
          class="period-btn"
          :class="{ active: selectedPeriod === p.value }"
          @click="selectedPeriod = p.value"
        >
          {{ p.label }}
        </button>
      </div>

      <div class="advanced-filters">
        <div class="filter-group glass-panel">
          <Filter :size="16" class="toolbar-icon" />
          <select v-model="selectedCategory" class="toolbar-select">
            <option v-for="cat in categories" :key="cat" :value="cat">
              {{ cat === 'Todas' ? 'Todas las categorías' : cat }}
            </option>
          </select>
        </div>

        <div class="filter-group glass-panel">
          <Package :size="16" class="toolbar-icon" />
          <select v-model="selectedProduct" class="toolbar-select">
            <option value="Todos">Todos los productos</option>
            <option v-for="prod in filteredProductsList" :key="prod.id" :value="prod.id">
              {{ prod.nombre }}
            </option>
          </select>
        </div>

        <BaseButton variant="secondary" size="sm" @click="handleExport">
          <Download :size="16" />
          CSV
        </BaseButton>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="loading-overlay">
      <div class="loading-spinner" />
    </div>

    <template v-else>
      <!-- Summary Cards -->
      <SummaryCards :summary="summary" />

      <!-- Chart -->
      <GlassCard padding="var(--space-xl)">
        <h3 class="section-title">Evolución de Ventas</h3>
        <SalesChart :data="chartData" :period="selectedPeriod" />
      </GlassCard>

      <!-- Top Products Grid -->
      <div class="top-products-layout">
        <GlassCard padding="var(--space-xl)" class="top-products-pie">
          <h3 class="section-title">Top 5 Productos (Unidades)</h3>
          <TopProductsPie :data="topProducts" />
        </GlassCard>

        <div class="top-products-table">
          <h3 class="section-title">Detalle de Productos</h3>
          <TopProductsTable :products="topProducts" />
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.reports-view {
  display: flex;
  flex-direction: column;
  gap: var(--space-xl);
}

.reports-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-lg);
  flex-wrap: wrap;
}

.glass-panel {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  background: var(--bg-surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 4px;
}

.toolbar-icon {
  color: var(--text-tertiary);
  margin-left: 8px;
  flex-shrink: 0;
}

.period-btn {
  padding: 6px 14px;
  border: none;
  border-radius: var(--radius-md);
  background: transparent;
  font-family: var(--font-family);
  font-size: var(--font-xs);
  font-weight: 600;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.period-btn:hover {
  color: var(--text-primary);
  background: var(--bg-hover);
}

.period-btn.active {
  background: linear-gradient(135deg, var(--primary), var(--accent));
  color: white;
  box-shadow: 0 2px 8px hsla(var(--primary-h), var(--primary-s), 60%, 0.3);
}

.advanced-filters {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.filter-group {
  padding: 2px;
}

.toolbar-select {
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-family: var(--font-family);
  font-size: var(--font-xs);
  font-weight: 500;
  padding: 6px 28px 6px 8px;
  outline: none;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%239CA3AF' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
}

.section-title {
  font-size: var(--font-md);
  font-weight: 700;
  margin-bottom: var(--space-lg);
  color: var(--text-primary);
}

.top-products-layout {
  display: grid;
  grid-template-columns: 350px 1fr;
  gap: var(--space-xl);
  margin-bottom: var(--space-xl);
}

.loading-overlay {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-3xl);
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--border-color);
  border-top-color: var(--primary);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@media (max-width: 1200px) {
  .top-products-layout {
    grid-template-columns: 1fr;
  }
}
</style>
