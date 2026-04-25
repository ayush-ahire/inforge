'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BlurText from './ui/BlurText'

gsap.registerPlugin(ScrollTrigger)

export default function WhatWeDoDifferent() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || cardsRef.current.length === 0) return

    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // DESKTOP: Horizontal Right-to-Left Scrub
      gsap.set(cardsRef.current, { x: "100%", opacity: 0, pointerEvents: "none" })
      gsap.set(cardsRef.current[0], { x: "0%", opacity: 1, pointerEvents: "auto" })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=700%", // Longer for 4 features
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          refreshPriority: 2, // 2nd pinned section in chain
        }
      })

      tl.to({}, { duration: 0.5 }) // Initial Pause on Card 1
        
        // Card 0 Exits Left, Card 1 Enters from Right
        .to(cardsRef.current[0], { x: "-100%", opacity: 0, scale: 0.9, pointerEvents: "none", duration: 1 }, 1)
        .to(cardsRef.current[1], { x: "0%", opacity: 1, scale: 1, pointerEvents: "auto", duration: 1 }, 1.3)
        
        // Card 1 Exits Left, Card 2 Enters from Right
        .to(cardsRef.current[1], { x: "-100%", opacity: 0, scale: 0.9, pointerEvents: "none", duration: 1 }, 2.8)
        .to(cardsRef.current[2], { x: "0%", opacity: 1, scale: 1, pointerEvents: "auto", duration: 1 }, 3.1)
        
        // Card 2 Exits Left, Card 3 Enters from Right
        .to(cardsRef.current[2], { x: "-100%", opacity: 0, scale: 0.9, pointerEvents: "none", duration: 1 }, 4.6)
        .to(cardsRef.current[3], { x: "0%", opacity: 1, scale: 1, pointerEvents: "auto", duration: 1 }, 4.9)
        
        // Removed the fade out of the last card to keep it visible on unpin
        .to({}, { duration: 0.5 }) 

      return () => tl.kill();
    });

    mm.add("(max-width: 767px)", () => {
      // MOBILE: Reset and stack
      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.set(card, { opacity: 0, x: 0, y: 30, pointerEvents: "auto", position: "relative", inset: "auto" });
        gsap.to(card, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        });
      });
    });

    setTimeout(() => {
        ScrollTrigger.refresh();
    }, 100);

    return () => mm.revert();
  }, [])

  const features = [
    {
      label: "Authenticity",
      title: "No Synthetic Logic",
      desc: "Unlike others that use generic AI fillers, we build bridges based on your exact career path and verified industry standards.",
    },
    {
      label: "Precision",
      title: "ATS-Native Architecture",
      desc: "We don't just 'check' keywords; we restructure your resume into a format that ATS parsers prioritze for high-level roles.",
    },
    {
      label: "Strategy",
      title: "Bullet Optimization",
      desc: "Our engine rewrites weak points into impact-driven results using action verbs and metrics that humans and bots both love.",
    },
    {
      label: "Integrity",
      title: "Ethical Enhancement",
      desc: "We never fabricate experience. We simply translate your hard work into the language recruiters are looking for.",
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative z-20 w-full min-h-screen bg-black py-20 md:py-20 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 h-full flex flex-col">
     
        <h2 className="mb-12 text-center text-4xl font-black tracking-tight text-white md:text-6xl max-w-4xl mx-auto leading-[1.1]">
           <BlurText delay={150}
            animateBy="words"
            direction="bottom"
            className="justify-center text-white text-xl md:text-2xl lg:text-5xl font-bold tracking-tight opacity-90" 
            text="Others Fabricate. InkForge Builds the Bridge You Need."
            highlightWords={["InkForge", "Bridge"]}
            highlightClass="text-purple-500"
            />
        </h2>

        {/* Cards container */}
        <div className="relative mx-auto w-full max-w-6xl h-auto md:h-[65vh] flex flex-col items-center gap-12 md:block">
          {features.map((feature, i) => (
            <div
              key={i}
              ref={(el) => { cardsRef.current[i] = el }}
              className="md:absolute md:inset-0 w-full flex flex-col md:flex-row items-center gap-8 md:gap-12 rounded-3xl border border-zinc-800 bg-black/40 p-8 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl will-change-transform opacity-0"
            >
              {/* Left Side: Content */}
              <div className="w-full md:w-1/2 text-left flex flex-col justify-center">
                <span className="mb-4 inline-block px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold uppercase tracking-widest w-fit">
                  {feature.label}
                </span>
                <h3 className="mb-6 text-3xl font-bold text-white md:text-5xl tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-lg leading-relaxed text-zinc-400 md:text-xl font-medium">
                  {feature.desc}
                </p>
              </div>

              {/* Right Side: Visual/Placeholder */}
              <div className="w-full md:w-1/2 h-48 md:h-full min-h-[240px] md:min-h-[300px] rounded-2xl bg-zinc-900/50 border border-zinc-800/50 flex items-center justify-center group overflow-hidden relative">
                <div className="absolute inset-0 bg-linear-to-tr from-purple-500/10 via-transparent to-transparent opacity-40" />
                
                {/* Visual Decoration */}
                <div className="relative z-10 p-6 md:p-8 w-full h-full flex flex-col justify-between">
                   <div className="flex gap-2">
                      <div className="h-2 w-12 bg-purple-500/40 rounded-full" />
                      <div className="h-2 w-6 bg-zinc-700 rounded-full" />
                   </div>
                   <div className="space-y-2 md:space-y-3">
                      <div className="h-4 w-full bg-zinc-800 rounded-lg animate-pulse" />
                      <div className="h-4 w-[80%] bg-zinc-800 rounded-lg animate-pulse" />
                      <div className="h-4 w-[90%] bg-purple-500/20 rounded-lg" />
                   </div>
                   <div className="h-24 md:h-32 w-full bg-black/40 rounded-xl border border-zinc-800 flex items-center justify-center">
                      <p className="text-zinc-600 font-mono text-[10px] md:text-xs uppercase tracking-tighter">Mockup {i + 1}</p>
                   </div>
                </div>

                <div className="absolute -top-24 -right-24 h-48 w-48 bg-purple-500/5 blur-[100px] rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

