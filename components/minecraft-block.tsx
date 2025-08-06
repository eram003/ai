"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"

type BlockType = "grass" | "diamond" | "redstone" | "gold" | "stone"

interface MinecraftBlockProps {
  type: BlockType
  title: string
  onHover: () => void
  onLeave: () => void
  isHovered: boolean
  href: string
}

export default function MinecraftBlock({ type, title, onHover, onLeave, isHovered, href }: MinecraftBlockProps) {
  const [isClicked, setIsClicked] = useState(false)

  const getBlockColors = (type: BlockType) => {
    switch (type) {
      case "grass":
        return {
          top: "bg-green-500",
          side: "bg-green-700",
          bottom: "bg-brown-600",
          hover: "bg-green-400",
          hoverSide: "bg-green-600",
        }
      case "diamond":
        return {
          top: "bg-blue-400",
          side: "bg-blue-600",
          bottom: "bg-blue-800",
          hover: "bg-blue-300",
          hoverSide: "bg-blue-500",
        }
      case "redstone":
        return {
          top: "bg-red-500",
          side: "bg-red-700",
          bottom: "bg-red-900",
          hover: "bg-red-400",
          hoverSide: "bg-red-600",
        }
      case "gold":
        return {
          top: "bg-yellow-400",
          side: "bg-yellow-600",
          bottom: "bg-yellow-800",
          hover: "bg-yellow-300",
          hoverSide: "bg-yellow-500",
        }
      default:
        return {
          top: "bg-gray-400",
          side: "bg-gray-600",
          bottom: "bg-gray-800",
          hover: "bg-gray-300",
          hoverSide: "bg-gray-500",
        }
    }
  }

  const colors = getBlockColors(type)

  return (
    <Link href={href}>
      <motion.div
        className="relative w-48 h-48 mx-auto cursor-pointer perspective-500"
        onMouseEnter={onHover}
        onMouseLeave={onLeave}
        onMouseDown={() => setIsClicked(true)}
        onMouseUp={() => setIsClicked(false)}
        animate={{
          y: isHovered ? -10 : 0,
          scale: isClicked ? 0.95 : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 15,
        }}
      >
        {/* Top face */}
        <div
          className={`absolute inset-0 transform-gpu ${isHovered ? colors.hover : colors.top} border-2 border-black`}
        ></div>

        {/* Right face */}
        <div
          className={`absolute top-0 right-0 w-8 h-full transform-gpu origin-right rotate-y-90 translate-x-8 ${isHovered ? colors.hoverSide : colors.side} border-2 border-black`}
        ></div>

        {/* Left face */}
        <div
          className={`absolute top-0 left-0 w-8 h-full transform-gpu origin-left -rotate-y-90 -translate-x-8 ${isHovered ? colors.hoverSide : colors.side} border-2 border-black`}
        ></div>

        {/* Title */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-minecraft text-white text-xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">{title}</span>
        </div>

        {/* Pixel overlay */}
        <div
          className="absolute inset-0 bg-repeat opacity-30"
          style={{
            backgroundImage:
              "url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAEklEQVQImWNgYGD4z8DAwMAAAAYEAQBXrisyAAAAAElFTkSuQmCC')",
            backgroundSize: "2px 2px",
          }}
        ></div>
      </motion.div>
    </Link>
  )
}
