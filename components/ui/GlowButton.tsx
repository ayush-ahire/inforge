// components/ui/GlowButton.tsx
'use client'

import { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  className?: string
  variant?: 'default' | 'outline'
  size?: 'sm' | 'default' | 'lg'
}

export function GlowButton({
  children,
  className,
  variant = 'default',
  size = 'default',
  disabled,
  ...props
}: GlowButtonProps) {
  return (
    <button
      className={cn(
        'group relative overflow-visible rounded-lg font-medium transition-all duration-500 cursor-pointer',
        'border-2 isolate',
        size === 'sm' && 'px-6 py-2.5 text-sm',
        size === 'default' && 'px-8 py-3 text-base',
        size === 'lg' && 'px-10 py-4 text-lg',
        disabled && 'opacity-60 cursor-not-allowed pointer-events-none',
        variant === 'default' &&
          'bg-white text-purple-700 border-purple-600 hover:bg-transparent hover:text-white hover:border-purple-400 hover:shadow-[0_0_35px_#a78bfa90] hover:shadow-purple-500/50',
        variant === 'outline' &&
          'bg-transparent text-purple-400 border-purple-500 hover:bg-purple-950/30 hover:text-white hover:shadow-[0_0_35px_#a78bfa90]',
        className
      )}
      disabled={disabled}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>

      {/* Star bursts — same as your original, purple glow */}
      <div className="star-1 absolute top-[20%] left-[20%] w-6 opacity-0 scale-0 transition-all duration-[1.2s] ease-[cubic-bezier(0.05,0.83,0.43,0.96)] group-hover:opacity-100 group-hover:scale-125 group-hover:-top-[80%] group-hover:-left-[30%]">
        <svg viewBox="0 0 784 816" className="w-full h-auto fill-purple-300 drop-shadow-[0_0_8px_#c084fc]">
          <path d="M392 0c-21 210-184 378-392 408 208 29 371 198 392 408 21-210 184-378 392-408C576 378 413 210 392 0z" />
        </svg>
      </div>

      <div className="star-2 absolute top-[45%] left-[45%] w-4 opacity-0 scale-0 transition-all duration-[1s] ease-out group-hover:opacity-100 group-hover:scale-110 group-hover:-top-[25%] group-hover:left-[10%]">
        <svg viewBox="0 0 784 816" className="w-full h-auto fill-purple-300 drop-shadow-[0_0_8px_#c084fc]">
          <path d="M392 0c-21 210-184 378-392 408 208 29 371 198 392 408 21-210 184-378 392-408C576 378 413 210 392 0z" />
        </svg>
      </div>

      <div className="star-3 absolute top-[40%] left-[40%] w-3 opacity-0 scale-0 transition-all duration-[0.8s] ease-out group-hover:opacity-100 group-hover:scale-150 group-hover:top-[55%] group-hover:left-[25%]">
        <svg viewBox="0 0 784 816" className="w-full h-auto fill-purple-300 drop-shadow-[0_0_8px_#c084fc]">
          <path d="M392 0c-21 210-184 378-392 408 208 29 371 198 392 408 21-210 184-378 392-408C576 378 413 210 392 0z" />
        </svg>
      </div>

      <div className="star-4 absolute top-[40%] left-[40%] w-3 opacity-0 scale-0 transition-all duration-[0.8s] ease-out group-hover:opacity-100 group-hover:scale-150 group-hover:top-[55%] group-hover:left-[25%]">
        <svg viewBox="0 0 784 816" className="w-full h-auto fill-purple-300 drop-shadow-[0_0_8px_#c084fc]">
          <path d="M392 0c-21 210-184 378-392 408 208 29 371 198 392 408 21-210 184-378 392-408C576 378 413 210 392 0z" />
        </svg>
      </div>

      <div className="star-5 absolute top-[40%] left-[40%] w-3 opacity-0 scale-0 transition-all duration-[0.8s] ease-out group-hover:opacity-100 group-hover:scale-150 group-hover:top-[55%] group-hover:left-[25%]">
        <svg viewBox="0 0 784 816" className="w-full h-auto fill-purple-300 drop-shadow-[0_0_8px_#c084fc]">
          <path d="M392 0c-21 210-184 378-392 408 208 29 371 198 392 408 21-210 184-378 392-408C576 378 413 210 392 0z" />
        </svg>
      </div>

      <div className="star-6 absolute top-[40%] left-[40%] w-3 opacity-0 scale-0 transition-all duration-[0.8s] ease-out group-hover:opacity-100 group-hover:scale-150 group-hover:top-[55%] group-hover:left-[25%]">
        <svg viewBox="0 0 784 816" className="w-full h-auto fill-purple-300 drop-shadow-[0_0_8px_#c084fc]">
          <path d="M392 0c-21 210-184 378-392 408 208 29 371 198 392 408 21-210 184-378 392-408C576 378 413 210 392 0z" />
        </svg>
      </div>

   

      {/* Add star-4, star-5, star-6 if you want — copy pattern with your original positions */}
      {/* For now keeping 3 stars to avoid clutter — add more if you like */}
    </button>
  )
}