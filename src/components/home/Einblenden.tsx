'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import styles from './Einblenden.module.css'

/**
 * Blendet einen Bereich weich ein, sobald er beim Scrollen ins Bild kommt.
 * Ohne JavaScript oder bei „weniger Bewegung“ ist alles sofort sichtbar.
 */
export default function Einblenden({
  children,
  verzoegerung = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode
  verzoegerung?: number
  className?: string
  as?: 'div' | 'li' | 'section'
}) {
  const ref = useRef<HTMLElement | null>(null)
  const [zustand, setZustand] = useState<'start' | 'wartet' | 'sichtbar'>('start')

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Was beim Laden schon im Bild ist, bleibt einfach stehen.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return
    setZustand('wartet')
    const io = new IntersectionObserver(
      eintraege => {
        if (eintraege.some(e => e.isIntersecting)) {
          setZustand('sichtbar')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const klasse = `${styles.block} ${zustand === 'wartet' ? styles.wartet : ''} ${zustand === 'sichtbar' ? styles.sichtbar : ''} ${className}`
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={klasse} style={{ transitionDelay: zustand === 'sichtbar' ? `${verzoegerung}ms` : undefined }}>
      {children}
    </Tag>
  )
}
