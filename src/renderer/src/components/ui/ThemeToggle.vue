<script setup>
import { Sun, Moon } from 'lucide-vue-next'
import { useTheme } from '@/composables/useTheme'

const { theme, toggleTheme } = useTheme()
</script>

<template>
  <button class="theme-toggle" @click="toggleTheme" :aria-label="theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'">
    <div class="toggle-track" :class="{ dark: theme === 'dark' }">
      <div class="toggle-thumb">
        <Transition name="scale-fade" mode="out-in">
          <Sun v-if="theme === 'dark'" :size="14" class="toggle-icon" key="sun" />
          <Moon v-else :size="14" class="toggle-icon" key="moon" />
        </Transition>
      </div>
    </div>
  </button>
</template>

<style scoped>
.theme-toggle {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: var(--radius-full);
  transition: opacity var(--transition-fast);
}

.theme-toggle:hover {
  opacity: 0.8;
}

.toggle-track {
  width: 48px;
  height: 26px;
  border-radius: var(--radius-full);
  background: linear-gradient(135deg, hsl(35, 90%, 60%), hsl(45, 95%, 55%));
  padding: 3px;
  transition: background var(--transition-base);
  position: relative;
}

.toggle-track.dark {
  background: linear-gradient(135deg, hsl(230, 60%, 35%), hsl(260, 60%, 45%));
}

.toggle-thumb {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform var(--transition-base);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.2);
}

.toggle-track.dark .toggle-thumb {
  transform: translateX(22px);
}

.toggle-icon {
  color: hsl(230, 20%, 30%);
}
</style>
