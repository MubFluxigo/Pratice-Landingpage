import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" ref={ref} style={{ padding: 'clamp(80px, 12vw, 192px) 48px' }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 'clamp(48px, 8vw, 96px)', alignItems: 'start',
      }}>
        {/* Left: Quote */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p style={{
            marginBottom: 32, fontSize: 11, letterSpacing: '0.3em',
            textTransform: 'uppercase', color: 'var(--muted)',
          }}>— Our Story</p>
          <blockquote className="font-display" style={{
            fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.2, fontWeight: 500,
          }}>
            "We don't <em className="text-gold">decorate</em> brands. We define them."
          </blockquote>
          <p style={{
            marginTop: 32, fontSize: 12, letterSpacing: '0.25em',
            textTransform: 'uppercase', color: 'var(--muted)',
          }}>
            Eliana Marchetti, Founder
          </p>
        </motion.div>

        {/* Right: Image + text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'flex', flexDirection: 'column', gap: 32 }}
        >
          <div style={{
            aspectRatio: '4/5', overflow: 'hidden',
            background: 'linear-gradient(135deg, #e8dfd0 0%, #c9b48a 100%)',
            position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span className="font-display" style={{
              fontSize: 'clamp(5rem, 15vw, 9rem)', fontStyle: 'italic',
              color: 'rgba(255,255,255,0.3)', userSelect: 'none',
            }}>M.</span>
            {/* Subtle overlay animation */}
            <motion.div
              animate={{ opacity: [0.05, 0.12, 0.05] }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(135deg, transparent, rgba(201,169,110,0.2))',
              }}
            />
          </div>
          <p style={{ fontSize: 15, lineHeight: 1.8, color: 'var(--muted)' }}>
            Founded a decade ago in a quiet studio off the canal, Maison began as a single belief — that great brands are not built in noise, but in the careful spaces between. Today we partner with founders across continents, shaping identities for the houses, ventures and visions that will define the next century.
          </p>
        </motion.div>
      </div>
    </section>
  )
}