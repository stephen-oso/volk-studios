'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const specs = [
  { label: 'Build Designation', value: 'VS-001 — Pearl Fastback' },
  { label: 'Platform', value: '1969 Fastback — fully stripped and rebuilt' },
  { label: 'Engine', value: '427 cu.in. LS3 V8 — bored and stroked' },
  { label: 'Output', value: '580 bhp / 560 lb-ft torque' },
  { label: 'Transmission', value: 'Tremec T-56 Magnum 6-speed manual' },
  { label: 'Kerb Weight', value: '1,240 kg — full carbon bodywork' },
  { label: '0–60 mph', value: '3.6 seconds (dyno verified)' },
  { label: 'Suspension', value: 'Öhlins three-way coilover, custom geometry' },
  { label: 'Body', value: 'Pre-preg carbon over custom chromoly tube chassis' },
  { label: 'Interior', value: 'Connolly hide, Alcantara, billet aluminium' },
]

export default function SpecsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })

  const fade = (i: number) => ({
    initial: { opacity: 0, y: 28 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.65, delay: i * 0.07, ease: [0.25, 0, 0, 1] },
  })

  return (
    <section
      ref={ref}
      style={{
        background: '#000',
        padding: 'clamp(6rem, 12vw, 10rem) clamp(1.5rem, 7vw, 7rem)',
        borderTop: '1px solid rgba(200,169,110,0.12)',
      }}
    >
      <motion.div {...fade(0)} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ width: '2rem', height: '1px', background: 'var(--accent)' }} />
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.65rem',
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: 'var(--accent)',
        }}>
          Technical Specifications
        </p>
      </motion.div>

      <motion.h2 {...fade(1)} style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(2.4rem, 5vw, 4.2rem)',
        fontWeight: 400,
        lineHeight: 1.1,
        marginBottom: 'clamp(4rem, 8vw, 7rem)',
        maxWidth: '680px',
      }}>
        The architecture<br />
        <em style={{ color: '#E5E5E5', fontStyle: 'italic' }}>of obsession.</em>
      </motion.h2>

      <div style={{ maxWidth: '760px' }}>
        {specs.map((s, i) => (
          <motion.div
            key={s.label}
            {...fade(i + 2)}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem',
              padding: '1.4rem 0',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.72rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
            }}>
              {s.label}
            </span>
            <span style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              fontSize: '0.95rem',
              color: '#E5E5E5',
              lineHeight: 1.5,
            }}>
              {s.value}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
