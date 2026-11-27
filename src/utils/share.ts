export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fallback below if clipboard permission is blocked
    }
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    textarea.style.pointerEvents = 'none'
    document.body.appendChild(textarea)
    textarea.select()
    const copied = document.execCommand('copy')
    document.body.removeChild(textarea)
    return copied
  } catch {
    return false
  }
}

export function formatChallengeMessage(question: string): string {
  return `My friend challenged me with this card from Just a Safe Space: "${question}" — what's your answer?`
}

export async function shareCardQuestion(
  question: string
): Promise<'shared' | 'copied' | 'failed'> {
  const message = formatChallengeMessage(question)

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: 'Just a Safe Space',
        text: message,
      })
      return 'shared'
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return 'failed'
      }
      // Fall through to clipboard copy if share sheet isn't available
    }
  }

  const copied = await copyToClipboard(message)
  return copied ? 'copied' : 'failed'
}

