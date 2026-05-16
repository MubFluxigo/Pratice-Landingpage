import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { RiArrowLeftLine, RiArrowRightLine } from 'react-icons/ri'

const testimonials = [
  {
    quote: 'Working with Maison reshaped how we see ourselves. They listened deeply, then delivered a brand that felt inevitable.',
    name: 'Adrien Laurent',
    role: 'CEO, Voltaire Studios',
  },
  {
    quote: 'The precision they bring to every touchpoint is unlike anything we\'ve experienced. Our identity now speaks before we do.',
    name: 'Priya Nair',
    role: 'Founder, Aurelius Group',
  },
  {
    quote: 'They don\'t just design brands — they reveal them. The result was something we didn\'t know we were missing.',
    name: 'Marco De Luca',
    role: 'Creative Director, Forme Studio',
  },
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  const navigate = (dir) => {
    setDirection(dir)
    setIndex(i => (i + dir + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" ref={ref} style={{ padding: 'clamp(80px, 12vw, 192px) 48px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{
            marginBottom: 48, display: 'flex', alignItems: 'center', gap: 12,
            fontSize: 11, letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--muted)'
          }}
        >
          <span style={{ height: 1, width: 40, background: 'var(--gold)' }} />
          Voices
        </motion.p>

        <div style={{ minHeight: 280, position: 'relative', overflow: 'hidden' }}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="font-display" style={{
                fontSize: 'clamp(1.6rem, 3.5vw, 3rem)', lineHeight: 1.35, fontWeight: 400,
              }}>
                "{testimonials[index].quote}"
              </blockquote>
              <div style={{ marginTop: 40 }}>
                <p className="font-display" style={{ fontSize: 20 }}>{testimonials[index].name}</p>
                <p style={{ fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 4 }}>
                  {testimonials[index].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div style={{ marginTop: 48, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Dots */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i) }}
                style={{
                  height: 1, border: 'none', borderRadius: 0,
                  width: i === index ? 48 : 28,
                  background: i === index ? 'var(--gold)' : 'var(--border)',
                  transition: 'width 0.3s, background 0.3s',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>

          {/* Arrow buttons */}
          <div style={{ display: 'flex', gap: 12 }}>
            {[{ dir: -1, Icon: RiArrowLeftLine }, { dir: 1, Icon: RiArrowRightLine }].map(({ dir, Icon }) => (
              <button
                key={dir}
                onClick={() => navigate(dir)}
                style={{
                  width: 44, height: 44, borderRadius: '50%',
                  border: '1px solid var(--border)',
                  background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'border-color 0.2s, color 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--fg)' }}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}