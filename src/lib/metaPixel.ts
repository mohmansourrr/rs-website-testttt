import { META_PIXEL_ID } from '../data/site'

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void
  queue: unknown[][]
  push: Fbq
  loaded: boolean
  version: string
}

declare global {
  interface Window {
    fbq?: Fbq
    _fbq?: Fbq
  }
}

/**
 * Meta's standard base code: queues calls until fbevents.js has loaded, then
 * records a PageView.
 *
 * Runs on the live domain only, so previews and local builds never add visits
 * to the real statistics. With no pixel id configured, nothing is loaded.
 */
export function initMetaPixel() {
  if (!META_PIXEL_ID || window.fbq) return
  if (window.location.hostname !== 'rsstainless.com') return

  const fbq = ((...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod(...args)
    else fbq.queue.push(args)
  }) as Fbq
  fbq.push = fbq
  fbq.loaded = true
  fbq.version = '2.0'
  fbq.queue = []
  window.fbq = fbq
  window._fbq ??= fbq

  const script = document.createElement('script')
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(script)

  fbq('init', META_PIXEL_ID)
  fbq('track', 'PageView')
}

/**
 * Records a delivered enquiry as Meta's standard Lead event. Sends none of the
 * enquiry itself. Does nothing where the pixel is not running.
 */
export function trackLead() {
  window.fbq?.('track', 'Lead')
}
