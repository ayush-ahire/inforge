"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Fingerprint } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/useAuthStore";

// High-end Components
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import WhatWeDoDifferent from "@/components/whatWeDoDifferent";
import UpcomingFeatures from "@/components/UpcomingFeatures";
import Testimonial from "@/components/Testimonial";

export default function HomePage() {
  const router = useRouter();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const hydrated = useAuthStore((state) => state.hydrated);

  const handleTryNow = () => {
    router.push(isLoggedIn ? "/inkforge" : "/auth/login");
  };

  return (
    <main className="min-h-screen bg-black text-white selection:bg-purple-500/30">
      {/* Background elements */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(124,58,237,0.1),transparent_50%)]" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-400/40 bg-purple-500/10 shadow-[0_0_24px_rgba(124,58,237,0.35)]">
              <Fingerprint className="h-5 w-5 text-purple-300" />
            </div>
            <div>
              <p className="text-lg font-black tracking-tighter leading-none">
                Ink<span className="text-purple-400">Forge</span>
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-zinc-400">
            <Link href="#how-it-works" className="hover:text-purple-400 transition-colors">Process</Link>
            <Link href="#different" className="hover:text-purple-400 transition-colors">Different</Link>
            <Link href="#roadmap" className="hover:text-purple-400 transition-colors">Roadmap</Link>
            <Link href="#testimonials" className="hover:text-purple-400 transition-colors">Reactions</Link>
          </div>

          <div className="flex items-center gap-4">
            {!isLoggedIn && (
              <Link
                href="/auth/login"
                className="hidden text-xs font-bold uppercase tracking-widest text-zinc-400 transition hover:text-white md:block"
              >
                Login
              </Link>
            )}
            <Button
              onClick={handleTryNow}
              className="rounded-full px-6 bg-purple-600 hover:bg-purple-500 text-xs font-bold uppercase tracking-widest h-10"
            >
              {isLoggedIn ? "Try Now" : "Try Now"}
            </Button>
          </div>
        </div>
      </nav>

      {/* Sections */}
      <div className="relative">
        <HeroSection />
        
        <div id="how-it-works">
          <HowItWorks />
        </div>

        <div id="different">
          <WhatWeDoDifferent />
        </div>

        <div id="roadmap">
          <UpcomingFeatures />
        </div>

        <div id="testimonials">
          <Testimonial />
        </div>

        {/* Final CTA Section */}
        <section className="mx-auto max-w-7xl px-6 py-32">
          <div className="relative overflow-hidden rounded-[2.5rem] border border-purple-500/20 bg-zinc-950 p-12 md:p-24 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.1),transparent_70%)]" />
            
            <div className="relative z-10 space-y-8">
              <span className="text-xs font-bold uppercase tracking-[0.4em] text-purple-400">Final Protocol</span>
              <h2 className="mx-auto max-w-4xl text-4xl font-black tracking-tighter md:text-7xl leading-[0.95]">
                Forge Your Future <br/> <span className="text-zinc-500">Stop Being Ignored.</span>
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-zinc-400 leading-relaxed">
                Join thousands of engineers and product leaders using InkForge to bridge the gap between their experience and the roles they deserve.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <Button
                  onClick={handleTryNow}
                  className="h-14 rounded-full px-10 bg-purple-600 hover:bg-purple-500 text-sm font-bold uppercase tracking-widest shadow-[0_0_40px_rgba(124,58,237,0.3)] transition-all"
                >
                  Enter the Forge
                </Button>
                {!isLoggedIn && (
                  <Link
                    href="/auth/signup"
                    className="inline-flex h-14 items-center justify-center rounded-full border border-white/10 px-10 text-sm font-bold uppercase tracking-widest text-white transition hover:bg-white/5"
                  >
                    Create Account
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-black py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Fingerprint className="h-4 w-4 text-purple-500" />
              <p className="text-sm font-black tracking-tighter">
                Ink<span className="text-purple-400">Forge</span>
              </p>
            </div>
            <p className="text-xs text-zinc-500">
              Identity Lab Protocol © 2026. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-4 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
            <Link href="#how-it-works" className="hover:text-white transition-colors">Process</Link>
            <Link href="#different" className="hover:text-white transition-colors">Different</Link>
            <Link href="#roadmap" className="hover:text-white transition-colors">Roadmap</Link>
            <Link href="#testimonials" className="hover:text-white transition-colors">Reactions</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
