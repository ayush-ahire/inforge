'use client'

import { useRouter } from "next/navigation"
import { useAuthStore } from "@/store/useAuthStore"
import FaultyTerminal from "@/components/ui/FaultyTerminal"
import BlurText from "@/components/ui/BlurText"
import { GlowButton } from "@/components/ui/GlowButton"
import { Send } from "lucide-react"

export default function HeroSection() {
  const router = useRouter()
  const { isLoggedIn } = useAuthStore()

  const handleTryNow = () => {
    if (isLoggedIn) {
      router.push('/inkforge')
    } else {
      router.push('/auth/login')
    }
  }

  return (
    <div className="w-full h-screen relative overflow-hidden bg-black">
      {/* Background Terminal Effect - unchanged */}
      <div className="absolute inset-0">
        <FaultyTerminal
          scale={1.5}
          gridMul={[2, 1]}
          digitSize={1.2}
          timeScale={0.5}
          pause={false}
          scanlineIntensity={0.5}
          glitchAmount={1}
          flickerAmount={1}
          noiseAmp={1}
          chromaticAberration={0}
          dither={0}
          curvature={0.1}
          tint="#9257ff"
          mouseReact
          mouseStrength={0.8}
          pageLoadAnimation
          brightness={1}
        />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center pointer-events-none">
        <div className="max-w-5xl pointer-events-auto flex flex-col items-center">
          <BlurText
            text="Your Resume Is Being Ignored."
            delay={150}
            animateBy="words"
            direction="top"
            className="justify-center text-white text-4xl md:text-6xl lg:text-8xl font-black mb-4 tracking-tighter"
          />
          <BlurText
            text="Land Your Dream Job with InkForge."
            delay={150}
            animateBy="words"
            direction="bottom"
            className="text-white text-2xl md:text-5xl lg:text-7xl font-bold tracking-tight opacity-90 "
          />
        </div>

        {/* Only one button - centered */}
        <div className="mt-12 pointer-events-auto">
          <GlowButton 
            onClick={handleTryNow}
            className="text-xl font-bold px-12 py-6 shadow-lg shadow-purple-900/40"
          >
            Try Now <Send className="ml-3 h-6 w-6" />
          </GlowButton>
        </div>

        {/* Small disclaimer text below */}
        <p className="mt-10 text-sm text-zinc-500 pointer-events-auto">
          Free • Experimental • Use responsibly
        </p>
      </div>

      {/* Gradient overlays - unchanged */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/80 via-transparent to-transparent opacity-50" />
    </div>
  )
}