"use client"

import type React from "react"

import Link from "next/link"
import { motion } from "framer-motion"

interface SocialIconProps {
  href: string
  icon: React.ReactNode
  label: string
  colorClass: string
}

export default function SocialIcon({ href, icon, label, colorClass }: SocialIconProps) {
  return (
    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-center w-10 h-10 rounded-full bg-gray-800 text-white/80 ${colorClass} transition-colors`}
        aria-label={label}
      >
        {icon}
      </Link>
    </motion.div>
  )
}
