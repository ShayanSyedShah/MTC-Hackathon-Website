import { motion } from 'motion/react'

const builderRoles = [
  {
    title: 'Full-Stack Developer',
    description: 'Build the web/mobile frontend and backend APIs. Turn ideas into working products.',
  },
  {
    title: 'Data / AI Engineer',
    description: 'Work with datasets, ML models, or LLM APIs to add intelligence to your solution.',
  },
]

const visionaryRoles = [
  {
    title: 'Product Designer / UX',
    description: 'Shape the user experience, wireframes, and interface design. Make it beautiful.',
  },
  {
    title: 'Domain Expert / Researcher',
    description: 'Bring deep knowledge of climate, health, or migration issues to ground the solution in real needs.',
  },
]

interface RoleCardProps {
  title: string
  description: string
  accent: string
  delay?: number
}

function RoleCard({ title, description, accent, delay = 0 }: RoleCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className="p-5 rounded-lg"
      style={{
        background: 'rgba(255, 255, 255, 0.03)',
        border: `1px solid rgba(255, 255, 255, 0.07)`,
      }}
    >
      <div
        className="w-2 h-2 rounded-full mb-3"
        style={{ background: accent, boxShadow: `0 0 6px ${accent}` }}
      />
      <h4
        className="font-headline font-semibold text-base mb-2"
        style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--white)' }}
      >
        {title}
      </h4>
      <p
        className="text-sm leading-relaxed"
        style={{ color: 'rgba(240, 240, 240, 0.5)', fontFamily: "'Inter', sans-serif" }}
      >
        {description}
      </p>
    </motion.div>
  )
}

export default function TeamSection() {
  return (
    <section
      id="team"
      className="relative w-full py-24 px-6"
      style={{ background: 'var(--bg)' }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="font-mono text-xs block mb-4"
            style={{ color: 'var(--green)', letterSpacing: '0.15em' }}
          >
            // TEAM FORMATION
          </span>
          <h2
            className="font-headline font-bold"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              color: 'var(--white)',
            }}
          >
            Build Your{' '}
            <span style={{ color: 'var(--gold)' }}>Dream Team</span>
          </h2>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-6 inline-block font-mono text-sm px-4 py-2 rounded-full"
            style={{
              background: 'rgba(0, 255, 65, 0.05)',
              border: '1px solid rgba(0, 255, 65, 0.2)',
              color: 'var(--green)',
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            Every team: 2 builders + 2 visionaries
          </motion.div>
        </div>

        {/* Two columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Builders */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(0, 255, 65, 0.1)' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00ff41" strokeWidth="2">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <h3
                className="font-headline font-bold text-xl"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#00ff41' }}
              >
                Builders
                <span
                  className="font-mono font-normal text-xs ml-2"
                  style={{ color: 'rgba(0, 255, 65, 0.5)', fontFamily: "'JetBrains Mono', monospace" }}
                >
                  (Technical)
                </span>
              </h3>
            </div>
            {builderRoles.map((role, i) => (
              <RoleCard key={role.title} {...role} accent="#00ff41" delay={i * 0.1} />
            ))}
          </motion.div>

          {/* Visionaries */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'rgba(212, 160, 23, 0.1)' }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d4a017" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3
                className="font-headline font-bold text-xl"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--gold)' }}
              >
                Visionaries
                <span
                  className="font-mono font-normal text-xs ml-2"
                  style={{ color: 'rgba(212, 160, 23, 0.5)', fontFamily: "'JetBrains Mono', monospace" }}
                >
                  (Non-Technical)
                </span>
              </h3>
            </div>
            {visionaryRoles.map((role, i) => (
              <RoleCard key={role.title} {...role} accent="var(--gold)" delay={i * 0.1} />
            ))}
          </motion.div>
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12 text-sm"
          style={{ color: 'rgba(240, 240, 240, 0.35)', fontFamily: "'Inter', sans-serif" }}
        >
          Don't have a team? We'll help you find teammates at the event.
        </motion.p>
      </div>
    </section>
  )
}
