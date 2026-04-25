'use client';

import React from 'react';
import { motion } from "framer-motion";
import TestimonialForm from './forms/TestimonialForm';
import BlurText from './ui/BlurText';
// --- Types ---
interface Testimonial {
  text: string;
  name: string;
  role: string;
}

// --- Data ---
const testimonials: Testimonial[] = [
  {
    text: "InkForge's bridge logic is insane. It turned my scattered experience into a high-signal profile that recruiters actually noticed.",
    name: "Alex Rivera",
    role: "Full Stack Engineer",
  },
  {
    text: "The ATS matching is scary accurate. I went from zero callbacks to three interviews in one week after using the Forge.",
    name: "Sarah Chen",
    role: "Product Manager",
  },
  {
    text: "I love the 'Dark' aesthetic. It doesn't feel like a boring HR tool; it feels like a competitive edge.",
    name: "Marcus Thorne",
    role: "DevOps Specialist",
  },
  {
    text: "The ability to see the fabrication risk and live preview side-by-side gave me the confidence to submit my best work.",
    name: "Elena Vance",
    role: "UX Researcher",
  },
  {
    text: "Finally, a resume builder that understands tech stacks and doesn't just fill space with buzzwords.",
    name: "David Kim",
    role: "Backend Architect",
  },
  {
    text: "The rate-limited AI regenerations actually help you focus on quality rather than just spamming different versions.",
    name: "Jordan Smith",
    role: "Frontend Developer",
  },
  {
    text: "Clean, fast, and professional. The PDF export is exactly what corporate recruiters are looking for.",
    name: "Liam O'Connor",
    role: "System Admin",
  },
  {
    text: "InkForge helped me translate my complex freelance projects into impact-driven bullets that resonate with big tech.",
    name: "Priya Sharma",
    role: "Mobile App Lead",
  },
  {
    text: "It feels like a high-end tool for serious professionals who want to skip the generic templates and get results.",
    name: "James Wilson",
    role: "Data Scientist",
  },
];

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6, 9);

// --- Sub-Components ---
const TestimonialsColumn = (props: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) => {
  return (
    <div className={props.className}>
      <motion.ul
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration: props.duration || 10,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6 bg-transparent transition-colors duration-300 list-none m-0 p-0"
      >
        {[
          ...new Array(2).fill(0).map((_, index) => (
            <React.Fragment key={index}>
              {props.testimonials.map(({ text, name, role }, i) => (
                <motion.li 
                  key={`${index}-${i}`}
                  aria-hidden={index === 1 ? "true" : "false"}
                  tabIndex={index === 1 ? -1 : 0}
                  whileHover={{ 
                    scale: 1.03,
                    y: -8,
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(0, 0, 0, 0.05)",
                    transition: { type: "spring", stiffness: 400, damping: 17 }
                  }}
                  whileFocus={{ 
                    scale: 1.03,
                    y: -8,
                    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.04), 0 0 0 1px rgba(0, 0, 0, 0.05)",
                    transition: { type: "spring", stiffness: 400, damping: 17 }
                  }}
                  className="p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-lg shadow-black/5 max-w-xs w-full bg-white dark:bg-neutral-900 transition-all duration-300 cursor-default select-none group focus:outline-none focus:ring-2 focus:ring-primary/30" 
                >
                  <blockquote className="m-0 p-0">
                    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed font-normal m-0 transition-colors duration-300 italic">
                      "{text}"
                    </p>
                    <footer className="mt-4">
                      <div className="flex flex-col">
                        <cite className="font-semibold not-italic tracking-tight leading-5 text-neutral-900 dark:text-white transition-colors duration-300">
                          {name}
                        </cite>
                        <span className="text-xs leading-5 tracking-tight text-neutral-500 dark:text-neutral-500 mt-0.5 transition-colors duration-300">
                          {role}
                        </span>
                      </div>
                    </footer>
                  </blockquote>
                </motion.li>
              ))}
            </React.Fragment>
          )),
        ]}
      </motion.ul>
    </div>
  );
};

const Testimonial = () => {

  return (
    <section 
      aria-labelledby="testimonials-heading"
      className="bg-transparent py-24 relative overflow-hidden"
    >
      <div className="container px-4 z-10 mx-auto">
        <div className="flex flex-col items-center justify-center max-w-[540px] mx-auto mb-16">
         
          <h2 className="mb-5 text-center text-4xl font-black tracking-tight text-white md:text-6xl max-w-4xl mx-auto leading-[1.1]">
           <BlurText delay={150}
            animateBy="words"
            direction="bottom"
            className="justify-center text-white text-xl md:text-2xl lg:text-5xl font-bold tracking-tight opacity-90" 
            text="What our Users say"
            highlightWords={["Users"]}
            highlightClass="text-purple-500"
            />
        </h2>
        <p className="text-center mt-5 text-neutral-500 dark:text-neutral-400 text-lg leading-relaxed max-w-sm transition-colors">
            Discover how thousands of teams streamline their operations with our platform.
          </p>
        </div>

        {/* 30/70 Layout */}
        <div className="grid lg:grid-cols-[3fr_7fr] gap-16 items-center mt-12">
          {/* Left Column - Form */}
          <div className="flex justify-center lg:justify-start order-2 lg:order-1">
            <TestimonialForm />
          </div>

          {/* Right Column - Testimonials Animation */}
          <div 
            className="flex justify-center gap-6 [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] max-h-[600px] overflow-hidden order-1 lg:order-2"
            role="region"
            aria-label="Scrolling Testimonials"
          >
            <TestimonialsColumn testimonials={firstColumn} duration={10} />
            <TestimonialsColumn testimonials={secondColumn} className="hidden sm:block" duration={14} />
            <TestimonialsColumn testimonials={thirdColumn} className="hidden xl:block" duration={12} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
