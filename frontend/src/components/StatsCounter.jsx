import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 500, suffix: '+', label: 'Clients worldwide' },
  { value: 10, suffix: '+', label: 'Years of craft' },
  { value: 99, suffix: '%', label: 'Client satisfaction' },
]

function CountUp({ target, suffix, active }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return
    let start = 0
    const duration = 1800
    const step = 16
    const increment = target / (duration / step)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, step)
    return () => clearInterval(timer)
  }, [active, target])

  return <span>{count}{suffix}</span>
}

export default function Stats() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section ref={ref} style={{ background: 'var(--fg)', padding: 'clamp(80px, 10vw, 144px) 48px' }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: 48,
      }}>
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: i * 0.15 }}
            style={{ borderTop: '1px solid rgba(250,248,244,0.15)', paddingTop: 32 }}
          >
            <div className="font-display" style={{
              fontSize: 'clamp(4rem, 8vw, 7rem)', fontWeight: 400,
              color: 'var(--bg)', lineHeight: 1,
            }}>
              <CountUp target={s.value} suffix={s.suffix} active={inView} />
            </div>
            <p style={{
              marginTop: 16, fontSize: 12, letterSpacing: '0.25em',
              textTransform: 'uppercase', color: 'rgba(250,248,244,0.5)',
            }}>
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}