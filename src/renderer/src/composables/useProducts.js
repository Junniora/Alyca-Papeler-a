import { ref } from 'vue'

const products = ref([])
const loading = ref(false)
const error = ref(null)

export function useProducts() {
  async function fetchProducts() {
    loading.value = true
    error.value = null
    try {
      products.value = await window.api.getProducts()
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function searchProducts(query) {
    if (!query || query.trim() === '') {
      return fetchProducts()
    }
    loading.value = true
    error.value = null
    try {
      products.value = await window.api.searchProducts(query)
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function createProduct(data) {
    error.value = null
    try {
      const newProduct = await window.api.createProduct(data)
      products.value.push(newProduct)
      products.value.sort((a, b) => a.nombre.localeCompare(b.nombre))
      return newProduct
    } catch (e) {
      error.value = e.message
      throw e
    }
  }

  async function updateProduct(data) {
    error.value = null
    try {
      const updated = await window.api.updateProduct(data)
      const index = products.value.findIndex((p) => p.id === data.id)
      if (index !== -1) products.value[index] = { ...products.value[index], ...updated }
      return updated
    } catch (e) {
      error.value = e.message
      throw e
    }
  }

  async function deleteProduct(id) {
    error.value = null
    try {
      await window.api.deleteProduct(id)
      products.value = products.value.filter((p) => p.id !== id)
    } catch (e) {
      error.value = e.message
      throw e
    }
  }

  return {
    products,
    loading,
    error,
    fetchProducts,
    searchProducts,
    createProduct,
    updateProduct,
    deleteProduct
  }
}
