"use client"

import type React from "react"

import Link from "next/link"
import { motion } from "framer-motion"

interface NeonButtonProps {
  href: string
  children: React.ReactNode
  icon?: React.ReactNode
}

export default function NeonButton({ href, children, icon }: NeonButtonProps) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      <Link
        href={href}
        className="inline-flex items-center px-6 py-3 rounded-full bg-black text-neon-blue border border-neon-blue shadow-neon transition-all duration-300 hover:bg-neon-blue hover:text-black"
      >
        {icon && <span className="mr-2">{icon}</span>}
        {children}
      </Link>
    </motion.div>
  )
}
