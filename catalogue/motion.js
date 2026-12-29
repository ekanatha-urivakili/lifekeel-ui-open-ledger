// Motion shared by the mockup pages. Everything stands still when reduced motion is asked for.
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches

// Figures count up to their value, keeping symbols and separators.
export function countUp(el) {
  const text = el.dataset.count
  const target = Number(text.replace(/[^0-9.]/g, ''))
  if (still || !target) return
  const [prefix, suffix] = [text.match(/^\D*/)[0], text.match(/\D*$/)[0]]
  const start = performance.now()
  const step = (now) => {
    const t = Math.min(1, (now - start) / 700)
    el.textContent = t < 1 ? `${prefix}${Math.round(target * (1 - (1 - t) ** 3)).toLocaleString('en-GB')}${suffix}` : text
    if (t < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

// Slide the highlight behind the pressed option.
export function place(group) {
  const on = group.querySelector('[aria-pressed="true"]')
  const thumb = group.querySelector('i')
  thumb.style.width = `${on.offsetWidth}px`
  thumb.style.height = `${on.offsetHeight}px`
  thumb.style.transform = `translate(${on.offsetLeft}px, ${on.offsetTop}px)`
}

// Blocks ease in as they scroll into view. Without this call they are simply visible.
export function reveal(elements) {
  if (still) return
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('in')
      entry.target.querySelectorAll('[data-count]').forEach(countUp)
      seen.unobserve(entry.target)
    }
  }, { threshold: 0.12 })
  for (const el of elements) {
    el.classList.add('reveal')
    seen.observe(el)
  }
}
