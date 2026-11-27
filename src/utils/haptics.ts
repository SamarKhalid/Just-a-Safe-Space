export function triggerHaptic(durationMs = 15) {
  if (typeof navigator === 'undefined') return
  try {
    if ('vibrate' in navigator && typeof navigator.vibrate === 'function') {
      navigator.vibrate(durationMs)
    }
  } catch {
    // Ignore on browsers/devices without vibration support
  }
}

