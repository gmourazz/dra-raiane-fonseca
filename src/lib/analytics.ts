declare global {
  interface Window {
    dataLayer: Record<string, unknown>[]
  }
}

export function trackWhatsAppClick(source: string) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event: 'whatsapp_click',
    whatsapp_source: source,
  })
}
