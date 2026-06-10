import { onMounted, onBeforeUnmount } from 'vue'

export function useDragScroll(trackRef) {
  function scrollByViewport(direction) {
    const el = trackRef.value
    if (!el) return
    el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: 'smooth' })
  }

  function scrollByCards(direction, count = 1) {
    const el = trackRef.value
    if (!el) return
    const first = el.firstElementChild
    if (!first) {
      el.scrollBy({ left: direction * el.clientWidth * 0.9, behavior: 'smooth' })
      return
    }
    const styles = getComputedStyle(el)
    const gap = parseFloat(styles.columnGap || styles.gap || '0') || 0
    const step = first.getBoundingClientRect().width + gap
    el.scrollBy({ left: direction * step * count, behavior: 'smooth' })
  }

  const isDesktopPointer = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches

  function onWheel(e) {
    if (!isDesktopPointer()) return
    if (e.shiftKey || Math.abs(e.deltaX) > 0) {
      e.preventDefault()
    }
  }

  onMounted(() => {
    const el = trackRef.value
    if (!el) return
    el.addEventListener('wheel', onWheel, { passive: false })
  })

  onBeforeUnmount(() => {
    const el = trackRef.value
    if (!el) return
    el.removeEventListener('wheel', onWheel)
  })

  return { scrollByViewport, scrollByCards }
}
