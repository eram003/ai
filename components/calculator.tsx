"use client"

import { useState } from "react"
import { motion } from "framer-motion"

export default function Calculator() {
  const [display, setDisplay] = useState("0")
  const [expression, setExpression] = useState("")

  const handleClick = (value: string) => {
    if (display === "0" && value !== ".") {
      setDisplay(value)
    } else {
      setDisplay(display + value)
    }
    setExpression(expression + value)
  }

  const handleClear = () => {
    setDisplay("0")
    setExpression("")
  }

  const handleCalculate = () => {
    try {
      const result = eval(expression)
      setDisplay(result.toString())
      setExpression(result.toString())
    } catch (error) {
      setDisplay("Error")
    }
  }

  const buttons = ["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "=", "+"]

  return (
    <div className="w-64 mx-auto bg-gray-900 p-4 rounded-lg shadow-lg">
      <div className="bg-gray-800 p-2 rounded mb-4">
        <div className="text-right text-2xl">{display}</div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {buttons.map((btn) => (
          <motion.button
            key={btn}
            className={`p-2 rounded ${btn === "=" ? "col-span-2 bg-neon-blue text-black" : "bg-gray-700"}`}
            onClick={() => (btn === "=" ? handleCalculate() : handleClick(btn))}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {btn}
          </motion.button>
        ))}
        <motion.button
          className="col-span-2 p-2 rounded bg-neon-pink text-black"
          onClick={handleClear}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          Clear
        </motion.button>
      </div>
    </div>
  )
}
