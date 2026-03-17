import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const schedule = [
  { time: '12:00 PM', event: 'Doors Open & Check-In', type: 'logistics', icon: '🚪' },
  { time: '12:30 PM', event: 'Opening Keynote & Al-Khwārizmī Tribute', type: 'keynote', icon: '✨' },
  { time: '1:00 PM', event: 'Hackathon Kickoff — Teams Announced', type: 'main', icon: '🚀' },
  { time: '1:30 PM', event: 'Hacking Begins', type: 'main', icon: '💻' },
  { time: '3:00 PM', event: 'Mentor Check-ins & Workshop (Optional)', type: 'workshop', icon: '🧑‍🏫' },
  { time: '5:00 PM', event: 'Code Freeze — Submissions Due', type: 'deadline', icon: '⏱️' },
  { time: '5:30 PM', event: 'Project Presentations Begin', type: 'main', icon: '🎤' },
  { time: '6:30 PM', event: 'Judging & Deliberation', type: 'judging', icon: '⚖️' },
  { time: '7:00 PM', event: 'Awards Ceremony & Closing', type: 'keynote', icon: '🏆' },
]

const typeColors: Record<string, string> = {
  logistics: '100, 116, 139',
  keynote: '212, 160, 23',
  main: '0, 255, 65',
  workshop: '59, 130, 246',
  deadline: '239, 68, 68',
  judging: '168, 85, 247',
}

export default function ScheduleSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const nodesRef = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        nodesRef.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="schedule"
      ref={sectionRef}
      className="relative w-full py-24 px-6"
      style={{ background: 'var(--navy)' }}
    >
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <span
            className="font-mono text-xs block mb-4"
            style={{ color: 'var(--green)', letterSpacing: '0.15em' }}
          >
            // TIMELINE
          </span>
          <h2
            className="font-headline font-bold"
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: 'clamp(2rem, 5vw, 3rem)',
              color: 'var(--white)',
            }}
          >
            Day{' '}
            <span style={{ color: 'var(--gold)' }}>Schedule</span>
          </h2>
          <p
            className="mt-4 text-sm"
            style={{ color: 'rgba(240, 240, 240, 0.5)', fontFamily: "'Inter', sans-serif" }}
          >
            April 4, 2025 · College Ave Gym, Rutgers University
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-20 top-0 bottom-0 w-px"
            style={{ background: 'rgba(0, 255, 65, 0.12)' }}
          />

          <div className="space-y-6">
            {schedule.map((item, i) => {
              const color = `rgba(${typeColors[item.type]}, 1)`
              const dimColor = `rgba(${typeColors[item.type]}, 0.15)`

              return (
                <div
                  key={i}
                  ref={el => { if (el) nodesRef.current[i] = el }}
                  className="flex items-start gap-6"
                >
                  {/* Time */}
                  <div
                    className="font-mono text-xs text-right shrink-0 pt-1"
                    style={{
                      width: '72px',
                      color: 'rgba(240, 240, 240, 0.45)',
                      fontFamily: "'JetBrains Mono', monospace",
                      letterSpacing: '0.05em',
                    }}
                  >
                    {item.time}
                  </div>

                  {/* Node dot */}
                  <div className="relative flex items-center justify-center shrink-0" style={{ marginTop: '2px' }}>
                    <div
                      className="w-3 h-3 rounded-full z-10"
                      style={{
                        background: color,
                        boxShadow: `0 0 8px ${color}`,
                      }}
                    />
                  </div>

                  {/* Event card */}
                  <div
                    className="flex-1 py-2.5 px-4 rounded-lg"
                    style={{
                      background: dimColor,
                      border: `1px solid rgba(${typeColors[item.type]}, 0.2)`,
                    }}
                  >
                    <span
                      className="font-headline font-medium text-sm"
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        color: 'var(--white)',
                      }}
                    >
                      {item.icon} {item.event}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
