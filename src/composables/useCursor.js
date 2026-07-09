import { ref, reactive, provide, inject } from 'vue'

const CURSOR_KEY = Symbol('cursor')

export function provideCursor() {
  const isActive = ref(false)
  const position = reactive({ x: 0, y: 0 })
  const label = ref('View')

  function activate(lbl = 'View') {
    isActive.value = true
    label.value = lbl
  }

  function deactivate() {
    isActive.value = false
  }

  function updatePosition(x, y) {
    position.x = x
    position.y = y
  }

  const cursor = { isActive, position, label, activate, deactivate, updatePosition }
  provide(CURSOR_KEY, cursor)
  return cursor
}

export function useCursor() {
  const cursor = inject(CURSOR_KEY, null)
  if (!cursor) {
    return {
      isActive: ref(false),
      position: reactive({ x: 0, y: 0 }),
      label: ref('View'),
      activate: () => {},
      deactivate: () => {},
      updatePosition: () => {},
    }
  }
  return cursor
}
