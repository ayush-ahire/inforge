'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BlurText from './ui/BlurText'

gsap.registerPlugin(ScrollTrigger)

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || cardsRef.current.length === 0) return

    let mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // DESKTOP: High-end pinning
      gsap.set(cardsRef.current, { opacity: 0, y: 30, pointerEvents: "none" })
      gsap.set(cardsRef.current[0], { opacity: 1, y: 0, pointerEvents: "auto" })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=600%", // Longer for more deliberate movement
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          refreshPriority: 3, // Highest priority as 1st pinned section
        }
      })

      // Step 1 is visible at start
      tl.to({}, { duration: 0.5 }) // Stay on Step 1 for a bit
      
      // Step 1 Exits
      tl.to(cardsRef.current[0], { opacity: 0, scale: 0.95, pointerEvents: "none", duration: 1 }, 1)
      // Step 2 Enters
      tl.to(cardsRef.current[1], { opacity: 1, scale: 1, y: 0, pointerEvents: "auto", duration: 1 }, 1.5)
      
      // Step 2 Exits
      tl.to(cardsRef.current[1], { opacity: 0, scale: 0.95, pointerEvents: "none", duration: 1 }, 3)
      // Step 3 Enters
      tl.to(cardsRef.current[2], { opacity: 1, scale: 1, y: 0, pointerEvents: "auto", duration: 1 }, 3.5)
      
      // Removed Step 3 Exits to keep it visible on unpin
      
      tl.to({}, { duration: 0.5 }) 

      return () => {
        tl.kill();
        ScrollTrigger.getAll().forEach(st => st.kill());
      };
    });

    mm.add("(max-width: 767px)", () => {
      // MOBILE: Standard stacking
      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.set(card, { opacity: 0, y: 30, pointerEvents: "auto", position: "relative", inset: "auto" });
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

    // Refresh all ScrollTriggers after layout
    setTimeout(() => {
        ScrollTrigger.refresh();
    }, 100);

    return () => mm.revert();
  }, [])

  const steps = [
    {
      number: "01",
      title: "Enter Your Details",
      desc: "Add your real experience, education, contact info and paste the job description — we only optimize what you provide.",
    },
    {
      number: "02",
      title: "Click on Generate",
      desc: "Our AI scans the JD and your background, then smartly enhances keywords, structure and bullets — ethically and effectively.",
    },
    {
      number: "03",
      title: "Download",
      desc: "Get your ATS-ready, professional PDF instantly — clean, formatted, and ready to submit without any manual changes.",
    },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative z-10 w-full min-h-screen bg-black py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 h-full flex flex-col">
        <h2 className="mb-12 text-center text-4xl font-black tracking-tight text-white md:text-6xl max-w-4xl mx-auto leading-[1.1]">
           <BlurText delay={150}
            animateBy="words"
            direction="bottom"
            className="justify-center text-white text-xl md:text-2xl lg:text-5xl font-bold tracking-tight opacity-90" 
            text="Others Complicate. InkForge Works in Three Clicks."
            highlightWords={["Complicate", "Clicks"]}
            highlightClass="text-purple-500"
            />
        </h2>

        {/* Desktop: Container holds cards relative/absolute. Mobile: Flex stack */}
        <div className="relative mx-auto w-full max-w-6xl flex flex-col items-center gap-12 md:block md:h-[60vh]">
          {steps.map((step, i) => (
            <div
              key={i}
              ref={(el) => { cardsRef.current[i] = el }}
              className="md:absolute md:inset-0 w-full flex flex-col md:flex-row items-center gap-8 md:gap-12 rounded-3xl border border-zinc-800 bg-zinc-950/50 p-8 md:p-12 shadow-2xl backdrop-blur-xl opacity-0"
            >
              <div className="w-full md:w-1/2 text-left flex flex-col justify-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-600/20 text-3xl font-black text-purple-400 border border-purple-500/30">
                  {step.number}
                </div>
                <h3 className="mb-6 text-3xl font-bold text-white md:text-5xl tracking-tighter">
                  {step.title}
                </h3>
                <p className="text-lg leading-relaxed text-zinc-400 md:text-xl font-medium">
                  {step.desc}
                </p>
              </div>

              <div className="w-full md:w-1/2 h-56 md:h-full rounded-2xl bg-zinc-900 border border-zinc-800/50 flex items-center justify-center group overflow-hidden relative">
                <div className="absolute inset-0 bg-linear-to-br from-purple-500/5 to-transparent" />
                <p className="text-zinc-600 font-mono text-xs uppercase tracking-widest">[ Step {step.number} ]</p>
                <div className="absolute bottom-4 right-4 h-24 w-24 bg-purple-500/10 blur-3xl rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}