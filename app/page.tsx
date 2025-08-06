"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from "react-icons/fa"
import Image from "next/image"
import GlitchText from "@/components/glitch-text"

export default function Home() {
  const [activeSection, setActiveSection] = useState("about")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const sections = ["about", "works", "skills", "contact"]

  const skills = [
    {
      name: "SQL",
      link: "https://www.datacamp.com/certificate/SQA0018580351758",
      level: "Expert",
      description: "Database management and analysis",
    },
    {
      name: "Cybersecurity",
      link: "https://coursera.org/verify/professional-cert/EO69XMLBN4RW",
      level: "Professional",
      description: "Security protocols and risk assessment",
    },
    {
      name: "Social Media Marketing",
      link: "https://www.coursera.org/account/accomplishments/verify/IGT9FBFLYBUE",
      level: "Advanced",
      description: "Digital marketing strategies",
    },
    {
      name: "Python Programming",
      link: "https://www.linkedin.com/learning/certificates/2b9a7f06d67bfda05fadfc5b2939a14c23b1a5768b2e98c52c59a4e7cd3ef945",
      level: "Advanced",
      description: "Data analysis and automation",
    },
    {
      name: "Final Cut Pro",
      link: "",
      level: "Intermediate",
      description: "Video editing and production",
    },
    {
      name: "Data Analysis",
      link: "https://www.linkedin.com/learning/certificates/2b9a7f06d67bfda05fadfc5b2939a14c23b1a5768b2e98c52c59a4e7cd3ef945",
      level: "Advanced",
      description: "Statistical analysis and visualization",
    },
    {
      name: "Circuit Design",
      link: "https://www.linkedin.com/learning/certificates/09559a7fe68f7fb11918c2c7a78db2e2f25b232a5072a7c5347be71f9cad4094",
      level: "Intermediate",
      description: "Electronic circuit development",
    },
    {
      name: "C Programming",
      link: "",
      level: "Intermediate",
      description: "System programming fundamentals",
    },
  ]

  const projects = [
    {
      title: "Calc",
      description: "Web-based calculator with advanced mathematical operations.",
      link: "https://calple.vercel.app/",
      status: "Live",
      tech: "Web Application",
    },
    {
      title: "Redstone IRL",
      description: "Hardware automation projects exploring digital logic implementation.",
      link: "https://github.com/eram003/Stuff-I-fw",
      status: "Development",
      tech: "Hardware Project",
    },
  ]

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="py-16 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            className="flex flex-col items-center mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6">
              <Image src="https://imgur.com/jfhUvHu.png" alt="eram003" width={90} height={90} className="rounded-xl" />
            </div>
            <GlitchText className="text-6xl md:text-7xl font-bold">eram003</GlitchText>
          </motion.div>

          <motion.p
            className="text-lg text-slate-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            EEE Student at BRAC University
          </motion.p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-t border-slate-800 py-6">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex justify-center space-x-8">
            {sections.map((section) => (
              <button
                key={section}
                onClick={() => setActiveSection(section)}
                className={`px-4 py-2 text-base font-medium transition-colors ${
                  activeSection === section ? "text-cyan-400" : "text-slate-400 hover:text-white"
                }`}
              >
                {section}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="py-12">
        <div className="max-w-4xl mx-auto px-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {activeSection === "about" && (
                <div>
                  <h2 className="text-3xl font-bold mb-8">
                    <GlitchText>About</GlitchText>
                  </h2>

                  <div className="space-y-6 text-slate-300">
                    <p className="text-lg leading-relaxed">
                      Undergraduate student studying Electrical & Electronic Engineering at BRAC University.
                    </p>

                    <div className="bg-slate-900 rounded-lg p-6 border border-slate-800">
                      <h3 className="text-xl font-semibold mb-4 text-white">Focus Areas</h3>
                      <ul className="space-y-2 text-slate-300">
                        <li>• Digital systems and circuit design</li>
                        <li>• Data analysis and statistical methods</li>
                        <li>• Hardware-software integration</li>
                        <li>• Automation and control systems</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === "works" && (
                <div>
                  <h2 className="text-3xl font-bold mb-8">
                    <GlitchText>Projects</GlitchText>
                  </h2>

                  <div className="space-y-8">
                    {projects.map((project, index) => (
                      <div
                        key={project.title}
                        className="bg-slate-900 rounded-lg p-6 border border-slate-800 hover:border-slate-700 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <h3 className="text-xl font-bold text-white">{project.title}</h3>
                          <span className="text-sm text-slate-400 bg-slate-800 px-3 py-1 rounded-full">
                            {project.status}
                          </span>
                        </div>

                        <p className="text-slate-300 mb-4">{project.description}</p>

                        <div className="flex items-center justify-between">
                          <span className="text-sm text-slate-500">{project.tech}</span>
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-cyan-400 hover:text-cyan-300 transition-colors"
                          >
                            View Project →
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === "skills" && (
                <div>
                  <h2 className="text-3xl font-bold mb-8">
                    <GlitchText>Skills</GlitchText>
                  </h2>

                  <div className="grid md:grid-cols-2 gap-6">
                    {skills.map((skill, index) => (
                      <div
                        key={skill.name}
                        className="bg-slate-900 rounded-lg p-5 border border-slate-800 hover:border-slate-700 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
                          <span className="text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded">{skill.level}</span>
                        </div>

                        <p className="text-sm text-slate-400 mb-3">{skill.description}</p>

                        {skill.link && (
                          <a
                            href={skill.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
                          >
                            View Certificate →
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === "contact" && (
                <div>
                  <h2 className="text-3xl font-bold mb-8">
                    <GlitchText>Contact</GlitchText>
                  </h2>

                  <div className="space-y-6">
                    <p className="text-lg text-slate-300">Available for professional inquiries and collaboration.</p>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {[
                        {
                          icon: FaGithub,
                          label: "GitHub",
                          href: "https://github.com/eram003",
                          description: "Projects and repositories",
                        },
                        {
                          icon: FaLinkedin,
                          label: "LinkedIn",
                          href: "https://www.linkedin.com/in/eram003/",
                          description: "Professional profile",
                        },
                        {
                          icon: FaEnvelope,
                          label: "Email",
                          href: "mailto:sleram16@gmail.com",
                          description: "Direct contact",
                        },
                        {
                          icon: FaFileAlt,
                          label: "Resume",
                          href: "https://drive.google.com/file/d/1lOzd4J1--OBF9UWCNDSTM8u_KBAgS0VF/view?usp=sharing",
                          description: "Professional summary",
                        },
                      ].map((contact) => (
                        <a
                          key={contact.label}
                          href={contact.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-slate-900 rounded-lg p-5 border border-slate-800 hover:border-slate-700 transition-colors block group"
                        >
                          <div className="flex items-center space-x-3 mb-2">
                            <contact.icon className="w-5 h-5 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                            <span className="font-semibold text-white">{contact.label}</span>
                          </div>
                          <p className="text-sm text-slate-400">{contact.description}</p>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-slate-800 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-slate-500 text-sm">© 2025 eram003. All rights are NOT reserved.</p>
        </div>
      </footer>
    </div>
  )
}
