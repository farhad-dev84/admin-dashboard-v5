export function saveToStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function loadFromStorage(key) {
  const saved = localStorage.getItem(key)
  return saved ? JSON.parse(saved) : null
}
