"use client"

import type React from "react"
import { motion } from "framer-motion"
import GlitchText from "./glitch-text"

const skills = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "Git",
  "HTML/CSS",
  "SQL",
  "RESTful APIs",
  "MongoDB",
  "AWS",
  "Docker",
]

const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="min-h-screen flex items-center justify-center relative snap-start">
      <div className="container mx-auto px-4">
        <GlitchText className="text-4xl font-bold text-center mb-12">Skills</GlitchText>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="bg-gray-900 p-4 rounded-lg text-center"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <span className="text-lg">{skill}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
