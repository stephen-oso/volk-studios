'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const FRAME_COUNT = 241

export default function ScrollHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const currentIdxRef = useRef(0)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = window.devicePixelRatio || 1

    function resize() {
      if (!canvas) return
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx!.scale(dpr, dpr)
      drawFrame(currentIdxRef.current)
    }

    function drawFrame(idx: number) {
      const img = imagesRef.current[idx]
      if (!img?.complete || !canvas) return
      const cw = canvas.offsetWidth
      const ch = canvas.offsetHeight
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
      const sw = img.naturalWidth * scale
      const sh = img.naturalHeight * scale
      ctx!.fillStyle = '#000'
      ctx!.fillRect(0, 0, cw, ch)
      ctx!.drawImage(img, (cw - sw) / 2, (ch - sh) / 2, sw, sh)
    }

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image()
      img.src = `/frames/frame_${String(i + 1).padStart(4, '0')}.jpg`
      if (i === 0) img.onload = () => drawFrame(0)
      imagesRef.current[i] = img
    }

    resize()
    window.addEventListener('resize', resize)

    function tick() {
      if (container) {
        const top = container.getBoundingClientRect().top
        const progress = Math.max(0, Math.min(1, -top / (container.offsetHeight - window.innerHeight)))
        const target = Math.round(progress * (FRAME_COUNT - 1))
        if (target !== currentIdxRef.current) {
          currentIdxRef.current = target
          drawFrame(target)
        }
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (i: number) => ({
      opacity: 1, y: 0,
      transition: { delay: 0.8 + i * 0.12, duration: 0.7, ease: [0.25, 0, 0, 1] },
    }),
  }

  return (
    <div ref={containerRef} style={{ height: '300vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, width: '100vw', height: '100vh', overflow: 'hidden', background: '#000' }}>
        <canvas
          ref={canvasRef}
          style={{ display: 'block', width: '100%', height: '100%', filter: 'brightness(1.4) contrast(1.08)' }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.05) 30%, transparent 55%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
          padding: 'clamp(2rem, 5vw, 4rem)',
        }}>
          <motion.p custom={0} initial="hidden" animate="visible" variants={fadeUp}
            style={{ fontFamily: 'var(--font-body)', fontSize: '0.65rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem' }}>
            GTA · Est. 2019 · By Appointment Only
          </motion.p>
          <motion.h1 custom={1} initial="hidden" animate="visible" variants={fadeUp}
            style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.4rem, 6vw, 5.5rem)', fontWeight: 400, lineHeight: 1.05, marginBottom: '1.25rem' }}>
            VOLK Studio
          </motion.h1>
          <motion.p custom={2} initial="hidden" animate="visible" variants={fadeUp}
            style={{ fontFamily: 'var(--font-body)', fontWeight: 300, fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)', color: '#E5E5E5', maxWidth: '460px', lineHeight: 1.6, marginBottom: '2rem' }}>
            We don&apos;t restore cars. We reinvent them. One build at a time, start to finish, in a single bay.
          </motion.p>
          <motion.a custom={3} initial="hidden" animate="visible" variants={fadeUp}
            href="#contact"
            style={{ display: 'inline-block', background: 'var(--accent)', color: '#000', fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.7rem', letterSpacing: '0.2em', textTransform: 'uppercase', textDecoration: 'none', padding: '1rem 3rem', width: 'fit-content', pointerEvents: 'auto' }}>
            Book a Consultation
          </motion.a>
        </div>
      </div>
    </div>
  )
}
