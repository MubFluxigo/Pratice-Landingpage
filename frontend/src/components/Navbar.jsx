import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiMenuLine, RiCloseLine } from 'react-icons/ri'

const links = [
  { label: 'Work', href: '#features' },
  { label: 'About', href: '#about' },
  { label: 'Stories', href: '#testimonials' },
  { label: 'Contact', href: '#cta' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [lastY, setLastY] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
      setHidden(y > lastY && y > 120)
      setLastY(y)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [lastY])

  return (
    <>
      <motion.header
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        style={{
          position: 'fixed', inset: '0 0 auto',
          zIndex: 50,
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          background: scrolled ? 'rgba(250,248,244,0.85)' : 'transparent',
          borderBottom: scrolled ? '1px solid rgba(28,28,28,0.08)' : 'none',
          transition: 'background 0.4s, border 0.4s, backdrop-filter 0.4s',
        }}
      >
        <nav style={{
          maxWidth: 1280, margin: '0 auto',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '20px 48px',
        }}>
          <a href="#" className="font-display" style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.03em' }}>
            Maison<span className="text-gold">.</span>
          </a>

          {/* Desktop links */}
          <ul style={{ display: 'flex', gap: 40, listStyle: 'none', alignItems: 'center' }}
            className="desktop-nav">
            {links.map(l => (
              <li key={l.label}>
                <a href={l.href} style={{
                  fontSize: 13, fontWeight: 500, position: 'relative',
                  padding: '4px 0', display: 'inline-block',
                  transition: 'color 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--fg)'}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <a href="#cta" className="desktop-cta" style={{
              display: 'inline-block',
              border: '1px solid rgba(28,28,28,0.7)',
              borderRadius: 999, padding: '9px 22px',
              fontSize: 13, fontWeight: 500,
              transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--fg)'; e.currentTarget.style.color = 'var(--bg)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--fg)' }}
            >
              Start a project
            </a>

            <button
              onClick={() => setMobileOpen(true)}
              className="mobile-menu-btn"
              aria-label="Open menu"
              style={{ background: 'none', border: 'none', display: 'none' }}
            >
              <RiMenuLine size={24} />
            </button>
          </div>
        </nav>

        <style>{`
          @media (max-width: 768px) {
            .desktop-nav { display: none !important; }
            .desktop-cta { display: none !important; }
            .mobile-menu-btn { display: flex !important; }
            nav { padding: 20px 24px !important; }
          }
        `}</style>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="mobile-menu"
          >
            <button
              onClick={() => setMobileOpen(false)}
              style={{ position: 'absolute', top: 24, right: 24, background: 'none', border: 'none' }}
              aria-label="Close"
            >
              <RiCloseLine size={28} />
            </button>
            {links.map((l, i) => (
              <motion.a
                key={l.label}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="font-display"
                style={{ fontSize: 40, fontWeight: 500, color: 'var(--fg)' }}
              >
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}