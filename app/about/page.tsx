"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import MinecraftButton from "@/components/minecraft-button"

export default function AboutPage() {
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true)
    }, 300)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-600 to-blue-800">
      {/* Minecraft-style dirt border */}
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
      <div className="container mx-auto px-16 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 20 }}
          transition={{ duration: 0.8 }}
          className="bg-gray-800 bg-opacity-80 p-8 rounded-lg border-4 border-gray-900"
        >
          <h1 className="text-4xl font-minecraft text-white mb-8">About Me</h1>

          <div className="prose prose-invert max-w-none">
            <p className="text-lg">
              Hello! I'm eram003, a developer and Minecraft enthusiast. This is where I share my projects, experiences,
              and creative endeavors.
            </p>

            <h2 className="text-2xl font-minecraft mt-8 mb-4">My Skills</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-green-800 bg-opacity-50 p-4 rounded border-2 border-green-900">
                <h3 className="font-minecraft text-xl mb-2">Web Development</h3>
                <p>HTML, CSS, JavaScript, React, Next.js</p>
              </div>

              <div className="bg-blue-800 bg-opacity-50 p-4 rounded border-2 border-blue-900">
                <h3 className="font-minecraft text-xl mb-2">Game Design</h3>
                <p>Unity, Minecraft Modding, Level Design</p>
              </div>

              <div className="bg-red-800 bg-opacity-50 p-4 rounded border-2 border-red-900">
                <h3 className="font-minecraft text-xl mb-2">Creative Tools</h3>
                <p>CGPAIN'T, Blender, Photoshop</p>
              </div>
            </div>

            <h2 className="text-2xl font-minecraft mt-8 mb-4">My Journey</h2>

            <p>
              I started my journey in the digital world by creating Minecraft mods and custom maps. This sparked my
              interest in programming and design, leading me to explore web development and other creative technologies.
            </p>

            <p className="mt-4">
              When I'm not coding, you can find me building elaborate structures in Minecraft, experimenting with new
              design tools, or working on my next big project.
            </p>

            <div className="mt-8 flex justify-center">
              <MinecraftButton text="View My Projects" href="/projects" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
