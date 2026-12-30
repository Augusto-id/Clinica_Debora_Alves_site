import { useEffect } from 'react'

// "anima" é decidido no index.html: desligado para quem pede menos movimento no aparelho
export const anima = () => document.documentElement.classList.contains('anima')

// Mostra os elementos com data-surge quando entram na tela (uma vez só)
export function useSurgir(chave) {
  useEffect(() => {
    const alvos = document.querySelectorAll('[data-surge]:not([data-visto])')
    if (!anima()) return alvos.forEach((e) => e.setAttribute('data-visto', ''))
    const ver = new IntersectionObserver(
      (itens) => itens.forEach((i) => {
        if (!i.isIntersecting) return
        i.target.setAttribute('data-visto', '')
        ver.unobserve(i.target)
      }),
      { threshold: 0.18, rootMargin: '0px 0px -6% 0px' },
    )
    alvos.forEach((e) => ver.observe(e))
    return () => ver.disconnect()
  }, [chave])
}

// Guarda em --p (0 a 1) quanto do elemento já passou pela tela, para as animações ligadas à rolagem
export function useProgresso(ref, { inicio = 0.85, fim = 0.35 } = {}) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!anima()) return el.style.setProperty('--p', 1)
    let pedido = 0
    const medir = () => {
      pedido = 0
      const r = el.getBoundingClientRect()
      const h = window.innerHeight
      const p = (h * inicio - r.top) / (r.height + h * (inicio - fim))
      el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4))
    }
    const pedir = () => { pedido ||= requestAnimationFrame(medir) }
    medir()
    window.addEventListener('scroll', pedir, { passive: true })
    window.addEventListener('resize', pedir)
    return () => {
      cancelAnimationFrame(pedido)
      window.removeEventListener('scroll', pedir)
      window.removeEventListener('resize', pedir)
    }
  }, [ref, inicio, fim])
}
