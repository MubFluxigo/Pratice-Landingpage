import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { RiCompassLine, RiDiamondLine, RiSparklingLine } from 'react-icons/ri'

const features = [
  {
    num: '01',
    icon: RiCompassLine,
    title: 'Strategic Direction',
    desc: 'We begin with clarity — uncovering the truth of your brand before a single pixel is placed.',
  },
  {
    num: '02',
    icon: RiDiamondLine,
    title: 'Considered Craft',
    desc: 'Every detail is intentional. From typography to motion, nothing is left to chance.',
  },
  {
    num: '03',
    icon: RiSparklingLine,
    title: 'Lasting Impact',
    desc: 'We build brands designed to outlast trends — quiet confidence that compounds over time.',
  },
]

function FeatureCard({ feature, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const Icon = feature.icon

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: 'var(--bg)', padding: '48px',
        position: 'relative', cursor: 'default',
        transition: 'background 0.3s',
        borderRight: index < 2 ? '1px solid var(--border)' : 'none',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'var(--card)'}
      onMouseLeave={e => e.currentTarget.style.background = 'var(--bg)'}
    >
      <span style={{
        position: 'absolute', right: 32, top: 32,
        fontFamily: 'var(--font-display)', fontSize: 13, color: 'var(--muted)',
      }}>{feature.num}</span>

      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.4 }}
        style={{ color: 'var(--gold)' }}
      >
        <Icon size={34} strokeWidth={1.2} />
      </motion.div>

      <h3 className="font-display" style={{ marginTop: 40, fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)', fontWeight: 500 }}>
        {feature.title}
      </h3>
      <p style={{ marginTop: 16, fontSize: 14, lineHeight: 1.75, color: 'var(--muted)' }}>
        {feature.desc}
      </p>
    </motion.article>
  )
}

export default function Features() {
  const headRef = useRef(null)
  const headInView = useInView(headRef, { once: true, margin: '-60px' })

  return (
    <section id="features" style={{ padding: 'clamp(80px, 12vw, 192px) 48px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          style={{ marginBottom: 80, maxWidth: 600 }}
        >
          <p style={{
            marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12,
            fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--muted)'
          }}>
            <span style={{ height: 1, width: 40, background: 'var(--gold)' }} />
            Our Practice
          </p>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', lineHeight: 1.15, fontWeight: 500 }}>
            A discipline of <em className="text-gold">restraint</em>, a passion for the rare.
          </h2>
        </motion.div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          border: '1px solid var(--border)',
        }}>
          {features.map((f, i) => <FeatureCard key={f.num} feature={f} index={i} />)}
        </div>
      </div>
    </section>
  )
}