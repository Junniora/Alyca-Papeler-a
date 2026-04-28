<script setup>
import { ref, computed, onMounted, inject, watch } from 'vue'
import { Plus, Filter } from 'lucide-vue-next'
import SearchBar from '@/components/ui/SearchBar.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import ProductForm from '@/components/inventory/ProductForm.vue'
import ProductList from '@/components/inventory/ProductList.vue'
import { useProducts } from '@/composables/useProducts'

const showToast = inject('showToast')
const { products, loading, fetchProducts, searchProducts, createProduct, updateProduct, deleteProduct } = useProducts()

const searchQuery = ref('')
const selectedCategory = ref('Todas')
const showModal = ref(false)
const editingProduct = ref(null)
const formLoading = ref(false)

const defaultCategories = ['Todas', 'General', 'Papelería', 'Escritura', 'Arte', 'Oficina', 'Escolar', 'Tecnología', 'Otros']

// Compute unique categories from products + defaults
const categories = computed(() => {
  const productCats = products.value.map((p) => p.categoria || 'General')
  const allCats = new Set([...defaultCategories, ...productCats])
  return ['Todas', ...Array.from(allCats).filter((c) => c !== 'Todas').sort()]
})

// Filtered products by category
const filteredProducts = computed(() => {
  if (selectedCategory.value === 'Todas') return products.value
  return products.value.filter((p) => (p.categoria || 'General') === selectedCategory.value)
})

onMounted(() => {
  fetchProducts()
})

let searchTimeout = null
watch(searchQuery, (val) => {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    searchProducts(val)
  }, 250)
})

function selectCategory(cat) {
  selectedCategory.value = cat
}

function openCreateModal() {
  editingProduct.value = null
  showModal.value = true
}

function openEditModal(product) {
  editingProduct.value = { ...product }
  showModal.value = true
}

async function handleSubmit(data) {
  formLoading.value = true
  try {
    if (data.id) {
      await updateProduct(data)
      showToast('Producto actualizado correctamente', 'success')
    } else {
      await createProduct(data)
      showToast('Producto agregado correctamente', 'success')
    }
    showModal.value = false
  } catch (e) {
    showToast(e.message || 'Error al guardar', 'error')
  } finally {
    formLoading.value = false
  }
}

async function handleDelete(product) {
  if (confirm(`¿Eliminar "${product.nombre}"? Esta acción no se puede deshacer.`)) {
    try {
      await deleteProduct(product.id)
      showToast('Producto eliminado', 'success')
    } catch (e) {
      showToast(e.message || 'Error al eliminar', 'error')
    }
  }
}
</script>

<template>
  <div class="inventory-view">
    <!-- Toolbar -->
    <div class="toolbar">
      <SearchBar v-model="searchQuery" placeholder="Buscar productos..." />
      <BaseButton variant="primary" @click="openCreateModal">
        <Plus :size="18" />
        Agregar producto
      </BaseButton>
    </div>

    <!-- Category Filters -->
    <div class="category-filters">
      <Filter :size="16" class="filter-icon" />
      <div class="filter-pills">
        <button
          v-for="cat in categories"
          :key="cat"
          class="filter-pill"
          :class="{ active: selectedCategory === cat }"
          @click="selectCategory(cat)"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <!-- Product count -->
    <p class="product-count" v-if="!loading">
      {{ filteredProducts.length }} producto{{ filteredProducts.length !== 1 ? 's' : '' }}
      <span v-if="selectedCategory !== 'Todas'" class="filter-indicator">
        en {{ selectedCategory }}
      </span>
    </p>

    <!-- Product List -->
    <ProductList
      :products="filteredProducts"
      :loading="loading"
      @edit="openEditModal"
      @delete="handleDelete"
    />

    <!-- Create / Edit Modal -->
    <BaseModal
      :show="showModal"
      :title="editingProduct?.id ? 'Editar producto' : 'Nuevo producto'"
      @close="showModal = false"
    >
      <ProductForm
        :product="editingProduct"
        :loading="formLoading"
        @submit="handleSubmit"
        @cancel="showModal = false"
      />
    </BaseModal>
  </div>
</template>

<style scoped>
.inventory-view {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.toolbar {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
}

.toolbar :deep(.search-bar) {
  max-width: 400px;
}

/* Category Filters */
.category-filters {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.filter-icon {
  color: var(--text-tertiary);
  flex-shrink: 0;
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
  padding: 6px 16px;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-full);
  background: transparent;
  font-family: var(--font-family);
  font-size: var(--font-xs);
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

.product-count {
  font-size: var(--font-sm);
  color: var(--text-tertiary);
  font-weight: 500;
}

.filter-indicator {
  color: var(--primary);
  font-weight: 600;
}
</style>
