"use client"

import { motion } from "framer-motion"
import { HiExternalLink, HiCode } from "react-icons/hi"

interface ProjectCardProps {
  project: {
    title: string
    description: string
    link: string
    type: string
    status: string
  }
  index: number
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Live":
        return "from-green-500 to-emerald-600"
      case "Open Source":
        return "from-blue-500 to-cyan-600"
      default:
        return "from-slate-500 to-slate-600"
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative"
    >
      <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-700/50 shadow-2xl hover:shadow-cyan-500/10 transition-all duration-500 overflow-hidden">
        {/* Background gradient effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        {/* Status badge */}
        <div className="flex items-center justify-between mb-6">
          <div
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${getStatusColor(project.status)}`}
          >
            {project.status}
          </div>
          <div className="text-sm text-slate-400">{project.type}</div>
        </div>

        {/* Project icon */}
        <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
          <HiCode className="w-6 h-6 text-cyan-400" />
        </div>

        {/* Project title */}
        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-300 transition-colors">
          {project.title}
        </h3>

        {/* Project description */}
        <p className="text-slate-300 leading-relaxed mb-6">{project.description}</p>

        {/* Action button */}
        <motion.a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span>View Project</span>
          <HiExternalLink className="w-4 h-4" />
        </motion.a>

        {/* Decorative elements */}
        <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>
    </motion.div>
  )
}
