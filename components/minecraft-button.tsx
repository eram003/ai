"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"

interface MinecraftButtonProps {
  text: string
  href: string
  variant?: "primary" | "secondary"
}

export default function MinecraftButton({ text, href, variant = "primary" }: MinecraftButtonProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  const getButtonColors = (variant: "primary" | "secondary") => {
    if (variant === "primary") {
      return {
        bg: "bg-green-600",
        bgHover: "bg-green-500",
        border: "border-green-800",
        borderBottom: "border-b-green-900",
        shadow: "shadow-[inset_0_-6px_0_0_rgba(0,0,0,0.3)]",
      }
    } else {
      return {
        bg: "bg-gray-600",
        bgHover: "bg-gray-500",
        border: "border-gray-800",
        borderBottom: "border-b-gray-900",
        shadow: "shadow-[inset_0_-6px_0_0_rgba(0,0,0,0.3)]",
      }
    }
  }

  const colors = getButtonColors(variant)

  return (
    <Link href={href}>
      <motion.button
        className={`relative px-8 py-3 font-minecraft text-white text-xl border-2 ${colors.border} ${colors.borderBottom} ${isHovered ? colors.bgHover : colors.bg} ${colors.shadow} transition-colors`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        animate={{
          y: isPressed ? 4 : 0,
          boxShadow: isPressed ? "inset 0 -2px 0 0 rgba(0,0,0,0.3)" : "inset 0 -6px 0 0 rgba(0,0,0,0.3)",
        }}
      >
        {text}

        {/* Pixel overlay */}
        <div
          className="absolute inset-0 bg-repeat opacity-30"
          style={{
            backgroundImage:
              "url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAEklEQVQImWNgYGD4z8DAwMAAAAYEAQBXrisyAAAAAElFTkSuQmCC')",
            backgroundSize: "2px 2px",
          }}
        ></div>
      </motion.button>
    </Link>
  )
}
