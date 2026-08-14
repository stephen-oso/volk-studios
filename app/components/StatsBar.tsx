'use client'

import { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'

const stats = [
  { value: 580,  suffix: '',   label: 'Brake Horsepower' },
  { value: 1240, suffix: 'kg',  label: 'Kerb Weight' },
  { value: 3.6,  suffix: 's',  label: '0–60 mph' },
  { value: 10,   suffix: '',   label: 'Builds Per Year' },
]

function StatItem({ value, suffix, label, inView }: {
  value: number; suffix: string; label: string; inView: boolean
}) {
  const elRef = useRef<HTMLSpanElement>(null)
  const hasRun = useRef(false)

  useEffect(() => {
    if (!inView || hasRun.current || !elRef.current) return
    hasRun.current = true

    const isDecimal = value % 1 !== 0
    const duration = 1400
    const start = performance.now()

    function tick(now: number) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = isDecimal
        ? (value * eased).toFixed(1)
        : Math.round(value * eased)
      if (elRef.current) elRef.current.textContent = String(current)
      if (progress < 1) requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [inView, value])

  return (
    <div style={{ textAlign: 'center', padding: '0 1rem' }}>
      <div style={{
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'center',
        gap: '0.15em',
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(3.5rem, 8vw, 7rem)',
        fontWeight: 400,
        lineHeight: 1,
        color: '#fff',
        letterSpacing: '-0.02em',
        marginBottom: '0.5rem',
      }}>
        <span ref={elRef}>0</span>
        {suffix && <span style={{ color: 'var(--accent)', fontSize: '0.45em', letterSpacing: 0 }}>{suffix.trim()}</span>}
      </div>
      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.65rem',
        letterSpacing: '0.25em',
        textTransform: 'uppercase',
        color: 'var(--dim)',
      }}>
        {label}
      </p>
    </div>
  )
}

export default function StatsBar() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section
      ref={ref}
      style={{
        background: '#000',
        borderTop: '1px solid rgba(200,169,110,0.12)',
        padding: 'clamp(4rem, 8vw, 7rem) clamp(1.5rem, 5vw, 5rem)',
      }}
    >
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '3rem 1rem',
        maxWidth: '1000px',
        margin: '0 auto',
      }}>
        {stats.map((s) => (
          <StatItem key={s.label} {...s} inView={inView} />
        ))}
      </div>
    </section>
  )
}
