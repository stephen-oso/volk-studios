'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const features = [
  {
    label: 'Bespoke Tube Chassis',
    copy: 'Every tube measured, notched, and welded by hand. No jigs, no shortcuts — geometry dialled to your driving style before a single panel goes on.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="var(--accent)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="11" width="24" height="10" rx="1" />
        <line x1="4" y1="16" x2="28" y2="16" />
        <line x1="11" y1="11" x2="11" y2="21" />
        <line x1="21" y1="11" x2="21" y2="21" />
      </svg>
    ),
  },
  {
    label: 'Performance Powerplant',
    copy: 'Modern V8 bored, stroked, and tuned to a number you feel in your chest. Mapped on the dyno. Road-tested for 500 miles before delivery.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="var(--accent)" strokeWidth="1.25" strokeLinecap="round">
        <circle cx="16" cy="16" r="6" />
        <line x1="16" y1="4" x2="16" y2="10" />
        <line x1="16" y1="22" x2="16" y2="28" />
        <line x1="4" y1="16" x2="10" y2="16" />
        <line x1="22" y1="16" x2="28" y2="16" />
        <line x1="7.8" y1="7.8" x2="11.9" y2="11.9" />
        <line x1="20.1" y1="20.1" x2="24.2" y2="24.2" />
        <line x1="24.2" y1="7.8" x2="20.1" y2="11.9" />
        <line x1="11.9" y1="20.1" x2="7.8" y2="24.2" />
      </svg>
    ),
  },
  {
    label: 'Full Carbon Bodywork',
    copy: 'Factory steel replaced with hand-laid pre-preg carbon. Every panel lighter, stiffer, and finished to a standard the factory never attempted.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="var(--accent)" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="16,4 28,24 4,24" />
        <line x1="16" y1="4" x2="16" y2="24" />
        <line x1="10" y1="14" x2="22" y2="14" />
      </svg>
    ),
  },
  {
    label: 'Air Ride Suspension',
    copy: 'Corner-balanced to within a gram. Three-way adjustable dampers, programmable ride height, geometry set for your preferred circuit or daily route.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="var(--accent)" strokeWidth="1.25" strokeLinecap="round">
        <line x1="16" y1="4" x2="16" y2="20" />
        <path d="M10 10 Q16 4 22 10" />
        <ellipse cx="16" cy="24" rx="7" ry="4" />
        <line x1="9" y1="24" x2="23" y2="24" />
      </svg>
    ),
  },
  {
    label: 'Hand-stitched Interior',
    copy: 'Full Connolly hide, Alcantara headliner, billet aluminium detailing. Every surface chosen for weight, feel, and the way light moves across it at dusk.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="var(--accent)" strokeWidth="1.25" strokeLinecap="round">
        <rect x="5" y="9" width="22" height="14" rx="2" />
        <path d="M5 16 Q16 11 27 16" />
        <line x1="12" y1="9" x2="12" y2="23" />
        <line x1="20" y1="9" x2="20" y2="23" />
      </svg>
    ),
  },
  {
    label: '18-Month Build Window',
    copy: 'Exactly one car at a time. No queue-jumping, no subcontractors. Your slot is your slot. Your build gets the full bay and the full team, start to finish.',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="var(--accent)" strokeWidth="1.25" strokeLinecap="round">
        <circle cx="16" cy="16" r="11" />
        <line x1="16" y1="7" x2="16" y2="16" />
        <line x1="16" y1="16" x2="22" y2="20" />
        <circle cx="16" cy="16" r="1.5" fill="var(--accent)" />
      </svg>
    ),
  },
]

export default function FeaturesSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })

  const fade = (i: number) => ({
    initial: { opacity: 0, y: 28 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.65, delay: i * 0.1, ease: [0.25, 0, 0, 1] },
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
      {/* Section label with accent rule */}
      <motion.div {...fade(0)} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ width: '2rem', height: '1px', background: 'var(--accent)' }} />
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.65rem',
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: 'var(--accent)',
        }}>
          Crafted Without Compromise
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
        Every decision made<br />
        <em style={{ color: '#E5E5E5', fontStyle: 'italic' }}>in the bay, not on a spreadsheet.</em>
      </motion.h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '3.5rem 4rem',
      }}>
        {features.map((f, i) => (
          <motion.div key={f.label} {...fade(i + 2)}>
            <div style={{ marginBottom: '1.25rem' }}>{f.icon}</div>
            <div style={{ width: '100%', height: '1px', background: 'var(--border-subtle)', marginBottom: '1.25rem' }} />
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.65rem',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              marginBottom: '0.7rem',
            }}>
              {f.label}
            </p>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              fontSize: '0.97rem',
              color: '#E5E5E5',
              lineHeight: 1.7,
            }}>
              {f.copy}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
