"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { X, ArrowRight } from "lucide-react"

const problems = [
  "Paper-driven workflows",
  "Disconnected systems",
  "Manual data handling",
  "Slow reporting",
  "Avoidable errors",
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 20,
    },
  },
}

export function ActivationsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="challenges" className="relative py-24 bg-[#f8f9fa] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-[#121212]/5" />
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-[#0066FF]/5 rounded-full blur-[100px]" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#FF4B4B]/5 rounded-full blur-[100px]" />

      <div ref={ref} className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Heading & Problems */}
          <div className="md:col-span-7 space-y-8">
            <div className="space-y-4">
              <motion.h2
                className="text-4xl md:text-5xl lg:text-6xl font-black text-[#121212] tracking-tight leading-[1.1]"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
              >
                Healthcare is advancing.{" "}
                <span className="text-[#121212]/40 block mt-1">Hospital software is not.</span>
              </motion.h2>
              
              <motion.p
                className="text-[#121212]/60 font-mono text-sm md:text-base max-w-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.4, 0.25, 1] }}
              >
                Hospitals run the most important operations on earth. Yet many depend on:
              </motion.p>
            </div>

            {/* Problems List Container (Light themed) */}
            <motion.div
              className="bg-white border border-[#121212]/5 rounded-2xl p-6 md:p-8 space-y-4 shadow-[0_10px_30px_rgba(0,0,0,0.02)]"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              {problems.map((problem) => (
                <motion.div
                  key={problem}
                  variants={itemVariants}
                  className="flex items-center gap-4 py-2 border-b border-[#121212]/5 last:border-b-0 group cursor-pointer"
                  whileHover={{ x: 6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className="w-6 h-6 rounded-full bg-[#FF4B4B]/10 flex items-center justify-center group-hover:bg-[#FF4B4B]/20 transition-colors duration-300">
                    <X className="w-3.5 h-3.5 text-[#FF4B4B]" />
                  </div>
                  <span className="text-[#121212]/80 font-mono text-sm md:text-base group-hover:text-[#121212] transition-colors duration-300">
                    {problem}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Blue Card (Pops perfectly on light bg) */}
          <div className="md:col-span-5 h-full flex items-stretch">
            <motion.div
              className="w-full bg-gradient-to-br from-[#0066FF] to-[#0044CC] rounded-3xl p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group shadow-[0_20px_50px_rgba(0,102,255,0.15)] min-h-[350px] cursor-pointer"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
              whileHover={{ 
                y: -6, 
                boxShadow: "0 25px 60px rgba(0,102,255,0.25)",
                transition: { type: "spring", stiffness: 400, damping: 17 }
              }}
            >
              {/* Graphic overlays inside the card */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent)] pointer-events-none" />
              <motion.div 
                className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-700"
              />

              <div className="space-y-6 relative z-10">
                <h3 className="text-2xl md:text-3xl font-black text-white leading-tight">
                  That's not a technology problem. That's a systems problem.
                </h3>
              </div>

              <div className="space-y-4 relative z-10 mt-8">
                <div className="h-[1px] bg-white/20 w-12" />
                <div className="flex items-center justify-between">
                  <p className="text-white font-mono text-sm md:text-base tracking-wide font-bold">
                    PixxelAI solves it.
                  </p>
                  <motion.div
                    className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300"
                    whileHover={{ x: 4 }}
                  >
                    <ArrowRight className="w-4 h-4 text-white" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  )
}
