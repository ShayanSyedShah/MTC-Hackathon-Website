import { useRef } from 'react'
import { motion } from 'motion/react'

const GOOGLE_FORM_URL = 'https://forms.google.com/placeholder'

function IslamicPattern() {
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity: 0.04 }}
    >
      <defs>
        <pattern id="islamic-pattern" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
          {/* 8-pointed star */}
          <polygon
            points="40,5 47,20 63,20 51,31 56,47 40,38 24,47 29,31 17,20 33,20"
            fill="none"
            stroke="#d4a017"
            strokeWidth="1"
          />
          <polygon
            points="40,15 44.5,25 56,25 47,32.5 50,44 40,38 30,44 33,32.5 24,25 35.5,25"
            fill="none"
            stroke="#d4a017"
            strokeWidth="0.5"
          />
          <circle cx="40" cy="40" r="3" fill="none" stroke="#d4a017" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#islamic-pattern)" />
    </svg>
  )
}

export default function RegisterSection() {
  const sectionRef = useRef<HTMLElement>(null)

  return (
    <section
      id="register"
      ref={sectionRef}
      className="relative w-full py-32 px-6 overflow-hidden"
      style={{ background: 'var(--navy)' }}
    >
      {/* Islamic geometric background */}
      <IslamicPattern />

      {/* Glow orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(212, 160, 23, 0.08) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="relative max-w-3xl mx-auto text-center" style={{ zIndex: 1 }}>
        {/* Label */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs block mb-6"
          style={{ color: 'var(--green)', letterSpacing: '0.15em', fontFamily: "'JetBrains Mono', monospace" }}
        >
          // JOIN THE MOVEMENT
        </motion.span>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-headline font-bold"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(2.2rem, 6vw, 3.5rem)',
            lineHeight: 1.1,
            color: 'var(--white)',
          }}
        >
          Ready to build{' '}
          <span style={{ color: 'var(--gold)' }}>for impact</span>?
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-lg leading-relaxed max-w-xl mx-auto"
          style={{ color: 'rgba(240, 240, 240, 0.55)', fontFamily: "'Inter', sans-serif" }}
        >
          Join us on April 4 at Rutgers University for a day of building, learning, and community.
          Choose Climate, Health, or Migration — and create something that matters.
        </motion.p>

        {/* Key details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          {[
            { label: 'April 4, 2025', icon: '📅' },
            { label: '12PM – 7PM', icon: '⏰' },
            { label: 'College Ave Gym', icon: '📍' },
            { label: 'Free to attend', icon: '✓' },
          ].map((item) => (
            <div
              key={item.label}
              className="font-mono text-sm px-4 py-2 rounded-full"
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                color: 'rgba(240, 240, 240, 0.6)',
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {item.icon} {item.label}
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
          className="mt-12"
        >
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold btn-gold-large"
            style={{ borderRadius: '6px' }}
          >
            Register Now →
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-4 font-mono text-xs"
          style={{ color: 'rgba(240, 240, 240, 0.25)', fontFamily: "'JetBrains Mono', monospace" }}
        >
          Registration closes April 2, 2025
        </motion.p>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="relative mt-24 pt-8 text-center"
        style={{
          zIndex: 1,
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className="flex flex-col items-center gap-3">
          <span
            className="font-headline font-bold text-lg"
            style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--gold)' }}
          >
            Muslim Tech Collaborative
          </span>
          <span
            className="font-mono text-xs"
            style={{ color: 'rgba(240, 240, 240, 0.25)', fontFamily: "'JetBrains Mono', monospace" }}
          >
            Rutgers University · Spring 2025
          </span>
          <p
            className="font-mono text-xs mt-2"
            style={{ color: 'rgba(240, 240, 240, 0.2)', fontFamily: "'JetBrains Mono', monospace" }}
          >
            In honor of Muhammad ibn Musa al-Khwārizmī (780–850 CE) — father of algebra & algorithm
          </p>
        </div>
      </motion.footer>
    </section>
  )
}
