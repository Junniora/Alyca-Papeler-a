<script setup>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { Package, ShoppingCart, BarChart3 } from 'lucide-vue-next'

const router = useRouter()
const route = useRoute()
const isExpanded = ref(false)

const navItems = [
  { path: '/ventas', label: 'Ventas', icon: ShoppingCart },
  { path: '/inventario', label: 'Inventario', icon: Package },
  { path: '/reportes', label: 'Reportes', icon: BarChart3 }
]

function isActive(path) {
  return route.path === path
}

function navigate(path) {
  router.push(path)
}
</script>

<template>
  <aside
    class="sidebar glass-sidebar"
    :class="{ expanded: isExpanded }"
    @mouseenter="isExpanded = true"
    @mouseleave="isExpanded = false"
  >
    <!-- Logo -->
    <div class="sidebar-logo">
      <div class="logo-mark">
        <span class="logo-letter">A</span>
      </div>
      <Transition name="slide-right">
        <span v-if="isExpanded" class="logo-text">AlyCa</span>
      </Transition>
    </div>

    <!-- Navigation -->
    <nav class="sidebar-nav">
      <button
        v-for="item in navItems"
        :key="item.path"
        class="nav-item"
        :class="{ active: isActive(item.path) }"
        @click="navigate(item.path)"
        :title="item.label"
      >
        <div class="nav-icon-wrapper">
          <component :is="item.icon" :size="20" class="nav-icon" />
        </div>
        <Transition name="slide-right">
          <span v-if="isExpanded" class="nav-label">{{ item.label }}</span>
        </Transition>
        <div v-if="isActive(item.path)" class="nav-indicator" />
      </button>
    </nav>

    <!-- Footer -->
    <div class="sidebar-footer">
      <Transition name="slide-right">
        <span v-if="isExpanded" class="sidebar-version">v1.0.0</span>
      </Transition>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: var(--sidebar-width);
  height: 100vh;
  display: flex;
  flex-direction: column;
  padding: var(--space-md) var(--space-sm);
  transition: width var(--transition-base);
  z-index: 100;
  overflow: hidden;
  flex-shrink: 0;
}

.sidebar.expanded {
  width: var(--sidebar-expanded);
}

/* Logo */
.sidebar-logo {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-sm);
  margin-bottom: var(--space-xl);
  -webkit-app-region: drag;
}

.logo-mark {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, var(--primary), var(--accent));
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 2px 12px hsla(var(--primary-h), var(--primary-s), 60%, 0.35);
}

.logo-letter {
  color: white;
  font-size: var(--font-xl);
  font-weight: 800;
  letter-spacing: -0.02em;
}

.logo-text {
  font-size: var(--font-lg);
  font-weight: 800;
  background: linear-gradient(135deg, var(--primary), var(--accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  white-space: nowrap;
}

/* Navigation */
.sidebar-nav {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.nav-item {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md);
  border: none;
  background: transparent;
  border-radius: var(--radius-md);
  cursor: pointer;
  color: var(--text-secondary);
  transition: all var(--transition-fast);
  position: relative;
  font-family: var(--font-family);
  font-size: var(--font-base);
  font-weight: 500;
  white-space: nowrap;
  -webkit-app-region: no-drag;
}

.nav-item:hover {
  background: var(--bg-hover);
  color: var(--text-primary);
}

.nav-item.active {
  color: var(--primary);
  background: var(--primary-subtle);
}

.nav-icon-wrapper {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}

.nav-item.active .nav-icon-wrapper {
  background: linear-gradient(135deg, var(--primary), var(--accent));
  box-shadow: 0 2px 8px hsla(var(--primary-h), var(--primary-s), 60%, 0.3);
}

.nav-item.active .nav-icon {
  color: white;
}

.nav-label {
  white-space: nowrap;
}

.nav-indicator {
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 3px;
  height: 20px;
  border-radius: 0 var(--radius-full) var(--radius-full) 0;
  background: linear-gradient(180deg, var(--primary), var(--accent));
}

/* Footer */
.sidebar-footer {
  padding: var(--space-md) var(--space-sm);
}

.sidebar-version {
  font-size: var(--font-xs);
  color: var(--text-tertiary);
  white-space: nowrap;
}
</style>
