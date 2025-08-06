"use client"

import type React from "react"
import { useEffect, useRef } from "react"
import styles from "./glitch-effect.module.css"

interface GlitchEffectProps {
  children: React.ReactNode
}

const GlitchEffect: React.FC<GlitchEffectProps> = ({ children }) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const glitchInterval = setInterval(() => {
      container.classList.add(styles.glitch)
      setTimeout(() => {
        container.classList.remove(styles.glitch)
      }, 200)
    }, 3000)

    return () => clearInterval(glitchInterval)
  }, [])

  return (
    <div ref={containerRef} className={styles.glitchContainer}>
      <div className={styles.glitchContent}>{children}</div>
      <div className={styles.glitchContent}>{children}</div>
      <div className={styles.glitchContent}>{children}</div>
    </div>
  )
}

export default GlitchEffect
