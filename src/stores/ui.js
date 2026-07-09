import { defineStore } from 'pinia'
import { ref, reactive } from 'vue'

export const useUiStore = defineStore('ui', () => {
  const mobileMenuOpen = ref(false)
  const cursor = reactive({
    isActive: false,
    x: 0,
    y: 0,
    label: 'View',
  })

  function openMenu() { mobileMenuOpen.value = true }
  function closeMenu() { mobileMenuOpen.value = false }
  function toggleMenu() { mobileMenuOpen.value = !mobileMenuOpen.value }

  function activateCursor(label = 'View') {
    cursor.isActive = true
    cursor.label = label
  }
  function deactivateCursor() {
    cursor.isActive = false
  }
  function updateCursorPosition(x, y) {
    cursor.x = x
    cursor.y = y
  }

  return {
    mobileMenuOpen,
    cursor,
    openMenu,
    closeMenu,
    toggleMenu,
    activateCursor,
    deactivateCursor,
    updateCursorPosition,
  }
})
