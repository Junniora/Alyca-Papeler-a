<script setup>
import { ref, watch, computed } from 'vue'
import { Search, Plus } from 'lucide-vue-next'

const props = defineProps({
  products: { type: Array, default: () => [] }
})

const emit = defineEmits(['add-to-cart'])

const query = ref('')
const selectedCategory = ref('Todas')
const filtered = ref([])

const categories = computed(() => {
  const productCats = props.products.map((p) => p.categoria || 'General')
  const allCats = new Set(['Todas', 'General', 'Papelería', 'Escritura', 'Arte', 'Oficina', 'Escolar', 'Tecnología', 'Otros', ...productCats])
  return ['Todas', ...Array.from(allCats).filter((c) => c !== 'Todas').sort()]
})

watch(
  [query, selectedCategory],
  ([newQuery, newCat]) => {
    let result = props.products.filter((p) => p.stock > 0)
    
    if (newCat !== 'Todas') {
      result = result.filter((p) => (p.categoria || 'General') === newCat)
    }

    if (newQuery.trim()) {
      const q = newQuery.toLowerCase()
      result = result.filter((p) => p.nombre.toLowerCase().includes(q))
    }

    filtered.value = result
  },
  { immediate: true }
)

watch(
  () => props.products,
  () => {
    if (!query.value.trim()) {
      filtered.value = props.products.filter((p) => p.stock > 0)
    }
  },
  { deep: true }
)

function formatPrice(price) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
  }).format(price)
}
</script>

<template>
  <div class="product-search">
    <div class="search-wrapper">
      <Search class="search-icon" :size="18" />
      <input
        v-model="query"
        type="text"
        class="search-input glass-input"
        placeholder="Buscar producto para agregar..."
      />
    </div>

    <!-- Category Filters -->
    <div class="category-filters">
      <div class="filter-pills">
        <button
          v-for="cat in categories"
          :key="cat"
          class="filter-pill"
          :class="{ active: selectedCategory === cat }"
          @click="selectedCategory = cat"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <div class="products-grid">
      <button
        v-for="product in filtered"
        :key="product.id"
        class="product-card"
        @click="emit('add-to-cart', product)"
      >
        <div class="card-info">
          <span class="card-name">{{ product.nombre }}</span>
          <span class="card-category">{{ product.categoria }}</span>
        </div>
        <div class="card-meta">
          <span class="card-price">{{ formatPrice(product.precio) }}</span>
          <span class="card-stock">Stock: {{ product.stock }}</span>
        </div>
        <div class="card-add">
          <Plus :size="16" />
        </div>
      </button>

      <div v-if="filtered.length === 0" class="no-results">
        <p>No se encontraron productos</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-search {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  height: 100%;
}

.search-wrapper {
  position: relative;
}

.search-icon {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-tertiary);
  pointer-events: none;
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

.category-filters {
  display: flex;
  align-items: center;
}

.filter-pills {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  overflow-x: auto;
  padding-bottom: 2px;
}

.filter-pills::-webkit-scrollbar {
  height: 0;
}

.filter-pill {
  padding: 4px 12px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-full);
  background: transparent;
  font-family: var(--font-family);
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
  flex-shrink: 0;
}

.filter-pill:hover {
  background: var(--bg-hover);
  border-color: var(--text-tertiary);
  color: var(--text-primary);
}

.filter-pill.active {
  background: linear-gradient(135deg, var(--primary), var(--accent));
  color: white;
  border-color: transparent;
  box-shadow: 0 2px 8px hsla(var(--primary-h), var(--primary-s), 60%, 0.3);
}

.products-grid {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  padding-right: var(--space-xs);
}

.product-card {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: all var(--transition-fast);
  text-align: left;
  font-family: var(--font-family);
}

.product-card:hover {
  background: var(--bg-hover);
  border-color: var(--primary);
  transform: translateX(4px);
}

.product-card:active {
  transform: scale(0.98);
}

.card-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.card-name {
  font-size: var(--font-base);
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-category {
  font-size: var(--font-xs);
  color: var(--text-tertiary);
}

.card-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
}

.card-price {
  font-size: var(--font-base);
  font-weight: 700;
  color: var(--primary);
  font-variant-numeric: tabular-nums;
}

.card-stock {
  font-size: var(--font-xs);
  color: var(--text-tertiary);
  font-variant-numeric: tabular-nums;
}

.card-add {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: var(--radius-sm);
  background: var(--primary-subtle);
  color: var(--primary);
  flex-shrink: 0;
  transition: all var(--transition-fast);
}

.product-card:hover .card-add {
  background: var(--primary);
  color: white;
}

.no-results {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-3xl);
  color: var(--text-tertiary);
  font-size: var(--font-sm);
}
</style>
