import { useRef, useEffect, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function generateScanlineTexture(): THREE.CanvasTexture {
  const size = 512
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const ctx = c.getContext('2d')!
  ctx.fillStyle = '#001a00'
  ctx.fillRect(0, 0, size, size)
  // Scanlines
  for (let y = 0; y < size; y += 4) {
    ctx.fillStyle = 'rgba(0,0,0,0.4)'
    ctx.fillRect(0, y, size, 2)
  }
  // Green glow gradient
  const gradient = ctx.createRadialGradient(
    size / 2, size / 2, 0,
    size / 2, size / 2, size / 2
  )
  gradient.addColorStop(0, 'rgba(0, 255, 65, 0.15)')
  gradient.addColorStop(1, 'rgba(0, 255, 65, 0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, size, size)
  // Fake terminal text lines
  ctx.fillStyle = 'rgba(0, 255, 65, 0.6)'
  ctx.font = '11px monospace'
  const lines = [
    '> ./initialize_hackathon.sh',
    'Loading config...',
    '✓ MTC Impact Hackathon',
    '✓ April 4, 2025',
    '✓ Rutgers University',
    '✓ Status: OPEN',
    '',
    '$ _',
  ]
  lines.forEach((line, i) => {
    ctx.fillText(line, 20, 60 + i * 24)
  })
  return new THREE.CanvasTexture(c)
}

function RetroComputerMesh() {
  const groupRef = useRef<THREE.Group>(null)
  const { viewport } = useThree()
  const mouseRef = useRef({ x: 0, y: 0 })
  const targetRotRef = useRef({ x: 0, y: 0 })

  const screenTexture = useMemo(() => generateScanlineTexture(), [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()

    // Lerp rotation toward mouse
    targetRotRef.current.x += (mouseRef.current.y * 0.15 - targetRotRef.current.x) * 0.05
    targetRotRef.current.y += (mouseRef.current.x * 0.2 - targetRotRef.current.y) * 0.05

    groupRef.current.rotation.x = targetRotRef.current.x
    groupRef.current.rotation.y = targetRotRef.current.y + Math.sin(t * 0.3) * 0.05
  })

  const scale = Math.min(viewport.width / 8, 1)

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.4}>
      <group ref={groupRef} scale={scale}>
        {/* Monitor frame */}
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[3.2, 2.4, 0.3]} />
          <meshStandardMaterial color="#1a1a2e" roughness={0.8} metalness={0.3} />
        </mesh>

        {/* Screen bezel (slightly recessed) */}
        <mesh position={[0, 0.5, 0.16]}>
          <boxGeometry args={[2.9, 2.1, 0.02]} />
          <meshStandardMaterial color="#0a0a15" roughness={1} />
        </mesh>

        {/* Screen */}
        <mesh position={[0, 0.5, 0.17]}>
          <planeGeometry args={[2.8, 2.0]} />
          <meshStandardMaterial
            map={screenTexture}
            emissive={new THREE.Color('#003310')}
            emissiveIntensity={0.6}
            roughness={0.5}
          />
        </mesh>

        {/* Monitor brand dots */}
        <mesh position={[0, -0.42, 0.16]}>
          <cylinderGeometry args={[0.04, 0.04, 0.02, 8]} />
          <meshStandardMaterial color="#00ff41" emissive={new THREE.Color('#00ff41')} emissiveIntensity={2} />
        </mesh>

        {/* Stand neck */}
        <mesh position={[0, -0.52, 0]}>
          <cylinderGeometry args={[0.12, 0.15, 0.6, 12]} />
          <meshStandardMaterial color="#222233" roughness={0.7} metalness={0.4} />
        </mesh>

        {/* Stand base */}
        <mesh position={[0, -0.88, 0.1]}>
          <boxGeometry args={[1.4, 0.1, 0.8]} />
          <meshStandardMaterial color="#1a1a2e" roughness={0.6} metalness={0.5} />
        </mesh>

        {/* Keyboard */}
        <mesh position={[0, -1.1, 0.7]}>
          <boxGeometry args={[2.6, 0.08, 1.0]} />
          <meshStandardMaterial color="#15152a" roughness={0.8} metalness={0.2} />
        </mesh>

        {/* Keyboard keys suggestion */}
        {[...Array(5)].map((_, row) =>
          [...Array(10)].map((_, col) => (
            <mesh
              key={`key-${row}-${col}`}
              position={[
                -1.1 + col * 0.24,
                -1.05,
                0.25 + row * 0.16,
              ]}
            >
              <boxGeometry args={[0.2, 0.04, 0.12]} />
              <meshStandardMaterial color="#1e1e35" roughness={0.9} />
            </mesh>
          ))
        )}
      </group>
    </Float>
  )
}

interface RetroComputer3DProps {
  containerRef: React.RefObject<HTMLDivElement | null>
}

export default function RetroComputer3D({ containerRef }: RetroComputer3DProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!wrapperRef.current || !containerRef.current) return

    const ctx = gsap.context(() => {
      gsap.to(wrapperRef.current, {
        scale: 0.3,
        x: '35vw',
        y: '-30vh',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        },
      })
    })

    return () => ctx.revert()
  }, [containerRef])

  return (
    <div
      ref={wrapperRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 2, transformOrigin: 'center center' }}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        style={{ background: 'transparent' }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[0, 0.5, 2]} intensity={1.5} color="#00ff41" />
        <pointLight position={[-3, 2, 2]} intensity={0.5} color="#d4a017" />
        <pointLight position={[3, -2, 3]} intensity={0.3} color="#7c3aed" />
        <RetroComputerMesh />
      </Canvas>
    </div>
  )
}
