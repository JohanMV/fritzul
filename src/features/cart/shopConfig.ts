const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.trim() || '51916842610'
export const shopConfig = {
  email: import.meta.env.VITE_CONTACT_EMAIL?.trim() || undefined,
  instagram: safeProfile(import.meta.env.VITE_INSTAGRAM_URL),
  tiktok: safeProfile(import.meta.env.VITE_TIKTOK_URL),
}

function safeProfile(value: string | undefined) {
  if (!value) return undefined
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.href : undefined
  } catch {
    return undefined
  }
}

export function whatsapp(message: string) {
  return whatsappNumber && /^\d{8,15}$/.test(whatsappNumber)
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    : undefined
}
