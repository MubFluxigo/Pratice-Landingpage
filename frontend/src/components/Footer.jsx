import { RiInstagramLine, RiTwitterXLine, RiLinkedinLine } from 'react-icons/ri'

const footerLinks = {
  Studio: [
    { label: 'Philosophy', href: '#about' },
    { label: 'Practice', href: '#features' },
    { label: 'Voices', href: '#testimonials' },
  ],
  Contact: [
    { label: 'studio@maison.co', href: '#' },
    { label: '+39 02 4500 1212', href: '#' },
  ],
}

const socials = [
  { Icon: RiInstagramLine, href: '#', label: 'Instagram' },
  { Icon: RiTwitterXLine, href: '#', label: 'Twitter' },
  { Icon: RiLinkedinLine, href: '#', label: 'LinkedIn' },
]

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: 'clamp(48px, 8vw, 80px) 48px' }}>
      <div style={{
        maxWidth: 1280, margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 48, alignItems: 'start',
      }}>
        {/* Brand */}
        <div>
          <p className="font-display" style={{ fontSize: 28, fontWeight: 500 }}>
            Maison<span className="text-gold">.</span>
          </p>
          <p style={{ marginTop: 16, maxWidth: 240, fontSize: 13, lineHeight: 1.7, color: 'var(--muted)' }}>
            A modern atelier for considered brands.<br />Milan · New York · Tokyo.
          </p>
        </div>

        {/* Links */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, fontSize: 13 }}>
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <p style={{ marginBottom: 16, fontSize: 11, letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--muted)' }}>
                {group}
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {links.map(l => (
                  <li key={l.label}>
                    <a href={l.href} style={{ transition: 'color 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.color = 'var(--gold)'}
                      onMouseLeave={e => e.currentTarget.style.color = 'var(--fg)'}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Socials + copyright */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 16 }}>
          <div style={{ display: 'flex', gap: 10 }}>
            {socials.map(({ Icon, href, label }) => (
              <a key={label} href={href} aria-label={label} style={{
                width: 42, height: 42, borderRadius: '50%',
                border: '1px solid var(--border)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'border-color 0.2s, color 0.2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--gold)'; e.currentTarget.style.color = 'var(--gold)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--fg)' }}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
          <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 'auto' }}>
            © 2026 Maison Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}