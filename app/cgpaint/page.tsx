"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft, Download, Eraser, Paintbrush, Undo, Redo } from "lucide-react"
import MinecraftButton from "@/components/minecraft-button"

export default function CGPaintPage() {
  const [showContent, setShowContent] = useState(false)
  const [isDrawing, setIsDrawing] = useState(false)
  const [tool, setTool] = useState<"brush" | "eraser">("brush")
  const [color, setColor] = useState("#3b82f6")
  const [size, setSize] = useState(5)
  const [history, setHistory] = useState<ImageData[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const contextRef = useRef<CanvasRenderingContext2D | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true)
    }, 300)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Set canvas dimensions
    canvas.width = 800
    canvas.height = 600

    // Get context
    const context = canvas.getContext("2d")
    if (!context) return

    context.lineCap = "round"
    context.lineJoin = "round"
    context.strokeStyle = color
    context.lineWidth = size
    contextRef.current = context

    // Initialize with white background
    context.fillStyle = "white"
    context.fillRect(0, 0, canvas.width, canvas.height)

    // Save initial state
    const initialState = context.getImageData(0, 0, canvas.width, canvas.height)
    setHistory([initialState])
    setHistoryIndex(0)
  }, [])

  useEffect(() => {
    if (!contextRef.current) return
    contextRef.current.strokeStyle = tool === "eraser" ? "white" : color
    contextRef.current.lineWidth = size
  }, [color, size, tool])

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas || !contextRef.current) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    contextRef.current.beginPath()
    contextRef.current.moveTo(x, y)
    setIsDrawing(true)
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !contextRef.current || !canvasRef.current) return

    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    contextRef.current.lineTo(x, y)
    contextRef.current.stroke()
  }

  const stopDrawing = () => {
    if (!isDrawing || !contextRef.current || !canvasRef.current) return

    contextRef.current.closePath()
    setIsDrawing(false)

    // Save state to history
    const canvas = canvasRef.current
    const currentState = contextRef.current.getImageData(0, 0, canvas.width, canvas.height)

    // Remove any states after current index
    const newHistory = history.slice(0, historyIndex + 1)
    setHistory([...newHistory, currentState])
    setHistoryIndex(newHistory.length)
  }

  const undo = () => {
    if (historyIndex <= 0 || !contextRef.current || !canvasRef.current) return

    const newIndex = historyIndex - 1
    setHistoryIndex(newIndex)

    const canvas = canvasRef.current
    contextRef.current.putImageData(history[newIndex], 0, 0)
  }

  const redo = () => {
    if (historyIndex >= history.length - 1 || !contextRef.current || !canvasRef.current) return

    const newIndex = historyIndex + 1
    setHistoryIndex(newIndex)

    const canvas = canvasRef.current
    contextRef.current.putImageData(history[newIndex], 0, 0)
  }

  const downloadImage = () => {
    if (!canvasRef.current) return

    const link = document.createElement("a")
    link.download = "cgpaint-creation.png"
    link.href = canvasRef.current.toDataURL("image/png")
    link.click()
  }

  const colors = [
    "#ef4444", // red
    "#f97316", // orange
    "#eab308", // yellow
    "#22c55e", // green
    "#3b82f6", // blue
    "#8b5cf6", // purple
    "#ec4899", // pink
    "#000000", // black
    "#ffffff", // white
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-700 to-purple-900">
      {/* Minecraft-style border */}
      <div
        className="fixed top-0 left-0 right-0 h-8 bg-repeat-x z-10"
        style={{
          backgroundImage: "url('/placeholder.svg?height=32&width=32')",
          backgroundSize: "32px 32px",
        }}
      ></div>

      <div
        className="fixed bottom-0 left-0 right-0 h-8 bg-repeat-x z-10"
        style={{
          backgroundImage: "url('/placeholder.svg?height=32&width=32')",
          backgroundSize: "32px 32px",
        }}
      ></div>

      <div
        className="fixed top-0 left-0 bottom-0 w-8 bg-repeat-y z-10"
        style={{
          backgroundImage: "url('/placeholder.svg?height=32&width=32')",
          backgroundSize: "32px 32px",
        }}
      ></div>

      <div
        className="fixed top-0 right-0 bottom-0 w-8 bg-repeat-y z-10"
        style={{
          backgroundImage: "url('/placeholder.svg?height=32&width=32')",
          backgroundSize: "32px 32px",
        }}
      ></div>

      {/* Back button */}
      <div className="fixed top-12 left-12 z-20">
        <Link href="/">
          <div className="flex items-center text-white hover:text-green-300 transition-colors">
            <ArrowLeft className="mr-2" />
            <span className="font-minecraft">Back to Home</span>
          </div>
        </Link>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 20 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl font-minecraft text-white mb-8 text-center">CGPAIN'T</h1>

          <div className="flex flex-col items-center">
            <div className="bg-gray-800 p-4 rounded-lg border-4 border-gray-900 mb-4">
              <div className="flex justify-between items-center mb-4">
                <div className="flex space-x-2">
                  <button
                    className={`p-2 rounded ${tool === "brush" ? "bg-blue-600" : "bg-gray-700"}`}
                    onClick={() => setTool("brush")}
                  >
                    <Paintbrush className="text-white" />
                  </button>
                  <button
                    className={`p-2 rounded ${tool === "eraser" ? "bg-blue-600" : "bg-gray-700"}`}
                    onClick={() => setTool("eraser")}
                  >
                    <Eraser className="text-white" />
                  </button>
                </div>

                <div className="flex space-x-2">
                  <button
                    className="p-2 rounded bg-gray-700 disabled:opacity-50"
                    onClick={undo}
                    disabled={historyIndex <= 0}
                  >
                    <Undo className="text-white" />
                  </button>
                  <button
                    className="p-2 rounded bg-gray-700 disabled:opacity-50"
                    onClick={redo}
                    disabled={historyIndex >= history.length - 1}
                  >
                    <Redo className="text-white" />
                  </button>
                  <button className="p-2 rounded bg-gray-700" onClick={downloadImage}>
                    <Download className="text-white" />
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-center mb-4">
                <div className="flex space-x-2">
                  {colors.map((c) => (
                    <button
                      key={c}
                      className={`w-8 h-8 rounded-full ${color === c ? "ring-2 ring-white" : ""}`}
                      style={{ backgroundColor: c }}
                      onClick={() => setColor(c)}
                    />
                  ))}
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-white">Size:</span>
                  <input
                    type="range"
                    min="1"
                    max="30"
                    value={size}
                    onChange={(e) => setSize(Number.parseInt(e.target.value))}
                    className="w-32"
                  />
                </div>
              </div>

              <canvas
                ref={canvasRef}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                className="border-2 border-gray-600 bg-white cursor-crosshair"
                style={{ maxWidth: "100%", height: "auto" }}
              />
            </div>

            <div className="mt-4">
              <MinecraftButton text="Back to Home" href="/" variant="secondary" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
