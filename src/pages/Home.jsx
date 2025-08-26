import React from 'react'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <div className="p-10 text-center">
      <motion.h1 initial={{opacity:0, y:20}} animate={{opacity:1,y:0}} transition={{duration:1}} className="text-4xl font-bold">
        Hi, I'm Shaik Famim 👋
      </motion.h1>
      <p className="mt-4 text-lg">Web Developer | AI Agent Builder</p>
    </div>
  )
}
