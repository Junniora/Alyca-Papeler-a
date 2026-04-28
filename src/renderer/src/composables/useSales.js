import { ref, computed } from 'vue'

export function useSales() {
  const cart = ref([])
  const moneyReceived = ref(0)
  const processing = ref(false)
  const error = ref(null)

  const cartTotal = computed(() => {
    return cart.value.reduce((sum, item) => sum + item.precio * item.cantidad, 0)
  })

  const cartCount = computed(() => {
    return cart.value.reduce((sum, item) => sum + item.cantidad, 0)
  })

  const change = computed(() => {
    const diff = moneyReceived.value - cartTotal.value
    return diff >= 0 ? diff : 0
  })

  const canFinalize = computed(() => {
    return (
      cart.value.length > 0 &&
      moneyReceived.value >= cartTotal.value &&
      !processing.value
    )
  })

  function addToCart(product) {
    const existing = cart.value.find((item) => item.id === product.id)
    if (existing) {
      if (existing.cantidad < product.stock) {
        existing.cantidad++
      }
    } else {
      if (product.stock > 0) {
        cart.value.push({
          id: product.id,
          nombre: product.nombre,
          precio: product.precio,
          cantidad: 1,
          stock: product.stock
        })
      }
    }
  }

  function removeFromCart(productId) {
    cart.value = cart.value.filter((item) => item.id !== productId)
  }

  function updateQuantity(productId, cantidad) {
    const item = cart.value.find((i) => i.id === productId)
    if (item) {
      if (cantidad <= 0) {
        removeFromCart(productId)
      } else if (cantidad <= item.stock) {
        item.cantidad = cantidad
      }
    }
  }

  function clearCart() {
    cart.value = []
    moneyReceived.value = 0
  }

  async function finalizeSale() {
    if (!canFinalize.value) return null
    processing.value = true
    error.value = null

    try {
      const saleData = {
        total: cartTotal.value,
        recibido: moneyReceived.value,
        cambio: change.value,
        items: cart.value.map((item) => ({
          producto_id: item.id,
          cantidad: item.cantidad,
          precio_unitario: item.precio
        }))
      }

      const result = await window.api.createSale(saleData)
      const saleChange = change.value
      clearCart()
      return { ...result, cambio: saleChange }
    } catch (e) {
      error.value = e.message
      throw e
    } finally {
      processing.value = false
    }
  }

  return {
    cart,
    moneyReceived,
    processing,
    error,
    cartTotal,
    cartCount,
    change,
    canFinalize,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    finalizeSale
  }
}
