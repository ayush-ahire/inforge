'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Award, BadgeCheck, Zap } from 'lucide-react'
import { gsap } from 'gsap'
import BlurText from './ui/BlurText'

const features = [
  {
    icon: FileText,
    title: "Fabricate Payslip",
    description: "Generate professional-grade earnings statements with automated tax and deduction logic. Tailored for high-fidelity documentation.",
    className: "lg:col-span-2 lg:row-span-1",
    iconColor: "text-blue-400"
  },
  {
    icon: Award,
    title: "Letters",
    description: "Official Offer & Internship templates mirroring corporate standards.",
    className: "lg:col-span-1 lg:row-span-1",
    iconColor: "text-purple-400"
  },
  {
    icon: BadgeCheck,
    title: "Experience Letters",
    description: "Instantly create high-fidelity experience certificates for your tenure.",
    className: "lg:col-span-1 lg:row-span-1",
    iconColor: "text-emerald-400"
  },
  {
    icon: Zap,
    title: "AI Interview Cheat Sheet",
    description: "Paste a job description and receive a custom strategy. Our AI extracts predicted Q&A, key technical topics, and curated YouTube preparation guides in seconds.",
    className: "lg:col-span-2 lg:row-span-1",
    iconColor: "text-orange-400"
  }
]

// The Twin Component to ensure perfect alignment
const ContentLayer = ({ isBlurred = false, isMasked = false }: { isBlurred?: boolean, isMasked?: boolean }) => (
  <div className="mx-auto max-w-7xl px-6 relative">
    <div className={`text-center mb-16 transition-opacity duration-500 ${isMasked ? 'opacity-100' : ''}`}>
      <BlurText
        text="The Roadmap: Beyond the Bridge."
        delay={100}
        animateBy="words"
        direction="bottom"
        className="justify-center text-white text-3xl md:text-5xl lg:text-6xl font-black mb-4 tracking-tighter"
        highlightWords={["Roadmap", "Beyond"]}
        highlightClass="text-purple-500"
      />
      <p className="text-zinc-500 max-w-2xl mx-auto text-sm md:text-base mt-2">
        We're building the ultimate career augmentation suite. These features are currently in active development.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {features.map((feature, i) => (
        <motion.div
          key={i}
          initial={isMasked ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={isMasked ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className={`relative p-8 rounded-3xl border border-zinc-800/50 backdrop-blur-sm transition-all duration-500 ${feature.className} ${isBlurred ? 'bg-zinc-900/5' : 'bg-zinc-900/20'}`}
        >
          <div className="flex flex-col h-full justify-between">
            <div>
              <div className={`mb-6 p-3 rounded-2xl bg-zinc-900/50 border border-zinc-800 w-fit ${feature.iconColor} ${isBlurred ? 'opacity-20 blur-xs' : 'opacity-100'}`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className={`text-2xl mb-3 tracking-tight transition-all duration-500 ${isBlurred ? 'font-bold blur-[8px] opacity-30 select-none text-white' : 'font-black blur-0 opacity-100 text-white'}`}>
                {feature.title}
              </h3>
              <p className={`leading-relaxed text-sm md:text-base transition-all duration-500 ${isBlurred ? 'text-zinc-400 blur-[8px] opacity-20 select-none' : 'text-zinc-100 blur-0 opacity-100'}`}>
                {feature.description}
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <span className={`text-[10px] uppercase font-bold text-zinc-600 tracking-widest px-3 py-1 rounded-full border border-zinc-800/50 bg-zinc-950/50 ${isBlurred ? 'opacity-20' : 'opacity-100'}`}>
                Coming Soon
              </span>
              <div className={`flex -space-x-2 transition-opacity ${isBlurred ? 'opacity-10' : 'opacity-100'}`}>
                <div className="w-6 h-6 rounded-full border-2 border-zinc-900 bg-zinc-800 animate-pulse" />
                <div className="w-6 h-6 rounded-full border-2 border-zinc-900 bg-zinc-700 animate-pulse delay-75" />
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
)

export default function UpcomingFeatures() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const sharpLayerRef = useRef<HTMLDivElement>(null)
  const magnifierBorderRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    const sharp = sharpLayerRef.current
    const border = magnifierBorderRef.current
    if (!section || !sharp || !border) return

    const xBorder = gsap.quickSetter(border, "x", "px")
    const yBorder = gsap.quickSetter(border, "y", "px")

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      gsap.to(sharp, {
        webkitClipPath: `circle(200px at ${x}px ${y}px)`,
        clipPath: `circle(200px at ${x}px ${y}px)`,
        duration: 0.15,
        ease: "none"
      })

      xBorder(x)
      yBorder(y)
    }

    section.addEventListener("mousemove", handleMouseMove)
    section.addEventListener("mouseenter", () => setIsHovering(true))
    section.addEventListener("mouseleave", () => setIsHovering(false))

    return () => {
      section.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-black py-24 md:py-32 overflow-hidden border-t border-zinc-900 cursor-none"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Layer 1: Blurred (The Base) */}
      <div className="relative z-10 w-full h-full">
        <ContentLayer isBlurred={true} isMasked={false} />
      </div>

      {/* Layer 2: Sharp (The Mask) */}
      <div 
        ref={sharpLayerRef}
        className={`absolute inset-0 z-20 transition-opacity duration-300 pointer-events-none py-24 md:py-32 ${isHovering ? 'opacity-100' : 'opacity-50'}`}
        style={{ clipPath: 'circle(0% at 0 0)' }}
      >
        <ContentLayer isBlurred={false} isMasked={true} />
      </div>

      {/* Visual Magnifier Border Circle */}
      <div
        ref={magnifierBorderRef}
        className={`pointer-events-none absolute left-0 top-0 z-30 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-purple-500/50 shadow-[0_0_80px_rgba(168,85,247,0.3),inset_0_0_40px_rgba(168,85,247,0.2)] transition-opacity duration-300 ${
          isHovering ? 'opacity-100' : 'opacity-0'
        }`}
      >
          <div className="absolute inset-0 rounded-full bg-purple-500/5 " />
      </div>
    </section>
  )
}
