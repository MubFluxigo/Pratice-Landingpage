export default function Marquee() {
  const words = ['Premium', 'Innovative', 'Trusted', 'Global', 'Considered', 'Timeless']

  return (
    <section  style={{
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      padding: '24px 0',
      overflow: 'hidden',
      paddingTop:'80px'
    }}>
      <div className="marquee-track">
        {[...words, ...words, ...words].map((w, i) => (
          <span key={i} className="font-display" style={{
            display: 'inline-flex', alignItems: 'center', gap: 40,
            fontSize: 'clamp(2rem, 5vw, 4.5rem)',
            fontStyle: 'italic', color: 'var(--gold)',
            whiteSpace: 'nowrap', padding: '0 20px',
          }}>
            {w}
            <span style={{ color: 'rgba(28,28,28,0.25)', fontStyle: 'normal' }}>·</span>
          </span>
        ))}
      </div>
    </section>
  )
}