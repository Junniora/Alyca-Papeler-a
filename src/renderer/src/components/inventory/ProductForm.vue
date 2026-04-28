<script setup>
import { ref, watch, computed } from 'vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const props = defineProps({
  product: { type: Object, default: null },
  loading: { type: Boolean, default: false }
})

const emit = defineEmits(['submit', 'cancel'])

const form = ref({
  nombre: '',
  precio: '',
  stock: '',
  categoria: '',
  descripcion: ''
})

const errors = ref({})

watch(
  () => props.product,
  (p) => {
    if (p) {
      form.value = {
        nombre: p.nombre || '',
        precio: p.precio?.toString() || '',
        stock: p.stock?.toString() || '',
        categoria: p.categoria || '',
        descripcion: p.descripcion || ''
      }
    } else {
      form.value = { nombre: '', precio: '', stock: '', categoria: '', descripcion: '' }
    }
  },
  { immediate: true }
)

const isEditing = computed(() => !!props.product?.id)

function validate() {
  errors.value = {}
  if (!form.value.nombre.trim()) {
    errors.value.nombre = 'El nombre es obligatorio'
  }
  if (!form.value.precio || parseFloat(form.value.precio) <= 0) {
    errors.value.precio = 'El precio debe ser mayor a 0'
  }
  if (form.value.stock === '' || parseInt(form.value.stock) < 0) {
    errors.value.stock = 'El stock no puede ser negativo'
  }
  return Object.keys(errors.value).length === 0
}

function handleSubmit() {
  if (!validate()) return
  emit('submit', {
    ...(props.product?.id ? { id: props.product.id } : {}),
    nombre: form.value.nombre.trim(),
    precio: parseFloat(form.value.precio),
    stock: parseInt(form.value.stock),
    categoria: form.value.categoria.trim() || 'General',
    descripcion: form.value.descripcion.trim() || ''
  })
}

const categories = ['General', 'Papelería', 'Escritura', 'Arte', 'Oficina', 'Escolar', 'Tecnología', 'Otros']
</script>

<template>
  <form class="product-form" @submit.prevent="handleSubmit">
    <BaseInput
      id="product-name"
      v-model="form.nombre"
      label="Nombre del producto"
      placeholder="Ej: Cuaderno profesional"
      :error="errors.nombre"
    />

    <div class="form-row">
      <BaseInput
        id="product-price"
        v-model="form.precio"
        label="Precio ($)"
        type="number"
        placeholder="0.00"
        step="0.01"
        min="0"
        :error="errors.precio"
      />
      <BaseInput
        id="product-stock"
        v-model="form.stock"
        label="Stock"
        type="number"
        placeholder="0"
        :error="errors.stock"
      />
    </div>

    <div class="form-field">
      <label for="product-category" class="field-label">Categoría</label>
      <select
        id="product-category"
        v-model="form.categoria"
        class="field-select glass-input"
      >
        <option value="">General</option>
        <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
      </select>
    </div>

    <div class="form-field">
      <label for="product-desc" class="field-label">Descripción (Opcional)</label>
      <textarea
        id="product-desc"
        v-model="form.descripcion"
        class="field-textarea glass-input"
        placeholder="Añade detalles sobre el producto..."
        rows="3"
      ></textarea>
    </div>

    <div class="form-actions">
      <BaseButton variant="secondary" @click="$emit('cancel')">Cancelar</BaseButton>
      <BaseButton variant="primary" :loading="loading" @click="handleSubmit">
        {{ isEditing ? 'Guardar cambios' : 'Agregar producto' }}
      </BaseButton>
    </div>
  </form>
</template>

<style scoped>
.product-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-lg);
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.field-label {
  font-size: var(--font-sm);
  font-weight: 500;
  color: var(--text-secondary);
  padding-left: 2px;
}

.field-select {
  padding: 10px 14px;
  font-family: var(--font-family);
  font-size: var(--font-base);
  color: var(--text-primary);
  outline: none;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%239CA3AF' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  padding-right: 36px;
}

.field-textarea {
  width: 100%;
  padding: 10px 14px;
  font-family: var(--font-family);
  font-size: var(--font-base);
  color: var(--text-primary);
  outline: none;
  resize: vertical;
  min-height: 80px;
}

.field-textarea::placeholder {
  color: var(--text-tertiary);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-sm);
  padding-top: var(--space-md);
}
</style>
