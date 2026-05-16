import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { RiArrowRightUpLine } from 'react-icons/ri'

export default function CTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="cta" ref={ref} style={{
      position: 'relative', overflow: 'hidden',
      padding: 'clamp(80px, 12vw, 192px) 48px',
    }}>
      {/* Rotating rings */}
      {[120, 80].map((size, i) => (
        <motion.div
          key={i}
          animate={{ rotate: i === 0 ? 360 : -360 }}
          transition={{ duration: i === 0 ? 30 : 22, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute', left: '50%', top: '50%', zIndex: 0,
            width: `${size}vmin`, height: `${size}vmin`,
            transform: 'translate(-50%,-50%)',
            border: `1px solid rgba(201,169,110,${i === 0 ? 0.25 : 0.15})`,
            borderRadius: '50%',
          }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}
      >
        <h2 className="font-display" style={{
          fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1.15, fontWeight: 500,
        }}>
          Let's build something <em className="text-gold">worthy</em> of your name.
        </h2>
        <p style={{ margin: '32px auto 0', maxWidth: 480, fontSize: 16, lineHeight: 1.75, color: 'var(--muted)' }}>
          We accept a small number of partnerships each season. If you sense alignment, we'd be honoured to begin a conversation.
        </p>
        <motion.a
          href="#"
          whileHover={{ scale: 1.04, boxShadow: '0 30px 80px -15px rgba(201,169,110,0.9)' }}
          whileTap={{ scale: 0.97 }}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 12,
            marginTop: 48, background: 'var(--gold)', color: '#fff',
            borderRadius: 999, padding: '20px 40px', fontSize: 14, fontWeight: 500,
            boxShadow: '0 20px 60px -15px rgba(201,169,110,0.7)',
          }}
        >
          Begin the conversation <RiArrowRightUpLine size={16} />
        </motion.a>
      </motion.div>
    </section>
  )
}