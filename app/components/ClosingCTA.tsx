'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function ClosingCTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-8%' })

  const fade = (i: number) => ({
    initial: { opacity: 0, y: 28 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.65, delay: i * 0.12, ease: [0.25, 0, 0, 1] },
  })

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        background: '#000',
        borderTop: '1px solid rgba(200,169,110,0.12)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: 'clamp(7rem, 14vw, 12rem) clamp(1.5rem, 7vw, 7rem)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Radial glow */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at center, rgba(200,169,110,0.10) 0%, transparent 68%)',
        pointerEvents: 'none',
      }} />

      <motion.div {...fade(0)} style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.75rem' }}>
        <div style={{ width: '2rem', height: '1px', background: 'var(--accent)' }} />
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.65rem',
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: 'var(--accent)',
        }}>
          Yours to Command
        </p>
        <div style={{ width: '2rem', height: '1px', background: 'var(--accent)' }} />
      </motion.div>

      <motion.h2 {...fade(1)} style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(2.4rem, 5.5vw, 4.8rem)',
        fontWeight: 400,
        lineHeight: 1.1,
        marginBottom: '1.75rem',
        maxWidth: '700px',
      }}>
        Fifty years of engineering.
        <br />
        <em style={{ color: '#E5E5E5', fontStyle: 'italic' }}>One expression of it.</em>
      </motion.h2>

      <motion.p {...fade(2)} style={{
        fontFamily: 'var(--font-body)',
        fontWeight: 300,
        fontSize: '1.05rem',
        color: '#E5E5E5',
        maxWidth: '480px',
        lineHeight: 1.7,
        marginBottom: '3rem',
      }}>
        Ten builds per year. Ten owners who decided that rented performance
        wasn&apos;t enough. If your slot is still open, we&apos;ll know
        in the first conversation.
      </motion.p>

      <motion.a
        href="mailto:builds@volkstudio.com"
        {...fade(3)}
        whileHover={{ backgroundColor: '#000', color: 'var(--accent)' }}
        style={{
          display: 'inline-block',
          background: 'var(--accent)',
          color: '#000',
          border: '1px solid var(--accent)',
          fontFamily: 'var(--font-body)',
          fontWeight: 500,
          fontSize: '0.7rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          textDecoration: 'none',
          padding: '1rem 3rem',
          transition: 'background 0.25s, color 0.25s',
          position: 'relative',
        }}
      >
        Start a Conversation
      </motion.a>
    </section>
  )
}
