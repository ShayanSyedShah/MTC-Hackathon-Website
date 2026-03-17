import { useEffect, useRef, useState } from 'react'
import { TypeAnimation } from 'react-type-animation'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TERMINAL_CONTENT = `$ ./initialize_hackathon.sh
Loading event configuration...
✓ Name:       MTC Impact Hackathon
✓ Date:       April 4, 2025
✓ Time:       12:00 PM — 7:00 PM
✓ Location:   College Ave Gym, Rutgers
✓ Tracks:     3 (Climate | Health | Migration)
✓ Team size:  4 members (2 tech + 2 non-tech)
✓ Status:     [OPEN FOR REGISTRATION]`

export default function TerminalSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const terminalRef = useRef<HTMLDivElement>(null)
  const [startTyping, setStartTyping] = useState(false)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        onEnter: () => setStartTyping(true),
      })

      gsap.fromTo(
        terminalRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="terminal"
      ref={sectionRef}
      className="relative w-full py-24 px-6 grid-bg"
      style={{ background: 'var(--navy)' }}
    >
      {/* Section label */}
      <div className="max-w-3xl mx-auto mb-10 text-center">
        <span
          className="font-mono text-xs"
          style={{ color: 'var(--green)', letterSpacing: '0.15em' }}
        >
          // SYSTEM INIT
        </span>
        <h2
          className="font-headline font-bold mt-3"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
            color: 'var(--white)',
          }}
        >
          Al-Khwārizmī's{' '}
          <span style={{ color: 'var(--green)' }}>Terminal</span>
        </h2>
      </div>

      {/* Terminal window */}
      <div
        ref={terminalRef}
        className="max-w-3xl mx-auto rounded-xl overflow-hidden"
        style={{
          background: '#0d0d0d',
          border: '1px solid rgba(0, 255, 65, 0.15)',
          boxShadow: '0 0 60px rgba(0, 255, 65, 0.08), 0 20px 60px rgba(0, 0, 0, 0.5)',
        }}
      >
        {/* Window chrome */}
        <div
          className="flex items-center gap-2 px-4 py-3"
          style={{ background: '#1a1a1a', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="w-3 h-3 rounded-full" style={{ background: '#ff5f56' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#ffbd2e' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#27c93f' }} />
          <span
            className="font-mono text-xs ml-3"
            style={{ color: 'rgba(255,255,255,0.4)' }}
          >
            mtc@hackathon:~$
          </span>
        </div>

        {/* Terminal body */}
        <div
          className="p-6 font-mono text-sm leading-relaxed"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            color: 'var(--green)',
            minHeight: '320px',
          }}
        >
          {startTyping ? (
            <>
              <TypeAnimation
                sequence={[TERMINAL_CONTENT, 500]}
                speed={85}
                style={{
                  whiteSpace: 'pre-wrap',
                  color: 'inherit',
                  fontFamily: 'inherit',
                  fontSize: 'inherit',
                  display: 'block',
                }}
                cursor={false}
              />
              <span className="cursor-blink" />
            </>
          ) : (
            <span style={{ opacity: 0.3 }}>$ _</span>
          )}
        </div>
      </div>
    </section>
  )
}
