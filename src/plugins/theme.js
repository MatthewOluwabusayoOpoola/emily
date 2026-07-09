import { theme } from '../config/theme.js'

function toKebab(str) {
  return str.replace(/([A-Z])/g, (match) => `-${match.toLowerCase()}`)
}

function flattenTheme(obj, prefix = '') {
  const props = {}
  for (const [key, value] of Object.entries(obj)) {
    const kebabKey = toKebab(key)
    const fullKey = prefix ? `${prefix}-${kebabKey}` : kebabKey
    if (typeof value === 'object' && value !== null) {
      Object.assign(props, flattenTheme(value, fullKey))
    } else {
      props[`--${fullKey}`] = value
    }
  }
  return props
}

export const themePlugin = {
  install() {
    const props = flattenTheme(theme)
    const root = document.documentElement
    for (const [prop, value] of Object.entries(props)) {
      root.style.setProperty(prop, String(value))
    }
  },
}
