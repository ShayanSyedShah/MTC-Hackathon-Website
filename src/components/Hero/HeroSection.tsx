import { useRef } from 'react'
import { TypeAnimation } from 'react-type-animation'
import { motion } from 'motion/react'
import MatrixGeoBg from './MatrixGeoBg'
import RetroComputer3D from './RetroComputer3D'

const GOOGLE_FORM_URL = 'https://forms.google.com/placeholder'

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full min-h-screen overflow-hidden flex flex-col items-center justify-center"
      style={{ background: 'var(--bg)' }}
    >
      {/* Background canvas */}
      <MatrixGeoBg />

      {/* 3D Computer */}
      <RetroComputer3D containerRef={heroRef} />

      {/* Text overlay */}
      <div
        className="relative flex flex-col items-center text-center px-6 py-16"
        style={{ zIndex: 10 }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-6"
        >
          <span
            className="font-mono text-xs px-3 py-1.5 rounded-full border"
            style={{
              borderColor: 'var(--green-dim)',
              color: 'var(--green)',
              background: 'rgba(0, 255, 65, 0.05)',
              letterSpacing: '0.12em',
            }}
          >
            RUTGERS UNIVERSITY · COLLEGE AVE GYM
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-headline font-bold text-glow-green"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(2.5rem, 8vw, 6rem)',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            color: 'var(--white)',
            maxWidth: '900px',
          }}
        >
          MTC{' '}
          <span style={{ color: 'var(--green)' }}>IMPACT</span>
          <br />
          HACKATHON
        </motion.h1>

        {/* Subtitle line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-6 font-mono"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 'clamp(0.85rem, 2vw, 1.1rem)',
            color: 'var(--green)',
            minHeight: '2em',
          }}
        >
          <TypeAnimation
            sequence={[
              'Building for impact.',
              1000,
              'Building for impact. // April 4, 2025',
              3000,
              'Building for impact. // April 4, 2025',
              500,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </motion.div>

        {/* Date pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.0, duration: 0.5 }}
          className="mt-8 font-mono text-sm"
          style={{
            background: 'rgba(212, 160, 23, 0.1)',
            border: '1px solid rgba(212, 160, 23, 0.3)',
            color: 'var(--gold)',
            padding: '0.5rem 1.25rem',
            borderRadius: '100px',
            letterSpacing: '0.06em',
          }}
        >
          April 4 · 12PM–7PM · College Ave Gym, Rutgers
        </motion.div>

        {/* Tribute line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-4 text-sm"
          style={{
            color: 'rgba(240, 240, 240, 0.45)',
            fontFamily: "'Inter', sans-serif",
            maxWidth: '420px',
          }}
        >
          Inspired by al-Khwārizmī — whose name gave us the word{' '}
          <em style={{ color: 'rgba(212, 160, 23, 0.7)' }}>algorithm</em>
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="mt-10"
        >
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold btn-gold-large"
            style={{ borderRadius: '4px' }}
          >
            Register Now →
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ zIndex: 10 }}
      >
        <span
          className="font-mono text-xs"
          style={{ color: 'rgba(0, 255, 65, 0.4)', letterSpacing: '0.1em' }}
        >
          SCROLL
        </span>
        <div className="chevron-bounce" style={{ color: 'var(--green)', opacity: 0.5 }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M8 11L2 5h12L8 11z" />
          </svg>
        </div>
      </motion.div>
    </section>
  )
}
