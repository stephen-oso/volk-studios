'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function ParallaxPanel() {
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const textY = useTransform(scrollYProgress, [0, 0.5], ['2rem', '-2rem'])

  return (
    <section
      ref={ref}
      style={{
        position: 'relative',
        height: 'clamp(480px, 70vh, 700px)',
        overflow: 'hidden',
        background: '#000',
      }}
    >
      {/* Parallax image */}
      <motion.div
        style={{
          position: 'absolute',
          inset: '-15%',
          backgroundImage: 'url(/car-still.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          y,
          filter: 'brightness(0.55)',
        }}
      />

      {/* Overlay vignette */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.75) 100%)',
      }} />

      {/* Text */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 clamp(1.5rem, 8vw, 8rem)',
          opacity,
          y: textY,
        }}
      >
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.65rem',
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          color: 'var(--accent)',
          marginBottom: '1.5rem',
        }}>
          The Standard
        </p>
        <blockquote style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.6rem, 3.5vw, 3rem)',
          fontWeight: 400,
          fontStyle: 'italic',
          color: '#fff',
          maxWidth: '760px',
          lineHeight: 1.35,
          margin: 0,
        }}>
          &ldquo;We didn&rsquo;t set out to build faster cars.
          We set out to build cars that felt inevitable.&rdquo;
        </blockquote>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontWeight: 300,
          fontSize: '0.8rem',
          letterSpacing: '0.12em',
          color: 'var(--dim)',
          marginTop: '1.75rem',
        }}>
          — VOLK Studio, Mississauga
        </p>
      </motion.div>
    </section>
  )
}
