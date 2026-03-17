interface TrackCardProps {
  icon: React.ReactNode
  name: string
  description: string
  problems: string[]
  color: string
  glowColor: string
}

export default function TrackCard({ icon, name, description, problems, color, glowColor }: TrackCardProps) {
  return (
    <div
      className="relative flex flex-col p-7 rounded-xl transition-all duration-300 group"
      style={{
        background: 'rgba(13, 17, 23, 0.8)',
        border: `1px solid rgba(${glowColor}, 0.2)`,
        backdropFilter: 'blur(8px)',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget
        el.style.borderColor = `rgba(${glowColor}, 0.6)`
        el.style.boxShadow = `0 0 30px rgba(${glowColor}, 0.15), 0 0 60px rgba(${glowColor}, 0.05)`
        el.style.transform = 'translateY(-4px)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget
        el.style.borderColor = `rgba(${glowColor}, 0.2)`
        el.style.boxShadow = 'none'
        el.style.transform = 'translateY(0)'
      }}
    >
      {/* Icon */}
      <div
        className="w-12 h-12 flex items-center justify-center rounded-lg mb-5"
        style={{ background: `rgba(${glowColor}, 0.1)`, color }}
      >
        {icon}
      </div>

      {/* Track name */}
      <h3
        className="font-headline font-bold text-xl mb-3"
        style={{ fontFamily: "'Space Grotesk', sans-serif", color: 'var(--gold)' }}
      >
        {name}
      </h3>

      {/* Description */}
      <p
        className="text-sm leading-relaxed mb-5"
        style={{ color: 'rgba(240, 240, 240, 0.65)', fontFamily: "'Inter', sans-serif" }}
      >
        {description}
      </p>

      {/* Sample problems */}
      <div className="mt-auto">
        <p
          className="font-mono text-xs mb-3"
          style={{ color, letterSpacing: '0.1em', fontFamily: "'JetBrains Mono', monospace" }}
        >
          SAMPLE PROBLEMS
        </p>
        <ul className="space-y-2">
          {problems.map((problem, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm"
              style={{ color: 'rgba(240, 240, 240, 0.55)', fontFamily: "'Inter', sans-serif" }}
            >
              <span style={{ color, marginTop: '2px', flexShrink: 0 }}>›</span>
              {problem}
            </li>
          ))}
        </ul>
      </div>

      {/* Corner accent */}
      <div
        className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(225deg, rgba(${glowColor}, 0.12) 0%, transparent 70%)`,
          borderRadius: '0 12px 0 0',
        }}
      />
    </div>
  )
}
