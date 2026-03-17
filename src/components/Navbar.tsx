import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'

const GOOGLE_FORM_URL = 'https://forms.google.com/placeholder'

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => {
      if (!navRef.current) return
      if (window.scrollY > 60) {
        navRef.current.style.background = 'rgba(5, 5, 8, 0.85)'
        navRef.current.style.backdropFilter = 'blur(12px)'
        navRef.current.style.borderBottom = '1px solid rgba(0, 255, 65, 0.08)'
      } else {
        navRef.current.style.background = 'transparent'
        navRef.current.style.backdropFilter = 'none'
        navRef.current.style.borderBottom = '1px solid transparent'
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      ref={navRef}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 transition-all duration-300"
    >
      {/* Wordmark */}
      <a
        href="#hero"
        className="font-headline font-bold text-xl"
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          color: 'var(--gold)',
          textDecoration: 'none',
          letterSpacing: '0.05em',
        }}
      >
        MTC
      </a>

      {/* Nav links */}
      <div className="hidden md:flex items-center gap-8">
        {[
          { label: 'Tracks', href: '#tracks' },
          { label: 'Schedule', href: '#schedule' },
          { label: 'Team', href: '#team' },
        ].map(({ label, href }) => (
          <a
            key={href}
            href={href}
            className="font-mono text-sm transition-colors duration-200"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: 'rgba(240, 240, 240, 0.6)',
              textDecoration: 'none',
              letterSpacing: '0.05em',
            }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--green)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(240, 240, 240, 0.6)')}
          >
            {label}
          </a>
        ))}
        <a
          href={GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold"
          style={{ borderRadius: '4px', fontSize: '0.85rem', padding: '0.5rem 1.25rem' }}
        >
          Register
        </a>
      </div>

      {/* Mobile register link */}
      <a
        href={GOOGLE_FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="md:hidden btn-gold"
        style={{ borderRadius: '4px', fontSize: '0.8rem', padding: '0.4rem 0.9rem' }}
      >
        Register
      </a>
    </motion.nav>
  )
}
