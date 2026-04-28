import { ref, watchEffect } from 'vue'

const theme = ref(localStorage.getItem('alyca-theme') || 'dark')

export function useTheme() {
  function setTheme(newTheme) {
    theme.value = newTheme
    document.documentElement.setAttribute('data-theme', newTheme)
    localStorage.setItem('alyca-theme', newTheme)
  }

  function toggleTheme() {
    setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  // Initialize on first use
  watchEffect(() => {
    document.documentElement.setAttribute('data-theme', theme.value)
  })

  return {
    theme,
    setTheme,
    toggleTheme
  }
}
