export function setStorage(key: string, data: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (e) {
    console.error('Storage set error:', e)
  }
}

export function getStorage<T = unknown>(key: string, defaultValue?: T): T | undefined {
  try {
    const data = localStorage.getItem(key)
    if (data === null) {
      return defaultValue
    }
    return JSON.parse(data)
  } catch (e) {
    console.error('Storage get error:', e)
    return defaultValue
  }
}

export function removeStorage(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch (e) {
    console.error('Storage remove error:', e)
  }
}

export function clearStorage(): void {
  try {
    localStorage.clear()
  } catch (e) {
    console.error('Storage clear error:', e)
  }
}
