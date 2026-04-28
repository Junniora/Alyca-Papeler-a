<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'

const route = useRoute()

const pageTitle = computed(() => {
  return route.name || 'AlyCa'
})
</script>

<template>
  <header class="app-header drag-region">
    <div class="header-left no-drag">
      <h1 class="page-title">{{ pageTitle }}</h1>
    </div>
    <div class="header-right no-drag">
      <ThemeToggle />
    </div>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-lg) var(--space-2xl);
  padding-top: 44px;
  height: 84px;
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
}

.page-title {
  font-size: var(--font-xl);
  font-weight: 700;
  letter-spacing: -0.03em;
  color: var(--text-primary);
}

.header-right {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}
</style>
