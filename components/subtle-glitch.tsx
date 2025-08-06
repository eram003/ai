"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import Image from "next/image"

interface SubtleGlitchProps {
  children?: React.ReactNode
  text?: string
  image?: string
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  className?: string
}

const SubtleGlitch: React.FC<SubtleGlitchProps> = ({
  children,
  text,
  image,
  imageAlt = "Glitched image",
  imageWidth = 100,
  imageHeight = 100,
  className = "",
}) => {
  const [glitchIntensity, setGlitchIntensity] = useState(0)
  const requestRef = useRef<number>()
  const previousTimeRef = useRef<number>()

  const animate = (time: number) => {
    if (previousTimeRef.current === undefined) {
      previousTimeRef.current = time
    }
    const deltaTime = time - previousTimeRef.current
    previousTimeRef.current = time

    // Random glitch trigger
    if (Math.random() < 0.03) {
      // Increased frequency of glitches
      setGlitchIntensity(0.8)
    } else {
      setGlitchIntensity((prev) => Math.max(0, prev - deltaTime * 0.005))
    }

    requestRef.current = requestAnimationFrame(animate)
  }

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate)
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current)
      }
    }
  }, [])

  const getGlitchStyle = () => {
    if (glitchIntensity <= 0) return {}

    return {
      filter: `
        brightness(${1 + glitchIntensity * 0.3})
        contrast(${1 + glitchIntensity * 0.2})
        blur(${glitchIntensity * 0.3}px)
      `,
      textShadow: `
        ${Math.random() * 2 - 1}px 0 rgba(255,0,255,${glitchIntensity * 0.5}),
        ${Math.random() * -2 + 1}px 0 rgba(0,255,255,${glitchIntensity * 0.5})
      `,
      transform: `translate(${(Math.random() * 2 - 1) * glitchIntensity}px, ${(Math.random() * 2 - 1) * glitchIntensity}px)`,
      transition: "filter 0.05s linear",
    }
  }

  if (image) {
    return (
      <div className={`relative inline-block ${className}`} style={getGlitchStyle()}>
        <Image
          src={image || "/placeholder.svg"}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          style={{ mixBlendMode: "normal" }}
        />
      </div>
    )
  }

  if (text) {
    return (
      <span className={`inline-block ${className}`} style={getGlitchStyle()}>
        {text}
      </span>
    )
  }

  return (
    <div className={`inline-block ${className}`} style={getGlitchStyle()}>
      {children}
    </div>
  )
}

export default SubtleGlitch
