import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TrackCard from './TrackCard'

gsap.registerPlugin(ScrollTrigger)

const tracks = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a10 10 0 0 1 0 20" />
        <path d="M12 2C8 6 8 18 12 22" />
        <path d="M12 2c4 4 4 16 0 20" />
        <line x1="2" y1="12" x2="22" y2="12" />
      </svg>
    ),
    name: 'Climate',
    description: 'Build tools to track carbon footprints, visualize climate data, or empower communities to take sustainable action. Technology as a bridge between awareness and impact.',
    problems: [
      'Carbon footprint tracker for Muslim organizations',
      'Sustainable food sourcing map',
      'Community solar co-op platform',
    ],
    color: '#22c55e',
    glowColor: '34, 197, 94',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    name: 'Health',
    description: 'Address healthcare disparities, mental health stigma, and access barriers in underserved communities. Use technology to make care more equitable and accessible.',
    problems: [
      'Halal medication lookup tool',
      'Mental health resource locator for Muslim youth',
      'Refugee healthcare navigation app',
    ],
    color: '#3b82f6',
    glowColor: '59, 130, 246',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
    name: 'Migration',
    description: 'Support displaced communities, refugees, and immigrants navigating complex systems. Build tools that preserve dignity and simplify access to resources.',
    problems: [
      'Refugee resettlement resource aggregator',
      'Document translation & legal aid connector',
      'Diaspora community connection platform',
    ],
    color: '#a855f7',
    glowColor: '168, 85, 247',
  },
]

export default function TracksSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            onEnter: () => {
              if (titleRef.current) {
                const underline = titleRef.current.querySelector('.animated-underline')
                if (underline) underline.classList.add('active')
              }
            },
          },
        }
      )

      // Staggered card animation
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.track-card')
        gsap.fromTo(
          cards,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
            },
          }
        )
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="tracks"
      ref={sectionRef}
      className="relative w-full py-24 px-6"
      style={{ background: 'var(--bg)' }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span
            className="font-mono text-xs block mb-4"
            style={{ color: 'var(--green)', letterSpacing: '0.15em' }}
          >
            // SELECT YOUR PATH
          </span>
          <h2
            ref={titleRef}
            className="font-headline font-bold"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              color: 'var(--white)',
            }}
          >
            Choose Your{' '}
            <span className="animated-underline" style={{ color: 'var(--gold)' }}>
              Track
            </span>
          </h2>
          <p
            className="mt-4 text-base max-w-xl mx-auto"
            style={{ color: 'rgba(240, 240, 240, 0.5)', fontFamily: "'Inter', sans-serif" }}
          >
            Three challenge areas. One goal: build technology that serves communities in need.
          </p>
        </div>

        {/* Cards grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {tracks.map((track) => (
            <div key={track.name} className="track-card">
              <TrackCard {...track} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
