"use client"

import type React from "react"
import { motion } from "framer-motion"
import GlitchText from "./glitch-text"

const works = [
  {
    title: "Calc",
    description: "Let's not type 003 or 911",
    link: "https://calple.vercel.app/",
  },
  {
    title: "Redstone IRL",
    description: "Tweaks",
    link: "https://github.com/eram003/Stuff-I-fw",
  },
]

const WorksSection: React.FC = () => {
  return (
    <section id="works" className="min-h-screen flex items-center justify-center relative snap-start">
      <div className="container mx-auto px-4">
        <GlitchText className="text-4xl font-bold text-center mb-12">Works</GlitchText>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {works.map((work, index) => (
            <motion.div
              key={index}
              className="bg-gray-900 p-6 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-2">{work.title}</h3>
              <p className="text-gray-400 mb-4">{work.description}</p>
              <a
                href={work.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-500 hover:text-red-400 transition-colors duration-300"
              >
                View Project →
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WorksSection
