// Browsers can disable session storage even when JavaScript is enabled.
export function readSession(key: string) {
  try { return sessionStorage.getItem('dk-' + key) } catch { return null }
}

export function saveSession(key: string, value: string | null) {
  try {
    if (value === null) sessionStorage.removeItem('dk-' + key)
    else sessionStorage.setItem('dk-' + key, value)
  } catch { /* The current page still works in memory. */ }
}
