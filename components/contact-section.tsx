"use client"

import type React from "react"
import { motion } from "framer-motion"
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa"
import GlitchText from "./glitch-text"

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="min-h-screen flex items-center justify-center relative snap-start">
      <div className="container mx-auto px-4 text-center">
        <GlitchText className="text-4xl font-bold mb-12">Contact Information</GlitchText>
        <motion.div
          className="flex justify-center space-x-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <a
            href="https://github.com/eram003"
            target="_blank"
            rel="noopener noreferrer"
            className="text-4xl text-white hover:text-red-500 transition-colors duration-300"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/eram003/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-4xl text-white hover:text-red-500 transition-colors duration-300"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:sleram16@gmail.com"
            className="text-4xl text-white hover:text-red-500 transition-colors duration-300"
          >
            <FaEnvelope />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default ContactSection
