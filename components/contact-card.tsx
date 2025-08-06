"use client"

import { motion } from "framer-motion"
import type { IconType } from "react-icons"

interface ContactCardProps {
  icon: IconType
  label: string
  href: string
  gradient: string
  index: number
}

export default function ContactCard({ icon: Icon, label, href, gradient, index }: ContactCardProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="group relative block"
    >
      <div className="relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl hover:shadow-2xl transition-all duration-300 text-center overflow-hidden">
        {/* Background gradient effect */}
        <div
          className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl`}
        ></div>

        {/* Icon container */}
        <div
          className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}
        >
          <Icon className="w-8 h-8 text-white" />
        </div>

        {/* Label */}
        <h3 className="text-lg font-semibold text-white group-hover:text-cyan-300 transition-colors">{label}</h3>

        {/* Hover effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
      </div>
    </motion.a>
  )
}
