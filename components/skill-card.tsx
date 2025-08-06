"use client"

import { motion } from "framer-motion"
import { HiExternalLink, HiStar } from "react-icons/hi"

interface SkillCardProps {
  skill: {
    name: string
    link: string
    level: string
    category: string
    isPremium?: boolean
  }
  index: number
}

export default function SkillCard({ skill, index }: SkillCardProps) {
  const getLevelColor = (level: string) => {
    switch (level) {
      case "Expert":
        return "from-emerald-500 to-green-600"
      case "Professional":
        return "from-blue-500 to-cyan-600"
      case "Advanced":
        return "from-purple-500 to-violet-600"
      case "Intermediate":
        return "from-orange-500 to-amber-600"
      default:
        return "from-slate-500 to-slate-600"
    }
  }

  const getCategoryIcon = (category: string) => {
    const icons: { [key: string]: string } = {
      Database: "🗄️",
      Security: "🔒",
      Marketing: "📈",
      Programming: "💻",
      Creative: "🎨",
      Analytics: "📊",
      Engineering: "⚡",
    }
    return icons[category] || "🔧"
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group relative"
    >
      <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden">
        {/* Premium badge */}
        {skill.isPremium && (
          <div className="absolute top-3 right-3">
            <div className="flex items-center space-x-1 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-full px-2 py-1">
              <HiStar className="w-3 h-3 text-yellow-400" />
              <span className="text-xs text-yellow-400 font-medium">Premium</span>
            </div>
          </div>
        )}

        {/* Category icon */}
        <div className="text-2xl mb-3">{getCategoryIcon(skill.category)}</div>

        {/* Skill name */}
        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-300 transition-colors">
          {skill.name}
        </h3>

        {/* Category */}
        <p className="text-sm text-slate-400 mb-3">{skill.category}</p>

        {/* Level badge */}
        <div
          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-white bg-gradient-to-r ${getLevelColor(skill.level)} mb-4`}
        >
          {skill.level}
        </div>

        {/* Link */}
        {skill.link && (
          <motion.a
            href={skill.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 transition-colors text-sm font-medium"
            whileHover={{ x: 5 }}
          >
            <span>View Certificate</span>
            <HiExternalLink className="w-4 h-4" />
          </motion.a>
        )}

        {/* Hover effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
      </div>
    </motion.div>
  )
}
