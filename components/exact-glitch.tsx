"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import Image from "next/image"

interface ExactGlitchProps {
  children?: React.ReactNode
  text?: string
  image?: string
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  className?: string
}

const ExactGlitch: React.FC<ExactGlitchProps> = ({
  children,
  text,
  image,
  imageAlt = "Glitched image",
  imageWidth = 100,
  imageHeight = 100,
  className = "",
}) => {
  const [isActive, setIsActive] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const triggerGlitch = () => {
    setIsActive(true)

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {
      setIsActive(false)
    }, 300)
  }

  useEffect(() => {
    // Initial glitch after 1.5 seconds
    const initialTimeout = setTimeout(() => {
      triggerGlitch()
    }, 1500)

    // Random glitches
    const glitchInterval = setInterval(() => {
      // 15% chance of glitching every 4 seconds
      if (Math.random() < 0.15) {
        triggerGlitch()
      }
    }, 4000)

    return () => {
      clearTimeout(initialTimeout)
      clearInterval(glitchInterval)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  if (image) {
    return (
      <div className={`image-glitch ${isActive ? "active" : ""} ${className}`}>
        <Image src={image || "/placeholder.svg"} alt={imageAlt} width={imageWidth} height={imageHeight} />
      </div>
    )
  }

  if (text) {
    return (
      <div className={`glitch-effect ${isActive ? "active" : ""} ${className}`} data-text={text}>
        {text}
      </div>
    )
  }

  return <div className={`glitch-effect ${isActive ? "active" : ""} ${className}`}>{children}</div>
}

export default ExactGlitch
