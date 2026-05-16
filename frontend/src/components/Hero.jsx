import { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { RiArrowRightUpLine } from 'react-icons/ri'

const words = ['Where', 'Vision', 'Meets', 'Excellence']

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section className='' ref={ref} style={{
      minHeight: '100vh', position: 'relative',
      overflow: 'hidden', paddingTop: 'clamp(120px, 16vw, 160px)',
      isolation: 'isolate',
    }}>
      {/* Parallax SVG */}
      <motion.div className='' style={{ y, position: 'absolute', right: -40, top: 60, zIndex: -1, opacity: 0.65 }}>
        <svg width="580" height="580" viewBox="0 0 640 640">
          <defs>
            <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#C9A96E" />
              <stop offset="100%" stopColor="#a07840" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <motion.circle cx="320" cy="320" r="260" fill="none" stroke="url(#g)" strokeWidth="1"
            animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '320px 320px' }} />
          <motion.circle cx="320" cy="320" r="200" fill="none" stroke="url(#g)" strokeWidth="0.8"
            animate={{ rotate: -360 }} transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '320px 320px' }} />
          <circle cx="320" cy="320" r="140" fill="url(#g)" opacity="0.15" />
          <motion.path d="M120 320 Q320 80 520 320 T120 320" fill="none" stroke="url(#g)" strokeWidth="1.2"
            animate={{ pathLength: [0, 1, 0] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.circle cx="320" cy="160" r="4" fill="#C9A96E" opacity="0.8"
            animate={{ cy: [160, 480, 160] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }} />
        </svg>
      </motion.div>

      <motion.div style={{ opacity, maxWidth: 1280, margin: '0 auto', padding: '0 48px' }}>
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{
            marginBottom: 32, display: 'flex', alignItems: 'center', gap: 12,
            fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--muted)'
          }}
        >
          <span style={{ height: 1, width: 40, background: 'var(--gold)' }} />
          A Modern Atelier — Est. 2014
        </motion.p>

        {/* Headline */}
        <h1 className="font-display" style={{
          fontSize: 'clamp(3rem, 11vw, 10rem)',
          fontWeight: 500, lineHeight: 0.95, letterSpacing: '-0.02em',
        }}>
          {words.map((word, i) => (
            <span key={word} style={{ marginRight: '0.22em', display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom' }}>
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, delay: 0.4 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  display: 'inline-block',
                  fontStyle: word === 'Vision' ? 'italic' : 'normal',
                  color: word === 'Vision' ? 'var(--gold)' : 'var(--fg)',
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Sub + CTA */}
        <div style={{
          marginTop: 64,
          display: 'grid', gap: 40,
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          alignItems: 'flex-end',
        }}>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1 }}
            style={{ maxWidth: 440, fontSize: 17, lineHeight: 1.7, color: 'var(--muted)' }}
          >
            We craft enduring brands and digital experiences for visionary founders who refuse the ordinary. Considered, deliberate, quietly extraordinary.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.1 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'flex-end' }}
          >
            <a href="#cta" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'var(--gold)', color: '#fff',
              borderRadius: 999, padding: '16px 28px', fontSize: 13, fontWeight: 500,
              boxShadow: '0 10px 40px -12px var(--gold-glow)',
              transition: 'box-shadow 0.3s, transform 0.2s',
              position: 'relative', overflow: 'hidden',
            }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 20px 60px -12px var(--gold-glow)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 10px 40px -12px var(--gold-glow)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              Begin a project <RiArrowRightUpLine size={16} />
            </a>
            <a href="#about" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              border: '1px solid rgba(28,28,28,0.7)',
              borderRadius: 999, padding: '16px 28px', fontSize: 13, fontWeight: 500,
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--fg)'; e.currentTarget.style.color = 'var(--bg)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--fg)' }}
            >
              Our philosophy
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
          fontSize: 10, letterSpacing: '0.4em', textTransform: 'uppercase', color: 'var(--muted)',
        }}
      >
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          Scroll
        </motion.span>
      </motion.div>

      <style>{`@media(max-width:768px){ .hero-ctas { justify-content: flex-start !important; } }`}</style>
    </section>
  )
}