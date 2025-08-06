"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowLeft, ExternalLink, Github } from "lucide-react"
import MinecraftButton from "@/components/minecraft-button"

interface Project {
  id: string
  title: string
  description: string
  image: string
  tags: string[]
  links: {
    demo?: string
    github?: string
  }
}

export default function ProjectsPage() {
  const [showContent, setShowContent] = useState(false)
  const [selectedProject, setSelectedProject] = useState<string | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true)
    }, 300)

    return () => clearTimeout(timer)
  }, [])

  const projects: Project[] = [
    {
      id: "project1",
      title: "Personal Website",
      description: "My Minecraft-inspired personal portfolio website built with Next.js and Framer Motion.",
      image: "/placeholder.svg?height=300&width=500",
      tags: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
      links: {
        demo: "https://eram003.github.io/003/",
        github: "https://github.com/eram003/003",
      },
    },
    {
      id: "project2",
      title: "CGPAIN'T",
      description: "A creative digital painting application with unique features and tools.",
      image: "/placeholder.svg?height=300&width=500",
      tags: ["JavaScript", "Canvas API", "UI/UX"],
      links: {
        demo: "#",
        github: "#",
      },
    },
    {
      id: "project3",
      title: "Minecraft Mod",
      description: "A custom Minecraft mod that adds new blocks, items, and gameplay mechanics.",
      image: "/placeholder.svg?height=300&width=500",
      tags: ["Java", "Minecraft", "Game Development"],
      links: {
        github: "#",
      },
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-700 to-green-900">
      {/* Minecraft-style stone border */}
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
          <h1 className="text-4xl font-minecraft text-white mb-8">My Projects</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                className={`bg-gray-700 rounded-lg overflow-hidden border-4 ${
                  selectedProject === project.id ? "border-yellow-400" : "border-gray-600"
                } transition-all duration-300 hover:border-green-400`}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedProject(project.id === selectedProject ? null : project.id)}
              >
                <div className="relative h-48">
                  <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
                </div>

                <div className="p-4">
                  <h3 className="text-xl font-minecraft text-white mb-2">{project.title}</h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="bg-gray-600 text-xs text-gray-200 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-3">
                    {project.links.demo && (
                      <Link
                        href={project.links.demo}
                        className="flex items-center text-blue-300 hover:text-blue-200"
                        target="_blank"
                      >
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Demo
                      </Link>
                    )}

                    {project.links.github && (
                      <Link
                        href={project.links.github}
                        className="flex items-center text-purple-300 hover:text-purple-200"
                        target="_blank"
                      >
                        <Github className="w-4 h-4 mr-1" />
                        Code
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <MinecraftButton text="Back to Home" href="/" variant="secondary" />
          </div>
        </motion.div>
      </div>
    </div>
  )
}
