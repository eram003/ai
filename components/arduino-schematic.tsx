"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

export default function ArduinoSchematic() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    canvas.width = 600
    canvas.height = 400

    // Draw Arduino board
    ctx.fillStyle = "#00979D"
    ctx.fillRect(100, 50, 400, 300)

    // Draw components
    ctx.fillStyle = "#FFD700"
    ctx.fillRect(150, 100, 50, 50) // LED
    ctx.fillRect(250, 100, 100, 50) // Resistor
    ctx.fillRect(400, 100, 50, 50) // Button

    // Draw connections
    ctx.strokeStyle = "#FF0000"
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.moveTo(175, 150)
    ctx.lineTo(175, 200)
    ctx.lineTo(300, 200)
    ctx.stroke()

    ctx.strokeStyle = "#00FF00"
    ctx.beginPath()
    ctx.moveTo(425, 150)
    ctx.lineTo(425, 250)
    ctx.lineTo(300, 250)
    ctx.stroke()

    // Add labels
    ctx.fillStyle = "#FFFFFF"
    ctx.font = "14px Arial"
    ctx.fillText("LED", 160, 90)
    ctx.fillText("Resistor", 270, 90)
    ctx.fillText("Button", 400, 90)
  }, [])

  return (
    <div className="flex justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <canvas ref={canvasRef} className="border border-gray-700 rounded" width={600} height={400} />
      </motion.div>
    </div>
  )
}
