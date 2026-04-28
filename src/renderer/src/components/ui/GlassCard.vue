<script setup>
defineProps({
  variant: { type: String, default: 'default' },
  padding: { type: String, default: 'var(--space-xl)' },
  hoverable: { type: Boolean, default: false }
})
</script>

<template>
  <div class="glass-card-component" :class="[`variant-${variant}`, { hoverable }]" :style="{ padding }">
    <slot />
  </div>
</template>

<style scoped>
.glass-card-component {
  background: var(--glass-bg);
  backdrop-filter: blur(20px) saturate(1.6);
  -webkit-backdrop-filter: blur(20px) saturate(1.6);
  border: 1px solid var(--glass-border);
  border-radius: var(--radius-lg);
  box-shadow: 0 2px 16px var(--glass-shadow);
  transition: transform var(--transition-base),
              box-shadow var(--transition-base),
              border-color var(--transition-base);
}

.hoverable:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 32px var(--glass-shadow);
  border-color: rgba(255, 255, 255, 0.18);
}

.variant-primary {
  border-color: hsla(var(--primary-h), var(--primary-s), 60%, 0.2);
}

.variant-success {
  border-color: hsla(150, 70%, 42%, 0.2);
}

.variant-warning {
  border-color: hsla(35, 95%, 55%, 0.2);
}

.variant-accent {
  border-color: hsla(var(--accent-h), 70%, 60%, 0.2);
}
</style>
