"use client"

import type React from "react"
import { motion } from "framer-motion"

interface SkillBubbleProps {
  skill: {
    name: string
    link: string
    isElite?: boolean
    isTop?: boolean
  }
}

const SkillBubble: React.FC<SkillBubbleProps> = ({ skill }) => {
  // Create more professional styling with refined colors
  const bubbleStyle = skill.isElite
    ? "bg-gradient-to-r from-[#334155] to-[#1e293b] text-white border border-[#475569]/30 shadow-[0_4px_12px_rgba(15,23,42,0.2)]"
    : skill.isTop
      ? "bg-gradient-to-r from-[#334155] to-[#1e293b] text-white border border-[#475569]/30 shadow-[0_4px_12px_rgba(15,23,42,0.2)]"
      : "bg-gradient-to-r from-[#1e293b] to-[#0f172a] text-white border border-[#334155]/30 shadow-[0_4px_12px_rgba(15,23,42,0.15)]"

  return (
    <motion.div
      whileHover={{
        scale: 1.03,
        y: -2,
        boxShadow: "0 8px 16px rgba(15,23,42,0.25)",
      }}
      whileTap={{ scale: 0.98 }}
      className={`rounded-full px-6 py-3.5 ${bubbleStyle} transition-all duration-300 cursor-pointer backdrop-blur-sm`}
    >
      {skill.link ? (
        <a
          href={skill.link}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full h-full text-center font-medium"
        >
          {skill.name}
        </a>
      ) : (
        <div className="text-center font-medium">{skill.name}</div>
      )}
    </motion.div>
  )
}

export default SkillBubble
