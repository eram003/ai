"use client"

import type React from "react"
import { motion } from "framer-motion"
import { FaLightbulb } from "react-icons/fa"

interface FlickeringLightbulbProps {
  className?: string
}

const FlickeringLightbulb: React.FC<FlickeringLightbulbProps> = ({ className }) => {
  const flickerVariants = {
    on: { opacity: 1, filter: "drop-shadow(0 0 10px #ffff00)" },
    off: { opacity: 0.5, filter: "drop-shadow(0 0 0px #ffff00)" },
  }

  return (
    <motion.div
      className={className}
      animate="on"
      variants={flickerVariants}
      transition={{
        duration: 0.2,
        repeat: Number.POSITIVE_INFINITY,
        repeatType: "reverse",
        times: [0, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
        repeatDelay: Math.random() * 5 + 2,
      }}
    >
      <FaLightbulb size={32} color="#ffff00" />
    </motion.div>
  )
}

export default FlickeringLightbulb
