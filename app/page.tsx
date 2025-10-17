'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [scrollY, setScrollY] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const thoughtsRef = useRef<HTMLDivElement>(null)

  const thoughts = [
    "wandering...",
    "pondering...",
    "musing...",
    "reflecting...",
    "contemplating...",
    "wondering...",
    "thinking...",
    "dreaming..."
  ]

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      size: number
      opacity: number
      color: string
    }> = []

    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#a29bfe']

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.5 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)]
      })
    }

    let animationFrameId: number

    const animate = () => {
      ctx.fillStyle = 'rgba(10, 10, 20, 0.05)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle, i) => {
        particle.x += particle.vx
        particle.y += particle.vy

        const dx = mousePosition.x - particle.x
        const dy = mousePosition.y - particle.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 150) {
          const force = (150 - distance) / 150
          particle.vx -= (dx / distance) * force * 0.1
          particle.vy -= (dy / distance) * force * 0.1
        }

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

        particle.vx *= 0.99
        particle.vy *= 0.99

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        ctx.globalAlpha = particle.opacity
        ctx.fill()

        particles.forEach((otherParticle, j) => {
          if (i === j) return
          const dx = otherParticle.x - particle.x
          const dy = otherParticle.y - particle.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 100) {
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(otherParticle.x, otherParticle.y)
            ctx.strokeStyle = particle.color
            ctx.globalAlpha = (1 - distance / 100) * 0.2
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })

      ctx.globalAlpha = 1
      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
    }
  }, [mousePosition])

  return (
    <main className={styles.main}>
      <canvas ref={canvasRef} className={styles.canvas} />

      <div className={styles.hero}>
        <div
          className={styles.backgroundText}
          style={{
            transform: `translateY(${scrollY * 0.5}px)`
          }}
        >
          RAMBLINGS
        </div>

        <div className={styles.content}>
          <div className={styles.titleWrapper}>
            <h1
              className={styles.title}
              style={{
                transform: `perspective(1000px) rotateX(${mousePosition.y / 100 - 5}deg) rotateY(${mousePosition.x / 100 - 10}deg)`
              }}
            >
              <span className={styles.letter}>R</span>
              <span className={styles.letter}>a</span>
              <span className={styles.letter}>m</span>
              <span className={styles.letter}>b</span>
              <span className={styles.letter}>l</span>
              <span className={styles.letter}>i</span>
              <span className={styles.letter}>n</span>
              <span className={styles.letter}>g</span>
              <span className={styles.letter}>s</span>
            </h1>
          </div>

          <div
            ref={thoughtsRef}
            className={styles.thoughts}
          >
            {thoughts.map((thought, index) => (
              <span
                key={index}
                className={styles.thought}
                style={{
                  animationDelay: `${index * 0.3}s`,
                  left: `${Math.random() * 80 + 10}%`,
                  top: `${Math.random() * 80 + 10}%`
                }}
              >
                {thought}
              </span>
            ))}
          </div>

          <p
            className={styles.subtitle}
            style={{
              opacity: Math.max(0, 1 - scrollY / 300)
            }}
          >
            Where thoughts wander freely through the digital void
          </p>

          <div className={styles.scrollIndicator}>
            <div className={styles.mouse}>
              <div className={styles.wheel}></div>
            </div>
            <span className={styles.scrollText}>Scroll to explore</span>
          </div>
        </div>

        <div className={styles.gradientOrbs}>
          <div
            className={`${styles.orb} ${styles.orb1}`}
            style={{
              transform: `translate(${mousePosition.x / 50}px, ${mousePosition.y / 50}px)`
            }}
          ></div>
          <div
            className={`${styles.orb} ${styles.orb2}`}
            style={{
              transform: `translate(${-mousePosition.x / 30}px, ${mousePosition.y / 30}px)`
            }}
          ></div>
          <div
            className={`${styles.orb} ${styles.orb3}`}
            style={{
              transform: `translate(${mousePosition.x / 40}px, ${-mousePosition.y / 40}px)`
            }}
          ></div>
        </div>
      </div>

      <section className={styles.demoContent}>
        <h2>Recent Ramblings</h2>
        <p>This is where your blog posts would go...</p>
      </section>
    </main>
  )
}
