"use client"

import type React from "react"

import { useState, useEffect } from "react"

interface GlitchTextProps {
  children: React.ReactNode
  className?: string
}

export default function GlitchText({ children, className = "" }: GlitchTextProps) {
  const [isGlitching, setIsGlitching] = useState(false)

  useEffect(() => {
    const glitchInterval = setInterval(
      () => {
        if (Math.random() < 0.1) {
          setIsGlitching(true)
          setTimeout(() => setIsGlitching(false), 100 + Math.random() * 100)
        }
      },
      2000 + Math.random() * 3000,
    )

    return () => clearInterval(glitchInterval)
  }, [])

  return (
    <span className={`relative inline-block ${className}`}>
      <span
        className={`relative z-10 ${isGlitching ? "animate-pulse" : ""}`}
        style={{
          transform: isGlitching ? `translate(${Math.random() * 4 - 2}px, ${Math.random() * 2 - 1}px)` : "none",
          transition: "transform 0.1s ease",
        }}
      >
        {children}
      </span>

      {isGlitching && (
        <>
          <span
            className="absolute top-0 left-0 text-red-500 opacity-60 z-0"
            style={{
              clipPath: "inset(0 0 60% 0)",
              transform: `translate(${Math.random() * 6 - 3}px, ${Math.random() * 2 - 1}px)`,
            }}
          >
            {children}
          </span>
          <span
            className="absolute top-0 left-0 text-cyan-500 opacity-60 z-0"
            style={{
              clipPath: "inset(40% 0 0 0)",
              transform: `translate(${Math.random() * 6 - 3}px, ${Math.random() * 2 - 1}px)`,
            }}
          >
            {children}
          </span>
        </>
      )}
    </span>
  )
}
